// Waveplates and circular polarisers. A plate of a uniaxial crystal cut with its optic axis in the
// face delays the extraordinary wave against the ordinary one by the retardance
//   Γ(λ) = 2π (n_e(λ) − n_o(λ)) d / λ,
// so a quarter-wave plate is exact at one wavelength only: a zero-order plate drifts slowly with λ, a
// multi-order plate (Γ = 2π(m + ¼) at λ₀) fast, and an achromatic pair of crossed quartz and MgF₂
// plates, whose birefringences disperse differently, stays near a quarter wave across the visible.
// Polarisation is followed with Jones matrices (complex 2 × 2) and shown as Stokes vectors on the
// Poincaré sphere. A camera's circular polariser is a linear polariser followed by a quarter-wave
// plate at 45°.
//
// Dispersion: quartz, G. Ghosh, Opt. Commun. 163, 95 (1999); MgF₂, M. J. Dodge, Appl. Opt. 23, 1980
// (1984); coefficients as given by refractiveindex.info (λ in µm).
const sell2 = (c, l) => { let n2 = 1 + c[0]; for (let i = 1; i < c.length; i += 2) n2 += (c[i] * l * l) / (l * l - c[i + 1]); return Math.sqrt(n2); };
const sell1 = (c, l) => { let n2 = 1 + c[0]; for (let i = 1; i < c.length; i += 2) n2 += (c[i] * l * l) / (l * l - c[i + 1] ** 2); return Math.sqrt(n2); };
export const CRYSTALS = {
  quartz: { name: 'Crystalline quartz', no: (l) => sell2([0.28604141, 1.07044083, 1.00585997e-2, 1.10202242, 100], l), ne: (l) => sell2([0.28851804, 1.09509924, 1.02101864e-2, 1.15662475, 100], l) },
  mgf2: { name: 'Magnesium fluoride', no: (l) => sell1([0, 0.48755108, 0.04338408, 0.39875031, 0.09461442, 2.3120353, 23.793604], l), ne: (l) => sell1([0, 0.41344023, 0.03684262, 0.50497499, 0.09076162, 2.4904862, 23.771995], l) },
};
// Birefringence n_e − n_o at λ (nm).
export const dn = (cr, lamNm) => CRYSTALS[cr].ne(lamNm / 1000) - CRYSTALS[cr].no(lamNm / 1000);

// Plates: a list of layers { cr, d (µm), sign (+1 aligned, −1 crossed) }; the retardance in waves.
export const waves = (layers, lamNm) => layers.reduce((a, q) => a + (q.sign * dn(q.cr, lamNm) * q.d * 1000) / lamNm, 0);
// A quarter-wave plate of order m in one crystal at λ₀: (m + ¼) waves.
export const singlePlate = (cr, lam0, m = 0) => [{ cr, d: ((m + 0.25) * lam0) / (1000 * dn(cr, lam0)), sign: 1 }];
// An achromatic quarter-wave plate: quartz and MgF₂ crossed, exact at λ₁ and λ₂ (two linear equations
// in the thicknesses): Δn_q(λ)d_q − Δn_m(λ)d_m = λ/4.
export function achromat(l1 = 460, l2 = 650) {
  const a1 = dn('quartz', l1), b1 = dn('mgf2', l1), a2 = dn('quartz', l2), b2 = dn('mgf2', l2), r1 = l1 / 4000, r2 = l2 / 4000;
  const det = -a1 * b2 + a2 * b1, dq = (-r1 * b2 + r2 * b1) / det, dm = (a1 * r2 - a2 * r1) / det;
  // with both crystals positive, the more dispersive MgF₂ layer is the aligned one and the quartz is
  // crossed when the solution comes out negative
  return dq >= 0 ? [{ cr: 'quartz', d: dq, sign: 1 }, { cr: 'mgf2', d: dm, sign: -1 }] : [{ cr: 'mgf2', d: -dm, sign: 1 }, { cr: 'quartz', d: -dq, sign: -1 }];
}

