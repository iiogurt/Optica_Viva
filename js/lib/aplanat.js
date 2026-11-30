// Aspheres and the Abbe sine condition. Four singlets of N-BK7 with f = 100 mm at f/2.5: a plano-
// convex lens curved side first and the same lens flat side first (spherical, with spherical
// aberration; the flat-first one with strong coma); a plano-hyperbolic lens, flat first (the
// hyperbola k = −n² focuses a parallel beam perfectly on the axis, yet its coma is that of the
// flat-first sphere: a conic at the stop removes spherical aberration but leaves coma alone); and a
// lens bent for no coma with one conic surface for no spherical aberration (aplanatic to third
// order). Everything is traced exactly with js/lib/raytrace.js.
//
// For an object at infinity the sine condition asks every zone of height h to have the same focal
// length, h/sin U′ = f. Conrady's offence against it,
//   OSC = (h/sin U′)/f · (l′ − l′ₚ)/(L′ − l′ₚ) − 1,
// (l′ paraxial and L′ marginal image positions, l′ₚ the exit pupil) equals the sagittal coma divided
// by the image height for a small field; for a system free of spherical aberration exactly so.
import { trace, paraxial, aimRay, toPlane } from './raytrace.js';
import { index } from './glass.js';

export const LAM = 587.56;
const nd = index('N-BK7', LAM);
export const SYSTEMS = {
  pcx: { name: 'Sphere, curved side first', epd: 40, field: 5, surfaces: [{ R: 51.68, t: 8, glass: 'N-BK7', stop: true }, { R: Infinity, t: 100, glass: 'air' }] },
  pcxr: { name: 'Sphere, flat side first', epd: 40, field: 5, surfaces: [{ R: Infinity, t: 8, glass: 'N-BK7', stop: true }, { R: -51.68, t: 100, glass: 'air' }] },
  hyp: { name: 'Hyperbola, flat side first', epd: 40, field: 5, surfaces: [{ R: Infinity, t: 8, glass: 'N-BK7', stop: true }, { R: -(nd - 1) * 100, k: -nd * nd, t: 100, glass: 'air' }] },
  // solved for this project (Nelder–Mead on the zonal spherical aberration and OSC, f = 100 mm): the
  // bending removes coma, the conic on the first surface spherical aberration
  apl: { name: 'Bent, one conic: aplanatic', epd: 40, field: 5, surfaces: [{ R: 56.990377180200625, k: -0.7344353770461813, t: 8, glass: 'N-BK7', stop: true }, { R: -528.1000478095623, t: 100, glass: 'air' }] },
};

// A ray parallel to the axis at height h: its slope sin U′ after the lens and where it crosses the
// axis (z, from the first vertex); LA = L′ − l′ (longitudinal spherical aberration).
export function zone(lens, h, par = paraxial(lens, LAM)) {
  const r = trace(lens, LAM, [0, h, -20], [0, 0, 1], { clip: false });
  if (!r.ok) return null;
  const t = -r.p[1] / r.d[1], L = r.p[2] + t * r.d[2];
  return { sinU: -r.d[1], L, LA: L - par.zImage };
}
// Conrady's offence against the sine condition for the zone h.
export function osc(lens, h, par = paraxial(lens, LAM)) {
  const z = zone(lens, h, par);
  return z ? (h / z.sinU / par.efl) * ((par.zImage - par.zXP) / (z.L - par.zXP)) - 1 : NaN;
}
// Traced sagittal coma (mm) of the zone ρ (fraction of the pupil) at a small field angle θ (degrees):
// the sagittal rays' height on the paraxial image plane minus the chief ray's.
export function sagittalComa(lens, rho, th, par = paraxial(lens, LAM)) {
  const y = (px) => { const a = aimRay(lens, LAM, th, px, 0, par); const r = trace(lens, LAM, a.p, a.d, { clip: false }); return toPlane(r, par.zImage)[1]; };
  return y(rho) - y(0);
}

// A spot diagram at field angle θ on the plane z (default: the paraxial image), rays on a square grid
// inside the pupil (radius ρmax), relative to the chief ray. Returns points in µm and their rms.
export function spot(lens, th, { rhoMax = 1, n = 21, z, par = paraxial(lens, LAM) } = {}) {
  const zp = z ?? par.zImage, a0 = aimRay(lens, LAM, th, 0, 0, par), c = toPlane(trace(lens, LAM, a0.p, a0.d, { clip: false }), zp);
  const pts = [];
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const px = (2 * i) / (n - 1) - 1, py = (2 * j) / (n - 1) - 1;
    if (px * px + py * py > 1) continue;
    const a = aimRay(lens, LAM, th, px * rhoMax, py * rhoMax, par);
    if (!a) continue;
    const r = trace(lens, LAM, a.p, a.d, { clip: false });
    if (!r.ok) continue;
    const q = toPlane(r, zp);
    pts.push([(q[0] - c[0]) * 1000, (q[1] - c[1]) * 1000]);
  }
  const mx = pts.reduce((s, p) => s + p[0], 0) / pts.length, my = pts.reduce((s, p) => s + p[1], 0) / pts.length;
  const rms = Math.sqrt(pts.reduce((s, p) => s + (p[0] - mx) ** 2 + (p[1] - my) ** 2, 0) / pts.length);
  return { pts, rms };
}
// The axial focus that minimises the rms spot on the axis (golden-section search around the paraxial image).
export function bestFocus(lens, rhoMax = 1, par = paraxial(lens, LAM)) {
  let a = par.zImage - 20, b = par.zImage + 1;
  const g = (Math.sqrt(5) - 1) / 2, f = (z) => spot(lens, 0, { rhoMax, n: 15, z, par }).rms;
  let c = b - g * (b - a), d = a + g * (b - a);
  for (let i = 0; i < 30; i++) { if (f(c) < f(d)) b = d; else a = c; c = b - g * (b - a); d = a + g * (b - a); }
  return 0.5 * (a + b);
}

// The aplanatic points of a sphere (radius R, index n inside): rays from the point at distance R/n
// from the centre inside the glass leave the sphere as if from the point at distance nR, with no
// spherical aberration and the sine condition fulfilled (n sin u / sin u′ is the same for every ray,
// equal to n²). Traced in two dimensions: returns per ray the internal angle u, external angle u′ and
// where the backward extension of the outgoing ray crosses the axis.
export function aplanaticSphere(R, n, us) {
  return us.map((u) => {
    // from P = (0, −R/n) (z, then y) along direction (cos u, sin u) to the circle |x| = R
    const pz = -R / n, dz = Math.cos(u), dy = Math.sin(u), b = pz * dz, cq = pz * pz - R * R, t = -b + Math.sqrt(b * b - cq);
    const qz = pz + t * dz, qy = t * dy, nz = qz / R, ny = qy / R; // outward normal
    const ci = dz * nz + dy * ny, mu = n, k = 1 - mu * mu * (1 - ci * ci);
    if (k < 0) return { u, ok: false };
    const f = Math.sqrt(k) - mu * ci, oz = mu * dz + f * nz, oy = mu * dy + f * ny; // refracted (into n = 1)
    const s = -qy / oy, zc = qz + s * oz; // axis crossing of the extended outgoing ray
    return { u, up: Math.atan2(oy, oz), z: zc, ok: true };
  });
}
