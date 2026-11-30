// Contrast sensitivity (Barten 1999) against the colour-science library's reference values, the
// Campbell–Robson chart, Mach bands and acutance.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { barten, csf, opticalMTF, pupil, sigmaEye, retinal, maxAngle, peakOf, cutoff, mannosSakrison, campbellRobson, chartContrast, machProfile, dogMTF, acutance } from '../js/lib/csf.js';

const near = (a, b, tol, msg) => assert.ok(Math.abs(a - b) <= tol, `${msg}: got ${a}, expected ${b} ± ${tol}`);
const rel = (a, b, tol, msg) => near(a / b, 1, tol, msg);

test('Barten 1999: the helper functions reproduce colour-science\'s reference values', () => {
  rel(opticalMTF(4, 0.01), 0.968910791191297, 1e-12, 'MTF'); rel(opticalMTF(8, 0.01), 0.881323136669471, 1e-12, 'MTF 8'); rel(opticalMTF(4, 0.05), 0.454040738727245, 1e-12, 'MTF σ');
  rel(pupil(20, 60), 3.262346170373243, 1e-12, 'pupil'); rel(pupil(0.2, 600), 3.262346170373243, 1e-12, 'pupil, same L·X²'); rel(pupil(20, 60, 30), 3.519054451149336, 1e-12, 'pupil X ≠ Y');
  rel(sigmaEye(0.5 / 60, 0.08 / 60, 2.1), 0.008791157173231, 1e-12, 'σ'); rel(sigmaEye(0.75 / 60, 0.08 / 60, 2.1), 0.012809761902549, 1e-12, 'σ₀'); rel(sigmaEye(0.5 / 60, 0.08 / 60, 2.5), 0.008975274678558, 1e-12, 'σ(d)');
  rel(retinal(20, 2.1), 66.082316060529919, 1e-12, 'trolands'); rel(retinal(20, 2.5), 91.815644777503664, 1e-12, 'trolands 2.5'); rel(retinal(20, 2.1, false), 69.272118011654939, 1e-12, 'no SCE');
  rel(maxAngle(4, 60, 12, 15), 3.572948005052482, 1e-12, 'X'); rel(maxAngle(4, 60, 12, 30), 6.324555320336758, 1e-12, 'X N');
});

test('Barten 1999: the contrast sensitivity function reproduces colour-science\'s reference values', () => {
  const b = { sigma: 0.01, E: 65, X0: 60, Xmax: 12, Y0: 60, Ymax: 12, p: 1.2e6 };
  const cases = [[{ u: 4 }, 352.76134212672702], [{ u: 8 }, 177.70633884071734], [{ u: 4, sigma: 0.02 }, 320.87240163421575], [{ u: 4, E: 130 }, 455.1713157569464], [{ u: 4, X0: 120 }, 352.99628154574066], [{ u: 4, Xmax: 24 }, 358.88158010449365], [{ u: 4, p: 1.4e6 }, 374.79132864047614]];
  for (const [o, v] of cases) { const q = { ...b, ...o }; rel(barten(q.u, q), v, 1e-12, JSON.stringify(o)); }
  near(barten(4, { ...b, X0: 240 }), barten(4, { ...b, X0: 60, Y0: 240 }), 1e-9, 'X and Y symmetric');
});

test('sensitivity rises and its peak moves to finer gratings with luminance; the resolution limit is near 50 c/deg', () => {
  let last = { u: 0, S: 0 };
  for (const L of [0.1, 1, 10, 100, 1000]) { const p = peakOf((u) => csf(u, L, 10)); assert.ok(p.u > last.u && p.S > last.S, `at ${L}`); last = p; }
  const p = peakOf((u) => csf(u, 100, 10));
  near(p.u, 3.23, 0.05, 'peak frequency at 100 cd/m², 10°'); near(p.S, 682, 5, 'peak sensitivity');
  near(cutoff((u) => csf(u, 100, 10), p.u), 48.5, 0.5, 'full-contrast limit');
  near(peakOf(mannosSakrison).u, 7.89, 0.05, 'Mannos–Sakrison peak');
});

test('the Campbell–Robson chart: the mean stays put, contrast as specified on every row', () => {
  const o = { f0: 0.5, f1: 30, c0: 1, c1: 0.002, widthDeg: 10 };
  for (const y of [0, 0.3, 0.7]) {
    let s = 0, mx = -Infinity, mn = Infinity;
    const n = 200000;
    for (let i = 0; i < n; i++) { const v = campbellRobson((i + 0.5) / n, y, o); s += v; mx = Math.max(mx, v); mn = Math.min(mn, v); }
    near(s / n, 1, 0.05 * chartContrast(y, 1, 0.002), 'mean (a few partial stripes at the coarse end)'); near((mx - mn) / (mx + mn), chartContrast(y, 1, 0.002), 1e-4, `contrast at y = ${y}`);
  }
});

test('Mach bands: overshoot at the top of a ramp, undershoot at its foot, gone without inhibition; acutance ΔD/a²', () => {
  const xs = Array.from({ length: 401 }, (_, i) => -2 + (4 * i) / 400);
  const M = machProfile({ ramp: 0.6, w: 0.8, xs }), r = M.resp.map((v) => v / 0.2);
  assert.ok(Math.max(...r) > 0.8 + 0.1 && Math.min(...r) < 0.2 - 0.1, 'bands');
  const iMax = r.indexOf(Math.max(...r)), iMin = r.indexOf(Math.min(...r));
  near(xs[iMax], 0.3, 0.1, 'bright band at the top of the ramp'); near(xs[iMin], -0.3, 0.1, 'dark band at its foot');
  const N = machProfile({ ramp: 0.6, w: 0, xs });
  assert.ok(Math.max(...N.resp) <= 0.8 + 1e-6 && Math.min(...N.resp) >= 0.2 - 1e-6, 'no inhibition, no bands');
  near(dogMTF(0, 0.02, 0.12, 0.8), 0.2, 1e-12, 'DC gain 1 − w'); assert.ok(dogMTF(2) > dogMTF(0), 'band-pass');
  near(acutance(M.lum, xs[1] - xs[0]), 0.6 / 0.6 ** 2, 1e-6, 'acutance of a linear ramp');
});
