// The green flash. Near the horizon the air bends sunlight by about half a degree, a little more for
// green light than for red, so the Sun's images in different colours are stacked: the green one a
// few arcseconds higher. Blue and violet are scattered away over the long path, so when the red
// image has set, the last sliver is green. Layers of warm or cold air near the surface (mirages)
// can stretch that sliver and make the flash longer.
//
// Rays are traced from the observer outwards through a spherically stratified atmosphere: with
// arc length s, height z, geocentric angle φ and local elevation ψ,
//   dz/ds = sin ψ,  dφ/ds = cos ψ/(R_E + z),  dψ/ds = cos ψ·(1/(R_E + z) + n′/n),
// (fourth-order Runge–Kutta), which conserves Bouguer's invariant n·r·cos ψ and needs no special
// care at turning points. Above 100 km the ray is straight; its direction there, ψ − φ, is the
// true elevation of the source seen at apparent elevation a. Air: a lapse rate of 6.5 K/km to the
// tropopause (11 km), isothermal above, a surface layer and an optional warm layer (inversion),
// pressure from hydrostatic balance; (n − 1) = K·P/T at 550 nm (as in the mirage laboratory)
// scaled by Edlén's dispersion. The wavelength dependence is traced at three wavelengths and
// interpolated quadratically in (n − 1). Extinction (Rayleigh, aerosol, ozone) is integrated along
// each traced ray.
import { airRefractivity } from './adc.js';
import { densities, opticalDepth } from './sky.js';
import { cmf, xyzToLinearRGB } from './color.js';

export const RE = 6.371e6, TOP = 1e5;
const G = 9.80665, RD = 287.05, LAPSE = -0.0065, ZT = 11000;
const K = (2.77e-4 * 288.15) / 1013.25; // (n − 1) per hPa/K at 550 nm
export const ARCSEC = Math.PI / 648000, ARCMIN = Math.PI / 10800, DEG = Math.PI / 180;
export const SUN_R = 16 * ARCMIN; // the Sun's angular radius (≈ 15.7′–16.3′ over the year)
export const disp = (lam) => airRefractivity(lam) / airRefractivity(550); // (n − 1)(λ)/(n − 1)(550)
export const TRACE = [430, 550, 680];
export let STEP = 2; // step-size factor away from thin layers (for convergence tests)
export const setStep = (v) => { STEP = v; };

