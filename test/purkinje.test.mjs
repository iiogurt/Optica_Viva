// The Purkinje shift: scotopic and photopic efficiencies, S/P ratios, CIE 191 mesopic photometry.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { VS, VP, V0, vmes, peak, spRatio, mesopic, mesopicIterate, scene, SOURCES, LO, HI } from '../js/lib/purkinje.js';

const near = (a, b, tol, msg) => assert.ok(Math.abs(a - b) <= tol, `${msg}: got ${a}, expected ${b} ± ${tol}`);

test('V(λ) peaks at 555 nm and V′(λ) at 507 nm; V′(555) = 683/1699', () => {
  near(peak(VP), 555, 0.5, 'photopic'); near(peak(VS), 507, 0.5, 'scotopic');
  near(VS[35], 0.402, 1e-9, "V′(555) in the table"); near(V0, 0.40200, 1e-4, '683/1699');
  // the mesopic peak moves monotonically between them
  let last = 556;
  for (const m of [1, 0.8, 0.5, 0.2, 0]) { const p = peak(vmes(m)); assert.ok(p <= last + 1e-9, `peak at m = ${m}: ${p}`); last = p; }
});

test('S/P ratios of common lights computed from their spectra', () => {
  near(spRatio(SOURCES.day.spd), 2.47, 0.03, 'D65');
  near(spRatio(SOURCES.lamp.spd), 1.41, 0.02, 'illuminant A');
  near(spRatio(SOURCES.hps.spd), 0.6, 0.08, 'high-pressure sodium');
  near(spRatio(SOURCES.lps.spd), 0.22, 0.04, 'low-pressure sodium');
});

test('MES2: photopic above 5 cd/m², scotopic far below 0.005, equal for S/P = 1, bisection = iteration', () => {
  assert.deepEqual(mesopic(10, 25), { m: 1, L: 10 });
  const s = mesopic(0.001, 0.002); assert.equal(s.m, 0); near(s.L, 0.002, 1e-15, 'scotopic');
  for (const L of [0.01, 0.1, 1, 3]) near(mesopic(L, L).L, L, 1e-12, `S/P = 1 at ${L}`);
  for (const [L, sp] of [[0.01, 2], [0.1, 2], [1, 2], [0.1, 0.6], [0.5, 1.7]]) {
    const a = mesopic(L, L * sp), b = mesopicIterate(L, L * sp);
    near(a.m, b.m, 1e-9, `m at ${L}, ${sp}`); near(a.L, b.L, 1e-9 * a.L, `L at ${L}, ${sp}`);
    // the adaptation equation holds at the solution
    near(a.m, Math.min(1, Math.max(0, 0.767 + 0.3334 * Math.log10(a.L))), 1e-9, 'm = a + b log L');
    // blue-rich light looks brighter than its photopic rating in mesopic vision, sodium dimmer
    if (sp > 1) assert.ok(a.L > L); else assert.ok(a.L < L);
  }
  assert.ok(LO === 0.005 && HI === 5);
});

test('the Purkinje shift on the ColorChecker: red 1.9 times as bright as blue by day, 0.74 times at 0.1 cd/m²', () => {
  const d = SOURCES.day.spd, R = 14, B = 12, ratio = (L) => { const s = scene(L, d); return s.patches[R].Lm / s.patches[B].Lm; };
  near(ratio(1000), 1.89, 0.02, 'daylight vision'); near(ratio(0.1), 0.736, 0.01, 'adapted to 0.1 cd/m²');
  assert.ok(ratio(0.0001) < 0.35, 'rod vision');
  assert.equal(scene(1000, d).m, 1); assert.equal(scene(0.0001, d).m, 0);
  // colours fade: at m = 0 every patch is grey
  for (const p of scene(0.0001, d).patches) { const [r, g, b] = p.rgb; near(Math.max(r, g, b) - Math.min(r, g, b), 0, 1e-12, 'grey'); }
  // in daylight vision each patch's luminance relative to a perfect white is its reflectance factor
  { const s = scene(1000, d); for (const p of s.patches) near(p.rel, p.Lp / 1000, 1e-12, 'photopic luminance relative to the field'); }
  near(scene(1000, d).patches[18].Lp / scene(1000, d).Lw, 0.9, 0.02, 'the ColorChecker white reflects about 90 %');
});

test('the largest solution of MES2 is the one the CIE iteration finds, over a sweep of L_p and S/P', () => {
  let n = 0, several = 0;
  const V0p = 683 / 1699, mesL = (m, Lp, Ls) => (m * Lp + (1 - m) * Ls * V0p) / (m + (1 - m) * V0p);
  for (let i = 0; i <= 60; i++) {
    const Lp = 10 ** (Math.log10(0.003) + (i * (Math.log10(8) - Math.log10(0.003))) / 60);
    for (const sp of [0.2, 0.3, 0.5, 0.8, 1, 1.3, 1.7, 2, 2.5, 3, 4]) {
      const a = mesopic(Lp, Lp * sp), b = mesopicIterate(Lp, Lp * sp, 4000);
      near(a.m, b.m, 1e-6, `m at ${Lp}, ${sp}`); n++;
      const g = (m) => Math.min(1, Math.max(0, 0.767 + 0.3334 * Math.log10(mesL(m, Lp, Lp * sp)))) - m;
      let roots = 0, prev = g(0);
      for (let k = 1; k <= 4000; k++) { const v = g(k / 4000); if ((prev > 0 && v <= 0) || (prev < 0 && v >= 0)) roots++; prev = v; }
      if (roots > 1) several++;
    }
  }
  assert.equal(n, 671); assert.ok(several >= 1, 'with the CIE a and b some inputs have several solutions');
});
