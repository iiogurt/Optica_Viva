// Scatter from surface micro-roughness: a random surface with an exponential autocorrelation
// (the K-correlation PSD with C = 2), a thin phase screen in reflection or transmission, and the
// far field by FFT, against the smooth-surface (first-order) theory: BSDF = g²·PSD(f)/λ².
import { fft2d } from './fft.js';
import { makeRng } from './random.js';

export const NG = 512; // grid points per side
export const PER_LAMBDA = 4; // samples per wavelength: dx = λ/4 covers every propagating direction
export const N_GLASS = 1.5;

// Two-sided 2-D PSD (m⁴, or µm⁴ with lengths in µm) of an isotropic surface whose height
// autocorrelation is σ² exp(−r/ℓ): K-correlation A/(1+(Bf)²)^{(C+1)/2} with C = 2, B = 2πℓ.
export function psd(f, sigma, ell) {
  const B = 2 * Math.PI * ell;
  return (2 * Math.PI * sigma * sigma * ell * ell) / Math.pow(1 + B * B * f * f, 1.5);
}

// σ² carried by spatial frequencies f1 ≤ |f| ≤ f2 (closed form of ∫ 2πf PSD df).
export function sigmaBand(sigma, ell, f1, f2) {
  const B = 2 * Math.PI * ell, u = (f) => (f === Infinity ? 0 : 1 / Math.sqrt(1 + B * B * f * f));
  return sigma * Math.sqrt(Math.max(0, u(f1) - u(f2)));
}

// Phase per unit height (rad per length unit of λ): g = 4π cos θ/λ for a mirror; for the rear
// surface of a lens (glass to air, θ the angle in air) g = 2π (n cos θ_g − cos θ)/λ.
export function phaseFactor(kind, lam, th, n = N_GLASS) {
  if (kind === 'lens') { const tg = Math.asin(Math.sin(th) / n); return (2 * Math.PI * (n * Math.cos(tg) - Math.cos(th))) / lam; }
  return (4 * Math.PI * Math.cos(th)) / lam;
}

// TIS: the classic smooth-surface formula, and the scalar result for Gaussian heights.
export const tisSimple = (g, s) => (g * s) ** 2;
export const tisScalar = (g, s) => 1 - Math.exp(-((g * s) ** 2));

// Grid for wavelength lam (length unit of your choice): pitch λ/4, patch L = N λ/4,
// incidence angle snapped so that sin θ/λ falls on an FFT bin (no specular leakage).
export function grid(lam, th, N = NG) {
  const dx = lam / PER_LAMBDA, L = N * dx, per = L / lam, m = Math.round(Math.sin(th) * per);
  return { dx, L, per, m, th: Math.asin(Math.min(1, m / per)) };
}

const signed = (k, N) => (k < N / 2 ? k : k - N);

// A random surface on the grid: Gaussian heights with the PSD above (mean removed).
// Returns two independent realisations (real and imaginary parts of one transform).
export function surface(N, L, sigma, ell, seed = 1) {
  const g = makeRng(seed).g, re = new Float64Array(N * N), im = new Float64Array(N * N), df = 1 / L;
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    if (!x && !y) continue;
    const a = Math.sqrt(psd(df * Math.hypot(signed(x, N), signed(y, N)), sigma, ell)) * df;
    re[y * N + x] = g() * a; im[y * N + x] = g() * a;
  }
  fft2d(re, im, N, true);
  const s = N * N;
  for (let i = 0; i < s; i++) { re[i] *= s; im[i] *= s; }
  return [re, im];
}

// Far field of the phase screen exp(i g h): the share of the light in each FFT bin (sums to 1).
export function farField(h, N, gfac) {
  const re = new Float64Array(N * N), im = new Float64Array(N * N);
  for (let i = 0; i < N * N; i++) { const p = gfac * h[i]; re[i] = Math.cos(p); im[i] = Math.sin(p); }
  fft2d(re, im, N);
  const P = new Float64Array(N * N), n4 = N ** 4;
  for (let i = 0; i < N * N; i++) P[i] = (re[i] * re[i] + im[i] * im[i]) / n4;
  return P;
}

