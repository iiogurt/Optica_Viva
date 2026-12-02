// Polarisation aberrations: the oblique complex Fresnel routine against the other Fresnel codes, the
// Jones pupil of a lens on axis (Maltese cross, real coefficients) and of a fold mirror (perfect
// conductor = identity, the rule of thumb), Parseval for the ghost, and Breckinridge et al. (2015).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { interfaceCoeffs, jonesProps, singletRay, singletAngles, foldRay, focusing, polabPSF, leakShare, METALS, SINGLET, C } from '../js/lib/polab.js';
import { fresnel, stackReflectance } from '../js/lib/thinfilm.js';
import { stack } from '../js/lib/bsi.js';
import { trace } from '../js/lib/raytrace.js';

const near = (a, b, tol, msg) => assert.ok(Math.abs(a - b) <= tol, `${msg}: got ${a}, expected ${b} ± ${tol}`);

test('oblique Fresnel coefficients agree with the other codes and conserve energy', () => {
  for (const th of [0, 0.3, 0.8, 1.2]) {
    const r = interfaceCoeffs(1, [], 1.5, th, 550), f = fresnel(1, 1.5, th);
    near(C.abs2(r.rs), f.Rs, 1e-12, `Rs ${th}`); near(C.abs2(r.rp), f.Rp, 1e-12, `Rp ${th}`);
    near(C.abs2(r.rs) + C.abs2(r.ts), 1, 1e-12, 's energy'); near(C.abs2(r.rp) + C.abs2(r.tp), 1, 1e-12, 'p energy');
    assert.ok(Math.abs(r.ts[1]) < 1e-12 && Math.abs(r.tp[1]) < 1e-12, 'uncoated glass: real transmission');
  }
  near(C.abs2(interfaceCoeffs(1, [], 1.5, Math.atan(1.5), 550).rp), 0, 1e-20, "Brewster's angle");
  const L = [{ n: 1.38, d: 100 }];
  for (const th of [0, 0.5, 1]) { const r = interfaceCoeffs(1, L, 1.52, th, 600), f = stackReflectance(L, 1, 1.52, 600, th); near(C.abs2(r.rs), f.Rs, 1e-12, 'coated Rs'); near(C.abs2(r.rp), f.Rp, 1e-12, 'coated Rp'); }
  const m = METALS.al.n; near(C.abs2(interfaceCoeffs(1, [], m, 0, 550).rs), stack([], 1, [m[0], -m[1]], 550).R, 1e-12, 'metal at normal incidence');
  const pc = interfaceCoeffs(1, [], [0, 1e9], 0.7, 550); near(pc.rs[0], -1, 1e-6, 'perfect conductor r_s'); near(pc.rp[0], -1, 1e-6, 'perfect conductor r_p');
});

test('the singlet: angles match the 3-D trace, J is a turned diag(τp, τs), leak ∝ sin² 2φ', () => {
  const h = 20, A = singletAngles(h), lens = { epd: 50, surfaces: [{ R: SINGLET.R1, t: SINGLET.t, glass: SINGLET.glass, stop: true }, { R: Infinity, t: 100, glass: 'air' }] };
  const r = trace(lens, 550, [0, h, -10], [0, 0, 1], { path: true });
  const p1 = r.path[1], nrm = [p1[0] / SINGLET.R1, p1[1] / SINGLET.R1, (p1[2] - SINGLET.R1) / SINGLET.R1];
  near(Math.acos(-nrm[2]), A.i[0], 1e-9, 'first surface');
  const d = [r.path[2][0] - p1[0], r.path[2][1] - p1[1], r.path[2][2] - p1[2]], L = Math.hypot(...d);
  near(Math.acos(d[2] / L), A.i[1], 1e-9, 'second surface');
  near(Math.asin(Math.hypot(r.d[0], r.d[1])), A.out, 1e-9, 'exit angle');
  const c = singletRay(0, 0, { N: 2 }).J; near(c[0][0][0], 1, 1e-12, 'centre: identity'); near(C.abs2(c[1][0]), 0, 1e-24, 'centre: no leak');
  const ax = singletRay(0.9, 0, { N: 2 }).J, ay = singletRay(0, 0.9, { N: 2 }).J, dg = singletRay(0.9 / Math.SQRT2, 0.9 / Math.SQRT2, { N: 2 }).J;
  near(C.abs2(ax[1][0]) + C.abs2(ay[1][0]), 0, 1e-28, 'no leak along the axes');
  near(Math.sqrt(C.abs2(dg[1][0])), Math.abs(ax[0][0][0] - ax[1][1][0]) / 2, 1e-12, '½(τp − τs) at 45°');
  assert.equal(jonesProps(dg).ret, 0, 'uncoated: no retardance');
  assert.ok(jonesProps(singletRay(0.7, 0.7, { N: 2, coat: 'mgf2' }).J).ret > 0, 'coated: retardance');
  // leak ∝ 1/N⁴ (higher orders add a little at f/2)
  near(Math.log(leakShare('lens', { N: 4 }, false, 64) / leakShare('lens', { N: 8 }, false, 64)) / Math.log(2), 4, 0.15, 'fourth power');
});

