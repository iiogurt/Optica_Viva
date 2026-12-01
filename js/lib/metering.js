// Exposure metering and the sunny-16 rule. A reflected-light meter reads the scene's luminance L and
// sets N²/t = L·S/K; an incident-light meter reads the illuminance E falling on the subject and sets
// N²/t = E·S/C (ISO 2720). The camera's response follows ISO 12232: focal-plane exposure H = q·L·t/N²
// with q = 0.65, and saturation at H_sat = 78/S lux·s for a saturation-based ISO speed S.
// Illustrative scenes (reflectances and lighting chosen for this page, not measured) show why a
// reflected meter turns snow grey and a black cat grey, and why an incident meter does not.

export const K_REF = 12.5; // cd·s·m⁻² (ISO 2720 range 10.6–13.4)
export const C_INC = 250; // lx·s (flat receptor)
export const Q = 0.65;
export const H_SAT = 78; // lx·s × S

export const ev100 = (N, t) => Math.log2((N * N) / t); // at ISO 100 the exposure value is the setting
export const evFromL = (L, S = 100, K = K_REF) => Math.log2((L * S) / K);
export const evFromE = (E, S = 100, C = C_INC) => Math.log2((E * S) / C);
// The reflectance a reflected-light meter treats as "average" when it agrees with an incident meter:
// L = ρE/π for a matte (Lambertian) surface, so ρ = πK/C.
export const meterGrey = (K = K_REF, C = C_INC) => (Math.PI * K) / C;
// Sunny 16: f/16 at 1/S seconds. The incident illuminance that would call for exactly that exposure.
export const sunny16Lux = (C = C_INC) => 256 * C;
// Shutter time for a camera setting EV = log₂(N²/t) (as the meter reads it at the camera's ISO).
export const timeFor = (ev, N) => (N * N) / 2 ** ev;
// Display rendering: the meter's grey lands at linear 0.18 (sRGB 118/255, as for ISO 12232's standard
// output sensitivity), so a pixel shows 0.18·L·S·t/(K·N²), clipping 2.47 stops above.
export const display = (L, N, t, S, K = K_REF) => (0.18 * L * S * t) / (K * N * N);
// Relative sensor signal (1 = clipping) for scene luminance L at N, t, S.
export const signal = (L, N, t, S) => (Q * L * t) / (N * N) / (H_SAT / S);

