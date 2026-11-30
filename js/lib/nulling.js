// Nulling interferometry. Telescopes at positions r_k (m) are combined with complex weights w_k;
// light from the direction θ (radians on the sky, a 2-vector) reaches the combined output as
// Σ w_k e^{2πi r_k·θ/λ}, so the output's transmission is
//   T(θ) = |Σ w_k e^{2πi r_k·θ/λ}|² / (Σ |w_k|)²,
// 1 where every beam adds in phase. Weights that sum to zero put a dark fringe (a null) on the star.
// A Bracewell pair (1, −1) leaks starlight as θ², a line of four with binomial weights
// (1, −3, 3, −1) as θ⁶; the X-array combines two Bracewell pairs with ±90° and subtracts the two
// outputs (phase chopping), which keeps only the antisymmetric part of the map. Phase shifts can be
// achromatic or made by a delay line (exactly π only at the design wavelength λ₀).
import { makeRng } from './random.js';

export const MAS = Math.PI / (180 * 3600 * 1000); // one milliarcsecond in radians
export const AU = 1.495978707e11, PC = 3.0856775814913673e16, RSUN = 6.957e8, REARTH = 6.371e6, TSUN = 5772;

// The arrays, for a nulling baseline B (m). Each: telescopes [{ x, y, w: [re, im] }] and, for the
// X-array, the second (chopped) state.
export function array(kind, B) {
  if (kind === 'line') return { tel: [-1.5, -0.5, 0.5, 1.5].map((x, i) => ({ x: x * B, y: 0, w: [[1, -3, 3, -1][i], 0] })) };
  if (kind === 'xarray') {
    // LIFE-like rectangle: nulling pairs across the short side B, imaging baseline 6B along y
    const pos = [[-B / 2, -3 * B], [B / 2, -3 * B], [-B / 2, 3 * B], [B / 2, 3 * B]];
    const mk = (s) => pos.map(([x, y], i) => ({ x, y, w: [[1, 0], [-1, 0], [0, s], [0, -s]][i] }));
    return { tel: mk(1), chop: mk(-1) };
  }
  return { tel: [{ x: -B / 2, y: 0, w: [1, 0] }, { x: B / 2, y: 0, w: [-1, 0] }] };
}

// Weights at wavelength λ: an achromatic phase shifter keeps them; a delay line gives the phase
// φ_k λ₀/λ instead of φ_k.
export function weightsAt(tel, lam, lam0, chromatic) {
  if (!chromatic) return tel.map((t) => t.w);
  return tel.map(({ w: [a, b] }) => { const m = Math.hypot(a, b), ph = Math.atan2(b, a) * (lam0 / lam); return [m * Math.cos(ph), m * Math.sin(ph)]; });
}

// Transmission towards (θx, θy) of telescopes tel with weights W at wavelength λ.
export function transmission(tel, W, lam, tx, ty) {
  let re = 0, im = 0, s = 0;
  for (let k = 0; k < tel.length; k++) {
    const ph = (2 * Math.PI * (tel[k].x * tx + tel[k].y * ty)) / lam, c = Math.cos(ph), sn = Math.sin(ph), [a, b] = W[k];
    re += a * c - b * sn; im += a * sn + b * c; s += Math.hypot(a, b);
  }
  return (re * re + im * im) / (s * s);
}
// The map an observation measures: one output, or for the X-array the chopped difference.
export function response(arr, lam, tx, ty, o = {}) {
  const { lam0 = lam, chromatic = false } = o;
  const t = transmission(arr.tel, weightsAt(arr.tel, lam, lam0, chromatic), lam, tx, ty);
  return arr.chop ? t - transmission(arr.chop, weightsAt(arr.chop, lam, lam0, chromatic), lam, tx, ty) : t;
}
// The light of each output (for the X-array, one of the two), used for leakage: the starlight that
// reaches a detector, whether or not chopping later subtracts its mean.
const output = (arr, lam, tx, ty, o = {}) => transmission(arr.tel, weightsAt(arr.tel, lam, o.lam0 ?? lam, o.chromatic), lam, tx, ty);

// Starlight leaking through the null: T averaged over a uniform stellar disc of angular radius θ*
// (Gauss–Legendre in radius, uniform in angle), plus the on-axis transmission at this wavelength.
const GL = (() => {
  const n = 16, x = [], w = [];
  for (let i = 1; i <= n; i++) {
    let z = Math.cos((Math.PI * (i - 0.25)) / (n + 0.5)), pp = 0;
    for (let it = 0; it < 100; it++) {
      let p1 = 1, p2 = 0;
      for (let j = 1; j <= n; j++) { const p3 = p2; p2 = p1; p1 = ((2 * j - 1) * z * p2 - (j - 1) * p3) / j; }
      pp = (n * (z * p1 - p2)) / (z * z - 1);
      const z1 = z; z = z1 - p1 / pp;
      if (Math.abs(z - z1) < 1e-15) break;
    }
    x.push(z); w.push(2 / ((1 - z * z) * pp * pp));
  }
  return { x, w };
})();
export function leakage(arr, lam, thetaStar, o = {}) {
  if (thetaStar <= 0) return output(arr, lam, 0, 0, o);
  const NA = 48;
  let s = 0;
  for (let i = 0; i < GL.x.length; i++) {
    const u = (GL.x[i] + 1) / 2, r = thetaStar * u;
    for (let j = 0; j < NA; j++) { const a = (2 * Math.PI * (j + 0.5)) / NA; s += GL.w[i] * u * output(arr, lam, r * Math.cos(a), r * Math.sin(a), o); }
  }
  return s / NA; // the disc mean 2∫₀¹ u ⟨T⟩ du, with u = (x + 1)/2 and du = dx/2
}
// Exact for the Bracewell pair: ⟨sin² (πBθ_x/λ)⟩ over a disc = ½(1 − 2J₁(k)/k), k = 2πBθ*/λ.
export function bracewellLeak(B, lam, thetaStar) {
  const k = (2 * Math.PI * B * thetaStar) / lam;
  if (k < 1e-6) return (k * k) / 16;
  let t = 1, s = 1;
  for (let m = 1; m < 40; m++) { t *= -(k * k) / 4 / (m * (m + 1)); s += t; }
  return 0.5 * (1 - s);
}

