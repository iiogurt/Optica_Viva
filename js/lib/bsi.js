// Back-side illumination. Light reaches the silicon of a front-illuminated (FSI) sensor through the
// dielectric and metal wiring stack above the photodiodes; a back-illuminated (BSI) sensor is turned
// over and thinned so light enters the bare silicon from the back. The page computes the silicon's
// absorbed fraction with a coherent transfer matrix of absorbing layers (normal incidence), which
// gives surface reflection, the depth of absorption and the near-infrared fringes of thin devices,
// and a geometric model of how much of a microlens's spot lands on the photodiode at an angle.
//
// Silicon's optical constants are Green's (2008) 300 K table (sidata.js), interpolated.
import { SI_L0, SI_DL, SI_N, SI_K } from './sidata.js';

// ---- complex arithmetic on [re, im] ----
const cmul = (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
const cadd = (a, b) => [a[0] + b[0], a[1] + b[1]];
const cdiv = (a, b) => { const q = b[0] * b[0] + b[1] * b[1]; return [(a[0] * b[0] + a[1] * b[1]) / q, (a[1] * b[0] - a[0] * b[1]) / q]; };
const abs2 = (a) => a[0] * a[0] + a[1] * a[1];
const I = [0, 1];

// cos δ and sin δ for complex δ = a + ib, both multiplied by e^(−|b|) to stay finite in thick
// absorbing layers; the factor is returned as its logarithm.
function trigS(a, b) {
  const e = Math.exp(-2 * Math.abs(b)), ch = (1 + e) / 2, sh = (Math.sign(b) * (1 - e)) / 2;
  return { c: [Math.cos(a) * ch, -Math.sin(a) * sh], s: [Math.sin(a) * ch, Math.cos(a) * sh], log: Math.abs(b) };
}

// Characteristic matrix of a layer of complex index ñ = n − ik (as [n, −k]) and thickness x (nm),
// applied to the tangential fields [E, H] at its far side.
function step(nc, x, lam, E, H) {
  const t = trigS((2 * Math.PI * nc[0] * x) / lam, (2 * Math.PI * nc[1] * x) / lam);
  return { E: cadd(cmul(t.c, E), cmul(cmul(I, t.s), cdiv(H, nc))), H: cadd(cmul(cmul(cmul(I, nc), t.s), E), cmul(t.c, H)), log: t.log };
}

// Normal-incidence multilayer of absorbing layers. layers: [{ n: [n, −k], d (nm) }] from the
// incident side; n0 real; ns the exit medium [n, −k] (semi-infinite). Returns R, T and the absorbed
// fraction of each layer (R + T + ΣA = 1).
export function stack(layers, n0, ns, lam) {
  let E = [1, 0], H = ns.slice(), log = 0;
  const at = [{ E, H, log }];
  for (let j = layers.length - 1; j >= 0; j--) {
    const r = step(layers[j].n, layers[j].d, lam, E, H);
    E = r.E; H = r.H; log += r.log;
    at.unshift({ E, H, log });
  }
  const top = at[0], sum = cadd([n0 * E[0], n0 * E[1]], H), den = abs2(sum) / (4 * n0);
  const flux = (p) => (cmul(p.E, [p.H[0], -p.H[1]])[0] / den) * Math.exp(2 * (p.log - top.log));
  const R = abs2(cdiv(cadd([n0 * E[0], n0 * E[1]], [-H[0], -H[1]]), sum));
  const F = at.map(flux), A = layers.map((_, j) => F[j] - F[j + 1]);
  return { R, T: F[layers.length], A, flux: F };
}

// Absorbed power per nm of depth inside layer j (fraction of the incident power), at nz depths from
// the layer's entrance; integrates to A[j].
export function profile(layers, n0, ns, lam, j, nz = 200) {
  let E = [1, 0], H = ns.slice(), log = 0;
  for (let i = layers.length - 1; i > j; i--) { const r = step(layers[i].n, layers[i].d, lam, E, H); E = r.E; H = r.H; log += r.log; }
  const Eb = E, Hb = H, logB = log;
  for (let i = j; i >= 0; i--) { const r = step(layers[i].n, layers[i].d, lam, E, H); E = r.E; H = r.H; log += r.log; }
  const den = abs2(cadd([n0 * E[0], n0 * E[1]], H)) / (4 * n0), nc = layers[j].n, L = layers[j].d;
  const kfac = (4 * Math.PI * nc[0] * -nc[1]) / lam, out = new Float64Array(nz);
  for (let i = 0; i < nz; i++) {
    const z = ((i + 0.5) / nz) * L, r = step(nc, L - z, lam, Eb, Hb);
    out[i] = ((kfac * abs2(r.E)) / den) * Math.exp(2 * (logB + r.log - log));
  }
  return out;
}

// ---- silicon ----
export const N_OX = 1.46;
export const SI_RANGE = [SI_L0, SI_L0 + SI_DL * (SI_N.length - 1)];
// n interpolated linearly, k logarithmically (it falls by orders of magnitude towards the band gap).
function interp(lam) {
  const x = Math.min(SI_N.length - 1 - 1e-9, Math.max(0, (lam - SI_L0) / SI_DL)), i = Math.floor(x), f = x - i;
  return { n: SI_N[i] * (1 - f) + SI_N[i + 1] * f, k: Math.exp(Math.log(SI_K[i]) * (1 - f) + Math.log(SI_K[i + 1]) * f) };
}
export const nSi = (lam) => interp(lam).n;
export const kSi = (lam) => interp(lam).k;
// absorption coefficient α = 4πk/λ, per cm
export const alphaSi = (lam) => (4 * Math.PI * kSi(lam)) / (lam * 1e-7);
export const siIndex = (lam) => { const r = interp(lam); return [r.n, -r.k]; };

// The three devices. d: silicon thickness that collects charge (nm); FSI light arrives through the
// oxide stack (taken as thick and incoherent: one air/oxide reflection, then oxide on silicon) and
// what passes the collecting depth is lost in the substrate. BSI light enters the thinned silicon
// through an optional quarter-wave anti-reflection layer (n = 2.0, like silicon nitride or hafnia)
// and what passes it meets the front oxide. Model parameters, not measured devices.
export const AR = { n: 2.0, l0: 550 };
export function layersFor(kind, lam, { d, dead = 0, ar = true } = {}) {
  const si = siIndex(lam), L = [];
  if (kind !== 'fsi' && ar) L.push({ n: [AR.n, 0], d: AR.l0 / (4 * AR.n) });
  if (kind !== 'fsi' && dead > 0) L.push({ n: si, d: dead, dead: true });
  L.push({ n: si, d, active: true });
  return { layers: L, n0: kind === 'fsi' ? N_OX : 1, ns: kind === 'fsi' ? si : [N_OX, 0] };
}

// Fraction of the photons reaching the pixel that are absorbed in its collecting silicon (internal
// to the silicon, before the geometric collection below), and the parts that are reflected, absorbed
// in the dead layer or transmitted.
export function siQE(kind, lam, o) {
  const { layers, n0, ns } = layersFor(kind, lam, o);
  const r = stack(layers, n0, ns, lam);
  const ia = layers.findIndex((L) => L.active), idd = layers.findIndex((L) => L.dead);
  // FSI: the air/oxide surface reflects too (incoherently, the stack being many wavelengths thick)
  const tTop = kind === 'fsi' ? 1 - ((N_OX - 1) / (N_OX + 1)) ** 2 : 1;
  return { qe: tTop * r.A[ia], R: 1 - tTop + tTop * r.R, dead: idd >= 0 ? tTop * r.A[idd] : 0, T: tTop * r.T, Rf: frontR(kind, lam, o.ar) };
}

// Reflectance of the entrance surface alone (coating on semi-infinite silicon; for FSI air/oxide
// and oxide/silicon added as intensities), without the echo from the far face.
export function frontR(kind, lam, ar = true) {
  const si = siIndex(lam);
  if (kind === 'fsi') { const r0 = ((N_OX - 1) / (N_OX + 1)) ** 2; return r0 + (1 - r0) * stack([], N_OX, si, lam).R; }
  return stack(ar ? [{ n: [AR.n, 0], d: AR.l0 / (4 * AR.n) }] : [], 1, si, lam).R;
}

// The thick silicon without phase: when the band holds many fringes their average is that of
// intensities. Light enters through the (coherent, lossless) coating with reflectance R1, is absorbed
// as e^(−αz), meets the silicon/oxide interface (R2) and bounces between the faces; the absorption of
// each depth range is summed over all passes.
export function siQEincoherent(kind, lam, { d, dead = 0, ar = true } = {}) {
  const si = siIndex(lam), a = alphaSi(lam) * 1e-7, dt = d + dead, tau = Math.exp(-a * dt);
  const R1 = kind === 'fsi' ? stack([], N_OX, si, lam).R : stack(ar ? [{ n: [AR.n, 0], d: AR.l0 / (4 * AR.n) }] : [], 1, si, lam).R;
  const R2 = kind === 'fsi' ? 0 : ((si[0] - N_OX) ** 2 + si[1] ** 2) / ((si[0] + N_OX) ** 2 + si[1] ** 2);
  const tTop = kind === 'fsi' ? 1 - ((N_OX - 1) / (N_OX + 1)) ** 2 : 1;
  const D = (1 - R1) / (1 - R1 * R2 * tau * tau);
  const seg = (z1, z2) => D * (Math.exp(-a * z1) - Math.exp(-a * z2) + R2 * tau * (Math.exp(-a * (dt - z2)) - Math.exp(-a * (dt - z1))));
  const R = R1 + ((1 - R1) ** 2 * R2 * tau * tau) / (1 - R1 * R2 * tau * tau);
  return { qe: tTop * seg(dead, dt), dead: tTop * seg(0, dead), R: 1 - tTop + tTop * R, T: tTop * D * tau * (1 - R2), Rf: frontR(kind, lam, ar) };
}

// The same averaged over a band (top hat, width bw nm), as a filter or a spectrograph pixel sees it:
// coherently with enough samples per fringe, or, once the band spans ten fringes or more, by intensities.
export function siQEband(kind, lam, bw, o) {
  if (bw <= 0) return siQE(kind, lam, o);
  const fs = fringeSpacing(lam, o.d + (o.dead || 0));
  if (kind !== 'fsi' && bw >= 10 * fs) return siQEincoherent(kind, lam, o);
  const m = Math.max(5, Math.ceil((4 * bw) / fs)), acc = { qe: 0, R: 0, dead: 0, T: 0, Rf: 0 };
  for (let i = 0; i < m; i++) { const r = siQE(kind, lam + bw * ((i + 0.5) / m - 0.5), o); for (const k in acc) acc[k] += r[k] / m; }
  return acc;
}

// Geometric collection: a microlens of the pixel pitch p focuses light arriving at angle θ (rad, in
// air) to a square spot of width w at the photodiode, a depth h below it in a dielectric of index nd;
// the spot moves sideways by h·tan θ'. The photodiode's opening is a square of width a (FSI: between
// the metal lines; BSI: the whole pixel). Returns the shares landing on its own photodiode, on the
// neighbours' (crosstalk) and lost on metal.
export function collection(theta, { p, h, a, w, nd = 1.5 }) {
  const s = h * Math.tan(Math.asin(Math.sin(theta) / nd));
  const ov = (lo, hi) => Math.max(0, Math.min(hi, s + w / 2) - Math.max(lo, s - w / 2)) / w;
  const fy = Math.min(a, w) / w;
  const own = ov(-a / 2, a / 2) * fy, cross = (ov(p - a / 2, p + a / 2) + ov(-p - a / 2, -p + a / 2)) * fy;
  return { own, cross, lost: Math.max(0, 1 - own - cross), shift: s };
}

// Pixel geometry of each kind at pitch p (µm): stack height h between microlens and silicon, the
// photodiode opening a and the spot width w. FSI wiring stacks are several µm tall; a BSI sensor has
// only the colour filter and planarising layer (about 1 µm) above its silicon. Model parameters.
export const GEOM = {
  fsi: (p) => ({ p, h: 3.5, a: 0.5 * p, w: 0.6 * p }),
  bsi: (p) => ({ p, h: 1.0, a: p, w: 0.6 * p }),
  deep: (p) => ({ p, h: 1.0, a: p, w: 0.6 * p }),
};

// Free spectral range of the thin silicon's fringes: neighbouring maxima are Δλ = λ²/(2 n d) apart.
export const fringeSpacing = (lam, d) => (lam * lam) / (2 * nSi(lam) * d);

// Flat-field thickness map: the nominal thickness plus smooth departures of up to ±amp nm (a gentle
// wedge and a few broad bumps, always the same), sampled on a w × h grid.
export function thicknessMap(w, h, d0, amp) {
  const bumps = [[0.25, 0.3, 0.22, 0.8], [0.7, 0.65, 0.3, -0.7], [0.55, 0.2, 0.15, 0.5], [0.15, 0.8, 0.2, -0.4]];
  const raw = new Float64Array(w * h); let lo = Infinity, hi = -Infinity;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const x = i / (w - 1), y = j / (h - 1);
    let v = 0.6 * (x - 0.5) + 0.3 * (y - 0.5);
    for (const [cx, cy, s, A] of bumps) v += A * Math.exp(-((x - cx) ** 2 + (y - cy) ** 2) / (2 * s * s));
    raw[j * w + i] = v; lo = Math.min(lo, v); hi = Math.max(hi, v);
  }
  for (let k = 0; k < raw.length; k++) raw[k] = d0 + amp * (2 * (raw[k] - lo) / (hi - lo) - 1);
  return raw;
}
