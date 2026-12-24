// Heavy, pure computations that run inside the compute worker (or on the main thread as a
// fallback). Each task takes plain data and returns { result, transfer } where `transfer`
// lists the ArrayBuffers to hand over without copying.
import { rasterAperture, psf, rescale, zernikeWavefront, rmsWavefront, zernike, segmentMap } from './pupil.js';
import { spectralBasis, wavelengthRGB } from './color.js';
import { fft2d } from './fft.js';
import { probe as speedProbe } from './probe.js';
import { paraxial, referenceSphere, opdRay, aimRay, trace } from './raytrace.js';
import { optimise, solve } from './optimise.js';
import { monteCarlo, sensitivity } from './tolerance.js';
import { ghostSystem, renderGhosts } from './ghosts.js';
import { bokehKernels } from './bokeh.js';
import { kernelSpectrum, bokehFrame } from './cambokeh.js';
import { bokehScene } from './bokeh3d.js';
import { flareScene } from './flare3d.js';
import { renderLake } from './polar.js';
import { tiltScene, tiltBlend, shiftRows, TILT } from './scenes.js';
import { diskBlurRGBA } from './blur.js';
import { groundRows } from './dofphoto.js';
import { projectionRows } from './projection.js';
import { lensRows, sourceAndMagnification, criticalCurves, deflect, images } from './lensing.js';
import { haloImage, dropProfiles, dropRadius, DROP_LAMS } from './atmo.js';
import { makeSim, step as waveAdvance } from './fdtd.js';
import { orbitTable, diskImage } from './blackhole.js';
import { benchPhotons } from './bench.js';
import { perspectiveRows } from './perspective.js';
import { seeingSession } from './seeing.js';
import { renderRuler } from './macro.js';
import { createLoop, pyramidWFS } from './wfs.js';
import { renderPanorama } from './panorama.js';
import { hdrPipeline } from './hdr.js';
import { shakeLab } from './shake.js';
import { eyeMTF, mtfAt } from './eye.js';
import { filmLab } from './film.js';
import { aperturePipeline } from './interferometry.js';
import { luckySim } from './lucky.js';
import { phaseScreen } from './turbulence.js';
import { tiltMaps } from './shimmer.js';
import { sceneMap, convolveBand, psfKernel, SW, SH } from './spectral.js';
import { edgeCurve } from './roundedge.js';
import { shadowLab, petalOutline, petalFieldGrid, petalImage, rippleSensitivity, segmentSensitivity, optimisedLab } from './starshade.js';
import { fieldPSFs } from './fieldpsf.js';
import { fieldMap, tracedPSFs } from './fieldtrace.js';
import { sweep as pinholeSweep, photograph as pinholePhoto } from './pinhole.js';
import { beamLab } from './gaussbeam.js';
import { lgsLab } from './lgs.js';
import { talbotLab } from './zoneplate.js';
import { sensorFlareLab } from './sensorflare.js';
import { greenFlashLab } from './greenflash.js';
import { dustLab } from './dust.js';
import { scatterLab } from './scatter.js';
import { flattenerLab } from './flattener.js';
import { simulate as emccdSim } from './emccd.js';
import { jitterLab } from './jitter.js';
import { polabLab } from './polab.js';
import { floatingLab } from './floating.js';
import { makeLight, renderScene } from './lighting.js';
import { runAF } from './autofocus.js';
import { portraitShot } from './portrait.js';
import { mirageScene } from './mirage.js';
import { makeWaves, floorLight } from './caustics.js';
import { expose as ifuExpose, observe as ifuObserve, extract as ifuExtract, measure as ifuMeasure, lsfSigma, expectedInst, blended as ifuBlended, NLAM as IFU_NLAM, NALONG as IFU_NALONG } from './ifu.js';
import { tracedVignetting } from './relillum.js';
import { whitened, qtransform } from './ligo.js';
import { phaseCurves } from './glint.js';
import { skyGrid } from './nightsky.js';
import { image as speckleImage, incoherent as speckleIncoherent } from './speckle.js';
import { render as lfRenderRows } from './lightfield.js';
import { evaluate as mlEvaluate, magMap as mlMagMap, lenses as mlLenses } from './microlensing.js';
import { errorCurve as stCurve, sCurve as stS, windowFor as stWindow } from './startracker.js';
import { budget as lcBudget, dataRate as lcRate, rateCurve as lcCurve, ORDERS as LC_ORDERS } from './lasercom.js';
import { spectrum as rvSpectrumOf, precision as rvPrecision, monteCarlo as rvMonteCarlo } from './rv.js';
import { halationRender } from './halation.js';
import { skyPanorama } from './sky.js';
import { record, correct } from './corrections.js';
import { makeFrames, combine } from './trails.js';

// Polychromatic PSF of an aperture with optional defocus, plus profile, encircled energy and Strehl.
// p = { spec, n, Dpx, lambdas (nm), ref (nm), defocus (waves RMS at ref), falseColor }
function psfLab(p) {
  const { spec, n, Dpx, lambdas: lams, ref } = p, Q = n / Dpx;
  const amp = rasterAperture(spec, n, Dpx, 4);
  const W = p.defocus ? zernikeWavefront(n, Dpx, { 4: (p.defocus * ref) / 1000 }) : null; // µm OPD
  const R = new Float64Array(n * n), G = new Float64Array(n * n), B = new Float64Array(n * n), Lm = new Float64Array(n * n);
  const basis = lams.length === 1 ? [wavelengthRGB(lams[0], false)] : p.falseColor
    ? spectralBasis(lams.map((l) => 420 + ((l - lams[0]) / (lams[lams.length - 1] - lams[0])) * 260)) : spectralBasis(lams);
  let base = null;
  lams.forEach((l, i) => {
    let I;
    // without aberration every wavelength is the reference PSF magnified by λ/λref (exact)
    if (!W) { if (!base) base = psf(amp, null, n, ref / 1000).I; I = rescale(base, n, l / ref); }
    else I = rescale(psf(amp, W, n, l / 1000).I, n, l / ref);
    const [r, g, b] = basis[i];
    for (let k = 0; k < n * n; k++) { const v = I[k]; R[k] += v * r; G[k] += v * g; B[k] += v * b; Lm[k] += v / lams.length; }
  });
  const p0 = psf(amp, null, n, ref / 1000).peak;
  const pk = W ? psf(amp, W, n, ref / 1000).peak : p0;
  // azimuthal profile and encircled energy in λref/D units
  const bins = 240, rmax = 30, prof = new Float64Array(bins), cnt = new Float64Array(bins), c = n / 2;
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const b = Math.floor((Math.hypot(x - c, y - c) / Q / rmax) * bins);
    if (b < bins) { prof[b] += Lm[y * n + x]; cnt[b]++; }
  }
  let cum = 0, tot = 0;
  for (let k = 0; k < n * n; k++) tot += Lm[k];
  const eeCurve = [], profCurve = [];
  const peak = Math.max(...Array.from(prof, (v, i) => (cnt[i] ? v / cnt[i] : 0)));
  for (let i = 0; i < bins; i++) {
    cum += prof[i];
    if (cnt[i]) profCurve.push([((i + 0.5) / bins) * rmax, prof[i] / cnt[i] / peak]);
    eeCurve.push([((i + 1) / bins) * rmax, cum / tot]);
  }
  let area = 0; for (let k = 0; k < n * n; k++) area += amp[k];
  const ampCopy = amp.slice(); // the cached raster must stay in this realm
  return {
    result: { n, Dpx, Q, amp: ampCopy, R, G, B, Lm, profCurve, eeCurve, strehl: pk / p0, fill: area / (Math.PI * (Dpx / 2) ** 2) },
    transfer: [ampCopy.buffer, R.buffer, G.buffer, B.buffer, Lm.buffer],
  };
}

