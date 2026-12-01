// Surface-roughness scatter: the PSD and its band integral, the realised surface, the Debye–Waller
// specular factor, TIS = (gσ)² for smooth surfaces and the ring-averaged BSDF against g²·PSD/λ².
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { psd, sigmaBand, phaseFactor, tisSimple, tisScalar, grid, surface, scatterLab } from '../js/lib/scatter.js';

const near = (a, b, tol, msg) => assert.ok(Math.abs(a - b) <= tol, `${msg}: got ${a}, expected ${b} ± ${tol}`);

test('the exponential-correlation PSD integrates to σ² over all frequencies, and the band formula matches a numerical integral', () => {
  const s = 0.002, l = 3;
  near(sigmaBand(s, l, 0, Infinity), s, 1e-15, 'all frequencies');
  let sum = 0; const f1 = 0.02, f2 = 1.5, n = 200000, df = (f2 - f1) / n;
  for (let i = 0; i < n; i++) { const f = f1 + (i + 0.5) * df; sum += 2 * Math.PI * f * psd(f, s, l) * df; }
  near(Math.sqrt(sum), sigmaBand(s, l, f1, f2), 1e-9, 'band');
});

test('the realised surface has the variance the PSD puts on the grid', () => {
  const N = 256, L = 64, s = 0.01, l = 2;
  let want = 0, got = 0;
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (x || y) want += psd(Math.hypot(x < N / 2 ? x : x - N, y < N / 2 ? y : y - N) / L, s, l) / (L * L);
  // one patch holds few long-period modes, so its variance scatters by ~5 %: average 16 patches
  for (let seed = 1; seed <= 8; seed++) for (const h of surface(N, L, s, l, seed)) { let v = 0; for (const z of h) v += z * z; got += v / (N * N) / 16; }
  near(got / want, 1, 0.06, 'variance ratio');
});

test('phase factors: a mirror is (2/(n−1))² = 16 times more sensitive than a lens surface at normal incidence', () => {
  near(phaseFactor('mirror', 0.633, 0), (4 * Math.PI) / 0.633, 1e-12, 'mirror');
  near((phaseFactor('mirror', 0.5, 0) / phaseFactor('lens', 0.5, 0)) ** 2, 16, 1e-9, 'ratio');
  near(tisSimple(phaseFactor('mirror', 0.633, 0), 0.001), 3.94e-4, 1e-6, '1 nm at 633 nm: 0.039 %');
  near(tisScalar(4 * Math.PI, 1 / 40), 0.0942, 5e-4, 'σ = λ/40'); near(tisSimple(4 * Math.PI, 1 / 40), 0.0987, 5e-4, 'σ = λ/40 simple');
});

test('the incidence angle snaps to a frequency bin', () => {
  const G = grid(0.5, 0.3);
  near(Math.sin(G.th) * G.per, Math.round(Math.sin(0.3) * G.per), 1e-9, 'on a bin'); near(G.th, 0.3, 0.01, 'close');
});

test('smooth surface: energy is conserved, TIS = (gσ_rel)², the reflection keeps exp(−(gσ)²), and the BSDF follows g²·PSD/λ²', () => {
  for (const kind of ['mirror', 'lens']) {
    const r = scatterLab({ sigma: 0.002, ell: 3, lam: 0.633, kind, maps: false });
    near(r.spec + r.tis + r.evan, 1, 1e-9, 'sum');
    near(r.tis / tisSimple(r.g, r.sigmaRel), 1, 0.01, `${kind} TIS`);
    near(r.spec, Math.exp(-((r.g * r.sigmaGrid) ** 2)), 1e-5, `${kind} specular`);
    for (const q of r.ring) if (q.n > 1000) near(q.bsdf / q.theory, 1, 0.12, `${kind} ring at ${q.f.toFixed(3)}/µm (${q.n} bins)`);
  }
  const m = scatterLab({ sigma: 0.002, ell: 3, lam: 0.633, kind: 'mirror', maps: false }), l = scatterLab({ sigma: 0.002, ell: 3, lam: 0.633, kind: 'lens', maps: false });
  near(m.tis / l.tis, 16, 0.3, 'mirror / lens');
});

test('rougher surfaces: the Debye–Waller factor holds at gσ ≈ 0.8 and TIS follows 1 − exp(−(gσ)²), not (gσ)²', () => {
  const r = scatterLab({ sigma: 0.04, ell: 3, lam: 0.633, maps: false }), gs = r.g * r.sigmaGrid;
  assert.ok(gs > 0.7 && gs < 1, `gσ = ${gs}`);
  near(r.spec / Math.exp(-gs * gs), 1, 0.01, 'specular');
  assert.ok(tisSimple(r.g, r.sigmaRel) > r.tis * 1.15, 'the simple formula overestimates');
  near(r.tis + r.evan, tisScalar(r.g, r.sigmaGrid), 0.01, '1 − exp');
});
