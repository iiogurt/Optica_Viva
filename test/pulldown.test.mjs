// Frame-rate conversion: the 3:2 cadence and telecine fields, NTSC and PAL numbers, and the retinal
// image of a tracked moving edge for each display cadence.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { MODES, cadence, telecineFrames, NTSC, palSpeedup, palPitch, images, retinal, positionError } from '../js/lib/pulldown.js';

const near = (a, b, tol, msg) => assert.ok(Math.abs(a - b) <= tol, `${msg}: got ${a}, expected ${b} ± ${tol}`);

test('3:2 pulldown: frames held 3, 2, 3, 2 refreshes, 2.5 on average; two of five interlaced frames mix film frames', () => {
  assert.deepEqual(cadence(MODES.p32, 10), [0, 0, 0, 1, 1, 2, 2, 2, 3, 3]);
  const c = cadence(MODES.p32, 600); near(600 / (c.at(-1) + 1), 60 / 24, 0.01, 'refreshes per frame');
  const f = telecineFrames(5); assert.equal(f.filter(([a, b]) => a !== b).length, 2, 'mixed frames');
  assert.deepEqual(cadence(MODES.p55, 10), [0, 0, 0, 0, 0, 1, 1, 1, 1, 1]);
});

test('NTSC and PAL: 24000/1001 and 60000/1001; PAL speeds film up by 4.17 % and raises pitch by 0.71 semitone', () => {
  near(NTSC.film, 23.976, 1e-3, 'film'); near(NTSC.field, 59.94, 1e-3, 'fields'); near(NTSC.field / NTSC.film, 2.5, 1e-12, 'ratio');
  near(palSpeedup, 1 / 24, 1e-12, 'speed-up'); near(palPitch, 0.7067, 1e-4, 'pitch');
});

test('a tracking eye: a held frame slides v/R per refresh; 3:2 holds alternate 3/60 and 2/60 s; the double flash shows two images v/48 apart', () => {
  const v = 960;
  const a = images(MODES.p32, v); near(a[0].start - a[0].end, (3 * v) / 60, 1e-9, '3 refreshes'); near(a[1].start - a[1].end, (2 * v) / 60, 1e-9, '2 refreshes');
  near(a[1].start, v / 24 - (3 * v) / 60, 1e-9, 'second frame starts 8 px behind');
  const c = images(MODES.cine, v); assert.equal(c.length, 2); near(c[0].start - c[1].start, v / 48, 1e-9, 'double image');
  const p = images(MODES.p60, v); near(p[0].start - p[0].end, v / 60, 1e-9, 'hold blur of 60p');
});

test('the retinal profile is normalised and as wide as the hold plus the camera blur', () => {
  const xs = Array.from({ length: 2001 }, (_, i) => -200 + i * 0.2), v = 600;
  for (const [m, M] of Object.entries(MODES)) {
    const I = retinal(M, v, { w0: 0.2, shutter: 0.5, xs });
    near(I.reduce((s, q) => s + q, 0) * 0.2, 1, 1e-9, `${m} norm`);
    // mean retinal position of a held, evenly cadenced 24p frame: −v·(hold)/2 + half the camera blur
    if (m === 'p55') { const mean = I.reduce((s, q, j) => s + q * xs[j], 0) * 0.2; near(mean, -((5 * v) / 120) / 2 + (v * 0.5) / 24 / 2 + 0.1, 0.3, 'centroid'); }
  }
});

test('position error: even cadences repeat every frame, 3:2 alternates two different ramps', () => {
  const e = positionError(MODES.p32, 600, 1 / 6, 2000).map((q) => q.err), lo = Math.min(...e);
  near(lo, -(3 * 600) / 60, 0.5, 'deepest error after a three-refresh hold');
  const f = positionError(MODES.p55, 600, 1 / 6, 2000).map((q) => q.err);
  near(Math.min(...f), -(5 * 600) / 120, 0.5, '5:5');
});

test('the retinal grid holds the whole image for every mode at the slider extremes', async () => {
  const { retinaGrid } = await import('../js/lib/pulldown.js');
  for (const v of [60, 480, 3840]) for (const s of [0, 0.5, 1]) {
    const xs = retinaGrid(v, s);
    for (const [m, M] of Object.entries(MODES)) { const I = retinal(M, v, { w0: 0.5, shutter: s, xs }); assert.ok(I[0] < 1e-9 && I.at(-1) < 1e-9, `${m} at v = ${v}, s = ${s}`); }
  }
});
