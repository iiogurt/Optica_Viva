// The compute budget: how fast this machine is, measured rather than assumed.
//
// speed() is a factor k: 1 is the reference machine (the Claude Code cloud machine of December
// 2026, about a mid-range 2024 laptop core), 0.25 a machine four times slower. A page states the
// cost of a job as the milliseconds it takes on the reference machine (refMs) and asks:
//   predict(refMs)              → the expected milliseconds here
//   fits(refMs, target)         → whether it finishes within target ms (default: one frame)
//   scale(base, refMs, opts)    → the largest size, from base up to opts.max, whose job fits
//   grid(n, refMs, opts)        → the same for a power-of-two FFT grid (cost ∝ n² log n)
//   count(n, refMs, opts)       → the same for a ray, photon or sample count (cost ∝ n)
// Sizes never fall below base, which is what the page used when the reference device was a
// Raspberry Pi 4: a slow machine gets the old behaviour, a fast one more.
//
// k comes from a probe run once in the compute worker (a few FFTs and traced rays; about 9 ms on
// the reference machine), kept in localStorage for 30 days per browser version. Pages that time
// their own jobs report them with observe(refMs, ms), and k follows the median of the recent
// ratios, so a throttled or busy machine scales down by itself. ?budget=<k> in the URL fixes k
// (tests, screenshots).
import { run, taskTime, busyFor } from './compute.js';

export const FRAME = 50;    // a draft is worth drawing only if the full job takes longer than this
export const SETTLE = 300;  // a full render after a pause should take at most about this
export const PROBE_REF = 9;  // the probe's milliseconds on the reference machine (Chrome 158 worker, Node 22)
const KEY = 'ov-speed', MAX_AGE = 30 * 864e5, K_MIN = 0.05, K_MAX = 8;
const clampK = (k) => Math.min(K_MAX, Math.max(K_MIN, k));

let k = null, fixed = false, recent = [];
function initial() {
  if (k !== null) return;
  const q = typeof location === 'object' ? (new URLSearchParams(location.search).get('budget') ?? new URLSearchParams(location.hash.split('?')[1] || '').get('budget')) : null;
  if (q !== null && Number.isFinite(+q) && +q > 0) { k = clampK(+q); fixed = true; return; }
  try {
    const s = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (s && s.ua === navigator.userAgent && Date.now() - s.t < MAX_AGE && Number.isFinite(s.k)) { k = clampK(s.k); return; }
  } catch { /* no storage: probe every visit */ }
  // until the probe answers: a guess from the core count, on the cautious side
  const cores = (globalThis.navigator && navigator.hardwareConcurrency) || 2;
  k = cores >= 8 ? 0.5 : 0.25;
  probe();
}

let probing = null;
export function probe() {
  if (probing) return probing;
  probing = run('probe', {}).then((r) => {
    if (!fixed && r && r.ms > 0) setSpeed(PROBE_REF / r.ms, true);
    return k;
  }, () => k);
  return probing;
}

function setSpeed(v, store) {
  k = clampK(v);
  if (store) try { localStorage.setItem(KEY, JSON.stringify({ k, ua: navigator.userAgent, t: Date.now() })); } catch { /* ignore */ }
}

export function speed() { initial(); return k; }
// Resolves once the speed is known (from the URL, storage or the probe), or after maxMs at most.
export function ready(maxMs = Infinity) {
  initial();
  if (!probing || fixed) return Promise.resolve(k);
  return Number.isFinite(maxMs) ? Promise.race([probing, new Promise((r) => setTimeout(() => r(k), maxMs))]) : probing;
}
// For tests: fix k (null forgets it, so the next speed() reads the URL, storage or probes again).
export function setBudget(v) { recent = []; if (v === null) { k = null; fixed = false; probing = null; } else { k = clampK(v); fixed = true; } }

export const predict = (refMs) => refMs / speed();
export const fits = (refMs, target = FRAME) => predict(refMs) <= target;

// A job of refMs at size base; cost grows as (v/base)^exp (with an extra log factor if log).
// Returns the largest v in [base, max] (a multiple of step, or a power of two times base if pow2)
// whose predicted time is within target.
export function scale(base, refMs, { max = base, target = SETTLE, exp = 1, step = 1, pow2 = false, log = false } = {}) {
  const cost = (v) => predict(refMs) * (v / base) ** exp * (log ? Math.log2(v) / Math.log2(base) : 1);
  if (max <= base) return base;
  if (pow2) { let v = base; while (v * 2 <= max && cost(v * 2) <= target) v *= 2; return v; }
  let lo = base, hi = max; // the cost rises with v: bisect on the multiples of step
  if (cost(hi) <= target) return Math.floor(hi / step) * step || base;
  while (hi - lo > step) { const mid = Math.round((lo + hi) / 2 / step) * step || lo + step; if (mid >= hi || mid <= lo) break; if (cost(mid) <= target) lo = mid; else hi = mid; }
  return Math.max(base, Math.floor(lo / step) * step);
}
export const grid = (n, refMs, o = {}) => scale(n, refMs, { target: SETTLE, ...o, exp: 2, pow2: true, log: true });

// The two passes of a picture whose cost grows as size^exp: the size to draw while the controls
// move and the size to draw once they settle. cost = [size, ms]: a measured job on the reference
// machine; workers: how many share the job (parallel row bands). draft and full are the sizes the
// page used before (never gone below); max caps both (e.g. the canvas's device pixels). Returns
// { draft: null } when the final picture itself fits within a frame, so no draft is needed.
export function passes({ draft, full, max = full, cost: [at, ms], exp = 2, step = 1, workers = 1 }) {
  const t = (v) => (ms / workers) * (v / at) ** exp;
  const fin = scale(full, t(full), { max, target: SETTLE, exp, step });
  if (fits(t(fin), FRAME) || draft >= fin) return { draft: null, full: fin };
  const q = scale(draft, t(draft), { max: fin, target: FRAME, exp, step });
  return q >= fin ? { draft: null, full: fin } : { draft: q, full: fin };
}
// The reference cost of a job of size v, from one measured at size `at` (for observe()).
export const costAt = ([at, ms], v, exp = 2) => ms * (v / at) ** exp;
export const count = (n, refMs, o = {}) => scale(n, refMs, { target: SETTLE, ...o, exp: 1 });

// Where a page used to wait for a dragged slider to pause (ms) before sending a job of this task,
// wait(task, ms) gives the delay to use instead: once the task has run here in at most FOLLOW ms,
// only until its job in flight is likely done, so the picture follows the slider; otherwise ms.
export const FOLLOW = 100;
export function wait(task, ms) {
  const c = taskTime(task);
  return c === undefined || c > FOLLOW ? ms : busyFor(task);
}

// debounce(fn, ms) for a function that sends a job of this task: it waits wait(task, ms).
export function follow(fn, task, ms = 60) {
  let timer = 0;
  return (...a) => { clearTimeout(timer); timer = setTimeout(() => fn(...a), wait(task, ms)); };
}

// A page reports that a job of reference cost refMs took ms here. k follows the median ratio of
// the last nine reports (a single slow job, e.g. while the browser is busy, does not move it).
export function observe(refMs, ms) {
  initial();
  if (fixed || !(refMs > 0) || !(ms > 0)) return;
  recent.push(refMs / ms); if (recent.length > 9) recent.shift();
  if (recent.length < 3) return;
  const s = [...recent].sort((a, b) => a - b);
  setSpeed(s[s.length >> 1], recent.length === 9);
}
