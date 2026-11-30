// Nulling interferometry: transmission maps, stellar leakage, instrumental and chromatic leaks.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { array, response, transmission, weightsAt, leakage, bracewellLeak, instrumentalNull, bracewellInstrumental, instrumentalLeak, smallStarLeak, contrast, tEq, nullingLab, MAS, AU, PC, RSUN, REARTH } from '../js/lib/nulling.js';

const near = (a, b, tol, msg) => assert.ok(Math.abs(a - b) <= tol, `${msg}: got ${a}, expected ${b} ± ${tol}`);
const rel = (a, b, tol, msg) => near(a / b, 1, tol, msg);
const lam = 10e-6, B = 10;

test('the Bracewell pair: T = sin²(πBθ/λ), first bright fringe at λ/2B', () => {
  const arr = array('bracewell', B);
  for (const th of [0, 1e-7, 2.5e-7, 4e-7]) near(response(arr, lam, th, 0), Math.sin((Math.PI * B * th) / lam) ** 2, 1e-14, `θ = ${th}`);
  near(response(arr, lam, lam / (2 * B), 0), 1, 1e-14, 'full transmission at λ/2B');
  near(response(arr, lam, 0, 3e-7), 0, 1e-14, 'no fringes across the baseline');
});

test('the line of four (1, −3, 3, −1) is sin⁶; the X-array chopped map is antisymmetric and cancels the star', () => {
  const ln = array('line', B), xa = array('xarray', B);
  for (const th of [5e-8, 1.7e-7, 3e-7]) near(response(ln, lam, th, 0), Math.sin((Math.PI * B * th) / lam) ** 6, 1e-13, `sin⁶ at ${th}`);
  for (const [x, y] of [[1e-7, 2e-8], [3e-7, -1e-7], [-2e-7, 5e-8]]) near(response(xa, lam, x, y), -response(xa, lam, -x, -y), 1e-14, 'antisymmetric');
  near(response(xa, lam, 0, 0), 0, 1e-15, 'no star in the difference');
  // each output alone is a pair-like null: on axis it passes nothing
  near(transmission(xa.tel, xa.tel.map((q) => q.w), lam, 0, 0), 0, 1e-15, 'dark output on axis');
});

test('stellar leakage: the exact Bracewell disc average, and slopes 2 and 6', () => {
  const th = RSUN / (10 * PC);
  rel(leakage(array('bracewell', B), lam, th), bracewellLeak(B, lam, th), 1e-9, 'quadrature against ½(1 − 2J₁(k)/k)');
  rel(bracewellLeak(B, lam, th), ((Math.PI * B * th) / lam) ** 2 / 4, 1e-4, 'small-star limit');
  // a large star, where the small-star limit fails, still matches the exact form
  rel(leakage(array('bracewell', B), lam, 40 * th), bracewellLeak(B, lam, 40 * th), 1e-8, 'large disc');
  const slope = (k) => Math.log2(leakage(array(k, B), lam, 2 * th) / leakage(array(k, B), lam, th));
  near(slope('bracewell'), 2, 0.01, 'θ²'); near(slope('line'), 6, 0.02, 'θ⁶'); near(slope('xarray'), 2, 0.01, 'X-array outputs leak as θ²');
});

test('instrumental null: random pistons and amplitudes leak (δφ² + δa²)/4', () => {
  const arr = array('bracewell', B);
  for (const [s, e] of [[2e-9, 0], [0, 0.01], [1e-9, 0.005]]) rel(instrumentalNull(arr, lam, s, e, 40000), bracewellInstrumental(lam, s, e), 0.04, `σ = ${s}, ε = ${e}`);
  assert.equal(instrumentalNull(arr, lam, 0, 0), 0, 'a perfect instrument leaks nothing');
});

test('a delay line nulls only at its design wavelength', () => {
  const arr = array('bracewell', B);
  for (const l of [8e-6, 10e-6, 14e-6]) near(transmission(arr.tel, weightsAt(arr.tel, l, 10e-6, true), l, 0, 0), Math.sin((Math.PI / 2) * (1 - 10e-6 / l)) ** 2, 1e-14, `at ${l}`);
  near(transmission(arr.tel, weightsAt(arr.tel, 8e-6, 10e-6, false), 8e-6, 0, 0), 0, 1e-15, 'achromatic');
});

test('an Earth beside the Sun in thermal light: 255 K and about 10⁻⁷ at 10 µm', () => {
  const Tp = tEq(5772, RSUN, AU);
  near(Tp, 254.6, 0.5, 'equilibrium temperature with albedo 0.3');
  const C = contrast(10e-6, { Tp });
  near(C, 8.37e-8, 0.02e-8, 'contrast at 10 µm');
  assert.ok(contrast(5e-6, { Tp }) < C / 20, 'far fainter at 5 µm');
  // the page's numbers for the Sun at 10 pc, B = 10 m
  const L = nullingLab({ kind: 'bracewell', B: 10, lam, lam0: lam, chromatic: false, dist: 10, Rstar: 1, Tstar: 5772, a: 1, phi: 0, sigma: 0, ea: 0 });
  near(L.thStar / MAS, 0.465, 0.001, 'θ* in mas');
  rel(L.geo, 1.25e-5, 0.01, 'stellar leak');
  near(L.thP / MAS, 100, 0.01, 'Earth at 10 pc is 100 mas out');
  assert.ok((REARTH / RSUN) ** 2 > C, 'the planet is fainter than its area ratio in the infrared');
});

test('closed forms for every arrangement: small stars and small errors', () => {
  const th = RSUN / (10 * PC), B2 = 20;
  for (const k of ['bracewell', 'line', 'xarray']) {
    rel(leakage(array(k, B2), lam, th), smallStarLeak(k, B2, lam, th), 2e-3, `star leak, ${k}`);
    rel(instrumentalNull(array(k, B2), lam, 1e-9, 0.001, 40000), instrumentalLeak(k, lam, 1e-9, 0.001), 0.04, `instrumental, ${k}`);
  }
});
