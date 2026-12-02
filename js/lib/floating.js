// Floating elements. A lens corrected for distant objects loses its correction at close range when it
// is focused by moving it as a whole (unit focusing): the rays meet its surfaces at other heights and
// angles. Moving one group by a different amount while focusing restores much of it.
//
// The page uses the Double-Gauss f/3, 100 mm of the ray tracer, traced exactly from a finite object.
// Its rear cemented doublet (surfaces 6–8) is the floating group: it moves towards the stop by a(m)
// (the air space after the stop shrinks by a, the one after the doublet grows by a), while the whole
// lens moves away from the sensor to focus. a(m) was solved for this project (golden-section search,
// d line) to minimise the mean square spot radius at 0, 0.7 and 1 of the full field on one common image
// plane; two independent spaces gave nearly the same result (10.2 against 10.3 µm at 1:5), so one
// moving group is enough.
import { LENSES, trace, paraxial, paraxialMatrix, vertices, stopIndex } from './raytrace.js';

export const LAM = 587.56;
export const BASE = LENSES['double-gauss'];
export const GAP_A = 5, GAP_B = 8; // the air spaces before and after the floating doublet
export const FLOAT = [6, 7, 8]; // its surfaces
// a (mm) at magnifications |m| = 0, 0.05, …, 0.5
export const CAM = [0, 0.636, 1.315, 2.072, 2.892, 3.765, 4.683, 5.645, 6.647, 7.685, 8.755];
export const M_MAX = 0.4, S_INF = 1e6; // the slider's 0 is an object 1 km away
// The doublet's front surface is concave towards the stop, so its rim (clear radius 13.8 mm, sag
// 4.0 mm) reaches the stop's plane long before its vertex does: the travel is limited so that at least
// 0.5 mm stays between that rim and the stop (8.7 mm at 1 : 2 would already collide).
export const RIM_SAG = 4.045, MIN_CLEAR = 0.5;
export const A_MAX = BASE.surfaces[GAP_A].t - RIM_SAG - MIN_CLEAR;
export const clearance = (a) => BASE.surfaces[GAP_A].t - a - RIM_SAG;

export function camShift(mAbs) {
  const x = Math.min(CAM.length - 1, Math.max(0, mAbs / 0.05)), i = Math.min(CAM.length - 2, Math.floor(x)), f = x - i;
  return CAM[i] * (1 - f) + CAM[i + 1] * f;
}

export const withFloat = (a, lens = BASE) => ({ ...lens, surfaces: lens.surfaces.map((s, i) => (i === GAP_A ? { ...s, t: s.t - a } : i === GAP_B ? { ...s, t: s.t + a } : s)) });

// Paraxial conjugates of an object s mm before the first vertex: magnification and image position.
const sysM = (lens, lam) => paraxialMatrix(lens, lam, 0, lens.surfaces.length);
export function magnification(lens, s, lam = LAM) { const M = sysM(lens, lam); return 1 / (M[2] * s + M[3]); }
export function imageZ(lens, s, lam = LAM) { const M = sysM(lens, lam), zv = vertices(lens); return zv[zv.length - 1] - (M[0] * s + M[1]) / (M[2] * s + M[3]); }
export function objectFor(lens, m, lam = LAM) { if (m === 0) return S_INF; const M = sysM(lens, lam); return (1 / m - M[3]) / M[2]; }

