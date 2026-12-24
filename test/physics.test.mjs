// Physics validation suite: every number in the README "Validation" table is asserted here.
// Run with `npm test` (node --test, no dependencies).
import { test } from 'node:test';
import assert from 'node:assert/strict';

import { index, abbe } from '../js/lib/glass.js';
import { LENSES, paraxial, aimRay, trace, toPlane } from '../js/lib/raytrace.js';
import { fresnel, stackReflectance, COATINGS } from '../js/lib/thinfilm.js';
import { airy, besselJ1, zernike, rasterAperture, psf, mtfDiffraction } from '../js/lib/pupil.js';
import { fft2d, fft1d } from '../js/lib/fft.js';
import { spectralBasis, linspace } from '../js/lib/color.js';
import { hyperfocal, dofLimits, blurDiameter, tiltedLens, tiltedObject, angularDiameterDistance } from '../js/lib/optics.js';

const near = (actual, expected, tol, msg) =>
  assert.ok(Math.abs(actual - expected) <= tol, `${msg}: got ${actual}, expected ${expected} ± ${tol}`);

test('Sellmeier indices and Abbe numbers match the Schott/Malitson catalogue', () => {
  near(index('N-BK7', 587.56), 1.5168, 5e-5, 'N-BK7 n_d');
  near(abbe('N-BK7'), 64.17, 0.02, 'N-BK7 V_d');
  near(index('F2', 587.56), 1.62004, 5e-5, 'F2 n_d');
  near(abbe('F2'), 36.37, 0.02, 'F2 V_d');
  near(index('CaF2', 587.56), 1.43385, 1e-4, 'CaF2 n_d');
  near(abbe('CaF2'), 94.99, 0.1, 'CaF2 V_d');
  assert.ok(index('N-BK7', 450) > index('N-BK7', 650), 'normal dispersion');
});

test('lens prescriptions have their design focal lengths', () => {
  near(paraxial(LENSES.cooke).efl, 50.02, 0.01, 'Cooke triplet EFL');
  near(paraxial(LENSES['double-gauss']).efl, 99.5, 0.05, 'Double-Gauss EFL');
  near(paraxial(LENSES['plano-convex']).efl, 99.65, 0.02, 'plano-convex EFL');
});

test('near-axis real rays converge on the paraxial focus', () => {
  const L = LENSES['plano-convex'], p = paraxial(L);
  const a = aimRay(L, 587.56, 0, 0, 0.01, p);
  const r = trace(L, 587.56, a.p, a.d, { clip: false, zv: p.zv });
  near(toPlane(r, p.zImage)[1], 0, 1e-6, 'paraxial ray height at focus (mm)');
});

test('spherical aberration: marginal rays of a positive singlet focus short (under-corrected)', () => {
  const L = LENSES['plano-convex'], p = paraxial(L);
  const a = aimRay(L, 587.56, 0, 0, 1, p);
  const r = trace(L, 587.56, a.p, a.d, { clip: false, zv: p.zv });
  const zCross = r.p[2] - r.p[1] * (r.d[2] / r.d[1]);
  assert.ok(zCross < p.zImage, `marginal focus ${zCross} should lie before paraxial ${p.zImage}`);
});

test('Fresnel reflection, Brewster angle and quarter-wave MgF₂ coating', () => {
  near(fresnel(1, 1.52, 0).R, 0.04258, 5e-5, 'uncoated normal-incidence R');
  assert.ok(fresnel(1, 1.52, Math.atan(1.52)).Rp < 1e-12, 'R_p vanishes at Brewster');
  near(stackReflectance(COATINGS.mgf2.layers(), 1, 1.52, 550, 0).R, 0.0126, 1e-4, 'MgF₂ λ/4 at 550 nm');
  assert.ok(stackReflectance(COATINGS.qhq.layers(), 1, 1.52, 550, 0).R < 0.003, 'QHQ broadband < 0.3 %');
  near(stackReflectance([], 1, 1.52, 550, 0).R, fresnel(1, 1.52, 0).R, 1e-12, 'empty stack = bare interface');
});

test('Airy pattern: first zero, encircled energy and Rayleigh dip', () => {
  near(besselJ1(3.8317), 0, 1e-4, 'J1 first zero');
  near(airy(3.8317), 0, 1e-8, 'Airy first dark ring at v = 3.8317');
  // EE(v0) = ∫₀^v0 [2J1(v)/v]² v dv / 2  (the total integral is 2)
  let ee = 0; const n = 20000, v0 = 3.8317;
  for (let i = 0; i < n; i++) { const v = ((i + 0.5) / n) * v0; ee += airy(v) * v * (v0 / n); }
  near(ee / 2, 0.838, 0.001, 'encircled energy inside the first dark ring');
  const dip = (2 * airy(Math.PI * 0.61)) / (airy(0) + airy(Math.PI * 1.22));
  near(dip, 0.735, 0.002, 'Rayleigh two-point dip');
  near(mtfDiffraction(0.5), 0.3910, 1e-3, 'diffraction MTF at half cut-off');
});

test('FFT: inverse round-trip and Parseval', () => {
  const n = 64, re = new Float64Array(n), im = new Float64Array(n);
  for (let i = 0; i < n; i++) re[i] = Math.sin(i * 0.37) + 0.5 * Math.cos(i * 1.3);
  const orig = re.slice();
  const e0 = orig.reduce((s, v) => s + v * v, 0);
  fft1d(re, im);
  const e1 = re.reduce((s, v, i) => s + v * v + im[i] * im[i], 0) / n;
  near(e1, e0, 1e-9, 'Parseval');
  fft1d(re, im, true);
  re.forEach((v, i) => near(v, orig[i], 1e-12, 'round-trip sample ' + i));
  const N = 32, R = new Float64Array(N * N).fill(1), I = new Float64Array(N * N);
  fft2d(R, I, N);
  near(R[0], N * N, 1e-9, '2-D DC term');
});

test('FFT PSF of a circular pupil has its first minimum at 1.22 λ/D', () => {
  const n = 256, D = 64, Q = n / D;
  const { I } = psf(rasterAperture({ type: 'circle' }, n, D, 4), null, n, 1);
  const c = n / 2, at = (r) => I[c * n + Math.round(c + r)];
  const peak = I[c * n + c];
  assert.ok(at(1.22 * Q) / peak < 2e-3, 'near-zero intensity at the first dark ring');
  assert.ok(at(1.635 * Q) / peak > 0.01, 'first bright ring near 1.635 λ/D');
});

test('Zernike polynomials are orthonormal over the unit disk (Noll)', () => {
  const G = 400, modes = [4, 6, 8, 11];
  const dot = (j, k) => {
    let s = 0, cnt = 0;
    for (let y = 0; y < G; y++) for (let x = 0; x < G; x++) {
      const u = ((x + 0.5) / G) * 2 - 1, v = ((y + 0.5) / G) * 2 - 1, r = Math.hypot(u, v);
      if (r > 1) continue;
      const t = Math.atan2(v, u); s += zernike(j, r, t) * zernike(k, r, t); cnt++;
    }
    return s / cnt;
  };
  for (const j of modes) near(dot(j, j), 1, 0.01, `⟨Z${j}²⟩`);
  near(dot(4, 11), 0, 0.01, '⟨Z4·Z11⟩');
  near(dot(6, 8), 0, 0.01, '⟨Z6·Z8⟩');
});

test('spectral basis integrates a flat spectrum to neutral white', () => {
  const basis = spectralBasis(linspace(400, 700, 31));
  for (let ch = 0; ch < 3; ch++) near(basis.reduce((s, b) => s + b[ch], 0), 1, 1e-9, 'channel ' + ch);
});

test('depth of field: hyperfocal distance and limits', () => {
  near(hyperfocal(50, 2.8, 0.0288) / 1000, 31.05, 0.05, 'H for 50 mm f/2.8 (m)');
  const { near: dn, far } = dofLimits(50, 2.8, 0.0288, 3000);
  near(dn / 1000, 2.739, 0.003, 'near limit (m)');
  near(far / 1000, 3.316, 0.003, 'far limit (m)');
  near(blurDiameter(50, 2.8, 3000, dn), 0.0288, 1e-6, 'blur at the near limit equals c');
  assert.equal(dofLimits(50, 2.8, 0.0288, 40000).far, Infinity, 'beyond H the far limit is infinite');
});

test('Scheimpflug hinge rule: the traced plane of focus crosses the lens plane at f/sin α', () => {
  const G = tiltedLens(0.065, 8, 52, 2.8);
  const p1 = tiltedObject(G, [0, 3e-4, -G.v]), p2 = tiltedObject(G, [0, -3e-4, -G.v]);
  const t = -p1[2] / (p2[2] - p1[2]);
  near(p1[1] + t * (p2[1] - p1[1]), 0.065 / Math.sin((8 * Math.PI) / 180), 1e-6, 'hinge height (m)');
});

test('flat ΛCDM angular-diameter distances', () => {
  near(angularDiameterDistance(0, 0.3), 919, 2, 'D_A(z = 0.3) in Mpc');
  near(angularDiameterDistance(0, 2), 1727, 3, 'D_A(z = 2) in Mpc');
});

test('natural vignetting: cos⁴ at the corner of a 28 mm full-frame lens', () => {
  const th = Math.atan(Math.hypot(18, 12) / 28);
  near((th * 180) / Math.PI, 37.69, 0.01, 'corner field angle (°)');
  near(Math.log2(Math.cos(th) ** 4), -1.3506, 0.0005, 'falloff in EV');
});

test('2-D FFT matches a direct DFT (n = 8 and 64)', () => {
  for (const n of [8, 64]) {
    const re = new Float64Array(n * n), im = new Float64Array(n * n);
    let seed = 7; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647 - 0.5; };
    for (let i = 0; i < n * n; i++) { re[i] = rnd(); im[i] = rnd(); }
    const R = re.slice(), I = im.slice();
    fft2d(re, im, n);
    for (const [u, v] of [[0, 0], [1, 3], [n - 1, 2], [n / 2, n / 2]]) {
      let sr = 0, si = 0;
      for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
        const a = (-2 * Math.PI * (u * x + v * y)) / n, c = Math.cos(a), s = Math.sin(a);
        sr += R[y * n + x] * c - I[y * n + x] * s; si += R[y * n + x] * s + I[y * n + x] * c;
      }
      near(re[v * n + u], sr, 1e-9, `Re F(${u},${v}) n=${n}`);
      near(im[v * n + u], si, 1e-9, `Im F(${u},${v}) n=${n}`);
    }
  }
});

test('pupil rasters are cached and shared', () => {
  const a = rasterAperture({ type: 'polygon', blades: 7, curvature: 0.2 }, 64, 32, 2);
  const b = rasterAperture({ type: 'polygon', blades: 7, curvature: 0.2 }, 64, 32, 2);
  assert.equal(a, b, 'same spec returns the cached array');
  assert.notEqual(a, rasterAperture({ type: 'polygon', blades: 8, curvature: 0.2 }, 64, 32, 2), 'different spec → new raster');
});

test('worker tasks reproduce the laboratories\' reference results', async () => {
  const { TASKS } = await import('../js/lib/tasks.js');
  const coro = TASKS.coronagraph({ st: { pupil: 'clear', mask: 4, lyot: 0.8, sep: 12, con: 1e-5, wfe: 2, lam: 1.6 }, n: 256, Dp: 64 }).result;
  near(coro.throughput, 0.409, 0.002, 'Lyot coronagraph planet throughput');
  assert.ok(coro.starAt < coro.directAt / 10, 'coronagraph suppresses starlight at the planet > 10×');
  const seg = TASKS.segPhasing({ st: { stage: 'stack', seed: 3, lam: 2 }, nS: 512, DS: 128 }).result;
  near(seg.rmsP * 1000, 2517, 1, 'stacked-segment piston RMS (nm)');
  near(seg.strehl, 0.217, 0.002, 'stacked-segment Strehl');
  const L = { ...LENSES.cooke }, p = paraxial(L);
  const lp = TASKS.lensPSF({ lens: L, theta: 14, zImg: p.zImage, N: p.efl / L.epd }).result;
  near(lp.pvW, 3.60, 0.01, 'Cooke 14° OPD P-V (waves; a 401² direct trace gives 3.62)');
  near(lp.strehl, 0.0594, 0.002, 'Cooke 14° Strehl');
  const z = TASKS.zernikeLab({ coeffs: { 8: 0.25 }, n: 128, Dpx: 32 }).result;
  near(z.rms, 0.25, 0.005, 'Zernike RMS equals the coma coefficient');
});

test('off-axis PSF pupil: Debye directions match the exact geometry of a flat rear stop', async () => {
  // With the stop behind the lens, the exit pupil is the stop itself: a flat disk of radius ρ a
  // distance D in front of the image plane. Seen from an image point at height h, it spans
  // ΔL = 2ρ/√(ρ² + h² + D²) sagittally and ΔM = M(−ρ) − M(ρ), M(y) = (h − y)/√((h − y)² + D²), tangentially.
  const { TASKS } = await import('../js/lib/tasks.js');
  const { referenceSphere } = await import('../js/lib/raytrace.js');
  const L = { epd: 4, field: 25, surfaces: [{ R: 51.5, t: 3.6, glass: 'N-BK7' }, { R: Infinity, t: 5, glass: 'air' }, { R: Infinity, t: 92, glass: 'air', stop: true }] };
  const p = paraxial(L), N = p.efl / L.epd, NA = 1 / (2 * N), D = p.zImage - p.zXP, rho = p.stopR;
  for (const th of [0, 10, 25]) {
    const h = referenceSphere(L, 587.56, th, p.zImage, p).center[1];
    const M = (y) => (h - y) / Math.hypot(h - y, D);
    const r = TASKS.lensPSF({ lens: L, theta: th, zImg: p.zImage, N }).result;
    near(r.pupil.a, 2 * rho / Math.hypot(rho, h, D) / NA, 2e-4, `sagittal pupil width at ${th}°`);
    near(r.pupil.b, (M(-rho) - M(rho)) / NA, 2e-4, `tangential pupil width at ${th}°`);
  }
  const r = TASKS.lensPSF({ lens: L, theta: 25, zImg: p.zImage, N }).result;
  assert.ok(r.pupil.b / r.pupil.a < 0.8, 'at 25° the pupil is foreshortened by more than 20 %');
});

test('aspheres: hyperbolic surface (k = −n²) removes spherical aberration exactly', async () => {
  const L = LENSES['plano-hyperbolic'], p = paraxial(L);
  near(p.efl, 100, 1e-3, 'plano-hyperbolic EFL');
  for (const py of [0.25, 0.5, 0.75, 1]) {
    const a = aimRay(L, 587.56, 0, 0, py, p);
    const r = trace(L, 587.56, a.p, a.d, { clip: false, zv: p.zv });
    near(toPlane(r, p.zImage)[1] * 1000, 0, 0.01, `transverse error (µm) at pupil ${py}`);
  }
});