// The air: temperature (K) at height z (m) and its slope; atm = { Ta (°C), dT, h, dI, zi, wi }.
export function air(atm = {}) {
  const { Ta = 15, dT = 0, h = 1, dI = 0, zi = 20, wi = 3, P0 = 1013.25 } = atm;
  const T = (z) => Ta + 273.15 + LAPSE * Math.min(z, ZT) + dT * Math.exp(-Math.max(0, z) / h) + (dI ? dI / (1 + Math.exp(-(z - zi) / wi)) : 0);
  const Tp = (z) => (z < ZT ? LAPSE : 0) - (z > 0 ? (dT / h) * Math.exp(-z / h) : 0) + (dI ? ((dI / wi) * Math.exp(-(z - zi) / wi)) / (1 + Math.exp(-(z - zi) / wi)) ** 2 : 0);
  // pressure by hydrostatic balance on a table: 0.25 m steps to 2 km, 25 m above (trapezoids in 1/T)
  const F = 0.25, N1 = 8000, C = 25, N2 = Math.ceil((TOP + 2000 - 2000) / C), lp = new Float64Array(N1 + N2 + 2);
  lp[0] = Math.log(P0);
  for (let i = 1; i <= N1; i++) { const z = i * F; lp[i] = lp[i - 1] - (G / RD) * 0.5 * (1 / T(z - F) + 1 / T(z)) * F; }
  for (let i = 1; i <= N2 + 1; i++) { const z = 2000 + i * C; lp[N1 + i] = lp[N1 + i - 1] - (G / RD) * 0.5 * (1 / T(z - C) + 1 / T(z)) * C; }
  const P = (z) => {
    const zz = Math.max(0, z);
    let u, k;
    if (zz < 2000) { u = zz / F; k = Math.min(N1 - 1, u | 0); } else { u = N1 + (zz - 2000) / C; k = Math.min(N1 + N2, u | 0); }
    return Math.exp(lp[k] + (lp[k + 1] - lp[k]) * (u - k));
  };
  // refractivity N = K·P/T at 550 nm and its slope N′ = K(P′T − PT′)/T², P′ = −Pg/(R_d T),
  // tabulated on the same grid (linear interpolation between nodes)
  const NT = new Float64Array(N1 + N2 + 2), NP = new Float64Array(N1 + N2 + 2);
  for (let i = 0; i < NT.length; i++) {
    const z = i <= N1 ? i * F : 2000 + (i - N1) * C, t = T(z), p = Math.exp(lp[i]);
    NT[i] = (K * p) / t; NP[i] = (K * ((-p * G) / (RD * t) * t - p * Tp(z))) / (t * t);
  }
  const look = (tab, z) => {
    const zz = Math.max(0, z);
    let u, k;
    if (zz < 2000) { u = zz / F; k = Math.min(N1 - 1, u | 0); } else { u = N1 + (zz - 2000) / C; k = Math.min(N1 + N2, u | 0); }
    return tab[k] + (tab[k + 1] - tab[k]) * (u - k);
  };
  const N = (z) => look(NT, z), Np = (z) => look(NP, z);
  // where the air has thin layers: the surface layer and the inversion (fine steps there)
  const thin = (z) => z < 6 * h + 1 || (dI !== 0 && Math.abs(z - zi) < 8 * wi);
  return { T, Tp, P, N, Np, thin, scale: Math.min(h, dI ? wi : Infinity, 50) };
}

// One ray from height z0 at apparent elevation a (rad) for refractivity scale D (1 at 550 nm).
// Returns { t: true elevation (rad) or NaN if it meets the surface, col: [Rayleigh, aerosol,
// ozone] columns along the path, inv: [first, last] Bouguer invariant, path (keep > 0) }.
export function trace(A, z0, a, D = 1, { keep = 0, col = true } = {}) {
  let z = z0, phi = 0, psi = a, s = 0;
  const nn = (zz) => 1 + D * A.N(zz);
  const lg = (zz) => (D * A.Np(zz)) / (1 + D * A.N(zz)); // n′/n
  const f = (zz, ps) => [Math.sin(ps), Math.cos(ps) / (RE + zz), Math.cos(ps) * (1 / (RE + zz) + lg(zz))];
  const inv0 = nn(z) * (RE + z) * Math.cos(psi), path = keep ? [[0, z]] : null, cc = [0, 0, 0];
  let k = 0;
  while (z < TOP) {
    const fine = A.thin(z), h = fine ? Math.min(40, Math.max(0.5, (0.25 * A.scale) / Math.max(Math.abs(Math.sin(psi)), 1e-4))) : (z < 1000 ? 120 : z < 20000 ? 600 : 2500) * STEP;
    const k1 = f(z, psi), k2 = f(z + 0.5 * h * k1[0], psi + 0.5 * h * k1[2]), k3 = f(z + 0.5 * h * k2[0], psi + 0.5 * h * k2[2]), k4 = f(z + h * k3[0], psi + h * k3[2]);
    const zn = z + (h / 6) * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]);
    if (col) { const d = densities(0.5 * (z + zn)); cc[0] += d[0] * h; cc[1] += d[1] * h; cc[2] += d[2] * h; }
    phi += (h / 6) * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1]);
    const prev = psi;
    psi += (h / 6) * (k1[2] + 2 * k2[2] + 2 * k3[2] + k4[2]);
    // a ray that turns from rising to falling comes back down (Bouguer's invariant makes the
    // turning height a ceiling): it meets the sea or is trapped in a duct, and never reaches space
    if (prev > 0 && psi <= 0) return { t: NaN, col: null, inv: [inv0, NaN], path, trapped: true };
    z = zn; s += h;
    if (path && ++k % keep === 0) path.push([s * Math.cos(a), z]);
    if (z <= 0) return { t: NaN, col: null, inv: [inv0, NaN], path };
  }
  return { t: psi - phi, col: cc, inv: [inv0, nn(z) * (RE + z) * Math.cos(psi)], path };
}

