import { h, controls, stage, readouts, texNum } from '../lib/ui.js';
import { paintMap, toe, keyOf } from '../lib/pixels.js';
import { header, lab, idea, rule, theory, references, liveCalc } from '../lib/page.js';
import { latest } from '../lib/compute.js';
import { wait } from '../lib/budget.js';
import { plot } from '../lib/plot.js';
import { lut } from '../lib/color.js';
import { twoMirror, conics, seidelTwoMirror, fieldPoly, rmsPoly, astigNodes, sum, THREF } from '../lib/fieldpsf.js';
import { J, astigOf, comaOf } from '../lib/fieldtrace.js';
import { t, N_ } from '../lib/i18n.js';

const INF = lut('inferno'), VIR = lut('viridis');
const TELS = {
  hubble: { name: N_('Hubble-like: 2.4 m, f/24, primary f/2.3'), D: 2.4, N: 24, N1: 2.3, b: 1.5, eps: 0.33 },
  amateur: { name: N_('Observatory RC: 0.4 m, f/8, primary f/3'), D: 0.4, N: 8, N1: 3, b: 0.25, eps: 0.42 },
};
const FORMS = { cassegrain: N_('Classical Cassegrain'), rc: 'Ritchey–Chrétien', dk: 'Dall–Kirkham' };
const ARCMIN = Math.PI / 180 / 60;
// Traced telescopes: the obstruction left out of the wavefront fit, the pupil the PSFs are computed
// on (rFit: the fit circle's radius in the aperture's units) and, for JWST, the off-axis field the
// instruments use (centre in degrees; NIRCam's detectors are centred at V3 ≈ −493″) with the
// detector refocused there.
const TRACED = {
  hubble: { eps: 0.33, aperture: { type: 'circle', obstruction: 0.33, spiders: 4, spiderWidth: 0.012, rotation: 45 }, rFit: 1 },
  tma: { eps: 0.11, aperture: { type: 'circle', obstruction: 0.11 }, rFit: 1 },
  jwst: { eps: 0.11, aperture: { type: 'jwst' }, rFit: 3.3, centre: [0, -8.2 / 60], refocus: true },
};
const PSFCELLS = [0, 5, 10]; // rows and columns of the 11 × 11 map whose PSFs are computed

