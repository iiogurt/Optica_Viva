// Electron-multiplying CCDs: an avalanche register of N stages, each multiplying an electron with a
// small probability p, so the mean gain is G = (1 + p)^N, with an excess-noise factor F² → 2; the
// output distribution for n input electrons (an Erlang distribution at high gain); signal-to-noise
// against a conventional CCD; photon counting by thresholding each frame; and simulated frames.
import { makeRng } from './random.js';

// Mean gain of N stages with multiplication probability p, and the p that gives gain G.
export const gainOf = (p, N) => (1 + p) ** N;
export const probFor = (G, N) => G ** (1 / N) - 1;

// Excess-noise factor F² = σ²_out/(G² σ²_in) of the register (Robbins & Hadwen 2003):
// F² = 2(G − 1)G^{−(N+1)/N} + 1/G, which tends to 2 for large G.
export const excess2 = (G, N) => (G <= 1 ? 1 : 2 * (G - 1) * G ** (-(N + 1) / N) + 1 / G);

// Monte-Carlo of the register: n electrons through N stages (exact binomial per stage while the
// count is small, normal approximation beyond 400 electrons).
export function register(n, p, N, rng) {
  for (let s = 0; s < N; s++) {
    if (n < 400) { let add = 0; for (let i = 0; i < n; i++) if (rng.u() < p) add++; n += add; }
    else n += Math.max(0, Math.round(n * p + Math.sqrt(n * p * (1 - p)) * rng.g()));
  }
  return n;
}

// Output distribution for n ≥ 1 input electrons at high gain (Basden, Haniff & Mackay 2003):
// p(x|n) = x^{n−1} e^{−x/G}/(G^n (n−1)!), and its tail P(x > T | n) = e^{−T/G} Σ_{k<n} (T/G)^k/k!.
export function outPdf(x, n, G) {
  if (x <= 0) return 0;
  let lg = 0; for (let k = 2; k < n; k++) lg += Math.log(k);
  return Math.exp((n - 1) * Math.log(x) - x / G - n * Math.log(G) - lg);
}
export function outTail(T, n, G) {
  if (n <= 0) return 0;
  const a = T / G; let term = 1, s = 1;
  for (let k = 1; k < n; k++) { term *= a / k; s += term; }
  return Math.exp(-a) * s;
}

const poisson = (k, m) => { if (m <= 0) return k ? 0 : 1; let lg = 0; for (let i = 2; i <= k; i++) lg += Math.log(i); return Math.exp(k * Math.log(m) - m - lg); };
const erfc = (x) => { // Numerical Recipes' erfcc (Chebyshev fit, relative error below 1.2·10⁻⁷ everywhere)
  const z = Math.abs(x), t = 1 / (1 + 0.5 * z);
  const r = t * Math.exp(-z * z - 1.26551223 + t * (1.00002368 + t * (0.37409196 + t * (0.09678418 + t * (-0.18628806 + t * (0.27886807 + t * (-1.13520398 + t * (1.48851587 + t * (-0.82215223 + t * 0.17087277)))))))));
  return x >= 0 ? r : 2 - r;
};
// Gaussian tail Q(z) = P(read noise > z σ)
export const gaussTail = (z) => 0.5 * erfc(z / Math.SQRT2);

// Signal-to-noise per pixel after M frames. S: photo-electrons per pixel per frame; D: dark electrons
// (plus clock-induced charge for the EMCCD) per frame; sr: read noise (electrons rms at the output).
export const snrCCD = (S, D, sr, M = 1) => (S * Math.sqrt(M)) / Math.sqrt(S + D + sr * sr);
export const snrEM = (S, D, sr, G, F2, M = 1) => (S * Math.sqrt(M)) / Math.sqrt(F2 * (S + D) + (sr / G) ** 2);
export const snrIdeal = (S, M = 1) => Math.sqrt(S * M);
// An ordinary CCD taking one exposure as long as all M frames together: read noise paid once.
export const snrCCDLong = (S, sr, M = 1) => (M * S) / Math.sqrt(M * S + sr * sr);

