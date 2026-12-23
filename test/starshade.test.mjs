// Starshades: exact Fresnel results for round screens and the deep shadow of a hypergaussian.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { besselJ0, besselJn, shadowField, intensity, fresnelNumber, holeAxial, petalOutline, petalField, petalFieldGrid, petalSeriesField, apertureGrid, petalImage, petalEdges, petalMinLam, petalNodes } from '../js/lib/starshade.js';

const near = (actual, expected, tol, msg) =>
  assert.ok(Math.abs(actual - expected) <= tol, `${msg}: got ${actual}, expected ${expected} ± ${tol}`);

test('Bessel J₀ matches tabulated values to 10⁻¹²', () => {
  near(besselJ0(0), 1, 1e-15, 'J₀(0)');
  near(besselJ0(1), 0.765197686557966551, 1e-14, 'J₀(1)');
  near(besselJ0(10), -0.245935764451348335, 1e-13, 'J₀(10)');
  near(besselJ0(12.5), 0.146884054700421, 1e-12, 'J₀(12.5), just past the switch to the asymptotic series');
  near(besselJ0(100), 0.019985850304223122, 1e-14, 'J₀(100)');
  near(besselJ0(2.404825557695773), 0, 1e-15, 'first zero');
  // against Miller's recurrence over the whole range the shadow uses
  for (let x = 0; x <= 60; x += 0.37) near(besselJ0(x), besselJn(0, x), 2e-12, `J₀(${x.toFixed(2)})`);
});

test('Bessel J_n by backward recurrence matches tabulated values', () => {
  near(besselJn(1, 1), 0.440050585744933516, 1e-14, 'J₁(1)');
  near(besselJn(5, 10), -0.234061528186793736, 1e-14, 'J₅(10)');
  near(besselJn(16, 10), 0.00156675619170018, 1e-15, 'J₁₆(10)');
  // far below its order, against the defining power series Σ (−1)^m (x/2)^{2m+n} / (m! (m+n)!)
  const series = (n, x) => { let t = (x / 2) ** n, s = 0; for (let k = 1; k <= n; k++) t /= k; for (let m = 0; m < 40; m++) { s += t; t *= -((x / 2) ** 2) / ((m + 1) * (m + 1 + n)); } return s; };
  for (const [n, x] of [[32, 5], [16, 3], [24, 10]]) near(besselJn(n, x), series(n, x), 1e-12 * Math.abs(series(n, x)), `J_${n}(${x})`);
});

test('the Poisson–Arago spot: the axial intensity behind an opaque disk is exactly 1', () => {
  for (const z of [10, 300, 5000]) near(intensity(shadowField('disk', { R: 1 }, 550e-9, z, [0]))[0], 1, 1e-8, `z = ${z} m`);
});

test("the spot has the J₀² profile of Lommel's solution", () => {
  const lam = 550e-9, z = 1000;
  for (const rho of [1e-4, 2e-4, 4e-4]) near(intensity(shadowField('disk', { R: 1 }, lam, z, [rho], 8000))[0], besselJ0((2 * Math.PI * rho) / (lam * z)) ** 2, 2e-3, `ρ = ${rho} m`);
});

test("Babinet: a circular hole's axis follows 4 sin²(πF/2)", () => {
  const lam = 550e-9;
  for (const z of [400, 500, 650]) {
    const [[re, im]] = shadowField('disk', { R: 1 }, lam, z, [0]);
    near((1 - re) ** 2 + im ** 2, holeAxial(fresnelNumber(1, lam, z)), 1e-6, `z = ${z} m`);
  }
});

test('a hypergaussian starshade suppresses visible starlight to about 10⁻¹⁰', () => {
  const o = { a: 12.5, b: 12.5, n: 6 }, z = 8e7;
  for (const lam of [400e-9, 550e-9, 700e-9]) {
    const I = intensity(shadowField('hyper', o, lam, z, [0, 1, 2]));
    assert.ok(Math.max(...I) < 1e-9, `λ = ${lam * 1e9} nm: ${I.map((v) => v.toExponential(1))}`);
  }
  // fewer Fresnel zones in the near-infrared: the shadow fills in
  assert.ok(intensity(shadowField('hyper', o, 1000e-9, z, [0]))[0] > 1e-8);
});

test('the shadow integral has converged', () => {
  const o = { a: 12.5, b: 12.5, n: 6 }, f = (s) => intensity(shadowField('hyper', o, 550e-9, 4e7, [1, 2], s));
  const [a, b] = [f(2000), f(8000)];
  a.forEach((v, i) => near(v, b[i], 1e-15, `ρ = ${i + 1} m`));
});

// ── Real petals: the exact two-dimensional field behind the binary outline ──────────────────
const SH = { a: 12.5, b: 12.5, n: 6 }, Z = 8e7, L550 = 550e-9;
const I2 = (f, m = 0) => f[2 * m] ** 2 + f[2 * m + 1] ** 2;

