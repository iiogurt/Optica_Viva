// Dust on the sensor: the Poisson–Arago spot, the geometric shadow through the cone, conservation of
// the deficit, and the loss from dust on the front lens.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fresnelShadow, overlap, coneRadius, geometricShadow, shadowProfile, deficit, frontLoss, dustLab } from '../js/lib/dust.js';

const near = (a, b, tol, msg) => assert.ok(Math.abs(a - b) <= tol, `${msg}: got ${a}, expected ${b} ± ${tol}`);

test('the Fresnel shadow of an opaque disc has the Poisson–Arago spot: exactly the unobstructed intensity on the axis', () => {
  for (const [r, h] of [[10e-6, 1e-3], [30e-6, 1e-3], [100e-6, 2e-3]]) near(fresnelShadow(r, h, 550e-9, [0], 2000)[0], 1, 2e-3, `r = ${r}, h = ${h}`);
  // far inside the geometric shadow of a large disc (many Fresnel zones) it is dark, far outside bright
  const I = fresnelShadow(200e-6, 1e-3, 400e-9, [60e-6, 120e-6, 400e-6], 3000);
  assert.ok(I[0] < 0.1 && I[1] < 0.1, `dark inside: ${I}`); near(I[2], 1, 0.1, 'bright outside');
});

test('the geometric shadow: the cone radius, (r/ρc)² at the centre, and the deficit equals the speck\'s area', () => {
  near(coneRadius(1.5e-3, 16, 1.5), 1.5e-3 * Math.tan(Math.asin(1 / 48)), 1e-15, 'cone radius');
  near(2 * coneRadius(1.5e-3, 16) * 1e6, 62.5, 0.1, '62 µm at f/16 through 1.5 mm');
  const rc = coneRadius(1.5e-3, 16);
  near(1 - geometricShadow(25e-6, rc, 0), (25e-6 / rc) ** 2, 1e-12, 'centre darkening (r/ρc)²');
  assert.equal(geometricShadow(100e-6, rc, 0), 0, 'black when the speck is wider than the cone');
  near(overlap(1, 2, 0), Math.PI, 1e-12, 'inner disc'); near(overlap(1, 1, 2), 0, 1e-12, 'touching');
  const xs = Array.from({ length: 4000 }, (_, i) => (i * 300e-6) / 3999);
  for (const N of [2.8, 8, 22]) near(deficit(xs, shadowProfile({ r: 25e-6, h: 1.5e-3, N, diffraction: false }, xs)) / (Math.PI * 25e-6 ** 2), 1, 2e-3, `deficit = area at f/${N}`);
});

test('with diffraction the spots keep their deficit; a speck wider than the cone no longer casts a black core', () => {
  const xs = Array.from({ length: 400 }, (_, i) => (i * 300e-6) / 399), r = 25e-6, h = 1.5e-3;
  for (const N of [8, 16, 22]) near(deficit(xs, shadowProfile({ r, h, N, NR: 1000, rMax: 700e-6 }, xs)) / (Math.PI * r * r), 1, 0.05, `deficit at f/${N}`);
  // at f/22 the 50 µm speck is wider than the cone: geometrically black, with diffraction about 20 %
  near(Math.min(...shadowProfile({ r, h, N: 22, diffraction: false }, xs)), 0, 1e-12, 'geometric core black');
  near(Math.min(...shadowProfile({ r, h, N: 22, NR: 1000, rMax: 700e-6 }, xs)), 0.2, 0.03, 'diffracted light fills it');
  const L = dustLab({ rs: [10e-6, 100e-6], h: 1.5e-3, N: 16, diffraction: true });
  assert.ok(Math.min(...L.T[1]) < 0.05 && Math.min(...L.T[0]) > 0.8, 'big specks black, small ones faint');
});

test('dust on the front lens: its share of the pupil', () => {
  near(frontLoss(25e-6, 50e-3, 2), (25e-6 / 12.5e-3) ** 2, 1e-18, 'A/A_pupil'); near(100 * frontLoss(25e-6, 50e-3, 2), 4e-4, 1e-9, '0.0004 %');
});
