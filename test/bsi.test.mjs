// Back-side illumination: the absorbing transfer matrix (energy balance, the lossless limit, Fresnel,
// Beer–Lambert, the depth profile), silicon's constants against Green (2008), the incoherent limit of
// band-averaged fringes, the fringe spacing and the geometric collection.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { stack, profile, alphaSi, nSi, siIndex, siQE, siQEband, siQEincoherent, frontR, collection, GEOM, fringeSpacing, thicknessMap, AR } from '../js/lib/bsi.js';
import { stackReflectance } from '../js/lib/thinfilm.js';

const near = (a, b, tol, msg) => assert.ok(Math.abs(a - b) <= tol, `${msg}: got ${a}, expected ${b} ± ${tol}`);

test('transfer matrix: energy balance, lossless limit, Fresnel and Beer–Lambert', () => {
  for (const lam of [420, 600, 950]) {
    const L = [{ n: [2.0, 0], d: 70 }, { n: siIndex(lam), d: 8 }, { n: siIndex(lam), d: 2500 }];
    const r = stack(L, 1, [1.46, 0], lam);
    near(r.R + r.T + r.A.reduce((a, b) => a + b, 0), 1, 1e-12, `R + T + ΣA at ${lam} nm`);
    assert.ok(r.A.every((a) => a >= -1e-15), 'no layer gains energy');
  }
  // without absorption it is the lossless thin-film code
  const L0 = [{ n: [1.38, 0], d: 100 }, { n: [2.05, 0], d: 134 }, { n: [3.6, 0], d: 1500 }];
  near(stack(L0, 1, [1.46, 0], 700).R, stackReflectance(L0.map((x) => ({ n: x.n[0], d: x.d })), 1, 1.46, 700).R, 1e-12, 'lossless limit');
  // a bare absorbing half-space: |(1 − ñ)/(1 + ñ)|²
  const nc = siIndex(400), R = ((1 - nc[0]) ** 2 + nc[1] ** 2) / ((1 + nc[0]) ** 2 + nc[1] ** 2);
  near(stack([], 1, nc, 400).R, R, 1e-12, 'Fresnel, complex index');
  // index-matched absorbing slab: 1 − e^(−αd) exactly
  const k = 2e-3, d = 5e4, A = stack([{ n: [1.46, -k], d }], 1.46, [1.46, 0], 500).A[0];
  near(A, 1 - Math.exp((-4 * Math.PI * k * d) / 500), 1e-6, 'Beer–Lambert (k itself reflects ~10⁻⁶)');
  // an absorbing layer thousands of absorption lengths thick stays finite
  const thick = stack([{ n: siIndex(350), d: 2e5 }], 1, [1.46, 0], 350);
  assert.ok(Number.isFinite(thick.R) && thick.T < 1e-30, 'thick layer');
});

test('the absorbed-power profile integrates to the layer absorptance', () => {
  const lam = 850, L = [{ n: [2.0, 0], d: 69 }, { n: siIndex(lam), d: 3000 }], nz = 4000;
  const p = profile(L, 1, [1.46, 0], lam, 1, nz), sum = p.reduce((a, b) => a + b, 0) * (3000 / nz);
  near(sum, stack(L, 1, [1.46, 0], lam).A[1], 2e-6, 'profile integral');
});

test('silicon constants are Green (2008) at 300 K', () => {
  // α = 4πk/λ from Green's n and k; Green & Keevers (1995) agree within 1 % at 500–1000 nm
  for (const [l, a, n] of [[400, 9.30e4, 5.613], [500, 1.11e4, 4.294], [550, 6.39e3, 4.077], [700, 1.89e3, 3.772], [900, 303, 3.614], [1000, 64.0, 3.572]]) {
    near(alphaSi(l) / a, 1, 0.005, `α at ${l} nm`); near(nSi(l), n, 1e-9, `n at ${l} nm`);
  }
  // between table points: k interpolated logarithmically
  assert.ok(alphaSi(905) < alphaSi(900) && alphaSi(905) > alphaSi(910), 'monotonic between points');
});

test('quarter-wave coating and the front-illuminated surfaces', () => {
  // n = 2.0 at λ0/4: R = ((n_Si − n²)/(n_Si + n²))² for a non-absorbing substrate
  const n = nSi(AR.l0), Rqw = ((n - AR.n ** 2) / (n + AR.n ** 2)) ** 2;
  near(frontR('bsi', AR.l0, true), Rqw, 2e-4, 'quarter-wave reflectance');
  assert.ok(frontR('bsi', 550, false) > 0.35, 'bare silicon reflects over a third');
  // FSI: air/oxide plus oxide/silicon
  const r0 = (0.46 / 2.46) ** 2, r1 = ((n - 1.46) ** 2 + 0.028 ** 2) / ((n + 1.46) ** 2 + 0.028 ** 2);
  near(frontR('fsi', 550), r0 + (1 - r0) * r1, 1e-4, 'FSI surfaces');
});