test('edge integral: an opaque disk gives e^{iπF} on the axis and the radial integral off it', () => {
  const R = 10, L = petalOutline({ a: R, b: 1, n: 6 }, 0, null, { hub: 2048 }), F = fresnelNumber(R, L550, Z);
  const f = petalField(L, L550, Z, [0, 0.5, 2, 9], [0, 0, 0, 0]);
  near(f[0], Math.cos(Math.PI * F), 1e-13, 'Re E(0)'); near(f[1], Math.sin(Math.PI * F), 1e-13, 'Im E(0)');
  const r = shadowField('disk', { R }, L550, Z, [0.5, 2, 9], 8000);
  r.forEach(([re, im], i) => { near(f[2 * i + 2], re, 1e-12, `Re E, ρ = ${[0.5, 2, 9][i]} m`); near(f[2 * i + 3], im, 1e-12, `Im E, ρ = ${[0.5, 2, 9][i]} m`); });
});

test('real petals: on the axis the field equals the azimuthally averaged one for any number of petals', () => {
  const r = shadowField('hyper', SH, L550, Z, [0])[0];
  for (const N of [8, 16, 24]) {
    const f = petalField(petalOutline(SH, N, null, { lam: L550, z: Z, rhoMax: 1 }), L550, Z, [0], [0]);
    near(f[0], r[0], 1e-12, `Re, N = ${N}`); near(f[1], r[1], 1e-12, `Im, N = ${N}`);
  }
});

test('real petals: the edge integral agrees with the Bessel series of the petal terms (J_N, J_2N, …)', () => {
  const N = 8, L = petalOutline(SH, N, null, { lam: L550, z: Z, rhoMax: 6 });
  for (const [rho, phi] of [[2, 0], [2, 0.2], [4, Math.PI / 8], [6, 0.1]]) {
    const f = petalField(L, L550, Z, [rho * Math.cos(phi)], [rho * Math.sin(phi)]), g = petalSeriesField(SH, N, L550, Z, rho, phi, 6);
    near(f[0], g[0], 1e-12, `Re E(${rho} m, ${phi.toFixed(2)})`); near(f[1], g[1], 1e-12, `Im E(${rho} m, ${phi.toFixed(2)})`);
  }
  // with 8 petals the petal terms matter: off the axis the shadow is not the azimuthal average
  const avg = intensity(shadowField('hyper', SH, L550, Z, [2]))[0], at = I2(petalField(L, L550, Z, [2], [0]));
  assert.ok(Math.abs(at / avg - 1) > 0.5, `8 petals at 2 m: ${at.toExponential(2)} vs average ${avg.toExponential(2)}`);
});

test('real petals: N-fold and mirror symmetry, and the azimuthal mean is the radial model', () => {
  const N = 16, L = petalOutline(SH, N, null, { lam: L550, z: Z, rhoMax: 4 }), rho = 3.5, na = 64;
  const ph = Array.from({ length: na }, (_, i) => (2 * Math.PI * i) / na);
  const f = petalField(L, L550, Z, ph.map((p) => rho * Math.cos(p)), ph.map((p) => rho * Math.sin(p)));
  // 64 directions are 4 per petal period: compare every point with its turned and mirrored copies
  for (let i = 0; i < na; i++) {
    const j = (i + 4) % na, m = (na - i) % na;
    near(f[2 * i], f[2 * j], 1e-12, 'turned by 2π/N'); near(f[2 * i + 1], f[2 * m + 1], 1e-12, 'mirrored');
  }
  let re = 0, im = 0;
  for (let i = 0; i < na; i++) { re += f[2 * i] / na; im += f[2 * i + 1] / na; }
  const [r] = shadowField('hyper', SH, L550, Z, [rho], 32000);
  near(re, r[0], 1e-12, 'mean Re'); near(im, r[1], 1e-12, 'mean Im');
});

test('real petals: the grid evaluator equals the direct one', () => {
  const L = petalOutline(SH, 16, { kind: 'clock', d: 1e-3 }, { lam: L550, z: Z, rhoMax: 3 }), g = apertureGrid(4, 12);
  const grid = petalFieldGrid(L, L550, Z, g.x0, g.dx, 12, g.ys), px = [], py = [];
  for (const y of g.ys) for (let i = 0; i < 12; i++) { px.push(g.x0 + i * g.dx); py.push(y); }
  const f = petalField(L, L550, Z, px, py);
  for (let i = 0; i < f.length; i++) near(grid[i], f[i], 1e-13, `component ${i}`);
});

// mean intensity over a 4 m aperture on a 12 × 12 grid
function apMean(err, N = 16, opts = {}) {
  const g = apertureGrid(4, 12), L = petalOutline(SH, N, err, { lam: L550, z: Z, rhoMax: 3, ...opts });
  const f = petalFieldGrid(L, L550, Z, g.x0, g.dx, 12, g.ys);
  return { mean: g.idx.reduce((s, q) => s + I2(f, q) / g.idx.length, 0), f, g };
}