// Zernike laboratory: wavefront, PSF, through-focus series and Strehl-vs-RMS curve.
// p = { coeffs: {j: waves RMS}, n, Dpx }
function zernikeLab(p) {
  const { coeffs: c, n, Dpx } = p;
  const amp = rasterAperture({ type: 'circle' }, n, Dpx, 4);
  const P0 = psf(amp, null, n, 1).peak;
  const W = zernikeWavefront(n, Dpx, c); // waves (λ = 1)
  const P = psf(amp, W, n, 1);
  const rms = rmsWavefront(amp, W, n);
  let mn = Infinity, mx = -Infinity;
  for (let k = 0; k < n * n; k++) if (amp[k] > 0.5) { mn = Math.min(mn, W[k]); mx = Math.max(mx, W[k]); }
  // through focus: ±½, ±1 λ peak-to-valley of added defocus (Z4 RMS = PV / 2√3)
  const through = [-1, -0.5, 0, 0.5, 1].map((d) => psf(amp, zernikeWavefront(n, Dpx, { ...c, 4: (c[4] || 0) + d / Math.sqrt(3) / 2 }), n, 1).I);
  const curve = [];
  for (let k = 0; k <= 16; k++) {
    const s = k / 8, Ws = new Float64Array(W.length);
    for (let i = 0; i < W.length; i++) Ws[i] = W[i] * s;
    curve.push([rms * s, psf(amp, Ws, n, 1).peak / P0]);
  }
  const ampCopy = amp.slice();
  return {
    result: { n, Dpx, amp: ampCopy, P0, W, I: P.I, strehl: P.peak / P0, rms, pv: mx - mn, through, curve },
    transfer: [ampCopy.buffer, W.buffer, P.I.buffer, ...through.map((t) => t.buffer)],
  };
}

// Radial optics OTF (signed, real for rotationally symmetric aberrations) for several
// (defocus W020, spherical W040) pairs in waves: pupil → PSF → FFT → OTF.
// p = { pairs: [[def, sa], …], n, Dpx } → curves: [[ν̂, OTF], …] per pair
function otfCurves(p) {
  const { n, Dpx } = p, Q = n / Dpx, hn = n / 2;
  const amp = rasterAperture({ type: 'circle' }, n, Dpx, 4);
  const curves = p.pairs.map(([def, sa]) => {
    const W = new Float64Array(n * n);
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      const r2 = ((x - hn) ** 2 + (y - hn) ** 2) / (Dpx / 2) ** 2;
      if (r2 <= 1.05) W[y * n + x] = def * r2 + sa * r2 * r2;
    }
    const { I } = psf(amp, W, n, 1);
    const re = new Float64Array(n * n), im = new Float64Array(n * n);
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) re[((y + hn) % n) * n + ((x + hn) % n)] = I[y * n + x];
    fft2d(re, im, n);
    const out = [];
    for (let k = 0; k <= n / Q; k++) out.push([k / (n / Q), (re[k] + re[k * n]) / 2 / re[0]]);
    return out;
  });
  return { result: curves, transfer: [] };
}


// Lyot coronagraph: star and planet propagated pupil → occulting mask → Lyot stop → image.
// p = { st: {pupil, mask, lyot, sep, con, wfe, lam}, n, Dp }
function coronagraph(p) {
  const { st, n, Dp } = p, Q = n / Dp;
  const amp = rasterAperture(st.pupil === 'clear' ? { type: 'circle' } : { type: 'circle', obstruction: 0.25, spiders: 4, spiderWidth: 0.02, rotation: 45 }, n, Dp, 4);
  // fixed random low-order aberration pattern, scaled to the requested RMS
  let sd = 12345; const rnd = () => { sd = (sd * 16807) % 2147483647; return sd / 2147483647 - 0.5; };
  const coeffs = []; for (let j = 4; j <= 22; j++) coeffs.push([j, rnd() / Math.pow(j, 0.6)]);
  const norm = Math.sqrt(coeffs.reduce((a, [, c]) => a + c * c, 0));
  const W = new Float64Array(n * n); // waves
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const k = y * n + x; if (!amp[k]) continue;
    const xn = (x - n / 2) / (Dp / 2), yn = -(y - n / 2) / (Dp / 2), r = Math.hypot(xn, yn), t = Math.atan2(yn, xn);
    let v = 0; for (const [j, c] of coeffs) v += c * zernike(j, Math.min(1, r), t);
    W[k] = (v / norm) * (st.wfe / 1000) / st.lam;
  }
  const lyot = rasterAperture({ type: 'circle', obstruction: st.pupil === 'clear' ? 0 : 0.25 / st.lyot * 1.15, spiders: st.pupil === 'clear' ? 0 : 4, spiderWidth: 0.04, rotation: 45 }, n, Dp * st.lyot, 4);
  const maskR = st.mask * Q; // px
  const propagate = (tilt, withCoro) => {
    const re = new Float64Array(n * n), im = new Float64Array(n * n);
    for (let k = 0; k < n * n; k++) if (amp[k]) { const x = (k % n) - n / 2; const ph = 2 * Math.PI * (W[k] + (tilt * x) / Dp); re[k] = amp[k] * Math.cos(ph); im[k] = amp[k] * Math.sin(ph); }
    fft2d(re, im, n); // focal plane (unshifted: DC at 0)
    if (withCoro) {
      for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
        const fx = x < n / 2 ? x : x - n, fy = y < n / 2 ? y : y - n;
        if (Math.hypot(fx, fy) < maskR) { re[y * n + x] = 0; im[y * n + x] = 0; }
      }
      fft2d(re, im, n, true); // Lyot plane
      var lyotPlane = new Float64Array(n * n); for (let k = 0; k < n * n; k++) lyotPlane[k] = Math.hypot(re[k], im[k]);
      for (let k = 0; k < n * n; k++) { re[k] *= lyot[k]; im[k] *= lyot[k]; }
      fft2d(re, im, n);
    }
    const I = new Float64Array(n * n), hn = n / 2;
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) I[((y + hn) % n) * n + ((x + hn) % n)] = re[y * n + x] ** 2 + im[y * n + x] ** 2;
    return { I, lyotPlane };
  };
  const star = propagate(0, false), starC = propagate(0, true), pl = propagate(st.sep, false), plC = propagate(st.sep, true);
  let peak = 0; for (let k = 0; k < n * n; k++) peak = Math.max(peak, star.I[k]);
  const dI = new Float64Array(n * n), cI = new Float64Array(n * n);
  for (let k = 0; k < n * n; k++) { dI[k] = (star.I[k] + st.con * pl.I[k]) / peak; cI[k] = (starC.I[k] + st.con * plC.I[k]) / peak; }
  // radial contrast profiles (azimuthal mean of the star alone)
  const bins = 120, rmax = 30, pd = new Float64Array(bins), pc = new Float64Array(bins), cnt = new Float64Array(bins);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const r = Math.hypot(x - n / 2, y - n / 2) / Q, b = Math.floor((r / rmax) * bins); if (b < bins) { pd[b] += star.I[y * n + x] / peak; pc[b] += starC.I[y * n + x] / peak; cnt[b]++; } }
  let plPeak = 0, plPeakC = 0; for (let k = 0; k < n * n; k++) { plPeak = Math.max(plPeak, pl.I[k]); plPeakC = Math.max(plPeakC, plC.I[k]); }
  const throughput = plPeakC / plPeak;
  const px = Math.round(n / 2 + st.sep * Q), py = n / 2;
  let starAt = 0; for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) starAt = Math.max(starAt, starC.I[(py + dy) * n + px + dx] / peak);
  let lyotIn = 0, lyotTot = 0; for (let k = 0; k < n * n; k++) { lyotTot += amp[k]; lyotIn += amp[k] * lyot[k]; }
  const prof = Array.from({ length: bins }, (_, i) => [((i + 0.5) / bins) * rmax, cnt[i] ? pd[i] / cnt[i] : NaN, cnt[i] ? pc[i] / cnt[i] : NaN]);
  const bi = Math.floor((st.sep / rmax) * bins), directAt = pd[bi] / cnt[bi];
  const snrRatio = (st.con * throughput * plPeak / peak) / Math.max(starAt, 1e-14);
  const ampC = amp.slice(), lyotC = lyot.slice(), lp = starC.lyotPlane;
  return {
  result: { dI, cI, lyotPlane: lp, amp: ampC, lyot: lyotC, maskR, prof, throughput, starAt, directAt, snrRatio },
  transfer: [dI.buffer, cI.buffer, lp.buffer, ampC.buffer, lyotC.buffer],
  };
}