test('aspheres: Newton intersection agrees with the closed-form sphere; k = −1 is a paraboloid', async () => {
  const { surfaceSag } = await import('../js/lib/raytrace.js');
  const sphere = { surfaces: [{ R: 40, t: 5, glass: 'N-BK7' }, { R: Infinity, t: 50, glass: 'air' }] };
  const asph = { surfaces: [{ R: 40, a: [1e-30], t: 5, glass: 'N-BK7' }, { R: Infinity, t: 50, glass: 'air' }] };
  const p0 = [0, 6, -10], d0 = [0, 0.05, Math.sqrt(1 - 0.0025)];
  const a = trace(sphere, 550, p0, d0, { clip: false }), b = trace(asph, 550, p0, d0, { clip: false });
  for (let i = 0; i < 3; i++) { near(b.p[i], a.p[i], 1e-9, 'exit point ' + i); near(b.d[i], a.d[i], 1e-12, 'exit direction ' + i); }
  near(surfaceSag({ R: 50, k: -1 }, 7), (7 * 7) / (2 * 50), 1e-12, 'paraboloid sag r²/2R');
});

test('Seidel sums agree with exact ray tracing (small aperture) and with the Petzval sum', async () => {
  const { seidel } = await import('../js/lib/raytrace.js');
  const tsa = (L) => { const p = paraxial(L), a = aimRay(L, 587.56, 0, 0, 1, p); return toPlane(trace(L, 587.56, a.p, a.d, { clip: false, zv: p.zv }), p.zImage)[1]; };
  for (const key of ['plano-convex', 'plano-convex-rev', 'cooke']) {
    const L = { ...LENSES[key], epd: key === 'cooke' ? 2 : 4 }, sd = seidel(L);
    const pred = sd.total.SI / (2 * sd.nImage * sd.uImage), real = tsa(L);
    assert.ok(Math.abs(pred - real) < 0.02 * Math.abs(real), `${key}: Seidel TSA ${pred} vs real ${real}`);
    near(sd.total.SIV / sd.H ** 2, paraxial(L).petzval, 1e-12, `${key}: S_IV / H² = Petzval sum`);
  }
  // bending: reversing the plano-convex lens multiplies spherical aberration by ≈ 4
  const r = seidel({ ...LENSES['plano-convex-rev'], epd: 4 }).total.SI / seidel({ ...LENSES['plano-convex'], epd: 4 }).total.SI;
  near(r, 3.95, 0.05, 'S_I ratio reversed / correct orientation');
  // the conic term cancels S_I of the hyperbolic singlet
  const hyp = seidel(LENSES['plano-hyperbolic']).total.SI, sph = seidel(LENSES['plano-convex-rev']).total.SI;
  assert.ok(Math.abs(hyp) < 1e-5 * Math.abs(sph), `hyperbolic S_I ${hyp}`);
});

test('chromatic Seidel sum C_I predicts the F–C focus shift', async () => {
  const { seidel } = await import('../js/lib/raytrace.js');
  const shift = (L) => paraxial(L, 486.13).zImage - paraxial(L, 656.27).zImage;
  const pred = (L) => { const s = seidel(L); return -s.total.CI / (s.nImage * s.uImage ** 2); };
  const single = LENSES['plano-convex'];
  assert.ok(Math.abs(pred(single) - shift(single)) < 0.01 * Math.abs(shift(single)), 'singlet within 1 %');
  assert.ok(Math.abs(pred(LENSES.achromat)) < 1e-3 * Math.abs(shift(single)), 'achromat ≈ 0');
});

test('exact Coddington field foci match third-order (Seidel) predictions at small field', async () => {
  const { seidel, fieldCurves } = await import('../js/lib/raytrace.js');
  for (const key of ['cooke', 'double-gauss', 'plano-convex']) {
    const L = { ...LENSES[key], field: 2, epd: LENSES[key].epd / 4 }, fc = fieldCurves(L, 587.56, 3), r = fc[fc.length - 1], s = seidel(L);
    const k = -1 / (2 * s.nImage * s.uImage ** 2);
    near(r.zs, (s.total.SIII + s.total.SIV) * k, 0.05 * Math.abs(r.zs) + 1e-5, `${key} sagittal focus`);
    near(r.zt, (3 * s.total.SIII + s.total.SIV) * k, 0.06 * Math.abs(r.zt) + 5e-5, `${key} tangential focus`);
  }
});

test('MTF across the field: diffraction-limited on axis, S = T on axis, astigmatism splits them off axis', async () => {
  const { TASKS } = await import('../js/lib/tasks.js');
  const { autoSemiDiameters } = await import('../js/lib/raytrace.js');
  const L = { ...LENSES['plano-hyperbolic'], epd: 5, field: 0.5 }, p = paraxial(L), N = p.efl / L.epd, nuc = 1 / (587.56e-6 * N);
  const r = TASKS.lensMTF({ lens: L, sd: autoSemiDiameters(L), zImg: p.zImage, N, efl: p.efl, freqs: [0.25 * nuc, 0.5 * nuc], fields: 2 }).result.rows[0];
  near(r.S[0], mtfDiffraction(0.25), 0.015, 'MTF at ¼ cut-off'); near(r.S[1], mtfDiffraction(0.5), 0.015, 'MTF at ½ cut-off');
  const C = { ...LENSES.cooke }, pc = paraxial(C);
  const rows = TASKS.lensMTF({ lens: C, sd: autoSemiDiameters(C), zImg: pc.zImage, N: pc.efl / C.epd, efl: pc.efl, freqs: [30], fields: 5 }).result.rows;
  near(rows[0].S[0], rows[0].T[0], 1e-6, 'on axis S = T');
  assert.ok(rows[2].T[0] - rows[2].S[0] > 0.3, 'Cooke at 10°: tangential ≫ sagittal (sagittal focus is far from the image plane)');
});

test('optimiser rediscovers Coddington\'s best-form singlet and improves the Cooke triplet', async () => {
  const { optimise } = await import('../js/lib/optimise.js');
  const L = { name: 's', epd: 10, field: 1, surfaces: [{ R: 103.4, t: 4, glass: 'N-BK7', stop: true }, { R: -103.4, t: 98, glass: 'air' }] };
  const r = optimise(L, { efl: 100, eflWeight: 1, fields: [0], wavelengths: [587.56], rings: 4, iterations: 40 });
  const [R1, R2] = [r.lens.surfaces[0].R, r.lens.surfaces[1].R];
  near((R2 + R1) / (R2 - R1), 0.74, 0.03, 'shape factor q (third-order Coddington optimum 0.740 for n = 1.517)');
  near(r.efl, 100, 0.01, 'focal length held');
  assert.ok(r.history.at(-1) < r.history[0] / 10, 'merit reduced > 10×');
  const c = optimise(LENSES.cooke, { iterations: 6 });
  assert.ok(c.history.at(-1) < c.history[0], 'Cooke merit does not get worse');
  near(c.efl, paraxial(LENSES.cooke).efl, 0.5, 'Cooke focal length roughly held');
});

test('Monte-Carlo tolerancing: zero errors reproduce nominal; fast lenses are more sensitive', async () => {
  const { monteCarlo } = await import('../js/lib/tolerance.js');
  const zero = monteCarlo(LENSES.cooke, { radiusPct: 0, thicknessUm: 0, indexDelta: 0 }, 4, 1);
  zero.scores.forEach((v) => near(v, zero.nominal, 1e-12, 'zero-tolerance trial'));
  const tol = { radiusPct: 0.1, thicknessUm: 25, indexDelta: 3e-4 };
  const c = monteCarlo(LENSES.cooke, tol, 12, 3), d = monteCarlo(LENSES['double-gauss'], tol, 12, 3);
  assert.ok(c.p90 >= c.nominal && d.p90 >= d.nominal, 'errors never improve the 90th percentile below nominal');
  assert.ok(d.p90 / d.nominal > c.p90 / c.nominal, `f/3 Double-Gauss (${(d.p90 / d.nominal).toFixed(2)}×) more sensitive than f/5 Cooke (${(c.p90 / c.nominal).toFixed(2)}×)`);
});

test('display primaries reproduce the IEC 61966-2-1 sRGB matrix; Rec. 2020 primaries lie on the spectral locus', async () => {
  const { rgbToXYZ, GAMUTS, LOCUS } = await import('../js/lib/colour3d.js');
  const M = rgbToXYZ('srgb'), IEC = [[41.24, 35.76, 18.05], [21.26, 71.52, 7.22], [1.93, 11.92, 95.05]];
  M.forEach((r, i) => r.forEach((v, j) => near(v, IEC[i][j], 0.006, `sRGB M[${i}][${j}]`)));
  // ITU-R BT.2020 primaries are monochromatic: 630, 532 and 467 nm (interpolated in the 5 nm table)
  for (const [[x, y], nm] of GAMUTS.rec2020.xy.map((p, k) => [p, [630, 532, 467][k]])) {
    const f = (nm - 380) / 5, i = Math.floor(f), t = f - i, lx = LOCUS[i][0] * (1 - t) + LOCUS[i + 1][0] * t, ly = LOCUS[i][1] * (1 - t) + LOCUS[i + 1][1] * t;
    near(Math.hypot(x - lx, y - ly), 0, 3e-3, `Rec. 2020 primary at ${nm} nm`);
  }
});

test('Tissot indicatrices: equisolid keeps area, stereographic keeps circles, rectilinear area grows as sec³θ', async () => {
  const { tissotCircles } = await import('../js/lib/projection.js');
  const f = 10;
  // equal area: every image has the area of its circle on the sphere, to the n-gon's accuracy (beyond
  // ~140° off axis a 5° circle's image bends into a crescent that 24 points no longer describe)
  const eq = tissotCircles('equisolid', f, 25, -15).filter((t) => t.img && t.centre[2] > Math.cos((140 * Math.PI) / 180));
  assert.ok(eq.length > 80);
  for (const t of eq) assert.ok(Math.abs(t.ratio - 1) < 0.002, `equisolid ratio ${t.ratio} at ${t.lat}, ${t.lon}`);
  // conformal: the stereographic image of a circle is a circle (all points on the circumcircle of three)
  for (const t of tissotCircles('stereographic', f, 0, 0).filter((t) => t.img && t.lat === 40)) {
    const [a, b, c] = [t.img[1], t.img[9], t.img[17]];
    const D = 2 * (a[0] * (b[1] - c[1]) + b[0] * (c[1] - a[1]) + c[0] * (a[1] - b[1]));
    const sq = (p) => p[0] ** 2 + p[1] ** 2;
    const ux = (sq(a) * (b[1] - c[1]) + sq(b) * (c[1] - a[1]) + sq(c) * (a[1] - b[1])) / D, uy = (sq(a) * (c[0] - b[0]) + sq(b) * (a[0] - c[0]) + sq(c) * (b[0] - a[0])) / D;
    const R = Math.hypot(a[0] - ux, a[1] - uy);
    for (const p of t.img.slice(1)) assert.ok(Math.abs(Math.hypot(p[0] - ux, p[1] - uy) - R) < 1e-9 * f, 'not a circle');
  }
  // rectilinear: h = f sec²θ, k = f sec θ, so area grows as sec³θ (a 5° circle averages that over its
  // extent: 1.4 % more at 40°)
  const r40 = tissotCircles('rectilinear', f, 0, 0).find((t) => t.lat === 0 && t.lon === 40);
  near(r40.ratio, Math.cos((40 * Math.PI) / 180) ** -3, 0.02 * r40.ratio, 'rectilinear area ratio at 40°');
});

test('lens equation images: SIS at β ± θE, point mass at (β ± √(β² + 4θE²))/2, with their magnifications', async () => {
  const { images } = await import('../js/lib/lensing.js');
  const b = 1.4, src = [0.3, -0.4], beta = Math.hypot(...src);
  const sis = images({ model: 'sis', b }, src);
  assert.equal(sis.length, 2);
  const rs = sis.map((p) => Math.hypot(p.x, p.y)).sort((x, y) => y - x);
  near(rs[0], beta + b, 1e-6, 'SIS outer image'); near(rs[1], b - beta, 1e-6, 'SIS inner image');
  near(sis[0].mu, (beta + b) / beta, 1e-3 * sis[0].mu, 'SIS μ+ = θ/(θ − θE)');
  const pm = images({ model: 'point', b }, src).map((p) => Math.hypot(p.x, p.y)).sort((x, y) => y - x);
  near(pm[0], (beta + Math.sqrt(beta * beta + 4 * b * b)) / 2, 1e-6, 'point-mass outer');
  near(pm[1], (Math.sqrt(beta * beta + 4 * b * b) - beta) / 2, 1e-6, 'point-mass inner');
  // an elliptical lens with the source near the centre gives an Einstein cross
  assert.equal(images({ model: 'sie', b, q: 0.7, pa: 0.5, gamma: 0.04, gpa: 1.7 }, [0.05, 0.03]).length, 4);
});

test('flat ΛCDM: comoving distances add up, (1 + z_s) D_ls = χ_s − χ_l', async () => {
  const { comoving } = await import('../js/lib/lensing3d.js');
  for (const [zl, zs] of [[0.3, 2], [1.2, 5], [0.05, 0.4]]) near((1 + zs) * angularDiameterDistance(zl, zs) / 1000, comoving(zs) - comoving(zl), 1e-5, `z = ${zl}, ${zs}`);
});

test("G-tilt image motion per axis: Tyler's 0.1706 (λ/D)² (D/r₀)^{5/3}", async () => {
  const { tiltVariance, LAM0 } = await import('../js/lib/shimmer.js');
  near(tiltVariance(0.2, 0.05) / ((LAM0 / 0.2) ** 2 * (0.2 / 0.05) ** (5 / 3)), 0.1706, 0.0017, 'coefficient');
});

test('portrait mission photograph: spherical-light irradiance and background discs of the planned size', async () => {
  const { sphereLight, portraitShot, plan } = await import('../js/lib/portrait.js');
  const near = (a, b, tol, msg) => assert.ok(Math.abs(a - b) <= tol, `${msg}: ${a} vs ${b}`);
  const a = 0.3, s = Math.sin(a);
  near(sphereLight(s, a), s, 1e-12, 'continuous where the whole light is visible');
  near(sphereLight(-s, a), 0, 1e-12, 'zero where none is');
  near(sphereLight(0, a), s / 4, 1e-12, 'a quarter at the geometric terminator');
  near(sphereLight(0.5, 1e-6), 0.5, 1e-9, 'a point light gives Lambert cos θ');
  const P = plan({ d: 2, N: 2, B: 3 }), S = P.S, W = 120, H = 180, sw = Math.min(S.w, S.h);
  const r = portraitShot({ W, H, sw, sh: Math.max(S.w, S.h), f: P.f * 1000, N: 2, d: 2, B: 3, light: 0.9, ld: 1.2, Hf: 0.55 });
  near((2 * r.rb) / (W / sw), P.bg * 1000, 1e-9, 'disc diameter on the sensor = planned background blur (mm)');
  const k = Math.round(H * 0.4) * W + W / 2; // the face, near the middle of the frame
  assert.ok(r.rgb[k * 3] > 0.15 && r.rgb[k * 3] > 3 * r.rgb[(2 * W + 2) * 3], 'the lit face is far brighter than the wall');
});

