// Field flatteners: a lens just in front of the image cancels the Petzval curvature of a telescope
// with almost no other effect. Traced exactly on the Hubble Ritchey–Chrétien layout over ±0.1°.
import { h, controls, stage, readouts, fmt, texNum } from '../lib/ui.js';
import { header, lab, idea, rule, theory, references, liveCalc } from '../lib/page.js';
import { plot } from '../lib/plot.js';
import { latest } from '../lib/compute.js';
import { wait } from '../lib/budget.js';
import { index } from '../lib/glass.js';
import { BASE, LAM, flattenerRadius } from '../lib/flattener.js';
import { paraxial } from '../lib/raytrace.js';
import { t, N_ } from '../lib/i18n.js';

const COLS = ['#6aa8ff', '#7fd68f', '#ff6a5a']; // F, d, C
const BOX = 120; // half-width of each spot box (µm)

export default function mount(root, meta) {
  root.append(header({ ...meta, domains: ['photo', 'space'] }));
  root.append(idea(String.raw`<p>A lens or mirror does not focus a flat scene onto a flat surface: the sharp image lies on a curved bowl. On a flat sensor the middle can be sharp or the edges, not both. A weak lens placed just in front of the sensor fixes this. The light from each star is already squeezed almost to a point there, so the lens hardly changes the focus or adds blur; but how much it bends the bowl does not depend on where it stands, so it can straighten the bowl. The price: it stretches the edges of the picture slightly and adds a little colour fringing, more the farther it sits from the sensor.</p>`, [
    'Turn the flattener from <strong>0</strong> to <strong>full strength</strong>: how sharp do the corner stars get?',
    'Move it from <strong>3 mm</strong> to <strong>40 mm</strong> in front of the sensor: what grows, and what stays the same?',
    'Try <strong>N-SF11</strong>, a dense flint glass, instead of N-BK7: which colour fringes appear?',
  ]));

  const ctl = controls({
    k: { type: 'range', label: 'Flattener strength (1 = Petzval sum cancelled)', min: 0, max: 1.5, step: 0.05, value: 1 },
    d: { type: 'range', label: 'Distance in front of the sensor', min: 2, max: 40, step: 1, value: 5, unit: 'mm' },
    glass: { type: 'seg', label: 'Flattener glass', options: [['N-BK7', 'N-BK7'], ['CaF2', 'CaF2'], ['N-SF11', 'N-SF11']], value: 'N-BK7' },
  }, () => update());
  const ro = h('div'), calc = liveCalc();
  const pic = stage({ aspect: 2.1, label: 'Star images across the field on a flat sensor (blue, green, red light; circle: Airy disc)', draw: drawPic, minH: 240 });
  const curves = stage({ aspect: 1.4, label: '', name: 'Where each zone focuses', draw: drawCurves, cls: 'plain', minH: 210 });
  const blur = stage({ aspect: 1.4, label: '', name: 'Blur across the field', draw: drawBlur, cls: 'plain', minH: 210 });
  const note = h('p.note', {}, t('Tracing…'));
  const card = (s) => h('div.card', { style: { padding: '6px' } }, s.el);
  root.append(lab([pic.el, note, h('div.grid-2', {}, card(curves), card(blur))], [h('div.card', {}, ctl.el), h('div.card', {}, ro), calc.el]));

  const job = latest('flattener');
  let R = null, key = '', timer = 0;
  const P0 = paraxial(BASE, LAM);
  function update() {
    const st = ctl.state, p = { k: st.k, d: st.d, glass: st.glass }, k = JSON.stringify(p);
    words();
    if (k === key) return;
    key = k;
    clearTimeout(timer);
    timer = setTimeout(() => {
      note.textContent = t('Tracing…');
      job('flattener', p).then((r) => {
        R = { ...r, key: k };
        note.textContent = t('Every ray traced exactly through both mirrors and the flattener; the flat sensor is placed where the blur averaged over the field is smallest.');
        words();
        [pic, curves, blur].forEach((x) => x.redraw());
      }, (e) => console.error(e));
    }, R ? wait('flattener', 250) : 0);
  }

  function words() {
    const st = ctl.state, n = index(st.glass, LAM), Rf = flattenerRadius(BASE, st.k, st.glass), ok = R && R.key === key;
    const P = P0.petzval, hMax = P0.efl * Math.tan((BASE.field * Math.PI) / 180), sag = (hMax * hMax * P) / 2;
    ro.replaceChildren(readouts([
      ['Petzval radius of the telescope', `${fmt(1 / P / 1000, 3)} m`],
      ['Flattener focal length', Number.isFinite(Rf) ? `${fmt(Rf / (n - 1), 3)} mm` : '∞'],
      ['Blur at the edge, green light (alone → flattened)', ok ? `${fmt(R.without.rings.at(-1).rms, 2)} → ${fmt(R.with.rings.at(-1).rms, 2)} µm` : '…'],
      ['Blur at the edge, three colours', ok ? `${fmt(R.without.spots.at(-1).rms, 2)} → ${fmt(R.with.spots.at(-1).rms, 2)} µm` : '…'],
      ['Airy disc radius (f/24)', ok ? `${fmt(R.airy, 3)} µm` : '…'],
      ['Focal length (image size) larger by', ok ? `${fmt(100 * R.plate, 2)} %` : '…'],
      ['Distortion at the edge', ok ? `${fmt(R.with.dist, 2)} %` : '…'],
    ]));
    if (!ok) return;
    if (!st.k) calc.say(t('The telescope\'s sharp image lies on a bowl {s} mm deep at the edge of a field {D} mm across. At strength 0 the flattener is a flat plate, and the edge blur stays <strong>{a} µm</strong> in green light.', { s: fmt(Math.abs(sag), 3), D: fmt(2 * hMax, 3), a: fmt(R.with.rings.at(-1).rms, 2) }));
    else calc.say(t('The telescope\'s sharp image lies on a bowl {s} mm deep at the edge of a field {D} mm across. A flattener of focal length {f} mm, placed {d} mm in front of the sensor, takes the edge blur from <strong>{a} µm</strong> to <strong>{b} µm</strong> in green light (<strong>{c} µm</strong> in blue, green and red together), for an image {p} % larger and {q} % distortion.', { s: fmt(Math.abs(sag), 3), D: fmt(2 * hMax, 3), f: Number.isFinite(Rf) ? fmt(Rf / (n - 1), 3) : '∞', d: st.d, a: fmt(R.without.rings.at(-1).rms, 2), b: fmt(R.with.rings.at(-1).rms, 2), c: fmt(R.with.spots.at(-1).rms, 2), p: fmt(100 * R.plate, 2), q: fmt(R.with.dist, 2) }));
    calc.set(String.raw`\begin{aligned}
    P &= \sum_k \frac{\phi_k}{n_k n_k'} = ${texNum(P * 1000, 4)}\ \text{m}^{-1}\\
    h &= ${texNum(hMax, 3)}\ \text{mm}\\
    \Delta z_P &= \tfrac12 h^2 P = ${texNum(sag, 3)}\ \text{mm}\\
    \frac{n-1}{n R_1} &= -k P\\
    R_1 &= ${Number.isFinite(Rf) ? texNum(Rf, 4) + '\\ \\text{mm}' : '\\infty'}\\
    P_\text{total} &= (1 - k)\,P = ${texNum((1 - st.k) * P * 1000, 3)}\ \text{m}^{-1}
    \end{aligned}`);
  }

  function drawPic(ctx, w, hh) {
    ctx.fillStyle = '#05070c'; ctx.fillRect(0, 0, w, hh);
    if (!R) return;
    const left = 112, top = 58, gap = 10, cols = 4, bw = Math.min((w - left - 10 - gap * (cols - 1)) / cols, (hh - top - 30 - gap) / 2), sc = bw / (2 * BOX);
    ctx.font = '11px "JetBrains Mono", monospace';
    [[R.without, t('telescope alone')], [R.with, t('with flattener')]].forEach(([A, lbl], row) => {
      const y0 = top + row * (bw + gap + 8);
      ctx.fillStyle = 'rgba(255,255,255,0.85)'; ctx.fillText(lbl, 8, y0 + bw / 2 + 4);
      A.spots.forEach((S, c) => {
        const x0 = left + c * (bw + gap), cx = x0 + bw / 2, cy = y0 + bw / 2;
        ctx.fillStyle = '#0b0f18'; ctx.fillRect(x0, y0, bw, bw); ctx.strokeStyle = 'rgba(255,255,255,0.15)'; ctx.strokeRect(x0 + 0.5, y0 + 0.5, bw - 1, bw - 1);
        ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, bw, bw); ctx.clip();
        ctx.strokeStyle = 'rgba(255,255,255,0.45)'; ctx.setLineDash([3, 3]); ctx.beginPath(); ctx.arc(cx, cy, R.airy * sc, 0, 7); ctx.stroke(); ctx.setLineDash([]);
        ctx.globalCompositeOperation = 'lighter';
        for (const q of S.pts) { ctx.fillStyle = COLS[q[2]]; ctx.globalAlpha = 0.55; ctx.fillRect(cx + (q[0] - S.cx) * sc - 0.8, cy - (q[1] - S.cy) * sc - 0.8, 1.6, 1.6); }
        ctx.restore(); ctx.globalAlpha = 1;
        ctx.fillStyle = 'rgba(255,255,255,0.75)'; ctx.fillText(`${fmt(S.rms, 2)} µm`, x0 + 4, y0 + bw - 6);
        if (!row) ctx.fillText(t('{p} % of the field', { p: Math.round(100 * S.r) }), x0, top - 8);
      });
    });
    ctx.fillStyle = 'rgba(255,255,255,0.6)'; ctx.fillText(t('each box {b} µm wide', { b: 2 * BOX }), left, hh - 8);
  }

  function drawCurves(ctx, w, hh) {
    const title = N_('Where each zone focuses'), y = { min: 0, max: 110, label: N_('height in the image (mm)') }, x = { min: -8, max: 2, label: N_('focus relative to the sensor (mm)') };
    if (!R) { plot(ctx, w, hh, { title, x, y, series: [] }); return; }
    const ser = (A, col, faint) => [['zt', N_('tangential')], ['zs', N_('sagittal')], ['zp', N_('Petzval surface')]].map(([kk, lab], i) => ({ data: A.curves.map((c) => [c[kk] - A.zBest, Math.abs(c.h)]), color: faint ? 'rgba(200,200,200,0.55)' : col, width: faint ? 1.2 : 2, dash: [[], [5, 4], [2, 3]][i], label: faint ? (i ? undefined : N_('telescope alone')) : lab }));
    plot(ctx, w, hh, { title, x, y, series: [...ser(R.without, '#aaa', true), ...ser(R.with, '#ffb547', false)], vlines: [{ x: 0, color: 'rgba(255,255,255,0.5)', label: N_('sensor') }], legend: true });
  }

  function drawBlur(ctx, w, hh) {
    const title = N_('Blur across the field'), x = { min: 0, max: 105, label: N_('height in the image (mm)') }, y = { min: 0.5, max: 300, log: true, label: N_('rms spot radius (µm)') };
    if (!R) { plot(ctx, w, hh, { title, x, y, series: [] }); return; }
    const g = (A) => A.rings.map((q) => [Math.abs(q.h), Math.max(0.5, q.rms)]), pc = (A) => A.spots.map((q) => [Math.abs(q.r * A.hMax), Math.max(0.5, q.rms)]);
    plot(ctx, w, hh, {
      title, x, y,
      series: [
        { data: g(R.without), color: '#aaa', width: 2, label: N_('alone, green') },
        { data: g(R.with), color: '#7fd68f', width: 2, label: N_('flattened, green') },
        { data: pc(R.without), color: '#aaa', points: true, label: N_('alone, three colours') },
        { data: pc(R.with), color: '#ffb547', points: true, label: N_('flattened, three colours') },
      ],
      hlines: [{ y: R.airy, color: 'rgba(255,255,255,0.45)', label: N_('Airy radius') }], legend: true,
    });
  }

  update();

  root.append(rule(String.raw`\[\sum_k \frac{\phi_k}{n_k} = 0\]
<p>The image of a flat field lies on a surface of curvature \(-\sum \phi_k/n_k\) (the Petzval sum, for thin lenses in air), apart from astigmatism. A lens of power \(\phi_F\) and index \(n_F\) adds \(\phi_F/n_F\) wherever it stands, but bends the light by an amount proportional to the height at which the beam meets it, almost zero near the image. Here the telescope's Petzval sum is \({petzval}\ \text{m}^{-1}\): the image surface sags {sag} mm at the edge of a 200 mm field, and an N-BK7 lens of focal length {focal} mm cancels it.</p>`,
    String.raw`Only the Petzval part of field curvature: astigmatism remains, and the flattener adds its own, growing with its distance from the image, along with lateral colour and a change of focal length. It always adds distortion, \(S_V = (\bar A/A)\,S_{IV}\), which does not shrink as it approaches the image.`, { petzval: fmt(P0.petzval * 1000, 4), sag: fmt(Math.abs((P0.efl * Math.tan((BASE.field * Math.PI) / 180)) ** 2 * P0.petzval / 2), 3), focal: fmt(flattenerRadius(BASE, 1, 'N-BK7') / (index('N-BK7', LAM) - 1), 3) }));
  root.append(theory('A lens with no power that still matters', String.raw`
<div class="theory-cols"><div>
<h3>The Petzval sum</h3>
<p>Without astigmatism, a system images a flat object onto a curved surface whose curvature is set by the powers \(\phi_k\) and indices of its elements alone, not by their shapes or spacings (Petzval's theorem):</p>
\[\frac{1}{R_P} = -n'\sum_k \frac{\phi_k}{n_k n_k'}.\]
<p>A mirror counts with \(n' = -n\), so a concave mirror alone gives a curved field of radius \(R/2\). Astigmatism splits the image surface into a tangential and a sagittal one; to third order they lie at \(z_t = z_P + 3a\,h^2\) and \(z_s = z_P + a\,h^2\) from the Petzval surface, so \(z_P = (3z_s - z_t)/2\), which the page computes from exactly traced foci.</p>
<h3>Why a lens at the image is almost free</h3>
<p>A surface's Seidel sums \(S_I = -A^2 y\,\Delta(u/n)\), \(S_{II} = -A\bar A\,y\,\Delta(u/n)\) and \(S_{III} = -\bar A^2 y\,\Delta(u/n)\) all carry the height \(y\) at which the marginal ray meets it (\(A\), \(\bar A\) are the refraction invariants of the marginal and chief rays), and so does its share of the system's power, \(\phi\,y/y_1\). Only the Petzval term \(S_{IV} = -H^2 c\,(1/n' - 1/n)\) does not. Near the image \(y\) is small but the chief-ray height \(\bar y\) is large, so a lens there changes \(S_{IV}\) freely while the others change in proportion to its distance from the image. Distortion is the exception: \(S_V = (\bar A/A)(S_{III} + S_{IV})\) stays finite as \(y \to 0\), so a flattener always stretches or squeezes the edge of the picture.</p>
<h3>On the Hubble layout</h3>
<p>The Ritchey–Chrétien design is free of spherical aberration and coma, but its field is curved, mostly by its Petzval sum. Over \(\pm0.1^\circ\) (a field 200 mm across at f/24) the edge of the best flat focus is blurred to about 3.4 times the Airy radius. A plano-concave flattener a few millimetres in front of the sensor brings the green-light blur well inside the Airy disc. What remains is mostly its own lateral colour, which grows with its distance and with the dispersion of its glass. Its own astigmatism, which also grows with distance, happens to have the opposite sign to the telescope's and cancels part of it. One colour error does not vanish at the image: because the distortion it adds depends on the glass's index, it differs between colours, so the red and blue images of an edge star stay about 50 µm apart even 2 mm from the sensor. Flatteners do fly on Hubble: in WFPC2, the window sealing each CCD was figured to serve as a field flattener (WFPC2 Instrument Handbook).</p>
</div><div>
<h3>In practice</h3>
<p>A Schmidt camera's image surface is curved the other way, concentric with its mirror, so a lens that flattens it is positive. The Kepler space telescope, a Schmidt with a 16° field, covered each of its CCD modules with a sapphire field-flattening lens, which also carried the bandpass filter (Koch et al. 2010). A flattener close to the image has one more cost: its surfaces are nearly in focus, so dust and scratches on them show in the picture.</p>
<h3>Approximations</h3>
<p>The mirrors of the Hubble design as published, traced exactly; a hypothetical plano-concave flattener and a single flat sensor 200 mm across; 6 mm thick, uncoated and in one glass; three wavelengths (F, d, C) for the colour; the sensor placed where the green-light rms blur, averaged over equal areas of the field, is smallest; no central obstruction, diffraction or pixel size in the spots (the Airy circle is drawn for comparison).</p>
</div></div>`));
  root.append(references([
    'W. T. Welford, <em>Aberrations of Optical Systems</em>, Adam Hilger (1986): the Petzval sum and the Seidel aberrations.',
    'W. J. Smith, <i>Modern Optical Engineering</i>, 4th ed., McGraw-Hill (2008): field flatteners.',
    'D. J. Schroeder, <i>Astronomical Optics</i>, 2nd ed., Academic Press (2000): Ritchey–Chrétien telescopes and field correctors.',
    'D. G. Koch et al., "Kepler mission design, realized photometric performance, and early science", <i>Astrophys. J. Lett.</i> <b>713</b>, L79–L86 (2010).',
    'Space Telescope Science Institute, <i>WFPC2 Instrument Handbook</i>, ch. 2: instrument description (the CCD windows as field flatteners).',
    'SCHOTT AG, <i>Optical Glass – Data Sheets</i> (2023).',
  ]));

  return () => { clearTimeout(timer); [pic, curves, blur].forEach((x) => x.destroy()); };
}
