// The Purkinje shift. In daylight the cones see, with the photopic sensitivity V(λ) peaking at
// 555 nm; at night the rods take over, with the scotopic V′(λ) peaking near 507 nm. In between
// (mesopic vision, about 0.005–5 cd/m²) both work, and the CIE 191:2010 system (MES2) gives the
// mesopic luminance
//   L_mes = (m L_p + (1 − m) L_s V′(λ₀)) / (m + (1 − m) V′(λ₀)),  V′(λ₀) = 683/1699,
//   m = a + b log₁₀ L_mes (0 ≤ m ≤ 1),  a = 0.7670, b = 0.3334,
// solved here by bisection on m for the largest solution, the one the CIE's fixed-point iteration
// settles on (with the original a and b there can be several; Gao et al. 2017). Reds lose brightness against blues as the
// light fades, and colour fades with the cones.
import { CMF, ILLUMINANTS, NWL } from './colordata.js';
import { daylight, adapt, D65_XYZ } from './colorsci.js';
import { CHECKER } from './tlcidata.js';
import { xyzToLinearRGB } from './color.js';

export const LAMBDA = Array.from({ length: NWL }, (_, i) => 380 + 5 * i); // 380 … 780 nm
// CIE 1951 scotopic luminous efficiency V′(λ), 380–780 nm at 5 nm (CVRL database, scvle.csv).
export const VS = [0.000589, 0.001108, 0.002209, 0.00453, 0.00929, 0.01852, 0.03484, 0.0604, 0.0966, 0.1436, 0.1998, 0.2625, 0.3281, 0.3931, 0.455, 0.513, 0.567, 0.62, 0.676, 0.734, 0.793, 0.851, 0.904, 0.949, 0.982, 0.998, 0.997, 0.975, 0.935, 0.88, 0.811, 0.733, 0.65, 0.564, 0.481, 0.402, 0.3288, 0.2639, 0.2076, 0.1602, 0.1212, 0.0899, 0.0655, 0.0469, 0.03315, 0.02312, 0.01593, 0.01088, 0.00737, 0.00497, 0.003335, 0.002235, 0.001497, 0.001005, 0.000677, 0.000459, 0.0003129, 0.0002146, 0.000148, 0.0001026, 7.15e-05, 5.01e-05, 3.533e-05, 2.501e-05, 1.78e-05, 1.273e-05, 9.14e-06, 6.6e-06, 4.78e-06, 3.482e-06, 2.546e-06, 1.87e-06, 1.379e-06, 1.022e-06, 7.6e-07, 5.67e-07, 4.25e-07, 3.196e-07, 2.413e-07, 1.829e-07, 1.39e-07];
export const VP = CMF[1]; // CIE 1931 photopic V(λ) = ȳ
export const KM = 683, KMS = 1699, V0 = KM / KMS, A = 0.767, B = 0.3334;
export const LO = 0.005, HI = 5; // the mesopic range of photopic luminance, cd/m²

// Photopic and scotopic luminance (relative units, same scale) of a spectral radiance on LAMBDA.
export function luminances(spd) {
  let p = 0, s = 0;
  for (let i = 0; i < NWL; i++) { p += spd[i] * VP[i]; s += spd[i] * VS[i]; }
  return { p: KM * p, s: KMS * s };
}
export const spRatio = (spd) => { const { p, s } = luminances(spd); return s / p; };

// MES2 for photopic luminance Lp and scotopic luminance Ls (cd/m²): { m, L } by bisection on m.
const mesOf = (m, Lp, Ls) => (m * Lp + (1 - m) * Ls * V0) / (m + (1 - m) * V0);
const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
export function mesopic(Lp, Ls) {
  const g = (m) => clamp01(A + B * Math.log10(Math.max(mesOf(m, Lp, Ls), 1e-30))) - m;
  if (g(1) >= 0) return { m: 1, L: Lp };
  // the largest root (the one the CIE's fixed-point iteration settles on): scan down from m = 1 for
  // the first sign change, then bisect; with the CIE's a and b there can be more than one root
  let hi = 1, lo = -1;
  for (let k = 199; k >= 0; k--) { const m = k / 200; if (g(m) >= 0) { lo = m; break; } hi = m; }
  if (lo < 0 || (lo === 0 && g(0) === 0)) return { m: 0, L: Ls }; // clipped at m = 0: scotopic
  for (let k = 0; k < 60; k++) { const mid = 0.5 * (lo + hi); if (g(mid) >= 0) lo = mid; else hi = mid; }
  const m = 0.5 * (lo + hi);
  return { m, L: mesOf(m, Lp, Ls) };
}
// The fixed-point iteration that CIE 191 describes (for comparison in the tests).
export function mesopicIterate(Lp, Ls, n = 200) {
  let m = 0.5;
  for (let k = 0; k < n; k++) m = clamp01(A + B * Math.log10(Math.max(mesOf(m, Lp, Ls), 1e-30)));
  return { m, L: mesOf(m, Lp, Ls) };
}