// Bin (x, y) leaves along direction cosines α = sin θ + λ f_x, β = λ f_y; propagating if α² + β² < 1.
export function directions(N, G) {
  const prop = new Uint8Array(N * N), fr = new Float64Array(N * N);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const kx = signed(x, N), ky = signed(y, N), a = (G.m + kx) / G.per, b = ky / G.per, i = y * N + x;
    prop[i] = a * a + b * b < 1 ? 1 : 0;
    fr[i] = Math.hypot(kx, ky) / G.L;
  }
  return { prop, fr };
}

// The whole laboratory: lengths in µm. Returns the scatter shares, the realised σ in the band that
// scatters, ring-averaged BSDF against the first-order theory, and maps for the pictures.
export function scatterLab({ sigma, ell, lam, th = 0, kind = 'mirror', seed = 1, N = NG, maps = true }) {
  const G = grid(lam, th, N), gf = phaseFactor(kind, lam, G.th), [h] = surface(N, G.L, sigma, ell, seed);
  const P = farField(h, N, gf), { prop, fr } = directions(N, G);
  // realised height spectrum in the scattering band
  const re = Float64Array.from(h), im = new Float64Array(N * N);
  fft2d(re, im, N);
  let spec = P[0], tis = 0, evan = 0, sRel2 = 0, sRelModel2 = 0, var2 = 0;
  for (let i = 1; i < N * N; i++) {
    const hk = (re[i] * re[i] + im[i] * im[i]) / N ** 4;
    var2 += hk;
    if (prop[i]) { tis += P[i]; sRel2 += hk; sRelModel2 += psd(fr[i], sigma, ell) / (G.L * G.L); } else evan += P[i];
  }
  // rings in f (log spaced): BSDF = P·L²/λ² per bin, first-order theory g²·PSD(f)/λ²
  const fMin = 1 / G.L, fMax = 2 / lam, NR = 36, lo = Math.log(fMin), span = Math.log(fMax / fMin);
  const sum = new Float64Array(NR), cnt = new Uint32Array(NR), fs = new Float64Array(NR);
  for (let i = 1; i < N * N; i++) {
    if (!prop[i]) continue;
    const r = Math.min(NR - 1, Math.floor(((Math.log(fr[i]) - lo) / span) * NR));
    if (r < 0) continue;
    sum[r] += P[i]; cnt[r]++; fs[r] += fr[i];
  }
  const ring = [];
  for (let r = 0; r < NR; r++) if (cnt[r]) {
    const f = fs[r] / cnt[r];
    ring.push({ f, bsdf: (sum[r] / cnt[r]) * (G.L / lam) ** 2, theory: (gf * gf * psd(f, sigma, ell)) / (lam * lam), n: cnt[r] });
  }
  const out = { G: { ...G, lam }, kind, g: gf, spec, tis, evan, sigmaRel: Math.sqrt(sRel2), sigmaRelModel: Math.sqrt(sRelModel2), sigmaGrid: Math.sqrt(var2), ring };
  if (!maps) return out;
  // far-field map over the unit disc of direction cosines (2·per bins across), log10 of BSDF·cos θs
  const M = Math.min(N, 2 * Math.round(G.per)), far = new Float32Array(M * M), c = M / 2;
  for (let j = 0; j < M; j++) for (let i = 0; i < M; i++) {
    const a = (i - c + 0.5) / (M / 2), b = (j - c + 0.5) / (M / 2), q = 1 - a * a - b * b;
    if (q <= 0) { far[j * M + i] = NaN; continue; }
    const kx = Math.round(a * G.per) - G.m, ky = Math.round(b * G.per), x = ((kx % N) + N) % N, y = ((ky % N) + N) % N;
    far[j * M + i] = Math.log10(Math.max(1e-30, P[y * N + x] * (G.L / lam) ** 2 * Math.sqrt(q)));
  }
  // surface map, every other point (in nm)
  const S = N / 2, hm = new Float32Array(S * S);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) hm[y * S + x] = h[2 * y * N + 2 * x] * 1e3;
  out.far = far; out.M = M; out.hm = hm; out.S = S; out.specIdx = [Math.round(c + G.m), c];
  return out;
}