// Ray from the object point (0, yo, −s) aimed at the point (px, py) of the stop (in units of its radius).
function stopHit(lens, zv, p, d, lam) {
  const si = stopIndex(lens), r = trace({ ...lens, surfaces: lens.surfaces.slice(0, si + 1) }, lam, p, d, { clip: false, zv: zv.slice(0, si + 1) });
  return r.ok ? r.p : null;
}
export function aimFinite(lens, par, s, yo, px, py, lam = LAM) {
  const P = [0, yo, -s], tx = px * par.stopR, ty = py * par.stopR, dir = (a, b) => { const n = Math.hypot(a, b, 1); return [a / n, b / n, 1 / n]; };
  let ux = (px * lens.epd) / 2 / (s + par.zEP), uy = ((py * lens.epd) / 2 - yo) / (s + par.zEP);
  for (let it = 0; it < 12; it++) {
    const q = stopHit(lens, par.zv, P, dir(ux, uy), lam); if (!q) return null;
    const ex = q[0] - tx, ey = q[1] - ty; if (Math.hypot(ex, ey) < 1e-10) break;
    const h = 1e-7, qx = stopHit(lens, par.zv, P, dir(ux + h, uy), lam), qy = stopHit(lens, par.zv, P, dir(ux, uy + h), lam); if (!qx || !qy) return null;
    const a = (qx[0] - q[0]) / h, b = (qy[0] - q[0]) / h, c = (qx[1] - q[1]) / h, e = (qy[1] - q[1]) / h, det = a * e - b * c;
    ux -= (e * ex - b * ey) / det; uy -= (-c * ex + a * ey) / det;
  }
  return { p: P, d: dir(ux, uy) };
}

// Rays through a square grid over the full (unvignetted) pupil from one object point.
export function rayBundle(lens, s, yo, n = 8, lam = LAM, par = paraxial(lens, lam)) {
  const out = [];
  for (let i = -n; i <= n; i++) for (let j = -n; j <= n; j++) {
    const px = i / n, py = j / n; if (px * px + py * py > 1) continue;
    const a = aimFinite(lens, par, s, yo, px, py, lam); if (!a) continue;
    const r = trace(lens, lam, a.p, a.d, { clip: false, zv: par.zv }); if (r.ok) out.push(r);
  }
  return out;
}
// Points on the plane z, about their centroid, and their rms radius.
export function spotAt(rays, z) {
  const pts = rays.map((r) => { const t = (z - r.p[2]) / r.d[2]; return [r.p[0] + t * r.d[0], r.p[1] + t * r.d[1]]; });
  let cx = 0, cy = 0; for (const p of pts) { cx += p[0]; cy += p[1]; } cx /= pts.length; cy /= pts.length;
  let v = 0; for (const p of pts) v += (p[0] - cx) ** 2 + (p[1] - cy) ** 2;
  return { pts: pts.map((p) => [p[0] - cx, p[1] - cy]), rms: Math.sqrt(v / pts.length), cy };
}
const golden = (f, a, b, n = 50) => { for (let i = 0; i < n; i++) { const c = b - (b - a) / 1.618, d = a + (b - a) / 1.618; if (f(c) < f(d)) b = d; else a = c; } return (a + b) / 2; };

export const FIELDS = [0, 0.7, 1];
// Image height of the full field: the lens's field angle at infinity.
export const H_IMG = () => paraxial(BASE, LAM).efl * Math.tan((BASE.field * Math.PI) / 180);

// One focusing state: mode 'unit' (a = 0) or 'float' (a from the cam), at magnification |m|.
// Object heights are chosen so that the images fall at the same heights as at infinity. All fields
// share one image plane, the one with the least mean square spot radius; each field's own best focus
// is reported too (its distance from that plane is the field curvature).
export function focusState(mode, mAbs, { n = 8, lam = LAM, k = 1 } = {}) {
  const a = mode === 'float' ? Math.min(A_MAX, k * camShift(mAbs)) : 0, lens = withFloat(a), par = paraxial(lens, lam);
  const m = -mAbs, s = objectFor(lens, m, lam), mm = mAbs === 0 ? magnification(lens, s, lam) : m, h = H_IMG();
  const bundles = FIELDS.map((f) => rayBundle(lens, s, (f * h) / mm, n, lam, par));
  const z0 = imageZ(lens, s, lam), cost = (z) => bundles.reduce((acc, R) => acc + spotAt(R, z).rms ** 2, 0);
  const z = golden(cost, z0 - 4, z0 + 4);
  const fields = bundles.map((R) => { const own = golden((zz) => spotAt(R, zz).rms, z - 4, z + 4); const sp = spotAt(R, z); return { rms: sp.rms, pts: sp.pts, own: spotAt(R, own).rms, dz: own - z }; });
  const zv = vertices(lens);
  return { mode, mAbs, a, limited: mode === 'float' && k * camShift(mAbs) > A_MAX, clear: clearance(a), s, z, ext: z - zv[zv.length - 1], rmsTot: Math.sqrt(cost(z) / FIELDS.length), fields, lens };
}

