// Frame-rate conversion and 3:2 pulldown. Film frames at rate F are shown on a display refreshing at
// R Hz by repeating each frame a whole number of refreshes (cadence 3, 2, 3, 2 … for 24 on 60). An eye
// that smoothly follows a moving object sees each held frame slide across the retina, and frames held
// for unequal times land at uneven positions: judder. The retinal image of a moving edge is computed by
// integrating the displayed light over time in the eye's moving frame.

export const MODES = {
  p32: { F: 24, R: 60, cadence: [3, 2], duty: 1 }, // 24p on a 60 Hz display (3:2 pulldown)
  p55: { F: 24, R: 120, cadence: [5], duty: 1 }, // 24p on 120 Hz (5:5)
  cine: { F: 24, R: 48, cadence: [2], duty: 0.5 }, // film projector, double-bladed shutter: 48 flashes
  pal: { F: 25, R: 50, cadence: [2], duty: 1 }, // 24p sped up to 25 for 50 Hz (2:2)
  p60: { F: 60, R: 60, cadence: [1], duty: 1 }, // 60p shown natively
};

// Which source frame each display refresh shows, for n refreshes.
export function cadence(mode, n) {
  const out = [];
  let k = 0, c = 0;
  while (out.length < n) { const rep = mode.cadence[c % mode.cadence.length]; for (let j = 0; j < rep && out.length < n; j++) out.push(k); k++; c++; }
  return out;
}

// NTSC timing: 24 000/1001 frames on 60 000/1001 fields; PAL speed-up 25/24 and its pitch shift.
export const NTSC = { film: 24000 / 1001, field: 60000 / 1001 };
export const palSpeedup = 25 / 24 - 1;
export const palPitch = 12 * Math.log2(25 / 24); // semitones

// Interlaced 3:2 pulldown: film frames A, B, C, D → 10 fields (top/bottom alternating) → 5 video
// frames, two of which combine fields from different film frames.
export function telecineFrames(n = 5) {
  const src = cadence(MODES.p32, 2 * n); // the film frame behind each field
  const frames = [];
  for (let i = 0; i < n; i++) frames.push([src[2 * i], src[2 * i + 1]]);
  return frames;
}

// Displayed position (relative to the ideal, smoothly moving position) over time for an object
// moving at speed v (units per second): the frame shown captures the object at the middle of its
// exposure, frame k at time k/F (+ half the shutter), shown from its refresh onwards.
export function positionError(mode, v, T = 0.25, n = 600) {
  const out = [], per = 1 / mode.R, map = cadence(mode, Math.ceil(T * mode.R) + 2);
  for (let i = 0; i < n; i++) {
    const t = (i / n) * T, r = Math.floor(t / per), k = map[r], lit = t - r * per < mode.duty * per;
    out.push({ t, err: v * (k / mode.F) - v * t, lit });
  }
  return out;
}

// Retinal profile of a bright bar of width w0 moving at speed v (units/s) while the eye tracks it at
// the same speed, over one full cadence period. The camera's shutter (fraction s of the frame time)
// smears the bar by v·s/F. Returns the light per unit length on a grid xs (relative to the bar's
// tracked position) and the number of distinct images.
export function retinal(mode, v, { w0 = 2, shutter = 0.5, xs, nT = 4000 } = {}) {
  const per = 1 / mode.R, map = cadence(mode, 4096), cycle = mode.cadence.reduce((a, b) => a + b, 0), T = cycle * per;
  const I = new Float64Array(xs.length), dx = xs[1] - xs[0], blur = (v * shutter) / mode.F;
  for (let i = 0; i < nT; i++) {
    const t = ((i + 0.5) / nT) * T, r = Math.floor(t / per);
    if (t - r * per >= mode.duty * per) continue;
    // frame k exposed from k/F for shutter/F: the bar spans [v k/F, v k/F + blur + w0] at capture
    const k = map[r], x0 = (v * k) / mode.F - v * t;
    const j0 = Math.max(0, Math.floor((x0 - xs[0]) / dx) - 1), j1 = Math.min(xs.length - 1, Math.ceil((x0 + blur + w0 - xs[0]) / dx) + 1);
    for (let j = j0; j <= j1; j++) {
      const a = Math.max(xs[j] - dx / 2, x0), b = Math.min(xs[j] + dx / 2, x0 + blur + w0);
      if (b > a) I[j] += (b - a) / (blur + w0) / dx;
    }
  }
  const s = I.reduce((p, q) => p + q, 0) * dx;
  for (let j = 0; j < xs.length; j++) I[j] /= s;
  return I;
}

// A grid that holds the whole retinal image at speed v and shutter fraction s, for every mode:
// from the longest hold behind the tracked point (3/60 s with 3:2) to the camera blur ahead of it.
export function retinaGrid(v, s, n = 401) {
  const lo = -v * 0.05 - 4, hi = (v * s) / 24 + 4;
  return Array.from({ length: n }, (_, i) => lo + ((hi - lo) * i) / (n - 1));
}
// The longest time one frame stays lit in a mode's cadence.
export const longestHold = (mode) => (Math.max(...mode.cadence) - 1 + mode.duty) / mode.R;

// The stretches of retina over which the tracking eye sees each displayed image during one cadence
// cycle: a held frame slides by v/R per refresh; a flashed one (duty < 1) gives one short smear per
// flash. With a 3:2 cadence the two frames are held for unequal times; a double flash shows each
// frame twice, a double image.
export function images(mode, v) {
  const per = 1 / mode.R, map = cadence(mode, 64), cycle = mode.cadence.reduce((a, b) => a + b, 0), out = [];
  for (let r = 0; r < cycle; r++) {
    const k = map[r], t0 = r * per, last = out[out.length - 1], start = (v * k) / mode.F - v * t0, end = start - v * mode.duty * per;
    if (mode.duty === 1 && last && last.frame === k) { last.end = end; last.hold += per; } else out.push({ frame: k, start, end, hold: mode.duty * per });
  }
  return out;
}
