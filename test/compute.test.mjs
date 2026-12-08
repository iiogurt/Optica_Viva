// The compute API settles every promise: local task exceptions, a failing pool or single worker,
// and messages that cannot be posted (#191). A fake Worker stands in for the browser's.
import { test } from 'node:test';
import assert from 'node:assert/strict';

const SIM = { nx: 30, ny: 30, lam: 8, scene: 'film', p: { w: 0, n: 1 } }; // a cheap real task: waveInit
const within = (p, ms = 3000) => Promise.race([p, new Promise((_, rej) => setTimeout(() => rej(new Error('still pending')), ms))]);
let fresh = 0;
const load = () => import(`../js/lib/compute.js?case=${++fresh}`);

class FakeWorker {
  static all = [];
  static throwOnPost = false;
  constructor() { this.posted = []; this.terminated = false; FakeWorker.all.push(this); }
  postMessage(m) { if (FakeWorker.throwOnPost) throw new Error('DataCloneError'); this.posted.push(m); }
  terminate() { this.terminated = true; }
  crash() { this.onerror({ preventDefault() {} }); }
}

test('main thread: a task that throws, or an unknown task, rejects instead of hanging', async () => {
  delete globalThis.Worker;
  const C = await load();
  await assert.rejects(within(C.run('__no_such_task__', {})), /unknown compute task/);
  await assert.rejects(within(C.run('waveInit', { nx: 10, ny: 10, lam: 8, scene: 'nonsense' })));
  const ok = await within(C.run('waveInit', SIM));
  assert.ok(ok.eps.length === 900);
});

test('pool worker crash: its jobs are re-run locally, transferred jobs rejected, the worker terminated', async () => {
  globalThis.Worker = FakeWorker; FakeWorker.all = []; // Node's own navigator gives hardwareConcurrency
  const C = await load();
  const a = C.runOn(0, 'waveInit', SIM), b = C.runOn(0, 'waveInit', SIM, [new ArrayBuffer(8)]);
  const w = FakeWorker.all[0], bRejected = assert.rejects(within(b), /compute worker failed/);
  w.crash();
  assert.ok(w.terminated);
  const r = await within(a); assert.equal(r.eps.length, 900);
  await bRejected;
  // later jobs run on the main thread
  const later = await within(C.runOn(1, 'waveInit', SIM)); assert.equal(later.eps.length, 900);
});

test('single worker crash while a job is pending: it settles from the main-thread fallback', async () => {
  globalThis.Worker = FakeWorker; FakeWorker.all = [];
  const C = await load();
  const job = C.run('waveInit', SIM);
  FakeWorker.all[0].crash();
  const r = await within(job); assert.equal(r.eps.length, 900);
});

test('a message that cannot be posted rejects its job and leaves nothing pending', async () => {
  globalThis.Worker = FakeWorker; FakeWorker.all = []; FakeWorker.throwOnPost = true;
  const C = await load();
  await assert.rejects(within(C.runOn(0, 'waveInit', SIM)), /DataCloneError/);
  FakeWorker.throwOnPost = false;
  delete globalThis.Worker;
});

test('pool size: one worker per core but one, at most eight, four with little memory', async () => {
  const nav = Object.getOwnPropertyDescriptor(globalThis, 'navigator');
  const C = await load();
  globalThis.Worker = FakeWorker;
  const size = (o) => { Object.defineProperty(globalThis, 'navigator', { value: o, configurable: true }); return C.poolSize(); };
  try {
    assert.equal(size({ hardwareConcurrency: 4 }), 3);
    assert.equal(size({ hardwareConcurrency: 16 }), 8);
    assert.equal(size({ hardwareConcurrency: 16, deviceMemory: 4 }), 4);
    assert.equal(size({ hardwareConcurrency: 1 }), 1);
  } finally { Object.defineProperty(globalThis, 'navigator', nav); delete globalThis.Worker; }
});