test('petal errors: converged, vanishing with the error, symmetric as the shape, linear in a slide', () => {
  const ideal = apMean(null);
  for (const kind of ['clock', 'width', 'shift']) near(apMean({ kind, d: 0 }).mean, ideal.mean, 1e-20, `${kind}, d = 0`);
  // a turn is not linear in its size: the petal pushes into its neighbour along the valley, over a
  // length that grows with the turn. Turning the other way mirrors the shadow about the petal's axis.
  const p = apMean({ kind: 'clock', d: 3e-4 }), m = apMean({ kind: 'clock', d: -3e-4 }), G = 12;
  for (let i = 0; i < G; i++) for (let j = 0; j < G; j++) {
    const a = 2 * (i * G + j), b = 2 * ((G - 1 - i) * G + j);
    near(p.f[a], m.f[b], 1e-13, 'Re, mirrored'); near(p.f[a + 1], m.f[b + 1], 1e-13, 'Im, mirrored');
  }
  // wider petals keep the N-fold symmetry
  const Lw = petalOutline(SH, 16, { kind: 'width', d: 2e-4 }, { lam: L550, z: Z, rhoMax: 3 }), ph = Array.from({ length: 32 }, (_, i) => (2 * Math.PI * i) / 32);
  const fw = petalField(Lw, L550, Z, ph.map((q) => 2.5 * Math.cos(q)), ph.map((q) => 2.5 * Math.sin(q)));
  for (let i = 0; i < 32; i++) { near(fw[2 * i], fw[2 * ((i + 2) % 32)], 1e-13, 'width: Re turned by 2π/N'); near(fw[2 * i + 1], fw[2 * ((i + 2) % 32) + 1], 1e-13, 'width: Im turned by 2π/N'); }
  // sliding one petal along its axis moves its smooth edges without touching a neighbour: linear
  const a = apMean({ kind: 'shift', d: 5e-4 }).f, b = apMean({ kind: 'shift', d: 1e-3 }).f;
  let num = 0, den = 0;
  for (let i = 0; i < a.length; i++) { const da = a[i] - ideal.f[i], db = b[i] - ideal.f[i]; num += (db - 2 * da) ** 2; den += db ** 2; }
  assert.ok(den > 0 && Math.sqrt(num / den) < 0.02, `shift: field change not linear (${Math.sqrt(num / den)})`);
  for (const kind of ['clock', 'width']) {
    const c = apMean({ kind, d: 1e-3 }).mean, f = apMean({ kind, d: 1e-3 }, 16, { panels: 64, order: 16, hub: 2048 }).mean;
    near(c, f, 1e-6 * f, `${kind}: doubling the edge points`);
  }
});

test('petal errors: the slide is a rigid translation of the petal, to first order', () => {
  // translate points of petal 0's upper edge by d along its axis and compare their angle with the
  // modelled edge at their new radius; the difference must be of second order (d²/r)
  const N = 16, miss = (d, r) => {
    const psi = petalEdges(0, r, SH, N)[1], x = r * Math.cos(psi) + d, y = r * Math.sin(psi);
    return petalEdges(0, Math.hypot(x, y), SH, N, { kind: 'shift', d, petal: 0 })[1] - Math.atan2(y, x);
  };
  for (const r of [16, 20, 25, 30]) {
    const m1 = miss(1e-3, r), m2 = miss(2e-3, r);
    // under 0.1 µm at the edge for a 1 mm slide, and growing as d² (the first-order terms are exact)
    assert.ok(Math.abs(m1) * r < 1e-7, `r = ${r} m: ${m1 * r} m`);
    if (Math.abs(m1) > 1e-11) near(m2 / m1, 4, 0.2, `r = ${r} m: second order`);
  }
});

test('petal errors: how much each kind leaks over a 4 m telescope', () => {
  const ideal = apMean(null).mean;
  assert.ok(ideal > 3e-12 && ideal < 1e-11, `ideal ${ideal}`);
  const clock = apMean({ kind: 'clock', d: 1e-3 }).mean, width = apMean({ kind: 'width', d: 1e-4 }).mean, shift = apMean({ kind: 'shift', d: 1e-3 }).mean;
  assert.ok(clock > 5 * ideal, `1 mm sideways: ${clock}`);
  assert.ok(width > 20 * ideal, `edges 0.1 mm out: ${width}`);
  // a slide keeps the smooth profile but opens slits along the valleys: it leaks, but less than a turn
  assert.ok(shift > 2 * ideal && shift < clock, `1 mm along the axis: ${shift} (ideal ${ideal}, turned ${clock})`);
});

test('petal work budget: the number of edge points grows as 1/λ and is capped', () => {
  const r = 4 / Math.SQRT2;
  assert.ok(petalNodes(SH, 16, 300e-9, Z, r) < 30000, 'the default shade fits at 300 nm');
  const l = petalMinLam(SH, 16, 1e7, r, 30000);
  assert.ok(l > 300e-9 && l < 1100e-9 && petalNodes(SH, 16, l, 1e7, r) <= 30000 && petalNodes(SH, 16, 0.99 * l, 1e7, r) > 30000, `10 000 km: from ${l * 1e9} nm`);
});

