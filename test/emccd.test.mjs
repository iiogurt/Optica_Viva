// Electron-multiplying CCDs: the excess-noise factor against the stage-by-stage moments of the
// register, the Erlang output distribution, the SNR formulas, photon counting, and simulated stacks.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { gainOf, probFor, excess2, register, outPdf, outTail, gaussTail, snrCCD, snrEM, snrPC, countProb, simulate } from '../js/lib/emccd.js';
import { makeRng } from '../js/lib/random.js';

const near = (a, b, tol, msg) => assert.ok(Math.abs(a - b) <= tol, `${msg}: got ${a}, expected ${b} ± ${tol}`);

test('F² of Robbins & Hadwen equals the exact moments of a Bernoulli cascade, and tends to 2', () => {
  for (const [G, N] of [[10, 50], [100, 100], [300, 512], [1000, 536]]) {
    const p = probFor(G, N); near(gainOf(p, N), G, 1e-9 * G, 'gain');
    let m = 1, v = 0; for (let s = 0; s < N; s++) { v = v * (1 + p) ** 2 + m * p * (1 - p); m *= 1 + p; }
    near(1 + v / (G * G), excess2(G, N), 1e-12, `G = ${G}, N = ${N}`);
  }
  near(excess2(1e6, 20000), 2, 0.002, 'high gain, small p (F² ≈ 2 − 2p)'); near(excess2(1, 500), 1, 0, 'no gain');
});

test('the Monte-Carlo register reproduces the mean gain and the excess noise', () => {
  const rng = makeRng(11), G = 50, N = 80, p = probFor(G, N), K = 20000;
  let s = 0, s2 = 0; for (let i = 0; i < K; i++) { const x = register(1, p, N, rng); s += x; s2 += x * x; }
  const m = s / K, v = s2 / K - m * m;
  near(m / G, 1, 0.03, 'mean'); near(1 + v / (G * G), excess2(G, N), 0.06, 'F²');
});

test('the Erlang output distribution is normalised with mean nG, and its tail is exact', () => {
  for (const n of [1, 2, 5]) {
    let I = 0, mu = 0; for (let x = 0.25; x < 40000; x += 0.5) { const q = outPdf(x, n, 300) * 0.5; I += q; mu += x * q; }
    near(I, 1, 1e-4, `n = ${n} norm`); near(mu / (n * 300), 1, 1e-3, `n = ${n} mean`);
    let tail = 0; for (let x = 600 + 0.25; x < 40000; x += 0.5) tail += outPdf(x, n, 300) * 0.5;
    near(outTail(600, n, 300), tail, 1e-4, `n = ${n} tail`);
  }
  near(gaussTail(5), 2.8665157e-7, 1e-12, 'Q(5)');
});

test('SNR: the EMCCD removes read noise at a cost of F²; photon counting at low light approaches the ideal times the threshold loss', () => {
  near(snrEM(0.1, 0.005, 10, 300, 2), 0.1 / Math.sqrt(2 * 0.105 + (10 / 300) ** 2), 1e-12, 'EM');
  near(snrCCD(0.1, 0, 10), 0.1 / Math.sqrt(100.1), 1e-12, 'CCD');
  // CCD and EMCCD cross where S = σ² (no CIC, F² = 2, infinite gain)
  near(snrCCD(100, 0, 10), snrEM(100, 0, 0, 1e9, 2), 1e-9, 'crossover at σ²');
  // tiny signal, no false counts, no CIC: p ≈ S e^{−T/G}, SNR ≈ √(M S e^{−T/G})
  const S = 1e-3, M = 1000, T = 60, G = 300; near(countProb(S, G, T, 1), S * Math.exp(-T / G), 2e-6, 'count probability');
  near(snrPC(S, 0, G, T, 1, M), Math.sqrt(M * S * Math.exp(-T / G)), 0.01, 'photon-counting SNR');
});

test('simulated stacks: the linear EMCCD is unbiased with variance F²(S + c)/M; photon counting recovers the rate', () => {
  const w = 64, h = 64, truth = new Float32Array(w * h).fill(1), S = 0.2, M = 40, c = 0.005, G = 300;
  const r = simulate({ w, h, peak: S, M, sr: 10, G, c, k: 5, truth, seed: 3 });
  const stats = (a) => { const m = a.reduce((x, y) => x + y, 0) / a.length; return [m, a.reduce((x, y) => x + (y - m) ** 2, 0) / a.length]; };
  const [m1, v1] = stats(r.frames[1]); near(m1, S, 0.01, 'linear mean'); near(v1 / ((2 * (S + c)) / M), 1, 0.06, 'linear variance (F² ≈ 2)');
  const [m2] = stats(r.frames[2]); near(m2, S, 0.01, 'photon-counting mean');
  // photon counting: the variance of the recovered rate matches the error propagation behind snrPC
  for (const S2 of [0.5, 1]) {
    const q = simulate({ w, h, peak: S2, M: 200, sr: 10, G, c, k: 5, truth, seed: 9 }), [mq, vq] = stats(q.frames[2]);
    near(vq / (S2 / snrPC(S2, c, G, 50, 10, 200)) ** 2, 1, 0.12, `photon-counting variance at S = ${S2} (mean ${mq})`);
  }
  const [m0, v0] = stats(r.frames[0]); near(m0, S, 0.06, 'CCD mean'); near(v0 / ((S + 100) / M), 1, 0.06, 'CCD variance');
});