// JWST segment phasing: random per-segment piston and tip/tilt for a commissioning stage.
// p = { st: {stage, seed, lam}, nS, DS }. The raster and segment map are cached per size.
const SEG_CACHE = new Map();
function segPhasing(p) {
  const { st, nS, DS } = p, key = nS + '|' + DS;
  if (!SEG_CACHE.has(key)) SEG_CACHE.set(key, { amp: rasterAperture({ type: 'jwst' }, nS, DS, 3), SM: segmentMap('jwst', nS, DS) });
  const { amp, SM } = SEG_CACHE.get(key);
  let seed = st.seed * 9301 + 49297;
  const rnd = () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280 - 0.5; };
  const gauss = () => { let s = 0; for (let i = 0; i < 6; i++) s += rnd(); return s * Math.SQRT2; };
  // per-segment piston (µm OPD) and tip/tilt (µm across segment radius). Deployed tilts were
  // arcminutes; they are compressed to ±1.2 λ per segment radius so the 18 spots stay inside
  // the FFT field (wavefront slope < 0.5 cycle/pixel, no wrap-around).
  const P = { raw: [0.5, 1.2 * st.lam], stack: [2.0, 0.05], coarse: [0.12, 0.02], fine: [0.012, 0.004] }[st.stage];
  const seg = SM.centers.map(() => ({ p: gauss() * P[0], tx: gauss() * P[1], ty: gauss() * P[1] }));
  const W = new Float64Array(nS * nS), c = nS / 2;
  for (let j = 0; j < nS; j++) for (let i = 0; i < nS; i++) {
    const k = j * nS + i, s = SM.idx[k];
    if (s < 0 || !amp[k]) continue;
    const x = (i - c) / (DS / 2), y = -(j - c) / (DS / 2);
    const dx = (x - SM.centers[s][0]) / SM.segRadius, dy = (y - SM.centers[s][1]) / SM.segRadius;
    W[k] = seg[s].p + seg[s].tx * dx + seg[s].ty * dy;
  }
  const I = psf(amp, W, nS, st.lam).I;
  const I0 = psf(amp, null, nS, st.lam).peak;
  let mx = 0; for (let k = 0; k < nS * nS; k++) mx = Math.max(mx, I[k]);
  const rmsP = Math.sqrt(seg.reduce((a, s) => a + s.p * s.p, 0) / seg.length);
  const ampC = amp.slice();
  return { result: { W, I, mx, strehl: mx / I0, rmsP, amp: ampC }, transfer: [W.buffer, I.buffer, ampC.buffer] };
}

// Diffraction PSF of a traced lens: OPD against the exit-pupil reference sphere on a 41×41
// pupil grid, interpolated onto a 256² pupil and Fourier-transformed.
// p = { lens, theta (deg), zImg (mm), N }
// p.n: the FFT grid (256 or 512; the pupil spans half of it, so the PSF's pixel stays λN/2) and the
// OPD trace grid with it (41 × 41 or 81 × 81): at 512 the wavefront may be twice as steep before
// it aliases, and the PSF's field is twice as wide.
function lensPSF(p) {
  const big = p.n === 512, f = lensPupil(p, big ? 512 : 256, big ? 256 : 128, big ? 81 : 41);
  if (!f) return { result: null, transfer: [] };
  const { amp, W, n, lam, rmsW, pvW, maxStep, transmitted, pupil } = f;
  const P = psf(amp, W, n, lam / 1000), P0 = psf(amp, null, n, lam / 1000);
  const ampC = amp.slice();
  return {
    result: { I: P.I, n, Wmap: W, amp: ampC, rmsW, pvW, strehl: P.peak / P0.peak, maxStep, aliased: maxStep > 0.5, N: p.N, lam, transmitted, pupil },
    transfer: [P.I.buffer, W.buffer, ampC.buffer],
  };
}

// Traced, vignetted exit-pupil field on an n×n grid with a Dpx-pixel pupil, in µm of OPD.
// The OPD is traced on a G×G grid (41 × 41 by default) in normalised stop coordinates (px, py), but the FFT grid is
// laid out in direction cosines on the exit-pupil reference sphere (seen from the image point)
// relative to the chief ray, a = −(L − L₀)/NA, b = −(M − M₀)/NA with NA = 1/(2N). In these coordinates the Fraunhofer
// (Debye) integral onto the sensor plane is exact, so off axis the pupil is foreshortened and
// distorted as the image point sees it. A least-squares quartic maps (a, b) back to (px, py), and
// the amplitude carries √|∂(px, py)/∂(a, b)| (uniform irradiance over the entrance pupil).
function lensPupil(p, n, Dpx, G = 41) {
  const { lens, theta, zImg, N, sd } = p, lam = p.lam || 587.56;
  const par = paraxial(lens, lam);
  const ref = referenceSphere(lens, lam, theta, zImg, par);
  if (!ref) return null;
  const NA = 1 / (2 * Math.abs(N));
  const E = ref.chief.p, tE = (par.zXP - E[2]) / ref.chief.d[2], C = ref.center; // chief ray on the sphere
  const Q0 = [E[0] + tE * ref.chief.d[0], E[1] + tE * ref.chief.d[1], E[2] + tE * ref.chief.d[2]];
  const d0 = [(C[0] - Q0[0]) / ref.R, (C[1] - Q0[1]) / ref.R];
  // Samples just outside the stop (r ≤ 1.1) repeat the ray at their radial projection onto the rim,
  // so bilinear interpolation holds up to the edge. `lit` marks rays that pass every clear aperture.
  const grid = new Float64Array(G * G).fill(NaN), lit = new Float64Array(G * G), pts = [];
  let inPupil = 0, passed = 0, s = 0, s2 = 0;
  for (let j = 0; j < G; j++) for (let i = 0; i < G; i++) {
    let px = -1 + (2 * i) / (G - 1), py = 1 - (2 * j) / (G - 1);
    const r = Math.hypot(px, py), inside = r <= 1.0001;
    if (r > 1.1) continue;
    if (!inside) { px *= 0.9999 / r; py *= 0.9999 / r; }
    if (inside) inPupil++;
    const o = opdRay(lens, lam, theta, px, py, ref, par);
    if (!o) continue;
    const k = j * G + i;
    grid[k] = o.w;
    let ok = true;
    if (sd) { const a = aimRay(lens, lam, theta, px, py, par); ok = !!a && trace(lens, lam, a.p, a.d, { sd, zv: par.zv }).ok; }
    if (ok) lit[k] = 1;
    if (!inside) continue;
    pts.push([-(o.s[0] - d0[0]) / NA, -(o.s[1] - d0[1]) / NA, px, py]);
    if (ok) { passed++; s += o.w; s2 += o.w * o.w; }
  }
  if (!passed) return null;
  // remove piston; RMS over the transmitted rays
  const mean = s / passed, rmsW = Math.sqrt(Math.max(0, s2 / passed - mean * mean));
  for (let k = 0; k < G * G; k++) grid[k] -= mean;
  const map = pupilMap(pts), m = new Float64Array(6);
  const amp = new Float64Array(n * n), W = new Float64Array(n * n), h = Dpx / 2;
  let lo = Infinity, hi = -Infinity, maxStep = 0;
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const a = (x - n / 2) / h, b = -(y - n / 2) / h;
    if (a * a + b * b > map.rmax * map.rmax) continue;
    map.at(a, b, m);
    const px = m[0], py = m[1], J = m[2] * m[5] - m[3] * m[4], r = Math.hypot(px, py);
    if (J * map.J0 <= 0 || r > 1.05) continue; // outside the pupil, or where the fit folds over
    // soft stop edge, one FFT pixel wide: (1 − r) divided by |∇r| per pixel
    const gr = Math.hypot(px * m[2] + py * m[4], px * m[3] + py * m[5]) / (r || 1) / h;
    const edge = Math.min(1, Math.max(0, (1 - r) / (gr || 1e-9) + 0.5));
    const u = (px + 1) / 2 * (G - 1), v = (1 - py) / 2 * (G - 1);
    const i0 = Math.max(0, Math.min(G - 2, Math.floor(u))), j0 = Math.max(0, Math.min(G - 2, Math.floor(v)));
    const fx = Math.min(1, Math.max(0, u - i0)), fy = Math.min(1, Math.max(0, v - j0));
    const k0 = j0 * G + i0, k1 = k0 + 1, k2 = k0 + G, k3 = k2 + 1;
    const w0 = (1 - fx) * (1 - fy), w1 = fx * (1 - fy), w2 = (1 - fx) * fy, w3 = fx * fy;
    // vignetting: amplitude = bilinear coverage of lit samples (anti-aliased aperture edges)
    const cover = lit[k0] * w0 + lit[k1] * w1 + lit[k2] * w2 + lit[k3] * w3;
    const A = edge * Math.min(1, Math.max(0, (cover - 0.25) / 0.5));
    if (!A) continue;
    // bilinear OPD over the traced samples (untraceable corners drop out, weights renormalised)
    let sw = 0, sv = 0;
    if (!isNaN(grid[k0])) { sw += w0; sv += w0 * grid[k0]; }
    if (!isNaN(grid[k1])) { sw += w1; sv += w1 * grid[k1]; }
    if (!isNaN(grid[k2])) { sw += w2; sv += w2 * grid[k2]; }
    if (!isNaN(grid[k3])) { sw += w3; sv += w3 * grid[k3]; }
    if (!sw) continue;
    const k = y * n + x;
    amp[k] = A * Math.sqrt(J / map.J0);
    W[k] = (sv / sw) * lam / 1000; // µm of OPD
    if (W[k] < lo) lo = W[k];
    if (W[k] > hi) hi = W[k];
    if (x > 0 && amp[k - 1]) maxStep = Math.max(maxStep, Math.abs(W[k] - W[k - 1]) / (lam / 1000));
  }
  return { amp, W, n, lam, rmsW, pvW: (hi - lo) / (lam / 1000), maxStep, transmitted: passed / inPupil, pupil: map.extent };
}