test("the telescope's image: an open aperture peaks at contrast 1, and a turned petal's leak sits beside it", () => {
  const G = 48, g = apertureGrid(4, G), n = 256;
  const open = petalImage({ field: new Float64Array(2 * G * G).map((_, i) => (i % 2 ? 0 : 1)), idx: g.idx, G, D: 4, lam: L550, n });
  near(open.I[(n / 2) * n + n / 2], 1, 1e-12, 'peak of the unobstructed star');
  near(open.pix, L550 / (n * (4 / G)), 1e-20, 'pixel size');
  const L = petalOutline(SH, 16, { kind: 'clock', d: 1e-3, petal: 0 }, { lam: L550, z: Z, rhoMax: 3 });
  const im = petalImage({ field: petalFieldGrid(L, L550, Z, g.x0, g.dx, G, g.ys), idx: g.idx, G, D: 4, lam: L550, n });
  // the brightest pixel outside the inner working angle lies towards petal 0 (+x), near its tip
  const iwa = (SH.a + SH.b) / Z;
  let best = 0, bx = 0, by = 0;
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const th = Math.hypot(x - n / 2, y - n / 2) * im.pix;
    if (th > iwa && th < 3 * iwa && im.I[y * n + x] > best) { best = im.I[y * n + x]; bx = x - n / 2; by = y - n / 2; }
  }
  assert.ok(bx > 0 && Math.abs(by) < bx / 2, `brightest leak at (${bx}, ${by}) px`);
});

test('edge ripple: RMS σ, the field linear in it and equal to first-order perturbation theory', async () => {
  const { edgeRipple, rippleField, petalOutline, petalField } = await import('../js/lib/starshade.js');
  const err = { kind: 'random', d: 1e-4, seed: 7 };
  let s2 = 0;
  const n = 20000;
  for (let i = 0; i < n; i++) s2 += edgeRipple(err, 16, 3, 1, (400 * i) / n)[0] ** 2 / n;
  assert.ok(Math.abs(Math.sqrt(s2) / 1e-4 - 1) < 0.05, `RMS ${Math.sqrt(s2)}`);
  const o = { a: 12.5, b: 12.5, n: 6 }, z = 8e7, lam = 550e-9, px = [0, 0.7, 1.9], py = [0, 0.3, 0.2];
  const f0 = petalField(petalOutline(o, 16, null, { lam, z, rhoMax: 2 }), lam, z, px, py);
  for (const e of [{ kind: 'random', d: 1e-7, seed: 3 }, { kind: 'random', d: 1e-7, seed: 5, lmin: 1.6, lmax: 1.6, M: 1 }]) {
    const f = petalField(petalOutline(o, 16, e, { lam, z, rhoMax: 2 }), lam, z, px, py), g = rippleField(o, 16, e, lam, z, px, py);
    for (let p = 0; p < px.length; p++) {
      const dr = f[2 * p] - f0[2 * p], di = f[2 * p + 1] - f0[2 * p + 1], m = Math.hypot(g[2 * p], g[2 * p + 1]);
      assert.ok(Math.hypot(dr - g[2 * p], di - g[2 * p + 1]) < 2e-3 * m, `point ${p}: full ${dr}, ${di}; first order ${g[2 * p]}, ${g[2 * p + 1]}`);
    }
  }
});

test('edge ripple leaks most at the period λz/r of the Fresnel zones at the petals', async () => {
  const { rippleSensitivity } = await import('../js/lib/starshade.js');
  const o = { a: 12.5, b: 12.5, n: 6 }, lam = 550e-9, px = [0.5, -0.8], py = [0.4, 0.3], ls = Array.from({ length: 41 }, (_, i) => 0.4 * 20 ** (i / 40));
  for (const z of [8e7, 4e7]) {
    const S = rippleSensitivity(o, 16, lam, z, px, py, ls), m = S.indexOf(Math.max(...S)), pred = (lam * z) / (o.a + o.b);
    assert.ok(Math.abs(Math.log(ls[m] / pred)) < Math.log(1.25), `z ${z}: peak at ${ls[m]} m, λz/(a+b) = ${pred} m`);
    // far from it the edge cancels its own ripple: a hundred times less at a fifth of the period
    const k = ls.findIndex((l) => l > pred / 5);
    assert.ok(S[k] < S[m] / 100, `at ${ls[k]} m: ${S[k]} vs ${S[m]}`);
  }
});