// Illustrative scenes on a w × h grid: reflectance ρ and lighting per pixel. kind 0: sunlit (E),
// 1: open shade (E·shade), 2: sky (luminance L = sky·E/π, self-luminous). All in units of E.
export const SCENES = {
  street: { sky: 0.35, shade: 0.15 },
  snow: { sky: 0.35, shade: 0.15 },
  cat: { sky: 0.35, shade: 0.15 },
  backlit: { sky: 0.6, shade: 0.12 },
};
const sm = (a, b, x) => { const u = Math.min(1, Math.max(0, (x - a) / (b - a))); return u * u * (3 - 2 * u); };
export function scene(name, w = 384, h = 240) {
  const rho = new Float32Array(w * h), kind = new Uint8Array(w * h), col = new Float32Array(w * h * 3);
  const set = (i, r, k, c) => { rho[i] = r; kind[i] = k; col[3 * i] = c[0]; col[3 * i + 1] = c[1]; col[3 * i + 2] = c[2]; };
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const u = x / w, v = y / h, i = y * w + x;
    if (name === 'snow') {
      const hor = 0.42 + 0.06 * Math.sin(u * 7) + 0.04 * Math.sin(u * 17 + 1);
      if (v < hor) set(i, 1, 2, [0.55, 0.7, 1]);
      else if (Math.hypot((u - 0.5) / 0.035, (v - 0.62) / 0.11) < 1) set(i, 0.08, 0, [0.9, 0.2, 0.15]); // skier's jacket
      else if (Math.hypot((u - 0.5) / 0.025, (v - 0.48) / 0.035) < 1) set(i, 0.3, 0, [1, 0.8, 0.7]); // face
      else if (v > 0.72 && v < 0.75 && Math.abs(u - 0.5) < 0.12) set(i, 0.05, 0, [0.2, 0.2, 0.25]); // skis
      else set(i, 0.85, (u > 0.72 && v > 0.55 + 0.3 * (u - 0.72)) ? 1 : 0, [0.97, 0.98, 1]); // snow, a shaded slope
    } else if (name === 'cat') {
      if (v < 0.12) set(i, 0.25, 0, [0.6, 0.5, 0.4]); // a strip of wall at the top
      else {
        const b = Math.hypot((u - 0.5) / 0.2, (v - 0.68) / 0.18), hd = Math.hypot((u - 0.62) / 0.08, (v - 0.42) / 0.1);
        const ear = (v > 0.28 && v < 0.36 && (Math.abs(u - 0.57) < 0.02 * (0.36 - v) / 0.08 + 0.002 || Math.abs(u - 0.67) < 0.02 * (0.36 - v) / 0.08 + 0.002));
        const eye = Math.hypot((u - 0.6) / 0.012, (v - 0.41) / 0.012) < 1 || Math.hypot((u - 0.645) / 0.012, (v - 0.41) / 0.012) < 1;
        if (b < 1 || hd < 1 || ear) set(i, eye ? 0.35 : 0.04, 0, eye ? [0.9, 0.85, 0.3] : [0.3, 0.27, 0.25]);
        else set(i, 0.09, 0, [0.35, 0.3, 0.25]); // dark slate ground
      }
    } else if (name === 'backlit') {
      // a person in the shade of their own back, against a bright sky; the face is at the centre
      const hor = 0.82, head = Math.hypot((u - 0.5) / 0.1, (v - 0.47) / 0.16) < 1, body = v > 0.6 && v < hor && Math.abs(u - 0.5) < 0.1 + 0.5 * (v - 0.6);
      if (head) set(i, 0.3, 1, [1, 0.8, 0.7]);
      else if (body) set(i, 0.12, 1, [0.3, 0.4, 0.7]);
      else if (v < hor) set(i, 1, 2, [0.75, 0.85, 1]);
      else set(i, 0.2, 0, [0.85, 0.75, 0.55]); // sunlit sand
    } else {
      // street: sky, sunlit facade, a shaded side, pavement, a few objects
      if (v < 0.25 - 0.1 * sm(0.6, 0.9, u)) set(i, 1, 2, [0.55, 0.7, 1]);
      else if (u < 0.55 && v < 0.7) set(i, ((x >> 4) + (y >> 4)) % 5 === 0 ? 0.08 : 0.35, 0, [0.9, 0.75, 0.6]); // sunlit facade with windows
      else if (v < 0.7) set(i, 0.25, 1, [0.7, 0.7, 0.75]); // shaded facade
      else if (Math.hypot((u - 0.7) / 0.06, (v - 0.82) / 0.06) < 1) set(i, 0.5, 0, [0.95, 0.3, 0.2]); // a red umbrella
      else set(i, 0.12, (u > 0.55 ? 1 : 0), [0.6, 0.6, 0.6]); // pavement
    }
  }
  return { w, h, rho, kind, col, ...SCENES[name] };
}

// Luminance map (cd/m²) of a scene under illuminance E (lux) on sunlit surfaces.
export function luminance(sc, E) {
  const L = new Float32Array(sc.w * sc.h);
  for (let i = 0; i < L.length; i++) L[i] = sc.kind[i] === 2 ? (sc.sky * E) / Math.PI : (sc.rho[i] * E * (sc.kind[i] === 1 ? sc.shade : 1)) / Math.PI;
  return L;
}

// Meter readings (EV at the given ISO) for the four modes: average, centre-weighted, spot (central
// 3 % of the frame) and incident (illuminance on the sunlit subject). Reflected modes average the
// luminance linearly with their weights.
export function readings(sc, E, S = 100) {
  const L = luminance(sc, E), { w, h } = sc;
  let a = 0, cw = 0, cwn = 0, sp = 0, spn = 0;
  const r3 = Math.sqrt((0.03 * w * h) / Math.PI);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const l = L[y * w + x], dx = (x + 0.5 - w / 2) / w, dy = (y + 0.5 - h / 2) / h, wt = Math.exp(-(dx * dx + dy * dy) / (2 * 0.18 * 0.18));
    a += l; cw += wt * l; cwn += wt;
    if (Math.hypot(x + 0.5 - w / 2, y + 0.5 - h / 2) < r3) { sp += l; spn++; }
  }
  // the incident meter is held at the subject in the middle of the frame, in the same light
  const ci = Math.floor(h / 2) * w + Math.floor(w / 2), Esub = sc.kind[ci] === 1 ? E * sc.shade : E;
  return { average: evFromL(a / (w * h), S), centre: evFromL(cw / cwn, S), spot: evFromL(sp / spn, S), incident: evFromE(Esub, S), L };
}