// Least-squares quartic map from direction-cosine pupil coordinates (a, b) to stop coordinates
// (px, py), with its partial derivatives. pts = [[a, b, px, py], …]. Falls back to the identity.
function pupilMap(pts) {
  const terms = [];
  for (let i = 0; i <= 4; i++) for (let j = 0; i + j <= 4; j++) terms.push([i, j]);
  const T = terms.length, A = terms.map(() => new Array(T).fill(0)), bx = new Array(T).fill(0), by = new Array(T).fill(0);
  let rmax = 0, ext = [Infinity, -Infinity, Infinity, -Infinity];
  for (const [a, b, px, py] of pts) {
    const f = terms.map(([i, j]) => a ** i * b ** j);
    for (let u = 0; u < T; u++) {
      bx[u] += f[u] * px; by[u] += f[u] * py;
      for (let w = 0; w < T; w++) A[u][w] += f[u] * f[w];
    }
    rmax = Math.max(rmax, Math.hypot(a, b));
    ext = [Math.min(ext[0], a), Math.max(ext[1], a), Math.min(ext[2], b), Math.max(ext[3], b)];
  }
  const cx = pts.length > 2 * T ? solve(A, bx) : null, cy = cx && solve(A, by);
  const extent = { a: ext[1] - ext[0], b: ext[3] - ext[2] };
  if (!cx || !cy) return { at: (a, b, m) => m.set([a, b, 1, 0, 0, 1]), J0: 1, rmax: 2, extent };
  const P = new Float64Array(6), Q = new Float64Array(6);
  // m = [px, py, ∂px/∂a, ∂px/∂b, ∂py/∂a, ∂py/∂b]
  const at = (a, b, m) => {
    P[0] = Q[0] = 1;
    for (let e = 1; e <= 5; e++) { P[e] = P[e - 1] * a; Q[e] = Q[e - 1] * b; }
    m.fill(0);
    for (let u = 0; u < T; u++) {
      const i = terms[u][0], j = terms[u][1], mo = P[i] * Q[j];
      const ma = i ? i * P[i - 1] * Q[j] : 0, mb = j ? j * P[i] * Q[j - 1] : 0;
      m[0] += cx[u] * mo; m[1] += cy[u] * mo; m[2] += cx[u] * ma; m[3] += cx[u] * mb; m[4] += cy[u] * ma; m[5] += cy[u] * mb;
    }
  };
  const c = new Float64Array(6);
  at(0, 0, c);
  return { at, J0: c[2] * c[5] - c[3] * c[4], rmax: rmax * 1.08, extent };
}

// MTF across the field of a traced lens: for each field angle, OTF = FFT(PSF of the traced,
// vignetted pupil); sagittal (x) and tangential (y) cuts read at the requested lp/mm.
// p = { lens, sd, zImg, N, freqs: [lp/mm], fields: n }
function lensMTF(p) {
  const n = 256, Dpx = 64, Q = n / Dpx, hn = n / 2, rows = [];
  const fmax = p.lens.field, nf = p.fields || 7;
  for (let k = 0; k < nf; k++) {
    const theta = (fmax * k) / (nf - 1);
    const f = lensPupil({ ...p, theta }, n, Dpx);
    if (!f) continue;
    const { I } = psf(f.amp, f.W, n, f.lam / 1000);
    const re = new Float64Array(n * n), im = new Float64Array(n * n);
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) re[((y + hn) % n) * n + ((x + hn) % n)] = I[y * n + x];
    fft2d(re, im, n);
    const du = (f.lam * 1e-6 * p.N) / Q;   // PSF sample (mm)
    const dnu = 1 / (n * du);               // OTF sample (cycles/mm)
    const at = (axis, nu) => {               // |OTF| along x (sagittal) or y (tangential), linear interp
      const t = nu / dnu, i0 = Math.floor(t), fr = t - i0;
      const g = (i) => (axis === 'x' ? Math.hypot(re[i], im[i]) : Math.hypot(re[i * n], im[i * n])) / re[0];
      return i0 + 1 < hn ? g(i0) * (1 - fr) + g(i0 + 1) * fr : 0;
    };
    rows.push({ theta, h: p.efl * Math.tan((theta * Math.PI) / 180), S: p.freqs.map((nu) => at('x', nu)), T: p.freqs.map((nu) => at('y', nu)), transmitted: f.transmitted });
  }
  return { result: { rows, freqs: p.freqs }, transfer: [] };
}

// Damped-least-squares optimisation of a prescription (see js/lib/optimise.js).
function optimiseLens(p) { return { result: optimise(p.lens, p.opts || {}), transfer: [] }; }

// Monte-Carlo tolerance analysis (see js/lib/tolerance.js).
function tolerance(p) {
  const r = monteCarlo(p.lens, p.tol, p.trials, p.seed);
  // per-element decenter/tilt sensitivity, when the run includes assembly errors
  if (p.tol.decenterUm || p.tol.tiltArcmin) r.sensitivity = sensitivity(p.lens, p.tol);
  return { result: r, transfer: [] };
}

// Real-ray lens-flare ghosts (see js/lib/ghosts.js). The prepared system (coating tables)
// is cached between calls, so dragging the source only re-traces.
// p = { lens, sd, coat, blades, lambdas, theta: [tan θx, tan θy], W, grid, cull }
let ghostCache = { key: '', sys: null };
function flareGhosts(p) {
  const key = JSON.stringify([p.lens, p.sd, p.coat, p.blades, p.lambdas]);
  if (ghostCache.key !== key) {
    const par = paraxial(p.lens, 587.56);
    ghostCache = { key, sys: ghostSystem(p.lens, { lambdas: p.lambdas, coat: p.coat, sd: p.sd, stopR: par.stopR, blades: p.blades, zImg: par.zImage }) };
  }
  const r = renderGhosts(ghostCache.sys, { theta: p.theta, basis: spectralBasis(p.lambdas), W: p.W, grid: p.grid, cull: p.cull });
  return { result: r, transfer: [r.rgb.buffer] };
}