test('a tabulated profile reproduces the hypergaussian, and an optimised one beats it 20 % smaller', async () => {
  const { OCCULTERS, shadowField, intensity, optimiseOcculter } = await import('../js/lib/starshade.js');
  const hy = { a: 12.5, b: 12.5, n: 6 }, Rh = OCCULTERS.hyper.Rmax(hy), z = 8e7, nr = 3000, r0 = 5;
  const tab = { R: Rh, r0, dr: (Rh - r0) / (nr - 1), A: Array.from({ length: nr }, (_, i) => OCCULTERS.hyper.A(r0 + (i * (Rh - r0)) / (nr - 1), hy)) };
  for (const lam of [500e-9, 900e-9]) {
    const a = shadowField('table', tab, lam, z, [0, 1.5], 8000), b = shadowField('hyper', hy, lam, z, [0, 1.5], 8000);
    a.forEach(([x, y], i) => assert.ok(Math.hypot(x - b[i][0], y - b[i][1]) < 1e-7, `${lam}: ${x}, ${y} vs ${b[i]}`));
  }
  // the program: 40 nodes, curvature no sharper than the hypergaussian's (0.059 m⁻²), tip radius 0.8 × 32.8 m
  const R = 0.8 * Rh, K = 0.059, o = optimiseOcculter({ R, r0: 0.2 * R, nr: 40, K, z, lamMin: 400e-9, lamMax: 1000e-9, rhoMax: 2, rounds: 3 });
  const A = o.A;
  for (let i = 0; i + 1 < A.length; i++) assert.ok(A[i + 1] <= A[i] + 1e-12 && A[i + 1] >= -1e-12, `monotone at ${i}`);
  for (let i = 1; i + 1 < A.length; i++) assert.ok(Math.abs(A[i + 1] - 2 * A[i] + A[i - 1]) <= K * o.dr ** 2 * (1 + 1e-6) + 1e-12, `curvature at ${i}`);
  let worst = 0, hyper = 0;
  for (let i = 0; i <= 30; i++) {
    const lam = 1 / (1 / 1000e-9 + ((1 / 400e-9 - 1 / 1000e-9) * i) / 30), rs = [0, 0.5, 1, 1.5, 2];
    worst = Math.max(worst, ...intensity(shadowField('table', o, lam, z, rs, 12000)));
    hyper = Math.max(hyper, ...intensity(shadowField('hyper', hy, lam, z, rs, 4000)));
  }
  // the program's bound holds off its samples (|E|² ≤ 2c², with some room between samples)
  assert.ok(worst < 4 * 2 * o.c ** 2, `checked ${worst}, bound ${2 * o.c ** 2}`);
  assert.ok(worst < 1e-10 && worst < hyper / 1000, `optimised ${worst}, hypergaussian ${hyper}`);
});

test('the optimised profile keeps its petal tips and gaps at least the narrowest width wide', async () => {
  const { OCCULTERS, shadowField, intensity, optimiseOcculter } = await import('../js/lib/starshade.js');
  const hy = { a: 12.5, b: 12.5, n: 6 }, R = 0.8 * OCCULTERS.hyper.Rmax(hy), K = 0.059, z = 8e7, N = 16, w = 1e-3;
  const base = { R, nr: 40, K, z, lamMin: 400e-9, lamMax: 1000e-9, rhoMax: 2, rounds: 3, N };
  const o = optimiseOcculter({ ...base, r0: 0.3 * R, wTip: w, wGap: w });
  // tip width 2πrA/N wherever the petal is open (inside, A = 1: no tip); gap 2πr(1 − A)/N from the first node out
  for (let i = 1; i < o.A.length; i++) {
    const r = o.r0 + i * o.dr;
    assert.ok((2 * Math.PI * r * o.A[i]) / N >= w * (1 - 1e-6), `tip at ${r.toFixed(2)} m: ${((2e3 * Math.PI * r * o.A[i]) / N).toFixed(3)} mm`);
    assert.ok((2 * Math.PI * r * (1 - o.A[i])) / N >= w * (1 - 1e-6), `gap at ${r.toFixed(2)} m`);
  }
  // still monotone and within the curvature limit
  for (let i = 0; i + 1 < o.A.length; i++) assert.ok(o.A[i + 1] <= o.A[i] + 1e-12 && o.A[i + 1] >= -1e-12, `monotone at ${i}`);
  for (let i = 1; i + 1 < o.A.length; i++) assert.ok(Math.abs(o.A[i + 1] - 2 * o.A[i] + o.A[i - 1]) <= K * o.dr ** 2 * (1 + 1e-6) + 1e-12, `curvature at ${i}`);
  // the price: a millimetre costs little with the petals starting at 0.3 R, and it is far darker than the hypergaussian
  let worst = 0;
  for (let i = 0; i <= 20; i++) {
    const lam = 1 / (1 / 1000e-9 + ((1 / 400e-9 - 1 / 1000e-9) * i) / 20);
    worst = Math.max(worst, ...intensity(shadowField('table', o, lam, z, [0, 0.5, 1, 1.5, 2], 12000)));
  }
  assert.ok(worst < 1e-9, `1 mm tips and gaps: worst ${worst}`);
});

