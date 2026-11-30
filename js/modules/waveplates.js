// Waveplates and circular polarisers: retardance from the measured dispersion of quartz and MgF₂,
// zero-order, multi-order and achromatic quarter-wave plates on the Poincaré sphere, and the camera's
// circular polariser in front of a beam splitter and a mirror.
import { h, controls, stage, readouts, fmt, texNum } from '../lib/ui.js';
import { header, lab, idea, rule, theory, references, liveCalc } from '../lib/page.js';
import { plot } from '../lib/plot.js';
import { wavelengthCSS, cmf, xyzToLinearRGB } from '../lib/color.js';
import { encode } from '../lib/pixels.js';
import { daylight, LAMBDA } from '../lib/colorsci.js';
import { dn, waves, singlePlate, achromat, stateAfter, isolatorLeak, splitterShare, glareThrough, weighted, fresnel } from '../lib/waveplate.js';
import { t, N_ } from '../lib/i18n.js';

const KINDS = { zero: N_('Zero-order'), multi: N_('Multi-order'), achro: N_('Achromatic (quartz + MgF₂)') };
const D65 = daylight(6504);
const D = Math.PI / 180;

export default function mount(root, meta) {
  root.append(header({ ...meta, domains: ['photo', 'cinema'] }));
  root.append(idea(String.raw`<p>Some crystals, like quartz, let light through at two speeds, depending on how its vibration lines up with the crystal. A thin slice can be cut so that one of the two parts falls behind the other by exactly a quarter of a wave: a <em>quarter-wave plate</em>. It turns light vibrating in one plane into light whose vibration turns round and round (circular light). The camera's "circular polariser" is a polarising sheet followed by such a plate. It blocks glare like any polariser, but the light it lets through no longer confuses the camera's autofocus mirrors. A quarter wave can only be exact for one colour, though.</p>`, [
    'Switch from a <strong>zero-order</strong> to a <strong>multi-order</strong> plate: what happens to the colours on the sphere?',
    'Turn the filter in front of the beam splitter: which kind of filter keeps the reflected share steady?',
  ]));

  const ctl = controls({
    hp: { type: 'heading', label: 'The plate' },
    kind: { type: 'seg', label: 'Quarter-wave plate', value: 'zero', options: Object.entries(KINDS) },
    cr: { type: 'seg', label: 'Crystal (single plates)', value: 'quartz', options: [['quartz', 'Quartz'], ['mgf2', 'MgF₂']] },
    m: { type: 'range', label: 'Order of the multi-order plate', min: 1, max: 30, step: 1, value: 8 },
    lam0: { type: 'range', label: 'Design wavelength (single plates)', min: 400, max: 700, step: 5, value: 550, unit: 'nm' },
    th: { type: 'range', label: 'Plate axis against the incoming polarisation', min: 0, max: 90, step: 1, value: 45, unit: '°' },
    lam: { type: 'range', label: 'Wavelength to inspect', min: 400, max: 700, step: 5, value: 450, unit: 'nm' },
    hf: { type: 'heading', label: 'Camera filter' },
    al: { type: 'range', label: 'Filter rotation', min: 0, max: 180, step: 1, value: 30, unit: '°' },
  }, () => update());
  const ro = h('div'), calc = liveCalc();
  const sphere = stage({ aspect: 1.6, label: 'The Poincaré sphere: the state of the light after the plate, colour by colour (poles: circular; equator: linear)', draw: drawSphere, minH: 260 });
  const ret = stage({ aspect: 1.5, label: '', draw: drawRet, cls: 'plain', minH: 210 });
  const leak = stage({ aspect: 1.5, label: '', draw: drawLeak, cls: 'plain', minH: 210 });
  const split = stage({ aspect: 2.4, label: '', draw: drawSplit, cls: 'plain', minH: 190 });
  const card = (s) => h('div.card', { style: { padding: '6px' } }, s.el);
  root.append(lab([sphere.el, h('div.grid-2', {}, card(ret), card(leak)), card(split)], [h('div.card', {}, ctl.el), h('div.card', {}, ro), calc.el]));

  const plates = (st) => ({ zero: singlePlate(st.cr, st.lam0, 0), multi: singlePlate(st.cr, st.lam0, st.m), achro: achromat(460, 650) });
  const LS = Array.from({ length: 301 }, (_, i) => 400 + i); // 1 nm: multi-order plates swing fast
  // daylight seen by the eye: D65 × ȳ on the same grid (D65 interpolated from its 5 nm table)
  const W = LS.map((l) => { const k = (l - 380) / 5, i = Math.floor(k), f = k - i; return (D65[i] + (D65[Math.min(i + 1, D65.length - 1)] - D65[i]) * f) * cmf(l)[1]; });
  const F = fresnel(1.52, 45 * D);

  // the colour of the light that leaks back out of a circular polariser held against a mirror (daylight)
  function leakColour(layers) {
    let X = 0, Y = 0, Z = 0, Y0 = 0;
    LS.forEach((l, i) => { const c = cmf(l), e = W[i] / Math.max(c[1], 1e-12), k = isolatorLeak(layers, l); X += e * k * c[0]; Y += e * k * c[1]; Z += e * k * c[2]; Y0 += e * c[1]; });
    const rgb = xyzToLinearRGB([X / Y0, Y / Y0, Z / Y0]);
    return { rgb, Y: Y / Y0 };
  }

  function update() {
    const st = ctl.state, P = plates(st), L = P[st.kind], g = waves(L, st.lam), s = stateAfter(L, st.lam, 0, st.th * D), lk = isolatorLeak(L, st.lam);
    const sw = (k) => { const ws = LS.map((l) => waves(P[k], l) % 1); return Math.max(...ws) - Math.min(...ws); };
    const at = (k) => 100 * splitterShare(k, L, st.lam, st.al * D, F.Rs, F.Rp), day = LS.length && [0, 45, 90, 135].map((a) => 100 * weighted(LS, W, (l) => splitterShare('circular', L, l, a * D, F.Rs, F.Rp)));
    ro.replaceChildren(readouts([
      ['Thickness', L.map((q) => `${fmt(q.d, 4)} µm ${q.cr === 'quartz' ? t('quartz') : 'MgF₂'}${q.sign < 0 ? ` (${t('crossed')})` : ''}`).join(' + ')],
      ['Birefringence n_e − n_o at λ', `${fmt(dn(L[0].cr, st.lam), 4)}`],
      ['Retardance at λ', `${fmt(g, 4)} ${t('waves')}`],
      ['Circular share S₃/S₀ at λ', fmt(Math.abs(s[3] / s[0]), 4)],
      ['Spread of retardance, 400–700 nm', `${fmt(sw(st.kind), 3)} ${t('waves')}`],
      ['Mirror test: light leaking back at λ', `${fmt(100 * lk, 3)} %`],
      ['Beam splitter at this rotation and λ: linear, circular, backwards', `${fmt(at('linear'), 3)}, ${fmt(at('circular'), 3)}, ${fmt(at('reversed'), 3)} %`],
      ['Beam splitter, circular filter in daylight (any rotation)', `${fmt(Math.min(...day), 4)}–${fmt(Math.max(...day), 4)} %`],
      ['Glare polarised at 0° passed: circular, backwards', `${fmt(100 * glareThrough('circular', L, st.lam, st.al * D, 0), 3)} %, ${fmt(100 * glareThrough('reversed', L, st.lam, st.al * D, 0), 3)} %`],
    ]));
    calc.say(t('At <strong>{l} nm</strong> this plate delays one polarisation by <strong>{g}</strong> waves; light polarised at {th}° to its axis leaves it <strong>{c} %</strong> circular. Held against a mirror, a circular polariser with this plate lets <strong>{k} %</strong> of that colour back out.', { l: st.lam, g: fmt(g, 4), th: st.th, c: fmt(100 * Math.abs(s[3] / s[0]), 3), k: fmt(100 * lk, 3) }));
    calc.set(String.raw`\begin{aligned}
    \frac{\Gamma}{2\pi} &= \frac{(n_e - n_o)\,d}{\lambda} = ${texNum(g, 4)}\\
    |S_3|/S_0 &= |\sin\Gamma\,\sin 2\theta| = ${texNum(Math.abs(s[3] / s[0]), 4)}\\
    T_\text{mirror} &= \cos^2\Gamma = ${texNum(lk, 3)}
    \end{aligned}`);
    [sphere, ret, leak, split].forEach((x) => x.redraw());
  }

  function drawSphere(ctx, w, hh) {
    ctx.fillStyle = '#05070c'; ctx.fillRect(0, 0, w, hh);
    const st = ctl.state, P = plates(st), cx = w / 2, cy = hh / 2 + 10, R = Math.min(w, hh) / 2 - 34;
    // orthographic view from slightly above, right-handed: after turning by az about S₃, x to the
    // right, y into the screen, S₃ up; points farther away appear higher and are drawn fainter
    const el = 22 * D, az = -35 * D;
    const proj = ([x, y, z]) => { const xr = x * Math.cos(az) - y * Math.sin(az), yr = x * Math.sin(az) + y * Math.cos(az); return [cx + R * xr, cy - R * (z * Math.cos(el) + yr * Math.sin(el)), -yr * Math.cos(el) + z * Math.sin(el)]; };
    ctx.strokeStyle = 'rgba(255,255,255,0.25)'; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.stroke();
    const circle = (f) => { ctx.beginPath(); for (let i = 0; i <= 96; i++) { const p = proj(f((2 * Math.PI * i) / 96)); if (i) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); } ctx.stroke(); };
    ctx.strokeStyle = 'rgba(255,255,255,0.18)';
    circle((a) => [Math.cos(a), Math.sin(a), 0]); circle((a) => [Math.cos(a), 0, Math.sin(a)]); circle((a) => [0, Math.cos(a), Math.sin(a)]);
    ctx.fillStyle = 'rgba(255,255,255,0.75)'; ctx.font = '10.5px "JetBrains Mono", monospace';
    for (const [v, s] of [[[1, 0, 0], 'H'], [[-1, 0, 0], 'V'], [[0, 1, 0], '+45°'], [[0, -1, 0], '−45°'], [[0, 0, 1], t('circular, S₃ = +1')], [[0, 0, -1], t('circular, S₃ = −1')]]) { const p = proj(v); ctx.fillText(s, p[0] + 5, p[1] - 4); }
    for (const k of Object.keys(P)) {
      const on = k === st.kind;
      LS.forEach((l) => {
        const s = stateAfter(P[k], l, 0, st.th * D), p = proj([s[1] / s[0], s[2] / s[0], s[3] / s[0]]);
        ctx.fillStyle = wavelengthCSS(l, on ? (p[2] > 0 ? 1 : 0.45) : 0.18);
        ctx.beginPath(); ctx.arc(p[0], p[1], on ? 3.2 : 1.8, 0, 7); ctx.fill();
      });
    }
    const s = stateAfter(P[st.kind], st.lam, 0, st.th * D), p = proj([s[1] / s[0], s[2] / s[0], s[3] / s[0]]);
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(p[0], p[1], 7, 0, 7); ctx.stroke(); ctx.lineWidth = 1;
    ctx.fillText(t('{l} nm', { l: st.lam }), p[0] + 9, p[1] + 12);
    ctx.fillStyle = 'rgba(255,255,255,0.6)'; ctx.fillText(t('faint dots: the other two plates'), 10, hh - 10);
  }

  function drawRet(ctx, w, hh) {
    const st = ctl.state, P = plates(st), cols = { zero: '#7fd68f', multi: '#ff6a5a', achro: '#6aa8ff' };
    plot(ctx, w, hh, {
      title: 'Retardance across the spectrum (fraction of a wave)', x: { min: 400, max: 700, label: 'wavelength (nm)' }, y: { min: 0, max: 1, label: 'retardance mod 1 (waves)' },
      series: Object.keys(P).map((k) => ({ data: LS.filter((_, i) => k !== 'multi' || i % 3 === 0).map((l) => [l, ((waves(P[k], l) % 1) + 1) % 1]), color: cols[k], width: k === st.kind ? 2.4 : 1.2, label: t(KINDS[k]), points: k === 'multi' })),
      hlines: [{ y: 0.25, color: 'rgba(255,255,255,0.4)' }], vlines: [{ x: st.lam, color: 'rgba(255,255,255,0.35)' }], legend: true,
    });
  }

  function drawLeak(ctx, w, hh) {
    const st = ctl.state, P = plates(st), cols = { zero: '#7fd68f', multi: '#ff6a5a', achro: '#6aa8ff' };
    plot(ctx, w, hh, {
      title: 'Mirror test: light leaking back through a circular polariser', x: { min: 400, max: 700, label: 'wavelength (nm)' }, y: { min: 0, max: 1, label: 'share leaking back' },
      series: Object.keys(P).map((k) => ({ data: LS.map((l) => [l, isolatorLeak(P[k], l)]), color: cols[k], width: k === st.kind ? 2.4 : 1.2, label: t(KINDS[k]) })), legend: true,
    });
    // swatches: the colour of the leaking light in daylight, at a brightness relative to the mirror image
    const ks = Object.keys(P), sw = 22;
    ks.forEach((k, i) => {
      const c = leakColour(P[k]), m = Math.max(...c.rgb, 1e-9), g = Math.min(1, c.Y * 8);
      const rgb = c.rgb.map((v) => Math.round(255 * encode(Math.max(0, (v / m) * g))));
      const x = w - 26 - (ks.length - 1 - i) * (sw + 8), y = 74;
      if (i === 0) { ctx.fillStyle = 'rgba(255,255,255,0.7)'; ctx.font = '10px Inter, system-ui, sans-serif'; ctx.textAlign = 'right'; ctx.fillText(t('leak colour (×8)'), x - 6, y + 15); ctx.textAlign = 'left'; }
      ctx.fillStyle = `rgb(${rgb[0]},${rgb[1]},${rgb[2]})`; ctx.fillRect(x, y, sw, sw);
      ctx.strokeStyle = cols[k]; ctx.strokeRect(x, y, sw, sw);
    });
  }

  function drawSplit(ctx, w, hh) {
    const st = ctl.state, P = plates(st), L = P[st.kind], as = Array.from({ length: 91 }, (_, i) => 2 * i);
    const ser = (k, col, lab) => ({ data: as.map((a) => [a, 100 * splitterShare(k, L, st.lam, a * D, F.Rs, F.Rp)]), color: col, width: 2, label: t(lab) });
    plot(ctx, w, hh, {
      title: t('A glass beam splitter at 45° behind the filter: share reflected as the filter turns, at {l} nm', { l: st.lam }), x: { min: 0, max: 180, label: 'filter rotation (°)' }, y: { min: 0, max: 11, label: 'reflected (%)' },
      series: [ser('linear', '#ffb547', N_('linear polariser')), ser('circular', '#7fd68f', N_('circular polariser')), ser('reversed', 'rgba(255,255,255,0.5)', N_('circular polariser, mounted backwards')),
        { data: as.filter((_, i) => i % 3 === 0).map((a) => [a, 100 * weighted(LS.filter((_, i) => i % 5 === 0), W.filter((_, i) => i % 5 === 0), (l) => splitterShare('circular', L, l, a * D, F.Rs, F.Rp))]), color: '#6ad7ff', width: 1.6, dash: [5, 3], label: t('circular polariser, daylight average') }],
      vlines: [{ x: st.al, color: 'rgba(255,255,255,0.4)' }], legend: true,
    });
  }

  update();

  root.append(rule(String.raw`\[d_{\lambda/4} = \frac{\lambda_0}{4\,(n_e - n_o)}\]
<p>Quartz's birefringence is 0.0092 at 550 nm, so a zero-order quarter-wave plate for green light is only 15 µm thick, too thin to handle; manufacturers cement two thicker plates with crossed axes, or use a multi-order plate (\(m + \tfrac14\) waves), whose retardance changes \(4m + 1\) times faster with colour.</p>`,
    String.raw`A quarter wave is exact at the design wavelength only: a zero-order quartz plate for 550 nm gives 0.34 waves at 420 nm and 0.20 at 680 nm. The formula ignores the change of birefringence with temperature and with the angle of the light through the plate (thick plates are more sensitive to both).`));
  root.append(theory('Retarders and circular polarisers', String.raw`
<div class="theory-cols"><div>
<h3>Retardance</h3>
<p>In a uniaxial crystal cut with its optic axis in the plate's face, light polarised along the axis travels with index \(n_e\), across it with \(n_o\). After a thickness \(d\) the two components are out of step by \(\Gamma = 2\pi(n_e - n_o)d/\lambda\). Both indices come from measured Sellmeier equations: quartz from Ghosh (1999), magnesium fluoride from Dodge (1984). Quartz has \(n_e - n_o = 0.0091\) at 589 nm, MgF₂ 0.0118.</p>
<h3>Zero-order, multi-order, achromatic</h3>
<p>A zero-order plate has \(\Gamma = \pi/2\) at \(\lambda_0\); since \(\Gamma \propto (n_e - n_o)/\lambda\), it drifts slowly with colour. A multi-order plate has \(\Gamma = 2\pi(m + \tfrac14)\); being \(4m+1\) times thicker, it drifts \(4m+1\) times faster: every colour lands somewhere else on the Poincaré sphere. Two plates of different crystals with crossed axes subtract their retardances, \(\Gamma = 2\pi(\Delta n_1 d_1 - \Delta n_2 d_2)/\lambda\); choosing \(d_1, d_2\) so that \(\Gamma = \pi/2\) at 460 and 650 nm (two linear equations) gives an achromatic plate, here about 228 µm of MgF₂ against 279 µm of quartz, within 0.03 waves of a quarter from 420 to 680 nm (0.21 waves at 400 nm).</p>
<h3>Jones calculus and the Poincaré sphere</h3>
<p>A retarder with its slow axis at \(\theta\) is \(R(-\theta)\,\mathrm{diag}(e^{-i\Gamma/2}, e^{i\Gamma/2})\,R(\theta)\); a polariser is \(R(-\theta)\,\mathrm{diag}(1, 0)\,R(\theta)\). The Stokes vector \((S_1, S_2, S_3)/S_0\) of the result is a point on the Poincaré sphere: linear states on the equator, circular at the poles. Linear light at \(\theta = 45^\circ\) to a retarder moves along a great circle through the poles; with \(S_3 = 2\,\mathrm{Im}(E_x^*E_y)\) and the slow axis at \(\theta\), \(S_3/S_0 = \sin\Gamma\sin2\theta\). (Which pole is called right-handed differs between textbooks; the page labels the poles by the sign of \(S_3\).)</p>
</div><div>
<h3>The camera's circular polariser</h3>
<p>Autofocus and metering modules in reflex cameras are fed by partly reflecting mirrors, whose reflectance differs for s and p polarisation; for bare glass at 45° the page uses Fresnel's equations, 9.7 % and 0.9 %. Behind a linear polariser the share sent to the sensor module then depends on how the filter is turned, and exposure and focus err. Behind a circular polariser (linear polariser, then a quarter-wave plate at 45°) the light is circular and splits evenly whatever the rotation; away from the design wavelength it is elliptical and the split swings a little. Averaged over daylight, the zero-order plate's errors on either side of the design wavelength largely cancel (5.26–5.35 %, against 0.9–9.7 % behind a linear polariser); the achromat, whose retardance stays on one side of a quarter wave, keeps a slightly larger swing (5.07–5.54 %). The filter still blocks glare, because the polarising sheet faces the scene. Mounted backwards, the plate comes first: the light leaving the filter is linear, so the split swings as behind a linear polariser, and polarised glare reaches the sheet already circular, so half of it passes whatever the rotation and the filter no longer controls it.</p>
<h3>The mirror test</h3>
<p>Held against a mirror, a circular polariser blocks its own reflection: on the way back the plate is passed again (in the mirror's reversed frame), the circular light becomes linear and crossed with the polariser. A plate of retardance \(\Gamma\) lets \(\cos^2\Gamma\) back out, zero at the design wavelength and a little at both ends of the spectrum; the swatches show the colour of that leak in daylight, the purplish tint seen when trying it.</p>
<h3>Approximations</h3>
<p>Ideal polarisers; light at normal incidence through the plates; no reflections inside the plates or the filter; the beam splitter is bare glass; room temperature. Camera filters use a stretched polymer film as the quarter-wave retarder rather than a crystal plate; its dispersion differs, so the filter's behaviour away from its design wavelength (and the mirror-test colour) is modelled here with crystal plates, not measured on a real filter.</p>
</div></div>`));
  root.append(references([
    'G. Ghosh, “Dispersion-equation coefficients for the refractive index and birefringence of calcite and quartz crystals”, <em>Optics Communications</em> 163, 95–102 (1999).',
    'M. J. Dodge, “Refractive properties of magnesium fluoride”, <em>Applied Optics</em> 23, 1980–1985 (1984).',
    'M. Born &amp; E. Wolf, <i>Principles of Optics</i>, 7th ed., Cambridge University Press (1999), ch. 15: optics of crystals.',
    'R. C. Jones, “A new calculus for the treatment of optical systems. I.”, <em>Journal of the Optical Society of America</em> 31, 488–493 (1941).',
  ]));

  return () => { [sphere, ret, leak, split].forEach((x) => x.destroy()); };
}
