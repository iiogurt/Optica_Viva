import { h, controls, stage, readouts, debounce, imageCanvas, fmt, texNum } from '../lib/ui.js';
import { header, lab, idea, rule, theory, references, liveCalc } from '../lib/page.js';
import { LENSES, paraxial, autoSemiDiameters } from '../lib/raytrace.js';
import { paraxialGhosts } from '../lib/ghosts.js';
import { run, latest, taskTime } from '../lib/compute.js';
import { scale, observe } from '../lib/budget.js';
import { view3d } from '../lib/gl3d.js';
import { index } from '../lib/glass.js';
import { fresnel, stackReflectance, COATINGS } from '../lib/thinfilm.js';
import { spectralBasis, bandSamples, linspace, cmf, xyzToLinearRGB, gamutClip, oetf } from '../lib/color.js';
import { rasterAperture, psf, rescale } from '../lib/pupil.js';
import { plot, range } from '../lib/plot.js';
import { paint, encode } from '../lib/pixels.js';
import { makeScene, radiance, aces } from '../lib/flarescene.js';
import { t } from '../lib/i18n.js';

const LAMS = linspace(420, 680, 8);
const BASIS = spectralBasis(LAMS), FINE = bandSamples(LAMS, 8);

// Residual reflection colour of a coating (under an equal-energy illuminant, normalised).
function coatingColour(layers, ns, th) {
  let X = 0, Y = 0, Z = 0;
  for (let l = 400; l <= 700; l += 10) { const R = stackReflectance(layers, 1, ns, l, th).R; const [x, y, z] = cmf(l); X += R * x; Y += R * y; Z += R * z; }
  const rgb = gamutClip(xyzToLinearRGB([X, Y, Z]));
  const mx = Math.max(...rgb, 1e-9);
  return `rgb(${rgb.map((v) => Math.round(oetf(Math.max(0, v / mx)) * 255)).join(',')})`;
}