test('real petals with a tabulated profile: the edge integral against the radial integral and the Bessel series', async () => {
  const { OCCULTERS, shadowField, petalOutline, petalField, petalSeriesField } = await import('../js/lib/starshade.js');
  // a coarse table (30 nodes) of the hypergaussian, so the petal edges have kinks at the nodes
  const hy = { a: 12.5, b: 12.5, n: 6 }, R = OCCULTERS.hyper.Rmax(hy), r0 = 8, nr = 30, dr = (R - r0) / (nr - 1);
  const tb = { kind: 'table', R, r0, dr, A: Array.from({ length: nr }, (_, i) => OCCULTERS.hyper.A(r0 + i * dr, hy)) };
  const z = 8e7, lam = 550e-9, f = petalField(petalOutline(tb, 16, null, { lam, z, rhoMax: 2 }), lam, z, [0, 2], [0, 1]);
  // the radial and series sums converge slowly over the kinks: many steps
  const ax = shadowField('table', tb, lam, z, [0], 192000)[0], se = petalSeriesField(tb, 16, lam, z, Math.hypot(2, 1), Math.atan2(1, 2), 6, 80000);
  assert.ok(Math.hypot(f[0] - ax[0], f[1] - ax[1]) < 3e-10, `axis: edge ${f[0]}, ${f[1]}; radial ${ax}`);
  assert.ok(Math.hypot(f[2] - se[0], f[3] - se[1]) < 3e-10, `off axis: edge ${f[2]}, ${f[3]}; series ${se}`);
  // doubling the panels changes nothing: the nodes are panel boundaries
  const g = petalField(petalOutline(tb, 16, null, { lam, z, rhoMax: 2, panels: 80 }), lam, z, [2], [1]);
  assert.ok(Math.hypot(g[0] - f[2], g[1] - f[3]) < 1e-12, 'converged');
});

test('edge glint: a reflecting torus sends R S a R_c / 4cos(β/2) towards the telescope (brute force)', () => {
  // patches of a torus (tube radius a around a circle of radius Rc in the shade's plane), lit along d,
  // reflected into a 2 mrad cone around the telescope direction e = −z: J = S a (Rc + a cos v)/(4 cos v), v = β/2
  const a = 0.01, Rc = 1, g = 2e-3;
  for (const deg of [35, 60, 85]) {
    const b = (deg * Math.PI) / 180, d = [-Math.sin(b), 0, -Math.cos(b)];
    let P = 0;
    const nu = 1500, nv = 1500, du = 0.006, dv = 0.004;
    for (let i = 0; i < nu; i++) {
      const u = -du + (2 * du * (i + 0.5)) / nu;
      for (let j = 0; j < nv; j++) {
        const v = -b / 2 - dv + (2 * dv * (j + 0.5)) / nv, n = [Math.cos(v) * Math.cos(u), Math.cos(v) * Math.sin(u), Math.sin(v)];
        const ci = -(n[0] * d[0] + n[1] * d[1] + n[2] * d[2]);
        if (ci <= 0 || -(d[2] + 2 * ci * n[2]) < Math.cos(g)) continue;
        P += ci * (Rc + a * Math.cos(v)) * a * ((2 * du) / nu) * ((2 * dv) / nv);
      }
    }
    const J = P / (2 * Math.PI * (1 - Math.cos(g))), v = b / 2;
    assert.ok(Math.abs(J / ((a * (Rc + a * Math.cos(v))) / (4 * Math.cos(v))) - 1) < 0.01, `${deg}°: ${J}`);
  }
});

test("edge glint: averaged over the Sun's azimuth the glinting radius adds up to the free edge length / 2π", async () => {
  const { OCCULTERS, glintSpots } = await import('../js/lib/starshade.js');
  const o = { a: 12.5, b: 12.5, n: 6 }, N = 2, base = { beta: Math.PI / 3, a: 10e-6, refl: 0.1, z: 8e7, dpc: 10, lam: 550e-9, M: 600 };
  // the free edge length, from a fine polyline with the same rule (gaps and widths over 4a)
  const R1 = OCCULTERS.hyper.Rmax(o), psi = (r) => (Math.PI * OCCULTERS.hyper.A(r, o)) / N, M = 100000;
  let L = 0;
  for (let i = 0; i < M; i++) {
    const ra = o.a + ((R1 - o.a) * i) / M, rb = o.a + ((R1 - o.a) * (i + 1)) / M, rm = (ra + rb) / 2;
    if (rm * ((2 * Math.PI) / N - 2 * psi(rm)) > 4 * base.a && 2 * rm * psi(rm) > 4 * base.a) L += Math.hypot(rb * Math.cos(psi(rb)) - ra * Math.cos(psi(ra)), rb * Math.sin(psi(rb)) - ra * Math.sin(psi(ra)));
  }
  // the Sun's window is ±5.4 mrad: the azimuth grid must be finer
  const K = 1600;
  let acc = 0;
  for (let i = 0; i < K; i++) acc += glintSpots(o, N, { ...base, phiS: (2 * Math.PI * (i + 0.5)) / K }).spots.reduce((s, q) => s + (q.kind === 'facing' ? q.Rc : 0), 0) / K;
  assert.ok(Math.abs(acc / ((2 * N * L) / (2 * Math.PI)) - 1) < 3e-3, `mean ${acc}, L/2π ${(2 * N * L) / (2 * Math.PI)}`);
});