test('portrait photograph: 2 × 2 rays per pixel give the same picture as a single ray, only smoother', async () => {
  const { portraitShot, plan } = await import('../js/lib/portrait.js');
  const P = plan({}), S = P.S, a = { sw: Math.min(S.w, S.h), sh: Math.max(S.w, S.h), f: P.f * 1000, N: 2, d: 2, B: 3, light: 0.9, ld: 1.2, Hf: 0.55, W: 60, H: 90 };
  const one = portraitShot(a), four = portraitShot({ ...a, ss: 2 });
  const mean = (r) => r.rgb.reduce((s, v) => s + v, 0) / r.rgb.length;
  assert.ok(Math.abs(mean(four) / mean(one) - 1) < 0.06, `mean brightness ${mean(four)} vs ${mean(one)}`);
  assert.ok(Math.abs(four.rb - one.rb) < 1e-9, 'same disc size');
});

test('Milky Way mission photograph: the stack is √frames less noisy than one frame, around the planned sky level', async () => {
  const { plan, milkywayShot } = await import('../js/lib/milkyway.js');
  const P = plan({}), r = milkywayShot(P, { W: 200, H: 130 });
  // the noise is the difference between the two pictures, whose clean parts are identical
  let s = 0, s2 = 0, n = 0;
  for (let k = 0; k < r.one.length; k++) { const d = r.one[k] - r.stack[k]; s += d; s2 += d * d; n++; }
  // expected: photon noise of the actual signal (the stack stands in for it) plus read noise, for one
  // frame and the stack together
  let v = 0; for (const x of r.stack) v += Math.max(0, x) + P.sigma * P.sigma;
  const sd = Math.sqrt(s2 / n - (s / n) ** 2), expect = Math.sqrt((v / n) * (1 + 1 / P.frames));
  assert.ok(Math.abs(sd / expect - 1) < 0.12, `noise of one frame ${sd} vs about ${expect}`);
  assert.ok(Math.abs(r.sky - P.Fs * P.t) < 1e-9, 'sky level = F_s t');
  const again = milkywayShot(P, { W: 200, H: 130 });
  assert.equal(again.one[777], r.one[777], 'seeded: the same picture every time');
});

test('mirages: index of air, ray curvature, the gradient at which light follows the Earth, and the images', async () => {
  const M = await import('../js/lib/mirage.js');
  const near = (a, b, tol, msg) => assert.ok(Math.abs(a - b) <= tol, `${msg}: ${a} vs ${b}`);
  near(M.refractivity(288.15, 1013.25), 2.77e-4, 1e-12, 'n − 1 at 15 °C, 1013.25 hPa');
  near(M.dndT(288.15, 1013.25), -2.77e-4 / 288.15, 1e-15, 'dn/dT = −(n − 1)/T');
  near(M.rayCurvature(M.criticalGradient()).k, 1, 1e-9, 'at the critical gradient a level ray curves like the Earth');
  near(M.criticalGradient(), 0.129, 0.002, 'critical dT/dz at 15 °C (K/m)');
  const k = M.rayCurvature(-0.0065).k;
  assert.ok(k > 0.15 && k < 0.18, `standard atmosphere: coefficient of refraction ${k} (0.13–0.17 quoted for dry air)`);
  // a uniform index gradient g: the exact ray z = z0 + p0 x + g x²/2 for small slopes
  const g = 2e-5, U = { grad: () => g, ne: () => 1, scale: 50 }, r = M.ray(U, 1, 0.001, 300, { dx: 5 });
  near(r.z, 1 + 0.001 * 300 + (g * 300 * 300) / 2, 2e-4, 'ray in a uniform gradient');
  // images of the middle of the object: two on the hot road (one inverted), one in standard air, and
  // at least one over a cold sea
  const count = (atm, z0, L, H) => {
    const s = M.mirageScene({ atm, z0, L, H, n: 301 }), zm = H / 2;
    let n = 0; for (let i = 1; i < s.z.length; i++) { const a = s.z[i - 1], b = s.z[i]; if (isFinite(a) && isFinite(b) && (a - zm) * (b - zm) <= 0 && a !== b) n++; }
    return n;
  };
  assert.equal(count({ Ta: 30, dT: 15, h: 0.05 }, 1.6, 800, 1.5), 2, 'hot road: upright and inverted');
  // standard air: the part of the ship hidden below the horizon matches (L − √(2R′z₀))²/(2R′) with the
  // effective radius R′ = R_E/(1 − k)
  const Rp = M.RE / (1 - k), hidden = (20000 - Math.sqrt(2 * Rp * 3)) ** 2 / (2 * Rp);
  const std = M.mirageScene({ atm: { Ta: 15, dT: 0, h: 1 }, z0: 3, L: 20000, H: 24, n: 601 });
  near(Math.min(...std.z.filter(Number.isFinite)), hidden, 0.15, 'standard air: lowest visible height at 20 km (m)');
  assert.equal(count({ Ta: 15, dT: 0, h: 1 }, 3, 20000, 24), 1, 'standard air: the ship\'s middle (12 m) just clears the horizon');
  assert.ok(count({ Ta: 10, dT: -6, h: 15 }, 3, 20000, 24) >= 1, 'cold sea: looming brings it back');
});

test('pool caustics: Snell in vector form, the depth where a wave first focuses, conserved light, apparent depth', async () => {
  const C = await import('../js/lib/caustics.js');
  const near = (a, b, tol, msg) => assert.ok(Math.abs(a - b) <= tol, `${msg}: ${a} vs ${b}`);
  // Snell: sin i = n sin r for a ray at 30° onto a flat surface
  const n = 1.333, i = Math.PI / 6, tv = C.refract([Math.sin(i), 0, -Math.cos(i)], [0, 0, 1], n);
  near(Math.hypot(tv[0], tv[1], tv[2]), 1, 1e-12, 'unit length');
  near(Math.sin(i), n * tv[0], 1e-12, 'sin i = n sin r');
  // one wave: the landing map first folds at D* = n/((n − 1) A k²)
  const A = 0.004, k = (2 * Math.PI) / 0.3, Ds = C.focusDepth(A, k, n);
  const minSlope = (D) => { let m = Infinity; for (let j = 0; j < 2000; j++) { const x = (j / 2000) * 0.3, e = 1e-6; m = Math.min(m, (C.landing1D(A, k, n, D, x + e) - C.landing1D(A, k, n, D, x - e)) / (2 * e)); } return m; };
  let lo = 0.1, hi = 10;
  for (let it = 0; it < 40; it++) { const mid = (lo + hi) / 2; if (minSlope(mid) > 0) lo = mid; else hi = mid; }
  near(lo / Ds, 1, 0.01, 'first fold of the traced rays vs D*');
  // the light on the floor averages that of flat water (nothing lost or created)
  const img = C.floorLight(C.makeWaves({ A: 0.006, lam: 0.25 }), { N: 64, D: 1.2, rpp: 2 })[0];
  near(img.reduce((s, v) => s + v, 0) / img.length, 1, 1e-6, 'mean floor irradiance');
  assert.ok(Math.max(...img) > 3, 'caustic lines several times brighter than the mean');
  // apparent depth: d/n straight down; the tangential image where neighbouring rays' extensions meet
  near(C.apparentDepth(1, 0, n).tangential, 1 / n, 1e-12, 'd/n');
  const d = 1, ta = 0.6, a = C.apparentDepth(d, ta, n), e = 1e-6;
  const line = (tw) => ({ x: d * Math.tan(tw), t: Math.tan(Math.asin(n * Math.sin(tw))) });
  const p = line(a.tw - e), q = line(a.tw + e);
  near(Math.abs((q.x - p.x) / (p.t - q.t)), a.tangential, 1e-6, 'tangential apparent depth');
});

test('halation: total reflection in the film base sets the ring; the kernels conserve light', async () => {
  const H = await import('../js/lib/halation.js');
  const near = (a, b, tol, msg) => assert.ok(Math.abs(a - b) <= tol, `${msg}: ${a} vs ${b}`);
  const n = 1.65, t = 0.125, tc = H.criticalAngle(n);
  near((tc * 180) / Math.PI, 37.31, 0.01, 'critical angle (°)');
  near(H.ringRadius(t, n) * 1000, 190.5, 0.2, 'ring radius 2t tan θc (µm)');
  // Lambertian light beyond θc is all reflected: the returned share is cos²θc plus the Fresnel part below
  const ret = H.returned(n);
  assert.ok(ret > Math.cos(tc) ** 2 && ret < Math.cos(tc) ** 2 + 0.06, `returned ${ret} just above cos²θc = ${Math.cos(tc) ** 2}`);
  near(H.returned(n, 0.02), 0.02 * ret, 1e-12, 'a backing scales it');
  // the light per area peaks just outside r_c, where total reflection begins: a ring
  const rc = H.ringRadius(t, n), d = (f) => H.halationDensity(f * rc, t, n);
  assert.ok(d(1.01) > 6 * d(0.5) && d(1.01) > d(0.99) && d(1.01) > d(1.1) && d(1.1) > d(1.5), 'bright ring just outside r_c');
  // the gridded kernel holds the returned light (all of it but the far tail on a 36 mm grid)
  const K = H.halationKernel(256, 36 / 256, t, n);
  near(K.reduce((s, v) => s + v, 0), ret, 0.01 * ret, 'kernel energy');
  near(H.diffusionKernel(128, 0.1, 0.2, 0.6).reduce((s, v) => s + v, 0), 1, 1e-12, 'diffusion filter conserves light');
  // FFT convolution of a single bright pixel returns the kernel, shifted to that pixel
  const N = 64, a = new Float64Array(N * N); a[10 * N + 20] = 1;
  const D = H.diffusionKernel(N, 0.2, 0.3, 0.8), c = H.convolve(a, D, N);
  near(c[10 * N + 20], D[0], 1e-9, 'centre'); near(c[12 * N + 23], D[2 * N + 3], 1e-9, 'offset (3, 2)');
});

test('sky: Rayleigh optical depth, λ⁻⁴, air mass, a blue sky, a red low Sun, the Earth\'s shadow', async () => {
  const S = await import('../js/lib/sky.js');
  const { xyzToLinearRGB } = await import('../js/lib/color.js');
  const near = (a, b, tol, msg) => assert.ok(Math.abs(a - b) <= tol, `${msg}: ${a} vs ${b}`);
  const v = S.column(0, 1, 400);
  near(S.rayleighBeta(550) * v[0], 0.0973, 0.002, 'vertical Rayleigh optical depth at 550 nm (Bucholtz 1995)');
  const ratio = S.rayleighBeta(450) / S.rayleighBeta(700);
  assert.ok(ratio > (700 / 450) ** 4 && ratio < 1.05 * (700 / 450) ** 4, `blue/red ${ratio}: λ⁻⁴ plus the dispersion of air`);
  near(S.airMass(0), 1, 1e-9, 'air mass overhead');
  // Kasten & Young include refraction, which lengthens the path near the horizon
  for (const [z, tol] of [[60, 0.015], [75, 0.015], [80, 0.015], [85, 0.03]]) near(S.airMass((z * Math.PI) / 180) / S.kastenYoung(z), 1, tol, `air mass at ${z}° vs Kasten & Young`);
  // with the Sun high the sky overhead is blue; the low Sun is red
  const sky = xyzToLinearRGB(S.toXYZ(S.skyRadiance([0, 0, 1], [Math.cos(0.5), 0, Math.sin(0.5)], { aod: 0.05 })));
  assert.ok(sky[2] > sky[1] && sky[1] > sky[0], `overhead sky ${sky.map((x) => x.toExponential(2))}: blue > green > red`);
  const sun = S.sunColour((2 * Math.PI) / 180, { aod: 0.1 }).rgb;
  assert.ok(sun[0] > 2 * sun[1] && sun[1] > sun[2], `Sun at 2°: red ${sun}`);
  // twilight, Sun 3° below the horizon, looking away: the air just above the horizon is in the Earth's
  // shadow, darker than the air 10° up
  const s = [-Math.cos(-0.052), 0, Math.sin(-0.052)], lum = (el) => S.toXYZ(S.skyRadiance([Math.cos(el), 0, Math.sin(el)], s, { aod: 0.05 }))[1];
  assert.ok(lum(0.01) < lum(0.17), 'the Earth\'s shadow on the horizon opposite the Sun');
});

test('lens corrections: Brown inverse, sampling cost, crop, and straight lines after correction', async () => {
  const C = await import('../js/lib/corrections.js');
  const near = (a, b, tol, msg) => assert.ok(Math.abs(a - b) <= tol, `${msg}: ${a} vs ${b}`);
  near(C.undistort(C.distort(0.83, -0.12, 0.02), -0.12, 0.02), 0.83, 1e-12, 'inverse distortion');
  const k1 = -0.1, r = 0.9, e = 1e-6, sm = C.sampling(r, k1);
  near(sm.radial, (C.distort(r + e, k1) - C.distort(r - e, k1)) / (2 * e), 1e-8, 'radial: dr_d/dr_u');
  near(sm.tangential, C.distort(r, k1) / r, 1e-12, 'tangential: r_d/r_u');
  near(C.cropScale(0), 1, 1e-9, 'a perfect lens: no crop'); near(C.keptShare(0), 1, 1e-6, 'and the whole field kept');
  const kept = C.keptShare(k1); assert.ok(kept > 0.8 && kept < 0.97, `barrel k1 = −0.1 keeps ${kept} of the field`);
  // after correction a vertical grid line (x = 0.3 ideal) is straight: the darkest column near it is the
  // same in the top, middle and bottom thirds
  const p = { W: 240, H: 160, k1: -0.15, k2: 0, ca: 0, field: 0.73, mech: 0, photons: 1e6, read: 0 };
  const fixed = C.correct(C.record(p), { ...p, fixDist: true, fixVig: true, fixCA: true })[1], s = C.cropScale(p.k1);
  const HX = 1.5 / Math.hypot(1.5, 1), x0 = Math.round(((0.3 / s) / (2 * HX) + 0.5) * 240 - 0.5);
  const darkest = (j) => { let best = x0, v = Infinity; for (let i = x0 - 4; i <= x0 + 4; i++) if (fixed[j * 240 + i] < v) { v = fixed[j * 240 + i]; best = i; } return best; };
  const cols = [12, 30, 130, 148].map(darkest);
  assert.ok(Math.max(...cols) - Math.min(...cols) <= 1, `the line stays in one column: ${cols}`);
});

