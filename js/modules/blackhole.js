import { h, controls, stage, readouts, fmt, texNum, rafThrottle } from '../lib/ui.js';
import { paint, catmull } from '../lib/pixels.js';
import { header, lab, idea, rule, theory, references, liveCalc } from '../lib/page.js';
import { plot } from '../lib/plot.js';
import { lut } from '../lib/color.js';
import { parallel, rowBands, poolSize } from '../lib/compute.js';
import { passes } from '../lib/budget.js';
import { B_CRIT, R_ISCO, muasPerM, TARGETS, orbitTable } from '../lib/blackhole.js';
import { gpuDevice } from '../lib/gpu.js';
import { gpuDisk } from '../lib/bhgpu.js';
import { view3d } from '../lib/gl3d.js';
import { blackholeScene } from '../lib/blackhole3d.js';
import { t, N_, localNum } from '../lib/i18n.js';

const N = 220, FOV = 22; // pixels, half-width of the field in M
const HEAT = lut('inferno');

export default function mount(root, meta) {
  root.append(header({ ...meta, domains: ['space'] }));
  root.append(idea(String.raw`<p>A black hole bends light so strongly that light passing close to it can loop around it, or fall in and never come out. Seen from far away, it casts a dark "shadow" on the glowing gas swirling around it, about two and a half times wider than the hole's edge.</p>
<p>The gas is so hot that it glows, and it moves at a large fraction of the speed of light, so the side coming towards us looks brighter. Light from the gas behind the hole is bent over and under it, so we see the back of the disk too. A telescope as large as the Earth is needed to see this for real: the Event Horizon Telescope.</p>`, [
    'Tilt the disk with <strong>Inclination</strong> from 10° to 85°: the far side of the disk appears to rise above and below the shadow.',
    'Switch <strong>Images</strong> to <strong>Direct image only</strong>: the thin bright ring around the shadow disappears. Which light made it?',
    'Predict, then check: does the shadow of Sgr A*, 1600 times less massive than M87*, look bigger or smaller from Earth?',
  ]));

  const ctl = controls({
    target: { type: 'seg', label: 'Black hole', value: 'm87', options: [['m87', 'M87*'], ['sgra', 'Sgr A*']] },
    incl: { type: 'range', label: 'Inclination (line of sight to the disk axis)', min: 0, max: 89, step: 1, value: 17, unit: '°' },
    rOut: { type: 'range', label: 'Outer edge of the disk', min: 8, max: 22, step: 0.5, value: 20, unit: 'M' },
    order: { type: 'seg', label: 'Images', value: '3', options: [['1', 'Direct image only'], ['2', '+ lensed far side'], ['3', 'All orders']] },
    beam: { type: 'range', label: 'Telescope resolution (beam FWHM)', min: 2, max: 40, step: 0.5, value: 25, unit: 'µas' },
  }, () => update());
  const ro = h('div'), calc = liveCalc();
  const model = stage({ aspect: 1, label: 'The disk around the black hole, computed from the light paths', draw: (c, w, hh) => blit(c, w, hh, 'model'), minH: 240 });
  const eht = stage({ aspect: 1, label: 'As a telescope of this resolution sees it', draw: (c, w, hh) => blit(c, w, hh, 'eht'), minH: 240 });
  const cut = stage({ aspect: 2.4, label: 'Brightness along the horizontal line through the centre', draw: drawCut, minH: 180 });
  const v3 = view3d({ label: '3-D: light paths near the black hole, from falling in to looping round to escaping', aspect: 1.7, minH: 260, yaw: -0.3, pitch: 0.9 });
  root.append(lab([h('div.grid-2', {}, model.el, eht.el), cut.el, v3.el], [h('div.card', {}, ctl.el), h('div.card', {}, ro), calc.el]));
  v3.setScene(blackholeScene({ rOut: ctl.state.rOut }));

  // A quick picture (at least 220 pixels, one ray per pixel) answers each change; once the controls
  // settle the disk is traced again at the canvas's device pixels with 2×2 rays per pixel, as far as
  // the compute budget allows (600² takes 326 ms of work on the reference machine, shared by the
  // pool). Where the final picture fits within a frame there is no quick one.
  let img = null, blurred = null, n = N, ticket = 0, ver = 0, fullTimer = 0;
  async function render(fullOnly = false) {
    const my = ++ticket, st = ctl.state;
    const trace = async (size, ss) => {
      const parts = await parallel('bhRows', rowBands(size).map(([y0, y1]) => ({ N: size, fov: FOV, incl: (st.incl * Math.PI) / 180, rOut: st.rOut, maxOrder: +st.order, y0, y1, ss })));
      if (my !== ticket) return;
      img = new Float32Array(size * size); n = size;
      let off = 0;
      for (const p of parts) { img.set(p, off); off += p.length; }
      finish();
    };
    clearTimeout(fullTimer);
    // on the GPU: straight to the canvas's device pixels with 2 × 2 rays each, every change
    if (gpu) {
      const size = Math.max(N, devSize()), t0 = performance.now();
      const a = await gpu.render({ N: size, fov: FOV, incl: (st.incl * Math.PI) / 180, rOut: st.rOut, maxOrder: +st.order, ss: 2 });
      if (my !== ticket || !a) return;
      img = a; n = size; finish();
      judge(performance.now() - t0);
      return;
    }
    const z = sizes();
    if (!z.draft) return trace(z.full, 2);
    if (!fullOnly) await trace(z.draft, 1);
    if (my === ticket && z.full > z.draft * 1.2) fullTimer = setTimeout(() => trace(z.full, 2).catch(console.error), fullOnly ? 0 : 250);
  }
  // The GPU (WebGPU, bhgpu.js), where there is one, once the orbit table is built; given up for the
  // workers when its pictures take over 250 ms (median of the first three)
  let gpu = null, gpuMs = [];
  function judge(ms) {
    if (gpuMs.length >= 3) return;
    gpuMs.push(ms);
    if (gpuMs.length === 3 && gpuMs.sort((a, b) => a - b)[1] > 250) { gpu.destroy(); gpu = null; render().catch(console.error); }
  }
  gpuDevice().then((dev) => { if (!dev || ticket < 0) return; gpu = gpuDisk(dev, orbitTable()); render().catch(console.error); });
  const devSize = () => Math.round(Math.min(model.w || 0, model.h || 0) * (model.dpr || 1));
  const sizes = () => passes({ draft: N, full: Math.max(N, Math.min(900, devSize())), max: Math.max(N, devSize()), cost: [600, 326], workers: poolSize() });
  // enlarged or resized: trace again when the canvas holds clearly more (or fewer) pixels
  model.resized = () => { if (!img) return; if (gpu ? Math.abs(Math.max(N, devSize()) - n) > 0.15 * n : n > N && Math.abs(sizes().full - n) > 0.15 * n) render(true).catch(console.error); };
  // the telescope's view: the model blurred by a Gaussian beam of the chosen FWHM (in µas → pixels).
  // A wide beam is applied to a box-averaged copy (it removes the fine detail anyway); the picture
  // is resampled smoothly when drawn.
  function finish() {
    const st = ctl.state, T = TARGETS[st.target], perM = muasPerM(T.M, T.D), pxPerMuas = n / (2 * FOV * perM);
    const sigma = (st.beam / 2.3548) * pxPerMuas, f = Math.max(1, Math.floor(sigma / 6));
    const small = f > 1 ? boxDown(img, n, f) : img, m = Math.floor(n / f);
    blurred = { a: gaussBlur(small, m, sigma / f), n: m };
    ver++;
    model.redraw(); eht.redraw(); cut.redraw();
  }
  function boxDown(a, size, f) {
    const m = Math.floor(size / f), out = new Float32Array(m * m);
    for (let y = 0; y < m * f; y++) for (let x = 0; x < m * f; x++) out[Math.floor(y / f) * m + Math.floor(x / f)] += a[y * size + x];
    for (let k = 0; k < out.length; k++) out[k] /= f * f;
    return out;
  }
  function gaussBlur(a, n, s) {
    if (s < 0.3) return a.slice();
    const r = Math.ceil(3 * s), k = Array.from({ length: 2 * r + 1 }, (_, i) => Math.exp(-((i - r) ** 2) / (2 * s * s))), ks = k.reduce((p, q) => p + q, 0);
    const tmp = new Float32Array(n * n), out = new Float32Array(n * n);
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { let v = 0; for (let i = -r; i <= r; i++) { const xx = x + i; if (xx >= 0 && xx < n) v += a[y * n + xx] * k[i + r]; } tmp[y * n + x] = v / ks; }
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { let v = 0; for (let i = -r; i <= r; i++) { const yy = y + i; if (yy >= 0 && yy < n) v += tmp[yy * n + x] * k[i + r]; } out[y * n + x] = v / ks; }
    return out;
  }
  const maxOf = new WeakMap();
  const peak = (a) => { let m = maxOf.get(a); if (m == null) { m = 0; for (let k = 0; k < a.length; k++) if (a[k] > m) m = a[k]; maxOf.set(a, m || 1); } return m || 1; };
  // brightness^0.55 through the inferno table, interpolated between its 256 entries
  function blit(ctx, w, hh, which) {
    ctx.fillStyle = '#000'; ctx.fillRect(0, 0, w, hh);
    if (!img) return;
    const side = Math.min(w, hh), x0 = (w - side) / 2, y0 = (hh - side) / 2;
    const src = which === 'model' ? { a: img, n } : blurred, m = peak(src.a), sn = src.n;
    paint(which === 'model' ? model : eht, { x: x0, y: y0, w: side, h: side }, (u, v, o) => {
      const val = Math.max(0, catmull(src.a, sn, sn, u * sn - 0.5, v * sn - 0.5)) / m;
      if (val <= 0) return;
      const t = Math.min(255, 255 * Math.pow(val, 0.55)), i = Math.min(254, t | 0), f = t - i, a = i * 3, b = a + 3;
      o[0] = (HEAT[a] + (HEAT[b] - HEAT[a]) * f) / 255; o[1] = (HEAT[a + 1] + (HEAT[b + 1] - HEAT[a + 1]) * f) / 255; o[2] = (HEAT[a + 2] + (HEAT[b + 2] - HEAT[a + 2]) * f) / 255;
    }, `${ver}`);
    const st = ctl.state, T = TARGETS[st.target], perM = muasPerM(T.M, T.D), P = (m) => (m / FOV) * (side / 2);
    // the shadow's edge, b = 3√3 M, and a scale bar of 20 µas
    ctx.strokeStyle = 'rgba(106,215,255,0.45)'; ctx.setLineDash([3, 4]);
    ctx.beginPath(); ctx.arc(w / 2, hh / 2, P(B_CRIT), 0, 2 * Math.PI); ctx.stroke(); ctx.setLineDash([]);
    const bar = P(20 / perM);
    ctx.fillStyle = 'rgba(255,255,255,0.85)'; ctx.fillRect(x0 + 12, y0 + side - 16, bar, 2);
    ctx.font = '10.5px "JetBrains Mono", monospace'; ctx.textAlign = 'left'; ctx.fillText('20 µas', x0 + 16 + bar, y0 + side - 12);
    if (which === 'eht') { const rb = P(st.beam / perM) / 2; ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.beginPath(); ctx.arc(x0 + side - rb - 12, y0 + side - rb - 12, rb, 0, 2 * Math.PI); ctx.stroke(); }
  }
  function drawCut(ctx, w, hh) {
    if (!img) return;
    const st = ctl.state, T = TARGETS[st.target], perM = muasPerM(T.M, T.D);
    // the middle of the picture: its central row, or the mean of the two central rows
    const line = (a, size) => { const r0 = Math.floor((size - 1) / 2) * size, r1 = Math.ceil((size - 1) / 2) * size; return Array.from({ length: size }, (_, i) => (a[r0 + i] + a[r1 + i]) / 2); };
    const li = line(img, n), lb = line(blurred.a, blurred.n);
    const mi = Math.max(...li) || 1, mb = Math.max(...lb) || 1;
    const xs = (i, size) => ((i + 0.5) / size * 2 - 1) * FOV * perM;
    plot(ctx, w, hh, {
      x: { min: -FOV * perM, max: FOV * perM, label: 'angle on the sky (µas)' }, y: { min: 0, max: 1.1, label: 'brightness (relative)' },
      series: [
        { data: li.map((v, i) => [xs(i, n), v / mi]), color: 'rgba(255,181,71,0.75)', width: 1.2, label: N_('computed') },
        { data: lb.map((v, i) => [xs(i, lb.length), v / mb]), color: '#6ad7ff', width: 2, label: N_('at the telescope\'s resolution') },
      ],
      vlines: [{ x: -B_CRIT * perM, color: 'rgba(255,255,255,0.35)', label: '' }, { x: B_CRIT * perM, color: 'rgba(255,255,255,0.35)', label: N_('shadow edge') }],
      legend: true, padT: 32,
    });
  }

  // The two pictures and the brightness cut are linked: a position pointed at in one is marked in the
  // others (a vertical line on both pictures, the readout on the chart), in µas on the sky.
  const line = (x) => {
    for (const st of [model, eht]) {
      const o = st.over();
      if (x == null || !img) continue;
      const T = TARGETS[ctl.state.target], perM = muasPerM(T.M, T.D), side = Math.min(st.w, st.h), X = st.w / 2 + (x / (FOV * perM)) * (side / 2);
      if (Math.abs(X - st.w / 2) > side / 2) continue;
      o.strokeStyle = 'rgba(255,255,255,0.75)'; o.lineWidth = 1; o.setLineDash([4, 4]);
      o.beginPath(); o.moveTo(X, (st.h - side) / 2); o.lineTo(X, (st.h + side) / 2); o.stroke(); o.setLineDash([]);
      o.font = '11px "JetBrains Mono", monospace'; o.textAlign = 'center'; o.fillStyle = '#fff'; o.shadowColor = '#000'; o.shadowBlur = 4;
      o.fillText(`${localNum(fmt(x, 3))} µas`, Math.min(st.w - 40, Math.max(40, X)), (st.h + side) / 2 - 40); // clear of the sticky strip above
    }
  };
  cut.hover = (i) => line(i ? i.x : null);
  for (const st of [model, eht]) {
    const at = rafThrottle((e) => {
      if (!img) return;
      const T = TARGETS[ctl.state.target], perM = muasPerM(T.M, T.D), box = st.canvas.getBoundingClientRect(), side = Math.min(st.w, st.h);
      const x = ((e.clientX - box.left - st.w / 2) / (side / 2)) * FOV * perM;
      if (Math.abs(x) > FOV * perM) { line(null); cut.mark(null); return; }
      line(x); cut.mark(x);
    });
    st.canvas.addEventListener('pointermove', at);
    st.canvas.addEventListener('pointerleave', () => requestAnimationFrame(() => { line(null); cut.mark(null); }));
  }
  let lastROut = null, lastGeo = null;
  function update() {
    const st = ctl.state, T = TARGETS[st.target], perM = muasPerM(T.M, T.D), dSh = 2 * B_CRIT * perM;
    ro.replaceChildren(readouts([
      ['Size of one gravitational radius GM/c²', fmt(perM, 3) + ' µas'],
      ['Shadow diameter 2·3√3 GM/c²', fmt(dSh, 3) + ' µas'],
      ['Innermost stable orbit (6M), diameter', fmt(2 * R_ISCO * perM, 3) + ' µas'],
      ['Shadow / beam', fmt(dSh / st.beam, 3)],
    ]));
    calc.say(t('For {name} ({m} solar masses at {d}), one gravitational radius spans {pm} µas, so the shadow is <strong>{sh} µas</strong> across; with a {beam} µas beam the telescope resolves it {k} times over.', { name: st.target === 'm87' ? 'M87*' : 'Sgr A*', m: fmt(T.M, 2), d: st.target === 'm87' ? '16.8 Mpc' : '8.2 kpc', pm: fmt(perM, 3), sh: fmt(dSh, 3), beam: st.beam, k: fmt(dSh / st.beam, 2) }));
    calc.set(String.raw`\begin{aligned}
    \frac{d^2u}{d\varphi^2} &= 3\frac{GM}{c^2}u^2 - u,\quad u = \frac1r\\
    b_c &= 3\sqrt3\,\frac{GM}{c^2}\\
    \theta_\text{sh} &= \frac{2b_c}{D} = ${texNum(dSh, 3)}\ \mu\text{as}\\
    I_\text{obs} &= g^4 F(r),\quad g = \frac{\sqrt{1-3M/r}}{1-\Omega\lambda}
    \end{aligned}`);
    if (st.rOut !== lastROut) { lastROut = st.rOut; v3.setScene(blackholeScene({ rOut: st.rOut }), true); }
    // the beam and the target only change the blurred view and the scales: no new tracing
    const geo = `${st.incl}|${st.rOut}|${st.order}`;
    if (geo !== lastGeo || !img) { lastGeo = geo; render().catch(console.error); } else finish();
  }
  update();

  root.append(rule(String.raw`\[\theta_\text{shadow} = 2\sqrt{27}\,\frac{GM}{c^2D}\]
<p>Light passing a black hole of mass \(M\) closer than \(b_c = 3\sqrt3\,GM/c^2\) falls in, so a black hole against glowing gas shows a dark disk whose radius is \(\sqrt{27} \approx 5.2\) times its gravitational radius. For M87* (6.5 billion solar masses, 16.8 Mpc away) that is 40 µas across: the size of a doughnut on the Moon seen from Earth.</p>`,
    String.raw`Exact for a non-rotating (Schwarzschild) black hole seen from far away. Spin flattens and shifts the shadow by a few per cent, the bright ring sits slightly outside the shadow's edge (the EHT measured 42 ± 3 µas for M87*), and real emission comes from a thick, turbulent flow rather than a thin disk.`));
  root.append(theory('Light near a black hole', String.raw`
<div class="theory-cols"><div>
<h3>Photon orbits</h3>
<p>Outside a non-rotating mass \(M\) (Schwarzschild metric; \(G = c = M = 1\) below) a photon moves in a plane. With \(u = 1/r\) its orbit obeys</p>
\[\frac{d^2u}{d\varphi^2} + u = 3u^2,\qquad \left(\frac{du}{d\varphi}\right)^2 = \frac{1}{b^2} - u^2 + 2u^3,\]
<p>where \(b\) is the impact parameter, the photon's offset from the hole as seen by the distant observer. Far away the \(3u^2\) term is tiny and the deflection is \(4M/b\), twice Newton's value. At \(r = 3M\) light can orbit (the photon sphere); photons with \(b < 3\sqrt3\,M\) spiral in, those slightly above it wind around several times before escaping. The laboratory integrates the orbit by fourth-order Runge–Kutta in \(\varphi\) (step 0.004 rad) for about 1100 impact parameters, densest near \(3\sqrt3\), and checks the weak-field deflection \(4/b + 15\pi/(4b^2) + 128/(3b^3)\) and the capture threshold.</p>
<h3>Imaging a disk</h3>
<p>Following Luminet (1979), each pixel of the image is a ray traced back from the observer with impact parameter \(b\) and a direction on the sky. Its orbit plane cuts the disk plane along a line, so the ray crosses the disk at \(\varphi = \varphi_0, \varphi_0 + \pi, \dots\): the first crossing is the direct image, the next the lensed image of the disk's far side, and the following ones the thin photon ring. The first crossing between \(r = 6M\) (the innermost stable circular orbit) and the outer edge emits. The orbits depend only on \(b\), so they are tabulated once for 1131 impact parameters. The picture is then cheap per pixel: in the compute workers, a quick picture while the controls move and the canvas's device pixels with 2 × 2 rays once they rest. Where the browser offers a GPU (WebGPU), a compute shader reads the same table and draws the full picture at every change, in 32-bit floats; it agrees with the workers' image to \(10^{-6}\).</p>
</div><div>
<h3>Brightness: redshift and beaming</h3>
<p>The disk radiates the Page–Thorne flux \(F(r)\) of a thin disk around a Schwarzschild hole. Gas on circular orbits moves at \(\Omega = r^{-3/2}\); a photon of angular momentum \(\lambda\) about the disk axis reaches us with frequency ratio \(g = 1/[u^t(1 - \Omega\lambda)]\), \(u^t = (1 - 3/r)^{-1/2}\), combining gravitational redshift and the Doppler shift. Since \(I_\nu/\nu^3\) is conserved along a ray, the bolometric intensity scales as \(g^4\): the approaching side is much brighter.</p>
<h3>The Event Horizon Telescope</h3>
<p>The shadow of M87* is about 40 µas wide. Resolving it needs \(\lambda/B \approx\) 25 µas: radio telescopes across the Earth (\(B \approx\) 10 700 km) at \(\lambda\) = 1.3 mm, combined by very-long-baseline interferometry (see the interferometry laboratory). The "telescope" image here is the model blurred by a Gaussian beam of that width; real EHT images are reconstructed from sparse u-v coverage.</p>
<h3>Limits</h3>
<p>No spin (Kerr) and no thick or turbulent flow; the disk is geometrically thin and optically thick; emission is bolometric, without the 1.3 mm spectrum or synchrotron physics; the observer is at infinity.</p>
</div></div>`));
  root.append(references([
    'J.-P. Luminet, "Image of a spherical black hole with thin accretion disk", Astron. Astrophys. 75, 228 (1979).',
    'D. N. Page &amp; K. S. Thorne, "Disk-accretion onto a black hole. I. Time-averaged structure of accretion disk", ApJ 191, 499 (1974).',
    'Event Horizon Telescope Collaboration, "First M87 Event Horizon Telescope results. I. The shadow of the supermassive black hole", ApJL 875, L1 (2019).',
    'Event Horizon Telescope Collaboration, "First Sagittarius A* Event Horizon Telescope results. I.", ApJL 930, L12 (2022).',
    'S. Chandrasekhar, <i>The Mathematical Theory of Black Holes</i>, Oxford University Press (1983).',
  ]));
  return () => { ticket = -1e9; gpu?.destroy(); clearTimeout(fullTimer); [model, eht, cut, v3].forEach((s) => s.destroy()); };
}
