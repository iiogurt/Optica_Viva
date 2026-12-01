// Blooming and smear: charge conservation and bloom length, the frame-transfer smear formula, and the
// sensors' handling of overflow.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { bloom, smearFT, frame, scene, bloomRows } from '../js/lib/bloom.js';

const near = (a, b, tol, msg) => assert.ok(Math.abs(a - b) <= tol, `${msg}: got ${a}, expected ${b} ± ${tol}`);

test('blooming conserves charge and fills Q/FW pixels of the column', () => {
  const w = 1, h = 101, fwc = 1000;
  for (const Q of [2500, 10000, 37400]) {
    const img = new Float64Array(w * h); img[50] = Q;
    const lost = bloom(img, w, h, fwc), tot = img.reduce((a, b) => a + b, 0);
    near(tot + lost, Q, 1e-9, `charge ${Q}`); near(lost, 0, 0, 'nothing runs off');
    const full = img.filter((v) => v >= fwc - 1e-9).length; assert.equal(full, Math.floor(Q / fwc), `full pixels for ${Q}`);
    assert.equal(bloomRows(Q, fwc), Math.ceil(Q / fwc));
    assert.ok(img.every((v) => v <= fwc + 1e-9), 'no pixel above the full well');
  }
  // a bloom that reaches a second saturated run spills that run too
  const two = new Float64Array(30); two[5] = 8000; two[8] = 3000; const lost2 = bloom(two, 1, 30, 1000);
  near(two.reduce((a, b) => a + b, 0) + lost2, 11000, 1e-9, 'two runs: charge'); assert.ok(two.every((v) => v <= 1000 + 1e-9), 'two runs: nothing above the well');
  // charge that reaches the ends of the column is lost
  const img = new Float64Array(11); img[5] = 20000; near(bloom(img, 1, 11, 1000), 9000, 1e-9, 'overflow off the ends');
});

test('frame-transfer smear: each pixel collects (t_tr/N) × the rest of its column', () => {
  const w = 3, h = 50, rate = new Float64Array(w * h).fill(1); rate[25 * w + 1] = 1e6;
  const s = smearFT(rate, w, h, 0.01);
  near(s[0 * w + 1], (0.01 / h) * (1e6 + h - 1 - 1), 1e-6, 'in the bright column');
  near(s[0 * w + 0], (0.01 / h) * (h - 1), 1e-9, 'elsewhere');
});

test('sensors: CCD conserves light plus smear; anti-blooming, interline and CMOS clip at the full well', () => {
  const w = 200, h = 140, r = scene(w, h), raw = r.reduce((a, b) => a + b, 0) * 4;
  const sm = smearFT(r, w, h, 0.005).reduce((a, b) => a + b, 0);
  const c = frame(r, w, h, { t: 4, kind: 'ccd' }); near(c.img.reduce((a, b) => a + b, 0) + c.lost, raw + sm, 1e-3 * raw, 'CCD total');
  for (const k of ['ccdab', 'il', 'cmos']) assert.ok(frame(r, w, h, { t: 4, kind: k }).img.every((v) => v <= 50000 + 1e-6), k);
  // CMOS has no smear: the sky far from the star is just sky
  near(frame(r, w, h, { t: 4, kind: 'cmos' }).img[5 * w + 100], r[5 * w + 100] * 4, 1e-6, 'no smear in CMOS');
});