test('infrared and ultraviolet photography: the Wood effect, black water, the UV bullseye, infrared focus', async () => {
  const P = await import('../js/lib/irphoto.js');
  const near = (a, b, tol, msg) => assert.ok(Math.abs(a - b) <= tol, `${msg}: ${a} vs ${b}`);
  const lum = (c) => 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2], sum = (c) => c[0] + c[1] + c[2];
  const shot = (m, f) => P.camera(m === 'sky' ? P.skylight : (l) => P.sunlight(l) * P.MATERIALS[m](l), P.FILTERS[f].T);
  const vis = lum(shot('leaf', 'normal')) / lum(shot('sky', 'normal')), ir = lum(shot('leaf', 'ir720')) / lum(shot('sky', 'ir720'));
  assert.ok(vis < 0.2 && ir > 2, `foliage against sky: ${vis} in the visible, ${ir} at 720 nm`);
  assert.ok(sum(shot('water', 'ir720')) < 0.05 * sum(shot('grass', 'ir720')), 'water black in the infrared');
  assert.ok(sum(shot('centre', 'uv')) < 0.3 * sum(shot('petal', 'uv')), 'the flower\'s centre absorbs ultraviolet');
  // the Bayer dyes are transparent beyond about 850 nm: all channels see nearly the same
  const c900 = P.bayer.map((f) => f(900));
  assert.ok(Math.max(...c900) / Math.min(...c900) < 1.15, `channels at 900 nm: ${c900}`);
  // a thin achromat brings F and C to one focus; the near infrared falls behind, by a fraction of a millimetre
  const a = P.achromat(50);
  near(a.f(486.13), a.f(656.27), 1e-9, 'F and C focus together');
  const d850 = a.shift(850) - a.shift(550);
  assert.ok(d850 > 0.05 && d850 < 0.4, `850 nm focuses ${d850} mm behind 550 nm`);
});

test('satellite trails: median costs √(π/2) in noise, clipping almost nothing, both remove a one-frame outlier', async () => {
  const T = await import('../js/lib/trails.js');
  const { makeRng } = await import('../js/lib/random.js');
  const near = (a, b, tol, msg) => assert.ok(Math.abs(a - b) <= tol, `${msg}: ${a} vs ${b}`);
  const g = makeRng(11).g, N = 51, n = 6000, frames = Array.from({ length: N }, () => Float32Array.from({ length: n }, () => g()));
  const sd = (a) => { let s = 0, s2 = 0; for (const v of a) { s += v; s2 += v * v; } return Math.sqrt(s2 / a.length - (s / a.length) ** 2); };
  const mean = sd(T.combine(frames, 'mean')), med = sd(T.combine(frames, 'median')), clip = sd(T.combine(frames, 'clip', 3));
  near(mean * Math.sqrt(N), 1, 0.03, 'mean: σ/√N');
  near(med / mean, Math.sqrt(Math.PI / 2), 0.07, 'median / mean noise → √(π/2)');
  assert.ok(clip / mean < 1.06, `3σ-clipped mean nearly as quiet as the mean: ${clip / mean}`);
  // an outlier of 40σ in one frame of 20
  const F = Array.from({ length: 20 }, (_, f) => Float32Array.from({ length: 500 }, () => g() + (f === 7 ? 40 : 0)));
  near(T.combine(F, 'mean').reduce((s, v) => s + v, 0) / 500, 2, 0.15, 'the mean keeps 1/N of it');
  assert.ok(Math.abs(T.combine(F, 'median').reduce((s, v) => s + v, 0) / 500) < 0.15, 'the median removes it');
  assert.ok(Math.abs(T.combine(F, 'clip', 3).reduce((s, v) => s + v, 0) / 500) < 0.1, 'the clip removes it');
  // a trail's depth: flux × dwell time p/ω
  near(T.trailDepth(6, 8, 0.4, 3, 0.8), T.flux(6, 8, 0.4) * ((3 * Math.PI / 648000) / (0.8 * Math.PI / 180)), 1e-9, 'F p/ω');
});

test('stereoscopic 3-D: orthostereo reproduces the scene; parallax, divergence and roundness', async () => {
  const S = await import('../js/lib/stereo.js');
  const near = (a, b, tol, msg) => assert.ok(Math.abs(a - b) <= tol, `${msg}: ${a} vs ${b}`);
  const view = { S: 10, V: 12 }, o = S.orthoRig(view);
  for (const Z of [1.5, 4, 12, 40]) { const r = S.shape(o, view, Z); near(r.Zp, Z, 1e-9 * Z, `orthostereo distance at ${Z} m`); near(r.round, 1, 1e-4, 'roundness'); near(r.kw, 1, 1e-9, 'true size'); }
  const rig = { b: 0.04, f: 32, s: 24.89, C: 4 };
  near(S.screenParallax(rig, view, 4), 0, 1e-15, 'the convergence plane sits on the screen');
  assert.ok(S.screenParallax(rig, view, 2) < 0 && S.screenParallax(rig, view, 8) > 0, 'in front: negative; behind: positive');
  assert.equal(S.perceived(0.065, 12), Infinity, 'P = e: infinity'); near(S.perceived(0, 12), 12, 1e-12, 'P = 0: on the screen');
  // the same shot on a screen k times wider has k times the parallax
  near(S.screenParallax(rig, { S: 1.2, V: 2.5 }, 30) / S.screenParallax(rig, view, 30), 0.12, 1e-12, 'parallax scales with the screen');
  // the two rendered pictures agree on a point in the convergence plane: column of the zero-offset plane
  const W = 64, H = 36, L = S.render({ ...rig, C: 25 }, -1, W, H), R = S.render({ ...rig, C: 25 }, 1, W, H);
  let diff = 0; for (let k = 0; k < W * H; k++) diff = Math.max(diff, Math.abs(L[0][k] - R[0][k]));
  assert.ok(diff > 0, 'two different viewpoints');
});

test('HDR displays: PQ (ST 2084) and HLG (BT.2100) fixed points, round trips and code steps', async () => {
  const D = await import('../js/lib/hdrdisplay.js');
  const near = (a, b, tol, msg) => assert.ok(Math.abs(a - b) <= tol, `${msg}: ${a} vs ${b}`);
  near(D.pqEOTF(0), 0, 1e-12, 'PQ 0 → 0 nits'); near(D.pqEOTF(1), 10000, 1e-6, 'PQ 1 → 10 000 nits');
  // published reference: 100 nits ≈ code 0.508 (10-bit 520), 1000 nits ≈ 0.752 (769)
  near(D.pqInverse(100), 0.5081, 1e-4, '100 nits'); assert.equal(Math.round(D.pqInverse(100) * 1023), 520, '100 nits, 10-bit code');
  near(D.pqInverse(1000), 0.7518, 1e-4, '1000 nits'); assert.equal(Math.round(D.pqInverse(1000) * 1023), 769, '1000 nits, 10-bit code');
  for (const L of [0.001, 0.1, 1, 48, 100, 1000, 4000]) near(D.pqEOTF(D.pqInverse(L)), L, 1e-9 * Math.max(1, L), `PQ round trip at ${L}`);
  // HLG: continuous at E = 1/12 (signal 0.5), E = 1 → 1, inverse matches; system gamma 1.2 at 1000 nits
  near(D.hlgOETF(1 / 12), 0.5, 1e-12, 'HLG knee'); near(D.hlgOETF(1 / 12 + 1e-12), 0.5, 1e-9, 'HLG continuous');
  near(D.hlgOETF(1), 1, 1e-7, 'HLG 1 → 1'); for (const E of [0.01, 0.2, 0.7]) near(D.hlgInverseOETF(D.hlgOETF(E)), E, 1e-12, `HLG inverse at ${E}`);
  near(D.hlgGamma(1000), 1.2, 1e-12, 'γ at 1000 nits'); near(D.hlgGamma(2000), 1.2 + 0.42 * Math.log10(2), 1e-12, 'γ at 2000 nits');
  near(D.hlgEOTF(1, 1000), 1000, 1e-4, 'HLG peak'); near(D.hlgEOTF(D.hlgInverse(50)), 50, 1e-9, 'HLG display round trip');
  // steps: gamma 2.4, 8 bit at 1 nit ≈ 6.6 %; PQ 12 bit stays below ~1 % from 0.01 to 10 000 nits; 10-bit PQ finer than 8-bit SDR in the dark
  near(D.stepAt(D.CODINGS.sdr8, 1), 0.066, 0.002, 'SDR 8 bit at 1 nit');
  for (const L of [0.01, 0.1, 1, 10, 100, 1000, 5000]) assert.ok(D.stepAt(D.CODINGS.pq12, L) < 0.025, `PQ 12 bit at ${L} nits`);
  for (const L of [0.1, 1, 10]) assert.ok(D.stepAt(D.CODINGS.pq10, L) < D.stepAt(D.CODINGS.sdr8, L), `PQ 10 finer than SDR 8 at ${L}`);
  near(D.quantise(D.CODINGS.pq12, 100), 100, 0.3, 'PQ 12 quantises 100 nits within a step');
});

test('LIGO quantum noise: the standard quantum limit, Kimble\'s crossover, squeezing and inspiral SNR', async () => {
  const Lg = await import('../js/lib/ligo.js');
  const near = (a, b, tol, msg) => assert.ok(Math.abs(a - b) <= tol * Math.abs(b), `${msg}: ${a} vs ${b}`);
  const o = { ...Lg.DEFAULTS };
  // h_SQL = √(8ħ/(mΩ²L²)): 1.83e-24 /√Hz at 100 Hz for 40 kg and 3994.5 m
  near(Math.sqrt(Lg.noise(100, o).sql), Math.sqrt((8 * Lg.HBAR) / (40 * (2 * Math.PI * 100) ** 2 * 3994.5 ** 2)), 1e-12, 'SQL formula');
  near(Math.sqrt(Lg.noise(100, o).sql), 1.83e-24, 0.01, 'SQL value');
  // total ≥ SQL everywhere, equal where K = 1
  for (const f of [5, 20, 50, 100, 400, 2000]) assert.ok(Lg.noise(f, o).total >= Lg.noise(f, o).sql * (1 - 1e-12), `above the SQL at ${f} Hz`);
  const fx = Lg.crossover(o); near(Lg.noise(fx, o).total, Lg.noise(fx, o).sql, 1e-9, 'touches the SQL at the crossover');
  // Kimble et al.: input power I0 = I_SQL = m L² γ⁴/(4ω0), i.e. P = c m L γ³/(8ω0), makes K = 1 at Ω = γ
  const g = 2 * Math.PI * o.fbw, w0 = (2 * Math.PI * Lg.C) / o.lambda, P = (Lg.C * o.m * o.L * g ** 3) / (8 * w0);
  near(Lg.coupling(o.fbw, { ...o, P }), 1, 1e-12, 'K = 1 at γ for I_SQL');
  // shot noise ∝ 1/P, radiation pressure ∝ P; the SQL does not depend on power
  near(Lg.noise(1000, { ...o, P: 4 * o.P }).shot, Lg.noise(1000, o).shot / 4, 1e-12, 'shot ∝ 1/P');
  near(Lg.noise(10, { ...o, P: 4 * o.P }).rp, 4 * Lg.noise(10, o).rp, 1e-12, 'radiation pressure ∝ P');
  // 6 dB squeezing (×0.251 in power): phase squeezing trades, frequency-dependent lowers both
  const e = 10 ** -0.6, ph = Lg.noise(30, { ...o, sqz: 'phase', sqzDb: 6 }), fd = Lg.noise(30, { ...o, sqz: 'freq', sqzDb: 6 }), n0 = Lg.noise(30, o);
  near(ph.shot, n0.shot * e, 1e-12, 'phase: shot'); near(ph.rp, n0.rp / e, 1e-12, 'phase: radiation pressure'); near(fd.total, n0.total * e, 1e-12, 'frequency-dependent');
  // inspiral: SNR ∝ 1/D and ∝ 𝓜^(5/6) in the |h̃| prefactor; f_ISCO of 2.8 suns ≈ 1570 Hz
  near(Lg.snr(o, 1.4, 1.4, 100) / Lg.snr(o, 1.4, 1.4, 200), 2, 1e-12, 'SNR ∝ 1/D');
  near(Lg.fISCO(2.8), 1570, 0.01, 'f_ISCO');
  near(Lg.hTilde(100, 10, 10, 100) / Lg.hTilde(100, 1.4, 1.4, 100), (Lg.chirpMass(10, 10) / Lg.chirpMass(1.4, 1.4)) ** (5 / 6), 1e-12, '𝓜^(5/6)');
  near(Lg.chirpMass(1.4, 1.4), 1.2188, 1e-3, 'chirp mass of 1.4 + 1.4');
  // the whitened record: unit-variance noise, and its in-band SNR close to the analytic one from 20 Hz
  const r = Lg.whitened(o, 36, 29, 410, 3), z = Lg.whitened(o, 36, 29, 1e12, 3);
  let v = 0; for (const x of z.data) v += x * x; near(v / z.data.length, 1, 0.05, 'unit variance');
  near(r.snrWindow, Lg.snr(o, 36, 29, 410, 20), 0.06, 'SNR in the window');
  // the Q-map: noise averages 1 per row; low frequencies peak before high ones (the chirp rises)
  const q = Lg.qtransform(r.data), qz = Lg.qtransform(z.data);
  let s = 0; for (const x of qz.data) s += x; near(s / qz.data.length, 1, 0.1, 'Q-map noise level');
  const tmax = (row) => { let mj = 0; for (let j = 0; j < q.M; j++) if (q.data[row * q.M + j] > q.data[row * q.M + mj]) mj = j; return mj; };
  assert.ok(tmax(10) < tmax(40), 'the chirp rises in frequency');
});

test('radial velocities: Bouchy photon-noise limit, its Monte-Carlo check, rotation, resolution and K', async () => {
  const V = await import('../js/lib/rv.js');
  const near = (a, b, tol, msg) => assert.ok(Math.abs(a - b) <= tol * Math.abs(b), `${msg}: ${a} vs ${b}`);
  // semi-amplitudes: Earth 8.95 cm/s, Jupiter 12.5 m/s, 51 Peg b ≈ 54 m/s (m sin i = 0.46 M_J; measured 56)
  const K = (p) => V.semiAmplitude(p.mp, p.P, p.M);
  near(K(V.PLANETS.earth), 0.0895, 0.01, 'Earth'); near(K(V.PLANETS.jupiter), 12.46, 0.01, 'Jupiter'); near(K(V.PLANETS.peg51), 55, 0.05, '51 Peg b');
  // rotation kernel: unit sum and symmetric; Gaussian kernel unit sum
  const rk = V.rotationKernel(10000, 300); let s = 0; for (const x of rk) s += x; near(s, 1, 1e-12, 'rotation kernel sum');
  assert.ok(Math.abs(rk[0] - rk[rk.length - 1]) < 1e-15, 'symmetric');
  // a single Gaussian line: σ_V matches the analytic Σ (dA/dv)²/A integral (depth d ≪ 1, N electrons per pixel)
  const sp = { n: 4001, dv: 100, flux: new Float32Array(4001), l0: 500 }, d = 0.01, w = 3000;
  for (let i = 0; i < sp.n; i++) sp.flux[i] = 1 - d * Math.exp(-0.5 * (((i - 2000) * sp.dv) / w) ** 2);
  // ∫ (dA/dv)²/A dv ≈ N d² ∫ (v/w²)² e^{−v²/w²} dv = N d² √π/(2w); the pixel sum is that integral / Δv
  const N = 1e6, analytic = 1 / Math.sqrt((N * d * d * Math.sqrt(Math.PI)) / (2 * w) / sp.dv);
  near(V.precision(sp, N).sigma, analytic, 0.02, 'single Gaussian line');
  // σ scales as 1/√N
  near(V.precision(sp, 4 * N).sigma, V.precision(sp, N).sigma / 2, 1e-9, '1/√N');
  // a full synthetic G spectrum: Monte-Carlo scatter of the least-squares velocity matches σ_V (48 trials: ±15 %)
  const g = V.spectrum({ type: 'G', R: 115000, vsini: 2000, l0: 500, l1: 540 }), p = V.precision(g, 1e4), mc = V.monteCarlo(g, 1e4, 48);
  let v = 0; for (const e of mc) v += e * e; near(Math.sqrt(v / mc.length), p.sigma, 0.25, 'Monte-Carlo vs Bouchy');
  // faster rotation and lower resolution both cost precision
  const fast = V.precision(V.spectrum({ type: 'G', R: 115000, vsini: 10000, l0: 500, l1: 540 }), 1e4).sigma, lowR = V.precision(V.spectrum({ type: 'G', R: 40000, vsini: 2000, l0: 500, l1: 540 }), 1e4).sigma;
  assert.ok(fast > 2 * p.sigma && lowR > 1.5 * p.sigma, `rotation ${fast}, resolution ${lowR} vs ${p.sigma}`);
  // the sinusoid fit: K recovered within a few σ_K, and σ_K ≈ σ √(2/N)
  const fit = V.observe(10, 2, 400, 9); near(fit.sigmaK, 2 * Math.sqrt(2 / 400), 0.15, 'σ_K'); assert.ok(Math.abs(fit.K - 10) < 4 * fit.sigmaK, 'K recovered');
});

