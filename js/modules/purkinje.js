// The Purkinje shift: as light fades, the rods take over from the cones, the eye's sensitivity moves
// from 555 to 507 nm, reds darken against blues and colours fade. CIE 191:2010 mesopic photometry.
import { h, controls, stage, readouts, fmt, texNum } from '../lib/ui.js';
import { header, lab, idea, rule, theory, references, liveCalc } from '../lib/page.js';
import { plot } from '../lib/plot.js';
import { encode } from '../lib/pixels.js';
import { LAMBDA, VP, VS, vmes, peak, scene, ratioCurve, SOURCES, V0 } from '../lib/purkinje.js';
import { CHECKER_NAMES } from '../lib/tlcidata.js';
import { t, N_ } from '../lib/i18n.js';

const NAMES = { day: N_('Daylight (D65)'), moon: N_('Moonlight (≈ 4100 K)'), lamp: N_('Incandescent (A)'), hps: N_('High-pressure sodium'), lps: N_('Low-pressure sodium'), led: N_('White LED') };
const RED = 14, BLUE = 12; // ColorChecker 'Red' and 'Blue'

export default function mount(root, meta) {
  root.append(header({ ...meta, domains: ['photo', 'cinema'] }));
  root.append(idea(String.raw`<p>At dusk, red flowers turn dark long before blue ones do. The eye has two kinds of light sensors: <em>cones</em>, which see colour and work in bright light, and <em>rods</em>, which work in dim light, see no colour and respond best to blue-green light. As the light fades the rods take over, so reds, which rods hardly see, sink towards black while blues stay bright, and all colours fade to grey. The Czech physiologist Jan Purkinje described it in 1825.</p>`, [
    'Lower the <strong>brightness</strong> from daylight to moonlight: which turns darker, the red patch or the blue one?',
    'Light the scene with <strong>low-pressure sodium</strong> street lamps: what happens to the colours, and why?',
  ]));

  const ctl = controls({
    L: { type: 'range', label: 'Scene brightness the eye adapts to', min: 0.0001, max: 1000, log: true, value: 0.1, fmt: (v) => `${fmt(v, 2)} cd/m²` },
    src: { type: 'select', label: 'Light', value: 'day', options: Object.entries(NAMES) },
  }, () => update());
  const ro = h('div'), calc = liveCalc();
  const pics = stage({ aspect: 2.2, label: 'Cones alone (left) and cones with rods (right)', draw: drawPics, minH: 220 });
  const spec = stage({ aspect: 1.5, label: '', draw: drawSpec, cls: 'plain', minH: 210 });
  const cross = stage({ aspect: 1.5, label: '', draw: drawCross, cls: 'plain', minH: 210 });
  const lamps = stage({ aspect: 2.4, label: '', name: 'Mesopic against photopic luminance of the scene at this brightness', draw: drawLamps, cls: 'plain', minH: 190 });
  const card = (s) => h('div.card', { style: { padding: '6px' } }, s.el);
  root.append(lab([pics.el, h('div.grid-2', {}, card(spec), card(cross)), card(lamps)], [h('div.card', {}, ctl.el), h('div.card', {}, ro), calc.el]));

  let S = null, D = null;
  function update() {
    const st = ctl.state, spd = SOURCES[st.src].spd;
    S = scene(st.L, spd); D = scene(1000, spd); // D: the same patches in full daylight vision (m = 1)
    const v = vmes(S.m), pk = peak(v), r = S.patches[RED].Lm / S.patches[BLUE].Lm, r0 = D.patches[RED].Lm / D.patches[BLUE].Lm;
    ro.replaceChildren(readouts([
      ['Share of cone vision m', fmt(S.m, 3)],
      ['Peak sensitivity', `${fmt(pk, 4)} nm`],
      ['S/P ratio of the scene', fmt(S.sp, 3)],
      ['Red : blue patch, now', fmt(r, 3)],
      ['Red : blue patch, in daylight vision', fmt(r0, 3)],
    ]));
    calc.say(t('At <strong>{L} cd/m²</strong> the cones account for <strong>{m} %</strong> of vision and the eye is most sensitive at <strong>{p} nm</strong>. The red patch looks <strong>{r}</strong> times as bright as the blue one, against {r0} in daylight vision.', { L: fmt(st.L, 2), m: fmt(100 * S.m, 3), p: fmt(pk, 4), r: fmt(r, 3), r0: fmt(r0, 3) }));
    calc.set(String.raw`\begin{aligned}
    L_\text{mes} &= \frac{m L_p + (1-m)\,L_s\,V'(\lambda_0)}{m + (1-m)\,V'(\lambda_0)}\\
    V'(\lambda_0) &= 683/1699 = ${texNum(V0, 4)}\\
    L_p &= ${texNum(st.L, 3)}\ \text{cd/m}^2\\
    L_s &= ${texNum(st.L * S.sp, 3)}\ \text{cd/m}^2\\
    m &= ${texNum(S.m, 3)}\\
    L_\text{mes} &= ${texNum(S.Lmes, 3)}\ \text{cd/m}^2\\
    \lambda_\text{peak} &= ${texNum(pk, 4)}\ \text{nm}
    \end{aligned}`);
    [pics, spec, cross, lamps].forEach((x) => x.redraw());
  }

  function drawPics(ctx, w, hh) {
    ctx.fillStyle = '#0b0d12'; ctx.fillRect(0, 0, w, hh);
    if (!S) return;
    const gap = 16, pw = (w - 3 * gap) / 2, ph = hh - 66, cw = pw / 6, chh = ph / 4;
    // both normalised so that the white patch is near the top of the display range
    const sets = [[D, t('cones only')], [S, t('cones and rods')]];
    sets.forEach(([sc, lab], k) => {
      const x0 = gap + k * (pw + gap), y0 = 48, white = Math.max(...sc.patches[18].rgb, 1e-9); // rgb already holds the relative luminance
      sc.patches.forEach((p, i) => {
        const c = p.rgb.map((v) => Math.round(255 * encode(Math.min(1, (0.92 * v) / Math.max(white, 1e-12)))));
        ctx.fillStyle = `rgb(${c[0]},${c[1]},${c[2]})`;
        ctx.fillRect(x0 + (i % 6) * cw + 2, y0 + Math.floor(i / 6) * chh + 2, cw - 4, chh - 4);
      });
      ctx.fillStyle = 'rgba(255,255,255,0.8)'; ctx.font = '11px "JetBrains Mono", monospace';
      ctx.fillText(lab, x0, 42);
      ctx.strokeStyle = 'rgba(255,255,255,0.7)';
      for (const i of [RED, BLUE]) ctx.strokeRect(x0 + (i % 6) * cw + 1, y0 + Math.floor(i / 6) * chh + 1, cw - 2, chh - 2);
    });
    ctx.fillStyle = 'rgba(255,255,255,0.7)'; ctx.fillText(t('outlined: {a} and {b}', { a: t(CHECKER_NAMES[RED]), b: t(CHECKER_NAMES[BLUE]) }), gap, hh - 6);
  }

  function drawSpec(ctx, w, hh) {
    const st = ctl.state, v = vmes(S.m), spd = SOURCES[st.src].spd, mx = Math.max(...spd);
    plot(ctx, w, hh, {
      title: 'The eye\'s sensitivity by wavelength', x: { min: 380, max: 780, label: 'wavelength (nm)' }, y: { min: 0, max: 1.05, label: 'relative sensitivity' },
      series: [
        { data: LAMBDA.map((l, i) => [l, spd[i] / mx]), color: 'rgba(255,255,255,0.25)', width: 1, fill: 'rgba(255,255,255,0.06)', label: t('the light') },
        { data: LAMBDA.map((l, i) => [l, VP[i]]), color: '#ffb547', width: 1.4, dash: [5, 3], label: t('cones V(λ)') },
        { data: LAMBDA.map((l, i) => [l, VS[i]]), color: '#6aa8ff', width: 1.4, dash: [5, 3], label: t('rods V′(λ)') },
        { data: LAMBDA.map((l, i) => [l, v[i]]), color: '#7fd68f', width: 2.4, label: t('now') },
      ], legend: true,
    });
  }

  const LS = Array.from({ length: 61 }, (_, i) => 10 ** (-4 + (7 * i) / 60));
  function drawCross(ctx, w, hh) {
    const st = ctl.state, spd = SOURCES[st.src].spd, c = ratioCurve(spd, RED, BLUE, LS);
    plot(ctx, w, hh, {
      title: 'How bright the red patch looks against the blue', x: { min: 1e-4, max: 1000, log: true, label: 'scene brightness (cd/m²)' }, y: { min: 0.1, max: 10, log: true, label: 'red : blue' },
      series: [{ data: c.map((q) => [q[0], q[1]]), color: '#ff6a5a', width: 2.2, label: t('red : blue') }],
      hlines: [{ y: 1, color: 'rgba(255,255,255,0.35)' }], vlines: [{ x: st.L, color: 'rgba(255,255,255,0.5)' }], legend: true,
      bands: [{ x: [0.005, 5], color: 'rgba(127,214,143,0.07)' }],
    });
  }

  function drawLamps(ctx, w, hh) {
    const st = ctl.state, keys = Object.keys(NAMES), pad = { l: 190, r: 70, t: 34, b: 18 }, rowH = (hh - pad.t - pad.b) / keys.length;
    ctx.fillStyle = '#e8ecf4'; ctx.font = '600 12px Inter, system-ui, sans-serif'; ctx.fillText(t('Mesopic against photopic luminance of the scene at this brightness'), 10, 18);
    ctx.font = '11px Inter, system-ui, sans-serif';
    const X = (v) => pad.l + (Math.min(v, 2.5) / 2.5) * (w - pad.l - pad.r);
    ctx.strokeStyle = 'rgba(255,255,255,0.3)'; ctx.beginPath(); ctx.moveTo(X(1), pad.t - 4); ctx.lineTo(X(1), hh - pad.b + 4); ctx.stroke();
    keys.forEach((k, i) => {
      const sc = scene(st.L, SOURCES[k].spd), sp = sc.sp, q = sc.Lmes / st.L, y = pad.t + i * rowH;
      ctx.fillStyle = k === st.src ? '#7fd68f' : 'rgba(127,214,143,0.45)'; ctx.fillRect(X(0), y + 3, X(q) - X(0), rowH - 6);
      ctx.fillStyle = 'rgba(255,255,255,0.85)'; ctx.textAlign = 'right'; ctx.fillText(t(NAMES[k]), pad.l - 8, y + rowH / 2 + 4);
      ctx.textAlign = 'left'; ctx.fillText(`${fmt(q, 3)}  (S/P ${fmt(sp, 2)})`, X(q) + 6, y + rowH / 2 + 4);
    });
    ctx.textAlign = 'left';
  }

  update();

  root.append(rule(String.raw`\[L_\text{mes} = \frac{m L_p + (1-m)\,L_s V'(\lambda_0)}{m + (1-m)\,V'(\lambda_0)}\]
<p>Between about 0.005 and 5 cd/m² (of mesopic luminance) the eye works with cones and rods together, weighted by \(m\). In daylight-coloured light, with the eye adapted to a scene averaging 0.1 cd/m² (deep twilight), \(m = 0.48\): the red patch, 1.9 times as bright as the blue one in daylight vision, now looks only 0.74 times as bright.</p>`,
    String.raw`Above 5 cd/m² vision is photopic (\(m = 1\)), below 0.005 cd/m² scotopic (\(m = 0\)); with bluish light the mesopic luminance is higher than the photopic one, so the rods' share starts a little sooner. The system describes the brightness of large fields seen around the centre of view; the fovea has no rods, so a small red light looked at directly does not darken in the same way.`));
  root.append(theory('Two kinds of photoreceptors', String.raw`
<div class="theory-cols"><div>
<h3>Photopic and scotopic</h3>
<p>Cones work above a few cd/m² with the photopic luminous efficiency \(V(\lambda)\), peaking at 555 nm; rods, saturated in daylight, take over below about 0.005 cd/m², with the scotopic \(V'(\lambda)\) (CIE 1951), peaking at 507 nm. The luminances follow with their own constants, \(L_p = 683\int L_{e,\lambda} V\,d\lambda\) and \(L_s = 1699\int L_{e,\lambda} V'\,d\lambda\); their ratio for a light source is its S/P ratio: 2.46 for daylight D65, 1.41 for an incandescent lamp, 0.56 for high-pressure and 0.22 for low-pressure sodium (computed on the page from the spectra).</p>
<h3>Mesopic photometry (CIE 191:2010)</h3>
<p>In between, the recommended system MES2 mixes the two with an adaptation coefficient \(m\) that itself depends on the mesopic luminance, \(m = 0.7670 + 0.3334\log_{10}L_\text{mes}\), clipped to \([0, 1]\). The CIE suggests a fixed-point iteration, which can fail to converge at high luminance and high S/P ratios. Gao et al. (2017) showed that with the original \(a\) and \(b\) the equation can have more than one solution and proposed slightly adjusted values; the page keeps the CIE's. Here \(m\) is the largest solution, found by scanning down from 1 and bisecting: over 0.003–8 cd/m² and S/P ratios from 0.2 to 4 it agrees with the iteration everywhere, including the one case in that sweep with three solutions (very low S/P near the scotopic limit). The spectral efficiency in between is \(V_\text{mes}(\lambda) \propto mV(\lambda) + (1-m)V'(\lambda)\), whose peak moves from 555 towards 507 nm: the Purkinje shift.</p>
</div><div>
<h3>The scene</h3>
<p>The 24 patches of the ColorChecker (measured reflectances) are lit by the chosen light. The slider sets the average luminance of the patches, the visual field the eye adapts to; MES2 for that field gives \(m\), and each patch then gets its mesopic luminance with that \(m\). On the right each patch is drawn with its mesopic luminance relative to white and with its colour's chroma reduced in proportion to \(m\), as the cones' share of vision fades; on the left, as the cones alone would see it. Colours are adapted to the light's white (Bradford), as the eye adapts to a lamp's colour. Both pictures are normalised so that the white patch is equally bright, so only the relations between the patches change, not the overall darkness. Under low-pressure sodium every patch reflects the same single wavelength, so all colours collapse to one and the red : blue ratio is the same at every brightness.</p>
<h3>Street lighting</h3>
<p>Road lighting is specified in photopic cd/m² and lux, but at night drivers see with mesopic vision, especially off-axis. A white LED (S/P around 1.7) then gives more visual effect than its photopic rating, and low-pressure sodium (S/P 0.22) much less; the bar chart shows the ratio for each light, for the ColorChecker scene at the chosen brightness.</p>
<h3>Approximations</h3>
<p>The chroma reduction is a display device, not a colour-appearance model; mesopic hue shifts and the bluish tint of night vision are not modelled. The ColorChecker data end at 760 nm and are extended flat to 780 nm. The low-pressure sodium lamp is taken as its D lines alone; moonlight as a 4100 K blackbody.</p>
</div></div>`));
  root.append(references([
    'J. E. Purkinje, <i>Neue Beiträge zur Kenntniss des Sehens in subjectiver Hinsicht</i> (Beobachtungen und Versuche zur Physiologie der Sinne, vol. 2), G. Reimer, Berlin (1825).',
    'CIE 191:2010, <i>Recommended System for Mesopic Photometry Based on Visual Performance</i>, Commission Internationale de l\'Éclairage, Vienna (2010).',
    'C. Gao et al., “Improved computation of the adaptation coefficient in the CIE system of mesopic photometry”, <em>Optics Express</em> 25, 18365–18377 (2017).',
    'CIE 1951 scotopic luminous efficiency function, from the Colour &amp; Vision Research Laboratory database (cvrl.org).',
  ]));

  return () => { [pics, spec, cross, lamps].forEach((x) => x.destroy()); };
}