// Diffraction of a small bokeh disk: the traced on-axis pupil of a lens with its sensor moved by
// Δz so that the defocus is W020 waves at λref, W020 = Δz (1 − cos U′) with tan U′ = 1/(2N).
// One FFT per wavelength with the same OPD in µm (dispersion of the OPD neglected), resampled to
// a common angular grid. p = { lens, sd, w020 (waves), lambdas (nm), ref (nm) }
// Returns the RGB PSF, the reference-λ PSF, both radial profiles and the geometric disk radius,
// in pixels of du = λref N / Q.
function defocusPSF(p) {
  const n = 256, Dpx = 128, Q = n / Dpx, par = paraxial(p.lens, 587.56), N = par.fnum;
  const U = Math.atan(1 / (2 * N)), dz = (p.w020 * p.ref * 1e-6) / (1 - Math.cos(U));
  const f = lensPupil({ lens: p.lens, sd: p.sd, theta: 0, zImg: par.zImage + dz, N }, n, Dpx);
  if (!f) return { result: null, transfer: [] };
  const basis = spectralBasis(p.lambdas), rgb = new Float32Array(n * n * 3);
  p.lambdas.forEach((l, li) => {
    const I = rescale(psf(f.amp, f.W, n, l / 1000).I, n, l / p.ref), [r, g, b] = basis[li];
    for (let k = 0; k < n * n; k++) { rgb[k * 3] += I[k] * r; rgb[k * 3 + 1] += I[k] * g; rgb[k * 3 + 2] += I[k] * b; }
  });
  const mono = psf(f.amp, f.W, n, p.ref / 1000).I, focused = psf(f.amp, null, n, p.ref / 1000).I;
  // the same defocus on an aberration-free, unvignetted circular pupil: W = W020 ρ²
  const circ = rasterAperture({ type: 'circle' }, n, Dpx, 3), Wd = new Float64Array(n * n);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const r2 = ((x - n / 2) ** 2 + (y - n / 2) ** 2) / (Dpx / 2) ** 2; Wd[y * n + x] = (p.w020 * p.ref * 1e-3) * r2; }
  const ideal = psf(circ, Wd, n, p.ref / 1000).I;
  // azimuthal averages in 1 px bins
  const bins = n / 2, prof = new Float64Array(bins), poly = new Float64Array(bins), pure = new Float64Array(bins), cnt = new Float64Array(bins);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const b = Math.floor(Math.hypot(x - n / 2, y - n / 2) + 0.5), k = y * n + x;
    if (b < bins) { prof[b] += mono[k]; pure[b] += ideal[k]; poly[b] += 0.2126 * rgb[k * 3] + 0.7152 * rgb[k * 3 + 1] + 0.0722 * rgb[k * 3 + 2]; cnt[b]++; }
  }
  for (let b = 0; b < bins; b++) if (cnt[b]) { prof[b] /= cnt[b]; poly[b] /= cnt[b]; pure[b] /= cnt[b]; }
  const du = (p.ref * 1e-6 * N) / Q; // mm per PSF pixel
  return {
    result: { n, rgb, prof, poly, pure, binPx: 1, du, dz, N, Rgeo: dz * Math.tan(U) / du, centre: mono[(n / 2) * n + n / 2] / focused[(n / 2) * n + n / 2], rmsW: f.rmsW },
    transfer: [rgb.buffer, prof.buffer, poly.buffer, pure.buffer],
  };
}

// Bokeh kernels traced through a lens prescription (see js/lib/bokeh.js).
// The bokeh laboratory's 3-D scene (traced rays and footprints), built off the main thread.
function bokehScene3d(p) { return { result: bokehScene(p), transfer: [] }; }
// The flare laboratory's 3-D scene (the lens and the brightest ghost paths), built off the main thread.
function flareScene3d(p) { return { result: flareScene(p), transfer: [] }; }
function bokehTraced(p) {
  const r = bokehKernels({ ...p, basis: spectralBasis(p.lambdas) });
  return { result: r, transfer: r.kernels.map((k) => k.rgb.buffer) };
}

// Polarised render of a lake through a rotating polariser (see js/lib/polar.js).
function polarLake(p) {
  const r = renderLake(p);
  return { result: r, transfer: [r.rgb.buffer] };
}

// Macro lab: the tilted ruler in a full-frame view and (optionally) a 1:1 pixel crop.
function macroRuler(p) {
  const full = renderRuler(p.full), crop = p.crop ? renderRuler(p.crop) : null;
  return { result: { full, crop }, transfer: [full.img.buffer, ...(crop ? [crop.img.buffer] : [])] };
}

// Adaptive-optics loop: a persistent simulator living in the worker (or the main thread when
// workers are unavailable). p = { config } reconfigures; p = { run: ms } advances the loop.
let aoSim = null;
function aoLoop(p) {
  if (!aoSim) aoSim = createLoop();
  const info = p.config ? aoSim.configure(p.config) : null;
  const r = p.run ? aoSim.run(p.run) : null;
  return { result: { info, frame: r }, transfer: [] };
}

// Pyramid wavefront sensor: detector image and slope maps for an aberration, plus the response to
// a pure tilt (linearity curve, when p.curve) at the same modulation. p = { mode: 'tilt'|Noll
// j|'turb', amp (rad RMS, or λ/D for tilt), rmod (λ/D), curve (bool) }.
let pyrScreen = null;
function pyramid(p) {
  const Np = 32, ph = new Float64Array(Np * Np), R = Np / 2;
  if (p.mode === 'turb' && !pyrScreen) pyrScreen = phaseScreen(128, 1 / Np, 1, 30, 5);
  for (let y = 0; y < Np; y++) for (let x = 0; x < Np; x++) {
    const dx = (x + 0.5 - R) / R, dy = (y + 0.5 - R) / R;
    ph[y * Np + x] = p.mode === 'tilt' ? (2 * Math.PI * p.amp * (x - R)) / Np
      : p.mode === 'turb' ? (pyrScreen[(y + 40) * 128 + x + 40] * p.amp) / 2.2
        : p.amp * zernike(+p.mode, Math.hypot(dx, dy), Math.atan2(dy, dx));
  }
  const r = p.curve ? null : pyramidWFS(ph, { Np, rmod: p.rmod });
  let curve = null;
  if (p.curve) {
    curve = [];
    for (const a of [0, 0.15, 0.4, 0.8, 1.3, 2, 3, 4.5]) {
      const t = new Float64Array(Np * Np);
      for (let y = 0; y < Np; y++) for (let x = 0; x < Np; x++) t[y * Np + x] = (2 * Math.PI * a * (x - R)) / Np;
      curve.push([a, a ? pyramidWFS(t, { Np, rmod: p.rmod }).mx : 0]);
    }
  }
  if (curve) return { result: { curve }, transfer: [] };
  const img = Float32Array.from(r.img), Sx = Float32Array.from(r.Sx), Sy = Float32Array.from(r.Sy);
  return { result: { img, Sx, Sy, inside: r.inside, mx: r.mx, my: r.my, steps: r.steps, phase: Float32Array.from(ph) }, transfer: [img.buffer, Sx.buffer, Sy.buffer] };
}

// Stitched two-frame panorama with parallax (see js/lib/panorama.js).
function panorama(p) {
  const r = renderPanorama(p);
  return { result: r, transfer: [r.rgb.buffer] };
}

// HDR lab pipeline: bracket, merge, tone map and exposure fusion (see js/lib/hdr.js).
function hdr(p) {
  const r = hdrPipeline(p);
  return { result: r, transfer: [r.shot.buffer, r.merged.buffer, ...(r.fused ? [r.fused.buffer] : [])] };
}

// Camera-shake lab: Monte-Carlo sharpness curves, safe shutter speeds and one blurred frame.
function shake(p) {
  const r = shakeLab(p);
  return { result: r, transfer: [r.img.buffer] };
}