test('laser links: Gaussian gain, pointing loss, PPM capacity and the DSOC and LLCD links', async () => {
  const L = await import('../js/lib/lasercom.js'), { makeRng } = await import('../js/lib/random.js');
  const rel = (a, e, tol, msg) => near(a / e, 1, tol, msg);
  // Klein–Degnan gain, and the Gaussian far field with θ₀ = √(8/G) has the same on-axis irradiance
  const G = L.gainTx(0.22, 1550e-9), th = L.divergence(0.22, 1550e-9), R = 1e11;
  rel(G, 0.8145 * (Math.PI * 0.22 / 1550e-9) ** 2, 1e-12, 'G_t');
  rel(2 / (Math.PI * (th * R) ** 2), G / (4 * Math.PI * R * R), 1e-12, 'Gaussian on-axis');
  // pointing loss: mean of exp(−2r²/θ₀²) under Gaussian jitter σ per axis
  const rng = makeRng(4); let s = 0;
  for (let i = 0; i < 200000; i++) { const x = 3e-6 * rng.g(), y = 3e-6 * rng.g(); s += Math.exp((-2 * (x * x + y * y)) / (th * th)); }
  near(s / 200000, L.pointingLoss(3e-6, th), 0.01, 'pointing loss');
  // capacity: erasure channel without background; against brute-force Poisson draws in every slot with it
  near(L.capacity(16, 2, 0), (1 - Math.exp(-2)) * 4, 1e-12, 'erasure');
  near(L.capacity(16, 2, 1e-9, 4000), (1 - Math.exp(-2)) * 4, 0.02, 'tiny background');
  const brute = (M, ns, nb, n) => {
    const r = makeRng(99), lnL = Math.log1p(ns / nb); let acc = 0;
    for (let t = 0; t < n; t++) { const k = Array.from({ length: M }, (_, j) => r.poisson(nb + (j === 0 ? ns : 0))); let q = 0; for (const kj of k) q += Math.exp((kj - k[0]) * lnL); acc += Math.log2(q); }
    return Math.log2(M) - acc / n;
  };
  near(L.capacity(16, 1, 0.05, 20000), brute(16, 1, 0.05, 20000), 0.03, 'capacity with background');
  assert.ok(L.capacity(64, 1, 0.1, 4000) < L.capacity(64, 1, 0.01, 4000), 'background costs capacity');
  // DSOC (Psyche, 386 million km): 3.4e-13 W/m², a beam ~5400 km wide, the rate within a factor 2.5 of 8.3 Mbit/s
  const b = L.budget(L.PRESETS.dsoc), d = L.dataRate(b.rate, 128, 0.5, L.PRESETS.dsoc.nb);
  rel(b.irr, 3.44e-13, 0.02, 'irradiance at Earth'); rel(b.footprint / 1e3, 5426, 0.01, 'footprint');
  assert.ok(d.rate > 8.3e6 / 2.5 && d.rate < 8.3e6 * 2.5 && d.perPhoton > 1, `DSOC ${d.rate}, ${d.perPhoton} bit/photon`);
  // LLCD: photons to spare, so the slots set the rate: log₂16 / (16 × 0.2 ns) = 1.25 Gbit/s (622 Mbit/s after a rate-½ code)
  const l = L.budget(L.PRESETS.llcd), dl = L.dataRate(l.rate, 16, 0.2, L.PRESETS.llcd.nb);
  rel(dl.rate, 1.25e9, 0.01, 'LLCD ceiling');
  // radio: power-limited rate P_r/(kT·Eb/N0)
  const rf = L.radioRate(386e9);
  rel(rf.rate, rf.Pr / (L.KB * L.KA.T * 10 ** (L.KA.ebn0Db / 10)), 0.01, 'Ka band, power-limited');
  rel(L.radioRate(384.4e6).rate, L.KA.B * L.KA.se, 1e-9, 'Ka band at the Moon, bandwidth-limited');
});

test('star trackers: centroid photon limit, S-curve, star counts, limiting magnitude and Liebe\'s roll error', async () => {
  const S = await import('../js/lib/startracker.js'), { makeRng } = await import('../js/lib/random.js');
  const rel = (a, e, tol, msg) => near(a / e, 1, tol, msg);
  // mean distance of a random point in a unit square from its centre: (√2 + ln(1+√2))/6
  const r = makeRng(3); let m = 0; for (let i = 0; i < 200000; i++) m += Math.hypot(r.u() - 0.5, r.u() - 0.5);
  rel(m / 200000, S.MEAN_R, 0.005, 'mean distance');
  // centre of mass of a bright, well-sampled spot: √(σ² + 1/12)/√S per axis
  rel(S.centroidError(1.5, 1e5, 0, { trials: 1500, seed: 5 }), Math.sqrt(1.5 ** 2 + 1 / 12) / Math.sqrt(1e5), 0.08, 'photon-limited centroid');
  // S-curve: zero by symmetry at the pixel centre; large for a sharp spot, tiny for σ = 1 in ±3σ
  const sharp = S.sCurve(0.3, 3), wide = S.sCurve(1, S.windowFor(1)[0]);
  near(sharp[20][1], 0, 1e-12, 'centre');
  assert.ok(Math.max(...sharp.map((q) => Math.abs(q[1]))) > 0.04 && Math.max(...wide.map((q) => Math.abs(q[1]))) < 0.01, 'S-curve amplitudes');
  // star counts: about 9100 stars to magnitude 6.5 (Yale Bright Star Catalogue: 9110 objects)
  rel(S.starsBrighter(6.5), 9110, 0.15, 'stars to 6.5');
  // the limiting magnitude stands exactly 5σ above the noise of the pixels under the spot
  const p = { fov: 15, n: 1024, D: 0.016, t: 0.05, sigma: 1, read: 20, dark: 100, lat: 1, well: 20000, rate: 1 };
  const e = S.electrons(S.limitingMag(p), p.D, p.t), npx = S.noiseArea(p.sigma, S.smear(p));
  rel(e / Math.sqrt(e + npx * (p.read ** 2 + p.dark * p.t)), 5, 1e-9, '5σ');
  rel(S.smear(p), (1 * 0.05 * 1024) / 15, 1e-12, 'trail length');
  // roll: least-squares rotation of 25 random stars with 0.1 px centroids against Liebe's estimate
  // (Liebe uses the mean distance 0.3825 n; a least-squares fit the rms distance n/√6, 6 % better)
  const g = makeRng(8); let s2 = 0; const T = 4000, N = 25, n = 1024, sc = 0.1;
  for (let k = 0; k < T; k++) {
    let num = 0, den = 0;
    for (let i = 0; i < N; i++) { const x = (g.u() - 0.5) * n, y = (g.u() - 0.5) * n, dx = sc * g.g(), dy = sc * g.g(); num += x * dy - y * dx; den += x * x + y * y; }
    s2 += (num / den) ** 2;
  }
  const liebe = Math.atan(sc / (S.MEAN_R * n)) / Math.sqrt(N);
  rel(Math.sqrt(s2 / T), liebe * (S.MEAN_R * Math.sqrt(6)), 0.05, 'least-squares roll');
  // Liebe's worked numbers for this field: 52.7″ per pixel, 1.05″ across and 10.5″ in roll
  rel((15 * 3600) / 1024 * sc / Math.sqrt(N), 1.0547, 0.001, 'cross-boresight'); rel(liebe / S.ARCSEC, 10.53, 0.01, 'roll');
});

test('phase angle and sun glint: Lambert and Lommel–Seeliger phase functions, the Moon, Fresnel and Cox–Munk', async () => {
  const G = await import('../js/lib/glint.js');
  const rel = (a, e, tol, msg) => near(a / e, 1, tol, msg);
  // disk-integrated phase curves against their closed forms (Russell 1916; Lommel–Seeliger)
  for (const d of [0, 45, 90, 135]) {
    const a = d * G.RAD;
    near(G.diskFlux('lambert', a, 0, 240), G.lambertPhase(a), 0.002, `Lambert ${d}°`);
    near(G.diskFlux('moon', a, 0, 240) / G.diskFlux('moon', 0, 0, 240), G.lsPhase(a), 0.002, `Lommel–Seeliger ${d}°`);
  }
  near(G.lambertPhase(Math.PI / 2), 1 / Math.PI, 1e-12, 'half phase 1/π');
  // the measured Moon: the half Moon 2.6 magnitudes (about 11 times) fainter than the full Moon
  near(G.moonMag(90) - G.moonMag(0), 2.6, 0.01, 'half Moon'); rel(1 / G.moonPhase(90), 11, 0.02, 'factor');
  // Fresnel: water at normal incidence ((n − 1)/(n + 1))², and 1 at grazing incidence
  near(G.fresnel(1), ((1.34 - 1) / 2.34) ** 2, 1e-12, 'normal'); near(G.fresnel(0), 1, 1e-9, 'grazing');
  // Cox–Munk: the glint peak in the mirror direction is R/(4σ² cos²θs)
  const s2 = G.slopeVar(7); near(s2, 0.003 + 0.00512 * 7, 1e-15, 'σ²');
  const pk = G.principalPlane(30, 7, 30, 30, 1)[0][1];
  rel(pk, G.fresnel(Math.cos(30 * G.RAD)) / (4 * s2 * Math.cos(30 * G.RAD) ** 2), 1e-9, 'mirror-direction glint');
  // energy: the glint integrated over the view hemisphere returns about the Fresnel reflectance of a flat sea
  const ts = 30 * G.RAD, sun = [Math.sin(ts), 0, Math.cos(ts)], s2c = G.slopeVar(2);
  let E = 0; const nt = 400, np = 400;
  for (let i = 0; i < nt; i++) for (let j = 0; j < np; j++) {
    const th = ((i + 0.5) / nt) * (Math.PI / 2), ph = ((j + 0.5) / np) * 2 * Math.PI, v = [Math.sin(th) * Math.cos(ph), Math.sin(th) * Math.sin(ph), Math.cos(th)];
    E += G.glint([0, 0, 1], sun, v, s2c) * Math.cos(th) * Math.sin(th) * (Math.PI / 2 / nt) * (2 * Math.PI / np);
  }
  rel(E / Math.PI, G.fresnel(Math.cos(ts)), 0.05, 'glint energy');
});

test('night sky: Leinert zodiacal table, van Rhijn airglow, magnitudes and the dark-sky zenith', async () => {
  const N = await import('../js/lib/nightsky.js');
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  // the table at its nodes and between them; the ecliptic pole 60 S10; no data next to the Sun
  near(N.zodiacal(90, 0), 202, 1e-9, 'node'); near(N.zodiacal(180, 0), 180, 1e-9, 'gegenschein'); near(N.zodiacal(37, 90), 60, 1e-9, 'pole');
  near(N.zodiacal(52.5, 0), (710 + 395) / 2, 1e-9, 'between rows'); assert.ok(Number.isNaN(N.zodiacal(5, 3)), 'too near the Sun');
  // magnitudes: 60 S10 = 23.34, 220 S10 = 21.93 mag/arcsec²
  near(N.toMag(60), 23.336, 0.001, '60 S10'); near(N.toMag(220), 21.925, 0.001, '220 S10'); near(N.fromMag(N.toMag(137)), 137, 1e-9, 'round trip');
  // van Rhijn: 1 at the zenith, 1/√(1 − (R/(R+h))²) = 6.01 at the horizon for h = 90 km
  near(N.vanRhijn(0), 1, 1e-12, 'zenith'); near(N.vanRhijn(90), 1 / Math.sqrt(1 - (6371 / 6461) ** 2), 1e-12, 'horizon'); near(N.vanRhijn(90), 6.01, 0.01, '6.01');
  // geometry: the Sun d below the horizon on the ecliptic, the antisolar point 180° away
  const g = N.geometry(65, 22);
  near(Math.asin(g.sun[2]) / N.RAD, -22, 1e-9, 'Sun altitude'); near(dot(g.sun, g.pole), 0, 1e-12, 'Sun on the ecliptic');
  near(N.eclipticOf(g.sun.map((x) => -x), g).dLon, 180, 1e-6, 'antisolar');
  // a dark site's zenith, solar minimum, k = 0.15: about 21.9 mag/arcsec² (Leinert et al. 1998; Patat 2003 at solar maximum: 21.6)
  near(N.toMag(N.skyAt(90, 0, g, 0, 0.15).total), 21.9, 0.15, 'dark zenith');
  near(N.toMag(N.skyAt(90, 0, g, 1, 0.15).total), 21.6, 0.2, 'solar maximum');
});