// The instrument's own leak: each telescope's beam with a random piston (OPD rms σ, m) and a random
// amplitude error (relative rms ea), averaged over n seeded realisations: the mean on-axis
// transmission. For a Bracewell pair it approaches (δφ² + δa²)/4 with the differential rms values
// δφ = √2·2πσ/λ and δa = √2·ea.
export function instrumentalNull(arr, lam, sigma, ea, n = 400, seed = 7) {
  const rng = makeRng(seed);
  let s = 0;
  for (let r = 0; r < n; r++) {
    const W = arr.tel.map(({ w: [a, b] }) => {
      const ph = ((2 * Math.PI * sigma) / lam) * rng.g(), g = 1 + ea * rng.g();
      return [g * (a * Math.cos(ph) - b * Math.sin(ph)), g * (a * Math.sin(ph) + b * Math.cos(ph))];
    });
    s += transmission(arr.tel, W, lam, 0, 0);
  }
  return s / n;
}
// Closed forms for small errors and small stars, per arrangement. Independent errors (phase φ =
// 2πσ/λ and amplitude ε per telescope) leak (φ² + ε²)·Σ|w|²/(Σ|w|)²: ½ for the pair, 5/16 for the
// line, ¼ for an X-array output. A small uniform disc (x = πBθ*/λ) leaks x²/4 (pair), 5x⁶/64
// (line: ⟨θx⁶⟩ = 5θ*⁶/64) and x²/8 (an X-array output).
export const INSTR_COEF = { bracewell: 1 / 2, line: 5 / 16, xarray: 1 / 4 };
export const instrumentalLeak = (kind, lam, sigma, ea) => INSTR_COEF[kind] * (((2 * Math.PI * sigma) / lam) ** 2 + ea * ea);
export function smallStarLeak(kind, B, lam, th) {
  const x = (Math.PI * B * th) / lam;
  return kind === 'line' ? (5 * x ** 6) / 64 : kind === 'xarray' ? (x * x) / 8 : (x * x) / 4;
}
export const bracewellInstrumental = (lam, sigma, ea) => (2 * ((2 * Math.PI * sigma) / lam) ** 2 + 2 * ea * ea) / 4;

// Planck's law ratio planet/star at λ, times the area ratio: the planet's contrast in thermal light.
const planck = (lam, T) => 1 / (lam ** 5 * Math.expm1(1.4387769e-2 / (lam * T)));
export function contrast(lam, { Ts = TSUN, Rs = RSUN, Tp, Rp = REARTH }) { return (Rp / Rs) ** 2 * (planck(lam, Tp) / planck(lam, Ts)); }
// The planet's equilibrium temperature (Bond albedo A, fast rotator): T = Ts √(Rs/2a) (1 − A)^¼.
export const tEq = (Ts, Rs, a, A = 0.3) => Ts * Math.sqrt(Rs / (2 * a)) * (1 - A) ** 0.25;

// Everything the page needs for one setting. o = { kind, B, lam, lam0, chromatic, dist (pc),
// Rstar (R☉), Tstar, a (AU), phi (array rotation, rad), sigma (m), ea }.
export function nullingLab(o) {
  const arr = array(o.kind, o.B), d = o.dist * PC, thStar = (o.Rstar * RSUN) / d, thP = (o.a * AU) / d;
  const opt = { lam0: o.lam0, chromatic: o.chromatic };
  // the planet sits at angle φ in the array's frame as the array turns
  const px = thP * Math.cos(-o.phi), py = thP * Math.sin(-o.phi);
  const tP = response(arr, o.lam, px, py, opt), tPout = output(arr, o.lam, px, py, opt);
  const geo = leakage(arr, o.lam, thStar, { lam0: o.lam, chromatic: false }), chrom = output(arr, o.lam, 0, 0, opt), instr = instrumentalNull(arr, o.lam, o.sigma, o.ea);
  const Tp = tEq(o.Tstar, o.Rstar * RSUN, o.a * AU), C = contrast(o.lam, { Ts: o.Tstar, Rs: o.Rstar * RSUN, Tp });
  const N = geo + chrom + instr;
  return { thStar, thP, tP, tPout, geo, chrom, instr, N, Tp, C, ratio: (C * Math.abs(tP)) / N };
}