// Eye: retinal MTF for one pupil (with the PSF) and summary curves over pupil sizes.
function eye(p) {
  const one = eyeMTF(p.cur);
  const sweep = p.pupils.map((pp) => { const r = eyeMTF({ ...p.cur, p: pp }); return [pp, r.strehl, mtfAt(r, 30), mtfAt(r, 60)]; });
  return { result: { one, sweep }, transfer: [] };
}

// Film lab: a step wedge of grains, granularity and DQE (see js/lib/film.js).
function film(p) {
  const r = filmLab(p);
  return { result: r, transfer: [r.wedge.buffer] };
}

// Aperture synthesis: u-v coverage, dirty beam/image and CLEAN (see js/lib/interferometry.js).
function aperture(p) {
  const r = aperturePipeline(p);
  return { result: r, transfer: [r.sky.buffer, r.dirty.buffer, r.beam.buffer, r.restored.buffer] };
}

// Lucky imaging: short-exposure frames, selection and shift-and-add, plus the Monte-Carlo
// probability of a lucky frame over a range of D/r0 (see js/lib/lucky.js).
let luckyCurve = null;
function lucky(p) {
  const r = luckySim(p), f32 = (a) => Float32Array.from(a);
  // the probability curve does not depend on the controls: compute it once per worker
  luckyCurve = luckyCurve || [3, 4, 5, 6, 7, 8].map((d) => { const s = luckySim({ Dr0: d, frames: 400, Np: 32, withImages: false, step: 6, seed: 11 }).stats; return [d, s.filter((q) => q.v <= 1).length / s.length]; });
  const curve = luckyCurve;
  const out = { N: r.N, strehl: r.strehl, nKeep: r.nKeep, peaks: r.stats.map((s) => s.pk), long: f32(r.long), tt: f32(r.tt), lucky: f32(r.lucky), best: f32(r.ex), worst: f32(r.worst), curve };
  return { result: out, transfer: [out.long.buffer, out.tt.buffer, out.lucky.buffer, out.best.buffer, out.worst.buffer] };
}

// Starshade shadow: radial profiles at a few wavelengths, an opaque disk of the same size for
// comparison, and the aperture-averaged suppression across a spectrum (see js/lib/starshade.js).
function starshade(p) {
  const main = shadowLab(p), spec = shadowLab({ ...p, lams: p.specLams, nr: 2 });
  const disk = shadowLab({ ...p, kind: 'disk', R: p.a + p.b, lams: [p.lamC], nr: p.nr });
  return { result: { rhos: main.rhos, prof: main.prof, supp: main.supp, specSupp: spec.supp, disk: disk.prof[0], diskSupp: disk.supp[0] }, transfer: [] };
}

// Real petals: the exact field behind the binary outline on rows of a grid (see petalFieldGrid in
// js/lib/starshade.js). The outline is cached, so the jobs of one update share it.
let petalCache = { key: '', L: null };
function petals(p) {
  const key = JSON.stringify([p.o, p.N, p.err, p.z, p.lamMin, p.rhoMax]);
  if (petalCache.key !== key) petalCache = { key, L: petalOutline(p.o, p.N, p.err, { lam: p.lamMin, z: p.z, rhoMax: p.rhoMax }) };
  const out = p.items.map((it) => petalFieldGrid(petalCache.L, it.lam, p.z, it.x0, it.dx, it.nx, it.ys));
  return { result: out, transfer: out.map((f) => f.buffer) };
}
// Added leak per unit RMS² of edge ripple at each period, by first-order perturbation theory.
function rippleSens(p) {
  // p.periods: the ripple's periods; without them, the terms of separate edge segments
  const r = p.periods ? rippleSensitivity(p.o, p.N, p.lam, p.z, p.px, p.py, p.periods) : segmentSensitivity(p.o, p.N, p.lam, p.z, p.px, p.py);
  return { result: r, transfer: [r.buffer] };
}
// A starshade profile optimised by linear programming, checked with the exact radial integral.
function occulterLP(p) {
  return { result: optimisedLab(p), transfer: [] };
}
// The pinhole camera (see js/lib/pinhole.js): sharpness against the pinhole, and the photograph.
function pinholeSweepTask(p) { return { result: pinholeSweep(p), transfer: [] }; }
function pinholePhotoTask(p) { const r = pinholePhoto(p); return { result: r, transfer: [r.img.buffer] }; }
// Gaussian beams: the field behind the lens (see js/lib/gaussbeam.js).
function gaussBeamTask(p) { return { result: beamLab(p), transfer: [] }; }
// Laser guide stars: the cone effect (see js/lib/lgs.js).
function lgsTask(p) { return { result: lgsLab(p), transfer: [] }; }
// Talbot carpets (see js/lib/zoneplate.js).
function talbotTask(p) { const r = talbotLab(p); return { result: r, transfer: [r.a.buffer] }; }
function sensorFlareTask(p) { const r = sensorFlareLab(p.o, p.view); return { result: r, transfer: [r.img.buffer] }; }
function petalImageTask(p) {
  const r = petalImage(p);
  return { result: r, transfer: [r.I.buffer] };
}

// PSFs across the field of a two-mirror telescope (see js/lib/fieldpsf.js).
function fieldPSF(p) {
  const r = fieldPSFs(p), pts = r.pts.map(({ hx, hy, I, C, strehl, rms, grad }) => ({ hx, hy, I, C, strehl, rms, grad }));
  return { result: { pts }, transfer: pts.map((q) => q.I.buffer) };
}

// Real-ray Zernike maps across a telescope's field (see js/lib/fieldtrace.js).
function fieldMapTask(p) {
  const r = fieldMap(p);
  return { result: r, transfer: [r.z.buffer, r.rms.buffer, r.curve.x.buffer, r.curve.z.buffer, r.curve.rms.buffer] };
}

// PSFs from traced wavefronts on a telescope's real pupil (see js/lib/fieldtrace.js).
function tracedPSFTask(p) {
  const pts = tracedPSFs(p);
  return { result: pts, transfer: pts.map((q) => q.I.buffer) };
}

// Lighting: the head-sized sphere and the wall lit by a round area light (see js/lib/lighting.js).
function lighting(p) {
  const r = renderScene({ ...p, light: makeLight(p.dist, p.az, p.el, p.size) });
  return { result: r, transfer: [r.img.buffer, r.spec.buffer] };
}

// Autofocus: phase detection and contrast detection on a scene strip (see js/lib/autofocus.js).
function autofocus(p) {
  const r = runAF(p);
  return { result: { ...r, left: Float32Array.from(r.left), right: Float32Array.from(r.right) }, transfer: [] };
}