test('edge glint: flux ratio ∝ d²/z², a well-rounded reflecting edge gives R a ⟨R_c⟩(d/AU)²/(4cos(β/2) z²), and the image peak of one spot is its flux', async () => {
  const { glintSpots, glintImage } = await import('../js/lib/starshade.js');
  const o = { a: 12.5, b: 12.5, n: 6 }, p = { beta: 1, phiS: 0.4, a: 10e-6, refl: 1, z: 8e7, dpc: 10, lam: 550e-9 };
  const g = glintSpots(o, 16, p), h = glintSpots(o, 16, { ...p, dpc: 20, z: 4e7 });
  assert.ok(g.spots.length > 0);
  assert.ok(Math.abs(h.total / g.total - 4 * 4) < 1e-9 * 16, `${h.total / g.total}`);
  const q = g.spots.find((s) => s.kind === 'facing'), AU = 206264.806 * 10;
  assert.ok(Math.abs(q.C / ((10e-6 * q.Rc * AU * AU) / (4 * Math.cos(0.5) * 8e7 * 8e7)) - 1) < 2e-3, 'geometrical optics at 18 λ');
  // a partly reflecting edge: R of the mirror plus (1 − R) of the dark side's diffraction
  const m = glintSpots(o, 16, { ...p, refl: 0.1 });
  assert.ok(Math.abs(m.kf / (0.1 * g.kf + 0.9 * g.ka) - 1) < 1e-12 && m.ka === g.ka);
  const im = glintImage([q], { z: 8e7, D: 4, lam: 550e-9, half: 1e-6, n: 64 });
  assert.ok(Math.abs(im.peak / q.C - 1) < 1e-9, 'peak = flux ratio');
});

test("knife-edge diffraction of sunlight: Keller's coefficient against Sommerfeld's exact half-plane solution", () => {
  // ∫_0^a e^{iτ²} dτ by Simpson, F(a) = e^{−iπ/4}/√π ∫_a^∞ e^{iτ²} dτ
  const I0 = (a) => { const n = Math.max(2000, Math.ceil(Math.abs(a) * 3000)) * 2, h = a / n; let re = 0, im = 0; for (let i = 0; i <= n; i++) { const t = i * h, w = i === 0 || i === n ? 1 : i % 2 ? 4 : 2; re += w * Math.cos(t * t); im += w * Math.sin(t * t); } return [(re * h) / 3, (im * h) / 3]; };
  const SP = Math.sqrt(Math.PI), c = Math.SQRT1_2;
  const F = (a) => { const [r, i] = I0(a), tr = (SP / 2) * c - r, ti = (SP / 2) * c - i; return [(c * tr + c * ti) / SP, (c * ti - c * tr) / SP]; };
  const mul = (p, q) => [p[0] * q[0] - p[1] * q[1], p[0] * q[1] + p[1] * q[0]], e = (x) => [Math.cos(x), Math.sin(x)];
  const k = 1, rho = 400, ph = 1.5 * Math.PI;
  for (const deg of [40, 60, 85]) {
    const b = (deg * Math.PI) / 180;
    let avg = 0;
    for (const pp of [Math.PI / 2 + b, Math.PI / 2 - b]) for (const sg of [1, -1]) {
      const g1 = -k * rho * Math.cos(ph - pp), g2 = -k * rho * Math.cos(ph + pp);
      const u = [0, 1].map((m) => mul(F(-Math.sqrt(2 * k * rho) * Math.cos((ph - pp) / 2)), e(g1))[m] - sg * mul(F(-Math.sqrt(2 * k * rho) * Math.cos((ph + pp) / 2)), e(g2))[m]);
      // remove the geometrical-optics waves where they exist: the diffracted wave is left
      if (Math.cos((ph - pp) / 2) > 0) { u[0] -= Math.cos(g1); u[1] -= Math.sin(g1); }
      if (Math.cos((ph + pp) / 2) > 0) { u[0] += sg * Math.cos(g2); u[1] += sg * Math.sin(g2); }
      const exact = (u[0] ** 2 + u[1] ** 2) * rho, keller = (1 / (8 * Math.PI * k)) * (1 / Math.cos((ph - pp) / 2) - sg / Math.cos((ph + pp) / 2)) ** 2;
      assert.ok(Math.abs(exact / keller - 1) < 1e-3, `${deg}°, φ′ = ${pp}: exact ${exact}, Keller ${keller}`);
      avg += keller / 2;
      if (sg === -1) { assert.ok(Math.abs(avg / ((2 * Math.PI) / k / (4 * Math.PI ** 2 * Math.sin(b) ** 2)) - 1) < 1e-12, 'unpolarised |D|² = λ/(4π² sin²β)'); avg = 0; }
    }
  }
});

test('glint of a knife edge: spots on edges facing the Sun and away from it, C_d = λ⟨R_c⟩(d/AU)²/(4π² sin³β z²)', async () => {
  const { glintSpots } = await import('../js/lib/starshade.js');
  const o = { a: 12.5, b: 12.5, n: 6 }, p = { beta: 1, phiS: 0.4, a: 0, refl: 0.1, z: 8e7, dpc: 10, lam: 550e-9 };
  const g = glintSpots(o, 16, p), AU = 206264.806 * 10;
  for (const kind of ['facing', 'away']) assert.ok(g.spots.some((q) => q.kind === kind), kind);
  for (const q of g.spots) assert.ok(Math.abs(q.C / ((550e-9 * q.Rc * AU * AU) / (4 * Math.PI ** 2 * Math.sin(1) ** 3 * 8e7 * 8e7)) - 1) < 1e-7);
  // rounding the edge darkens the side facing away from the Sun
  assert.ok(glintSpots(o, 16, { ...p, a: 10e-6 }).away < 0.1 * g.away);
});

