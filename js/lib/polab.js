// Polarisation aberrations. Every refraction and reflection treats the s and p components of a ray
// differently, and their planes of incidence turn across the pupil, so a system that is perfect for
// scalar light still has a Jones matrix J(x, y) that varies over its pupil: the Jones pupil. Between
// crossed polarisers it shows the leak pattern; Fourier transformed it gives each polarisation its
// own point-spread function and a cross-polarised "ghost".
//
// Two systems, both computed exactly ray by ray: a fast singlet on axis (every ray meridional, so the
// Jones matrix of a ray is diag(τp, τs) turned to its pupil azimuth) and a flat fold mirror of metal in
// a converging beam (each ray at its own angle of incidence and plane of incidence). Each ray's Jones
// matrix is referred to an ideal system, an ideal lens or a perfectly conducting mirror, so only the
// differences between s and p remain.
import { index } from './glass.js';
import { fft2d, fftshift } from './fft.js';

// ---- complex numbers as [re, im] ----
export const C = {
  add: (a, b) => [a[0] + b[0], a[1] + b[1]],
  sub: (a, b) => [a[0] - b[0], a[1] - b[1]],
  mul: (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]],
  div: (a, b) => { const q = b[0] * b[0] + b[1] * b[1]; return [(a[0] * b[0] + a[1] * b[1]) / q, (a[1] * b[0] - a[0] * b[1]) / q]; },
  sqrt: (a) => { const r = Math.hypot(a[0], a[1]), re = Math.sqrt((r + a[0]) / 2), im = Math.sign(a[1] || 1) * Math.sqrt(Math.max(0, (r - a[0]) / 2)); return [re, im]; },
  abs2: (a) => a[0] * a[0] + a[1] * a[1],
  arg: (a) => Math.atan2(a[1], a[0]),
  scale: (a, s) => [a[0] * s, a[1] * s],
  cos: (a) => [Math.cos(a[0]) * Math.cosh(a[1]), -Math.sin(a[0]) * Math.sinh(a[1])],
  sin: (a) => [Math.sin(a[0]) * Math.cosh(a[1]), Math.cos(a[0]) * Math.sinh(a[1])],
};
// Indices are given as n or [n, k] with k > 0 for absorption; inside, Macleod's convention ñ = n − ik
// is used, with the matrix below.
const cx = (v) => (Array.isArray(v) ? [v[0], -v[1]] : [v, 0]);

// cos θ inside a medium of index ñ for a ray with n0 sin θ0, on the branch whose wave decays
// (Im(ñ cos θ) ≤ 0 in this convention).
function cosIn(n, s0) {
  const q = C.div([s0, 0], n), c = C.sqrt(C.sub([1, 0], C.mul(q, q)));
  return C.mul(n, c)[1] > 0 ? [-c[0], -c[1]] : c;
}

// Reflection and transmission of a plane wave at incidence θ0 from a lossless medium n0 onto a stack of
// layers [{ n, d (nm) }] on a substrate ns (complex allowed), by the characteristic matrix with tilted
// admittances (Macleod): η_s = n cos θ, η_p = n / cos θ. r refers to the tangential fields, so for a
// perfect conductor r_s = r_p = −1; τ is the transmitted amplitude normalised so that |τ|² is the power
// transmittance, with the phase of the tangential field.
export function interfaceCoeffs(n0, layers, ns, th0, lam) {
  const s0 = n0 * Math.sin(th0), c0 = Math.cos(th0), out = {};
  const nS = cx(ns), cS = cosIn(nS, s0);
  for (const pol of ['s', 'p']) {
    const eta = (n, c) => (pol === 's' ? C.mul(n, c) : C.div(n, c));
    let m11 = [1, 0], m12 = [0, 0], m21 = [0, 0], m22 = [1, 0];
    for (const L of layers) {
      const n = cx(L.n), c = cosIn(n, s0), e = eta(n, c);
      const dl = C.scale(C.mul(n, c), (2 * Math.PI * L.d) / lam);
      const co = C.cos(dl), si = C.mul([0, 1], C.sin(dl));
      const a12 = C.div(si, e), a21 = C.mul(si, e);
      [m11, m12, m21, m22] = [C.add(C.mul(m11, co), C.mul(m12, a21)), C.add(C.mul(m11, a12), C.mul(m12, co)), C.add(C.mul(m21, co), C.mul(m22, a21)), C.add(C.mul(m21, a12), C.mul(m22, co))];
    }
    const e0 = pol === 's' ? n0 * c0 : n0 / c0, eS = eta(nS, cS);
    const B = C.add(m11, C.mul(m12, eS)), Cc = C.add(m21, C.mul(m22, eS)), den = C.add(C.scale(B, e0), Cc);
    out['r' + pol] = C.div(C.sub(C.scale(B, e0), Cc), den);
    const t = C.div([2 * e0, 0], den);
    out['t' + pol] = C.scale(t, Math.sqrt(Math.max(0, eS[0]) / e0)); // |τ|² = Re(η_S)/η0 |t|²
  }
  return out;
}

