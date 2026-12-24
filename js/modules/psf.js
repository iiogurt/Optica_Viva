import { h, controls, stage, readouts, fmt, texNum, rafThrottle } from '../lib/ui.js';
import { header, lab, idea, rule, theory, references, liveCalc } from '../lib/page.js';
import { airy, besselJ1 as besselJ1x } from '../lib/pupil.js';
import { latest, taskTime } from '../lib/compute.js';
import { fits, observe } from '../lib/budget.js';
import { linspace } from '../lib/color.js';
import { paint, catmull, bilinear, toe, encode, edge } from '../lib/pixels.js';
import { plot } from '../lib/plot.js';
import { view3d } from '../lib/gl3d.js';
import { psfMesh } from '../lib/surf3d.js';
import { t, localNum, N_ } from '../lib/i18n.js';

const PRESETS = {
  circle: { label: N_('Circular (ideal lens)'), spec: { type: 'circle' } },
  hex: { label: N_('6-blade iris (straight)'), spec: { type: 'polygon', blades: 6, curvature: 0 } },
  five: { label: N_('5-blade iris → 10 spikes'), spec: { type: 'polygon', blades: 5, curvature: 0 } },
  seven: { label: N_('7-blade iris → 14 spikes'), spec: { type: 'polygon', blades: 7, curvature: 0 } },
  nine: { label: N_('9 rounded blades'), spec: { type: 'polygon', blades: 9, curvature: 0.6 } },
  newt: { label: N_('Newtonian (25 % obstruction, 4 vanes)'), spec: { type: 'circle', obstruction: 0.25, spiders: 4, spiderWidth: 0.012 } },
  cat: { label: N_('Mirror lens (40 % obstruction)'), spec: { type: 'circle', obstruction: 0.4 } },
  hubble: { label: N_('Hubble Space Telescope'), spec: { type: 'hubble' }, tel: true, D: 2.4 },
  jwst: { label: N_('James Webb Space Telescope'), spec: { type: 'jwst' }, tel: true, D: 6.6 },
  keck: { label: N_('Keck (10 m, segmented)'), spec: { type: 'keck' }, tel: true, D: 10.95 },
  elt: { label: N_('ELT (39 m, 798 segments)'), spec: { type: 'elt' }, tel: true, D: 39.3 },
  slits: { label: "Young's double slit", spec: { type: 'slits', slitWidth: 0.12, slitSep: 0.6 } },
  square: { label: N_('Square aperture'), spec: { type: 'square' } },
};
const BANDS = {
  mono: { label: 'Monochromatic 550 nm', lambdas: [550], ref: 550 },
  white: { label: 'White light 400–700 nm', lambdas: linspace(400, 700, 13), ref: 550 },
  nir: { label: 'Near-IR 1.7–2.3 µm (false colour)', lambdas: linspace(1700, 2300, 9), ref: 2000, falseColor: true },
};

