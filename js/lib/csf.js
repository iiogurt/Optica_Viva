// Contrast sensitivity and Mach bands. Barten's (1999) physical model of the eye's contrast
// sensitivity for a sine grating of spatial frequency u (cycles per degree):
//   S(u) = (M_opt(u)/k) / √( (2/T) · M_as(u) · (1/(η p E) + Φ₀/(1 − e^{−(u/u₀)²})) ),
// with the optics' MTF M_opt = exp(−2π²σ²u²) (σ from the pupil diameter), the angular size limits
// of integration M_as, photon noise through the retinal illuminance E (trolands, with the Stiles–
// Crawford correction) and neural noise Φ₀ weighted by lateral inhibition, the factor
// 1 − e^{−(u/u₀)²}, which makes the eye insensitive to slow variations. The pupil follows the
// luminance and the field size. Mach bands are modelled with a centre–surround (difference-of-
// Gaussians) receptive field, the textbook picture of lateral inhibition.

// Barten's optical MTF; σ in degrees.
export const opticalMTF = (u, sigma = 0.01) => Math.exp(-2 * Math.PI ** 2 * sigma ** 2 * u ** 2);
// Pupil diameter (mm) for luminance L (cd/m²) and a field of X₀ × Y₀ degrees (Barten 1999; the
// logarithm is base 10).
export const pupil = (L, X0 = 60, Y0 = X0) => 5 - 3 * Math.tanh(0.4 * Math.log10((L * X0 * Y0) / 40 ** 2));
// σ of the eye's line spread (degrees): σ₀ for a small pupil, growing with spherical aberration C_ab·d.
export const sigmaEye = (sigma0 = 0.5 / 60, Cab = 0.08 / 60, d = 2.1) => Math.hypot(sigma0, Cab * d);
// Retinal illuminance (trolands) with the Stiles–Crawford correction.
export const retinal = (L, d = 2.1, sce = true) => ((Math.PI * d * d) / 4) * L * (sce ? 1 - (d / 9.7) ** 2 + (d / 12.4) ** 4 : 1);
// The angular extent over which the eye integrates (degrees).
export const maxAngle = (u, X0 = 60, Xmax = 12, Nmax = 15) => (1 / X0 ** 2 + 1 / Xmax ** 2 + (u * u) / Nmax ** 2) ** -0.5;

export const DEFAULTS = { k: 3, T: 0.1, Xmax: 12, Nmax: 15, n: 0.03, p: 1.2274e6, phi0: 3e-8, u0: 7 };
// The contrast sensitivity S(u) for explicit σ and E (all of Barten's parameters may be given).
export function barten(u, o = {}) {
  const { sigma = sigmaEye(), k, T, X0 = 60, Y0 = X0, Xmax, Ymax = Xmax ?? DEFAULTS.Xmax, Nmax, n, p, E = retinal(20), phi0, u0 } = { ...DEFAULTS, ...o };
  const Mopt = opticalMTF(u, sigma), Mas = 1 / (maxAngle(u, X0, Xmax, Nmax) * maxAngle(u, Y0, Ymax, Nmax));
  return Mopt / k / Math.sqrt((2 / T) * Mas * (1 / (n * p * E) + phi0 / (1 - Math.exp(-((u / u0) ** 2)))));
}
// The sensitivity for a luminance L and a square field of X₀ degrees: pupil, σ and E follow from L.
export function csf(u, L, X0 = 60) {
  const d = pupil(L, X0), sigma = sigmaEye(0.5 / 60, 0.08 / 60, d), E = retinal(L, d);
  return barten(u, { sigma, E, X0 });
}
// Mannos & Sakrison's (1974) empirical CSF, normalised to a peak of about 1 (the catalogue's formula).
export const mannosSakrison = (u) => 2.6 * (0.0192 + 0.114 * u) * Math.exp(-((0.114 * u) ** 1.1));

