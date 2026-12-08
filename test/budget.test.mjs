// The compute budget (js/lib/budget.js): sizes never fall below the old ones, grow with the
// machine's speed and stop at their maxima; observe() follows the median of recent jobs; the probe
// runs the real kernel.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { setBudget, speed, predict, fits, scale, grid, count, observe, FRAME, SETTLE, PROBE_REF } from '../js/lib/budget.js';
import { probe } from '../js/lib/probe.js';

test('budget: predictions scale with the speed factor', () => {
  setBudget(1);
  assert.equal(predict(40), 40); assert.ok(fits(40)); assert.ok(!fits(80));
  setBudget(2);
  assert.equal(predict(80), 40); assert.ok(fits(80)); assert.ok(fits(80, FRAME));
  setBudget(0.25);
  assert.equal(predict(10), 40);
});

test('budget: grids are powers of two times the base, between base and max', () => {
  // a 256² job of 20 ms on the reference machine; 512² costs 4·(9/8) = 4.5×, 1024² about 20×
  setBudget(1);   assert.equal(grid(256, 20, { max: 1024 }), 512);  // 90 ms fits 300, 405 does not
  setBudget(2);   assert.equal(grid(256, 20, { max: 1024 }), 1024); // 200 ms
  setBudget(8);   assert.equal(grid(256, 20, { max: 1024 }), 1024); // capped
  setBudget(0.05); assert.equal(grid(256, 20, { max: 1024 }), 256); // never below the base
  setBudget(1);   assert.equal(grid(256, 20, { max: 1024, target: FRAME }), 256);
});

test('budget: counts scale linearly and respect step and max', () => {
  setBudget(1);
  assert.equal(count(120000, 100, { max: 1e6 }), 360000);                // 3× fits SETTLE = 300 ms
  assert.equal(count(120000, 100, { max: 200000 }), 200000);
  const n = count(1000, 7, { step: 64, max: 1e6 });
  assert.equal(n % 64, 0); assert.ok(predict(7) * (n / 1000) <= SETTLE && predict(7) * ((n + 64) / 1000) > SETTLE);
  setBudget(0.1); assert.equal(count(120000, 100, { max: 1e6 }), 120000);
  assert.equal(scale(480, 30, { max: 960, step: 2, exp: 2 }), 480);
  setBudget(4);   assert.equal(scale(480, 30, { max: 960, step: 2, exp: 2 }), 960);
});

test('budget: observe() follows the median of recent jobs and ignores a fixed budget', () => {
  setBudget(null); speed(); // as on a page: no URL value, so it is measured
  for (const ms of [100, 100, 100, 1000, 100]) observe(200, ms); // one stalled job
  assert.equal(speed(), 2);
  setBudget(1); observe(200, 50); observe(200, 50); observe(200, 50);
  assert.equal(speed(), 1);
});

test('budget: the probe runs the kernel the reference time was measured with', () => {
  const ms = probe();
  assert.ok(ms > 0 && ms < 50 * PROBE_REF, `${ms} ms`);
});

test('budget: two passes, a draft only where the final picture does not fit a frame', async () => {
  const { passes, costAt } = await import('../js/lib/budget.js');
  // polarisation: 480 px wide in 54 ms on the reference machine
  setBudget(1);
  let z = passes({ draft: 240, full: 480, max: 960, cost: [480, 54], step: 16 });
  assert.equal(z.full, 960);                          // 4 × 54 = 216 ms ≤ 300
  assert.ok(z.draft >= 240 && z.draft < 480 && costAt([480, 54], z.draft) <= FRAME, `${z.draft}`);
  setBudget(8);
  z = passes({ draft: 240, full: 480, max: 960, cost: [480, 54], step: 16 });
  assert.deepEqual(z, { draft: null, full: 960 });    // 27 ms: no draft
  setBudget(0.15); // about a Raspberry Pi 4: the old sizes
  assert.deepEqual(passes({ draft: 240, full: 480, max: 960, cost: [480, 54], step: 16 }), { draft: 240, full: 480 });
  // a small canvas: the old full size and no draft
  setBudget(1);
  assert.deepEqual(passes({ draft: 320, full: 320, max: 320, cost: [320, 238], workers: 3 }), { draft: null, full: 320 });
  // parallel work is shared by the workers
  const one = passes({ draft: 320, full: 600, max: 1600, cost: [320, 238] }), seven = passes({ draft: 320, full: 600, max: 1600, cost: [320, 238], workers: 7 });
  assert.ok(seven.full > one.full);
  assert.equal(costAt([360, 100], 720), 400);
});

test('budget: wait() keeps the pause for slow or unmeasured tasks and follows fast ones', async () => {
  const { wait, follow, FOLLOW } = await import('../js/lib/budget.js');
  const { run, taskTime } = await import('../js/lib/compute.js');
  assert.equal(wait('waveStep', 150), 150);             // never run here: the old pause
  await run('waveInit', { nx: 30, ny: 30, lam: 8, scene: 'film', p: { w: 0, n: 1 } });
  assert.ok(taskTime('waveInit') <= FOLLOW);
  assert.equal(wait('waveInit', 150), 0);               // fast, nothing in flight: at once
  let calls = 0;
  const f = follow(() => calls++, 'waveInit', 150);
  f(); f(); f();
  await new Promise((r) => setTimeout(r, 20));
  assert.equal(calls, 1);                               // still debounced to the last call
});

test('budget: ready() resolves at once with a fixed budget, and after the probe otherwise', async () => {
  const { ready } = await import('../js/lib/budget.js');
  setBudget(3); assert.equal(await ready(), 3);
  setBudget(null);
  const k = await ready(5000); // no worker in Node: the probe runs on the main thread
  assert.ok(k > 0 && Number.isFinite(k));
  setBudget(1);
});