test('microlensing: Paczyński, finite sources, the binary-lens quintic, caustic topology and a planet\'s signal', async () => {
  const M = await import('../js/lib/microlensing.js');
  const rel = (a, b, tol, msg) => assert.ok(Math.abs(a / b - 1) <= tol, `${msg}: ${a} vs ${b}`);
  // Paczyński (1986): A(1) = 3/√5 = 1.342, A(0.1) = 10.04
  near(M.pacz(1), 3 / Math.sqrt(5), 1e-12, 'A(1)'); near(M.pacz(0.1), 10.0375, 1e-4, 'A(0.1)');
  // a uniform disk centred on the lens: √(1 + 4/ρ²) (Witt & Mao 1994); far from the lens, the point value
  rel(M.diskUniform(0, 0.1), Math.sqrt(1 + 400), 1e-9, 'disk on axis'); rel(M.diskSingle(0.5, 0.01), M.pacz(0.5), 1e-4, 'small disk');
  // a limb-darkened disk at u = ρ against a brute-force average over the disk
  let s = 0, w = 0;
  for (let i = 0; i < 600; i++) for (let j = 0; j < 600; j++) {
    const x = (2 * (i + 0.5)) / 600 - 1, y = (2 * (j + 0.5)) / 600 - 1, r2 = x * x + y * y;
    if (r2 > 1) continue;
    const I = 1 - 0.5 * (1 - Math.sqrt(1 - r2)); s += I * M.pacz(Math.hypot(0.1 + 0.1 * x, 0.1 * y)); w += I;
  }
  rel(M.diskSingle(0.1, 0.1, 0.5), s / w, 2e-3, 'limb-darkened disk');
  // Einstein radius: 0.3 M☉ at 4 kpc, source at 8 kpc → 0.553 mas, 2.21 AU; the Sun at 8 kpc is 0.58 µas
  const E = M.einstein({ M: 0.3, DL: 4, DS: 8, mu: 6 });
  near(E.thetaE, 0.5526, 1e-3, 'θ_E'); near(E.rE, 2.2105, 1e-3, 'r_E'); near(E.thetaS * 1000, 0.581, 1e-3, 'θ*');
  // a binary lens with a negligible planet is a single lens
  let L = M.lenses(1.3, 1e-9);
  rel(M.images(L, 0.3, 0.2).A, M.pacz(Math.hypot(0.3 - L.x1, 0.2)), 1e-6, 'tiny planet');
  // … and still has three images: a 0.1 Earth-mass planet 7.8 θ_E out keeps its faint image beside it
  assert.equal(M.images(M.lenses(7.835, 1.001e-6), 0, 0.2).n, 3, 'three images');
  // five images inside a caustic, whose signed magnifications add up to 1 (Witt & Mao 1995)
  for (const [sep, q, x, y] of [[1, 1, 0, 0], [0.8, 0.3, 0.02, 0.01], [1.3, 1e-4, 1.3 - 1 / 1.3, 0]]) {
    L = M.lenses(sep, q);
    const im = M.images(L, x + (q < 1e-3 ? L.x1 : 0), y);
    assert.equal(im.n, 5, `five images for s=${sep}, q=${q}`);
    near(im.list.reduce((a, b) => a + b.mu, 0), 1, 1e-6, 'signed sum');
  }
  // caustic topology for equal masses: three curves (close), one (resonant), two (wide), boundaries 1/√2 and 2 (Erdl & Schneider 1993)
  assert.deepEqual([0.6, 1, 2.5].map((sep) => M.caustics(M.lenses(sep, 1)).curves), [3, 1, 2]);
  const topo = M.topology(1); near(topo.close, 1 / Math.SQRT2, 1e-9, 'close boundary'); near(topo.wide, 2, 1e-12, 'wide boundary');
  // the planetary caustic of a wide planet lies at s − 1/s from the star (Han 2006)
  L = M.lenses(1.5, 1e-4);
  const xs = M.caustics(L).caus.flat().filter(([x]) => x > 0.3).map(([x]) => x - L.x1);
  near(xs.reduce((a, b) => a + b, 0) / xs.length, 1.5 - 1 / 1.5, 0.02, 'planetary caustic');
  // finite sources on a binary lens: contour integration against the exact single lens, and near a caustic against a brute average
  L = M.lenses(1.3, 1e-9);
  const R = new Float64Array(10);
  for (const u of [0, 0.001, 0.01]) rel(M.diskBinary(L, L.x1 + u, 0, 0.002, 0.4, R), M.diskSingle(u, 0.002, 0.4), 2e-3, `contour u=${u}`);
  L = M.lenses(1.306, 1e-4);
  const [cx, cy] = M.path(-0.5084, 0.2, (201.5 * Math.PI) / 180);
  let b = 0, bw = 0;
  for (let i = 0; i < 80; i++) { const r = Math.sqrt((i + 0.5) / 80), I = 1 - 0.4 * (1 - Math.sqrt(1 - r * r)); for (let j = 0; j < 240; j++) { const a = (2 * Math.PI * (j + 0.5 * (i % 2))) / 240; b += I * M.magPoint(L, cx + r * 0.00182 * Math.cos(a), cy + r * 0.00182 * Math.sin(a), R, true); bw += I; } }
  rel(M.diskBinary(L, cx, cy, 0.00182, 0.4, R), b / bw, 6e-3, 'near the caustic');
  // a 10 Earth-mass planet at 2.5 AU from a 0.3 M☉ star whose caustic the source crosses: a strong signal, far above Δχ² = 160
  const E2 = M.einstein({ M: 0.3, DL: 6, DS: 8, mu: 6 }), p = { s: 2.5 / E2.rE, q: (10 * M.M_EARTH) / 0.3, u0: 0.2, alpha: (201.5 * Math.PI) / 180, rho: E2.rho, ld: 0.4, T: 36 / E2.tE };
  const lc = M.lightCurve(p), dev = Math.max(...lc.A.map((a, i) => Math.abs(a / lc.single[i] - 1)));
  assert.ok(dev > 0.5, `deviation ${dev}`);
  assert.ok(M.survey(lc, E2.tE, 36, 0.01).dchi2 > M.DCHI2, 'detected');
});

test('thermal focus: SCHOTT dn/dT against TIE-19, the air index, thin-lens and Cassegrain focus shifts', async () => {
  const M = await import('../js/lib/thermal.js');
  // relative dn/dT averaged over +20…+40 °C at 1060 nm, the e line and the g line, SCHOTT TIE-19 (2023) Table 1, 10⁻⁶/K
  const table = { 'N-BK7': [2.4, 3.0, 3.5], F2: [2.7, 4.4, 6.3], 'N-FK51A': [-6.0, -5.7, -5.3], 'N-PK52A': [-6.7, -6.4, -6.0], 'N-SF6': [-0.8, 1.5, 4.8], 'N-SF11': [0.1, 2.4, 5.6], 'N-SK16': [1.7, 2.3, 2.9], 'N-BAK4': [3.1, 3.9, 4.7], 'N-LAK22': [2.4, 3.1, 3.9], 'N-LASF9': [2.9, 5.1, 7.7], 'N-BAF10': [3.8, 4.9, 6.0], 'N-KZFS4': [2.7, 3.7, 4.7], 'P-SK57': [2.9, 3.6, 4.3], 'N-SF5': [1.8, 3.4, 5.5] };
  for (const [g, v] of Object.entries(table)) [1.06, 0.5461, 0.4358].forEach((l, i) => near(M.dndt(g, l, 20, 40) * 1e6, v[i], 0.06, `${g} at ${l} µm`));
  // standard air at 15 °C: n − 1 = 2.77 × 10⁻⁴ (Edlén); it falls by 0.93 × 10⁻⁶ per kelvin at 20 °C; vacuum is 1
  near((M.nAir(0.5893, 15) - 1) * 1e4, 2.771, 0.003, 'air'); near((M.nAir(0.5876, 20.5) - M.nAir(0.5876, 19.5)) * 1e6, -0.93, 0.01, 'dn_air/dT'); near(M.nAir(0.55, 20, 0), 1, 0, 'vacuum');
  // a thin lens: df/dT = −fγ; the achromat keeps its focal length at 20 °C; an athermal barrel cancels the shift
  const els = M.lensDesign('N-BK7', 'F2', 200);
  near(M.lensFocus(els, 20), 200, 1e-9, 'design focus');
  const g = els.reduce((a, e) => a + e.phi * M.gamma(e.g), 0) * 200;
  near(M.intercept('N-BK7', 'F2'), g, 1e-9, 'chart intercept = γ of the achromat');
  near(M.lensDefocus(els, 200, -g, 20.5).defocus * 1000, 0, 2e-3, 'athermal barrel');
  near((M.lensDefocus(els, 200, 23.1e-6, 21).defocus - M.lensDefocus(els, 200, 23.1e-6, 19).defocus) / 2, -200 * (g + 23.1e-6), 1e-6, 'slope −f(γ + α)');
  // from air into vacuum the focal length shortens by f(n_air − 1) n/(n − 1)
  const one = M.lensDesign('N-BK7', null, 200), n = M.nRel('N-BK7');
  near(M.lensFocus(one, 20, 0) - 200, -200 * (M.nAir() - 1) * n / (n - 1), 2e-3, 'air to vacuum');
  // Cassegrain: the focus moves (m² + 1) times the secondary's movement; Hubble-like f/2.3 → f/24
  const c = M.cassegrain({ D: 2.4, F1: 2.3, m: 10.43, b: 1.5 });
  near(c.d, 4.906, 1e-3, 'spacing'); near(c.N, 23.99, 0.01, 'f/24');
  const r = M.cassDefocus(c, 0, 1e-7, 21);
  near(-(r.defocus + c.b * 1e-7) / r.dd, c.m * c.m + 1, 0.01, 'm² + 1');
  // homologous expansion (everything the same material) keeps the focus on the detector
  near(M.cassDefocus(c, 5e-6, 5e-6, 40).defocus * 1e6, 0, 1e-3, 'homologous');
  near(M.depthOfFocus(24, 0.5) * 1000, 576, 1e-9, '±2λN²');
});

test('light field: disparity between views, shift-and-add refocusing and the N-fold refocus range', async () => {
  const L = await import('../js/lib/lightfield.js');
  const g = L.camera({ F: 50, fnum: 2, zf: 1400, N: 9 });
  near(g.b, 1 / (1 / 50 - 1 / 1400), 1e-12, 'image distance'); assert.equal(g.M, 177); assert.equal(g.Mh, 118);
  // a small card at z: its centroid moves (D/N)(1 − b/b_z)/p microlenses per view (in x and y); refocusing at z sharpens it
  for (const z of [450, 800, 4000]) {
    const r = L.render(g, 0, g.Mh, [{ z, x: [0.1, 0.16], y: [0.05, 0.11], tex: 'tiles' }]), plane = g.M * g.Mh;
    const cen = (k, l) => { let sx = 0, sy = 0, w = 0; const b = (l * g.N + k) * plane; for (let j = 0; j < g.Mh; j++) for (let i = 0; i < g.M; i++) { const o = (b + j * g.M + i) * 3, v = r.lf[o] + r.lf[o + 1] + r.lf[o + 2]; sx += i * v; sy += j * v; w += v; } return [sx / w, sy / w]; };
    const dx = (cen(8, 4)[0] - cen(0, 4)[0]) / 8, dy = (cen(4, 8)[1] - cen(4, 0)[1]) / 8;
    near((dx + dy) / 2, L.disparity(g, z), 0.05, `disparity at ${z} mm`);
    const lin = L.linearise(r.lf), all = L.apertureViews(g, 1), peak = (im) => { let m = 0; for (let i = 0; i < im.length; i += 3) m = Math.max(m, im[i] + im[i + 1] + im[i + 2]); return m; };
    assert.ok(peak(L.refocus(g, lin, z, all)) > 1.2 * peak(L.refocus(g, lin, z < 1400 ? 3000 : 600, all)), `refocusing sharpens the card at ${z} mm`);
  }
  // the round aperture keeps 69 of 81 views; a tiny synthetic aperture keeps the centre view
  assert.equal(L.apertureViews(g, 1).length, 69); assert.equal(L.apertureViews(g, 0.01).length, 1);
  // each view sees the lens at f/(N·f#): blur from a view is the full aperture's divided by N
  near(L.blurAt(g, g.D / g.N, g.b, 600) * g.N, L.blurAt(g, g.D, g.b, 600), 1e-12, 'sub-aperture blur');
  // refocus range in image space N·f#·p, N times an ordinary camera's f#·p at the same picture size (Ng 2005)
  near(L.refocusRange(g) / (g.fnum * g.p), g.N, 1e-12, 'N-fold range');
});

test('speckle: exponential statistics, Airy-shaped grains, 1/√M averaging and the coherent edge overshoot', async () => {
  const S = await import('../js/lib/speckle.js');
  const n = S.NGRID, reg = [10, 10, 120, 120];
  // fully developed speckle (rough surface, one look): contrast ≈ 1, P(I > ⟨I⟩) = e⁻¹ (Goodman)
  const I = S.image('target', 0.5, S.looks({}));
  const st = S.stats(I, n, reg);
  near(st.contrast, 1, 0.08, 'contrast'); near(st.values.filter((v) => v > 1).length / st.values.length, Math.exp(-1), 0.02, 'exponential law');
  // grain shape: the intensity autocovariance is |2J1(v)/v|², v = π·lag/4 on this grid (pixel λN/4); first zero at 1.22λN = 4.88 px
  const ac = S.autocov(I, n, reg, 6), j1 = (v) => { let s = 0; for (let k = 0; k < 400; k++) { const th = ((k + 0.5) / 400) * Math.PI; s += Math.cos(th - v * Math.sin(th)); } return s / 400; };
  for (const d of [1, 2, 3]) { const v = (Math.PI * d) / 4; near(ac[d], (2 * j1(v) / v) ** 2, 0.06, `autocovariance at ${d} px`); }
  near(S.speckleSize(0.532, 8), 5.193, 1e-3, '1.22 λN');
  // M independent patterns: contrast 1/√M; two polarisations: 1/√2
  for (const M of [4, 16]) near(S.stats(S.image('target', 0.5, S.looks({ frames: M })), n, reg).contrast, 1 / Math.sqrt(M), 0.04, `${M} frames`);
  near(S.stats(S.image('target', 0.5, S.looks({ pol: true })), n, reg).contrast, Math.SQRT1_2, 0.08, 'polarisation');
  // a smooth surface makes no speckle; camera pixels larger than a grain average it down
  assert.ok(S.stats(S.image('target', 0, S.looks({})), n, S.REGION.target).contrast < 0.03, 'smooth (only the ringing of the print\'s edges)');
  const b = S.bin(I, n, 8); assert.ok(S.stats(b.a, b.m, reg).contrast < 0.5, 'big pixels');
  // the gamma law integrates to 1 and has mean 1
  let s0 = 0, s1 = 0; for (let k = 0; k < 4000; k++) { const x = (k + 0.5) / 400; s0 += S.gammaPdf(x, 4) / 400; s1 += x * S.gammaPdf(x, 4) / 400; }
  near(s0, 1, 1e-3, 'gamma norm'); near(s1, 1, 1e-3, 'gamma mean');
  // a coherently imaged edge overshoots to (1/2 + Si(π)/π)² = 1.187 in intensity; the incoherent one does not overshoot
  near(S.gibbs(), 1.0895, 1e-4, 'Gibbs');
  const E = S.image('edge', 0, S.looks({}), n, 1, 0), J = S.incoherent('edge', n, 1, 0), row = (A) => Array.from({ length: n }, (_, x) => A[64 * n + x]);
  near(Math.max(...row(E)), S.gibbs() ** 2, 0.015, 'coherent overshoot'); assert.ok(Math.max(...row(J)) <= 1.0001, 'incoherent edge');
  // transfer functions: coherent cut-off at NA/λ, incoherent OTF 0.391 at NA/λ and 0 at 2NA/λ
  near(S.ctf(0.99), 1, 0, 'ctf'); near(S.ctf(1.01), 0, 0, 'ctf cut-off'); near(S.otf(1), 0.391, 1e-3, 'otf half'); near(S.otf(2), 0, 1e-12, 'otf cut-off');
});

