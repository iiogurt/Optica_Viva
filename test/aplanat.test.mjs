// Aspheres and the sine condition: exact traces through conic singlets, Conrady's OSC against traced
// coma, and the aplanatic points of a sphere.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { SYSTEMS, LAM, zone, osc, sagittalComa, spot, aplanaticSphere } from '../js/lib/aplanat.js';
import { paraxial } from '../js/lib/raytrace.js';

const near = (a, b, tol, msg) => assert.ok(Math.abs(a - b) <= tol, `${msg}: got ${a}, expected ${b} ± ${tol}`);

test('all three lenses have f = 100 mm; the hyperbola k = −n² has no spherical aberration at all', () => {
  for (const k of Object.keys(SYSTEMS)) near(paraxial(SYSTEMS[k], LAM).efl, 100, 0.01, `f of ${k}`);
  for (const h of [5, 12, 20]) near(zone(SYSTEMS.hyp, h).LA, 0, 1e-9, `hyperbola, zone ${h}`);
  near(zone(SYSTEMS.pcx, 20).LA, -4.533, 0.01, 'plano-convex at the rim (mm)');
});

test('the conic removes spherical aberration, not coma: the flat-first sphere and hyperbola have similar coma', () => {
  const half = (L) => { const par = paraxial(L, LAM), hp = par.efl * Math.tan((0.5 * Math.PI) / 180); return sagittalComa(L, 0.5, 0.5, par) / hp; };
  near(half(SYSTEMS.pcxr) / half(SYSTEMS.hyp), 1, 0.15, 'flat-first sphere ≈ hyperbola');
  assert.ok(Math.abs(half(SYSTEMS.pcx)) * 5 < Math.abs(half(SYSTEMS.hyp)), 'the curved-first sphere has far less coma');
  near(zone(SYSTEMS.pcxr, 20).LA, -18.6, 0.05, 'flat-first sphere: much more spherical aberration');
});

test('OSC equals the traced sagittal coma per image height when there is no spherical aberration', () => {
  const L = SYSTEMS.hyp, par = paraxial(L, LAM);
  for (const [rho, th] of [[0.5, 0.5], [1, 0.5], [1, 0.2]]) {
    const hp = par.efl * Math.tan((th * Math.PI) / 180);
    near(sagittalComa(L, rho, th, par) / hp, osc(L, 20 * rho, par), 2e-4 * Math.abs(osc(L, 20 * rho, par)) + 1e-6, `ρ ${rho}, θ ${th}°`);
  }
  near(osc(L, 20, par), 0.0561, 5e-4, 'the hyperbola offends the sine condition by 5.6 % at the rim');
  { const hp = par.efl * Math.tan((5 * Math.PI) / 180); near(sagittalComa(L, 1, 5, par) / (osc(L, 20, par) * hp), 1, 0.015, 'within 1.5 % at 5°'); }
  // with spherical aberration the relation is first-order only: within 5 % at half aperture
  const P = SYSTEMS.pcx, pp = paraxial(P, LAM), hp = pp.efl * Math.tan((0.5 * Math.PI) / 180);
  near(sagittalComa(P, 0.5, 0.5, pp) / hp / osc(P, 10, pp), 1, 0.06, 'plano-convex, half aperture');
});

test('the bent lens with one conic: spherical aberration within ±15 µm and OSC within 10⁻⁴ over the pupil', () => {
  const L = SYSTEMS.apl;
  for (let h = 1; h <= 20; h += 1) { const z = zone(L, h); assert.ok(Math.abs(z.LA) < 0.015, `LA at ${h}: ${z.LA}`); assert.ok(Math.abs(osc(L, h)) < 1e-4, `OSC at ${h}`); }
  // its bending is close to the thin-lens coma-free shape factor (2n + 1)(n − 1)/(n + 1)
  const [s1, s2] = L.surfaces, q = (s2.R + s1.R) / (s2.R - s1.R);
  near(q, 0.805, 0.002, 'shape factor');
  // coma gone: its spot at 0.5° is far smaller than the hyperbola's
  assert.ok(spot(L, 0.5, { n: 15 }).rms * 20 < spot(SYSTEMS.hyp, 0.5, { n: 15 }).rms, 'aplanat spot ≪ hyperbola spot off-axis');
  assert.ok(spot(SYSTEMS.hyp, 0, { n: 15 }).rms < 1e-6, 'the hyperbola is perfect on the axis');
});

test('the aplanatic points of a sphere: image at nR for every ray, n sin u / sin u′ = n²', () => {
  for (const n of [1.5, 1.8]) {
    const R = 10, res = aplanaticSphere(R, n, [0.05, 0.3, 0.6, 0.9].map((u) => u / n * 1.2));
    for (const q of res) { assert.ok(q.ok); near(q.z, -n * R, 1e-9, `image of ray u = ${q.u}`); near((n * Math.sin(q.u)) / Math.sin(q.up), n * n, 1e-9, 'sine condition, m = n²'); }
  }
});
