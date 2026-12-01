// Exposure metering: the reflected and incident meter equations, the grey card they agree on, the
// sunny-16 illuminance, the rendering, and the meters on the illustrative scenes.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { evFromL, evFromE, meterGrey, sunny16Lux, ev100, timeFor, display, scene, readings, luminance } from '../js/lib/metering.js';

const near = (a, b, tol, msg) => assert.ok(Math.abs(a - b) <= tol, `${msg}: got ${a}, expected ${b} ± ${tol}`);

test('the meters agree on a matte surface of reflectance πK/C, and sunny 16 is the incident reading under 256 C lux', () => {
  near(meterGrey(), Math.PI * 12.5 / 250, 1e-15, 'πK/C'); near(100 * meterGrey(), 15.71, 0.01, '15.7 %');
  for (const E of [1000, 30000, 100000]) near(evFromL((meterGrey() * E) / Math.PI), evFromE(E), 1e-12, `E = ${E}`);
  near(sunny16Lux(), 64000, 1e-9, '256 × 250 lx');
  for (const S of [100, 400]) near(evFromE(sunny16Lux(), S), ev100(16, 1 / S), 1e-12, `ISO ${S}: f/16 at 1/${S}`);
  near(ev100(16, 1 / 100), 14.644, 1e-3, 'EV of f/16 at 1/100');
});

test('the rendering puts the meter grey at linear 0.18 and an exposure set from EV gives N²/t = 2^EV', () => {
  const E = 50000, S = 200, ev = evFromE(E, S), t = timeFor(ev, 8);
  near(Math.log2(64 / t), ev, 1e-12, 'N²/t');
  near(display((meterGrey() * E) / Math.PI, 8, t, S), 0.18, 1e-12, 'grey at 0.18');
  near(display((0.85 * E) / Math.PI, 8, t, S) / 0.18, 0.85 / meterGrey(), 1e-12, 'snow 2.4 stops above grey');
});

test('on the illustrative scenes: an average meter underexposes snow by about two stops, overexposes the black cat, and the incident meter is neutral', () => {
  const E = sunny16Lux(), d = (name, m) => { const r = readings(scene(name, 192, 120), E); return r.incident - r[m]; };
  assert.ok(d('snow', 'average') < -1.5 && d('snow', 'average') > -2.3, `snow ${d('snow', 'average')}`);
  assert.ok(d('cat', 'average') > 0.4, `cat ${d('cat', 'average')}`);
  assert.ok(Math.abs(d('street', 'average')) < 0.5, `street ${d('street', 'average')}`);
  // backlit: the average meter is fooled by the sky; a spot on the face is about log₂(ρ_face/ρ_grey) off
  assert.ok(d('backlit', 'average') < -3, 'backlit average');
  near(d('backlit', 'spot'), -Math.log2(0.3 / meterGrey()), 0.15, 'spot on the face');
  // the reflected average is the luminance-weighted mean
  const sc = scene('snow', 64, 40), L = luminance(sc, E), m = L.reduce((a, b) => a + b, 0) / L.length;
  near(readings(sc, E).average, evFromL(m), 1e-9, 'average');
});
