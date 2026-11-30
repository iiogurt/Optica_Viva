// Lens hoods. A hood is a tube (cylindrical, or flared by an angle β) in front of the lens whose
// mouth is at height L(φ) above the front element: the same everywhere for a round hood, cut back
// towards the frame's corners for a petal hood. Light from a bright source outside the picture lights
// the front element where its rays clear the hood; that lit share drives flare and veiling glare. The
// hood must not cut the picture itself: every ray of every point of the frame that reaches the
// entrance pupil has to leave through the mouth.
//
// Geometry (mm): the front element is the disc |p| ≤ a in the plane z = 0, the hood's wall the
// surface r = R₀ + z·tan β, the entrance pupil a disc of radius f/2N at depth e behind the front
// element; rays are straight lines. A ray from a point P (z = 0) in the direction q per unit height
// meets the wall where |P + z q| = R₀ + z tan β (a quadratic in z); it is blocked if that happens
// below the mouth, z < L(φ) at the azimuth φ where it meets the wall.
export const FORMATS = { ff: { name: 'Full frame 36 × 24 mm', W: 36, H: 24 }, apsc: { name: 'APS-C 23.5 × 15.6 mm', W: 23.5, H: 15.6 }, mft: { name: 'Micro Four Thirds 17.3 × 13 mm', W: 17.3, H: 13 } };

// The first height z > 0 at which the ray P + z·(qx, qy) meets the wall; Infinity if it never does.
export function wallHit(px, py, qx, qy, R0, tb) {
  const A = qx * qx + qy * qy - tb * tb, B = 2 * (px * qx + py * qy - R0 * tb), C = px * px + py * py - R0 * R0;
  if (C >= 0) return 0; // starts on or outside the wall
  if (Math.abs(A) < 1e-15) return B > 0 ? -C / B : Infinity;
  const D = B * B - 4 * A * C;
  if (D < 0) return Infinity;
  const r1 = (-B - Math.sqrt(D)) / (2 * A), r2 = (-B + Math.sqrt(D)) / (2 * A), lo = Math.min(r1, r2), hi = Math.max(r1, r2);
  return lo > 0 ? lo : hi > 0 ? hi : Infinity;
}
// Does a ray from (px, py, 0) along q clear a hood { R0, tb, L(φ) }?
export function clears(hood, px, py, qx, qy) {
  if (!hood) return true;
  const z = wallHit(px, py, qx, qy, hood.R0, hood.tb);
  if (!Number.isFinite(z)) return true;
  return z >= hood.L(Math.atan2(py + z * qy, px + z * qx));
}

// The lens: focal length f, f-number N, format, entrance pupil depth e behind the front element.
// The front element is just large enough for the whole frame (plus 2 %), the hood's base `margin` mm wider.
export function lensOf({ f, N, fmt, e, flare = 0, margin = 3 }) {
  const F = FORMATS[fmt], rp = f / (2 * N), tDiag = Math.hypot(F.W, F.H) / 2 / f, a = (rp + e * tDiag) * 1.02;
  return { f, N, W: F.W, H: F.H, rp, e, a, R0: a + margin, tb: Math.tan((flare * Math.PI) / 180) };
}
// The rule for the longest round hood: L = (R₀ − a)/(tan θ_diag − tan β), with a = r_p + e tan θ_diag
// the beams' footprint on the front glass; no limit (Infinity) when the wall flares at least as fast
// as the corner rays leave.
export function roundLimit(lens) {
  const t = Math.hypot(lens.W, lens.H) / 2 / lens.f, a = lens.rp + lens.e * t;
  return lens.tb >= t ? Infinity : Math.max(0, (lens.R0 - a) / (t - lens.tb));
}
// Field directions on the frame's border (tangents per unit height), counter-clockwise.
export function frameBorder(lens, n = 160) {
  const { W, H, f } = lens, pts = [], per = 2 * (W + H);
  for (let i = 0; i < n; i++) {
    let s = (i / n) * per, x, y;
    if (s < W) { x = -W / 2 + s; y = -H / 2; } else if ((s -= W) < H) { x = W / 2; y = -H / 2 + s; } else if ((s -= H) < W) { x = W / 2 - s; y = H / 2; } else { s -= W; x = -W / 2; y = H / 2 - s; }
    pts.push([x / f, y / f]);
  }
  return pts;
}
// Image rays: from entrance-pupil points (depth e) towards the field direction t; at z = 0 they are at
// p + e·t, then go on with q = t.
const pupilRing = (rp, n = 48) => Array.from({ length: n }, (_, i) => [rp * Math.cos((2 * Math.PI * i) / n), rp * Math.sin((2 * Math.PI * i) / n)]);

