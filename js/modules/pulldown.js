// Frame-rate conversion and 3:2 pulldown: how 24 frames per second reach a 60 Hz screen, what a
// panning shot looks like to an eye that follows the motion, and the alternatives (5:5 on 120 Hz,
// the cinema's double flash, PAL's speed-up, native 60p).
import { h, controls, stage, readouts, fmt, texNum } from '../lib/ui.js';
import { header, lab, idea, rule, theory, references, liveCalc } from '../lib/page.js';
import { plot } from '../lib/plot.js';
import { paint, encode } from '../lib/pixels.js';
import { MODES, cadence, images, retinal, positionError, retinaGrid, longestHold, NTSC, palSpeedup, palPitch } from '../lib/pulldown.js';
import { t, N_ } from '../lib/i18n.js';

const NAMES = { p32: N_('24p on 60 Hz (3:2)'), p55: N_('24p on 120 Hz (5:5)'), cine: N_('24p projected, double flash'), pal: N_('25p on 50 Hz (PAL)'), p60: N_('60p on 60 Hz') };
const COLS = ['#ffb547', '#6aa8ff', '#7fd68f', '#ff6a5a', '#c18cff'];

export default function mount(root, meta) {
  root.append(header({ ...meta, domains: ['video'] }));
  root.append(idea(String.raw`<p>Cinema films 24 pictures per second, but many screens refresh 60 times a second. 60 is not a whole multiple of 24, so the pictures are repeated unevenly: one shown three times, the next twice, then three, then two. When the camera pans and your eyes follow the movement, each held picture slides across your retina, and the uneven holds make the motion stutter: judder. Screens that refresh 120 times a second can show every picture five times, which is even. Cinemas flash each picture twice, which looks smoother but doubles sharp edges.</p>`, [
    'With <strong>3:2</strong>, raise the pan speed: when do the fence posts start to look doubled or smeared?',
    'Switch to <strong>5:5 on 120 Hz</strong>: does the position error still jump unevenly?',
    'Set the shutter angle to <strong>360°</strong>: does motion blur hide the judder?',
  ]));

  const ctl = controls({
    mode: { type: 'select', label: 'Source and display', options: Object.entries(NAMES), value: 'p32' },
    v: { type: 'range', label: 'Pan speed (pixels per second on a 1920-pixel screen)', min: 60, max: 3840, log: true, value: 480, fmt: (v) => String(Math.round(v)) },
    sh: { type: 'range', label: 'Camera shutter angle', min: 0, max: 360, step: 15, value: 180, unit: '°' },
  }, () => update());
  const ro = h('div'), calc = liveCalc();
  const pic = stage({ aspect: 2.2, label: 'What an eye following the pan sees (a fence and a sign, one cadence cycle)', draw: drawPic, minH: 200 });
  const prof = stage({ aspect: 1.4, label: '', name: N_('One fence post, seen while following the pan'), draw: drawProf, cls: 'plain', minH: 200 });
  const err = stage({ aspect: 1.4, label: '', name: N_('Where the picture is against where the eye looks'), draw: drawErr, cls: 'plain', minH: 200 });
  const card = (s) => h('div.card', { style: { padding: '6px' } }, s.el);
  root.append(lab([pic.el, h('div.grid-2', {}, card(prof), card(err))], [h('div.card', {}, ctl.el), h('div.card', {}, ro), calc.el]));

  // the scene: dark sky, a fence of light posts and a sign with a bright stripe (480 × 200 px)
  const W = 480, H = 200, scene = new Float32Array(W * H);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    let v = 0.08 + 0.05 * (y / H);
    if (y > 70 && x % 96 < 10) v = 0.85;
    if (y > 90 && y < 98) v = 0.7;
    if (x > 300 && x < 420 && y > 20 && y < 60) v = ((x - 300) % 24 < 3 || (y > 36 && y < 42)) ? 0.95 : 0.25;
    scene[y * W + x] = v;
  }
  let K = null, view = null, key = '';
  function update() {
    const st = ctl.state, M = MODES[st.mode], s = st.sh / 360;
    const XS = retinaGrid(st.v, s);
    K = retinal(M, st.v, { w0: 0.001, shutter: s, xs: XS });
    // blur the scene with the retinal kernel along x (the eye tracks the pan, so the scene is still)
    const k = key = JSON.stringify(st); void k;
    view = new Float32Array(W * H);
    // integer-pixel taps (weights of grid points that round to the same pixel are added)
    const tapMap = new Map(); K.forEach((w, j) => { if (w > 1e-9) { const o = Math.round(XS[j]); tapMap.set(o, (tapMap.get(o) || 0) + w); } });
    const taps = [...tapMap.entries()], norm = taps.reduce((a, b) => a + b[1], 0);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { let a = 0; for (const [o, w] of taps) { const xx = (((x + o) % W) + W) % W; a += w * scene[y * W + xx]; } view[y * W + x] = a / norm; }
    const im = images(M, st.v), cyc = cadence(M, M.cadence.reduce((a, b) => a + b, 0) * 2);
    const spread = Math.max(...im.map((q) => q.start)) - Math.min(...im.map((q) => q.end)) + (st.v * s) / M.F;
    ro.replaceChildren(readouts([
      ['Refreshes per source frame', M.cadence.join(':')],
      ['Sequence of frames on the screen', cyc.map((f) => 'ABCDEFGH'[f % 8]).join(' ')],
      ['Width of a sharp post as seen', `${fmt(spread, 3)} px`],
      ['Separate holds or flashes per cycle', String(im.length)],
      ['NTSC rates (film, fields)', `${fmt(NTSC.film, 5)}, ${fmt(NTSC.field, 5)} Hz`],
      ['PAL speed-up and pitch shift', `${fmt(100 * palSpeedup, 3)} %, +${fmt(palPitch, 3)} semitones`],
    ]));
    calc.say(t('{name}: each frame is shown for {holds} refreshes of {r} Hz. Following a pan of {v} pixels per second, the eye sees each held frame slide by {d} px per refresh while it is lit, so a sharp post spreads over <strong>{w} px</strong>{extra}.', { name: t(NAMES[st.mode]), holds: M.cadence.join(', '), r: M.R, v: Math.round(st.v), d: fmt((st.v * M.duty) / M.R, 3), w: fmt(spread, 3), extra: st.mode === 'p32' ? t(', and the two frames of each cycle are held for different times (judder)') : st.mode === 'cine' ? t(', in two separate images (the double flash)') : '' }));
    calc.set(String.raw`\begin{aligned}
    \frac{R}{F} &= \frac{${M.R}}{${M.F}} = ${texNum(M.R / M.F, 3)}\ \text{refreshes per frame}\\
    \Delta x_\text{hold} &= \frac{v}{R} = ${texNum(st.v / M.R, 3)}\ \text{px per refresh}\\
    \Delta x_\text{blur} &= \frac{v\,\theta}{360^\circ F} = ${texNum((st.v * s) / M.F, 3)}\ \text{px}
    \end{aligned}`);
    [pic, prof, err].forEach((x) => x.redraw());
  }

  function drawPic(ctx, w, hh) {
    ctx.fillStyle = '#05070c'; ctx.fillRect(0, 0, w, hh);
    if (!view) return;
    const st = ctl.state, top = 26, ph = hh - top - 44, pw = Math.min(w - 20, (ph * W) / H), x0 = (w - pw) / 2;
    paint(pic, { x: x0, y: top, w: pw, h: ph }, (u, v, o) => { const L = encode(view[Math.min(H - 1, (v * H) | 0) * W + Math.min(W - 1, (u * W) | 0)]); o[0] = L; o[1] = L; o[2] = L; }, key);
    // the cadence strip
    const M = MODES[st.mode], n = Math.min(20, M.R / 6 * 2 | 0 || 10), seq = cadence(M, n), bw = Math.min(28, (w - 20) / n);
    ctx.font = '10.5px "JetBrains Mono", monospace';
    seq.forEach((f, i) => {
      const x = 10 + i * bw, y = hh - 30;
      ctx.fillStyle = COLS[f % COLS.length]; ctx.globalAlpha = M.duty < 1 ? 0.75 : 0.9; ctx.fillRect(x + 1, y, (bw - 2) * M.duty, 16); ctx.globalAlpha = 1;
      ctx.fillStyle = '#05070c'; ctx.fillText('ABCDEFGHIJ'[f % 10], x + 4, y + 12);
    });
    ctx.fillStyle = 'rgba(255,255,255,0.75)'; ctx.fillText(t('refreshes →'), 10 + n * bw + 6, hh - 18);
  }

  function drawProf(ctx, w, hh) {
    const st = ctl.state, s = st.sh / 360, XS = retinaGrid(st.v, s);
    const ser = Object.keys(MODES).map((m, i) => ({ data: [], color: COLS[i], width: m === st.mode ? 2.5 : 1, label: NAMES[m], m }));
    ser.forEach((q) => { const I = retinal(MODES[q.m], st.v, { w0: 0.5, shutter: s, xs: XS }); q.data = XS.map((x, j) => [-x, I[j]]); if (q.m !== st.mode) q.color = q.color + '66'; delete q.m; });
    const top = Math.max(...ser.flatMap((q) => q.data.map((p) => p[1]))) * 1.1;
    plot(ctx, w, hh, { title: N_('One fence post, seen while following the pan'), x: { min: -XS.at(-1), max: -XS[0], label: N_('position on the retina (px, behind the tracked point)') }, y: { min: 0, max: top, label: N_('light') }, series: ser, legend: true });
  }

  function drawErr(ctx, w, hh) {
    const st = ctl.state, M = MODES[st.mode], E = positionError(M, st.v, 0.25, 900);
    // one line per lit stretch (the projector is dark half the time)
    const segs = []; let cur = null;
    for (const q of E) { if (q.lit) { if (!cur) segs.push((cur = [])); cur.push([q.t * 1000, q.err]); } else cur = null; }
    plot(ctx, w, hh, {
      title: N_('Where the picture is against where the eye looks'), x: { min: 0, max: 250, label: N_('time (ms)') }, y: { min: -Math.max(1, st.v * longestHold(M)) * 1.1, max: Math.max(1, st.v / M.R) * 0.3, label: N_('picture minus eye (px)') },
      series: segs.map((data, i) => ({ data, color: COLS[Object.keys(MODES).indexOf(st.mode)], width: 2, label: i ? undefined : NAMES[st.mode] })), hlines: [{ y: 0, color: 'rgba(255,255,255,0.4)' }], legend: true,
    });
  }

  update();

  root.append(rule(String.raw`\[\frac{60}{24} = \frac{3 + 2}{2}\]
<p>Sixty refreshes for 24 frames is 2.5 per frame, so frames alternate between three and two refreshes. In a pan of 960 pixels per second (half a 1920-pixel screen per second) the eye, following the motion, sees a frame held for three refreshes slide 48 px across the retina and the next one 32 px. Each frame moves the picture 40 px, while the eye travels 48 or 32 px during its holds, so frames start alternately on the tracked point and 8 px behind it. At 120 Hz every frame is held five refreshes, 40 px each time, exactly the 40 px the picture moves per frame: evenly.</p>`,
    String.raw`Only for an eye that tracks the motion smoothly; a still eye sees the object step forward, 40 px per frame, whatever the cadence. The page ignores the eye's own temporal integration and the display's response time: fast LCDs and OLEDs hold each refresh sharply, CRTs and projectors flash it.`));
  root.append(theory('Twenty-four into sixty', String.raw`
<div class="theory-cols"><div>
<h3>Telecine</h3>
<p>Television in North America runs at 60 interlaced fields per second (59.94 since colour: 60 000/1001), so film transferred to video is slowed by 0.1 % to 23.976 frames per second and each frame is spread over alternately three and two fields. Because a video frame is made of two fields, two of every five video frames combine fields from different film frames:</p>
\[\text{A A | A B | B C | C C | D D}\]
<p>so motion in them shows comb-like edges when the frames are viewed whole. "Inverse telecine" recognises the cadence and reassembles the original 24 frames, which is what a progressive display or encoder should do before anything else. In 50 Hz countries film was instead sped up by 25/24, 4.2 %, and shown 2:2: no judder, but a film runs 4 % shorter and its sound is 0.71 semitone higher unless the pitch is corrected.</p>
<h3>What the eye sees</h3>
<p>When the camera pans and the viewer follows the motion with smooth pursuit, the eye moves continuously at the image speed \(v\) while each displayed frame stands still. During a hold of duration \(T\) the frame slides over the retina by \(vT\): this "hold blur" adds to the camera's own motion blur \(v\,\theta/(360^\circ F)\) for a shutter angle \(\theta\). With 3:2, holds of \(3/60\) and \(2/60\) s alternate, so the position error between picture and eye follows an uneven sawtooth, the rhythmic stutter called judder. A film projector shows each frame twice (a two-bladed shutter, 48 flashes a second) to avoid visible flicker; a tracking eye then sees each frame at two places, \(v/48\) apart, a double image on sharp moving edges.</p>
</div><div>
<h3>Remedies</h3>
<p>A display refreshing at a multiple of 24 (120 Hz, or 48, 72 and 96 Hz modes) shows every frame for the same time, which removes the unevenness, though not the hold blur or the low frame rate's own stutter. Motion interpolation computes new in-between frames from estimated motion; it removes judder but changes the look of film and can fail on complex motion. Shooting at higher frame rates is the only way to reduce the hold blur and the stroboscopic stepping at the same time.</p>
<h3>Approximations</h3>
<p>Perfect smooth pursuit at the pan speed; frames captured at times \(k/F\) with a box-shaped exposure of \(\theta/360^\circ\) of the frame time; a display that holds each refresh perfectly or, for the projector, shows it for half the refresh; the retinal image integrated over one cadence cycle, without the eye's temporal response. The NTSC 0.1 % slow-down is not included in the pictures.</p>
</div></div>`));
  root.append(references([
    'C. Poynton, <i>Digital Video and HD: Algorithms and Interfaces</i>, 2nd ed., Morgan Kaufmann (2012).',
  ]));

  return () => [pic, prof, err].forEach((x) => x.destroy());
}
