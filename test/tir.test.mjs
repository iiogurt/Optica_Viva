// Total internal reflection: Fresnel amplitudes beyond the critical angle, the TIR phases and the
// Fresnel rhomb, frustrated TIR against the thin-film code and the evanescent decay, and Porro prisms.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { critical, amplitudes, reflectance, tirPhases, retardance, maxRetardance, kappa, gapTransmission, porroRay, porroPupil, fastestN } from '../js/lib/tir.js';
import { fresnel, stackReflectance } from '../js/lib/thinfilm.js';
import { index } from '../js/lib/glass.js';

const near = (a, b, tol, msg) => assert.ok(Math.abs(a - b) <= tol, `${msg}: got ${a}, expected ${b} ± ${tol}`);
const D = Math.PI / 180;

test('below the critical angle the amplitudes give the Fresnel reflectances; beyond it reflection is total', () => {
  for (const a of [0, 20, 35, 41]) { const r = reflectance(1.5, a * D), f = fresnel(1.5, 1, a * D); near(r.Rs, f.Rs, 1e-12, `Rs ${a}°`); near(r.Rp, f.Rp, 1e-12, `Rp ${a}°`); }
  for (const a of [42, 60, 89]) { const r = reflectance(1.5, a * D); near(r.Rs, 1, 1e-12, 's'); near(r.Rp, 1, 1e-12, 'p'); }
  near(critical(1.5) / D, 41.8103, 1e-4, 'θc for n = 1.5');
});

test('TIR phases: the retardance formula, its maximum (n² − 1)/2n and Fresnel\'s rhomb (45° at 48.6° and 54.6° for n = 1.51)', () => {
  for (const a of [45, 50, 60, 75]) near(tirPhases(1.51, a * D).D, retardance(1.51, a * D), 1e-12, `${a}°`);
  const m = maxRetardance(1.51); near(Math.tan(m.D / 2), (1.51 ** 2 - 1) / (2 * 1.51), 1e-12, 'max');
  near(tirPhases(1.51, m.th).D, m.D, 1e-12, 'maximum where predicted');
  near(retardance(1.51, 48.6 * D) / D, 45, 0.05, '48.6°'); near(retardance(1.51, 54.6 * D) / D, 45, 0.05, '54.6°');
  near(tirPhases(1.51, 89.999 * D).ds / D, 180, 0.01, 'δs → 180° at grazing');
  // the phases are the arguments of the complex amplitudes (arg r = −δ in this file's time convention)
  for (const a of [45, 55, 70]) {
    const { rs, rp } = amplitudes(1.51, a * D), p = tirPhases(1.51, a * D);
    near(Math.atan2(rs[1], rs[0]), -p.ds, 1e-12, `arg r_s at ${a}°`); near(Math.atan2(rp[1], rp[0]), -p.dp, 1e-12, `arg r_p at ${a}°`);
  }
});

test('frustrated TIR: below θc it equals the thin air film of the transfer-matrix code; beyond, T → 1 at d → 0 and falls as e^{−2κd}', () => {
  for (const d of [80, 250, 600]) near(gapTransmission(1.5, 30 * D, d, 550).T, 1 - stackReflectance([{ n: 1, d }], 1.5, 1.5, 550, 30 * D).R, 1e-12, `d = ${d}`);
  near(gapTransmission(1.5, 45 * D, 0, 550).T, 1, 1e-12, 'no gap');
  const k = kappa(1.5, 45 * D, 550), a = gapTransmission(1.5, 45 * D, 1200, 550), b = gapTransmission(1.5, 45 * D, 1220, 550);
  near(Math.log(b.Ts / a.Ts) / 20, -2 * k, 2e-6, 'decay s'); near(Math.log(b.Tp / a.Tp) / 20, -2 * k, 2e-6, 'decay p');
  near(1 / (2 * kappa(index('N-BK7', 550), 45 * D, 550)), 111.9, 0.1, 'intensity depth at 45° in N-BK7');
});

test('Porro prisms: the axial ray meets all four faces at 45° and returns along the axis; clipping starts at the closed-form f-number', () => {
  const r = porroRay(1.5185, 4, 0, 0, 0);
  r.th.forEach((th) => near(th, 45 * D, 1e-12, 'face angle')); near(r.out[2], 1, 1e-12, 'out along +z'); near(r.T, 1, 1e-12, 'kept');
  for (const g of ['N-BK7', 'N-BAK4']) {
    const n = index(g, 550), Nf = fastestN(n);
    near(porroPupil(n, Nf * 1.01, 0, 81).mean, 1, 1e-12, `${g} just slower`);
    assert.ok(porroPupil(n, Nf * 0.9, 0, 81).mean < 1, `${g} faster loses light`);
  }
  for (const g of ['N-BK7', 'N-BAK4']) {
    const n = index(g, 550), Nf = fastestN(n);
    near(porroRay(n, Nf * 1.001, 0, 1, 0).T, 1, 1e-12, `${g} rim ray just inside`);
    assert.ok(porroRay(n, Nf * 0.999, 0, 1, 0).T < 1, `${g} rim ray just outside`);
  }
  near(fastestN(index('N-BK7', 550)), 4.93, 0.01, 'N-BK7'); near(fastestN(index('N-BAK4', 550)), 3.30, 0.01, 'N-BAK4');
});