// Bennett's formula for the refraction at apparent elevation h (degrees), in arcminutes, for
// 10 °C and 1010 hPa (Bennett 1982).
export const bennett = (hDeg) => 1 / Math.tan(((hDeg + 7.31 / (hDeg + 4.4)) * Math.PI) / 180);

// True elevation at wavelength λ (nm) from the three traced ones: quadratic in (n − 1).
const DT = TRACE.map(disp);
export function interpT(t3, lam) {
  const d = disp(lam), [a, b, c] = DT;
  return t3[0] * ((d - b) * (d - c)) / ((a - b) * (a - c)) + t3[1] * ((d - a) * (d - c)) / ((b - a) * (b - c)) + t3[2] * ((d - a) * (d - b)) / ((c - a) * (c - b));
}

// The mapping from apparent to true elevation on a grid of apparent elevations, with the columns
// for extinction. o = { atm, z0, aLo, aHi, n }.
export function mapping(o) {
  const A = air(o.atm), as = [], t3 = [], cols = [];
  for (let i = 0; i < o.n; i++) {
    const a = o.aLo + ((o.aHi - o.aLo) * i) / (o.n - 1), r = TRACE.map((l, j) => trace(A, o.z0, a, DT[j], { col: j === 1 }));
    as.push(a); t3.push(r.map((q) => q.t)); cols.push(r[1].col);
  }
  return { as, t3, cols };
}

// Wavelengths of the picture and their colour weights; the Sun as a 5772 K blackbody with limb
// darkening I(μ) = 1 − u(1 − μ), u = 0.6.
export const LAMS = Array.from({ length: 16 }, (_, i) => 400 + 20 * i); // 400 … 700 nm
const planck = (l, T) => { const m = l * 1e-9; return 1 / (m ** 5 * Math.expm1(1.4388e-2 / (m * T))); };
const SUN = LAMS.map((l) => planck(l, 5772) / planck(550, 5772));
const CMF = LAMS.map((l) => cmf(l));
const U = 0.6;
const limb = (rho2) => (rho2 >= 1 ? 0 : 1 - U * (1 - Math.sqrt(1 - rho2)));

// For every grid row: per wavelength the true elevation and the transmission (NaN/0 where the ray
// meets the sea). atmX = { aod, alpha, ozone } for the extinction.
export function rows(M, atmX = {}) {
  return M.as.map((a, i) => {
    if (!M.cols[i] || M.t3[i].some((v) => !Number.isFinite(v))) return null;
    return { a, t: LAMS.map((l) => interpT(M.t3[i], l)), T: LAMS.map((l) => Math.exp(-opticalDepth(M.cols[i], l, atmX))) };
  });
}