test('rounded edge: a knife edge gives Keller in each polarisation, a ≫ λ a curved mirror, and between them the Hermite series', async () => {
  const { roundedEdge, sunEdge } = await import('../js/lib/roundedge.js');
  const rad = Math.PI / 180, rel = (x, y, e, m) => assert.ok(Math.abs(x / y - 1) < e, `${m}: ${x} vs ${y}`);
  for (const deg of [40, 60, 85]) for (const al of [90 - deg, 90 + deg]) {
    const r = roundedEdge(0, [al * rad])[0], ph = Math.PI / 2, pp = al * rad + Math.PI;
    [1, -1].forEach((sg, m) => rel(r[m], (1 / (8 * Math.PI)) * (1 / Math.cos((ph - pp) / 2) - sg / Math.cos((ph + pp) / 2)) ** 2, 1e-6, `Keller, α = ${al}°, polarisation ${m}`));
  }
  // a mirror of radius a sends k a sin(β/2)/2; edges facing away go dark steadily
  for (const deg of [40, 60, 85]) { const e = sunEdge(20e-6, 500e-9, deg * rad); rel(e.facing, e.mirror, 2e-3, `mirror at β = ${deg}°`); }
  let prev = Infinity;
  for (const a of [0, 0.1, 0.3, 1, 3, 10, 30]) { const v = sunEdge(a * 1e-6, 500e-9, 60 * rad).away; assert.ok(v < prev, `dark side at ${a} µm`); prev = v; }
  // the grid in τ has converged
  roundedEdge(30, [0.5, 2.6]).flat().forEach((v, i) => rel(v, roundedEdge(30, [0.5, 2.6], Math.PI / 2, 0.07).flat()[i], 1e-5, 'τ step'));
  // the classical series for α < φ: S = Σ (iw)ⁿ/n! D_n(e^{iπ/4}q₀)/D_{−n−1}(e^{−iπ/4}q₀), with D_n from Hermite's
  // recurrence and D_{−n−1}(z) = e^{−z²/4}/n! ∫ tⁿ e^{−t²/2 − zt} dt; no differential equation involved
  const mul = (p, q) => [p[0] * q[0] - p[1] * q[1], p[0] * q[1] + p[1] * q[0]], sub = (p, q) => [p[0] - q[0], p[1] - q[1]], sc = (p, k) => [p[0] * k, p[1] * k];
  const div = (p, q) => sc(mul(p, [q[0], -q[1]]), 1 / (q[0] ** 2 + q[1] ** 2));
  for (const x of [0.05, 0.3, 1]) {
    const q0 = Math.sqrt(4 * Math.PI * x), c = q0 * Math.SQRT1_2, z = [c, c], zc = [c, -c], al = 30 * rad, w = Math.tan(al / 2), N = 40;
    // He_n(z) and J_n = ∫ tⁿ e^{−t²/2 − z̄t} dt; the factors e^{∓z²/4} are equal and cancel
    const He = [[1, 0], z], J = [];
    for (let n = 1; n <= N; n++) He.push(sub(mul(z, He[n]), sc(He[n - 1], n)));
    for (let n = 0; n <= N; n++) {
      const M = 6000, T = 16, dt = T / M; let re = 0, im = 0;
      for (let i = 0; i <= M; i++) { const t = i * dt, g = (i === 0 || i === M ? 1 : i % 2 ? 4 : 2) * t ** n * Math.exp(-t * t / 2 - c * t); re += g * Math.cos(c * t); im += g * Math.sin(c * t); }
      J.push([(re * dt) / 3, (im * dt) / 3]);
    }
    const S = [[0, 0], [0, 0]]; let iw = [1, 0];
    for (let n = 0; n < N; n++) {
      const e = div(He[n], J[n]);
      // derivatives: D_n′ = (z/2)D_n − D_{n+1}; D_{−n−1}′ = (z/2)D_{−n−1} − D_{−n}, D_{−n} = e^{−z²/4} J_{n−1}/(n−1)! (D_0 = e^{−z²/4})
      const top = sub(sc(mul(z, He[n]), 0.5), He[n + 1]), bot = sub(sc(mul(zc, J[n]), 0.5), n ? sc(J[n - 1], n) : [1, 0]);
      const m = mul([0, 1], div(top, bot)); // d/dq brings e^{iπ/4}/e^{−iπ/4} = i
      [e, m].forEach((v, p) => { const u = mul(iw, v); S[p][0] += u[0]; S[p][1] += u[1]; });
      iw = mul(iw, [0, w]);
    }
    const r = roundedEdge(2 * Math.PI * x, [al])[0];
    S.forEach((v, p) => rel(r[p], (v[0] ** 2 + v[1] ** 2) / (4 * Math.cos(al / 2) ** 2 * 0.5), 1e-5, `series at a = ${x} λ, polarisation ${p}`));
  }
});