test('the fold mirror: perfect conductor gives the identity; the rule of thumb', () => {
  for (const [x, y] of [[0.5, 0.3], [-0.8, 0.4], [0, -1]]) {
    const J = foldRay(x, y, { N: 4, metal: [0, 1e9] }).J;
    near(J[0][0][0], 1, 1e-6, 'xx'); near(J[1][1][0], 1, 1e-6, 'yy'); near(Math.hypot(...J[0][1]), 0, 1e-6, 'xy');
  }
  const r = interfaceCoeffs(1, [], METALS.al.n, Math.PI / 4, 550), q = C.div(r.rp, r.rs);
  for (const N of [8, 16]) near(leakShare('fold', { N, beta: Math.PI / 4 }, false, 64) / (C.abs2(C.sub([1, 0], q)) / (16 * N * N)), 1, 0.03, `F_yx at f/${N}`);
  const b = Math.PI / 6, r30 = interfaceCoeffs(1, [], METALS.al.n, b, 550), q30 = C.div(r30.rp, r30.rs);
  near(leakShare('fold', { N: 12, beta: b }, false, 64) / (C.abs2(C.sub([1, 0], q30)) / (16 * 144 * Math.tan(b) ** 2)), 1, 0.05, 'F_yx at 30°');
});

test('focusing alone: cross term ½(cos θ − 1) sin 2φ', () => {
  const V = focusing(0.6, 0.6, 2), rho = Math.hypot(0.6, 0.6), ct = Math.sqrt(1 - (rho / 4) ** 2);
  near(V[1][0][0], 0.5 * (ct - 1), 1e-12, 'cross term at 45°');
});

test('ghost energy = pupil mean of |J_yx|² (Parseval)', () => {
  const R = polabPSF('lens', { N: 2 }, { m: 64, n: 256 }), tot = R.psfX.reduce((a, b) => a + b, 0), g = R.ghostX.reduce((a, b) => a + b, 0);
  near(g / tot, R.leakFrac, 1e-9 * Math.max(1, R.leakFrac), 'Parseval');
  assert.ok(R.peakX > 0.95 && R.peakGhost / R.peakX < 1e-4, 'ghost faint');
});

test('Breckinridge, Lam & Chipman (2015): f/8 beam, 45° aluminium fold at 800 nm (ñ = 2.80 + 8.45i)', () => {
  const o = { N: 8, metal: [2.80, 8.45], lam: 800 }, c = jonesProps(foldRay(0, 0, o).J);
  near(c.ret, 0.151, 0.003, 'retardance Δ0 (rad)'); near(c.D, 0.050, 0.002, 'diattenuation d0');
  const R = polabPSF('fold', o, { m: 96, n: 512 }), mas = 0.8e-6 / 2.4 * 206264.8e3;
  near((R.cenY[1] - R.cenX[1]) * mas, 0.625, 0.03, 'image shear (mas)');
  const g = R.peakGhost / R.peakX; assert.ok(g > 5e-6 && g < 2e-5, `ghost peak about 1e-5 of the image (got ${g})`);
  near(R.psfX.reduce((a, b) => a + b, 0) / R.psfY.reduce((a, b) => a + b, 0), 1.09, 0.02, 'x image brighter');
});