// The picture: W × H samples, apparent elevations e0 … e1 (rows, top = e1) and azimuths ±halfAz;
// the Sun's centre at true elevation s. Linear RGB per sample, relative to the unattenuated Sun's
// centre (Y = 1). Rows whose rays meet the sea are flagged in `sea`.
export function sunsetImage(R, as, { s, e0, e1, halfAz, W, H }) {
  const img = new Float32Array(3 * W * H), sea = new Uint8Array(H), ref = LAMS.reduce((acc, _, k) => acc + SUN[k] * CMF[k][1], 0);
  const lo = as[0], step = (as[as.length - 1] - lo) / (as.length - 1);
  for (let j = 0; j < H; j++) {
    const a = e1 - ((j + 0.5) / H) * (e1 - e0), u = (a - lo) / step, k = Math.floor(u);
    if (k < 0 || k >= as.length - 1) continue;
    const r0 = R[k], r1 = R[k + 1], f = u - k;
    if (!r0 || !r1) { sea[j] = 1; continue; }
    const tl = LAMS.map((_, q) => r0.t[q] + (r1.t[q] - r0.t[q]) * f), Tl = LAMS.map((_, q) => r0.T[q] + (r1.T[q] - r0.T[q]) * f);
    // each wavelength sample stands for a 20 nm band: its disc's edge is spread over the band's spread
    // of images (and at least one sample), so the stacked colours blend instead of stepping
    const pix = (e1 - e0) / H, wq = LAMS.map((_, q) => Math.max(pix, Math.abs(tl[Math.min(q + 1, LAMS.length - 1)] - tl[Math.max(q - 1, 0)]) / (q > 0 && q < LAMS.length - 1 ? 2 : 1)));
    for (let i = 0; i < W; i++) {
      const x = ((2 * (i + 0.5)) / W - 1) * halfAz;
      let X = 0, Y = 0, Z = 0;
      for (let q = 0; q < LAMS.length; q++) {
        const dy = tl[q] - s, rho = Math.sqrt(x * x + dy * dy), cov = (SUN_R - rho) / wq[q] + 0.5;
        if (cov <= 0) continue;
        const v = SUN[q] * Tl[q] * limb(Math.min(rho * rho, SUN_R * SUN_R * 0.999999) / (SUN_R * SUN_R)) * Math.min(1, cov);
        X += v * CMF[q][0]; Y += v * CMF[q][1]; Z += v * CMF[q][2];
      }
      if (Y > 0) { const rgb = xyzToLinearRGB([X / ref, Y / ref, Z / ref]), o = 3 * (j * W + i); img[o] = rgb[0]; img[o + 1] = rgb[1]; img[o + 2] = rgb[2]; }
    }
  }
  return { img, sea, W, H };
}

// The light that is still above the horizon with the Sun's centre at true elevation s: its spectrum
// relative to the unattenuated Sun. Each grid row is split into `sub` slices (true elevation and
// transmission interpolated); each slice adds the chord of the limb-darkened disc at its offset,
// ∫ I dx = (1 − u)·2c + u·(π/2)c² (R = 1, c = √(1 − y²)).
export function visibleSpectrum(R, M, s, sub = 8) {
  const F = LAMS.map(() => 0), da = (M.as[M.as.length - 1] - M.as[0]) / (M.as.length - 1) / sub, full = Math.PI * (1 - U / 3);
  for (let i = 0; i + 1 < R.length; i++) {
    const r0 = R[i], r1 = R[i + 1];
    if (!r0 || !r1) continue;
    for (let q = 0; q < LAMS.length; q++) {
      const ta = r0.t[q], tb = r1.t[q];
      if (Math.min(ta, tb) - s >= SUN_R || Math.max(ta, tb) - s <= -SUN_R) continue;
      for (let m = 0; m < sub; m++) {
        const f = (m + 0.5) / sub, y = (ta + (tb - ta) * f - s) / SUN_R;
        if (y <= -1 || y >= 1) continue;
        const c = Math.sqrt(1 - y * y);
        F[q] += ((1 - U) * 2 * c + U * (Math.PI / 2) * c * c) * (da / SUN_R) * (r0.T[q] + (r1.T[q] - r0.T[q]) * f);
      }
    }
  }
  return F.map((v) => v / full);
}
// Colour (linear RGB, Y = luminance relative to the unattenuated Sun) of a spectrum F on LAMS.
export function colourOf(F) {
  let X = 0, Y = 0, Z = 0, ref = 0;
  for (let q = 0; q < LAMS.length; q++) { X += SUN[q] * F[q] * CMF[q][0]; Y += SUN[q] * F[q] * CMF[q][1]; Z += SUN[q] * F[q] * CMF[q][2]; ref += SUN[q] * CMF[q][1]; }
  return { rgb: xyzToLinearRGB([X / ref, Y / ref, Z / ref]), Y: Y / ref };
}