export default function mount(root, meta) {
  root.append(header({ ...meta, domains: ['photo', 'video', 'space'] }));
  root.append(idea(String.raw`<p>Each time light passes from air into glass, or back, a few per cent bounces back. Inside a lens with many surfaces, some of that light bounces twice and still reaches the sensor as a faint, displaced copy of a bright light, often in the shape of the aperture: a <strong>ghost</strong>. Pointing a camera near the sun can produce a whole chain of them.</p>
<p>Lens coatings are layers thinner than a wavelength that make the reflected light cancel itself out, cutting each reflection from about 4 % to well under 1 %. The star-shaped rays around a bright light have another cause: diffraction at the edges of the iris blades.</p>`, [
    "Set the coating to <strong>Uncoated</strong>, then back to a multi-layer coating: the ghosts become many times brighter without it.",
    "Change the <strong>Iris blades</strong> from 7 to 8: the sunstar goes from 14 rays to 8.",
    "Drag the sun across the frame: the ghosts move along a line through the image centre.",
  ]));

  const ctl = controls({
    model: { type: 'select', label: 'Ghost model', value: 'rays', options: [['rays', 'Real rays: exact trace of every ghost path'], ['paraxial', 'Paraxial: instant, ignores aberrations and vignetting']] },
    lens: { type: 'select', label: 'Lens', value: 'double-gauss', options: [['double-gauss', 'Double-Gauss 100 mm (11 surfaces)'], ['cooke', 'Cooke triplet 50 mm (6 surfaces)']] },
    coat: { type: 'select', label: 'Coating on every glass–air surface', value: 'mgf2', options: Object.entries(COATINGS).map(([k, c]) => [k, c.name]) },
    stopdown: { type: 'range', label: 'Stop down', min: 1, max: 6, log: true, value: 2, fmt: (v) => '×' + v.toFixed(2) + ' N' },
    blades: { type: 'range', label: 'Iris blades', min: 5, max: 10, step: 1, value: 7 },
    ev: { type: 'range', label: 'Source brightness', min: 0, max: 8, step: 0.1, value: 4.5, unit: 'EV' },
    angle: { type: 'range', label: 'Incidence angle for coating plots', min: 0, max: 60, step: 1, value: 0, unit: '°' },
  }, () => recompute());
  const ro = h('div');
  const rayNote = h('div.note', { role: 'status' });
  const calc = liveCalc();
  const view = stage({ aspect: 1.5, label: 'Drag the sun', draw: drawView, minH: 300 });
  const rplot = stage({ aspect: 1.5, label: '', draw: drawR, cls: 'plain' });
  const fplot = stage({ aspect: 1.5, label: '', draw: drawFresnel, cls: 'plain' });
  const v3 = view3d({ label: '3-D: the paths of the brightest ghosts, reflected twice inside the lens, and where they land', aspect: 2.2, minH: 240, yaw: -1.35, pitch: 0.18 });
  root.append(lab([view.el, rayNote, v3.el, h('div.grid-2', {}, h('div.card', { style: { padding: '6px' } }, rplot.el), h('div.card', { style: { padding: '6px' } }, fplot.el))], [h('div.card', {}, ctl.el), h('div.card', {}, ro), calc.el]));

  let sun = [0.68, 0.3];
  const move = (e) => { const r = view.canvas.getBoundingClientRect(); sun = [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height]; view.redraw(); requestRays(true); show3d(); };
  let dragging = false;
  view.canvas.tabIndex = 0;
  view.canvas.setAttribute('aria-label', 'Lens flare render. Arrow keys move the sun.');
  view.canvas.addEventListener('keydown', (e) => {
    const d = { ArrowLeft: [-0.02, 0], ArrowRight: [0.02, 0], ArrowUp: [0, -0.02], ArrowDown: [0, 0.02] }[e.key];
    if (!d) return;
    e.preventDefault(); sun = [Math.min(1, Math.max(0, sun[0] + d[0])), Math.min(1, Math.max(0, sun[1] + d[1]))]; view.redraw(); requestRays(true); show3d();
  });
  view.canvas.addEventListener('pointerdown', (e) => { dragging = true; view.canvas.setPointerCapture(e.pointerId); move(e); });
  view.canvas.addEventListener('pointermove', (e) => dragging && move(e));
  view.canvas.addEventListener('pointerup', () => { dragging = false; requestRays(false); });

  // Real-ray ghosts are traced in the worker: a draft (coarse grid) while the sun moves, then a
  // refined image. One job at a time; only the newest request waits, so dragging never queues.
  let rays = null, want = null, busy = false, alive = true, lastKey = '', toned = null;
  const sdCache = new Map();
  const setKey = () => G && JSON.stringify([G.st.lens, G.st.coat, G.st.stopdown, G.st.blades]);
  // the refined picture is 360 px wide (428 ms on the reference machine, growing about as W^1.2),
  // wider up to the canvas's device pixels where the compute budget allows
  const refinedW = () => scale(360, 428, { max: Math.max(360, Math.min(720, Math.round((view.w || 0) * (view.dpr || 1)))), exp: 1.2, step: 8 });
  // laid out or resized: trace again when the budget now asks for a different refined width
  // and up to 32 wavelengths instead of 8 where the refined pass still finishes within 1.5 s (a
  // coating's ghosts change colour within a few tens of nanometres; cost grows as about n^0.9)
  const refinedCost = (W, n) => 428 * (W / 360) ** 1.2 * (n / 8) ** 0.9;
  const refinedLams = (W) => linspace(420, 680, scale(8, refinedCost(W, 8), { max: 32, step: 8, exp: 0.9, target: 1500 }));
  view.resized = () => { if (rays && !rays.draft && rays.W !== refinedW()) requestRays(false, true); };
  function requestRays(draft, force = false) {
    if (!G || G.st.model !== 'rays') return;
    const key = setKey() + JSON.stringify(sun) + (draft ? 'd' : 'f');
    if (!force && (key === lastKey || (rays && rays.set === setKey() && rays.sun + '' === sun + '' && (draft || !rays.draft)))) return;
    lastKey = key;
    const th = [((sun[0] - 0.5) * 36) / G.par.efl, ((0.5 - sun[1]) * 24) / G.par.efl];
    want = { set: setKey(), sun: sun.slice(), draft, args: { lens: G.lens, sd: G.sd, coat: G.st.coat, blades: G.st.blades, lambdas: draft ? LAMS : refinedLams(refinedW()), theta: th, W: draft ? 240 : refinedW(), grid: draft ? 16 : 32, cull: 1e-6 } };
    if (!busy) pump();
  }
  function pump() {
    const job = want;
    want = null;
    if (!job || !alive) return;
    busy = true;
    rayNote.textContent = t('Tracing real rays through every ghost path…');
    const t0 = performance.now();
    run('flareGhosts', job.args).then((r) => {
      busy = false;
      if (!alive) return;
      rays = { ...r, set: job.set, sun: job.sun, draft: job.draft, nLam: job.args.lambdas.length, ms: performance.now() - t0 };
      if (!job.draft) observe(refinedCost(job.args.W, job.args.lambdas.length), taskTime('flareGhosts'));
      toned = null;
      view.redraw();
      if (want) pump();
      else if (job.draft && !dragging) requestRays(false);
      if (!busy) rayNote.textContent = (rays.draft ? t('Real-ray ghosts (draft): {paths} visible paths × {n} wavelengths, {k} k rays, {culled} paths too faint to show, {s} s.', { paths: rays.stats.paths, n: rays.nLam, k: (rays.stats.rays / 1000).toFixed(0), culled: rays.stats.culled, s: (rays.ms / 1000).toFixed(1) }) : t('Real-ray ghosts (refined): {paths} visible paths × {n} wavelengths, {k} k rays, {culled} paths too faint to show, {s} s.', { paths: rays.stats.paths, n: rays.nLam, k: (rays.stats.rays / 1000).toFixed(0), culled: rays.stats.culled, s: (rays.ms / 1000).toFixed(1) }));
    }, (e) => { busy = false; rayNote.textContent = t('Ghost tracing failed: {msg}', { msg: e.message }); });
  }
  // ghost image × gain, added to the display values like the paraxial ghosts' alpha (same
  // calibration in both models); cached per gain
  function rayImage(gain) {
    if (toned && toned.gain === gain) return toned.c;
    const { W, H, rgb } = rays, img = imageCanvas(W, H);
    for (let q = 0; q < W * H; q++) {
      for (let c = 0; c < 3; c++) img.data[q * 4 + c] = Math.min(1, rgb[q * 3 + c] * gain) * 255;
      img.data[q * 4 + 3] = 255;
    }
    img.put();
    toned = { gain, c: img.c };
    return img.c;
  }

  let G = null;
  // 3-D (in the worker), once the sun or the lens settles; the camera stays while the lens does
  const scene3dJob = latest('flare3d');
  let lens3d = '';
  const show3d = debounce(() => {
    if (!G || !alive) return;
    const st = G.st, theta = [((sun[0] - 0.5) * 36) / G.par.efl, ((0.5 - sun[1]) * 24) / G.par.efl];
    scene3dJob('flareScene3d', { lens: G.lens, sd: G.sd, coat: st.coat, blades: st.blades, theta }).then((sc) => {
      if (!alive) return;
      v3.setScene(sc, lens3d === st.lens);
      lens3d = st.lens;
    }, () => {});
  }, 300);
  const recompute = debounce(() => {
    const st = ctl.state, base = LENSES[st.lens];
    const lens = { ...base, epd: base.epd / st.stopdown };
    const par = paraxial(lens, 587.56);
    const layers = COATINGS[st.coat].layers(1.6);
    // per-surface reflectance per wavelength (coated if air on either side)
    const S = lens.surfaces;
    const reflect = (k, l) => {
      const n1 = k === 0 ? 1 : index(S[k - 1].glass, l), n2 = index(S[k].glass, l);
      if (Math.abs(n1 - n2) < 1e-6) return 0;
      const glassN = Math.max(n1, n2);
      return n1 === 1 || n2 === 1 ? stackReflectance(st.coat === 'graded' ? COATINGS.graded.layers(glassN) : layers, 1, glassN, l, 0).R : fresnel(n1, n2, 0).R;
    };
    const Rsurf = S.map((s, k) => LAMS.map((l) => reflect(k, l)));
    // the ghosts' colours integrate R_i R_j over each band (8 points), not just its centre: a
    // coating's two reflections change several-fold within 37 nm near the ends of the spectrum
    const Rfine = S.map((s, k) => FINE.fine.map((l) => reflect(k, l)));
    const ghosts = [];
    LAMS.forEach((l, li) => {
      const pl = paraxial(lens, l);
      for (const g of paraxialGhosts(lens, l, par.zImage)) {
        const R = Rsurf[g.i][li] * Rsurf[g.j][li];
        let Rb = 0;
        const rgb = [0, 0, 0];
        for (let f = li * FINE.sub; f < (li + 1) * FINE.sub; f++) { const v = Rfine[g.i][f] * Rfine[g.j][f], w = FINE.basis[f]; Rb += v / FINE.sub; rgb[0] += v * w[0]; rgb[1] += v * w[1]; rgb[2] += v * w[2]; }
        if (Rb < 1e-9) continue;
        const [A, B] = g.M, [C, D] = g.stopM;
        if (Math.abs(C) < 1e-9) continue;
        ghosts.push({ i: g.i, j: g.j, li, R, Rb, tint: rgb.map((v) => v / Rb), k: B - (A * D) / C, rho: Math.abs(A / C) * pl.stopR, flip: Math.sign(A / C) });
      }
    });
    const rEP = lens.epd / 2;
    const T = S.reduce((t, s, k) => t * (1 - Rsurf[k][3]), 1);
    const totalGhost = ghosts.filter((g) => g.li === 3).reduce((a, g) => a + g.R, 0);
    const brightest = ghosts.filter((g) => g.li === 3).map((g) => ({ ...g, E: g.R * (rEP / Math.max(g.rho, 0.05)) ** 2 })).sort((a, b) => b.E - a.E)[0];
    // starburst PSF of the polygonal iris (polychromatic, no aberration → exact λ-scaling)
    const n = 256, amp = rasterAperture({ type: 'polygon', blades: st.blades, curvature: 0 }, n, 48, 4);
    const I0 = psf(amp, null, n, 0.55).I;
    const Rr = new Float64Array(n * n), Gg = new Float64Array(n * n), Bb = new Float64Array(n * n);
    LAMS.forEach((l, li) => { const I = rescale(I0, n, l / 550); const [r, g, b] = BASIS[li]; for (let q = 0; q < n * n; q++) { Rr[q] += I[q] * r; Gg[q] += I[q] * g; Bb[q] += I[q] * b; } });
    let mx = 0; for (let q = 0; q < n * n; q++) mx = Math.max(mx, Gg[q]);
    const star = imageCanvas(n, n);
    for (let q = 0; q < n * n; q++) {
      const L = (0.2126 * Rr[q] + 0.7152 * Gg[q] + 0.0722 * Bb[q]) / mx;
      const rr = Math.hypot((q % n) - n / 2, Math.floor(q / n) - n / 2) / (n / 2);
      const win = rr < 1 ? Math.cos((Math.PI / 2) * rr) ** 2 : 0; // smooth fade so the field edge never shows
      const t = Math.max(0, 1 + Math.log10(L + 1e-12) / 4.5) * win;
      const s = t / Math.max(L, 1e-12) / mx;
      star.data[q * 4] = Math.min(255, oetf(Math.min(1, Rr[q] * s)) * 255);
      star.data[q * 4 + 1] = Math.min(255, oetf(Math.min(1, Gg[q] * s)) * 255);
      star.data[q * 4 + 2] = Math.min(255, oetf(Math.min(1, Bb[q] * s)) * 255);
      star.data[q * 4 + 3] = 255;
    }
    star.put();
    if (!sdCache.has(st.lens)) sdCache.set(st.lens, autoSemiDiameters(base));
    G = { lens, par, ghosts, rEP, st: { ...st }, Rsurf, T, totalGhost, brightest, star: star.c, sd: sdCache.get(st.lens) };
    show3d();
    if (st.model === 'rays') requestRays(true);
    else rayNote.textContent = t('Paraxial ghosts: each is a uniformly lit, scaled image of the iris, with no aberrations or vignetting.');
    const nGlassAir = Rsurf.filter((r) => r[3] > 0).length;
    ro.replaceChildren(readouts([
      ['Reflecting surfaces k', String(nGlassAir)],
      ['Two-reflection ghost paths k(k−1)/2', String((nGlassAir * (nGlassAir - 1)) / 2)],
      ['Mean surface reflectance (550 nm)', (Rsurf.filter((r) => r[3] > 0).reduce((a, r) => a + r[3], 0) / nGlassAir * 100).toFixed(2) + ' %'],
      ['Lens transmission Π(1−R)', (T * 100).toFixed(1) + ' %'],
      ['Total ghost energy / signal', (totalGhost * 100).toFixed(3) + ' %'],
      ['Brightest ghost (surfaces)', brightest ? `${brightest.i + 1} & ${brightest.j + 1}` : '—'],
      ['Working f-number', 'f/' + par.fnum.toFixed(1)],
    ]));
    const Rm = Rsurf[0][3];
    calc.say(t('This lens has {nGlassAir} glass–air surfaces, which allow {v2} two-reflection ghosts. Together they carry <strong>{v3} %</strong> of the light, and the lens transmits {v4} %.', { nGlassAir, v2: (nGlassAir * (nGlassAir - 1)) / 2, v3: (totalGhost * 100).toFixed(2), v4: (T * 100).toFixed(0) }));
    calc.set(String.raw`\begin{aligned}
    R_\perp &= \left(\tfrac{n_1-n_2}{n_1+n_2}\right)^2\\
    R_1(550) &= ${texNum(Rm * 100, 3)}\,\%\\
    E_g/E_\text{src} &\approx R_iR_j\,(r_{EP}/\rho_g)^2\\
    \rho_g &= |A/C|\,r_\text{stop}\\
    \mathbf y_g &= (B - AD/C)\,\theta\\
    T &= \textstyle\prod_k(1 - R_k) = ${texNum(T * 100, 3)}\,\%
    \end{aligned}`);
    view.redraw(); rplot.redraw(); fplot.redraw();
  }, 40);

  // the scene in linear light, mapped to the screen by one tone curve (js/lib/flarescene.js); the
  // ghosts and the sunstar are added on top as before
  const SCENE = makeScene(), px = [0, 0, 0], EXPOSE = 0.3;
  function drawView(ctx, w, hh) {
    const [su, sv] = sun, aspect = w / hh;
    paint(view, { x: 0, y: 0, w, h: hh }, (u, v, o) => {
      radiance(SCENE, u, v, su, sv, aspect, px);
      o[0] = encode(aces(px[0] * EXPOSE)); o[1] = encode(aces(px[1] * EXPOSE)); o[2] = encode(aces(px[2] * EXPOSE));
    }, `${su},${sv}`);
    if (!G) return;
    const st = G.st;
    // sensor 36 × 24 mm mapped to the canvas; field angle from sun position
    const mmpx = w / 36;
    const cx = w / 2, cy = hh / 2;
    const ys = [(sun[0] * w - cx) / mmpx, (cy - sun[1] * hh) / mmpx]; // image position of the sun (mm)
    const th = [ys[0] / G.par.efl, ys[1] / G.par.efl]; // paraxial field angle (rad)
    // calibration: an MgF₂-coated ghost (R_iR_j ≈ 1.6e-4) as large as the entrance pupil → ≈10 % at 4.5 EV
    const gain = Math.pow(2, st.ev) * 28;
    // ghosts: the traced image when it matches the current settings and sun, else the paraxial preview
    const fresh = st.model === 'rays' && rays && rays.set === setKey() && rays.sun[0] === sun[0] && rays.sun[1] === sun[1];
    // veiling glare: scatter, plus (paraxial only) the ghost energy of the many faint ghosts it
    // omits; the traced image already contains every ghost, so adding it would count it twice
    const veil = Math.min(0.45, (fresh ? 0 : G.totalGhost * gain * 0.08) + 0.015 * Math.pow(2, st.ev - 6));
    const vg = ctx.createRadialGradient(sun[0] * w, sun[1] * hh, 0, sun[0] * w, sun[1] * hh, Math.max(w, hh));
    vg.addColorStop(0, `rgba(255,220,180,${veil})`); vg.addColorStop(1, `rgba(255,220,180,${veil * 0.25})`);
    ctx.globalCompositeOperation = 'lighter';
    ctx.fillStyle = vg; ctx.fillRect(0, 0, w, hh);
    if (fresh) {
      ctx.imageSmoothingEnabled = true;
      ctx.drawImage(rayImage(gain), 0, 0, w, hh);
    }
    const sector = (2 * Math.PI) / st.blades;
    if (!fresh) for (const g of G.ghosts) {
      const gx = cx + g.k * th[0] * mmpx, gy = cy - g.k * th[1] * mmpx;
      const rpx = Math.max(1.2, g.rho * mmpx);
      const E = g.Rb * (G.rEP / Math.max(g.rho, 1.2 / mmpx)) ** 2 * gain / LAMS.length;
      if (E < 0.002) continue;
      const a = Math.min(1, E);
      const [r, gg, b] = g.tint.map((v) => v * LAMS.length);
      ctx.fillStyle = `rgba(${Math.min(255, r * 255) | 0},${Math.min(255, gg * 255) | 0},${Math.min(255, b * 255) | 0},${a})`;
      ctx.beginPath();
      for (let k = 0; k <= st.blades; k++) {
        const ang = Math.PI / 2 + k * sector + (g.flip < 0 ? Math.PI : 0);
        const px = gx + rpx * Math.cos(ang), py = gy - rpx * Math.sin(ang);
        k ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
      }
      ctx.fill();
    }
    // the sun: polychromatic diffraction starburst of the iris; its angular size scales with N
    const S = Math.min(w, hh) * (0.22 + 0.035 * G.par.fnum) * Math.min(1.5, 0.5 + st.ev / 8);
    ctx.globalAlpha = 1;
    ctx.drawImage(G.star, sun[0] * w - S / 2, sun[1] * hh - S / 2, S, S);
    const core = ctx.createRadialGradient(sun[0] * w, sun[1] * hh, 0, sun[0] * w, sun[1] * hh, 26);
    core.addColorStop(0, 'rgba(255,255,255,1)'); core.addColorStop(0.4, 'rgba(255,240,210,0.8)'); core.addColorStop(1, 'rgba(255,200,150,0)');
    ctx.fillStyle = core; ctx.beginPath(); ctx.arc(sun[0] * w, sun[1] * hh, 26, 0, 7); ctx.fill();
    ctx.globalCompositeOperation = 'source-over';
    // optical axis guide
    ctx.strokeStyle = 'rgba(255,255,255,0.12)'; ctx.setLineDash([3, 6]);
    ctx.beginPath(); ctx.moveTo(sun[0] * w, sun[1] * hh); ctx.lineTo(2 * cx - sun[0] * w, 2 * cy - sun[1] * hh); ctx.stroke(); ctx.setLineDash([]);
  }

  function drawR(ctx, w, hh) {
    if (!G) return;
    const th = (G.st.angle * Math.PI) / 180, ls = range(380, 780, 81);
    const series = Object.entries(COATINGS).map(([k, c], i) => ({ data: ls.map((l) => [l, stackReflectance(c.layers(1.52), 1, 1.52, l, th).R * 100]), color: ['#9aa1b5', '#6be3a4', '#6ad7ff', '#ffb547'][i], width: k === G.st.coat ? 2.6 : 1.3, label: t(c.name).split(' (')[0] }));
    const { X, Y } = plot(ctx, w, hh, { title: t('One surface on n = 1.52 at {a}°', { a: G.st.angle }), x: { min: 380, max: 780, label: 'wavelength (nm)' }, y: { min: 0.01, max: 10, log: true, label: 'R (%)' }, series, legend: true });
    // residual colour swatch of the selected coating
    if (G.st.coat !== 'none') {
      ctx.fillStyle = coatingColour(COATINGS[G.st.coat].layers(1.52), 1.52, th);
      ctx.beginPath(); ctx.arc(w - 22, 13, 8, 0, 7); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.7)'; ctx.font = '10px Inter, sans-serif'; ctx.textAlign = 'right'; ctx.fillText(t('tint'), w - 34, 17);
    }
  }

  function drawFresnel(ctx, w, hh) {
    const n2 = 1.52, a = range(0, 89.9, 200);
    const fr = a.map((d) => fresnel(1, n2, (d * Math.PI) / 180));
    const B = (Math.atan(n2) * 180) / Math.PI;
    plot(ctx, w, hh, {
      title: 'Fresnel reflection, air → glass (uncoated)', x: { min: 0, max: 90, label: 'angle of incidence (°)' }, y: { min: 0, max: 1, label: 'reflectance' },
      series: [{ data: a.map((d, i) => [d, fr[i].Rs]), color: '#6ad7ff', width: 2, label: 'R_s (TE)' }, { data: a.map((d, i) => [d, fr[i].Rp]), color: '#ffb547', width: 2, label: 'R_p (TM)' }, { data: a.map((d, i) => [d, fr[i].R]), color: 'rgba(255,255,255,0.5)', width: 1.2, dash: [4, 3], label: 'unpolarised' }],
      vlines: [{ x: B, color: '#c18cff', label: `Brewster ${B.toFixed(1)}°` }], legend: true,
    });
  }

  recompute();

  root.append(rule(String.raw`\[R = \left(\frac{n-1}{n+1}\right)^2,\qquad \text{ghosts} = \frac{k(k-1)}{2}\]
<p>An uncoated surface of glass with index \(n = 1.5\) reflects \(R = (0.5/2.5)^2 = 4\) % at normal incidence. A ghost needs two reflections, so it carries about \(R^2\): 0.16 % of the light with uncoated glass, but only 0.0025 % with 0.5 % coatings. A lens with \(k\) reflecting surfaces has \(k(k-1)/2\) two-reflection ghosts: 10 surfaces give 45.</p>`,
    String.raw`How bright a ghost looks also depends on how much it is spread out: one focused near the sensor is small and bright, a defocused one is faint. Coatings work best at their design wavelength and angle, and scattering from dust, the barrel and the sensor adds veiling glare on top.`));
  root.append(theory('Stray light: reflections, ghosts and coatings', String.raw`
<div class="theory-cols"><div>
<h3>Fresnel reflection</h3>
<p>The boundary conditions of Maxwell's equations at an interface give the amplitude reflection coefficients</p>
\[r_s = \frac{n_1\cos\theta_1 - n_2\cos\theta_2}{n_1\cos\theta_1 + n_2\cos\theta_2},\qquad r_p = \frac{n_2\cos\theta_1 - n_1\cos\theta_2}{n_2\cos\theta_1 + n_1\cos\theta_2}.\]
<p>At normal incidence \(R = ((n_1-n_2)/(n_1+n_2))^2\), which is 4.3 % for crown glass and 8 % for a dense flint. \(R_p\) vanishes at Brewster's angle \(\tan\theta_B = n_2/n_1\), which is why polarising filters cut glare from water and glass.</p>
<h3>Ghost images</h3>
<p>A lens with \(k\) reflecting surfaces has \(k(k-1)/2\) paths with exactly two reflections. Each one forms an image of the bright source, usually far out of focus. Paraxially, each path is just another \(2\times2\) system matrix. A reflection is a refraction into the medium \(-n\), with power \(\phi = -2nc\). Writing the ghost system's matrix from the entrance pupil to the sensor as \(\left(\begin{smallmatrix}A&B\\C'&D'\end{smallmatrix}\right)\), and the map from the entrance pupil to its pass through the stop as \(y_s = Cy + D\theta\), the ghost of a source at field angle \(\theta\) is</p>
\[\mathbf y_g = \left(B - \tfrac{AD}{C}\right)\theta,\qquad \rho_g = \left|\tfrac{A}{C}\right|r_\text{stop}.\]
<p>It is a scaled, possibly inverted, image of the iris polygon, centred on the line through the source and the image centre. Its irradiance relative to the source flux is \(R_iR_j\,(r_{EP}/\rho_g)^2\). Ghosts that happen to focus near the sensor (\(\rho_g\to0\)) become intense points, the most objectionable kind. This paraxial model is the instant preview.</p>
<h3>Real-ray ghosts</h3>
<p>The default model traces exact rays (vector Snell's law and the law of reflection \(\mathbf d' = \mathbf d + 2\cos\theta_i\,\hat{\mathbf n}\)) through every path, following Hullin et al.'s full method, at 8 wavelengths while the sun moves and up to 32 once it rests, where the machine finishes within 1.5 s. The twice-reflected spectrum \(R_i(\lambda)R_j(\lambda)\) of a modern multilayer changes several-fold within 40 nm near the ends of the spectrum: against 64 wavelengths, the summed colour of the double-Gauss's QHQ-coated ghosts is wrong by a factor of 2 in blue with 8, by 30 % with 16 and by 10 % with 32, while uncoated ghosts agree to 1 % with 8. The paraxial model keeps its 8 polygons per path but gives each one the band's integral \(\textstyle\sum R_iR_j\,\bar w(\lambda)\) over 8 points, which costs nothing. A coarse grid on the entrance plane finds the bundle that survives each path. A fine grid of \(33\times33\) rays is then rasterised as triangles, and each triangle carries the flux \(R_iR_j\,E_\text{src}\,\Delta A\cos\theta\) spread over its image area. Irradiance therefore rises where the ghost is compressed (caustics) and falls where it is stretched. The iris polygon and every clear aperture are checked per pixel through an interpolated aperture gauge \(g = \max_k r_k/r_{\max,k}\), so ghost edges stay sharp. Irradiance is averaged per vertex over the triangles around it (Hullin's vertex averaging) and interpolated across each triangle, so the grid cells leave no steps. Each ghost is also a defocused image of its limiting aperture: the rays inside it would meet \(\Delta z\) beyond the sensor, and with their slopes spreading as \(s\,g\) its defocus is \(W_{020} = \Delta z\,s^2/2\), per wavelength (it matches the paraxial matrices within 2 %). The edge is then a knife edge in a converging wave, with intensity \(\tfrac12[(C(u)+\tfrac12)^2 + (S(u)+\tfrac12)^2]\) at \(u = 2\sqrt{W_{020}/\lambda}\,(1-g)\): a quarter on the geometric edge, a first bright fringe 37 % above the interior and rings that fade inward. It is averaged over each pixel, so ghosts thousands of waves out of focus keep a plain edge, and it is left out for ghosts within 10 waves of focus, where the knife-edge picture fails. A ghost path can cross the stop three times, and each crossing clips it. Each reflectance is the coating's thin-film \(R(\theta,\lambda)\) at the ray's actual angle, and becomes 1 beyond the critical angle (total internal reflection). In the paraxial limit the traced ghosts reproduce the matrix model's position, size and flux within 2–3 % (see the test suite). Off axis they show what it leaves out: vignetting by the barrel, cat's-eye clipping, comatic smear and non-uniform irradiance. Paths whose estimated peak would stay below 10⁻⁶ of the source irradiance are skipped. Because the traced image contains every faint ghost, only the scatter part of the veiling glare is added on top.</p>
</div><div>
<h3>Anti-reflection coatings: the characteristic matrix</h3>
<p>A layer of index \(n_j\) and thickness \(d_j\) has the characteristic matrix</p>
\[\mathbf M_j = \begin{pmatrix}\cos\delta_j & \frac{i}{\eta_j}\sin\delta_j\\ i\eta_j\sin\delta_j & \cos\delta_j\end{pmatrix},\quad \delta_j = \frac{2\pi n_jd_j\cos\theta_j}{\lambda},\]
<p>with \(\eta_j = n_j\cos\theta_j\) (s) or \(n_j/\cos\theta_j\) (p). Then \(\left(\begin{smallmatrix}B\\C\end{smallmatrix}\right) = \prod\mathbf M_j\left(\begin{smallmatrix}1\\\eta_s\end{smallmatrix}\right)\) and \(R = \left|\frac{\eta_0B - C}{\eta_0B + C}\right|^2\). A single quarter-wave layer zeroes reflection when \(n_1 = \sqrt{n_0n_s}\approx1.23\). MgF₂ (1.38) is the closest durable material and leaves 1.3 %. Multilayers broaden and deepen the minimum. Graded-index nanostructures (Canon SWC, Nikon Nano Crystal, moth-eye surfaces) remove the abrupt interface altogether, so reflection stays low even at steep angles. The residual reflection is coloured, which is why lens fronts glint green or magenta (see the tint swatch).</p>
<h3>Ghost paths in 3-D</h3>
<p>The 3-D view ranks every two-reflection path \((i, j)\) by its mean irradiance on the sensor. It traces a \(13\times13\) grid of parallel rays from the sun through the path and sums the product of the two reflectances over the rays that clear every aperture. That flux, divided by the area of the spot they cover, is the ghost's brightness relative to the sun. The three brightest are drawn with their exact paths: forward to surface \(j\), back to surface \(i\), then forward to the sensor. A ghost focused into a small spot can outshine one that collects more light but spreads it, which is why the ranking uses irradiance and not flux.</p>
<h3>Diffraction star and veiling glare</h3>
<p>The sun's star is the Fraunhofer pattern of the iris polygon, computed by FFT for 8 wavelengths. An odd blade count gives \(2n\) spikes. Light scattered by surface roughness, dust, and the ground glass edges and barrel interior adds a broad <em>veiling glare</em> that lifts the shadows and cuts contrast. In space telescopes, the same physics is fought with baffles, black coatings and super-polished mirrors. Stray light from the Sun and Earth is a primary design driver for JWST's sunshield and for coronagraphs.</p>
</div></div>`));
  root.append(references([
    'M. B. Hullin, E. Eisemann, H.-P. Seidel &amp; S. Lee, "Physically-based real-time lens flare rendering", ACM TOG 30(4), 108 (2011).',
    'H. A. Macleod, <i>Thin-Film Optical Filters</i>, 5th ed., CRC Press (2018).',
    'W. H. Southwell, "Gradient-index antireflection coatings", Opt. Lett. 8, 584 (1983).',
    'E. Hecht, <i>Optics</i>, 5th ed. (2017), §4.6: Fresnel equations.',
    'S. Lee &amp; E. Eisemann, "Practical real-time lens-flare rendering", Comput. Graph. Forum 32(4) (2013).',
  ]));
  return () => { alive = false; [view, rplot, fplot, v3].forEach((s) => s.destroy()); };
}
