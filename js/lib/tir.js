// Total internal reflection: Fresnel amplitudes from glass into air at any angle (complex beyond
// the critical angle), the phase each polarisation picks up, the evanescent wave, frustrated TIR
// across an air gap (Airy sum with an evanescent layer), and Porro prisms whose faces work by TIR.

// complex helpers [re, im]
const cm = (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
const cd = (a, b) => { const q = b[0] * b[0] + b[1] * b[1]; return [(a[0] * b[0] + a[1] * b[1]) / q, (a[1] * b[0] - a[0] * b[1]) / q]; };
const ca = (a, b) => [a[0] + b[0], a[1] + b[1]];
const cs = (a, b) => [a[0] - b[0], a[1] - b[1]];
const abs2 = (a) => a[0] * a[0] + a[1] * a[1];

export const critical = (n) => Math.asin(1 / n);

// cos of the refraction angle in air for incidence θ inside glass of index n: real below the
// critical angle, +i·√(n² sin²θ − 1) beyond it (the wave decays away from the surface).
export function cosOut(n, th) {
  const q = n * n * Math.sin(th) ** 2;
  return q <= 1 ? [Math.sqrt(1 - q), 0] : [0, Math.sqrt(q - 1)];
}

// Fresnel amplitude reflection coefficients glass (n) → air, convention r_p = (n₂cos θ₁ − n₁cos θ₂)/(…)
// with n₁ = n, n₂ = 1 (both tend to −1 at grazing incidence, i.e. a phase change of 180°). Beyond the
// critical angle arg r = −δ with δ from tirPhases (the sign of δ depends on the time convention).
export function amplitudes(n, th) {
  const c1 = [Math.cos(th), 0], c2 = cosOut(n, th), N = [n, 0];
  const rs = cd(cs(cm(N, c1), c2), ca(cm(N, c1), c2));
  const rp = cd(cs(c1, cm(N, c2)), ca(c1, cm(N, c2)));
  return { rs, rp };
}

export function reflectance(n, th) {
  const { rs, rp } = amplitudes(n, th);
  return { Rs: abs2(rs), Rp: abs2(rp), R: (abs2(rs) + abs2(rp)) / 2 };
}

// Phase advance on total reflection (Born & Wolf §1.5.4): tan(δs/2) = √(n²sin²θ−1)/(n cos θ),
// tan(δp/2) = n√(n²sin²θ−1)/cos θ; zero below the critical angle. Retardance Δ = δp − δs.
export function tirPhases(n, th) {
  const q = n * n * Math.sin(th) ** 2 - 1;
  if (q <= 0) return { ds: 0, dp: 0, D: 0 };
  const r = Math.sqrt(q), ds = 2 * Math.atan(r / (n * Math.cos(th))), dp = 2 * Math.atan((n * r) / Math.cos(th));
  return { ds, dp, D: dp - ds };
}
// the same retardance in closed form: tan(Δ/2) = cos θ √(sin²θ − 1/n²) / sin²θ
export const retardance = (n, th) => { const q = Math.sin(th) ** 2 - 1 / (n * n); return q <= 0 ? 0 : 2 * Math.atan((Math.cos(th) * Math.sqrt(q)) / Math.sin(th) ** 2); };
// its maximum, tan(Δmax/2) = (n² − 1)/(2n), at sin²θ = 2/(1 + n²)
export const maxRetardance = (n) => ({ D: 2 * Math.atan((n * n - 1) / (2 * n)), th: Math.asin(Math.sqrt(2 / (1 + n * n))) });

// Decay constant κ of the evanescent field in air (per unit of λ's length): E ∝ e^{−κz}.
// The amplitude falls by 1/e in 1/κ, the intensity in 1/(2κ).
export const kappa = (n, th, lam) => { const q = n * n * Math.sin(th) ** 2 - 1; return q > 0 ? ((2 * Math.PI) / lam) * Math.sqrt(q) : 0; };

// Frustrated TIR: glass | air gap d | glass (same n), λ in vacuum, same length unit as d.
// Airy sum r = r₁₂ + t₁₂ r₂₃ t₂₁ e^{2iβ}/(1 − r₂₁ r₂₃ e^{2iβ}) = r₁₂(1 − e^{2iβ})/(1 − r₁₂² e^{2iβ}),
// with β = 2π d cos θ_air/λ (imaginary beyond the critical angle, so e^{2iβ} = e^{−2κd}).
export function gapTransmission(n, th, d, lam) {
  const c2 = cosOut(n, th), b = cm([(2 * Math.PI * d) / lam, 0], c2), e = [Math.exp(-2 * b[1]) * Math.cos(2 * b[0]), Math.exp(-2 * b[1]) * Math.sin(2 * b[0])];
  const { rs, rp } = amplitudes(n, th), one = [1, 0];
  const R = (r) => abs2(cd(cm(r, cs(one, e)), cs(one, cm(cm(r, r), e))));
  const Ts = 1 - R(rs), Tp = 1 - R(rp);
  return { Ts, Tp, T: (Ts + Tp) / 2 };
}

// Porro prism pair. A ray leaving the objective's pupil point (x, y) (unit radius) towards an image
// point at field angle w (in the x–z plane): slope 1/(2N) at the rim. It enters the first prism
// through a face normal to the axis, reflects off two faces with normals (±1, 0, 1)/√2, then off the
// second prism's faces with normals (0, ±1, −1)/√2. Each reflection is total if the ray is steeper
// than the critical angle, otherwise Fresnel. Polarisation: in the first prism x is p and y is s,
// in the second the other way round (cross-coupling of oblique rays neglected).
const S2 = Math.SQRT1_2;
const FACES1 = [[S2, 0, S2], [-S2, 0, S2]], FACES2 = [[0, S2, -S2], [0, -S2, -S2]];
export function porroRay(n, N, w, x, y) {
  const t = 1 / (2 * N), ax = -x * t + Math.tan(w), ay = -y * t, L = Math.hypot(ax, ay, 1);
  // refract into the glass: tangential components scale by 1/n
  const gx = ax / L / n, gy = ay / L / n;
  let d = [gx, gy, Math.sqrt(1 - gx * gx - gy * gy)];
  const R = [];
  for (const f of [...FACES1, ...FACES2]) {
    const c = Math.abs(d[0] * f[0] + d[1] * f[1] + d[2] * f[2]), th = Math.acos(Math.min(1, c));
    R.push(reflectance(n, th));
    const k = 2 * (d[0] * f[0] + d[1] * f[1] + d[2] * f[2]);
    d = [d[0] - k * f[0], d[1] - k * f[1], d[2] - k * f[2]];
    R[R.length - 1].th = th;
  }
  // x-polarised light is p in prism 1 and s in prism 2; y-polarised the opposite
  const T = 0.5 * (R[0].Rp * R[1].Rp * R[2].Rs * R[3].Rs + R[0].Rs * R[1].Rs * R[2].Rp * R[3].Rp);
  return { T, th: R.map((r) => r.th), out: d };
}

// Transmission map over the square around the pupil (m × m, so that it can be interpolated up to the
// rim) and its mean over the pupil.
export function porroPupil(n, N, w, m = 121) {
  const a = new Float32Array(m * m);
  let s = 0, k = 0;
  for (let j = 0; j < m; j++) for (let i = 0; i < m; i++) {
    const x = ((i + 0.5) / m) * 2 - 1, y = ((j + 0.5) / m) * 2 - 1, v = porroRay(n, N, w, x, y).T;
    a[j * m + i] = v;
    if (x * x + y * y <= 1) { s += v; k++; }
  }
  return { a, m, mean: s / k };
}

// The fastest f-number whose on-axis cone stays totally reflected at a 45° face:
// the steepest ray in the glass may tilt by 45° − θc, i.e. sin u_air = n sin(45° − θc).
export function fastestN(n) { const u = Math.asin(Math.min(1, n * Math.sin(Math.PI / 4 - critical(n)))); return 1 / (2 * Math.tan(u)); }
