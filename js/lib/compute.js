// Main-thread API for the compute worker.
//   run(task, args)       → Promise of the task result (worker, or main thread as fallback)
//   latest(channel)       → a runner whose promises resolve only for the newest call on that
//                           channel; superseded calls never resolve, so stale results are dropped
import { TASKS } from './tasks.js';

let worker, nextId = 0;
const pending = new Map();

// A job is settled exactly once: its entry leaves `pending` before resolve or reject.
function settle(id, ok, value) {
  const p = pending.get(id);
  if (!p) return;
  pending.delete(id);
  ok ? p.resolve(value) : p.reject(value);
}
// The compute time of the last finished job of each task, in ms (time in the worker or on the
// main thread, not waiting in a queue), for js/lib/budget.js.
const times = new Map();
export const taskTime = (task) => times.get(task);
// How long until the jobs of a task already sent to the workers are likely done (from the last
// measured time of the task): a page that follows a dragged slider waits this long before it
// sends the next job, so the worker never builds a queue.
export function busyFor(task) {
  const c = times.get(task) || 0;
  let n = 0, first = Infinity;
  for (const p of pending.values()) if (p.task === task) { n++; first = Math.min(first, p.t0); }
  return n ? Math.max(0, first + n * c - performance.now()) : 0;
}
const onReply = (e) => {
  const { id, result, error, ms } = e.data, p = pending.get(id);
  if (p && !error && ms >= 0) times.set(p.task, ms);
  settle(id, !error, error ? new Error(error) : result);
};
// Jobs of a worker that failed: re-run on the main thread, unless their buffers were handed over
// (transferred data is gone, so such a job cannot be repeated and is rejected).
function rescue(w) {
  for (const [id, p] of pending) {
    if (p.worker !== w) continue;
    if (p.transfer && p.transfer.length) settle(id, false, new Error(`compute worker failed during ${p.task}`));
    else { pending.delete(id); runLocal(p.task, p.args).then(p.resolve, p.reject); }
  }
}
// Post a job to worker w, or reject it if the message cannot be sent (e.g. uncloneable data).
function post(w, task, args, transfer = []) {
  const id = ++nextId;
  return new Promise((resolve, reject) => {
    pending.set(id, { resolve, reject, task, args, worker: w, transfer, t0: performance.now() });
    try { w.postMessage({ id, task, args }, transfer); } catch (e) { settle(id, false, e); }
  });
}

function getWorker() {
  if (worker !== undefined) return worker;
  try {
    const w = new Worker(new URL('../workers/compute.js', import.meta.url), { type: 'module' });
    w.onmessage = onReply;
    w.onerror = (e) => { // e.g. module workers unsupported: fall back for this and later jobs
      e.preventDefault?.();
      worker = null;
      w.terminate?.();
      rescue(w);
    };
    worker = w;
  } catch { worker = null; }
  return worker;
}

// The main-thread fallback; an exception in the task rejects the promise.
const runLocal = (task, args) => new Promise((resolve, reject) => setTimeout(() => {
  try {
    if (typeof TASKS[task] !== 'function') throw new Error(`unknown compute task ${task}`);
    const t0 = performance.now(), r = TASKS[task](args).result;
    times.set(task, performance.now() - t0);
    resolve(r);
  } catch (e) { reject(e); }
}, 0));

export function run(task, args) {
  const w = typeof Worker === 'function' ? getWorker() : null;
  return w ? post(w, task, args) : runLocal(task, args);
}

const channels = new Map();
export function latest(channel) {
  return (task, args) => {
    const ticket = (channels.get(channel) || 0) + 1;
    channels.set(channel, ticket);
    return new Promise((resolve, reject) => run(task, args).then(
      (r) => { if (channels.get(channel) === ticket) resolve(r); },
      (e) => { if (channels.get(channel) === ticket) reject(e); }));
  };
}

// ── Worker pool for parallel work ─────────────────────────────────────────────────────────
// One worker per core but one (the page keeps it), at most eight, or four where the browser
// reports 4 GB of memory or less; each is started when first needed. runOn(i, …) sends a task to
// pool worker i, so a task can find there what an earlier task cached (see the tilt–shift tasks);
// parallel() hands each job to the least busy worker as the earlier ones finish, so slow cores
// (the little cores of phones) take fewer jobs. Without workers both run on the main thread.
let pool; // undefined: not used yet; null: failed (later jobs run on the main thread)
export const poolSize = () => {
  if (typeof Worker !== 'function') return 1;
  const nav = globalThis.navigator || {}, cap = nav.deviceMemory && nav.deviceMemory <= 4 ? 4 : 8;
  return Math.max(1, Math.min(cap, (nav.hardwareConcurrency || 2) - 1));
};
function poolWorker(i) {
  if (pool === null) return null;
  if (!pool) pool = [];
  const k = i % poolSize();
  if (pool[k]) return pool[k];
  try {
    const w = new Worker(new URL('../workers/compute.js', import.meta.url), { type: 'module' });
    w.onmessage = onReply;
    // a failed worker is terminated and its jobs rescued; later jobs run on the main thread
    w.onerror = (e) => { e.preventDefault?.(); pool = null; w.terminate?.(); rescue(w); };
    pool[k] = w;
    return w;
  } catch { pool = null; return null; }
}
// jobs waiting on each pool slot (an unstarted slot has none)
function busy(k) {
  const w = pool && pool[k];
  if (!w) return 0;
  let n = 0;
  for (const p of pending.values()) if (p.worker === w) n++;
  return n;
}

// transfer: ArrayBuffers handed to the worker (they become unusable here)
export function runOn(i, task, args, transfer = []) {
  const w = typeof Worker === 'function' ? poolWorker(i) : null;
  return w ? post(w, task, args, transfer) : runLocal(task, args);
}
// cancelled(): checked before each job is sent; once it returns true the remaining jobs are not
// sent (their results stay undefined), so a long list of small jobs can be abandoned.
export function parallel(task, jobs, { cancelled } = {}) {
  const n = poolSize();
  if (typeof Worker !== 'function' || n === 1) {
    if (!cancelled) return Promise.all(jobs.map((args, i) => runOn(i, task, args)));
    return (async () => { const out = new Array(jobs.length); for (let i = 0; i < jobs.length && !cancelled(); i++) out[i] = await runOn(i, task, jobs[i]); return out; })();
  }
  const out = new Array(jobs.length);
  let next = 0;
  const lane = async () => {
    while (next < jobs.length && !(cancelled && cancelled())) {
      const i = next++;
      let k = 0;
      for (let j = 1; j < n; j++) if (busy(j) < busy(k)) k = j;
      out[i] = await runOn(k, task, jobs[i]);
    }
  };
  return Promise.all(Array.from({ length: Math.min(n, jobs.length) }, lane)).then(() => out);
}

// Row bands [y0, y1) that split H rows evenly into n bands: by default two per pool worker, so a
// worker that finishes early takes another band while a slow one is still busy.
export function rowBands(H, n = poolSize() > 1 ? 2 * poolSize() : 1) {
  n = Math.max(1, Math.min(n, H));
  return Array.from({ length: n }, (_, i) => [Math.round((i * H) / n), Math.round(((i + 1) * H) / n)]);
}