// The sunset as a sequence: the Sun's centre from s0 down to s1 (true elevation, rad) in n steps;
// for each, the colour and brightness of what is left above the horizon.
export function timeline(R, M, s0, s1, n = 160) {
  const out = [];
  for (let i = 0; i < n; i++) { const s = s0 + ((s1 - s0) * i) / (n - 1), c = colourOf(visibleSpectrum(R, M, s)); out.push({ s, Y: c.Y, rgb: c.rgb }); }
  return out;
}
// The flash: the last stretch of the sunset during which the remaining light is green (its linear-RGB
// green channel the largest), ending at the last such frame above `floor` of the full Sun (a fainter
// blue or violet tail, if any, is ignored: extinction has removed nearly all of it).
export function flashSpan(tl, floor = 1e-14) {
  const green = (q) => q.Y > floor && q.rgb[1] > q.rgb[0] && q.rgb[1] > q.rgb[2];
  let i1 = -1;
  for (let i = 0; i < tl.length; i++) if (green(tl[i])) i1 = i;
  if (i1 < 0) return { ds: 0, i0: -1, i1: -1 };
  let i0 = i1;
  while (i0 > 0 && green(tl[i0 - 1])) i0--;
  return { ds: tl[i0].s - tl[i1].s, i0, i1 };
}

// Everything that depends on the air and the observer (worker): the mapping and extinction per grid
// row, the apparent horizon, the sunset sequence, the flash, refraction curves and the temperature.
// o = { atm, z0, aod, n }. The picture for a given Sun position is drawn from `rows` (sunsetImage).
export function greenFlashLab(o) {
  const A = air(o.atm), dip = Math.acos(RE / (RE + Math.max(o.z0, 0.01)));
  const M = mapping({ atm: o.atm, z0: o.z0, aLo: -dip - 0.15 * DEG, aHi: 1.2 * DEG, n: o.n || 400 });
  const R = rows(M, { aod: o.aod, alpha: 1.3, ozone: true });
  const ih = R.findIndex((r) => r), hz = ih >= 0 ? M.as[ih] : 0;
  // the lowest true elevation still seen anywhere (with an inferior mirage the mapping folds, and
  // this is not the horizon ray's): the Sun's last light is set by it
  let tH = Infinity;
  for (let i = 0; i < R.length; i++) if (R[i]) tH = Math.min(tH, interpT(M.t3[i], 550));
  if (!Number.isFinite(tH)) tH = 0;
  // the sequence: from the lower limb on the horizon to after the last light; then every 0.5″ over
  // the last arcminute
  const s0 = tH + SUN_R, s1 = tH - SUN_R - 4 * ARCMIN;
  const coarse = timeline(R, M, s0, s1, 160), lastI = coarse.reduce((k, q, i) => (q.Y > 1e-14 ? i : k), 0), sl = coarse[lastI].s;
  const fine = timeline(R, M, sl + 60 * ARCSEC, sl - 20 * ARCSEC, 161);
  const tl = [...coarse.filter((q) => q.s > sl + 60 * ARCSEC), ...fine];
  const curve = M.as.map((a, i) => (R[i] ? [a, a - interpT(M.t3[i], 650), a - interpT(M.t3[i], 530), a - interpT(M.t3[i], 450)] : null)).filter((q, i) => q && i % 3 === 0);
  const zs = [0, 0.5, 1, 2, 3, 5, 8, 12, 20, 30, 50, 80, 120, 200];
  return { as: M.as, rows: R, hz, dip, tH, tl, flash: flashSpan(tl), curve, temp: zs.map((z) => [A.T(z) - 273.15, z]) };
}
