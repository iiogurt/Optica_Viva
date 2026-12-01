// Field flatteners. A lens close to the image meets the marginal ray at a small height y, so the power,
// spherical aberration, coma, astigmatism and lateral colour it adds are small (each proportional to y,
// i.e. to its distance from the image), while its Petzval contribution φ/n does not depend on where it
// stands: a lens there of the right power cancels the Petzval curvature of the rest (negative here,
// because this telescope's Petzval sum is positive). It adds distortion S_V = (Ā/A)·S_IV whatever its
// distance. The system: a hypothetical flattener on the Hubble Ritchey–Chrétien layout (aplanatic, its
// field curved mostly by the Petzval sum) over a wide field of ±0.1°, traced exactly with
// js/lib/raytrace.js. (Hubble itself carries no such lens.)
import { LENSES, trace, paraxial, aimRay, toPlane, fieldCurves, seidel } from './raytrace.js';
import { index } from './glass.js';

export const LAMS = [486.13, 587.56, 656.27];
export const LAM = 587.56;
export const BASE = { ...LENSES.hubble, name: 'Ritchey–Chrétien, Hubble layout, ±0.1° field', field: 0.1 };

// Thin-lens Petzval contribution of one refracting surface, (n′ − n)/(n n′ R), summed: paraxial().petzval.
// A plano-concave flattener (curved side first, then flat) contributes (n − 1)/(n R₁).
// k = 1 cancels the base's Petzval sum exactly; k = 0 leaves a flat plate of the same thickness.
export function flattenerRadius(base, k, glass = 'N-BK7') {
  if (!k) return Infinity;
  const n = index(glass, LAM), P = paraxial(base, LAM).petzval;
  return -(n - 1) / (n * k * P);
}

// The base with a flattener of thickness tc (mm) whose flat rear face stands d (mm) before the base's
// paraxial image. The last air gap after it is the new back focal distance (paraxial).
export function withFlattener(base, { k = 1, d = 10, tc = 4, glass = 'N-BK7' } = {}) {
  const par = paraxial(base, LAM), S = base.surfaces.map((s) => ({ ...s })), last = S[S.length - 1];
  // the base's last gap runs to its image (bfl measured along the beam: positive after 0 or 2 mirrors)
  last.t = par.bfl - tc - d;
  S.push({ R: flattenerRadius(base, k, glass), t: tc, glass }, { R: Infinity, t: d, glass: 'air' });
  const lens = { ...base, name: `${base.name} + flattener`, surfaces: S };
  S[S.length - 1].t = paraxial(lens, LAM).bfl;
  return lens;
}

// Field angles (degrees) of equal-area rings over the field, for averaging over the image.
export const RINGS = [0, 0.35, 0.5, 0.61, 0.71, 0.79, 0.87, 0.94, 1];

// Spot on the plane z at field angle th: points relative to the chief ray of the d line (µm),
// for the given wavelengths; rms about the centroid of all of them.
export function spotAt(lens, th, z, { n = 11, lams = [LAM], pars } = {}) {
  pars = pars || lams.map((l) => paraxial(lens, l));
  const parD = paraxial(lens, LAM), a0 = aimRay(lens, LAM, th, 0, 0, parD), r0 = trace(lens, LAM, a0.p, a0.d, { clip: false });
  const c = toPlane(r0, z), pts = [];
  lams.forEach((lam, li) => {
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
      const px = (2 * i) / (n - 1) - 1, py = (2 * j) / (n - 1) - 1;
      if (px * px + py * py > 1) continue;
      const a = aimRay(lens, lam, th, px, py, pars[li]);
      if (!a) continue;
      const r = trace(lens, lam, a.p, a.d, { clip: false });
      if (!r.ok) continue;
      const q = toPlane(r, z);
      pts.push([(q[0] - c[0]) * 1000, (q[1] - c[1]) * 1000, li]);
    }
  });
  const mx = pts.reduce((s, p) => s + p[0], 0) / pts.length, my = pts.reduce((s, p) => s + p[1], 0) / pts.length;
  return { pts, rms: Math.sqrt(pts.reduce((s, p) => s + (p[0] - mx) ** 2 + (p[1] - my) ** 2, 0) / pts.length), cx: mx, cy: my };
}

// The flat sensor position that minimises the rms spot averaged over the field (equal-area rings,
// d line), by golden-section search over ±w mm about the paraxial image.
// The search window is centred on the paraxial image; if the minimum lands on its edge the window is
// moved there and the search repeated.
export function bestFlatFocus(lens, w = 4) {
  const par = paraxial(lens, LAM);
  const f = (z) => RINGS.reduce((s, r) => s + spotAt(lens, lens.field * r, z, { n: 9 }).rms ** 2, 0) / RINGS.length;
  let z0 = par.zImage;
  for (let pass = 0; pass < 12; pass++) {
    let a = z0 - w, b = z0 + w;
    const g = (Math.sqrt(5) - 1) / 2;
    let c = b - g * (b - a), e = a + g * (b - a), fc = f(c), fe = f(e);
    for (let i = 0; i < 34; i++) {
      if (fc < fe) { b = e; e = c; fe = fc; c = b - g * (b - a); fc = f(c); } else { a = c; c = e; fc = fe; e = a + g * (b - a); fe = f(e); }
    }
    const z = 0.5 * (a + b);
    if (Math.abs(z - z0) < 0.98 * w) return z;
    z0 = z;
  }
  return z0;
}

// Everything the page shows for one system: first-order data, the Petzval sum, Seidel sums, field
// curves (with the Petzval surface z_P = (3 z_s − z_t)/2 of third order), the best flat focus and the
// spots there across the field, the rms of each ring, and the distortion at the edge of the field.
export function analyse(lens, { w = 4 } = {}) {
  const par = paraxial(lens, LAM), sd = seidel(lens, LAM).total, curves = fieldCurves(lens, LAM, 11);
  curves.forEach((c) => { c.zp = (3 * c.zs - c.zt) / 2; c.h = par.efl * Math.tan((c.theta * Math.PI) / 180); });
  const z = bestFlatFocus(lens, w), pars = LAMS.map((l) => paraxial(lens, l));
  const rings = RINGS.map((r) => ({ r, h: par.efl * Math.tan((lens.field * r * Math.PI) / 180), rms: spotAt(lens, lens.field * r, z, { n: 9 }).rms }));
  const spots = [0, 0.5, 0.75, 1].map((r) => ({ r, ...spotAt(lens, lens.field * r, z, { n: 13, lams: LAMS, pars }) }));
  const edge = curves[curves.length - 1];
  return { efl: par.efl, fnum: Math.abs(par.efl / lens.epd), petzval: par.petzval, seidel: sd, curves, zBest: z - par.zImage, rings, spots, dist: edge.dist, hMax: edge.h };
}

// Radius of the Airy disc's first dark ring (µm) at the d line.
export const airy = (fnum) => 1.22 * LAM * 1e-3 * fnum;

// The flattened system, with the telescope alone (computed once and kept) for comparison.
let plain = null;
export function flattenerLab({ k = 1, d = 10, glass = 'N-BK7' }) {
  plain = plain || analyse(BASE);
  const F = withFlattener(BASE, { k, d, glass, tc: 6 });
  const flat = analyse(F);
  return { without: plain, with: flat, Rf: flattenerRadius(BASE, k, glass), airy: airy(plain.fnum), plate: flat.efl / plain.efl - 1 };
}