export default function mount(root, meta) {
  root.append(header({ ...meta, domains: ['space'] }));
  root.append(idea(String.raw`<p>A telescope is sharpest in the middle of its view. Away from the centre, stars gradually turn into small comets, crosses or blobs, because mirrors that are perfect on the axis cannot also be perfect at an angle. Designers choose mirror shapes that keep the sharp area as large as possible.</p>
<p>The mirrors must also stay in place to within a few thousandths of a millimetre. Shift the small secondary mirror slightly and the sharpest spot moves away from the centre, or splits in two. Hubble's famous flaw was a main mirror polished to a very slightly wrong shape.</p>`, [
    "Compare <strong>Classical Cassegrain</strong> and <strong>Ritchey–Chrétien</strong>: the RC keeps stars round much farther from the centre.",
    "Press the <strong>Hubble 1990</strong> button: every star in the field is blurred by the primary mirror's wrong shape.",
    "Choose <strong>JWST</strong> as the traced telescope and predict: will its stars, 8 arcminutes from the axis, be as sharp as on the axis? Check the Strehl numbers under the traced PSFs.",
  ]));

  const ctl = controls({
    tel: { type: 'select', label: 'Telescope', value: 'hubble', options: Object.entries(TELS).map(([k, t]) => [k, t.name]) },
    form: { type: 'seg', label: 'Design', value: 'rc', options: Object.entries(FORMS).map(([k, t]) => [k, t]) },
    field: { type: 'range', label: 'Half-width of the field shown', min: 0.5, max: 15, step: 0.5, value: 4, unit: "'" },
    lam: { type: 'range', label: 'Wavelength', min: 400, max: 1600, step: 10, value: 600, unit: 'nm' },
    curved: { type: 'toggle', label: 'Detector on the medial focal surface (else flat)', value: true },
    hd: { type: 'heading', label: 'Errors' },
    dK: { type: 'range', label: 'Primary conic error ΔK₁', min: -0.02, max: 0.02, step: 0.0005, value: 0, fmt: (v) => (v >= 0 ? '+' : '−') + Math.abs(v).toFixed(4) },
    dz: { type: 'range', label: 'Secondary despace (towards the primary)', min: -300, max: 300, step: 1, value: 0, unit: 'µm' },
    dx: { type: 'range', label: 'Secondary decentre', min: -200, max: 200, step: 2, value: 0, unit: 'µm' },
    tx: { type: 'range', label: 'Secondary tilt', min: -60, max: 60, step: 1, value: 0, unit: '″' },
    hr: { type: 'heading', label: 'Real rays' },
    sys: { type: 'select', label: 'Traced telescope', value: 'hubble', options: [['hubble', 'Hubble (as designed)'], ['tma', 'Three-mirror anastigmat (JWST layout)'], ['jwst', 'JWST (published prescription, off-axis field)']], hint: 'The same field and errors, traced exactly through the mirrors' },
  }, () => update());
  const hubble = h('button.btn', { type: 'button', onclick: () => { ctl.set.tel('hubble'); ctl.set.form('rc'); ctl.set.dK(-0.0116); ctl.set.dz(0); ctl.set.dx(0); ctl.set.tx(0); update(); } }, t('Hubble in 1990: K₁ = −1.0139'));
  const ro = h('div'), ro2 = h('div');
  const calc = liveCalc();
  const mosaic = stage({ aspect: 1, label: 'PSFs across the field, with Strehl', draw: drawMosaic, minH: 260 });
  const map = stage({ aspect: 1, label: 'RMS wavefront error over the field', draw: drawMap, minH: 260 });
  const curve = stage({ aspect: 2.2, label: '', draw: drawCurve, cls: 'plain', minH: 220 });
  const note = h('p.note', {}, t('Computing PSFs in the worker…'));
  const ffd = stage({ aspect: 1, label: 'Full-field display from real rays', draw: drawFFD, minH: 260 });
  const terms = stage({ aspect: 1, label: '', draw: drawTerms, cls: 'plain', minH: 260 });
  const note2 = h('p.note', {}, t('Tracing rays across the field…'));
  const tpsf = stage({ aspect: 1, label: 'PSFs from the traced wavefronts, with Strehl', draw: drawTraced, minH: 260 });
  const note3 = h('p.note', {});
  root.append(lab([h('div.grid-2', {}, mosaic.el, map.el), note, h('div.card', { style: { padding: '6px' } }, curve.el), h('div.grid-2', {}, ffd.el, h('div.card', { style: { padding: '6px' } }, terms.el)), note2, h('div.grid-2', {}, tpsf.el, h('div', {}, note3))], [h('div.card', {}, ctl.el, h('div', { style: { marginTop: '8px' } }, hubble)), h('div.card', {}, ro, ro2), calc.el]));

  const job = latest('fieldPSF'), traceJob = latest('fieldMap'), psfJob = latest('tracedPSF');
  let R = null, S = null, F = null, T2 = null, timer = 0, psfKey = '';
  // real rays: the slowest part of the page, so only where a dragged slider pauses
  let lastKey = '';
  function traceMap() {
    const st = ctl.state, key = JSON.stringify([st.sys, st.dK, st.dz, st.dx, st.tx, st.field, st.curved]);
    // the wavelength and the telescope of the panels above do not change the traced wavefront
    if (F && key === lastKey) { showTraced(); return; }
    lastKey = key;
    clearTimeout(timer);
    timer = setTimeout(() => {
      const q = ctl.state, err = { dK: q.dK, dz: q.dz * 1e-6, dx: q.dx * 1e-6, tx: q.tx / 206265 };
      const X = TRACED[q.sys];
      traceJob('fieldMap', { id: q.sys, err, field: q.field / 60, centre: X.centre, refocus: X.refocus, aperture: X.aperture, rFit: X.rFit, G: 11, nc: 24, curved: q.curved, n: 20 }).then((r) => {
        F = { ...r, st: { ...q } };
        showTraced();
      }, (e) => console.error(e));
    }, F ? wait('fieldMap', 150) : 0);
    if (F && F.st.sys !== st.sys) { F = null; T2 = null; psfKey = ''; ffd.redraw(); terms.redraw(); tpsf.redraw(); }
  }
  // PSFs at the corners and the centre of the traced map, at the page's wavelength
  function tracedPSF() {
    if (!F) return;
    const lam = ctl.state.lam, key = `${keyOf(F)}|${lam}`;
    if (key === psfKey) return;
    psfKey = key;
    const X = TRACED[F.st.sys], zs = PSFCELLS.flatMap((j) => PSFCELLS.map((i) => F.z.slice((j * F.G + i) * J, (j * F.G + i + 1) * J)));
    psfJob('tracedPSF', { zs, aperture: X.aperture, rFit: X.rFit, lam, n: 128, Dpx: 48, crop: 64 }).then((pts) => {
      T2 = { pts, F, lam };
      const alias = Math.max(...pts.map((p) => p.grad)) > 0.5;
      note3.textContent = t('Corners and centre of the traced map: the wavefronts are rebuilt from their 28 Zernike terms on the telescope’s real pupil, at {lam} nm. Each stamp spans {s} λ/D.', { lam, s: (64 * 48 / 128).toFixed(0) }) + (alias ? ' ' + t('Some wavefronts are too steep to sample even at 96 pupil pixels (over half a wave per pixel): those PSFs are only indicative.') : '');
      tpsf.redraw();
    }, (e) => console.error(e));
  }
  function drawTraced(ctx, w, hh) {
    ctx.fillStyle = '#000'; ctx.fillRect(0, 0, w, hh);
    if (!T2) return;
    const g = PSFCELLS.length, C = T2.pts[0].C, sz = Math.min(w, hh) - 4, x0 = (w - sz) / 2, y0 = (hh - sz) / 2, cs = sz / g;
    T2.pts.forEach((p, k) => paintMap(tpsf, { x: x0 + (k % g) * cs, y: y0 + Math.floor(k / g) * cs, w: cs, h: cs },
      { a: p.I, w: C, h: C, lut: INF, pre: (v) => Math.log10(Math.max(v, 1e-6)), value: (v) => toe(1 + v / 4) }, keyOf(T2), k));
    ctx.strokeStyle = 'rgba(255,255,255,0.12)';
    for (let k = 1; k < g; k++) { ctx.beginPath(); ctx.moveTo(x0 + k * cs, y0); ctx.lineTo(x0 + k * cs, y0 + sz); ctx.moveTo(x0, y0 + k * cs); ctx.lineTo(x0 + sz, y0 + k * cs); ctx.stroke(); }
    ctx.font = '10px "JetBrains Mono", monospace'; ctx.fillStyle = 'rgba(255,255,255,0.85)';
    T2.pts.forEach((p, k) => ctx.fillText(p.strehl.toFixed(2), x0 + (k % g) * cs + 4, y0 + Math.floor(k / g) * cs + cs - 5));
  }
  function model(st) {
    const T = TELS[st.tel], t = twoMirror(T), c = conics(t, st.form), K1 = c.K1 + st.dK, sd = seidelTwoMirror(t, K1, c.K2, st.dz * 1e-6);
    const mis = { dx: st.dx * 1e-6, dy: 0, tx: (st.tx / 206265), ty: 0 };
    return { T, t, K1, K2: c.K2, sd, mis, hmax: (st.field * ARCMIN) / THREF };
  }
  function update() {
    const st = ctl.state;
    S = model(st);
    const { T, t: tel, K1, K2, sd, mis, hmax } = S, lam = st.lam * 1e-9; // tel: the two-mirror design (t is the translator)
    // field map: RMS on a grid, computed here (polynomial, cheap)
    const G = 41, rms = new Float64Array(G * G);
    for (let j = 0; j < G; j++) for (let i = 0; i < G; i++) rms[j * G + i] = rmsPoly(fieldPoly(sd, [(-1 + (2 * i) / (G - 1)) * hmax, (1 - (2 * j) / (G - 1)) * hmax], mis, st.curved), T.eps, 12, 24);
    S.map = { G, rms };
    S.nodes = astigNodes(sd, mis);
    const b0 = fieldPoly(sd, [0, 0], mis).b, b1 = fieldPoly(sd, [1, 0], mis).b, w131 = b1[0] - b0[0];
    S.comaZero = Math.abs(w131) > 1e-15 ? [-b0[0] / w131, -b0[1] / w131] : null;
    const W = (k, f) => sum(sd, k) / f, ub = st.field * ARCMIN / THREF;
    const lamD = (lam / T.D) * 206265e3;
    ro.replaceChildren(readouts([
      ['Conic constants K₁, K₂', `${K1.toFixed(4)}, ${K2.toFixed(3)}`],
      ['Secondary: magnification, distance', `${tel.m.toFixed(2)}, ${tel.d.toFixed(3)} m`],
      ['Diffraction limit λ/D', lamD.toFixed(1) + ' mas'],
      ['Diffraction-limited field (RMS < λ/14)', dlField(st, lam) ],
      ['Coma-free point', S.comaZero ? `(${(S.comaZero[0] * THREF / ARCMIN).toFixed(1)}′, ${(S.comaZero[1] * THREF / ARCMIN).toFixed(1)}′)` : t('none: coma is the same everywhere')],
    ]));
    calc.say(t('Stars are diffraction-limited (RMS error below λ/14) over a field of <strong>{v1}</strong>; the diffraction limit itself is {lamD} mas.', { v1: dlField(st, lam), lamD: lamD.toFixed(1) }));
    calc.set(String.raw`\begin{aligned}
    W_{040} &= \tfrac18 S_I = ${texNum(W('SI', 8) * 1e9, 3)}\ \text{nm}\\
    W_{131} &= \tfrac12 S_{II}\,H = ${texNum(W('SII', 2) * ub * 1e9, 3)}\ \text{nm}\\
    W_{222} &= \tfrac12 S_{III}\,H^2 = ${texNum(W('SIII', 2) * ub * ub * 1e9, 3)}\ \text{nm}\\
    W_{220} &= \tfrac14 S_{IV}\,H^2 = ${texNum(W('SIV', 4) * ub * ub * 1e9, 3)}\ \text{nm}\\
    &\quad(H = ${texNum(st.field, 3)}'\text{, field edge})
    \end{aligned}`);
    map.redraw(); curve.redraw();
    traceMap();
    note.textContent = t('Computing PSFs in the worker…');
    job('fieldPSF', { tel, K1, K2, dz: st.dz * 1e-6, mis, field: st.field * ARCMIN, grid: 5, lam, eps: T.eps, spiders: 4, n: 128, Dpx: 48, crop: 64, curved: st.curved }).then((r) => {
      R = r;
      const alias = Math.max(...r.pts.map((p) => p.grad)) > 0.5;
      note.textContent = t('5 × 5 field points, ±{f}′. Each stamp spans {s} λ/D; Strehl relative to the unaberrated pupil.', { f: st.field, s: (64 * 48 / 128).toFixed(0) }) + (alias ? ' ' + t('Some wavefronts are too steep to sample even at 96 pupil pixels (over half a wave per pixel): those PSFs are only indicative.') : '');
      mosaic.redraw();
    });
  }
  function dlField(st, lam) {
    // largest field radius along +x (aligned, current detector) with RMS below λ/14
    const sd = S.sd;
    let lo = 0;
    for (let a = 0.05; a <= 60; a += 0.05) { if (rmsPoly(fieldPoly(sd, [(a * ARCMIN) / THREF, 0], S.mis, st.curved), S.T.eps, 12, 24) > lam / 14) break; lo = a; }
    return lo >= 60 ? '> 60′' : lo ? `±${lo.toFixed(2)}′` : t('none');
  }
  function drawMosaic(ctx, w, hh) {
    ctx.fillStyle = '#000'; ctx.fillRect(0, 0, w, hh);
    if (!R) return;
    const g = 5, C = R.pts[0].C, sz = Math.min(w, hh) - 4, x0 = (w - sz) / 2, y0 = (hh - sz) / 2, cs = sz / g;
    R.pts.forEach((p, k) => paintMap(mosaic, { x: x0 + (k % g) * cs, y: y0 + Math.floor(k / g) * cs, w: cs, h: cs },
      { a: p.I, w: C, h: C, lut: INF, pre: (v) => Math.log10(Math.max(v, 1e-6)), value: (v) => toe(1 + v / 4) }, keyOf(R), k));
    ctx.strokeStyle = 'rgba(255,255,255,0.12)';
    for (let k = 1; k < g; k++) { ctx.beginPath(); ctx.moveTo(x0 + k * cs, y0); ctx.lineTo(x0 + k * cs, y0 + sz); ctx.moveTo(x0, y0 + k * cs); ctx.lineTo(x0 + sz, y0 + k * cs); ctx.stroke(); }
    ctx.font = '10px "JetBrains Mono", monospace'; ctx.fillStyle = 'rgba(255,255,255,0.85)';
    R.pts.forEach((p, k) => ctx.fillText(p.strehl.toFixed(2), x0 + (k % g) * cs + 4, y0 + Math.floor(k / g) * cs + cs - 5));
  }
  function drawMap(ctx, w, hh) {
    ctx.fillStyle = '#000'; ctx.fillRect(0, 0, w, hh);
    if (!S) return;
    const { G, rms } = S.map, lam = ctl.state.lam * 1e-9, top = Math.max(lam / 28, ...rms);
    const sz = Math.min(w, hh) - 4, x0 = (w - sz) / 2, y0 = (hh - sz) / 2, hmax = S.hmax;
    paintMap(map, { x: x0, y: y0, w: sz, h: sz }, { a: rms, w: G, h: G, lut: VIR, value: (v) => v / top }, `${keyOf(S)}|${top}`);
    ctx.fillStyle = 'rgba(0,0,0,0.5)'; ctx.fillRect(0, 0, w, 26); // keeps the stage label readable
    // diffraction-limited contour: mark cells below λ/14
    ctx.fillStyle = 'rgba(255,255,255,0.9)';
    const cell = sz / G;
    for (let j = 0; j < G; j++) for (let i = 0; i < G; i++) {
      const k = j * G + i, inside = rms[k] < lam / 14;
      if (i < G - 1 && inside !== rms[k + 1] < lam / 14) ctx.fillRect(x0 + (i + 1) * cell - 1, y0 + j * cell + cell / 2 - 1, 2, 2);
      if (j < G - 1 && inside !== rms[k + G] < lam / 14) ctx.fillRect(x0 + i * cell + cell / 2 - 1, y0 + (j + 1) * cell - 1, 2, 2);
    }
    const P = (H) => [x0 + sz / 2 + (H[0] / hmax) * (sz / 2), y0 + sz / 2 - (H[1] / hmax) * (sz / 2)];
    ctx.strokeStyle = '#ffb547'; ctx.lineWidth = 2;
    for (const n of S.nodes) {
      const [px, py] = P(n);
      if (px < x0 - 4 || px > x0 + sz + 4 || py < y0 - 4 || py > y0 + sz + 4) continue;
      ctx.beginPath(); ctx.moveTo(px - 6, py - 6); ctx.lineTo(px + 6, py + 6); ctx.moveTo(px - 6, py + 6); ctx.lineTo(px + 6, py - 6); ctx.stroke();
    }
    if (S.comaZero) { const [px, py] = P(S.comaZero); ctx.strokeStyle = '#6ad7ff'; ctx.beginPath(); ctx.arc(px, py, 7, 0, 2 * Math.PI); ctx.stroke(); }
    ctx.lineWidth = 1;
    const lbl = `0 … ${(top * 1e9).toFixed(0)} nm · × astig. nodes · ○ coma zero · dots λ/14`;
    ctx.font = '10.5px "JetBrains Mono", monospace'; ctx.fillStyle = 'rgba(0,0,0,0.6)'; ctx.fillRect(4, hh - 22, ctx.measureText(lbl).width + 8, 18);
    ctx.fillStyle = 'rgba(255,255,255,0.9)'; ctx.fillText(lbl, 8, hh - 9);
  }
  function drawCurve(ctx, w, hh) {
    if (!S) return;
    const st = ctl.state, T = S.T, tel = S.t, lam = st.lam * 1e-9, fmax = Math.max(st.field * 1.5, 1), xs = Array.from({ length: 80 }, (_, i) => (fmax * (i + 0.5)) / 80);
    const colors = { cassegrain: '#6ad7ff', rc: '#ffb547', dk: '#c58bff' };
    const series = Object.keys(FORMS).map((f) => {
      const c = conics(tel, f), sd = seidelTwoMirror(tel, c.K1, c.K2);
      return { data: xs.map((a) => [a, Math.max(1, rmsPoly(fieldPoly(sd, [(a * ARCMIN) / THREF, 0], {}, st.curved), T.eps, 12, 24) * 1e9)]), color: colors[f], width: f === st.form ? 2.4 : 1.3, label: t('{form} (aligned)', { form: t(FORMS[f]) }) };
    });
    series.push({ data: xs.map((a) => [a, Math.max(1, rmsPoly(fieldPoly(S.sd, [(a * ARCMIN) / THREF, 0], S.mis, st.curved), T.eps, 12, 24) * 1e9)]), color: '#fff', width: 1.6, dash: [5, 3], label: t('current, with errors') });
    plot(ctx, w, hh, {
      title: 'RMS wavefront error along the field (+x)', x: { min: 0, max: fmax, label: 'field angle (arcmin)' }, y: { min: 1, max: 1e4, log: true, label: 'RMS (nm)' },
      series, hlines: [{ y: (lam / 14) * 1e9, color: 'rgba(120,230,160,0.6)' }], vlines: [{ x: st.field, color: 'rgba(255,255,255,0.25)' }],
      legend: true,
    });
  }

  // growth exponent n of a term ∝ Hⁿ along +x, between half the field and its edge (real rays)
  function growth(f) {
    const c = F.curve, nc = c.x.length, k1 = Math.round(nc / 3 - 0.5), k2 = Math.round((2 * nc) / 3 - 0.5);
    const a = f(k1), b = f(k2);
    return a > 1e-3 && b > 1e-3 ? (Math.log(b / a) / Math.log(c.x[k2] / c.x[k1])).toFixed(1) : '–';
  }
  const am = (deg) => { const v = (deg * 60).toFixed(1); return v === '-0.0' ? '0.0' : v; }; // arcminutes, without a negative zero
  const amp = (k, a, b) => Math.hypot(F.curve.z[k * J + a], F.curve.z[k * J + b]);
  function showTraced() {
    const st = F.st, lam = ctl.state.lam;
    let worst = 0;
    for (const v of F.rms) if (v > worst) worst = v;
    const zs = F.zeros, ok = zs.roots.length && zs.r2 > 0.9;
    const zeroText = ok ? zs.roots.map((r) => `(${am(r[0])}′, ${am(r[1])}′)`).join(', ') : t('not a quadratic: higher orders dominate');
    ro2.replaceChildren(readouts([
      ['Real rays: largest RMS in the field', `${worst.toFixed(worst < 10 ? 2 : 0)} nm (λ/${(lam / worst).toFixed(worst > lam ? 2 : 0)})`],
      ['Real rays: growth of astigmatism, coma (n in Hⁿ)', `${growth((k) => amp(k, 4, 5))}, ${growth((k) => amp(k, 6, 7))}`],
      ['Real rays: zeros of the astigmatism', zeroText],
    ]));
    note2.textContent = t('{n} × {n} field points traced with {r} rays each; Zernike fit through sixth order over the telescope’s own pupil: its outline and central obstruction ({o}). Detector: {d}.', { n: F.G, r: F.rays, o: st.sys === 'jwst' ? t('18 hexagonal segments') : `ε = ${TRACED[st.sys].eps}`, d: st.curved ? t('on the aligned design’s focal surface') : t('flat, at the nominal focus') })
      + (st.sys === 'tma' ? ' ' + t('The three-mirror anastigmat is a Korsch design with JWST’s first-order layout, made for this page, centred and unfolded: not JWST’s own prescription or measured field dependence.') : '')
      + (st.sys === 'jwst' ? ' ' + t('JWST as published (McElwain et al. 2023), unfolded at its flat steering mirror. The map is centred on the instruments’ field, {c}′ from the axis, and the detector is refocused there, as the secondary mirror is in flight. The conics are published to four digits, which alone can leave about 10 nm of spherical aberration.', { c: Math.hypot(...F.centre) * 60 }) : '');
    ffd.redraw(); terms.redraw(); tracedPSF();
  }
  function drawFFD(ctx, w, hh) {
    ctx.fillStyle = '#000'; ctx.fillRect(0, 0, w, hh);
    if (!F) return;
    const { G, rms, z, half } = F, lam = ctl.state.lam;
    let top = lam / 28, smax = lam / 28;
    for (let k = 0; k < G * G; k++) {
      top = Math.max(top, rms[k]);
      smax = Math.max(smax, Math.hypot(...astigOf(z, k * J)), Math.hypot(...comaOf(z, k * J)));
    }
    const sz = Math.min(w, hh) - 4, x0 = (w - sz) / 2, y0 = (hh - sz) / 2, cs = sz / G;
    paintMap(ffd, { x: x0, y: y0, w: sz, h: sz }, { a: rms, w: G, h: G, lut: VIR, value: (v) => (v / top) * 0.8 }, `${keyOf(F)}|${top}`);
    ctx.fillStyle = 'rgba(0,0,0,0.5)'; ctx.fillRect(0, 0, w, 26);
    ctx.lineCap = 'round';
    for (let j = 0; j < G; j++) for (let i = 0; i < G; i++) {
      const k = j * G + i, cx = x0 + (i + 0.5) * cs, cy = y0 + (j + 0.5) * cs;
      // astigmatism: a line along its axis (half the angle of Z6 + iZ5), length ∝ amplitude
      const [ar, ai] = astigOf(z, k * J), La = (0.46 * cs * Math.hypot(ar, ai)) / smax, ph = Math.atan2(ai, ar) / 2;
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(cx - La * Math.cos(ph), cy + La * Math.sin(ph)); ctx.lineTo(cx + La * Math.cos(ph), cy - La * Math.sin(ph)); ctx.stroke();
      // coma: an arrow from the field point in the direction of Z8 + iZ7
      const [cr, ci] = comaOf(z, k * J), Lc = (0.46 * cs * Math.hypot(cr, ci)) / smax, pc = Math.atan2(ci, cr);
      ctx.strokeStyle = '#6ad7ff'; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Lc * Math.cos(pc), cy - Lc * Math.sin(pc)); ctx.stroke();
      ctx.fillStyle = '#6ad7ff'; ctx.beginPath(); ctx.arc(cx, cy, 1.6, 0, 2 * Math.PI); ctx.fill();
    }
    const P = (H) => [x0 + sz / 2 + ((H[0] - F.centre[0]) / half) * (sz / 2), y0 + sz / 2 - ((H[1] - F.centre[1]) / half) * (sz / 2)];
    const inside = ([px, py]) => px > x0 - 4 && px < x0 + sz + 4 && py > y0 - 4 && py < y0 + sz + 4;
    if (F.zeros.r2 > 0.9) {
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 2;
      for (const r of F.zeros.roots) { const [px, py] = P(r); if (!inside([px, py])) continue; ctx.beginPath(); ctx.moveTo(px, py - 8); ctx.lineTo(px + 8, py); ctx.lineTo(px, py + 8); ctx.lineTo(px - 8, py); ctx.closePath(); ctx.stroke(); }
    }
    // the nodes of third-order theory, when both panels show the same telescope
    if (S && F.st.sys === 'hubble' && ctl.state.tel === 'hubble') {
      ctx.strokeStyle = '#ffb547'; ctx.lineWidth = 2;
      for (const n of S.nodes) { const [px, py] = P([(n[0] * THREF * 180) / Math.PI, (n[1] * THREF * 180) / Math.PI]); if (!inside([px, py])) continue; ctx.beginPath(); ctx.moveTo(px - 5, py - 5); ctx.lineTo(px + 5, py + 5); ctx.moveTo(px - 5, py + 5); ctx.lineTo(px + 5, py - 5); ctx.stroke(); }
    }
    ctx.lineWidth = 1; ctx.lineCap = 'butt';
    const lbl = t('0 … {top} nm · lines: astigmatism · cyan: coma · ◇ zeros', { top: top.toFixed(top < 10 ? 1 : 0) });
    ctx.font = '10.5px "JetBrains Mono", monospace'; ctx.fillStyle = 'rgba(0,0,0,0.6)'; ctx.fillRect(4, hh - 22, ctx.measureText(lbl).width + 8, 18);
    ctx.fillStyle = 'rgba(255,255,255,0.9)'; ctx.fillText(lbl, 8, hh - 9);
  }
  function drawTerms(ctx, w, hh) {
    if (!F) return;
    const c = F.curve, nc = c.x.length, xs = Array.from(c.x, (v) => v * 60), Z = (k, j) => Math.abs(c.z[k * J + j]);
    const defs = [
      [N_('RMS'), '#ffffff', (k) => c.rms[k], 2.2],
      [N_('Defocus'), '#ff8f6b', (k) => Z(k, 3)],
      [N_('Astigmatism'), '#ffb547', (k) => amp(k, 4, 5)],
      [N_('Coma'), '#6ad7ff', (k) => amp(k, 6, 7)],
      [N_('Trefoil'), '#c58bff', (k) => amp(k, 8, 9)],
      [N_('Spherical'), '#7fd68f', (k) => Z(k, 10)],
      [N_('Secondary astigmatism'), '#ff8fb8', (k) => amp(k, 11, 12)],
    ];
    let top = 0;
    const series = defs.map(([label, color, f, width]) => {
      const data = xs.map((x, k) => [x, f(k)]);
      for (const [, v] of data) if (v > top) top = v;
      return { data, color, width: width || 1.4, label };
    });
    const ymax = 10 ** Math.ceil(Math.log10(Math.max(top, 1e-3))), lam = ctl.state.lam;
    const rc = Math.hypot(...F.centre) * 60, edges = rc ? [rc - F.st.field, rc + F.st.field].filter((x) => x > 0) : [F.st.field];
    plot(ctx, w, hh, {
      title: rc ? N_('Zernike terms from the axis outwards, real rays') : N_('Zernike terms along the field (+x), real rays'), x: { min: xs[0], max: xs[nc - 1], log: true, label: 'field angle (arcmin)' }, y: { min: ymax * 1e-5, max: ymax, log: true, label: 'amplitude (nm)' },
      series, hlines: lam / 14 < ymax ? [{ y: lam / 14, color: 'rgba(120,230,160,0.6)' }] : [], vlines: edges.map((x) => ({ x, color: 'rgba(255,255,255,0.25)' })), legend: true,
    });
  }

  update();

  root.append(rule(String.raw`\[W_\text{coma} \propto H,\qquad W_\text{astigmatism} \propto H^2\]
<p>Coma grows in proportion to the field angle \(H\), astigmatism and field curvature with its square: twice as far from the axis, the comet tails double but the astigmatic blur quadruples. A classical Cassegrain is free of spherical aberration only; a Ritchey–Chrétien also removes coma, so its leftover astigmatism takes over only farther out. That is why Hubble, Keck and most large modern telescopes are Ritchey–Chrétiens.</p>`,
    String.raw`These are third-order (Seidel) laws, accurate for the small fields of large telescopes. Wide fields add higher orders, misaligned mirrors add terms centred away from the axis (nodal aberration theory, used on this page), and the shape and tilt of the detector decide which field points are in focus.`));
  root.append(theory('Aberrations across the field', String.raw`
<div class="theory-cols"><div>
<h3>Third-order aberrations, mirror by mirror</h3>
<p>A paraxial marginal ray \((y, u)\) and chief ray \((\bar y, \bar u)\) traced through the telescope give, at each mirror, the refraction invariants \(A = n(u + yc)\) and \(\bar A = n(\bar u + \bar y c)\). A mirror is a refraction into \(n' = -n\). The Seidel sums of the spherical surface are</p>
\[S_I = -A^2 y\,\Delta\!\left(\tfrac un\right),\quad S_{II} = -A\bar A y\,\Delta\!\left(\tfrac un\right),\quad S_{III} = -\bar A^2 y\,\Delta\!\left(\tfrac un\right),\quad S_{IV} = -\mathcal H^2 c\,\Delta\!\left(\tfrac1n\right),\]
<p>and a conic constant \(K\) adds \(\delta S_I = K c^3\,\Delta n\,y^4\) with \(\delta S_{II} = \delta S_I\,\bar y/y\) and \(\delta S_{III} = \delta S_I\,(\bar y/y)^2\). The wavefront at normalised pupil \(\boldsymbol\rho\) and field \(\mathbf H\) is</p>
\[W = \tfrac18 S_I\rho^4 + \tfrac12 S_{II}(\mathbf H\cdot\boldsymbol\rho)\rho^2 + \tfrac12 S_{III}(\mathbf H\cdot\boldsymbol\rho)^2 + \tfrac14 S_{IV}H^2\rho^2.\]
<p>A classical Cassegrain has a parabolic primary, so \(S_I = 0\), but it keeps the coma of a paraboloid of the same focal length. Ritchey and Chrétien chose both conics to cancel \(S_I\) and \(S_{II}\). For Hubble's first-order layout this gives \(K_1 = -1.0023\), \(K_2 = -1.497\), the values it was built to. A Dall–Kirkham uses a spherical secondary, which is easy to make, and pays with several times the coma. What remains in an RC is astigmatism, growing as \(H^2\), and field curvature, which instruments remove by refocusing or with field flatteners (the detector toggle).</p>
</div><div>
<h3>Misalignment: nodal aberration theory</h3>
<p>When the secondary is decentred or tilted, each surface's aberration field is centred on its own point \(\boldsymbol\sigma_j\), and \(\mathbf H\) becomes \(\mathbf H - \boldsymbol\sigma_j\) in that surface's terms (Thompson 2005). For the sphere, \(\boldsymbol\sigma = n c\,\boldsymbol\delta_\text{CoC}/\bar A\), set by the displacement of its centre of curvature. For the conic cap, \(\boldsymbol\sigma = \boldsymbol\delta_\text{vertex}/\bar y\). Because an RC has \(\sum W_{131} = 0\), a decentred secondary leaves coma that is the <em>same at every field point</em>. Astigmatism, a quadratic in \(\mathbf H\), acquires two zeros, the <em>binodal</em> pattern. Both are what wavefront sensing across the field of a real observatory reveals.</p>
<h3>Hubble's spherical aberration</h3>
<p>Hubble's primary was polished to \(K_1 = -1.0139\) instead of \(-1.0023\): 2.2 µm too flat at the edge. Doubled on reflection, this gives \(W_{040}\approx 4.5\) µm, about 0.3 µm RMS at best focus, and the core of the PSF lost most of its light. Press the button and refocus with the despace slider (best focus is near +190 µm, where defocus balances \(W_{040}\)): the Strehl never recovers. COSTAR and WFPC2 corrected it in 1993 with optics that had the opposite spherical aberration.</p>
<h3>Real rays and the three-mirror anastigmat</h3>
<p>The lower panels do not use the expansion. At each of 11 × 11 field points, 316 rays are aimed through a grid on the primary mirror (the aperture stop) and traced exactly through the conic mirrors. Their optical paths are compared with the reference sphere centred where the chief ray meets the detector, and a least-squares fit of the 28 Zernike polynomials through sixth radial order gives defocus \(Z_4\), astigmatism \(Z_5, Z_6\), coma \(Z_7, Z_8\) and the higher terms. In the full-field display each white line has the length of the astigmatism and lies along its axis, at half the angle of \(Z_6 + iZ_5\); each cyan arrow shows the coma \(Z_8 + iZ_7\). For Hubble the traced coefficients agree with the third-order values above to about 1 %, and a quadratic fitted to the traced astigmatism has its zeros on the nodes of nodal aberration theory.</p>
<p>A three-mirror anastigmat (Korsch 1977) uses its third mirror to make \(S_I = S_{II} = S_{III} = 0\), and radii with \(1/R_1 - 1/R_2 + 1/R_3 = 0\) flatten its field. What remains is of fifth order: terms of total degree six in field and aperture, such as elliptical coma \(W_{331}H^3\rho^3\cos\theta\) and \(W_{422}H^4\rho^2\cos^2\theta\). The traced coma therefore grows as \(H^3\) rather than \(H\), and the astigmatism about as \(H^4\) rather than \(H^2\), so the sharp field is much wider. That design is centred and made for this page.</p>
<h3>JWST's own prescription, used off axis</h3>
<p>The third traced telescope is JWST as published: the radii, conics and vertex positions of its primary, secondary and tertiary mirrors and its flat fine steering mirror (McElwain et al. 2023, Table 2). A flat mirror only folds the beam, so the trace unfolds it there without changing any wavefront. The mirrors are coaxial, but the instruments look \(8.2'\) off the axis: NIRCam's detectors are centred near \(V_3 = -493''\) on the sky. The intermediate image lies close to the tertiary, so on the axis the beam fills only a 121 mm circle there, while the 18′ × 9′ science field lands on one side of the mirror in a patch 660 mm × 452 mm, inside the tertiary's 728 mm × 517 mm.</p>
<p>Two checks come from the table itself. The primary and secondary together have a focal length of 59.55 m against the published 59.4 m. With the tertiary the paraxial focal length is 132.8 m and the focal ratio f/20.1, against the published 131.4 m and f/20. The table gives positions to 0.1 mm, and the three-mirror focal length changes by 8.5 % per millimetre of secondary spacing: moving the secondary 0.12 mm farther out gives 131.4 m. The rounding matters for the wavefront too: a primary conic one step of 5 × 10⁻⁵ away changes spherical aberration by 26 nm, so the 10–25 nm left across the field are as much the table's precision as the design's residual. Field curvature is not removed (\(1/R_1 - 1/R_2 + 1/R_3 \neq 0\)); the instruments' pick-off mirrors sit on the curved focal surface, which the detector toggle imitates, and the detector is refocused at the field centre, as the secondary mirror is focused in flight. STPSF (WebbPSF) does not trace the design: it interpolates measured and modelled Zernike maps across each instrument, which include polishing and alignment errors this page leaves out.</p>
<p>The PSF stamps beside the map use these traced wavefronts, rebuilt from their 28 terms on the real pupil: JWST's 18 hexagonal segments, its secondary obstruction and three struts; Hubble's obstruction and four spiders; a plain annulus for the Korsch design.</p>
<h3>Approximations</h3>
<p>The upper panels are third order only. The real-ray panels include every order, but keep only the 28 Zernike terms fitted over the telescope's own pupil, sampled on a 20 × 20 grid: its central obstruction and, for JWST, its outline of 18 hexagonal segments (the 7 mm gaps and the struts are finer than the grid). Over such a pupil the Zernike terms are not orthogonal, but the RMS left by the fit is exact for the sampled light. The detector is flat at the nominal focus, or follows the aligned design's focal surface, fitted as \(c_1H^2 + c_2H^4 + c_3H^6\). Manufacturing errors of the surfaces are left out. Monochromatic scalar FFT PSFs; distortion and pointing shifts are removed, so every stamp is centred; no detector sampling or jitter.</p>
</div></div>`));
  root.append(references([
    'W. T. Welford, <em>Aberrations of Optical Systems</em>, Adam Hilger (1986), ch. 8.',
    'D. J. Schroeder, <em>Astronomical Optics</em>, 2nd ed., Academic Press (2000), ch. 6 and 9.',
    'K. P. Thompson, “Description of the third-order optical aberrations of near-circular pupil optical systems without symmetry”, <em>J. Opt. Soc. Am. A</em> 22, 1389 (2005).',
    'L. Allen <em>et al.</em>, <em>The Hubble Space Telescope Optical Systems Failure Report</em>, NASA TM-103443 (1990).',
    'M. D. Perrin <em>et al.</em>, “Updated point spread function simulations for JWST with WebbPSF”, <em>Proc. SPIE</em> 9143, 91433X (2014).',
    'D. Korsch, “Anastigmatic three-mirror telescope,” <i>Applied Optics</i> 16, 2074–2077 (1977).',
    'M. W. McElwain <em>et al.</em>, “The James Webb Space Telescope Mission: Optical Telescope Element Design, Development, and Performance”, <em>Publ. Astron. Soc. Pac.</em> 135, 058001 (2023), Table 2.',
    'Space Telescope Science Institute, “NIRCam Apertures”, JWST User Documentation (JDox), V2/V3 reference positions of the NIRCam detectors.',
  ]));

  return () => { clearTimeout(timer); [mosaic, map, curve, ffd, terms, tpsf].forEach((x) => x.destroy()); };
}
