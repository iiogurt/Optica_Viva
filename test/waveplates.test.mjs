// Waveplates and circular polarisers: crystal dispersion, retardance, Jones calculus, the mirror test
// and the beam splitter behind a camera filter.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { CRYSTALS, dn, waves, singlePlate, achromat, retarder, polariser, apply, stokes, stateAfter, isolatorLeak, splitterShare, glareThrough, fresnel } from '../js/lib/waveplate.js';

const near = (a, b, tol, msg) => assert.ok(Math.abs(a - b) <= tol, `${msg}: got ${a}, expected ${b} ± ${tol}`);

test('crystal indices at the sodium D line: quartz 1.5443/1.5534, MgF₂ 1.3777/1.3895', () => {
  near(CRYSTALS.quartz.no(0.5893), 1.5443, 3e-4, 'quartz n_o'); near(CRYSTALS.quartz.ne(0.5893), 1.5534, 3e-4, 'quartz n_e');
  near(CRYSTALS.mgf2.no(0.5893), 1.3777, 3e-4, 'MgF₂ n_o'); near(CRYSTALS.mgf2.ne(0.5893), 1.3895, 3e-4, 'MgF₂ n_e');
  near(dn('quartz', 589.3), 0.0091, 2e-4, 'quartz birefringence'); near(dn('mgf2', 589.3), 0.0118, 2e-4, 'MgF₂ birefringence');
});

test('quarter-wave plates: exact at the design wavelength; multi-order drifts (4m + 1)-fold faster; the achromat stays near ¼', () => {
  const z = singlePlate('quartz', 550, 0), m = singlePlate('quartz', 550, 8), a = achromat(460, 650);
  near(waves(z, 550), 0.25, 1e-12, 'zero-order'); near(waves(m, 550), 8.25, 1e-9, 'multi-order');
  near(z[0].d, 550 / (4000 * dn('quartz', 550)), 1e-9, 'thickness λ/4Δn'); near(z[0].d, 15.0, 0.1, '≈ 15 µm');
  near(waves(a, 460), 0.25, 1e-9, 'achromat at 460'); near(waves(a, 650), 0.25, 1e-9, 'achromat at 650');
  const dev = (L) => Math.max(...[420, 480, 540, 600, 680].map((l) => Math.abs((((waves(L, l) % 1) + 1) % 1) - 0.25)));
  assert.ok(dev(a) < 0.03, `achromat within 0.03 waves: ${dev(a)}`);
  assert.ok(dev(z) > 0.05 && dev(m) > dev(z), 'zero-order drifts, multi-order more');
  for (const l of [420, 680]) near((waves(m, l) - 8.25) / (waves(z, l) - 0.25), 33, 1e-9, `4m + 1 = 33 at ${l}`);
  near(waves(a, 400), 0.209, 0.005, 'the achromat at 400 nm');
});

test('Jones calculus: polariser + λ/4 at 45° gives circular light; retarders keep S₀; Malus\'s law', () => {
  const s = stateAfter(singlePlate('quartz', 550, 0), 550, 0, Math.PI / 4);
  near(s[3], 1, 1e-12, 'circular, S₃ = +1 with the slow axis at 45°'); near(s[1], 0, 1e-12, 'S1'); near(s[2], 0, 1e-12, 'S2');
  for (const G of [0.3, 1.1, 2.7]) for (const th of [0.2, 0.9]) {
    const v = apply(retarder(G, th), [[0.6, 0.1], [0.3, -0.7]]), st = stokes(v);
    near(st[0], 0.6 ** 2 + 0.1 ** 2 + 0.3 ** 2 + 0.7 ** 2, 1e-12, 'S0 kept');
    near(st[1] ** 2 + st[2] ** 2 + st[3] ** 2, st[0] ** 2, 1e-12, 'pure state');
  }
  for (const a of [0, 0.4, 1.2]) near(stokes(apply(polariser(a), [[1, 0], [0, 0]]))[0], Math.cos(a) ** 2, 1e-12, 'Malus');
  // light at θ to a retarder: |S3| = |sin Γ sin 2θ|
  const L = singlePlate('quartz', 550, 0);
  for (const l of [450, 650]) for (const th of [0.5, -0.3]) near(stateAfter(L, l, 0, th)[3], Math.sin(2 * Math.PI * waves(L, l)) * Math.sin(2 * th), 1e-12, `S3 = sin Γ sin 2θ at ${l}, ${th}`);
});

test('the mirror test: a circular polariser lets cos²Γ back out, nothing at the design wavelength', () => {
  const L = singlePlate('quartz', 550, 0);
  near(isolatorLeak(L, 550), 0, 1e-12, 'blocked at λ₀');
  for (const l of [420, 480, 620, 690]) for (const al of [0, 0.7]) near(isolatorLeak(L, l, al), Math.cos(2 * Math.PI * waves(L, l)) ** 2, 1e-12, `leak at ${l}, α = ${al}`);
});

test('beam splitter: a linear polariser swings the reflected share from Rp to Rs, a circular one keeps (Rs + Rp)/2', () => {
  const { Rs, Rp } = fresnel(1.52, Math.PI / 4), L = singlePlate('quartz', 550, 0);
  near(Rs, 0.0967, 2e-4, 'Rs at 45°'); near(Rp, Rs * Rs, 1e-12, 'Rp = Rs² at 45° (a Fresnel identity)');
  near(splitterShare('linear', L, 550, 0, Rs, Rp), Rp, 1e-12, 'p'); near(splitterShare('linear', L, 550, Math.PI / 2, Rs, Rp), Rs, 1e-12, 's');
  for (const a of [0, 0.5, 1.3, 2.2]) near(splitterShare('circular', L, 550, a, Rs, Rp), (Rs + Rp) / 2, 1e-12, `circular at ${a}`);
  near(splitterShare('reversed', L, 550, Math.PI / 2, Rs, Rp), Rs, 1e-12, 'backwards = linear');
});

test('glare: a circular polariser controls it like a linear one; mounted backwards it passes half whatever the rotation', () => {
  const L = singlePlate('quartz', 550, 0);
  for (const a of [0, 0.4, 1.1, 2]) for (const b of [0, 0.7]) {
    near(glareThrough('circular', L, 550, a, b), Math.cos(a - b) ** 2, 1e-12, `Malus through the CPL at ${a}, ${b}`);
    near(glareThrough('reversed', L, 550, a, b), 0.5, 1e-12, `backwards at ${a}, ${b}`);
  }
});