test('row bands cover every row once, two per worker, never empty', async () => {
  const C = await load();
  for (const [H, n] of [[100, 6], [7, 16], [1, 3]]) {
    const b = C.rowBands(H, n);
    assert.equal(b[0][0], 0); assert.equal(b.at(-1)[1], H);
    b.forEach(([y0, y1], i) => { assert.ok(y1 > y0); if (i) assert.equal(y0, b[i - 1][1]); });
  }
});

test('parallel: jobs go to the least busy worker, starting workers only as needed, in order', async () => {
  const nav = Object.getOwnPropertyDescriptor(globalThis, 'navigator');
  Object.defineProperty(globalThis, 'navigator', { value: { hardwareConcurrency: 4 }, configurable: true }); // 3 workers
  globalThis.Worker = FakeWorker; FakeWorker.all = [];
  try {
    const C = await load();
    const reply = (w, k, v) => { const m = w.posted[k]; w.onmessage({ data: { id: m.id, result: v, ms: 1 } }); };
    const all = C.parallel('waveInit', [0, 1, 2, 3, 4].map((v) => ({ v })));
    assert.equal(FakeWorker.all.length, 3);
    assert.deepEqual(FakeWorker.all.map((w) => w.posted.length), [1, 1, 1]);
    const [w0, w1, w2] = FakeWorker.all;
    reply(w1, 0, 'b'); await new Promise((r) => setTimeout(r, 0)); // worker 1 is free first: it takes job 3
    assert.equal(w1.posted.length, 2); assert.equal(w1.posted[1].args.v, 3);
    reply(w1, 1, 'd'); await new Promise((r) => setTimeout(r, 0));
    assert.equal(w1.posted[2].args.v, 4);
    reply(w0, 0, 'a'); reply(w2, 0, 'c'); reply(w1, 2, 'e');
    assert.deepEqual(await within(all), ['a', 'b', 'c', 'd', 'e']);
    assert.equal(C.taskTime('waveInit'), 1);
    // a single job starts a single worker
    FakeWorker.all = []; const C2 = await load(); C2.parallel('waveInit', [{}]); assert.equal(FakeWorker.all.length, 1);
  } finally { Object.defineProperty(globalThis, 'navigator', nav); delete globalThis.Worker; }
});

test('busyFor: the time left on the jobs of a task in flight, from its last measured duration', async () => {
  globalThis.Worker = FakeWorker; FakeWorker.all = [];
  try {
    const C = await load();
    assert.equal(C.busyFor('waveInit'), 0);
    const a = C.run('waveInit', SIM), w = FakeWorker.all[0];
    w.onmessage({ data: { id: w.posted[0].id, result: 1, ms: 80 } }); await a;
    assert.equal(C.taskTime('waveInit'), 80);
    C.run('waveInit', SIM); C.run('waveInit', SIM);
    const left = C.busyFor('waveInit');
    assert.ok(left > 150 && left <= 160, `${left}`); // two jobs of 80 ms just sent
    assert.equal(C.busyFor('psfLab'), 0);
  } finally { delete globalThis.Worker; }
});

test('parallel: once cancelled() is true no further jobs are sent', async () => {
  const nav = Object.getOwnPropertyDescriptor(globalThis, 'navigator');
  Object.defineProperty(globalThis, 'navigator', { value: { hardwareConcurrency: 3 }, configurable: true }); // 2 workers
  globalThis.Worker = FakeWorker; FakeWorker.all = [];
  try {
    const C = await load();
    let stop = false;
    const all = C.parallel('waveInit', [0, 1, 2, 3, 4, 5].map((v) => ({ v })), { cancelled: () => stop });
    const sent = () => FakeWorker.all.reduce((n, w) => n + w.posted.length, 0);
    assert.equal(sent(), 2);
    stop = true;
    for (const w of FakeWorker.all) w.onmessage({ data: { id: w.posted[0].id, result: w.posted[0].args.v, ms: 1 } });
    const out = await within(all);
    assert.equal(sent(), 2, 'nothing more was sent');
    assert.deepEqual(out.slice(0, 2), [0, 1]); assert.equal(out[2], undefined);
  } finally { Object.defineProperty(globalThis, 'navigator', nav); delete globalThis.Worker; }
});