// ── Jones calculus: complex numbers as [re, im], matrices as [[a, b], [c, d]] ───────────────────
const cm = (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
const ca = (a, b) => [a[0] + b[0], a[1] + b[1]];
export const mul = (A, B) => [[ca(cm(A[0][0], B[0][0]), cm(A[0][1], B[1][0])), ca(cm(A[0][0], B[0][1]), cm(A[0][1], B[1][1]))], [ca(cm(A[1][0], B[0][0]), cm(A[1][1], B[1][0])), ca(cm(A[1][0], B[0][1]), cm(A[1][1], B[1][1]))]];
export const apply = (M, v) => [ca(cm(M[0][0], v[0]), cm(M[0][1], v[1])), ca(cm(M[1][0], v[0]), cm(M[1][1], v[1]))];
const R = (t) => [[[Math.cos(t), 0], [Math.sin(t), 0]], [[-Math.sin(t), 0], [Math.cos(t), 0]]]; // rotation into a frame at angle t
// A retarder of Γ (radians) with its slow axis at angle θ (the component along the slow axis gets the
// phase +Γ/2, the other −Γ/2); a linear polariser at angle θ.
export const retarder = (G, th) => mul(R(-th), mul([[[Math.cos(G / 2), Math.sin(G / 2)], [0, 0]], [[0, 0], [Math.cos(-G / 2), Math.sin(-G / 2)]]], R(th)));
export const polariser = (th) => mul(R(-th), mul([[[1, 0], [0, 0]], [[0, 0], [0, 0]]], R(th)));
// Jones vector → Stokes [S0, S1, S2, S3], with S₃ = 2 Im(E_x* E_y): linear light at θ to a retarder's
// slow axis leaves with S₃/S₀ = sin Γ sin 2θ.
export function stokes(v) {
  const [ex, ey] = v, Ix = ex[0] ** 2 + ex[1] ** 2, Iy = ey[0] ** 2 + ey[1] ** 2, c = cm(ex, [ey[0], -ey[1]]);
  return [Ix + Iy, Ix - Iy, 2 * c[0], -2 * c[1]];
}
// The plate (layers) as one Jones matrix at λ with its axis at θ (all layers' axes along θ; crossed
// layers contribute negative retardance).
export const plateMatrix = (layers, lamNm, th) => retarder(2 * Math.PI * waves(layers, lamNm), th);

// What light linearly polarised at angle α becomes after the plate with its axis at θ.
export function stateAfter(layers, lamNm, alpha, th) {
  return stokes(apply(plateMatrix(layers, lamNm, th), [[Math.cos(alpha), 0], [Math.sin(alpha), 0]]));
}

// A camera's circular polariser (linear polariser at α, quarter-wave plate at α + 45°) in front of a
// mirror: the reflection comes back through the plate and is blocked by the polariser at λ₀. The
// share that leaks back out is cos²Γ(λ) for a plate of retardance Γ; here computed with the Jones
// chain (the mirror reverses the frame: on the way back the plate's axis is seen at −θ).
export function isolatorLeak(layers, lamNm, alpha = 0) {
  const th = alpha + Math.PI / 4, G = 2 * Math.PI * waves(layers, lamNm);
  const mirror = [[[1, 0], [0, 0]], [[0, 0], [-1, 0]]];
  const out = mul(polariser(-alpha), mul(retarder(G, -th), mul(mirror, mul(retarder(G, th), polariser(alpha)))));
  // unpolarised input: average of two orthogonal states
  const s = [[[1, 0], [0, 0]], [[0, 0], [1, 0]]].map((v) => stokes(apply(out, v))[0]);
  return (s[0] + s[1]) / 2 / 0.5; // relative to what the polariser passes on the way in (½)
}

// The light behind the filter meeting a beam splitter (s and p reflectances Rs, Rp; s along y): the
// reflected share as the filter turns. A linear polariser makes it swing between Rs and Rp; a circular
// polariser keeps it near (Rs + Rp)/2. kind: 'linear' | 'circular' | 'reversed' (plate first).
export function splitterShare(kind, layers, lamNm, alpha, Rs, Rp) {
  const P = polariser(alpha), Q = plateMatrix(layers, lamNm, alpha + Math.PI / 4);
  const M = kind === 'linear' ? P : kind === 'circular' ? mul(Q, P) : mul(P, Q);
  let refl = 0, trans = 0;
  for (const v of [[[1, 0], [0, 0]], [[0, 0], [1, 0]]]) {
    const o = apply(M, v), Ip = o[0][0] ** 2 + o[0][1] ** 2, Is = o[1][0] ** 2 + o[1][1] ** 2;
    refl += Rs * Is + Rp * Ip; trans += Is + Ip;
  }
  return refl / trans;
}
// Glare: linearly polarised light (at angle β) through the filter. A circular polariser passes
// cos²(β − α) of it, like a linear one; mounted backwards (plate first) it passes the same share
// whatever the rotation at the design wavelength (½ of it): it no longer controls glare.
export function glareThrough(kind, layers, lamNm, alpha, beta) {
  const P = polariser(alpha), Q = plateMatrix(layers, lamNm, alpha + Math.PI / 4), M = kind === 'reversed' ? mul(P, Q) : kind === 'circular' ? mul(Q, P) : P;
  return stokes(apply(M, [[Math.cos(beta), 0], [Math.sin(beta), 0]]))[0];
}
// A spectral average: weights w on the wavelengths ls of f(λ).
export const weighted = (ls, w, f) => { let a = 0, s = 0; ls.forEach((l, i) => { a += w[i] * f(l); s += w[i]; }); return a / s; };

// Fresnel reflectances of glass (index n) at incidence angle θ (rad).
export function fresnel(n, th) {
  const ct = Math.cos(th), st = Math.sin(th) / n, ctt = Math.sqrt(1 - st * st);
  const rs = (ct - n * ctt) / (ct + n * ctt), rp = (n * ct - ctt) / (n * ct + ctt);
  return { Rs: rs * rs, Rp: rp * rp };
}