// The longest hood that does not cut the picture, by azimuth: for every border direction and every
// point of the pupil's rim, where the ray meets the wall; per azimuth bin the lowest such height.
export function maxLength(lens, bins = 180) {
  const hood = { R0: lens.R0, tb: lens.tb }, Lm = new Float64Array(bins).fill(Infinity);
  for (const [tx, ty] of frameBorder(lens)) for (const [ux, uy] of pupilRing(lens.rp)) {
    const px = ux + lens.e * tx, py = uy + lens.e * ty, z = wallHit(px, py, tx, ty, hood.R0, hood.tb);
    if (!Number.isFinite(z)) continue;
    const phi = Math.atan2(py + z * ty, px + z * tx), b = Math.floor((((phi + 2 * Math.PI) % (2 * Math.PI)) / (2 * Math.PI)) * bins) % bins;
    if (z < Lm[b]) Lm[b] = z;
  }
  // bins no ray reached (between corners) take their neighbours' value
  for (let k = 0; k < 2; k++) for (let i = 0; i < bins; i++) if (!Number.isFinite(Lm[i])) Lm[i] = Math.min(Lm[(i + bins - 1) % bins], Lm[(i + 1) % bins]);
  return Lm;
}
// Hoods of length Lh. Round: Lh all round (it cuts the corners of the picture if Lh is longer than
// the shortest allowed length). Petal: cut back to the allowed length (the lowest within ±3 bins, a
// smooth cut just inside the limit) wherever that is shorter than Lh, so it never cuts the picture.
export function makeHood(lens, kind, Lh, Lm = maxLength(lens)) {
  if (kind === 'none') return null;
  const bins = Lm.length;
  if (kind === 'round') return { R0: lens.R0, tb: lens.tb, kind, L: () => Lh, Lmin: Lh, Lmax: Lh };
  const w = 3, Lp = Array.from(Lm, (_, i) => { let m = Infinity; for (let j = -w; j <= w; j++) m = Math.min(m, Lm[(i + j + bins) % bins]); return Math.min(Lh, m); });
  const L = (phi) => { const u = ((((phi + 2 * Math.PI) % (2 * Math.PI)) / (2 * Math.PI)) * bins) % bins, i = Math.floor(u), f = u - i; return Lp[i] + (Lp[(i + 1) % bins] - Lp[i]) * f; };
  return { R0: lens.R0, tb: lens.tb, kind, L, Lmin: Math.min(...Lp), Lmax: Math.max(...Lp), Lp };
}

// Sample points spread evenly over a disc of radius r (sunflower pattern).
export function discPoints(r, n = 400) {
  const g = Math.PI * (3 - Math.sqrt(5));
  return Array.from({ length: n }, (_, i) => { const rr = r * Math.sqrt((i + 0.5) / n), t = i * g; return [rr * Math.cos(t), rr * Math.sin(t)]; });
}
// The share of the front element lit by a source at off-axis angle α and azimuth ψ (radians).
export function litShare(lens, hood, alpha, psi, pts = discPoints(lens.a)) {
  if (alpha >= Math.PI / 2) return 0;
  const tq = Math.tan(alpha), qx = tq * Math.cos(psi), qy = tq * Math.sin(psi);
  let k = 0;
  for (const [x, y] of pts) if (clears(hood, x, y, qx, qy)) k++;
  return k / pts.length;
}
// The share of the entrance pupil whose rays from the field direction (tx, ty) leave through the
// mouth: 1 − vignetting by the hood.
export function fieldShare(lens, hood, tx, ty, pts = discPoints(lens.rp, 300)) {
  let k = 0;
  for (const [ux, uy] of pts) if (clears(hood, ux + lens.e * tx, uy + lens.e * ty, tx, ty)) k++;
  return k / pts.length;
}
// Closed form for a cylindrical hood of length L and radius R over a front element of radius a: the
// lit part is the overlap of the element with the mouth's shadow, a disc of radius R shifted by L·tan α.
export function cylinderLit(a, R, L, alpha) {
  const d = L * Math.tan(alpha);
  if (d >= a + R) return 0;
  if (d <= Math.abs(R - a)) return R >= a ? 1 : (R * R) / (a * a);
  const A1 = a * a * Math.acos((d * d + a * a - R * R) / (2 * d * a)), A2 = R * R * Math.acos((d * d + R * R - a * a) / (2 * d * R));
  const A3 = 0.5 * Math.sqrt((-d + a + R) * (d + a - R) * (d - a + R) * (d + a + R));
  return (A1 + A2 - A3) / (Math.PI * a * a);
}