// Retardance and diattenuation of a 2 × 2 complex Jones matrix: from the eigenvalues (retardance, the
// phase difference of the eigenpolarisations) and the singular values (diattenuation). Homogeneous
// elements, which every ray's matrix here is.
export function jonesProps(J) {
  const [a, b] = J[0], [c, d] = J[1];
  const tr = C.add(a, d), det = C.sub(C.mul(a, d), C.mul(b, c));
  const disc = C.sqrt(C.sub(C.mul(tr, tr), C.scale(det, 4)));
  const l1 = C.scale(C.add(tr, disc), 0.5), l2 = C.scale(C.sub(tr, disc), 0.5);
  let ret = Math.abs(C.arg(C.div(l1, l2)));
  if (ret > Math.PI) ret = 2 * Math.PI - ret;
  const fro = C.abs2(a) + C.abs2(b) + C.abs2(c) + C.abs2(d), ad = Math.sqrt(C.abs2(det));
  const s1 = Math.sqrt((fro + Math.sqrt(Math.max(0, fro * fro - 4 * ad * ad))) / 2), s2 = ad / (s1 || 1);
  return { ret, D: (s1 * s1 - s2 * s2) / (s1 * s1 + s2 * s2), T: fro / 2 };
}

// diag(a_s, a_p) in the (s, p) basis, turned so that s lies at angle ψ from x.
export function sp2xy(as, ap, psi) {
  const c = Math.cos(psi), s = Math.sin(psi), cc = c * c, ss = s * s, cs = c * s;
  return [[C.add(C.scale(as, cc), C.scale(ap, ss)), C.scale(C.sub(as, ap), cs)], [C.scale(C.sub(as, ap), cs), C.add(C.scale(as, ss), C.scale(ap, cc))]];
}

// ---- the singlet ----
export const LAM = 550;
// plano-convex N-BK7 singlet, curved side to the light (the bending that nearly minimises spherical
// aberration), f ≈ 100 mm; the aperture follows the f-number.
export const SINGLET = { R1: 51.68, t: 8, glass: 'N-BK7' };
export const COATINGS = { none: [], mgf2: [{ n: 1.38, d: LAM / (4 * 1.38) }] };

const nCache = new Map();
// Meridional trace of a ray parallel to the axis at height h: the angle of incidence (rad) and the
// indices at each of the two surfaces.
export function singletAngles(h, lam = LAM, L = SINGLET) {
  const gk = `${L.glass}|${lam}`;
  if (!nCache.has(gk)) nCache.set(gk, index(L.glass, lam));
  const n = nCache.get(gk), R = L.R1;
  const i1 = Math.asin(h / R), r1 = Math.asin(Math.sin(i1) / n);
  // inside: direction angle u (to the axis) = i1 − r1, from the hit point at sag z1
  const z1 = R - Math.sqrt(R * R - h * h), u = i1 - r1;
  const h2 = h - (L.t - z1) * Math.tan(u);
  // flat back surface: incidence angle = u
  const sinOut = n * Math.sin(u);
  return { i: [i1, u], n: [n, 1], h2, out: Math.asin(Math.min(1, sinOut)), nGlass: n };
}