// Peak of a sensitivity curve over u (golden-section search in log u).
export function peakOf(f, lo = 0.1, hi = 60) {
  let a = Math.log(lo), b = Math.log(hi);
  const g = (Math.sqrt(5) - 1) / 2;
  let c = b - g * (b - a), d = a + g * (b - a);
  for (let i = 0; i < 80; i++) { if (f(Math.exp(c)) > f(Math.exp(d))) { b = d; } else { a = c; } c = b - g * (b - a); d = a + g * (b - a); }
  const u = Math.exp(0.5 * (a + b));
  return { u, S: f(u) };
}
// The highest frequency seen at full contrast (S = 1), by bisection above the peak.
export function cutoff(f, from = 1, hi = 200) {
  let a = from, b = hi;
  if (f(b) >= 1) return b;
  for (let i = 0; i < 80; i++) { const m = Math.sqrt(a * b); if (f(m) >= 1) a = m; else b = m; }
  return Math.sqrt(a * b);
}

// Angular size of one CSS pixel (degrees) at viewing distance D (cm) for a pixel pitch (mm).
export const pixelDeg = (pitchMm, Dcm) => (2 * Math.atan(pitchMm / 2 / (10 * Dcm)) * 180) / Math.PI;

// The Campbell–Robson chart: luminance (relative to the mean) at (x, y) in [0, 1]², frequency
// rising logarithmically from f0 to f1 cycles per degree left to right, contrast falling from c0
// (bottom) to c1 (top). widthDeg: the chart's width in degrees. The phase is the integral of the
// frequency, so the stripes stay continuous.
export function campbellRobson(x, y, { f0 = 0.5, f1 = 40, c0 = 1, c1 = 0.002, widthDeg = 10 }) {
  const r = Math.log(f1 / f0), phase = ((2 * Math.PI * f0 * widthDeg) / r) * (Math.exp(r * x) - 1), c = c0 * (c1 / c0) ** y;
  return 1 + c * Math.sin(phase);
}
export const chartFreq = (x, f0, f1) => f0 * (f1 / f0) ** x;
export const chartContrast = (y, c0, c1) => c0 * (c1 / c0) ** y;

// Mach bands: a luminance profile (plateau – linear ramp – plateau) seen through a centre–surround
// receptive field K(x) = G(σc) − w·G(σs) (normalised Gaussians, x in degrees). Returns samples of
// luminance and of the response over xs.
export function machProfile({ L1 = 0.2, L2 = 0.8, ramp = 0.5, sc = 0.02, ss = 0.12, w = 0.8, xs }) {
  const lum = (x) => (x <= -ramp / 2 ? L1 : x >= ramp / 2 ? L2 : L1 + ((L2 - L1) * (x + ramp / 2)) / ramp);
  // the response, by direct quadrature of the convolution (±5σs)
  const N = 801, h = (10 * ss) / (N - 1), G = (x, s) => Math.exp(-(x * x) / (2 * s * s)) / (s * Math.sqrt(2 * Math.PI));
  const resp = xs.map((x) => {
    let a = 0;
    for (let i = 0; i < N; i++) { const t = -5 * ss + i * h, wq = i === 0 || i === N - 1 ? 0.5 : 1; a += wq * (G(t, sc) - w * G(t, ss)) * lum(x - t); }
    return a * h;
  });
  return { lum: xs.map(lum), resp };
}
// The receptive field's transfer function (its Fourier transform) at u cycles/degree.
export const dogMTF = (u, sc = 0.02, ss = 0.12, w = 0.8) => Math.exp(-2 * (Math.PI * sc * u) ** 2) - w * Math.exp(-2 * (Math.PI * ss * u) ** 2);

// Higgins–Jones acutance of an edge in density D(x): the mean square gradient over the edge divided
// by the density difference. For a linear ramp of width a and step ΔD it is (ΔD/a)²/ΔD = ΔD/a².
export function acutance(D, dx) {
  let s = 0, n = 0;
  for (let i = 1; i < D.length; i++) { const g = (D[i] - D[i - 1]) / dx; if (Math.abs(g) > 1e-12) { s += g * g; n++; } }
  const dD = Math.abs(D[D.length - 1] - D[0]);
  return n ? s / n / dD : 0;
}