export default function mount(root, meta) {
  root.append(header({ ...meta, domains: ['photo', 'video', 'space'] }));
  root.append(idea(String.raw`<p>Light is a wave, and a wave cannot be squeezed into a single point. Even a perfect lens turns each star into a small bright dot surrounded by faint rings, the <strong>Airy pattern</strong>. The wider the opening, the smaller the dot. That is why large telescopes see finer detail, and why stopping a camera lens far down makes photos softer.</p>
<p>The shape of the opening is written into the pattern too. A straight edge throws light sideways, at right angles to itself. A six-bladed iris therefore turns bright lights into six-pointed stars, and the struts that hold a telescope's small mirror make the spikes in Hubble and Webb pictures.</p>`, [
    'Choose <strong>Circular (ideal lens)</strong>: a dot and rings. Now guess what a <strong>Square aperture</strong> gives, then check.',
    'Choose the <strong>5-blade iris</strong> and count the spikes. Why 10 and not 5? (Each edge sends light both ways; with an even blade count the opposite spikes overlap.)',
    'Compare <strong>Hubble</strong> with <strong>James Webb</strong>: Webb\'s hexagonal mirror segments give six large spikes, and a strut adds two small ones.',
  ]));

  const ctl = controls({
    preset: { type: 'select', label: 'Aperture', value: 'jwst', options: Object.entries(PRESETS).map(([k, p]) => [k, p.label]) },
    blades: { type: 'range', label: 'Blades (iris presets)', min: 3, max: 16, step: 1, value: 6 },
    curvature: { type: 'range', label: 'Blade roundness', min: 0, max: 1, step: 0.01, value: 0, fmt: (v) => (v * 100).toFixed(0) + ' %' },
    band: { type: 'seg', label: 'Spectrum', value: 'nir', options: [['mono', 'Mono'], ['white', 'White'], ['nir', 'NIR']] },
    defocus: { type: 'range', label: 'Defocus Z₄ (waves RMS at λref)', min: -2, max: 2, step: 0.01, value: 0 },
    decades: { type: 'range', label: 'Display range (log decades)', min: 1, max: 7, step: 0.1, value: 5 },
    zoom: { type: 'range', label: 'Zoom', min: 1, max: 6, step: 0.05, value: 1.6, fmt: (v) => v.toFixed(1) + '×' },
    N: { type: 'range', label: 'Camera f-number (for µm scale)', min: 1, max: 32, log: true, value: 8, fmt: (v) => 'f/' + v.toPrecision(2) },
  }, (s) => { if (s.preset !== lastPreset && PRESETS[s.preset].spec.blades) { ctl.set.blades(PRESETS[s.preset].spec.blades); ctl.set.curvature(PRESETS[s.preset].spec.curvature); } lastPreset = s.preset; recompute(); });
  let lastPreset = ctl.state.preset;
  const ro = h('div');
  const calc = liveCalc();

  let data = null;

  const main = stage({ aspect: 1.25, label: 'Point-spread function (log intensity)', draw: drawPSF, minH: 300 });
  const pup = stage({ aspect: 1, label: 'Pupil P(x,y)', draw: drawPupil });
  const prof = stage({ aspect: 1, label: '', draw: drawProfile, cls: 'plain' });
  const ee = stage({ aspect: 1, label: '', draw: drawEE, cls: 'plain' });
  const v3 = view3d({ label: '3-D: the star image as a relief, height = log brightness, in its own colours', aspect: 1.8, minH: 260, yaw: -0.6, pitch: 0.6 });
  root.append(lab([main.el, v3.el, h('div.grid-3', {}, pup.el, prof.el, ee.el)], [h('div.card', {}, ctl.el), h('div.card', {}, ro), calc.el]));

  // Heavy work runs in the compute worker. While controls move, a 256² preview (same field of
  // view, Q = 2) answers quickly; the full 512² render (Q = 4) follows once input settles. Where
  // the budget predicts the full render within a frame, it is computed at once, without preview.
  const job = latest('psf');
  let fullTimer = 0;
  const fullCost = (n) => 50 + 21 * n; // ms on the reference machine for n wavelengths at 512²
  const recompute = () => {
    const st = ctl.state, P = PRESETS[st.preset];
    const spec = { ...P.spec };
    if (spec.type === 'polygon') { spec.blades = st.blades; spec.curvature = st.curvature; }
    const band = BANDS[st.band];
    const args = { spec, lambdas: band.lambdas, ref: band.ref, defocus: st.defocus, falseColor: !!band.falseColor };
    const show = (r, preview) => { data = { ...r, P, spec, band, preview }; update(); if (!preview) show3d(); };
    clearTimeout(fullTimer);
    const ref = fullCost(band.lambdas.length), full = () => {
      job('psfLab', { ...args, n: 512, Dpx: 128 }).then((r) => { observe(ref, taskTime('psfLab')); show(r, false); }).catch(console.error);
    };
    if (fits(ref)) { full(); return; }
    job('psfLab', { ...args, n: 256, Dpx: 128 }).then((r) => show(r, true)).catch(console.error);
    fullTimer = setTimeout(full, 300);
  };

  function update() {
    if (!data) return;
    const st = ctl.state, P = data.P, band = data.band;
    const lam = band.ref * 1e-9;
    const rows = [[N_('Open area / circumscribed disk'), (data.fill * 100).toFixed(1) + ' %'], ['Strehl ratio', data.strehl.toFixed(3)]];
    const ee1 = data.eeCurve.find((p) => p[0] >= 1.22)?.[1] ?? 0;
    rows.push([N_('Energy within r = 1.22 λ/D'), (ee1 * 100).toFixed(1) + ' %']);
    if (P.tel) {
      const th = (1.22 * lam) / P.D * 206265;
      rows.push([N_('Diameter D'), P.D + ' m'], ['Rayleigh 1.22 λ/D', fmt(th * 1000, 4) + ' mas'], ['λ/D', fmt((lam / P.D) * 206265 * 1000, 4) + ' mas']);
    } else {
      rows.push(['Airy radius 1.22 λN', fmt(1.22 * band.ref / 1000 * st.N, 3) + ' µm'], ['Airy diameter / 4.3 µm pixel', fmt((2.44 * band.ref / 1000 * st.N) / 4.3, 3) + ' px']);
    }
    if (data.spec.type === 'polygon') rows.push(['Diffraction spikes', `${st.blades % 2 ? 2 * st.blades : st.blades} (${st.blades} blades, ${st.blades % 2 ? 'odd → 2n' : 'even → n'})`]);
    ro.replaceChildren(readouts(rows));
    const D = P.tel ? P.D : null;
    const th = 1.22 * lam / D, d = 2.44 * band.ref / 1000 * st.N;
    calc.say((P.tel
      ? t('The finest detail the {tel} can separate at {lam} µm is about <strong>{mas} milliarcseconds</strong>: the size of a coin seen from {km} km.', { tel: P.label.replace(/ \(.*\)$/, ''), lam: fmt(band.ref / 1000, 3), mas: fmt(th * 206265 * 1000, 3), km: fmt(0.023 / th / 1000, 3) })
      : t('At f/{N} a point of light becomes a dot <strong>{d} µm</strong> across, {px} pixels on a sensor with 4.3 µm pixels.', { N: st.N.toPrecision(2), d: fmt(d, 3), px: fmt(d / 4.3, 2) }))
      + (st.defocus ? ' ' + t('Defocus has lowered the peak to {p} % of a perfect focus.', { p: (data.strehl * 100).toFixed(0) }) : ''));
    calc.set(P.tel
      ? String.raw`\begin{aligned}\theta_R &= 1.22\,\lambda/D\\ &= 1.22\times\frac{${texNum(band.ref / 1000, 3)}\,\mu\text{m}}{${D}\ \text{m}}\\ &= ${texNum((1.22 * lam / D) * 206265 * 1000, 4)}\ \text{mas}\\ \text{PSF}(\boldsymbol\theta) &= \Big|\mathcal F\{P\,e^{i2\pi W/\lambda}\}\Big|^2_{\,\mathbf f=\boldsymbol\theta/\lambda}\end{aligned}`
      : String.raw`\begin{aligned}I(v) &= \left[\frac{2J_1(v)}{v}\right]^2,\quad v = \frac{\pi r}{\lambda N}\\ r_\text{Airy} &= 1.22\,\lambda N = 1.22\times${texNum(band.ref / 1000, 3)}\times${texNum(st.N, 3)}\\ &= ${texNum(1.22 * band.ref / 1000 * st.N, 3)}\ \mu\text{m}\end{aligned}`);
    main.redraw(); pup.redraw(); prof.redraw(); ee.redraw();
  }

  // 3-D relief of the zoomed field (the full render only), in the PSF's own colours
  let shown3d = false;
  function show3d() {
    if (!v3.ok || !data) return;
    // the central third of the 2-D field, sampled about once per pixel
    const { n } = data, crop = Math.max(48, Math.round(n / ctl.state.zoom / 3));
    v3.setScene({ meshes: [{ mesh: psfMesh(data.Lm, n, { crop, res: Math.min(170, crop), height: 0.8, decades: 4, rgb: [data.R, data.G, data.B] }) }], lines: [], labels: [] }, shown3d);
    shown3d = true;
  }

  // The picture is drawn at the canvas's device pixels: each pixel samples the log brightness
  // (Catmull–Rom) and the colour (bilinear) of the computed field, then one tone curve maps the
  // chosen range of decades to brightness, keeping the hue.
  let field = null, fieldOf = null, ver = 0;
  function prepare() {
    if (fieldOf === data) return field;
    const { n } = data, N2 = n * n;
    let mx = 0; for (let k = 0; k < N2; k++) mx = Math.max(mx, data.Lm[k]);
    const logL = new Float32Array(N2), cr = new Float32Array(N2), cg = new Float32Array(N2), cb = new Float32Array(N2);
    for (let k = 0; k < N2; k++) {
      logL[k] = Math.log10(data.Lm[k] / mx + 1e-14);
      const r = Math.max(0, data.R[k]), g = Math.max(0, data.G[k]), b = Math.max(0, data.B[k]);
      const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
      if (lum > 0) { cr[k] = r / lum; cg[k] = g / lum; cb[k] = b / lum; } else cr[k] = cg[k] = cb[k] = 1;
    }
    fieldOf = data; ver++;
    return (field = { logL, cr, cg, cb });
  }

  function drawPSF(ctx, w, hh) {
    ctx.fillStyle = '#000'; ctx.fillRect(0, 0, w, hh);
    if (!data) return;
    const { n, Q } = data;
    const st = ctl.state, F = prepare();
    const crop = Math.round(n / st.zoom), off = Math.round((n - crop) / 2);
    const dec = st.decades;
    const side = Math.min(w, hh);
    paint(main, { x: (w - side) / 2, y: (hh - side) / 2, w: side, h: side }, (u, v, o) => {
      const x = off + u * crop - 0.5, y = off + v * crop - 0.5;
      const s = toe(1 + catmull(F.logL, n, n, x, y) / dec);
      if (s <= 0) return;
      let r = bilinear(F.cr, n, n, x, y) * s, g = bilinear(F.cg, n, n, x, y) * s, b = bilinear(F.cb, n, n, x, y) * s;
      const m = Math.max(r, g, b);
      if (m > 1) { r /= m; g /= m; b /= m; }
      o[0] = encode(r); o[1] = encode(g); o[2] = encode(b);
    }, `${ver}|${crop}|${dec}`);
    // scale bar in λ/D
    const pxPerLD = (side / crop) * Q;
    const nice = [1, 2, 5, 10, 20].find((v) => v * pxPerLD > side * 0.12) || 20;
    ctx.fillStyle = 'rgba(255,255,255,0.8)';
    ctx.fillRect((w - side) / 2 + 14, hh - 18, nice * pxPerLD, 2);
    ctx.font = '11px "JetBrains Mono", monospace'; ctx.textAlign = 'left';
    const P = data.P;
    const unit = P.tel ? `${nice} λ/D = ${fmt((nice * data.band.ref * 1e-9) / P.D * 206265 * 1000, 3)} mas` : `${nice} λN = ${fmt((nice * data.band.ref) / 1000 * st.N, 3)} µm`;
    ctx.fillText(unit, (w - side) / 2 + 14, hh - 24);
    ctx.textAlign = 'right';
    ctx.fillText(`${data.preview ? 'preview · ' : ''}${data.band.label}${st.defocus ? `  ·  defocus ${st.defocus} λ` : ''}`, (w + side) / 2 - 12, hh - 12);
  }

  function drawPupil(ctx, w, hh) {
    ctx.fillStyle = '#000'; ctx.fillRect(0, 0, w, hh);
    if (!data) return;
    const { n, Dpx, amp } = data; prepare();
    const crop = Dpx + 8, off = (n - crop) / 2, side = Math.min(w, hh) - 16;
    paint(pup, { x: (w - side) / 2, y: (hh - side) / 2, w: side, h: side }, (u, v, o) => {
      const a = edge(bilinear(amp, n, n, off + u * crop - 0.5, off + v * crop - 0.5), (side * pup.dpr) / crop);
      o[0] = encode(a); o[1] = encode(a * 0.6); o[2] = encode(a * 0.23);
    }, ver);
  }

  function drawProfile(ctx, w, hh) {
    if (!data) return;
    const eps = data.spec.type === 'circle' ? data.spec.obstruction || 0 : 0;
    const showAiry = data.spec.type === 'circle' && !data.spec.spiders;
    const an = [];
    for (let r = 0.01; r <= 12; r += 0.02) an.push([r, airy(Math.PI * r, eps) / airy(0, eps)]);
    plot(ctx, w, hh, {
      title: 'Azimuthal profile', x: { min: 0, max: 12, label: 'radius (λ/D)' }, y: { min: 1e-6, max: 1.2, log: true, label: 'normalised intensity' },
      series: [
        ...(showAiry ? [{ data: an, color: 'rgba(255,255,255,0.45)', width: 1, dash: [4, 3], label: 'analytic Airy (annular)' }] : []),
        { data: data.profCurve.filter((p) => p[0] <= 12), color: '#ffb547', width: 1.8, label: 'FFT (azimuthal mean)' },
      ],
      legend: true,
      vlines: [{ x: 1.22, color: 'rgba(106,215,255,0.6)', label: '1.22' }],
    });
  }

  function drawEE(ctx, w, hh) {
    if (!data) return;
    const ideal = [];
    for (let r = 0.02; r <= 12; r += 0.04) { const v = Math.PI * r; const j0 = besselJ0(v), j1 = besselJ1x(v); ideal.push([r, 1 - j0 * j0 - j1 * j1]); }
    plot(ctx, w, hh, {
      title: 'Encircled energy', x: { min: 0, max: 12, label: 'radius (λ/D)' }, y: { min: 0, max: 1, label: 'fraction' },
      series: [{ data: ideal, color: 'rgba(255,255,255,0.45)', width: 1, dash: [4, 3], label: 'clear circle: 1 − J₀² − J₁²' }, { data: data.eeCurve.filter((p) => p[0] <= 12), color: '#6ad7ff', width: 2, label: 'this pupil' }],
      legend: true,
      hlines: [{ y: 0.838, color: 'rgba(255,255,255,0.25)', label: '83.8 %' }],
    });
  }

  // The picture and its two charts are linked: a radius pointed at in one is marked in the others
  // (a ring on the picture, the readout on each chart).
  const ring = (r) => {
    const o = main.over();
    if (r == null || !data || !(r > 0)) return;
    const crop = Math.round(data.n / ctl.state.zoom), side = Math.min(main.w, main.h), px = (side / crop) * data.Q * r;
    if (px > side / 2) return;
    o.strokeStyle = 'rgba(255,255,255,0.8)'; o.lineWidth = 1.2; o.setLineDash([5, 4]);
    o.beginPath(); o.arc(main.w / 2, main.h / 2, px, 0, 7); o.stroke(); o.setLineDash([]);
    o.font = '11px "JetBrains Mono", monospace'; o.textAlign = 'center'; o.textBaseline = 'bottom'; o.fillStyle = '#fff';
    o.shadowColor = '#000'; o.shadowBlur = 4;
    o.fillText(`${localNum(fmt(r, 3))} λ/D`, main.w / 2, Math.max(14, main.h / 2 - px - 4));
  };
  prof.hover = (i) => { ring(i ? i.x : null); ee.mark(i ? i.x : null); };
  ee.hover = (i) => { ring(i ? i.x : null); prof.mark(i ? i.x : null); };
  const pointAt = rafThrottle((e) => {
    if (!data) return;
    const box = main.canvas.getBoundingClientRect(), crop = Math.round(data.n / ctl.state.zoom), side = Math.min(main.w, main.h);
    const r = Math.hypot(e.clientX - box.left - main.w / 2, e.clientY - box.top - main.h / 2) / ((side / crop) * data.Q);
    ring(r); prof.mark(r); ee.mark(r);
  });
  const pointOff = () => requestAnimationFrame(() => { ring(null); prof.mark(null); ee.mark(null); });
  main.canvas.addEventListener('pointermove', pointAt);
  main.canvas.addEventListener('pointerleave', pointOff);

  recompute();

  root.append(rule(String.raw`\[\theta \approx 1.22\,\frac{\lambda}{D}\qquad\text{on the sensor:}\qquad d_\text{Airy} = 2.44\,\lambda N \approx 1.3\,N\ \mu\text{m}\]
<p>The smallest angle a telescope of diameter \(D\) can resolve is about the wavelength \(\lambda\) divided by \(D\). Hubble (2.4 m) in green light: \(1.22 \times 0.55\,\mu\text{m} / 2.4\,\text{m} = 0.28\) µrad, or 0.06″. Double the mirror and the limit halves. In a camera the dot's diameter in micrometres is about 1.3 times the f-number for green light: about 10 µm at f/8, 21 µm at f/16.</p>
<p>Spikes: an iris with \(n\) straight blades gives \(n\) spikes when \(n\) is even and \(2n\) when it is odd.</p>`,
    String.raw`It describes a round, perfectly focused aperture. A central obstruction moves light from the core into the rings, aberrations and defocus spread it further, and on the ground the atmosphere usually blurs far more than diffraction does (see <a href="#/seeing">Atmospheric seeing</a>). The full model below computes the pattern for any aperture.`));
  root.append(theory('Fraunhofer diffraction by apertures', String.raw`
<div class="theory-cols"><div>
<h3>The PSF is the squared Fourier transform of the pupil</h3>
<p>With a lens of focal length \(f\), the field in the focal plane is the Fourier transform of the pupil function \(P(\mathbf x)\,e^{i2\pi W(\mathbf x)/\lambda}\) evaluated at spatial frequency \(\mathbf f = \mathbf u/(\lambda f)\), or equivalently at angle \(\boldsymbol\theta/\lambda\). For a clear circular pupil of diameter \(D\) this is the <strong>Airy pattern</strong>:</p>
\[I(\theta) = I_0\left[\frac{2J_1(v)}{v}\right]^2,\qquad v = \frac{\pi D\sin\theta}{\lambda}.\]
<p>The first dark ring lies at \(v = 3.8317\), so \(\theta = 1.22\,\lambda/D\), or \(r = 1.22\,\lambda N\) on the sensor. The encircled energy has the closed form \(\mathrm{EE}(v) = 1 - J_0^2(v) - J_1^2(v)\): 83.8 % falls inside the first dark ring and 91 % inside the second.</p>
<h3>Central obstruction</h3>
<p>For an annulus of obscuration ratio \(\varepsilon\), linearity of the transform gives</p>
\[I(v) = \frac{I_0}{(1-\varepsilon^2)^2}\left[\frac{2J_1(v)}{v} - \varepsilon^2\frac{2J_1(\varepsilon v)}{\varepsilon v}\right]^2.\]
<p>The core narrows slightly, which improves the Rayleigh limit, but energy moves into the rings: about 52 % of it sits outside the core at \(\varepsilon = 0.5\). This is why mirror lenses and Schmidt–Cassegrains render low-contrast images and "donut" bokeh.</p>
<h3>Polygonal irises and spikes</h3>
<p>The transform of a straight edge is a line perpendicular to that edge, with intensity falling as \(u^{-2}\). Compare this with the \(u^{-3}\) envelope of the Airy rings, which is why spikes outrun the halo. An iris with \(n\) blades has \(n\) edges. When \(n\) is even, opposite edges are parallel and their streaks overlap, giving \(n\) spikes. When \(n\) is odd, each streak points both ways, giving \(2n\) spikes. Curved blades smear each streak into a fan, which is the purpose of "rounded aperture" designs.</p>
</div><div>
<h3>Segmented telescopes: the array theorem</h3>
<p>A mirror made of identical segments at positions \(\mathbf r_j\) has pupil \(P = p * \sum_j\delta(\mathbf x - \mathbf r_j)\). By the convolution theorem, its PSF is the single-segment pattern multiplied by an <em>array factor</em>:</p>
\[\mathrm{PSF}(\mathbf f) = |\tilde p(\mathbf f)|^2\cdot\Big|\sum_j e^{-i2\pi\,\mathbf f\cdot\mathbf r_j}\Big|^2.\]
<p>The hexagonal segment envelope produces JWST's six bright spikes. The three secondary-mirror struts add two more, and the lower struts were placed so their spikes coincide with the hexagon spikes. The hexagonal lattice of the array factor imprints the faint six-fold "snowflake" of secondary peaks.</p>
<h3>Babinet's principle</h3>
<p>An opaque obstacle and the complementary aperture produce the same diffraction pattern away from the forward beam. A 5 cm strut therefore diffracts exactly as a 5 cm slit would. Spider vanes always make spikes perpendicular to themselves, and four vanes at 90° make the familiar "+".</p>
<h3>How this is computed</h3>
<p>The pupil is rasterised on a 512² grid with 4×4 supersampling per pixel. The anti-aliasing matters: an unfiltered hard edge has an unbounded spectrum and aliases into false spikes. Zero-padding by \(Q = 4\) gives PSF samples at \(\lambda/(4D)\). For white light, each wavelength's PSF is the reference PSF magnified by \(\lambda/\lambda_\text{ref}\) (exact when \(W = 0\)). When defocus is present, every wavelength gets its own FFT, because \(W/\lambda\) changes. Each wavelength is then weighted by the CIE 1931 colour-matching functions, so the outer rings take on their natural chromatic smear. Near-IR bands are mapped linearly onto visible hues, the same way JWST images are colour-coded.</p>
</div></div>`));
  root.append(references([
    'G. B. Airy, "On the diffraction of an object-glass with circular aperture", Trans. Camb. Phil. Soc. 5, 283 (1835).',
    'J. W. Goodman, <i>Introduction to Fourier Optics</i>, 4th ed. (2017), ch. 4–6.',
    'V. N. Mahajan, "Uniform versus Gaussian beams: a comparison of the effects of diffraction, obscuration, and aberrations", JOSA A 3, 470 (1986).',
    'M. D. Perrin et al., "Updated point spread function simulations for JWST with WebbPSF", Proc. SPIE 9143 (2014).',
    'J. E. Krist, R. N. Hook &amp; F. Stoehr, "20 years of Hubble Space Telescope optical modeling using Tiny Tim", Proc. SPIE 8127 (2011).',
  ]));
  return () => { [main, pup, prof, ee].forEach((s) => s.destroy()); v3.destroy(); };
}

// Bessel J0 and J1 (polynomial approximations, Abramowitz & Stegun 9.4) for the EE curve.
function besselJ0(x) {
  const ax = Math.abs(x);
  if (ax < 8) {
    const y = x * x;
    const a = 57568490574.0 + y * (-13362590354.0 + y * (651619640.7 + y * (-11214424.18 + y * (77392.33017 + y * -184.9052456))));
    const b = 57568490411.0 + y * (1029532985.0 + y * (9494680.718 + y * (59272.64853 + y * (267.8532712 + y))));
    return a / b;
  }
  const z = 8 / ax, y = z * z, xx = ax - 0.785398164;
  const a = 1 + y * (-0.1098628627e-2 + y * (0.2734510407e-4 + y * (-0.2073370639e-5 + y * 0.2093887211e-6)));
  const b = -0.1562499995e-1 + y * (0.1430488765e-3 + y * (-0.6911147651e-5 + y * (0.7621095161e-6 - y * 0.934935152e-7)));
  return Math.sqrt(0.636619772 / ax) * (Math.cos(xx) * a - z * Math.sin(xx) * b);
}