// Photon counting: a pixel counts 1 in a frame if its output exceeds T (electrons at the output).
// With Poisson input of mean m = S + c: P(count) = Σ_n Pois(n; m) P(x > T | n), plus read-noise false
// counts Q(T/σ) when no electron arrived (read noise neglected for n ≥ 1, whose outputs are ~G ≫ σ).
export function countProb(m, G, T, sr) {
  let p = poisson(0, m) * gaussTail(T / sr);
  for (let n = 1; n < 200; n++) { const w = poisson(n, m); p += w * outTail(T, n, G); if (n > m && w < 1e-14) break; }
  return p;
}
// SNR of photon counting over M frames: the rate is estimated from the fraction of frames that count,
// so σ_S = √(p(1 − p)/M) / (dp/dS) (the delta method), with c clock-induced charge per frame.
export function snrPC(S, c, G, T, sr, M = 1) {
  const p = countProb(S + c, G, T, sr), h = Math.max(1e-6, S * 1e-4), dp = (countProb(S + c + h, G, T, sr) - countProb(Math.max(0, S + c - h), G, T, sr)) / (S + c - Math.max(0, S + c - h) + h);
  if (p > 1 - 1e-6 || dp <= 1e-12) return 0; // saturated: every frame counts, nothing left to measure
  return S / (Math.sqrt((p * (1 - p)) / M) / dp);
}

// A faint scene: a spiral galaxy with a bulge and a few stars, peak 1, on a w × h grid.
export function scene(w, h) {
  const a = new Float32Array(w * h), cx = w * 0.45, cy = h * 0.5;
  const stars = [[0.12, 0.2, 0.8], [0.85, 0.25, 0.5], [0.78, 0.78, 1], [0.2, 0.8, 0.3], [0.62, 0.12, 0.25]];
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const dx = (x - cx) / (w * 0.3), dy = (y - cy) / (h * 0.3), r = Math.hypot(dx * 1, dy * 1.6), th = Math.atan2(dy * 1.6, dx);
    const arms = 0.5 + 0.5 * Math.cos(2 * th - 4 * Math.log(r + 0.05));
    let v = 0.9 * Math.exp(-r / 0.12) + 0.45 * Math.exp(-r / 0.45) * (0.35 + 0.65 * arms ** 2);
    for (const [sx, sy, b] of stars) v += b * Math.exp(-((x - sx * w) ** 2 + (y - sy * h) ** 2) / 1.6);
    a[y * w + x] = Math.min(1, v);
  }
  return a;
}

// Simulated stacks of M frames for the three ways of reading: a conventional CCD (read noise sr),
// the EMCCD in linear mode (output divided by G), and photon counting (threshold T, coincidence
// corrected by −ln(1 − f)). Scene values times peak = photo-electrons per pixel per frame.
export function simulate({ w = 96, h = 64, peak = 0.3, M = 20, sr = 10, G = 300, c = 0.005, D = 0, k = 5, seed = 7, truth = null }) {
  const rng = makeRng(seed), sc = truth || scene(w, h), T = k * sr, F = [new Float32Array(w * h), new Float32Array(w * h), new Float32Array(w * h)];
  for (let f = 0; f < M; f++) for (let i = 0; i < w * h; i++) {
    const m = sc[i] * peak + D;
    // conventional CCD
    F[0][i] += rng.poisson(m) + sr * rng.g();
    // EMCCD: photo-electrons plus clock-induced charge through the register (Erlang at high gain)
    const n = rng.poisson(m + c);
    let x = 0;
    if (n > 30) x = n * G + Math.sqrt(n) * G * rng.g();
    else for (let j = 0; j < n; j++) x -= G * Math.log(rng.u());
    x += sr * rng.g();
    F[1][i] += x / G;
    F[2][i] += x > T ? 1 : 0;
  }
  // linear modes: subtract the known mean clock-induced charge; photon counting: invert the counted
  // fraction for coincidences (−ln(1 − f)), correct for the share e^{−T/G} of single electrons lost
  // below the threshold, and subtract the clock-induced charge
  const keep = Math.exp(-T / G);
  for (let i = 0; i < w * h; i++) { F[0][i] /= M; F[1][i] = F[1][i] / M - c; const fr = Math.min(F[2][i] / M, 1 - 1 / (2 * M)); F[2][i] = -Math.log(1 - fr) / keep - c; }
  return { w, h, truth: sc, peak, M, frames: F };
}

// Output histogram for the current light level: probability density of the output (in units of G)
// for a pixel receiving mean m electrons, with read noise sr, on a grid of xs.
export function histogram(m, G, sr, xs) {
  const pdf = new Float64Array(xs.length), parts = [];
  const p0 = poisson(0, m), g = (x) => Math.exp(-0.5 * (x / sr) ** 2) / (sr * Math.sqrt(2 * Math.PI));
  for (let n = 1; n <= 3; n++) parts.push(new Float64Array(xs.length));
  xs.forEach((u, i) => {
    const x = u * G;
    let v = p0 * g(x) * G;
    for (let n = 1; n < 60; n++) { const w = poisson(n, m); if (w < 1e-12 && n > m) break; const d = w * outPdf(x, n, G) * G; v += d; if (n <= 3) parts[n - 1][i] = d; }
    pdf[i] = v;
  });
  return { pdf, parts, p0 };
}