const axial = new Map(); // the axial ray's coefficients, per coating and wavelength
// Jones matrix of the singlet for the ray at normalised pupil point (x, y) at f-number N, relative to the
// chief (axial) ray. Radial = p, tangential = s; τ = τ1·τ2 through both surfaces.
export function singletRay(x, y, { N = 2, coat = 'none', lam = LAM } = {}) {
  const rho = Math.hypot(x, y), h = (rho * 100) / (2 * N), A = singletAngles(h, lam);
  const n = A.nGlass, lay = COATINGS[coat];
  const one = (th) => {
    const a = interfaceCoeffs(1, lay, n, th[0], lam), b = interfaceCoeffs(n, lay, 1, th[1], lam);
    return { s: C.mul(a.ts, b.ts), p: C.mul(a.tp, b.tp) };
  };
  const ck = `${coat}|${lam}`;
  if (!axial.has(ck)) axial.set(ck, one([0, 0]));
  const t = one(A.i), t0 = axial.get(ck);
  const as = C.div(t.s, t0.s), ap = C.div(t.p, t0.p), phi = Math.atan2(y, x);
  return { J: sp2xy(as, ap, phi + Math.PI / 2), aoi: A.i, out: A.out };
}

// ---- the fold mirror ----
// Bare metals at 550 nm, n + ik, interpolated linearly in their tables: aluminium from Rakić (1995),
// silver and gold from Johnson & Christy (1972), as compiled by refractiveindex.info (CC0).
export const METALS = {
  al: { name: 'Aluminium', n: [1.0152, 6.6273] },
  ag: { name: 'Silver', n: [0.0596, 3.5974] },
  au: { name: 'Gold', n: [0.4242, 2.4721] },
};
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
// Transverse basis of a ray k converging from pupil point (x, y): e_φ azimuthal, e_r = e_φ × k in the
// meridional plane, and from them the images of x̂ and ŷ (at the pupil centre, x̂ and ŷ themselves).
function rwBasis(x, y, k) {
  const phi = Math.atan2(y, x), c = Math.cos(phi), s = Math.sin(phi), ep = [-s, c, 0], er = cross(ep, k);
  return { ex: er.map((v, i) => c * v - s * ep[i]), ey: er.map((v, i) => s * v + c * ep[i]) };
}
// Mirror tilted about the x axis by β: normal (0, sin β, −cos β), so the chief ray (0, 0, 1) meets it
// at β, the plane of incidence is y–z and s is x. A ray from normalised pupil point (x, y) of an f/N beam
// travels along (−x, −y, 2N)/|…| towards the focus.
export function foldRay(x, y, { N = 8, beta = Math.PI / 4, metal = METALS.al.n, lam = LAM } = {}) {
  const k0 = [-x, -y, 2 * N], kn = Math.hypot(...k0), k = k0.map((v) => v / kn);
  const nm = [0, Math.sin(beta), -Math.cos(beta)];
  const cosi = -(k[0] * nm[0] + k[1] * nm[1] + k[2] * nm[2]), aoi = Math.acos(Math.min(1, cosi));
  let s = [k[1] * nm[2] - k[2] * nm[1], k[2] * nm[0] - k[0] * nm[2], k[0] * nm[1] - k[1] * nm[0]];
  const sl = Math.hypot(...s); s = s.map((v) => v / sl);
  // the incoming ray carries the field an ideal lens makes from x- and y-polarised light (Richards &
  // Wolf): the radial component turned with the ray in its meridional plane, the azimuthal unchanged
  const { ex, ey } = rwBasis(x, y, k);
  const psi = Math.atan2(dot(s, ey), dot(s, ex));
  const r = interfaceCoeffs(1, [], metal, aoi, lam);
  // relative to a perfect conductor, whose r_s = r_p = −1
  return { J: sp2xy(C.scale(r.rs, -1), C.scale(r.rp, -1), psi), aoi, psi };
}

// Focusing turns each ray's field with the ray: projected on the focal plane, the radial component
// shrinks by cos θ while the azimuthal one does not (Richards & Wolf). V = R(φ) diag(cos θ, 1) R(−φ),
// for the ray at normalised pupil point (x, y) of an f/N cone (sin θ = ρ / 2N for an aplanatic system).
export function focusing(x, y, N) {
  const rho = Math.hypot(x, y), ct = Math.sqrt(1 - (rho / (2 * N)) ** 2);
  return sp2xy([1, 0], [ct, 0], Math.atan2(y, x) + Math.PI / 2);
}