// Meridional ray fans for the drawing: paths from the object (clipped near the lens) to the image plane.
export function fans(state, k = 5, lam = LAM) {
  const lens = state.lens, par = paraxial(lens, lam), h = H_IMG(), mm = state.mAbs === 0 ? magnification(lens, state.s, lam) : -state.mAbs;
  return FIELDS.map((f) => {
    const out = [];
    for (let i = 0; i < k; i++) {
      const py = -1 + (2 * i) / (k - 1), a = aimFinite(lens, par, state.s, (f * h) / mm, 0, py, lam); if (!a) continue;
      const r = trace(lens, lam, a.p, a.d, { clip: false, zv: par.zv, path: true }); if (!r.ok) continue;
      const t = (state.z - r.p[2]) / r.d[2], end = [r.p[0] + t * r.d[0], r.p[1] + t * r.d[1], state.z];
      const first = r.path[1], back = 30, d0 = a.d; // start 30 mm before the first surface along the ray
      out.push([[first[0] - back * d0[0], first[1] - back * d0[1], first[2] - back * d0[2]], ...r.path.slice(1), end]);
    }
    return out;
  });
}

// Tangential and sagittal foci of the field point at image height f·H (small fans about the chief
// ray, as raytrace.js's astigFoci does at infinity), as distances from the plane z.
export function fieldFoci(state, f, lam = LAM, delta = 0.02) {
  const lens = state.lens, par = paraxial(lens, lam), mm = state.mAbs === 0 ? magnification(lens, state.s, lam) : -state.mAbs, yo = (f * H_IMG()) / mm;
  const go = (px, py) => { const a = aimFinite(lens, par, state.s, yo, px, py, lam); if (!a) return null; const r = trace(lens, lam, a.p, a.d, { clip: false, zv: par.zv }); return r.ok ? r : null; };
  const t1 = go(0, delta), t2 = go(0, -delta), s1 = go(delta, 0), s2 = go(-delta, 0);
  if (!t1 || !t2 || !s1 || !s2) return null;
  const ty1 = t1.d[1] / t1.d[2], ty2 = t2.d[1] / t2.d[2], zt = (t2.p[1] - ty2 * t2.p[2] - t1.p[1] + ty1 * t1.p[2]) / (ty1 - ty2);
  const sx1 = s1.d[0] / s1.d[2], sx2 = s2.d[0] / s2.d[2], zs = (s2.p[0] - sx2 * s2.p[2] - s1.p[0] + sx1 * s1.p[2]) / (sx1 - sx2);
  return { zt: zt - state.z, zs: zs - state.z };
}
export const CHART_FIELDS = Array.from({ length: 11 }, (_, i) => i / 10);

// Total rms spot radius against magnification for both modes (the chart).
export function sweep(ms = Array.from({ length: 9 }, (_, i) => i * 0.05), opts = {}) {
  return { ms, unit: ms.map((m) => focusState('unit', m, opts).rmsTot), float: ms.map((m) => focusState('float', m, opts).rmsTot) };
}

let INF = null; // the infinity state, once
// Everything the page draws, for the worker: unit focusing and the floating group moved by k times the
// designed cam, at magnification m.
export function floatingLab({ m, k = 1, sweep: wantSweep = false }) {
  const strip = (st) => ({ ...st, lens: undefined, surfaces: st.lens.surfaces.map((x) => ({ R: x.R, t: x.t, glass: x.glass, stop: !!x.stop })) });
  const U = focusState('unit', m), F = focusState('float', m, { k });
  const curves = (st) => CHART_FIELDS.map((f) => ({ f, ...(fieldFoci(st, f) || { zt: NaN, zs: NaN }) }));
  if (!INF) { const I = focusState('unit', 0); INF = { unit: I.ext, rms: I.rmsTot }; }
  return { unit: strip(U), float: strip(F), inf: INF, fansU: fans(U), fansF: fans(F), curvesU: curves(U), curvesF: curves(F), ...(wantSweep ? { sweep: sweep() } : {}) };
}
