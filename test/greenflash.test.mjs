// The green flash: rays through a spherical, stratified atmosphere, dispersion, extinction and the
// sunset sequence.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { air, trace, bennett, disp, interpT, TRACE, setStep, STEP, visibleSpectrum, flashSpan, greenFlashLab, LAMS, SUN_R, DEG, ARCMIN, ARCSEC } from '../js/lib/greenflash.js';
import { airRefractivityPT } from '../js/lib/adc.js';
import { airMass } from '../js/lib/sky.js';

const near = (a, b, tol, msg) => assert.ok(Math.abs(a - b) <= tol, `${msg}: got ${a}, expected ${b} ± ${tol}`);
const A10 = air({ Ta: 10, P0: 1010 });

test('astronomical refraction follows Bennett near the horizon and (n − 1) tan z higher up', () => {
  for (const h of [0, 1, 2, 5, 10]) { const R = (h * DEG - trace(A10, 1, h * DEG).t) / ARCMIN; near(R / bennett(h), 1, 0.035, `${h}°`); }
  const z = 45 * DEG, R45 = (45 * DEG - trace(A10, 1, 45 * DEG).t) / ARCSEC, nm1 = (2.77e-4 * 288.15 / 1013.25) * 1010 / 283.15;
  near(R45 / ((nm1 * Math.tan(z)) / ARCSEC), 1, 0.01, '45°');
});

test('the integrator conserves Bouguer\'s invariant, converges, and is exact without air', () => {
  for (const a of [-0.05, 0, 0.3, 3]) { const r = trace(A10, 10, a * DEG); near(r.inv[1] / r.inv[0], 1, 1e-7, `n r cos ψ at ${a}°`); }
  near(trace(A10, 10, 0.5 * DEG, 0).t, 0.5 * DEG, 1e-9, 'n = 1: true = apparent');
  const diff = (f) => { setStep(f); const A = air({ Ta: 15, dI: 3, zi: 30, wi: 2 }); return (trace(A, 10, 0, disp(530)).t - trace(A, 10, 0, disp(650)).t) / ARCSEC; };
  const d0 = diff(0.25), d1 = diff(2);
  setStep(2);
  near(d1, d0, 0.15, 'green − red converged (arcsec)');
  assert.equal(STEP, 2);
});

test('dispersion: three traced colours interpolate the rest, and ΔR ≈ R·Δ(n − 1)/(n − 1)', () => {
  const A = air({ Ta: 15 });
  for (const a of [0, 0.4]) {
    const t3 = TRACE.map((l) => trace(A, 10, a * DEG, disp(l)).t);
    near(interpT(t3, 530) / ARCSEC, trace(A, 10, a * DEG, disp(530)).t / ARCSEC, 0.1, `530 nm at ${a}°`);
  }
  const ratio = (deg) => {
    const a = deg * DEG, R = a - trace(A, 10, a, disp(590)).t, dR = trace(A, 10, a, disp(650)).t - trace(A, 10, a, disp(530)).t;
    return dR / (R * ((airRefractivityPT(530) - airRefractivityPT(650)) / airRefractivityPT(590)));
  };
  near(ratio(10), 1, 0.01, 'catalogue formula at 10°');
  // near the horizon refraction grows faster than n − 1 (the bent path stays longer in dense air):
  // the first-order formula underestimates the spread by a few per cent
  const r1 = ratio(1);
  assert.ok(r1 > 1 && r1 < 1.1, `at 1°: ${r1}`);
});

test('extinction columns follow the air mass of a spherical atmosphere', () => {
  const A = air({ Ta: 15 });
  for (const z of [60, 80]) { const r = trace(A, 1, (90 - z) * DEG); near(r.col[0] / trace(A, 1, 90 * DEG).col[0], airMass(z * DEG), 0.02 * airMass(z * DEG), `air mass at z = ${z}°`); }
});

test('the visible light of a disc without air is the whole Sun; the flash criterion', () => {
  const n = 400, as = Array.from({ length: n }, (_, i) => -1 * DEG + (2 * DEG * i) / (n - 1));
  const rows = as.map((a) => ({ a, t: LAMS.map(() => a), T: LAMS.map(() => 1) }));
  visibleSpectrum(rows, { as }, 0).forEach((v, q) => near(v, 1, 2e-3, `λ ${LAMS[q]}`));
  // half the disc above the lowest row: about half the light (limb darkened, symmetric)
  near(visibleSpectrum(rows, { as }, -1 * DEG)[7], 0.5, 0.01, 'half a Sun');
  const tl = [{ s: 3, Y: 1e-6, rgb: [3, 1, 0] }, { s: 2, Y: 1e-9, rgb: [1, 2, 0.5] }, { s: 1, Y: 1e-10, rgb: [0.1, 1, 0.3] }, { s: 0, Y: 1e-15, rgb: [0, 0, 1] }];
  assert.deepEqual(flashSpan(tl), { ds: 1, i0: 1, i1: 2 });
});

test('sunsets over the sea: about a second of green, gone in haze, longer with a warm layer above', () => {
  const base = { Ta: 15, dT: 0, h: 1.5, dI: 0, zi: 30, wi: 2 };
  const std = greenFlashLab({ atm: base, z0: 10, aod: 0.1 }), inv = greenFlashLab({ atm: { ...base, dI: 3 }, z0: 10, aod: 0.1 }), hazy = greenFlashLab({ atm: base, z0: 10, aod: 0.4 });
  const sep = (L) => (L.curve[0][2] - L.curve[0][1]) / ARCSEC;
  assert.ok(sep(std) > 13 && sep(std) < 18, `green above red at the horizon: ${sep(std)}″`);
  const s = std.flash.ds / ARCSEC;
  assert.ok(s > 10 && s < 17, `standard flash ${s}″ (≈ 1 s at 15″/s)`);
  assert.ok(inv.flash.ds > std.flash.ds, 'a warm layer above stretches it');
  assert.equal(hazy.flash.ds, 0, 'thick haze leaves the last light red');
  near(std.dip / ARCMIN, Math.acos(6.371e6 / (6.371e6 + 10)) / ARCMIN, 1e-9, 'dip of the sea horizon');
  assert.ok(std.tl[std.flash.i1].s < std.tl[std.flash.i0].s && SUN_R > 0);
});