// The Jones pupil on an m × m grid over the unit circle: the four complex elements (zero outside).
export function jonesPupil(kind, opts, m = 64) {
  const el = Array.from({ length: 4 }, () => ({ re: new Float64Array(m * m), im: new Float64Array(m * m) }));
  const ret = new Float64Array(m * m), dia = new Float64Array(m * m), mask = new Uint8Array(m * m);
  for (let j = 0; j < m; j++) for (let i = 0; i < m; i++) {
    const x = ((i + 0.5) / m) * 2 - 1, y = 1 - ((j + 0.5) / m) * 2;
    if (x * x + y * y > 1) continue;
    const k = j * m + i, { J } = kind === 'lens' ? singletRay(x, y, opts) : foldRay(x, y, opts);
    mask[k] = 1;
    [J[0][0], J[0][1], J[1][0], J[1][1]].forEach((z, q) => { el[q].re[k] = z[0]; el[q].im[k] = z[1]; });
    const p = jonesProps(J); ret[k] = p.ret; dia[k] = p.D;
  }
  return { m, el, ret, dia, mask };
}

// Point-spread functions of the Jones pupil (optionally after the focusing's own turn of the field):
// the amplitude response matrix A_ij = FT{J_ij}; light polarised along x makes A_xx in x and A_yx in y,
// which a crossed analyser alone passes (the "ghost"). Normalised to the peak of an ideal pupil.
// Returns the x-input total and ghost PSFs, the same for y input, centroids (in λ/D) and pupil sums.
export function polabPSF(kind, opts, { m = 64, n = 256, vector = true } = {}) {
  const P = jonesPupil(kind, opts, m), off = (n - m) >> 1, N = kind === 'lens' ? opts.N ?? 2 : opts.N ?? 8;
  const F = Array.from({ length: 4 }, () => ({ re: new Float64Array(n * n), im: new Float64Array(n * n) }));
  let cnt = 0, leakX = 0, leakY = 0, totX = 0, totY = 0, vxx = 0;
  for (let j = 0; j < m; j++) for (let i = 0; i < m; i++) {
    const k = j * m + i; if (!P.mask[k]) continue; cnt++;
    let J = [[[P.el[0].re[k], P.el[0].im[k]], [P.el[1].re[k], P.el[1].im[k]]], [[P.el[2].re[k], P.el[2].im[k]], [P.el[3].re[k], P.el[3].im[k]]]];
    if (vector) { const x = ((i + 0.5) / m) * 2 - 1, y = 1 - ((j + 0.5) / m) * 2, V = focusing(x, y, N); J = mat(V, J); vxx += V[0][0][0]; } else vxx += 1;
    const q = (j + off) * n + (i + off);
    [J[0][0], J[0][1], J[1][0], J[1][1]].forEach((z, e) => { F[e].re[q] = z[0]; F[e].im[q] = z[1]; });
    leakX += C.abs2(J[1][0]); totX += C.abs2(J[0][0]) + C.abs2(J[1][0]);
    leakY += C.abs2(J[0][1]); totY += C.abs2(J[0][1]) + C.abs2(J[1][1]);
  }
  for (const f of F) fft2d(f.re, f.im, n);
  const norm = cnt * cnt, I = (f) => { const o = new Float64Array(n * n); for (let q = 0; q < n * n; q++) o[q] = (f.re[q] ** 2 + f.im[q] ** 2) / norm; return fftshift(o, n); };
  const xx = I(F[0]), xy = I(F[1]), yx = I(F[2]), yy = I(F[3]);
  const totXp = xx.map((v, q) => v + yx[q]), totYp = yy.map((v, q) => v + xy[q]);
  const cen = (a) => { let s = 0, sx = 0, sy = 0; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const v = a[y * n + x]; s += v; sx += v * (x - n / 2); sy += v * (n / 2 - y); } return [sx / s / (n / m), sy / s / (n / m)]; };
  const peak = (a) => a.reduce((mx, v) => Math.max(mx, v), 0);
  return { n, scale: n / m, psfX: totXp, ghostX: yx, psfY: totYp, ghostY: xy, cenX: cen(totXp), cenY: cen(totYp), peakX: peak(xx), peakIdeal: (vxx / cnt) ** 2, peakGhost: peak(yx), leakFrac: leakX / totX, leakFracY: leakY / totY, pupil: P };
}
const mat = (A, B) => [[C.add(C.mul(A[0][0], B[0][0]), C.mul(A[0][1], B[1][0])), C.add(C.mul(A[0][0], B[0][1]), C.mul(A[0][1], B[1][1]))], [C.add(C.mul(A[1][0], B[0][0]), C.mul(A[1][1], B[1][0])), C.add(C.mul(A[1][0], B[0][1]), C.mul(A[1][1], B[1][1]))]];