test('haze: Rayleigh scattering of air, Koschmieder visual range and airlight', async () => {
  const H = await import('../js/lib/haze.js');
  // Rayleigh cross-section of standard air at 532 nm: 5.168 × 10⁻³¹ m² (Bucholtz 1995)
  near(H.rayleighSigma(532) / 5.168e-31, 1, 0.01, 'σ(532 nm)');
  // λ^−4 (slightly steeper through n(λ) and the King factor): ratio 550/850 nm about (850/550)^4.08
  const r = H.betaR(550) / H.betaR(850); assert.ok(r > (850 / 550) ** 4 && r < (850 / 550) ** 4.2, `ratio ${r}`);
  // pure-air visual range ln 50/β_R ≈ 340 km; at the visual range the contrast is exactly 2 %
  near(H.pureAirRange() / 1000, 341, 3, 'pure air'); near(H.KOSCHMIEDER, Math.log(50), 0, 'ln 50');
  for (const V of [5000, 20000, 100000]) near(Math.abs(H.contrast(550, V, V, 1.3)), 0.02, 1e-12, `2 % at ${V / 1000} km`);
  // Ångström: haze extinction scales as λ^−α; α = 0 is grey
  near(H.betaA(400, 20000, 0) / H.betaA(800, 20000, 0), 1, 1e-12, 'grey fog'); near(H.betaA(400, 20000, 2) / H.betaA(800, 20000, 2), 4, 1e-12, 'α = 2');
  // phase functions are normalised over the sphere; Rayleigh light is fully polarised at 90°
  let sR = 0, sH = 0; for (let i = 0; i < 2000; i++) { const th = ((i + 0.5) / 2000) * Math.PI, w = 2 * Math.PI * Math.sin(th) * (Math.PI / 2000); sR += H.phaseR(th) * w; sH += H.phaseHG(th, 0.7) * w; }
  near(sR, 1, 1e-4, 'Rayleigh phase'); near(sH, 1, 2e-3, 'HG phase'); near(H.polR(Math.PI / 2), 1, 1e-12, 'polarisation at 90°');
  // Koschmieder: an object far away takes the horizon's airlight; nearby it keeps its own radiance
  const o = { V: 30000, alpha: 1.3, theta: 2 }, far = H.colours(o, 'veg', 1e7, 0.6), sky = H.skyColour(o, 0);
  far.air.forEach((v, i) => near(v, sky[i], 1e-9, 'far ridge = horizon sky')); near(H.colours(o, 'veg', 1, 0.6).air[1], 0, 1e-5, 'no airlight at 1 m');
});

test('zoom lens: parfocal cam, f = M·f4, constant f-number and the compensator sensitivity', async () => {
  const Z = await import('../js/lib/zoom.js'), D = Z.DESIGN;
  // independent check with ray-transfer matrices: [y; u] → lens [[1, 0], [−1/f, 1]], gap [[1, d], [0, 1]]
  const mul = (A, B) => [[A[0][0] * B[0][0] + A[0][1] * B[1][0], A[0][0] * B[0][1] + A[0][1] * B[1][1]], [A[1][0] * B[0][0] + A[1][1] * B[1][0], A[1][0] * B[0][1] + A[1][1] * B[1][1]]];
  const sys = (L) => { let M = [[1, 0], [0, 1]], x = L[0][0]; for (const [p, f] of L) { M = mul([[1, 0], [-1 / f, 1]], mul([[1, p - x], [0, 1]], M)); x = p; } return M; };
  const [fmin, fmax] = Z.range();
  near(fmin, 30.03, 0.01, 'wide end'); near(fmax, 105.82, 0.01, 'long end');
  for (const f of [30.5, 45, 70, 100]) {
    const p2 = Z.p2For(f), p3 = Z.cam(p2), st = Z.state(p2, p3), M = sys(Z.lensesAt(p2, p3));
    near(st.efl, f, 1e-6, `focal length ${f}`); near(-1 / M[1][0], f, 1e-6, `matrix focal length ${f}`);
    // parfocal: the image of a distant object stays f4 behind G4; the afocal front leaves rays parallel
    near(st.bfl, D.f4, 1e-9, `parfocal at ${f}`); near(st.afocalOut, 0, 1e-12, 'afocal'); near(st.M, f / D.f4, 1e-9, 'f = M·f4');
    // constant aperture: entrance pupil M·f4/N, so f/D_EP = N
    near(f / Z.pupil(st, 2.8), 2.8, 1e-9, 'constant f-number');
    // an error δ of the compensator moves the image by (f4/f3)²·δ, the same at every focal length
    near(Z.state(p2, p3 + 0.01).image - (D.p4 + D.f4), -((D.f4 / D.f3) ** 2) * 0.01, 2e-5, 'compensator sensitivity');
  }
  // the chief ray of the field edge crosses the axis at the stop in G4
  const p2 = Z.p2For(50), r = Z.rays(p2, Z.cam(p2), 2.8, Z.halfAngle(50)), tr = Z.trace(r.lenses.slice(0, 3), r.chief[0], r.chief[1]);
  near(tr.y + tr.u * (D.p4 - tr.x), 0, 1e-9, 'chief ray through the stop');
  near(Z.depthOfFocus(2.8, 0.03), 0.084, 1e-12, '±N·c');
});

test('starshade petals: the Fresnel edge integral reproduces the Bessel series of the petal terms', async () => {
  const { petalOutline, petalField, petalSeriesField } = await import('../js/lib/starshade.js');
  // Cash-type hypergaussian (a = b = 12.5 m, n = 6) at 80 000 km and 550 nm, 8 petals, 2 m off the axis:
  // E = 1 + i(2π/λz)e^{ikρ²}∫e^{ikr²}[A J₀ + Σ 2 sin(jπA)/(jπ) (−i)^{jN} cos(jNφ) J_{jN}] r dr
  const o = { a: 12.5, b: 12.5, n: 6 }, z = 8e7, lam = 550e-9;
  const f = petalField(petalOutline(o, 8, null, { lam, z, rhoMax: 2 }), lam, z, [2], [0]), g = petalSeriesField(o, 8, lam, z, 2, 0, 6);
  assert.ok(Math.abs(f[0] - g[0]) < 1e-12 && Math.abs(f[1] - g[1]) < 1e-12, `edge ${f[0]}, ${f[1]}; series ${g[0]}, ${g[1]}`);
});

test("real rays through Hubble's mirrors: astigmatism at 0.02° equals the Seidel value", async () => {
  const { prepare, pupilFit, wavefrontAt } = await import('../js/lib/fieldtrace.js');
  const { twoMirror, conics, seidelTwoMirror, fieldPoly, THREF } = await import('../js/lib/fieldpsf.js');
  // Z6 = (M_xx − M_yy)/(2√6) of W₂₂₂(H·ρ)² at H = 0.02° along x; the prescriptions differ by ~1 %
  const tel = twoMirror({ D: 2.4, N: 24, N1: 2.3, b: 1.5 }), c = conics(tel, 'rc'), H = 0.02 / ((THREF * 180) / Math.PI);
  const p = fieldPoly(seidelTwoMirror(tel, c.K1, c.K2), [H, 0]), z6 = ((p.M[0] - p.M[2]) / (2 * Math.sqrt(6))) * 1e9;
  const tr = wavefrontAt(prepare('hubble'), [0.02, 0], pupilFit(20)).z[5];
  assert.ok(Math.abs(tr / z6 - 1) < 0.02, `traced ${tr} nm, Seidel ${z6} nm`);
});

test("JWST's published prescription: the focal lengths it implies match the published ones", async () => {
  const { LENSES, paraxial } = await import('../js/lib/raytrace.js');
  // McElwain et al. (2023), Table 2: primary–secondary 59.4 m, telescope 131.4 m (f/20)
  const L = LENSES.jwst, two = paraxial({ ...L, surfaces: L.surfaces.slice(0, 2) }), all = paraxial(L);
  assert.ok(Math.abs(two.efl / 59400 - 1) < 0.004, `primary–secondary ${two.efl} mm`);
  assert.ok(Math.abs(-all.efl / 131400 - 1) < 0.012, `telescope ${all.efl} mm`);
});

test('starshade edge ripple: the exact edge integral equals first-order perturbation theory', async () => {
  const { petalOutline, petalField, rippleField } = await import('../js/lib/starshade.js');
  // δE = (i/λz)∮e^{iπs²/λz}δ ds for 0.1 µm RMS of ripple on all 32 edges, 1.9 m off the axis
  const o = { a: 12.5, b: 12.5, n: 6 }, z = 8e7, lam = 550e-9, e = { kind: 'random', d: 1e-7, seed: 3 }, px = [1.9], py = [0.2];
  const f0 = petalField(petalOutline(o, 16, null, { lam, z, rhoMax: 2 }), lam, z, px, py), f = petalField(petalOutline(o, 16, e, { lam, z, rhoMax: 2 }), lam, z, px, py), g = rippleField(o, 16, e, lam, z, px, py);
  assert.ok(Math.hypot(f[0] - f0[0] - g[0], f[1] - f0[1] - g[1]) < 2e-3 * Math.hypot(g[0], g[1]), `full ${f[0] - f0[0]}, ${f[1] - f0[1]}; first order ${g[0]}, ${g[1]}`);
});

test('an optimised starshade 20 % smaller keeps the leak below 10⁻¹⁰ over 400–1000 nm', async () => {
  const { OCCULTERS, shadowField, intensity, optimiseOcculter } = await import('../js/lib/starshade.js');
  // linear program in the spirit of Vanderbei, Cady & Kasdin (2007), checked with the radial integral
  const R = 0.8 * OCCULTERS.hyper.Rmax({ a: 12.5, b: 12.5, n: 6 }), z = 8e7;
  const o = optimiseOcculter({ R, r0: 0.2 * R, nr: 40, K: 0.059, z, lamMin: 400e-9, lamMax: 1000e-9, rhoMax: 2, rounds: 3 });
  let worst = 0;
  for (let i = 0; i <= 20; i++) worst = Math.max(worst, ...intensity(shadowField('table', o, 1 / (1 / 1000e-9 + ((1 / 400e-9 - 1 / 1000e-9) * i) / 20), z, [0, 1, 2], 12000)));
  assert.ok(worst < 1e-10, `worst leak ${worst}`);
});

test('starshade edge glint: a reflecting torus reflects S a R_c / 4cos(β/2) towards the telescope', () => {
  // patch-by-patch brute force at β = 60°, a = 0.01, R_c = 1, into a 2 mrad cone (J = S/4K, K = cos(β/2)/(a(R_c + a cos(β/2))))
  const a = 0.01, Rc = 1, g = 2e-3, b = Math.PI / 3, d = [-Math.sin(b), 0, -Math.cos(b)], nu = 1200, nv = 1200, du = 0.006, dv = 0.004;
  let P = 0;
  for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) {
    const u = -du + (2 * du * (i + 0.5)) / nu, v = -b / 2 - dv + (2 * dv * (j + 0.5)) / nv, n = [Math.cos(v) * Math.cos(u), Math.cos(v) * Math.sin(u), Math.sin(v)];
    const ci = -(n[0] * d[0] + n[1] * d[1] + n[2] * d[2]);
    if (ci > 0 && -(d[2] + 2 * ci * n[2]) >= Math.cos(g)) P += ci * (Rc + a * Math.cos(v)) * a * ((2 * du) / nu) * ((2 * dv) / nv);
  }
  const J = P / (2 * Math.PI * (1 - Math.cos(g))), want = (a * (Rc + a * Math.cos(b / 2))) / (4 * Math.cos(b / 2));
  assert.ok(Math.abs(J / want - 1) < 0.01, `${J} vs ${want}`);
});

test('rounded petal edge: λ/(4π² sin²β) as a knife edge, a sin(β/2)/2 as a mirror', async () => {
  const { sunEdge } = await import('../js/lib/roundedge.js');
  // |D|²k at β = 60°, λ = 500 nm: 1/(2π sin²β) = 0.2122 for both sides; k a sin(β/2)/2 at a = 20 µm
  const s = sunEdge(0, 500e-9, Math.PI / 3), m = sunEdge(20e-6, 500e-9, Math.PI / 3);
  assert.ok(Math.abs(s.facing - 0.212207) < 1e-6 && Math.abs(s.away - 0.212207) < 1e-6, `${s.facing}, ${s.away}`);
  assert.ok(Math.abs(m.facing / (((2 * Math.PI) / 500e-9) * 20e-6 * 0.25) - 1) < 1e-3, `${m.facing}`);
});

test('pinhole camera: the brightest centre per unit light is at N = 0.742 (tan x = 2x), d = 1.72 √(fλ)', async () => {
  const { sweep } = await import('../js/lib/pinhole.js');
  const s = sweep({ f: 0.1, u: Infinity, lam: 550e-9, dmin: 0.1e-3, dmax: 1e-3, n: 16 });
  // sin²x/x is largest where tan x = 2x: x = 1.16556, N = 2x/π
  assert.ok(Math.abs(s.best.conc.N - (2 * 1.16556) / Math.PI) < 0.004, `N = ${s.best.conc.N}`);
});

test("Gaussian beam: the waist after a lens from the q-parameter equals Self's formula, and lies beyond f", async () => {
  const { focus, selfImage, rayleigh } = await import('../js/lib/gaussbeam.js');
  // 633 nm, w₀ = 0.5 mm (z_R = 1.241 m), lens 1 m away, f = 100 mm: waist 103.83 mm behind it, 32.6 µm radius
  const F = focus(0.5e-3, 633e-9, 1, 1, 0.1);
  assert.ok(Math.abs(F.sp - selfImage(1, 0.1, rayleigh(0.5e-3, 633e-9))) < 1e-12 && Math.abs(F.sp - 0.10383) < 1e-5 && Math.abs(F.w0p - 32.62e-6) < 0.01e-6, `${F.sp}, ${F.w0p}`);
});

test("laser guide star at the layer's own height: the cone-effect integral gives Noll's tilt-removed residual 0.134 (D/r₀)^{5/3}", async () => {
  const { coneF } = await import('../js/lib/lgs.js');
  const v = 6.88 * coneF(0, { tilt: true, n: 300000 });
  assert.ok(Math.abs(v - 0.134) < 0.003, `${v}`);
});

test('Fresnel zone plate: N² at the focus, 1/π² of a perfect lens of the same aperture', async () => {
  const { axialI, lensPeak } = await import('../js/lib/zoneplate.js');
  const zp = { f: 0.1, lam0: 550e-9, N: 40, kind: 'amplitude' };
  assert.ok(Math.abs(axialI(zp, 550e-9, 0.1) - 1600) < 1e-6 && Math.abs(axialI(zp, 550e-9, 0.1) / lensPeak(zp, 550e-9) - 1 / Math.PI ** 2) < 1e-12);
});

test('binary phase grating of a reflecting sensor cell: η₀ = cos²(φ/2), η±1 = (2/π)² sin²(φ/2)', async () => {
  const { cellOrders } = await import('../js/lib/sensorflare.js');
  const e = cellOrders((u) => (u < 0.5 ? Math.PI / 2 : 0), 128).eta;
  assert.ok(Math.abs(e(0, 0) - 0.5) < 1e-12 && Math.abs(e(1, 0) - 2 / Math.PI ** 2) < 1e-4);
});

