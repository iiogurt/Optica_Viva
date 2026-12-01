// Pointing jitter: the Airy grid's energy, the Strehl ratio of Airy ⊛ Gaussian by FFT against a radial
// integral, the small-jitter limit, drift and vibration against 1-D integrals, and encircled energy.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { airyGrid, jitterLab, strehlGauss, strehlApprox } from '../js/lib/jitter.js';
import { airy } from '../js/lib/pupil.js';

const near = (a, b, tol, msg) => assert.ok(Math.abs(a - b) <= tol, `${msg}: got ${a}, expected ${b} ± ${tol}`);

test('the Airy grid carries the right share of the light and the encircled energy at the first dark ring is 83.8 %', () => {
  const r = jitterLab({}); near(r.ee0.at(-1), 0.8378, 0.003, 'EE(1.22 λ/D)');
  const P = airyGrid(256, 0.06); let s = 0; for (const v of P) s += v;
  near(s, 1 - 2 / (Math.PI * Math.PI * 7.68), 0.004, 'light inside ±7.7 λ/D (the tail falls as 2/π²r)');
});

test('Strehl ratio of Gaussian jitter: the FFT image agrees with the radial integral, and both with π²σ²/2 for small σ', () => {
  for (const eps of [0, 0.33]) for (const s of [0.05, 0.17, 0.5, 1]) near(jitterLab({ eps, sigma: s }).strehl, strehlGauss(s, eps), 2e-3, `ε = ${eps}, σ = ${s}`);
  near((1 - strehlGauss(0.005)) / 0.000025, (Math.PI * Math.PI) / 2, 0.01, 'small-jitter slope');
  near(strehlApprox(0.2) / strehlGauss(0.2), 1, 0.005, 'approximation at 0.2 λ/D');
  near((1 - strehlGauss(0.005, 0.33)) / 0.000025, (Math.PI * Math.PI * (1 + 0.33 * 0.33)) / 2, 0.01, 'slope with obscuration π²(1 + ε²)/2');
  near(strehlApprox(0.1, 0.33) / strehlGauss(0.1, 0.33), 1, 0.005, 'obstructed approximation at 0.1 λ/D');
  near(strehlApprox(1) / strehlGauss(1), 1.11, 0.01, 'approximation at 1 λ/D');
});

test('drift and vibration: the peak is the PSF averaged over the line of positions', () => {
  // drift d along x: S = (1/d) ∫ airy(π|x|) dx over [−d/2, d/2] / airy(0)
  for (const d of [0.5, 1, 5]) {
    let s = 0; const m = 20000; for (let i = 0; i < m; i++) { const x = -d / 2 + ((i + 0.5) / m) * d; s += airy(Math.PI * Math.abs(x)) / m; }
    near(jitterLab({ drift: d }).strehl, s, 0.01, `drift ${d}`);
  }
  // sinusoid of amplitude A: arcsine distribution, S = ⟨airy(π A sin φ)⟩ over φ
  const A = 0.5; let s = 0; const m = 20000; for (let i = 0; i < m; i++) s += airy(Math.PI * A * Math.abs(Math.sin((2 * Math.PI * (i + 0.5)) / m))) / m;
  near(jitterLab({ A, th: 0 }).strehl, s, 0.02, 'vibration');
});