// Everything the page draws, for the worker: the pupil maps (leak between crossed polarisers,
// retardance, diattenuation) and the central part of the PSFs.
export function polabLab({ kind, opts, vector = true, m = 64, n = 256, crop = 96 }) {
  const R = polabPSF(kind, opts, { m, n, vector }), P = R.pupil, h = crop >> 1, c = n >> 1;
  const cut = (a) => { const o = new Float32Array(crop * crop); for (let y = 0; y < crop; y++) for (let x = 0; x < crop; x++) o[y * crop + x] = a[(c - h + y) * n + (c - h + x)]; return o; };
  const leak = new Float32Array(m * m);
  for (let k = 0; k < m * m; k++) leak[k] = P.el[2].re[k] ** 2 + P.el[2].im[k] ** 2;
  let retMax = 0, diaMax = 0, diaMin = Infinity, retMin = Infinity;
  for (let k = 0; k < m * m; k++) if (P.mask[k]) { retMax = Math.max(retMax, P.ret[k]); retMin = Math.min(retMin, P.ret[k]); diaMax = Math.max(diaMax, P.dia[k]); diaMin = Math.min(diaMin, P.dia[k]); }
  return { m, crop, scale: R.scale, leak, ret: Float32Array.from(P.ret), dia: Float32Array.from(P.dia), mask: P.mask, psfX: cut(R.psfX), ghostX: cut(R.ghostX), cenX: R.cenX, cenY: R.cenY, peakX: R.peakX, peakIdeal: R.peakIdeal, curves: leakCurves(kind, opts), peakGhost: R.peakGhost, leakFrac: R.leakFrac, retMax, retMin, diaMax, diaMin };
}

// The cross-polarised share of the light (Parseval: the pupil mean of |J_yx|² over the total), cheaply,
// without Fourier transforms; for the chart against f-number.
export function leakShare(kind, opts, vector = true, m = 40) {
  let a = 0, b = 0; const N = opts.N;
  for (let j = 0; j < m; j++) for (let i = 0; i < m; i++) {
    const x = ((i + 0.5) / m) * 2 - 1, y = 1 - ((j + 0.5) / m) * 2;
    if (x * x + y * y > 1) continue;
    let J = kind === 'lens' ? singletRay(x, y, opts).J : kind === 'fold' ? foldRay(x, y, opts).J : [[[1, 0], [0, 0]], [[0, 0], [1, 0]]];
    if (vector) J = mat(focusing(x, y, N), J);
    a += C.abs2(J[1][0]); b += C.abs2(J[0][0]) + C.abs2(J[1][0]);
  }
  return a / b;
}

// The crossed share against f-number for the chart: the system alone, the focusing cone alone and both.
export function leakCurves(kind, opts, m = 24) {
  const Ns = kind === 'lens' ? Array.from({ length: 13 }, (_, i) => 1.5 * (8 / 1.5) ** (i / 12)) : Array.from({ length: 13 }, (_, i) => 3 * 10 ** (i / 12));
  return {
    sys: Ns.map((N) => [N, leakShare(kind, { ...opts, N }, false, m)]),
    both: Ns.map((N) => [N, leakShare(kind, { ...opts, N }, true, m)]),
    foc: Ns.map((N) => [N, leakShare('none', { N }, true, m)]),
  };
}