test('Bracewell nuller: a uniform stellar disc leaks ½(1 − 2J₁(k)/k) ≈ (πBθ*/λ)²/4', async () => {
  const { leakage, array, bracewellLeak } = await import('../js/lib/nulling.js');
  const th = 6.957e8 / (10 * 3.0856775814913673e16), v = leakage(array('bracewell', 10), 10e-6, th);
  assert.ok(Math.abs(v / bracewellLeak(10, 10e-6, th) - 1) < 1e-9 && Math.abs(v / 1.2526e-5 - 1) < 2e-3, `${v}`);
});

test('astronomical refraction at the horizon (ray traced, 10 °C, 1010 hPa) agrees with Bennett (1982) to 3 %', async () => {
  const { air, trace, bennett, DEG, ARCMIN } = await import('../js/lib/greenflash.js');
  const R = (0 - trace(air({ Ta: 10, P0: 1010 }), 1, 0).t) / ARCMIN;
  assert.ok(Math.abs(R / bennett(0) - 1) < 0.03 && DEG > 0, `${R}′`);
});

test('S/P ratios from spectra: D65 2.47, illuminant A 1.41 (CIE 1951 V′, 1699 lm/W)', async () => {
  const { spRatio, SOURCES } = await import('../js/lib/purkinje.js');
  assert.ok(Math.abs(spRatio(SOURCES.day.spd) - 2.47) < 0.03 && Math.abs(spRatio(SOURCES.lamp.spd) - 1.41) < 0.02);
});

test('Barten contrast sensitivity at 4 c/deg (σ 0.01°, 65 td, 60° field): 352.76, as colour-science', async () => {
  const { barten } = await import('../js/lib/csf.js');
  assert.ok(Math.abs(barten(4, { sigma: 0.01, E: 65, X0: 60, Xmax: 12, p: 1.2e6 }) / 352.76134212672702 - 1) < 1e-12);
});

test('quartz birefringence 0.0091 at 589 nm (Ghosh 1999): a zero-order quarter-wave plate for 550 nm is 15 µm thick', async () => {
  const { dn, singlePlate } = await import('../js/lib/waveplate.js');
  assert.ok(Math.abs(dn('quartz', 589.3) - 0.0091) < 2e-4 && Math.abs(singlePlate('quartz', 550, 0)[0].d - 15.0) < 0.1);
});

test('aplanatic points of a sphere (n = 1.5, R = 10): every ray appears to come from −nR = −15, n sin u / sin u′ = n²', async () => {
  const { aplanaticSphere } = await import('../js/lib/aplanat.js');
  for (const q of aplanaticSphere(10, 1.5, [0.1, 0.4, 0.7])) assert.ok(Math.abs(q.z + 15) < 1e-9 && Math.abs((1.5 * Math.sin(q.u)) / Math.sin(q.up) - 2.25) < 1e-9);
});

test('lens hood: a cylinder of length 30 and radius 23 over a 20 mm front glass leaves the circle-overlap share lit at 25°', async () => {
  const { litShare, cylinderLit, discPoints } = await import('../js/lib/hood.js');
  const v = litShare({ a: 20 }, { R0: 23, tb: 0, L: () => 30 }, (25 * Math.PI) / 180, 0, discPoints(20, 40000));
  assert.ok(Math.abs(v - cylinderLit(20, 23, 30, (25 * Math.PI) / 180)) < 4e-3, `${v}`);
});

test('Poisson–Arago spot behind an opaque 30 µm disc at 1 mm (Fresnel, Babinet): the unobstructed intensity on the axis', async () => {
  const { fresnelShadow } = await import('../js/lib/dust.js');
  assert.ok(Math.abs(fresnelShadow(30e-6, 1e-3, 550e-9, [0], 2000)[0] - 1) < 2e-3);
});

test('surface scatter: a mirror with σ = 1 nm scatters (4π/633)² = 0.039 % at 633 nm, and a random 2 nm surface simulated by FFT agrees', async () => {
  const { tisSimple, phaseFactor, scatterLab } = await import('../js/lib/scatter.js');
  assert.ok(Math.abs(tisSimple(phaseFactor('mirror', 0.633, 0), 0.001) - 3.94e-4) < 1e-6);
  const r = scatterLab({ sigma: 0.002, ell: 3, lam: 0.633, maps: false, N: 256 });
  assert.ok(Math.abs(r.tis / tisSimple(r.g, r.sigmaRel) - 1) < 0.01, `${r.tis}`);
});

test('Fresnel rhomb: total internal reflection at 54.6° in glass of n = 1.51 shifts the phase of p against s by 45° (Born & Wolf §1.5.4)', async () => {
  const { retardance } = await import('../js/lib/tir.js');
  assert.ok(Math.abs(retardance(1.51, (54.6 * Math.PI) / 180) * (180 / Math.PI) - 45) < 0.05);
});

test('field flattener: on the Hubble layout the traced Petzval surface sags h²P/2, and a lens of φ/n = −P near the image removes it', async () => {
  const { BASE, LAM, withFlattener, analyse } = await import('../js/lib/flattener.js');
  const { paraxial } = await import('../js/lib/raytrace.js');
  const P = paraxial(BASE, LAM).petzval, e = analyse(BASE).curves.at(-1);
  assert.ok(Math.abs(e.zp + (e.h * e.h * P) / 2) < 0.01 * Math.abs((e.h * e.h * P) / 2));
  assert.ok(Math.abs(paraxial(withFlattener(BASE, { k: 1, d: 5, tc: 6 }), LAM).petzval) < 1e-12);
});

test('EMCCD: the excess-noise factor of Robbins & Hadwen equals the exact Bernoulli-cascade moments (G = 300, N = 512: F² = 1.975)', async () => {
  const { excess2, probFor } = await import('../js/lib/emccd.js');
  const G = 300, N = 512, p = probFor(G, N); let m = 1, v = 0;
  for (let s = 0; s < N; s++) { v = v * (1 + p) ** 2 + m * p * (1 - p); m *= 1 + p; }
  assert.ok(Math.abs(1 + v / (G * G) - excess2(G, N)) < 1e-12 && Math.abs(excess2(G, N) - 1.975) < 1e-3);
});

test('exposure metering: reflected (K = 12.5) and incident (C = 250) meters agree on a 15.7 % matte grey; sunny 16 is the incident reading under 64,000 lx', async () => {
  const { meterGrey, evFromE, ev100 } = await import('../js/lib/metering.js');
  assert.ok(Math.abs(meterGrey() - 0.15708) < 1e-5 && Math.abs(evFromE(64000, 100) - ev100(16, 1 / 100)) < 1e-12);
});

test('3:2 pulldown: 24 frames on 60 Hz alternate 3 and 2 refreshes; PAL 2:2 speeds film by 25/24 (+0.71 semitone)', async () => {
  const { MODES, cadence, palPitch } = await import('../js/lib/pulldown.js');
  assert.deepEqual(cadence(MODES.p32, 5), [0, 0, 0, 1, 1]);
  assert.ok(Math.abs(palPitch - 12 * Math.log2(25 / 24)) < 1e-12 && Math.abs(palPitch - 0.7067) < 1e-4);
});

test('pointing jitter: σ = 0.17 λ/D (unobstructed mirror) leaves a Strehl ratio of 0.873; FFT image and radial integral agree', async () => {
  const { strehlGauss, jitterLab } = await import('../js/lib/jitter.js');
  assert.ok(Math.abs(strehlGauss(0.17) - 0.8728) < 1e-3 && Math.abs(jitterLab({ sigma: 0.17 }).strehl - strehlGauss(0.17)) < 1e-3);
});

test('CCD blooming: 37,400 e⁻ in one pixel with a 1,000 e⁻ full well fill 37 pixels of the column, charge conserved', async () => {
  const { bloom } = await import('../js/lib/bloom.js');
  const img = new Float64Array(101); img[50] = 37400; bloom(img, 1, 101, 1000);
  assert.ok(img.filter((v) => v >= 1000 - 1e-9).length === 37 && Math.abs(img.reduce((a, b) => a + b, 0) - 37400) < 1e-9);
});

test('Back-side illumination: silicon absorbs 550 nm within 1.56 µm (Green 2008), and 200 µm of it fringes every 0.70 nm at 1000 nm', async () => {
  const { alphaSi, fringeSpacing } = await import('../js/lib/bsi.js');
  near(1e4 / alphaSi(550), 1.565, 0.005, 'absorption length at 550 nm (µm)');
  near(fringeSpacing(1000, 200000), 0.70, 0.01, 'fringe spacing (nm)');
});

test('Polarisation aberrations: a 45° aluminium fold in an f/8 beam separates the x and y images by 0.625 mas (Breckinridge et al. 2015)', async () => {
  const { polabPSF } = await import('../js/lib/polab.js');
  const R = polabPSF('fold', { N: 8, metal: [2.80, 8.45], lam: 800 }, { m: 96, n: 512 });
  near((R.cenY[1] - R.cenX[1]) * (0.8e-6 / 2.4) * 206264.8e3, 0.625, 0.03, 'shear (mas)');
});

test('Floating elements: the Double-Gauss at 1:5 blurs 45 µm rms when moved as a whole, 10 µm with its floating doublet (7 µm at infinity)', async () => {
  const { focusState } = await import('../js/lib/floating.js');
  near(focusState('unit', 0.2).rmsTot * 1000, 44.6, 1.5, 'unit focusing');
  near(focusState('float', 0.2).rmsTot * 1000, 10.3, 0.5, 'floating');
});

test('Mie rainbows: the brightest part of the bow approaches the geometric angle as a^(-2/3) (Airy), 100 µm to 1 mm', async () => {
  const { radiusNodes, dropRadius, antiAngles, sunSmear, ANTI_STEP, rainbowAngle, nWater } = await import('../js/lib/atmo.js');
  const th = antiAngles(), geom = rainbowAngle(nWater(550));
  const peak = (a) => {
    const nr = radiusNodes(a, 0.05, 9).length, A = new Float64Array(th.length);
    for (let j = 0; j < nr; j++) dropRadius(550, a, 0.05, j, 9, 2).anti.forEach((v, i) => (A[i] += v));
    const s = sunSmear(A, ANTI_STEP);
    let k = 0;
    for (let i = 0; i < th.length; i++) if (th[i] > 30 && th[i] < 47 && s[i] > s[k]) k = i;
    return th[k];
  };
  const d100 = geom - peak(100), d1000 = geom - peak(1000);
  assert.ok(d100 > 0.6 && d100 < 1.1, `100 µm: ${d100}° inside`);
  assert.ok(d1000 > 0 && d1000 < 0.3, `1 mm: ${d1000}° inside`);
  const ratio = d100 / d1000;
  assert.ok(ratio > 3.5 && ratio < 6.5, `ratio ${ratio}, Airy 10^(2/3) = 4.64`);
});

test('traced lens PSF: 512² with 81 × 81 rays agrees with 256² and 41 × 41, and halves the wavefront step per pupil pixel', async () => {
  const { TASKS } = await import('../js/lib/tasks.js');
  const { autoSemiDiameters } = await import('../js/lib/raytrace.js');
  const L = LENSES.cooke, p = paraxial(L), sd = autoSemiDiameters(L);
  const at = (n) => TASKS.lensPSF({ lens: L, sd, theta: 14, zImg: p.zImage, N: p.efl / L.epd, n }).result;
  const a = at(256), b = at(512);
  assert.equal(a.n, 256); assert.equal(b.n, 512);
  near(b.strehl / a.strehl, 1, 0.02, 'Strehl, 512² against 256²');
  near(b.rmsW / a.rmsW, 1, 0.01, 'RMS wavefront, 512² against 256²');
  assert.ok(b.maxStep < 0.6 * a.maxStep, `largest OPD step per pupil pixel ${b.maxStep} vs ${a.maxStep}`);
});

test('starshade edge segments: the exact edge integral of one draw equals first-order theory, and the draws average to the expected leak', async () => {
  const { OCCULTERS, SEGMENTS, segmentsOf, segmentSigmas, segmentError, segmentSensitivity, rippleWeight, petalOutline, petalField } = await import('../js/lib/starshade.js');
  // Kasdin et al. 2012 (JPL D-74384): allocations of Table 2 and the built segments of Table 5
  assert.deepEqual(SEGMENTS.alloc, { dy: 20e-6, tilt: 20e-6, sin: [15e-6, 15e-6, 10e-6, 10e-6, 10e-6, 10e-6] });
  assert.deepEqual(SEGMENTS.built, { dy: 15.2e-6, tilt: 25.3e-6, sin: [11e-6, 14e-6, 5e-6, 5e-6, 3e-6, 3e-6] });
  const o = { a: 12.5, b: 12.5, n: 6 }, N = 16, z = 8e7, lam = 550e-9, px = [0.3, 1.9], py = [0.1, 0.2], k = Math.PI / (lam * z), S = segmentsOf(o), opts = { lam, z, rhoMax: 2 };
  const f0 = petalField(petalOutline(o, N, null, opts), lam, z, px, py), change = (e) => petalField(petalOutline(o, N, e, opts), lam, z, px, py).map((v, i) => v - f0[i]);
  // δE = (i/λz) ∫ e^{iks²} δ w √(1 + g²) dr over every edge, by the midpoint rule
  const err = { kind: 'segments', spec: 'built', scale: 0.01, seed: 3 }, f = change(err), g = [0, 0, 0, 0], A = (r) => OCCULTERS.hyper.A(r, o), M = 400, dr = S.L / M;
  for (let i = 0; i < S.n * M; i++) {
    const r = S.r0 + (i + 0.5) * dr, psi = (Math.PI * A(r)) / N, sl = (r * Math.PI * (A(r + 1e-5) - A(r - 1e-5))) / 2e-5 / N, w = (rippleWeight(r, o, N)[0] * Math.sqrt(1 + sl * sl) * dr) / (lam * z);
    for (let e = 0; e < 2 * N; e++) {
      const th = (2 * Math.PI * (e >> 1)) / N + (e & 1 ? psi : -psi), d = segmentError(err, o, N, e >> 1, e & 1, r)[0] * w;
      for (let p = 0; p < 2; p++) { const ph = k * ((px[p] - r * Math.cos(th)) ** 2 + (py[p] - r * Math.sin(th)) ** 2); g[2 * p] -= d * Math.sin(ph); g[2 * p + 1] += d * Math.cos(ph); }
    }
  }
  for (let p = 0; p < 2; p++) assert.ok(Math.hypot(f[2 * p] - g[2 * p], f[2 * p + 1] - g[2 * p + 1]) < 2e-3 * Math.hypot(g[2 * p], g[2 * p + 1]), `point ${p}: ${f} vs ${g}`);
  // 24 draws against Σ σ_t² S_t (each draw is a sum of ~100 effective terms: ± 10 %, 3 σ allowed)
  const T = segmentSensitivity(o, N, lam, z, px, py), want = segmentSigmas('built').reduce((a, s, i) => a + s * s * T[i], 0);
  let got = 0;
  for (let s = 1; s <= 24; s++) got += change({ kind: 'segments', spec: 'built', seed: s }).reduce((a, v) => a + (v * v) / 2, 0) / 24;
  assert.ok(Math.abs(got / want - 1) < 0.4, `${got} vs ${want}`);
  // the terms rank as in the report's Table 1 (100 µm of each): 1 cycle first, falling to 3 cycles
  assert.ok(T[2] > 5 * T[3] && T[3] > T[4], T.join());
});
