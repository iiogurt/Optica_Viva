// Floating elements: finite-object aiming against the infinite-conjugate path, paraxial conjugates,
// the cam (zero at infinity, a local optimum), and the improvement over unit focusing.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { BASE, LAM, CAM, M_MAX, A_MAX, clearance, camShift, withFloat, magnification, imageZ, objectFor, aimFinite, rayBundle, spotAt, focusState, fieldFoci, H_IMG, floatingLab } from '../js/lib/floating.js';
import { paraxial, aimRay, trace, toPlane } from '../js/lib/raytrace.js';

const near = (a, b, tol, msg) => assert.ok(Math.abs(a - b) <= tol, `${msg}: got ${a}, expected ${b} ± ${tol}`);

test('paraxial conjugates: magnification, image distance and Newton’s x′ = f m', () => {
  const par = paraxial(BASE, LAM), f = par.efl;
  for (const m of [-0.1, -0.3, -0.5]) {
    const s = objectFor(BASE, m); near(magnification(BASE, s), m, 1e-12, `m ${m}`);
    near(imageZ(BASE, s) - par.zImage, -f * m, 1e-9, `Newton at m ${m}`);
  }
  near(imageZ(BASE, 1e12), par.zImage, 1e-6, 'infinity');
});

test('a very distant object traces like the infinite-conjugate path', () => {
  const par = paraxial(BASE, LAM), s = 1e7, th = 10, yo = -s * Math.tan((th * Math.PI) / 180);
  for (const [px, py] of [[0, 0], [0, 1], [0.7, -0.5]]) {
    const a = aimFinite(BASE, par, s, yo, px, py), b = aimRay(BASE, LAM, th, px, py, par);
    const ra = trace(BASE, LAM, a.p, a.d, { clip: false, zv: par.zv }), rb = trace(BASE, LAM, b.p, b.d, { clip: false, zv: par.zv });
    const pa = toPlane(ra, par.zImage), pb = toPlane(rb, par.zImage);
    near(pa[0], pb[0], 2e-4, `x ${px},${py}`); near(pa[1], pb[1], 2e-4, `y ${px},${py} (differs as 1/s)`);
  }
});

test('the cam: zero at infinity, monotonic, and a local optimum', () => {
  assert.equal(CAM[0], 0); assert.equal(camShift(0), 0);
  for (let i = 1; i < CAM.length; i++) assert.ok(CAM[i] > CAM[i - 1], 'monotonic');
  near(camShift(0.2), CAM[4], 1e-12, 'table point');
  // at 1:5, ±0.25 mm away from the cam is no better
  const cost = (a) => { const st = focusState('float', 0.2, { k: a / camShift(0.2), n: 6 }); return st.rmsTot; };
  const c0 = cost(camShift(0.2)); assert.ok(cost(camShift(0.2) - 0.25) >= c0 && cost(camShift(0.2) + 0.25) >= c0, 'local optimum');
  // the floating group only moves: total length of the lens is unchanged
  const L0 = BASE.surfaces.reduce((a, s) => a + s.t, 0), L1 = withFloat(3).surfaces.reduce((a, s) => a + s.t, 0); near(L1, L0, 1e-12, 'length');
});

test('the doublet stays clear of the diaphragm', () => {
  assert.ok(clearance(camShift(M_MAX)) >= 0.5, `clearance at the closest focus: ${clearance(camShift(M_MAX))}`);
  assert.ok(clearance(camShift(0.5)) < 0.5, 'the cam at 1:2 would collide (why the range stops at 1:2.5)');
  const st = focusState('float', M_MAX, { k: 1.3, n: 4 }); near(st.a, A_MAX, 1e-12, 'travel clamped'); assert.ok(st.limited && st.clear >= 0.5 - 1e-12, 'flagged and clear');
});

test('floating holds the correction that unit focusing loses', () => {
  const inf = focusState('unit', 0), U = focusState('unit', 0.2), F = focusState('float', 0.2);
  near(inf.rmsTot * 1000, 6.9, 0.3, 'infinity'); near(U.rmsTot * 1000, 44.6, 1.5, 'unit at 1:5'); near(F.rmsTot * 1000, 10.3, 0.5, 'floating at 1:5');
  // unit focusing: the tangential focus at the corner falls well in front of the sagittal one
  const fu = fieldFoci(U, 1), ff = fieldFoci(F, 1);
  assert.ok(fu.zs - fu.zt > 0.6 && ff.zs - ff.zt < 0.2, `astigmatism: unit ${fu.zs - fu.zt}, floating ${ff.zs - ff.zt}`);
  // and floating at infinity is unit focusing
  near(focusState('float', 0).rmsTot, inf.rmsTot, 1e-12, 'same at infinity');
});

test('spots are about their centroid; the lab result has what the page draws', () => {
  const par = paraxial(BASE, LAM), R = rayBundle(BASE, 1e6, -0.7 * H_IMG() * 1e6 / 99.5, 4, LAM, par), sp = spotAt(R, par.zImage);
  near(sp.pts.reduce((a, p) => a + p[0], 0), 0, 1e-9, 'centroid x'); near(sp.pts.reduce((a, p) => a + p[1], 0), 0, 1e-9, 'centroid y');
  const L = floatingLab({ m: 0.1 });
  assert.equal(L.fansU.length, 3); assert.equal(L.curvesF.length, 11); assert.ok(L.inf.rms > 0 && L.float.surfaces.length === BASE.surfaces.length);
});