// ── Tilt–shift laboratory (js/lib/scenes.js): parallel row bands, a blur stack split by level,
// and a blend that reuses the depth map and stack kept in this worker for the current focal length.
function tiltSceneTask(p) { const r = tiltScene(p.f, p.y0, p.y1); return { result: r, transfer: [r.rgb.buffer, r.depth.buffer] }; }
function blurLevels(p) {
  const imgs = p.levels.map((r) => diskBlurRGBA(p.rgba, p.W, p.H, r));
  return { result: imgs, transfer: imgs.map((x) => x.buffer) };
}
let tiltCache = null;
function tiltStore(p) { tiltCache = { f: p.f, depth: p.depth, stack: p.stack }; return { result: true, transfer: [] }; }
function tiltBlendTask(p) {
  if (!tiltCache || tiltCache.f !== p.st.f) return { result: null, transfer: [] };
  const img = tiltBlend(p.st, tiltCache.depth, tiltCache.stack);
  return { result: img, transfer: [img.buffer] };
}
// Depth-of-field laboratory: ground rows of the synthetic photograph, and any RGBA disk blur.
function dofGround(p) { const r = groundRows(p.p, p.y0, p.y1); return { result: r, transfer: [r.buffer] }; }
function diskBlurTask(p) { const r = diskBlurRGBA(p.data, p.w, p.h, p.r); return { result: r, transfer: [r.buffer] }; }
function projectionTask(p) { const r = projectionRows(p.p, p.y0, p.y1); return { result: r, transfer: [r.buffer] }; }
// Gravitational lensing laboratory: image-plane bands, and the source panel, magnification and
// (when the lens changed) critical curves with their caustics.
function lensRowsTask(p) { const r = lensRows(p.p, p.y0, p.y1); return { result: r, transfer: [r.buffer] }; }
function lensSide(p) {
  const r = sourceAndMagnification(p);
  r.images = images(p.P, p.src);
  if (p.curves) {
    r.crit = criticalCurves(p.P);
    r.caus = r.crit.map(([a, b]) => [a, b].map(([x, y]) => { const [ax, ay] = deflect(p.P, x, y); return [x - ax, y - ay]; }));
  }
  return { result: r, transfer: [r.img.buffer] };
}
function perspectiveTask(p) { const r = perspectiveRows(p.p, p.y0, p.y1); return { result: r, transfer: [r.buffer] }; }
// Seeing laboratory: one simulation session per worker. seeingReset starts it (sid tags the
// session), seeingStep advances it and returns a display frame, or null for a stale sid.
let seeing = null, seeingSid = -1;
// G-tilt maps for seeing on the camera feed (js/lib/shimmer.js)
function shimmerMaps(p) {
  const r = tiltMaps(p);
  return { result: r, transfer: [r.tx.buffer, r.ty.buffer] };
}
// Bokeh on the camera feed (js/lib/cambokeh.js): the kernel's spectrum is kept per worker until
// the lens changes, so each frame costs four 256² FFTs.
let camKernel = null, camKey = '';
function camBokeh(p) {
  const key = JSON.stringify([p.P, p.side, p.R]);
  if (key !== camKey) { camKernel = kernelSpectrum(p.P, p.side, p.R); camKey = key; }
  const out = bokehFrame(p.frame, p.w, p.h, camKernel, p.gain);
  return { result: out, transfer: [out.buffer] };
}
// One band of the spectral camera (js/lib/spectral.js): the traced PSF at the band's wavelength,
// integrated over the sensor pixels, and its lateral colour, the chief ray's landing point at this
// wavelength minus at the reference one. The scene's band image is convolved with both.
let specScene = null;
function spectralBand(p) {
  specScene = specScene || sceneMap();
  const f = lensPupil(p, 256, 128);
  if (!f) return { result: null, transfer: [] };
  const P = psf(f.amp, f.W, 256, p.lam / 1000), s = (p.lam / 1000) * Math.abs(p.N) / 2; // µm per PSF sample
  const at = (l) => { const r = referenceSphere(p.lens, l, p.theta, p.zImg, paraxial(p.lens, l)); return r && r.center; };
  const c0 = at(p.lamRef), c1 = at(p.lam);
  // lateral colour in µm (sensor x right, rows down), kept within the kernel
  const lim = 24 * p.pitch, sx = c0 && c1 ? Math.max(-lim, Math.min(lim, (c1[0] - c0[0]) * 1000)) : 0, sy = c0 && c1 ? Math.max(-lim, Math.min(lim, -(c1[1] - c0[1]) * 1000)) : 0;
  const { K, ks, ee80 } = psfKernel(P.I, 256, s, p.pitch, 65, sx, sy);
  const img = new Float32Array(SW * SH);
  for (let q = 0; q < img.length; q++) img[q] = p.L[specScene.mat[q]];
  const out = convolveBand(img, K, ks);
  return { result: { out, ee80, shift: Math.hypot(sx, sy) * Math.sign(sx + sy || 1), transmitted: f.transmitted }, transfer: [out.buffer] };
}
function seeingReset(p) {
  seeing = seeing || seeingSession();
  const r = seeing.reset(p.p, p.seed);
  seeingSid = p.sid;
  return { result: r, transfer: [r.screen.buffer, r.ideal.buffer, r.strip.buffer] };
}
function seeingStep(p) {
  if (!seeing || p.sid !== seeingSid) return { result: null, transfer: [] };
  const f = seeing.step(p.steps);
  f.sid = p.sid;
  return { result: f, transfer: [f.short.buffer, f.long.buffer, f.pupil.buffer, f.wave.buffer] };
}
function shiftTask(p) { const r = shiftRows(p.st, p.y0, p.y1); return { result: r, transfer: [r.buffer] }; }

// Halo rays (one Monte-Carlo batch) and Mie profiles for a subset of the drop wavelengths
function haloRays(p) { const r = haloImage(p); return { result: r, transfer: [r.X.buffer, r.Y.buffer, r.Z.buffer] }; }
function dropRadiusTask(p) { return { result: { li: p.li, j: p.j, ...dropRadius(p.lam ?? DROP_LAMS[p.li], p.a, p.w, p.j, p.NR, p.S) } }; }
function dropMie(p) { return { result: p.lams.map((li) => ({ li, ...dropProfiles(DROP_LAMS[li], p.a, p.w) })) }; }

// The wave simulation keeps its state in the worker it was created on (always pool worker 0)
let WAVE = null;
function waveInit(p) { WAVE = makeSim(p); return { result: { eps: WAVE.eps.slice(), pec: WAVE.pec.slice() } }; }
function waveStep(p) {
  if (!WAVE) return { result: null };
  waveAdvance(WAVE, p.n);
  const ez = WAVE.Ez.slice(), I = p.intensity ? WAVE.I.slice() : null;
  return { result: { ez, I, nI: WAVE.nI, t: WAVE.t }, transfer: I ? [ez.buffer, I.buffer] : [ez.buffer] };
}

// Black-hole disk image: the orbit table is built once per worker
let BH_TABLE = null;
function bhRows(p) { BH_TABLE ||= orbitTable(); const r = diskImage({ ...p, table: BH_TABLE }); return { result: r, transfer: [r.buffer] }; }

function benchRays(p) { const r = benchPhotons(p); return { result: r, transfer: [r.X.buffer, r.Y.buffer, r.Z.buffer] }; }

function portraitShotTask(p) { const r = portraitShot(p); return { result: r, transfer: [r.rgb.buffer] }; }

function mirageTask(p) { return { result: mirageScene(p), transfer: [] }; }

