// Dust on the sensor and on the lens. A particle on the sensor's cover glass (an opaque disc of radius
// r at height h above the pixels, in glass of index n) shades the pixels below it. Each direction of
// the cone of light from the lens's exit pupil casts its own Fresnel shadow of the disc; the pixels
// see the average over the cone (incoherent, a uniform disc of directions of angular radius u′ in the
// glass, sin u′ = 1/(2nN)) and over the spectrum. Stopping down narrows the cone: the shadow becomes
// small and dark. A particle on the front element instead takes away only its share of the beam,
// A_dust/A_pupil, spread over the whole picture.
//
// The Fresnel shadow of an opaque disc lit by a plane wave follows from Babinet's principle:
//   U(ρ) = 1 − (2π/(iλh)) e^{iπρ²/λh} ∫₀^r e^{iπs²/λh} J₀(2πsρ/λh) s ds,  I = |U|².
// Lengths in metres.
import { besselJ0 } from './starshade.js';

// Fresnel shadow of an opaque disc (radius r) at distance h: intensity at radii rs.
export function fresnelShadow(r, h, lam, rs, ns = 600) {
  const k = Math.PI / (lam * h), ds = r / ns;
  return rs.map((rho) => {
    let re = 0, im = 0;
    for (let i = 0; i < ns; i++) {
      const s = (i + 0.5) * ds, w = besselJ0(2 * k * s * rho) * s * ds, ph = k * s * s;
      re += w * Math.cos(ph); im += w * Math.sin(ph);
    }
    // aperture field A = (2π/(iλh)) e^{ikρ²}(re + i im) = −2ik e^{ikρ²}(re + i im) with k = π/λh
    const c = Math.cos(k * rho * rho), sn = Math.sin(k * rho * rho), ar = re * c - im * sn, ai = re * sn + im * c;
    const Ar = 2 * k * ai, Ai = -2 * k * ar; // −2ik (ar + i ai)
    return (1 - Ar) ** 2 + Ai * Ai;
  });
}
// Geometric shadow: the share of the cone (radius ρc at the particle's height, projected) that the
// disc (radius r) blocks, as a function of the distance d of a pixel from the shadow's centre:
// 1 − (overlap of two discs)/(π ρc²).
export function overlap(a, b, d) {
  if (d >= a + b) return 0;
  if (d <= Math.abs(a - b)) return Math.PI * Math.min(a, b) ** 2;
  const A1 = a * a * Math.acos((d * d + a * a - b * b) / (2 * d * a)), A2 = b * b * Math.acos((d * d + b * b - a * a) / (2 * d * b));
  return A1 + A2 - 0.5 * Math.sqrt((-d + a + b) * (d + a - b) * (d - a + b) * (d + a + b));
}
export const coneRadius = (h, N, n = 1.5) => h * Math.tan(Math.asin(1 / (2 * n * N)));
export const geometricShadow = (r, rc, d) => 1 - overlap(r, rc, d) / (Math.PI * rc * rc);

// The shadow seen through the cone: the Fresnel intensity of each direction, shifted by h·tan of that
// direction, averaged over the cone (sunflower points on its disc) and over wavelengths. Returns T at
// the radii xs.
const sunflower = (n) => { const g = Math.PI * (3 - Math.sqrt(5)); return Array.from({ length: n }, (_, i) => { const q = Math.sqrt((i + 0.5) / n), t = i * g; return [q * Math.cos(t), q * Math.sin(t)]; }); };
// Radial Fresnel tables are cached per particle, height and wavelength: changing the f-number only
// re-averages over the cone.
const TABLES = new Map();
function table(r, h, lamN, rMax, NR) {
  const key = `${r}|${h}|${lamN}|${rMax}|${NR}`;
  let tb = TABLES.get(key);
  if (!tb) {
    if (TABLES.size > 60) TABLES.clear();
    const NF = (r * r) / (lamN * h), ns = Math.min(1500, Math.max(120, Math.ceil(60 * NF + (2 * r * rMax) / (lamN * h) * 4)));
    tb = fresnelShadow(r, h, lamN, Array.from({ length: NR }, (_, i) => (rMax * i) / (NR - 1)), ns);
    TABLES.set(key, tb);
  }
  return tb;
}
export function shadowProfile({ r, h, N, n = 1.5, lams = [450e-9, 500e-9, 550e-9, 600e-9, 650e-9], diffraction = true, NR = 700, rMax: rM }, xs) {
  const rc = coneRadius(h, N, n), P = sunflower(diffraction ? 700 : 1);
  if (!diffraction) return xs.map((x) => geometricShadow(r, rc, x));
  const out = new Float64Array(xs.length), rMax = rM ?? Math.max(...xs) + rc + 2 * r;
  for (const lam of lams) {
    const I = table(r, h, lam / n, rMax, NR), look = (d) => { const u = (d / rMax) * (NR - 1), i = Math.min(NR - 2, u | 0), f = u - i; return I[i] + (I[i + 1] - I[i]) * f; };
    xs.forEach((x, j) => { let s = 0; for (const [px, py] of P) s += look(Math.hypot(x - px * rc, py * rc)); out[j] += s / P.length / lams.length; });
  }
  return Array.from(out);
}
// The deficit integrated over the sensor, 2π ∫ (1 − T) x dx: the particle's area, whatever the cone.
export function deficit(xs, T) {
  let s = 0;
  for (let i = 1; i < xs.length; i++) s += Math.PI * (xs[i] ** 2 - xs[i - 1] ** 2) * (1 - 0.5 * (T[i] + T[i - 1]));
  return s;
}
// Dust on the front element: the share of the beam it takes away (its area over the pupil's), the
// same for every point of the picture.
export const frontLoss = (r, f, N) => (r * r) / ((f / (2 * N)) ** 2);

// Everything the page needs (worker): the shadows of particles of radii rs at height h through f/N,
// sampled at xs (m), with and without diffraction.
export function dustLab({ rs, h, N, n = 1.5, diffraction = true }) {
  const xMax = Math.max(...rs.map((r) => r + coneRadius(h, N, n))) * 1.4 + 20e-6, xs = Array.from({ length: 220 }, (_, i) => (xMax * i) / 219);
  const rMax = xMax + coneRadius(h, 1.4, n) + 2 * Math.max(...rs);
  return { xs, T: rs.map((r) => shadowProfile({ r, h, N, n, diffraction, rMax }, xs)), G: rs.map((r) => shadowProfile({ r, h, N, n, diffraction: false }, xs)) };
}