// The mesopic spectral efficiency V_mes(λ) = (m V + (1 − m) V′)/M(m), normalised to peak 1, and the
// wavelength of its peak (parabola through the largest sample and its neighbours).
export function vmes(m) {
  const v = VP.map((p, i) => m * p + (1 - m) * VS[i]), mx = Math.max(...v);
  return v.map((x) => x / mx);
}
export function peak(v) {
  let k = 0;
  for (let i = 1; i < v.length; i++) if (v[i] > v[k]) k = i;
  if (k === 0 || k === v.length - 1) return LAMBDA[k];
  const a = v[k - 1], b = v[k], c = v[k + 1], d = (0.5 * (a - c)) / (a - 2 * b + c);
  return LAMBDA[k] + 5 * d;
}

// Light sources: relative spectral radiance on LAMBDA.
const planck = (l, T) => { const x = l * 1e-9; return 1 / (x ** 5 * Math.expm1(1.4388e-2 / (x * T))); };
const lpsLine = LAMBDA.map((l) => Math.exp(-0.5 * ((l - 589.3) / 1.5) ** 2)); // the sodium D lines on the 5 nm grid
export const SOURCES = {
  day: { spd: daylight(6504) },
  moon: { spd: LAMBDA.map((l) => planck(l, 4100)) }, // sunlight reflected by the Moon, reddened: ≈ 4100 K
  lamp: { spd: ILLUMINANTS.A.spd },
  hps: { spd: ILLUMINANTS.HP1.spd },
  lps: { spd: lpsLine },
  led: { spd: ILLUMINANTS['LED-B3'].spd },
};

// The ColorChecker under a source: for each patch the photopic XYZ and scotopic luminance relative
// to a perfect white under the same source (Y_white = 1, S_white = S/P of the source).
const CHK = CHECKER.map((r) => LAMBDA.map((_, i) => (i < r.length ? r[i] : r[r.length - 1]))); // 380–760 nm, extended flat to 780
export function patches(spd) {
  const W = luminances(spd);
  return CHK.map((r) => {
    let X = 0, Y = 0, Z = 0, S = 0;
    for (let i = 0; i < NWL; i++) { const e = spd[i] * r[i]; X += e * CMF[0][i]; Y += e * CMF[1][i]; Z += e * CMF[2][i]; S += e * VS[i]; }
    const k = KM / W.p;
    return { XYZ: [X * k, Y * k, Z * k], S: (KMS * S) / W.p };
  });
}

// The scene at the adaptation luminance La (cd/m², photopic: the average of the patches, the visual
// field) under a source. MES2 for that field gives m; every patch then gets its mesopic luminance with
// that m, relative to the field's, and a display colour: its colour adapted to the source's white
// (Bradford, to D65), with chroma scaled by m (cones fading to rods) and luminance the mesopic one.
export function scene(La, spd) {
  const P = patches(spd), n = P.length;
  const meanY = P.reduce((a, q) => a + q.XYZ[1], 0) / n, meanS = P.reduce((a, q) => a + q.S, 0) / n, sp = meanS / meanY;
  const field = mesopic(La, La * sp), m = field.m, Lw = La / meanY; // Lw: a perfect white
  let Xw = 0, Yw = 0, Zw = 0;
  for (let i = 0; i < NWL; i++) { Xw += spd[i] * CMF[0][i]; Yw += spd[i] * CMF[1][i]; Zw += spd[i] * CMF[2][i]; }
  const Ws = [(100 * Xw) / Yw, 100, (100 * Zw) / Yw];
  const out = P.map((q) => {
    const Lp = Lw * q.XYZ[1], Ls = Lw * q.S, Lm = mesOf2(m, Lp, Ls), rel = Lm / field.L;
    const xyz = adapt(q.XYZ.map((v) => (100 * v) / Math.max(q.XYZ[1], 1e-9)), Ws, D65_XYZ).map((v) => v / 100);
    const rgb = xyzToLinearRGB(xyz); // colour at unit luminance, seen adapted to the light
    const disp = rgb.map((c) => Math.max(0, rel * (m * c + (1 - m))));
    return { Lp, Ls, Lm, rel, rgb: disp };
  });
  return { m, sp, La, Lw, Lmes: field.L, patches: out };
}
const mesOf2 = (m, Lp, Ls) => (m >= 1 ? Lp : m <= 0 ? Ls : mesOf(m, Lp, Ls));

// How bright patch i looks against patch j (mesopic luminance ratio) at adaptation luminances Las.
export function ratioCurve(spd, i, j, Las) {
  return Las.map((L) => { const s = scene(L, spd); return [L, s.patches[i].Lm / s.patches[j].Lm, s.m]; });
}
