// The speed probe behind js/lib/budget.js: two 256² FFTs and 1000 rays aimed and traced through
// the Cooke triplet, the two kinds of work most laboratories do. probe() returns the fastest of
// three runs after a warm-up (the first run includes compilation), in milliseconds.
import { fft2d } from './fft.js';
import { LENSES, paraxial, aimRay, trace } from './raytrace.js';

const N = 256;
let re, im, L, par;
function once() {
  for (let i = 0; i < N * N; i++) { re[i] = (i * 7919) % 257 / 257; im[i] = 0; }
  fft2d(re, im, N); fft2d(re, im, N);
  for (let i = 0; i < 1000; i++) { const a = aimRay(L, 587.56, 14, 0, i / 500 - 1, par); trace(L, 587.56, a.p, a.d, { zv: par.zv }); }
}
export function probe() {
  if (!re) { re = new Float64Array(N * N); im = new Float64Array(N * N); L = LENSES.cooke; par = paraxial(L); }
  once();
  let best = Infinity;
  for (let r = 0; r < 3; r++) { const t = performance.now(); once(); best = Math.min(best, performance.now() - t); }
  return best;
}
