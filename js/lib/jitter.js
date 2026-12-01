// Pointing jitter: the long-exposure image of a star is the telescope's PSF convolved with the
// distribution of pointing offsets during the exposure. Random (Gaussian) jitter, a sinusoidal
// vibration (whose offsets follow the arcsine distribution) and a linear drift are combined; the
// convolution is done by FFT. All angles in units of λ/D.
import { fft2d } from './fft.js';
import { airy } from './pupil.js';

// Airy PSF of a circular aperture with central obscuration ε on an n × n grid of pitch dx (λ/D), as the
// share of the total light in each pixel (the light outside the grid is missing, not renormalised:
// ∫ airy(πr) d²r = 4(1 − ε²)/π). Each pixel is averaged over 3 × 3 sub-samples.
export function airyGrid(n, dx, eps = 0) {
  const P = new Float64Array(n * n), c = n / 2;
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    let v = 0;
    for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) { const r = Math.hypot(x - c + (a - 1) / 3, y - c + (b - 1) / 3) * dx; v += airy(Math.PI * r, eps); }
    P[y * n + x] = v / 9;
  }
  const norm = (dx * dx * Math.PI) / (4 * (1 - eps * eps));
  for (let i = 0; i < n * n; i++) P[i] *= norm;
  return P;
}

// Peak intensity of the Airy pattern per unit flux, in units of (D/λ)²: π(1 − ε²)/4.
export const airyPeak = (eps = 0) => (Math.PI / 4) * (1 - eps * eps);

// The largest motion (λ/D) the 256-point grid of 0.06 λ/D (±7.7 λ/D, periodic) holds without wrapping.
export const MAX_MOTION = 5;

// Pointing offsets during the exposure (λ/D): drift d along the x axis (from −d/2 to +d/2) plus a
// sinusoid of amplitude A at angle th, with `cycles` periods in the exposure, sampled at m times.
export function track({ drift = 0, A = 0, th = 0, cycles = 7 }, m = 4000) {
  const out = [];
  for (let i = 0; i < m; i++) {
    const t = (i + 0.5) / m, s = A * Math.sin(2 * Math.PI * cycles * t);
    out.push([drift * (t - 0.5) + s * Math.cos(th), s * Math.sin(th)]);
  }
  return out;
}

// Jittered PSF: Airy ⊛ (track samples) ⊛ Gaussian(σ per axis), by FFT on the same grid.
export function jitterPSF(P0, n, dx, { sigma = 0, drift = 0, A = 0, th = 0 }) {
  const re = Float64Array.from(P0), im = new Float64Array(n * n);
  fft2d(re, im, n);
  // the track, splatted bilinearly onto a grid centred at (0, 0) (wrapped)
  const kr = new Float64Array(n * n), ki = new Float64Array(n * n), pts = track({ drift, A, th });
  for (const [x, y] of pts) {
    const u = x / dx, v = y / dx, i0 = Math.floor(u), j0 = Math.floor(v), fu = u - i0, fv = v - j0;
    for (const [di, dj, w] of [[0, 0, (1 - fu) * (1 - fv)], [1, 0, fu * (1 - fv)], [0, 1, (1 - fu) * fv], [1, 1, fu * fv]]) {
      const i = (((i0 + di) % n) + n) % n, j = (((j0 + dj) % n) + n) % n;
      kr[j * n + i] += w / pts.length;
    }
  }
  fft2d(kr, ki, n);
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const fx = (i < n / 2 ? i : i - n) / (n * dx), fy = (j < n / 2 ? j : j - n) / (n * dx), g = Math.exp(-2 * Math.PI * Math.PI * sigma * sigma * (fx * fx + fy * fy)), k = j * n + i;
    const ar = re[k] * kr[k] - im[k] * ki[k], ai = re[k] * ki[k] + im[k] * kr[k];
    re[k] = ar * g; im[k] = ai * g;
  }
  fft2d(re, im, n, true);
  // the FFT convolution of a centred PSF with a kernel at the origin stays centred
  return re;
}

// Strehl ratio of Airy ⊛ Gaussian(σ per axis): the peak of the convolution over the Airy peak,
// S = ∫ PSF(r) G(r) 2πr dr / PSF(0), by a radial integral (independent of the FFT).
export function strehlGauss(sigma, eps = 0) {
  if (sigma <= 0) return 1;
  const R = 10 * sigma, N = 10000, dr = R / N, p0 = (airy(0, eps) * Math.PI) / 4;
  let s = 0;
  for (let i = 0; i < N; i++) {
    const r = (i + 0.5) * dr, psf = (airy(Math.PI * r, eps) * Math.PI) / 4, g = Math.exp(-(r * r) / (2 * sigma * sigma)) / (2 * Math.PI * sigma * sigma);
    s += psf * g * 2 * Math.PI * r * dr;
  }
  return s / p0;
}
// The common approximation, treating the core as a Gaussian with the same small-jitter slope:
// S ≈ 1/(1 + (π²/2)(1 + ε²) σ²) with σ in λ/D (ε = 0: an Airy core of the same peak and power).
export const strehlApprox = (sigma, eps = 0) => 1 / (1 + ((Math.PI * Math.PI) / 2) * (1 + eps * eps) * sigma * sigma);

// Encircled energy of an image on the grid (centred at n/2) within radii rs (λ/D).
export function encircled(P, n, dx, rs) {
  const c = n / 2, out = new Float64Array(rs.length);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const r = Math.hypot(x - c, y - c) * dx;
    for (let k = 0; k < rs.length; k++) if (r <= rs[k]) out[k] += P[y * n + x];
  }
  return out;
}

// Everything the page shows: the clean and jittered PSFs, a double star with separation sep (λ/D)
// and flux ratio q along x, their peaks and encircled energies.
export function jitterLab({ eps = 0, sigma = 0, drift = 0, A = 0, th = 0, sep = 1.5, q = 1, n = 256, dx = 0.06 }) {
  const P0 = airyGrid(n, dx, eps), P1 = jitterPSF(P0, n, dx, { sigma, drift, A, th }), c = (n / 2) * n + n / 2;
  const rs = [...Array.from({ length: 40 }, (_, i) => 0.1 + i * 0.1), 1.22];
  // the double star: the jittered PSF plus a shifted copy (shift by whole pixels for exactness)
  const sh = Math.round(sep / dx), D = new Float64Array(n * n);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const xs = (x - Math.round(sh / 2) + n) % n, xt = (x + sh - Math.round(sh / 2) + n) % n; D[y * n + x] = P1[y * n + xs] + q * P1[y * n + xt]; }
  let mx = 0; for (const v of P1) mx = Math.max(mx, v);
  return { n, dx, P0: Float32Array.from(P0), P1: Float32Array.from(P1), D: Float32Array.from(D), strehl: P1[c] / P0[c], peak: mx / P0[c], ee0: encircled(P0, n, dx, rs), ee1: encircled(P1, n, dx, rs), rs };
}