test('fringes: spacing λ²/2nd, thickness period λ/2n, and the incoherent limit of a wide band', () => {
  near(fringeSpacing(1000, 200000), 0.70, 0.01, 'Groom et al.: 0.7 nm at 1000 nm for 200 µm');
  // the absorbed fraction repeats when the thickness grows by λ/2n (absorption aside)
  const lam = 1080, o = { d: 3000, dead: 0, ar: false }, P = lam / (2 * nSi(lam));
  const q = (d) => siQE('bsi', lam, { ...o, d }).qe;
  near(q(3000 + P) / (3000 + P), q(3000) / 3000, 0.01 * q(3000) / 3000, 'thickness period (per nm: weak absorption grows with d)');
  assert.ok(Math.abs(q(3000 + P / 2) - q(3000)) > 0.2 * q(3000), 'half a period apart differs');
  // coherent average over many fringes → the incoherent sum
  for (const [d, l] of [[40000, 900], [100000, 1000]]) {
    const oo = { d, dead: 5, ar: true }, fs = fringeSpacing(l, d); let acc = 0; const m = 4000;
    for (let i = 0; i < m; i++) acc += siQE('deep', l + 20 * fs * ((i + 0.5) / m - 0.5), oo).qe / m;
    near(acc, siQEincoherent('deep', l, oo).qe, 0.005, `incoherent limit ${d / 1000} µm`);
    const inc = siQEincoherent('deep', l, oo); near(inc.qe + inc.dead + inc.R + inc.T, 1, 1e-12, 'incoherent energy balance');
  }
  // a wide band uses it
  near(siQEband('deep', 900, 50, { d: 40000, dead: 5, ar: true }).qe, siQEincoherent('deep', 900, { d: 40000, dead: 5, ar: true }).qe, 1e-12, 'wide band');
});

test('single-pass estimate matches where the far face cannot echo', () => {
  // at 450 nm 3 µm of silicon absorbs everything: (1 − R)(e^(−αδ) − e^(−α(δ+d)))
  const o = { d: 3000, dead: 20, ar: true }, q = siQE('bsi', 450, o), a = alphaSi(450) * 1e-7;
  near(q.qe, (1 - q.Rf) * (Math.exp(-a * 20) - Math.exp(-a * 3020)), 5e-4, 'single pass (the far face returns e^(−αd) ≈ 7·10⁻⁴)');
  near(q.dead, (1 - q.Rf) * (1 - Math.exp(-a * 20)), 1e-4, 'dead layer');
});

test('geometric collection: own, neighbours and metal', () => {
  for (const kind of ['fsi', 'bsi']) for (const th of [0, 7, 15, 25, 35]) {
    const g = collection((th * Math.PI) / 180, GEOM[kind](1.4)); near(g.own + g.cross + g.lost, 1, 1e-12, `${kind} ${th}° sums to one`);
  }
  near(collection(0, GEOM.bsi(1.4)).own, 1, 1e-12, 'BSI at normal incidence');
  near(collection(0, GEOM.fsi(1.4)).own, (0.5 / 0.6) ** 2, 1e-12, 'FSI at normal incidence: (a/w)²');
  // FSI: the spot leaves the opening once h tan θ' > (a + w)/2
  const G = GEOM.fsi(1.4), thc = Math.asin(1.5 * Math.sin(Math.atan((G.a + G.w) / (2 * G.h))));
  near(collection(thc * 0.999, G).own, 0, 0.01, 'just before cut-off'); assert.equal(collection(thc * 1.001, G).own, 0);
  assert.ok(collection(0.3, GEOM.bsi(1.4)).own > collection(0.3, GEOM.fsi(1.4)).own, 'BSI keeps more at a slant');
});

test('the thickness map spans exactly ±amp', () => {
  const m = thicknessMap(40, 30, 3000, 250); let lo = Infinity, hi = -Infinity; for (const v of m) { lo = Math.min(lo, v); hi = Math.max(hi, v); }
  near(lo, 2750, 1e-9, 'min'); near(hi, 3250, 1e-9, 'max');
});
