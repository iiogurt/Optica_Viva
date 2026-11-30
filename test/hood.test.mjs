// Lens hoods: wall intersections, the closed form for a cylinder, the longest hood that clears the
// picture, and petal against round hoods.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { lensOf, maxLength, makeHood, roundLimit, litShare, fieldShare, cylinderLit, discPoints, wallHit } from '../js/lib/hood.js';

const near = (a, b, tol, msg) => assert.ok(Math.abs(a - b) <= tol, `${msg}: got ${a}, expected ${b} ± ${tol}`);
const D = Math.PI / 180;

test('a ray meets a cylindrical or conical wall where the quadratic says', () => {
  near(wallHit(0, 0, 0.5, 0, 10, 0), 20, 1e-12, 'axis point, slope ½, radius 10');
  near(wallHit(3, 0, 0.5, 0, 10, Math.tan(10 * D)), 7 / (0.5 - Math.tan(10 * D)), 1e-12, 'flared wall');
  assert.equal(wallHit(0, 0, 0.1, 0, 10, 0.2), Infinity, 'a wall flaring faster than the ray is never met');
});

test('the lit share of the front glass matches the closed form for a cylinder', () => {
  const lens = { a: 20, R0: 23 }, hood = { R0: 23, tb: 0, L: () => 30 }, P = discPoints(20, 40000);
  for (const a of [10, 25, 40, 55]) near(litShare(lens, hood, a * D, 0.7, P), cylinderLit(20, 23, 30, a * D), 4e-3, `α = ${a}°`);
  assert.equal(litShare(lens, null, 80 * D, 0), 1, 'no hood: always lit');
});

test('the longest round hood follows L = (R₀ − a)/(tan θ_diag − tan β) and keeps the corners clear', () => {
  for (const [f, flare] of [[50, 0], [50, 10], [24, 5], [100, 3]]) {
    const lens = lensOf({ f, N: 2, fmt: 'ff', e: 20, flare }), t = Math.hypot(18, 12) / f, a = lens.rp + lens.e * t;
    const Lm = Math.min(...maxLength(lens, 360)), want = (lens.R0 - a) / (t - lens.tb);
    near(Lm, want, 0.01 * want + 0.05, `f = ${f}, β = ${flare}°`);
    near(roundLimit(lens), want, 1e-9, 'roundLimit is the rule');
    const corner = [18 / f, 12 / f];
    near(fieldShare(lens, makeHood(lens, 'round', Lm * 0.995), ...corner), 1, 1e-12, 'clear just below the limit');
    assert.ok(fieldShare(lens, makeHood(lens, 'round', Lm * 1.5), ...corner) < 1, 'cut above it');
  }
});

test('a petal hood never cuts the picture, is long at the sides and shades more than the round hood that fits', () => {
  const lens = lensOf({ f: 50, N: 2, fmt: 'ff', e: 20, flare: 10 }), Lm = maxLength(lens), petal = makeHood(lens, 'petal', 40, Lm), round = makeHood(lens, 'round', Math.min(...Lm), Lm);
  for (const [x, y] of [[18, 12], [-18, 12], [18, 0], [0, -12], [9, 6]]) near(fieldShare(lens, petal, x / 50, y / 50), 1, 1e-12, `frame point ${x}, ${y}`);
  assert.ok(petal.Lmax > 2.5 * petal.Lmin, 'petals');
  for (const a of [30, 45, 60]) assert.ok(litShare(lens, petal, a * D, 0) <= litShare(lens, round, a * D, 0), `no worse at ${a}°`);
  for (const a of [45, 60]) assert.ok(litShare(lens, petal, a * D, 0) < litShare(lens, round, a * D, 0) - 0.05, `clearly better at ${a}°`);
});

test('no limit once the hood flares at least as fast as the corner rays leave', () => {
  const lens = lensOf({ f: 200, N: 2.8, fmt: 'ff', e: 10, flare: 10 });
  assert.equal(roundLimit(lens), Infinity);
  assert.equal(Math.min(...maxLength(lens)), Infinity, 'no traced ray meets the wall either');
  near(fieldShare(lens, makeHood(lens, 'round', 300), 18 / 200, 12 / 200), 1, 1e-12, 'even a 300 mm hood clears the corners');
});
