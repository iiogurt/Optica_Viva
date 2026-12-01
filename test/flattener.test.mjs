// Field flatteners on the Hubble Ritchey–Chrétien layout: the Petzval sum and its surface from traced
// foci, the flattener that cancels it, a flat plate that changes nothing, distortion against Seidel S_V,
// and the focal-length change against the thin-lens magnification.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { BASE, LAM, flattenerRadius, withFlattener, analyse, bestFlatFocus, flattenerLab } from '../js/lib/flattener.js';
import { paraxial, seidel, fieldCurves } from '../js/lib/raytrace.js';
import { index } from '../js/lib/glass.js';

const near = (a, b, tol, msg) => assert.ok(Math.abs(a - b) <= tol, `${msg}: got ${a}, expected ${b} ± ${tol}`);
const P0 = paraxial(BASE, LAM).petzval;

test('the flattener of strength k leaves the Petzval sum (1 − k)·P', () => {
  for (const k of [0.5, 1, 1.5]) for (const g of ['N-BK7', 'CaF2']) near(paraxial(withFlattener(BASE, { k, d: 10, tc: 6, glass: g }), LAM).petzval, (1 - k) * P0, 1e-12, `k = ${k}, ${g}`);
  near(flattenerRadius(BASE, 1, 'N-BK7'), -(index('N-BK7', LAM) - 1) / (index('N-BK7', LAM) * P0), 1e-9, 'radius');
});

test('the traced Petzval surface (3 z_s − z_t)/2 sags h²P/2 for the telescope and vanishes with the flattener', () => {
  const a = analyse(BASE), e = a.curves.at(-1);
  near(e.zp, -(e.h * e.h * P0) / 2, 0.01 * Math.abs((e.h * e.h * P0) / 2), 'telescope alone (1 %)');
  const b = analyse(withFlattener(BASE, { k: 1, d: 5, tc: 6 })), f = b.curves.at(-1);
  assert.ok(Math.abs(f.zp) < 0.03 * Math.abs(e.zp), `flattened: ${f.zp} against ${e.zp}`);
});

test('a flat plate (k = 0) changes neither the focal length nor the blur; the flattener cuts the edge blur below the Airy radius', () => {
  const r0 = flattenerLab({ k: 0, d: 10 });
  near(r0.plate, 0, 1e-12, 'focal length');
  r0.with.rings.forEach((q, i) => near(q.rms, r0.without.rings[i].rms, 0.02 * r0.without.rings[i].rms + 0.05, `ring ${i}`));
  const r1 = flattenerLab({ k: 1, d: 5 });
  assert.ok(r0.without.rings.at(-1).rms > 3 * r1.airy, 'telescope alone: edge blur several Airy radii');
  assert.ok(r1.with.rings.at(-1).rms < r1.airy / 2, `flattened (green): ${r1.with.rings.at(-1).rms}`);
});

test('the distortion it adds matches Seidel S_V and hardly depends on the distance; the focal length follows the thin-lens magnification', () => {
  for (const d of [3, 10, 30]) {
    const L = withFlattener(BASE, { k: 1, d, tc: 6 }), par = paraxial(L, LAM);
    // third-order distortion S_V/(2 n′u′) over the image height (u′ of the marginal ray), checked at
    // half the field where fifth-order terms are small (at the full ±0.1° they add about 9 %)
    const half = { ...L, field: BASE.field / 2 }, sh = seidel(half, LAM), tr = fieldCurves(half, LAM, 3).at(-1).dist;
    const pred = (sh.total.SV / (2 * sh.nImage * sh.uImage)) / (par.efl * Math.tan((half.field * Math.PI) / 180)) * 100;
    near(tr, pred, 0.04 * Math.abs(pred), `d = ${d}: traced ${tr} % against Seidel ${pred} %`);
    // a thin lens of focal length f_F a distance s in front of the image magnifies it by f_F/(f_F + s) (a converging beam: a virtual object)
    const fF = flattenerRadius(BASE, 1) / (index('N-BK7', LAM) - 1), s0 = d + 6, m = fF / (fF + s0);
    near(par.efl / paraxial(BASE, LAM).efl, m, 0.004, `d = ${d}: focal length`);
  }
});

test('the focus search moves its window when the minimum lies outside it', () => {
  const L = withFlattener(BASE, { k: 1.5, d: 40, tc: 6 }), z = bestFlatFocus(L, 1), z2 = bestFlatFocus(L, 12);
  near(z, z2, 0.05, 'same focus from a narrow and a wide window');
});