// radial velocities: the spectrum is kept for the Monte-Carlo batches that follow it
let rvCache = null;
const rvSpec = (p) => { const key = JSON.stringify(p); if (!rvCache || rvCache.key !== key) rvCache = { key, sp: rvSpectrumOf(p) }; return rvCache.sp; };
function rvTask(p) { const sp = rvSpec(p), q = rvPrecision(sp, 1), flux = sp.flux.slice(); return { result: { flux, n: sp.n, dv: sp.dv, l0: sp.l0, l1: sp.l1, lines: sp.lines, sigma1: q.sigma, Q: q.Q }, transfer: [flux.buffer] }; }
function rvMCTask({ spec, trials, seed }) { const e = rvMonteCarlo(rvSpec(spec), 1, trials, seed); return { result: e, transfer: [e.buffer] }; }
// night sky: airglow and zodiacal light over the whole sky
// microlensing: magnifications at some of the times; rows of the caustic map
function mlEvalTask(p) { const r = mlEvaluate(p.p, p.taus); return { result: r, transfer: [r.A.buffer, r.point.buffer, r.single.buffer] }; }
function mlMapTask(p) { const w = p.win, r = mlMagMap(mlLenses(p.s, p.q), w.x0, w.y0 + (w.h * p.j0) / p.ny, w.w, (w.h * (p.j1 - p.j0)) / p.ny, p.nx, p.j1 - p.j0); return { result: r, transfer: [r.buffer] }; }
// light field: microlens rows [j0, j1) of every view
function lfRenderTask(p) { const r = lfRenderRows(p.g, p.j0, p.j1); return { result: r, transfer: [r.lf.buffer, r.depth.buffer] }; }
// speckle: the summed intensity of some looks; the incoherent image of the object
function speckleLooksTask(p) { const r = speckleImage(p.kind, p.rough, p.list); return { result: r, transfer: [r.buffer] }; }
function speckleIncohTask(p) { const r = speckleIncoherent(p.kind); return { result: r, transfer: [r.buffer] }; }
function nightskyTask(p) { const g = skyGrid(p, p.n); return { result: g, transfer: [g.zl.buffer, g.ag.buffer] }; }
// phase angle: disk-integrated phase curves of the three surfaces
function glintTask(p) { return { result: phaseCurves(p.U) }; }
// star tracker: centroid error against magnitude (Monte Carlo) and the S-curves of this spot and of a sharp one (σ = 0.3 px)
function startrackerTask(p) { return { result: { curve: stCurve(p), s: stS(p.sigma, stWindow(p.sigma)[0]), s3: stS(0.3, 3) } }; }
// laser link: the rate at the chosen settings, the rate for every PPM order, and the rate against distance
function lasercomTask(p) {
  const b = lcBudget(p), now = lcRate(b.rate, p.M, p.Ts, p.nb, 4000);
  return { result: { now, orders: LC_ORDERS.map((M) => [M, lcRate(b.rate, M, p.Ts, p.nb, 2000).rate]), curve: lcCurve(p) } };
}
function ligoTask(p) { const r = whitened(p.o, p.m1, p.m2, p.D, p.seed), sp = qtransform(r.data); return { result: { ...r, sp }, transfer: [r.data.buffer, r.clean.buffer, sp.data.buffer] }; }
function relIllumTask(p) { return { result: tracedVignetting(p), transfer: [] }; }
// Integral-field spectroscopy: the noise-free exposure is cached on everything but the exposure
// time; each call adds noise, rebuilds the cube and measures Hα in every spaxel.
let ifuCache = null;
function ifuTask(p) {
  const key = JSON.stringify([p.R0, p.w, p.seeing, p.incl, p.vmax, p.fluxHa]);
  if (!ifuCache || ifuCache.key !== key) {
    const E = ifuExpose(p), sigInst = lsfSigma(E);
    ifuCache = { key, E, sigInst, inst: expectedInst(E), model: ifuExtract({ ...E, skyRate: 0 }, E.frame, 1) };
  }
  const { E, sigInst, inst, model } = ifuCache, t = p.t, counts = ifuObserve(E, t, p.seed || 1), cube = ifuExtract(E, counts, t);
  const n = E.ns * IFU_NALONG, flux = new Float32Array(n), v = new Float32Array(n), sigma = new Float32Array(n), snr = new Float32Array(n);
  for (let sp = 0; sp < n; sp++) {
    const m = ifuMeasure(cube.subarray(sp * IFU_NLAM, (sp + 1) * IFU_NLAM), E.grid, E.z, { vmax: p.vmax, sigInst, inst });
    flux[sp] = m.flux; v[sp] = m.v; sigma[sp] = m.sigma; snr[sp] = m.snr;
  }
  const modelT = model.map((x) => x * t), sky = E.sky.ha, skyHa = new Float32Array(sky.length / 3), skyCont = new Float32Array(sky.length / 3);
  for (let k = 0; k < skyHa.length; k++) { skyHa[k] = sky[3 * k]; skyCont[k] = sky[3 * k + 2]; }
  const result = { counts, cube, model: modelT, flux, v, sigma, snr, truthV: Float32Array.from(E.truthV0), skyHa, skyCont, ns: E.ns, cols: E.cols, R: E.R, lc: E.grid.lc, dl: E.grid.dl, l0: E.grid.l0, skyCounts: E.skyRate * t, sigInst, blended: ifuBlended(E, sigInst), frameRate: E.frame.reduce((a, b) => a + b, 0) };
  return { result, transfer: [counts.buffer, cube.buffer, modelT.buffer, flux.buffer, v.buffer, sigma.buffer, snr.buffer, result.truthV.buffer, skyHa.buffer, skyCont.buffer] };
}
function causticsTask(p) { const r = floorLight(makeWaves(p.waves), p.floor); return { result: r, transfer: r.map((a) => a.buffer) }; }

function halationTask(p) { const r = halationRender(p).map((a) => Float32Array.from(a)); return { result: r, transfer: r.map((a) => a.buffer) }; }

function skyTask(p) { const r = skyPanorama(p); return { result: r, transfer: [r.buffer] }; }

function correctionsTask(p) { const raw = record(p), fixed = correct(raw, p), r = { raw: raw.map((a) => a.map((v) => v / p.photons)), fixed }; return { result: r, transfer: [...r.raw, ...r.fixed].map((a) => a.buffer) }; }

// one frame and the three combinations; the noise of each in a patch of empty sky and the light left
// along the trails (each relative to the clean signal)
function trailsTask(p) {
  const r = makeFrames(p), outs = { one: r.frames[0], mean: combine(r.frames, 'mean'), median: combine(r.frames, 'median'), clip: combine(r.frames, 'clip', p.kappa) };
  const W = p.W, H = p.H, on = new Uint8Array(W * H);
  for (const [, x0, y0, a] of r.trails) for (let k = 0; k < W * H; k++) { const x = (k % W) + 0.5, y = Math.floor(k / W) + 0.5; if (Math.abs((x - x0) * Math.sin(a) - (y - y0) * Math.cos(a)) < 1) on[k] = 1; }
  const stats = {};
  for (const [m, a] of Object.entries(outs)) {
    let s = 0, s2 = 0, n = 0, t = 0, nt = 0;
    for (let k = 0; k < W * H; k++) { const d = a[k] - r.clean[k] - r.sky; if (on[k]) { t += d; nt++; } else if (r.clean[k] < 0.05 * r.sky) { s += d; s2 += d * d; n++; } }
    stats[m] = { noise: Math.sqrt(Math.max(0, s2 / n - (s / n) ** 2)), trail: nt ? t / nt : 0 };
  }
  const result = { ...outs, sky: r.sky, depth: r.depth, trails: r.trails.length, stats };
  return { result, transfer: [outs.mean.buffer, outs.median.buffer, outs.clip.buffer] };
}

export const TASKS = { probe: () => ({ result: { ms: speedProbe() } }), speckleLooks: speckleLooksTask, speckleIncoh: speckleIncohTask, lfRender: lfRenderTask, mlEval: mlEvalTask, mlMap: mlMapTask, nightsky: nightskyTask, glint: glintTask, startracker: startrackerTask, lasercom: lasercomTask, rv: rvTask, rvMC: rvMCTask, ligo: ligoTask, trails: trailsTask, corrections: correctionsTask, sky: skyTask, halation: halationTask, caustics: causticsTask, ifu: ifuTask, relIllum: relIllumTask, mirage: mirageTask, portraitShot: portraitShotTask, benchRays, bhRows, waveInit, waveStep, haloRays, dropMie, dropRadius: dropRadiusTask, psfLab, zernikeLab, otfCurves, coronagraph, segPhasing, lensPSF, lensMTF, optimiseLens, tolerance, flareGhosts, flareScene3d, bokehTraced, bokehScene3d, defocusPSF, polarLake, macroRuler, aoLoop, pyramid, panorama, hdr, shake, eye, film, aperture, lucky, starshade, petals, petalImage: petalImageTask, rippleSens, occulterLP, edgeCurve: (p) => ({ result: edgeCurve(p) }), pinholeSweep: pinholeSweepTask, pinholePhoto: pinholePhotoTask, gaussBeam: gaussBeamTask, lgs: lgsTask, talbot: talbotTask, sensorFlare: sensorFlareTask, greenFlash: (p) => ({ result: greenFlashLab(p) }), dust: (p) => ({ result: dustLab(p) }), scatter: (p) => ({ result: scatterLab(p) }), flattener: (p) => ({ result: flattenerLab(p) }), emccd: (p) => ({ result: emccdSim(p) }), jitter: (p) => ({ result: jitterLab(p) }), polab: (p) => ({ result: polabLab(p) }), floating: (p) => ({ result: floatingLab(p) }), fieldPSF, fieldMap: fieldMapTask, tracedPSF: tracedPSFTask, lighting, autofocus, tiltScene: tiltSceneTask, blurLevels, tiltStore, tiltBlend: tiltBlendTask, shiftRows: shiftTask, dofGround, diskBlur: diskBlurTask, projectionRows: projectionTask, lensRows: lensRowsTask, lensSide, perspectiveRows: perspectiveTask, seeingReset, seeingStep, shimmerMaps, camBokeh, spectralBand };
