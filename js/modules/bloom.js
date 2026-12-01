// Blooming and smear: what a CCD does with more light than a pixel can hold, and with light that
// arrives while the charge is being moved; against an anti-blooming CCD, an interline CCD and CMOS.
import { h, controls, stage, readouts, fmt, texNum } from '../lib/ui.js';
import { header, lab, idea, rule, theory, references, liveCalc } from '../lib/page.js';
import { plot } from '../lib/plot.js';
import { paint, encode, keyOf } from '../lib/pixels.js';
import { scene, frame } from '../lib/bloom.js';
import { t, N_, fmtInt } from '../lib/i18n.js';

const W = 200, H = 140, KINDS = [['ccd', N_('CCD, frame transfer')], ['ccdab', N_('CCD with anti-blooming')], ['il', N_('Interline CCD')], ['cmos', N_('CMOS')]];
const COLS = { ccd: '#ffb547', ccdab: '#6aa8ff', il: '#7fd68f', cmos: '#c18cff' };

export default function mount(root, meta) {
  root.append(header({ ...meta, domains: ['photo', 'space'] }));
  root.append(idea(String.raw`<p>Each pixel of a camera sensor is a small bucket for electrons freed by light. When a bright star fills a bucket, an old-style CCD lets the extra charge spill into the next buckets up and down its column, because walls only separate the columns: a bright vertical spike called blooming. A CCD also moves its charge down the columns to read it out, and if light keeps falling during that move, every pixel of a column collects a little light from the bright star as it passes: a faint stripe through the whole picture, called smear. Drains for the extra charge stop blooming; a shutter or a faster transfer reduces smear; CMOS sensors have neither problem.</p>`, [
    'Lengthen the exposure: does the blooming spike grow in proportion to the exposure?',
    'Switch on <strong>anti-blooming</strong>: what is left of the bright star\'s marks?',
    'With a short exposure, make the transfer slower: when does the smear stripe show?',
  ]));

  const ctl = controls({
    kind: { type: 'seg', label: 'Sensor', options: KINDS, value: 'ccd' },
    t: { type: 'range', label: 'Exposure', min: 0.01, max: 30, log: true, value: 4, fmt: (v) => (v < 1 ? `1/${Math.round(1 / v)} s` : `${fmt(v, 2)} s`) },
    fwc: { type: 'range', label: 'Full well (electrons per pixel)', min: 10000, max: 200000, log: true, value: 50000, fmt: (v) => fmtInt(Math.round(v / 1000) * 1000) },
    tr: { type: 'range', label: 'Frame transfer time', min: 0.1, max: 50, log: true, value: 5, fmt: (v) => `${fmt(v, 2)} ms` },
  }, () => update());
  const ro = h('div'), calc = liveCalc();
  const pic = stage({ aspect: W / H, label: 'A star field with one very bright star, as the sensor records it (square-root stretch)', draw: drawPic, minH: 230 });
  const prof = stage({ aspect: 1.45, label: '', name: N_('Down the bright star\'s column'), draw: drawProf, cls: 'plain', minH: 200 });
  const len = stage({ aspect: 1.45, label: '', name: N_('Length of the bloom against exposure'), draw: drawLen, cls: 'plain', minH: 200 });
  const card = (s) => h('div.card', { style: { padding: '6px' } }, s.el);
  root.append(lab([pic.el, h('div.grid-2', {}, card(prof), card(len))], [h('div.card', {}, ctl.el), h('div.card', {}, ro), calc.el]));

  const rate = scene(W, H), CX = Math.round(0.5 * W), CY = Math.round(0.45 * H);
  let F = null, all = null;
  const opts = (st, kind, tt = st.t) => ({ t: tt, fwc: st.fwc, kind, tr: st.tr / 1000, leak: 1e-4, tro: 0.05 });
  const bloomLen = (img, fwc) => { let n = 0; for (let y = 0; y < H; y++) if (img[y * W + CX] >= fwc * 0.999) n++; return n; };
  function update() {
    const st = ctl.state;
    F = frame(rate, W, H, opts(st, st.kind));
    all = Object.fromEntries(KINDS.map(([k]) => [k, frame(rate, W, H, opts(st, k)).img]));
    let starQ = 0; for (let y = 0; y < H; y++) starQ += rate[y * W + CX] * st.t; // the star's column, in electrons
    const L = bloomLen(all.ccd, st.fwc), smear = (st.tr / 1000 / H) * (starQ / st.t), sky = rate[5 * W + 5] * st.t;
    ro.replaceChildren(readouts([
      ['Brightest pixel without a limit', `${fmtInt(rate[CY * W + CX] * st.t)} e⁻`],
      ['Full pixels in the star\'s column (CCD)', String(L)],
      ['Charge in that column / full well', fmt(starQ / st.fwc, 3)],
      ['Smear per pixel in that column', `${fmt(smear, 3)} e⁻ (${t('sky')}: ${fmt(sky, 3)} e⁻)`],
      ['Smear over exposure: transfer time / exposure', fmt(st.tr / 1000 / st.t, 3)],
    ]));
    calc.say(t('In {t} the bright star puts {Q} electrons into its column, {n} full wells\' worth: a CCD without a drain spreads them over about that many pixels ({L} are full). During the {tr} ms transfer each pixel of the column also collects <strong>{s} electrons</strong> of smear, against {sky} from the sky.', { t: st.t < 1 ? `1/${Math.round(1 / st.t)} s` : `${fmt(st.t, 2)} s`, Q: fmtInt(starQ), n: fmt(starQ / st.fwc, 3), L, tr: fmt(st.tr, 2), s: fmt(smear, 3), sky: fmt(sky, 3) }));
    calc.set(String.raw`\begin{aligned}
    L_\text{bloom} &\approx \frac{Q_\text{column}}{Q_\text{FW}} = \frac{${texNum(starQ, 3)}}{${texNum(st.fwc, 3)}} = ${texNum(starQ / st.fwc, 3)}\ \text{rows}\\
    q_\text{smear} &= \frac{t_\text{tr}}{N_\text{rows}}\sum_\text{column} \dot q = ${texNum(smear, 3)}\ e^-\\
    \frac{q_\text{smear}}{\bar q} &= \frac{t_\text{tr}}{t_\text{exp}} = ${texNum(st.tr / 1000 / st.t, 3)}
    \end{aligned}`);
    [pic, prof, len].forEach((x) => x.redraw());
  }

  function drawPic(ctx, w, hh) {
    ctx.fillStyle = '#05070c'; ctx.fillRect(0, 0, w, hh);
    if (!F) return;
    const st = ctl.state, top = 22, ph = hh - top - 4, pw = Math.min(w, (ph * W) / H), x0 = (w - pw) / 2, img = F.img;
    paint(pic, { x: x0, y: top, w: pw, h: ph }, (u, v, o) => {
      const q = img[Math.min(H - 1, (v * H) | 0) * W + Math.min(W - 1, (u * W) | 0)] / st.fwc, L = encode(Math.sqrt(Math.min(1, q)) * 0.95);
      o[0] = L; o[1] = L; o[2] = L;
    }, `${keyOf(F)}`);
  }

  function drawProf(ctx, w, hh) {
    if (!all) return;
    const st = ctl.state, ys = Array.from({ length: H }, (_, y) => y);
    plot(ctx, w, hh, {
      title: N_('Down the bright star\'s column'), x: { min: 0, max: H - 1, label: N_('row') }, y: { min: 0.5, max: st.fwc * 3, log: true, label: N_('electrons') },
      series: [
        { data: ys.map((y) => [y, Math.max(0.5, rate[y * W + CX] * st.t)]), color: 'rgba(255,255,255,0.5)', width: 1, dash: [4, 3], label: N_('light received') },
        ...KINDS.map(([k, lab]) => ({ data: ys.map((y) => [y, Math.max(0.5, all[k][y * W + CX])]), color: COLS[k], width: k === st.kind ? 2.5 : 1.2, label: lab })),
      ],
      hlines: [{ y: st.fwc, color: 'rgba(255,90,80,0.6)', label: N_('full well') }], legend: true,
    });
  }

  function drawLen(ctx, w, hh) {
    const st = ctl.state, ts = Array.from({ length: 25 }, (_, i) => 0.01 * 3000 ** (i / 24));
    let colRate = 0; for (let y = 0; y < H; y++) colRate += rate[y * W + CX];
    const sim = ts.map((tt) => [tt, Math.max(0.5, bloomLen(frame(rate, W, H, opts(st, 'ccd', tt)).img, st.fwc))]);
    plot(ctx, w, hh, {
      title: N_('Length of the bloom against exposure'), x: { min: 0.01, max: 30, log: true, label: N_('exposure (s)') }, y: { min: 0.5, max: H, log: true, label: N_('full pixels in the column') },
      series: [
        { data: sim, color: '#ffb547', width: 2, points: true, label: N_('simulated CCD') },
        { data: ts.map((tt) => [tt, Math.max(0.5, (colRate * tt) / st.fwc)]), color: '#6aa8ff', width: 1.5, dash: [5, 4], label: N_('column charge / full well') },
      ],
      vlines: [{ x: st.t, color: 'rgba(255,255,255,0.5)' }], legend: true,
    });
  }

  update();

  root.append(rule(String.raw`\[L_\text{bloom} \approx \frac{Q}{Q_\text{FW}},\qquad \frac{q_\text{smear}}{\bar q} = \frac{t_\text{transfer}}{t_\text{exposure}}\]
<p>A star that deposits \(Q\) electrons in a column of a CCD without anti-blooming fills about \(Q/Q_\text{FW}\) pixels: 2 million electrons with a 50 000-electron full well make a spike some 40 pixels long, growing in proportion to the exposure. Smear adds to every pixel of a column the column's light for the time the transfer spends under that pixel: relative to the signal, transfer time over exposure time, so a 5 ms transfer during a 1/100 s exposure adds half of the column's average signal to every pixel of it.</p>`,
    String.raw`Blooming is not perfectly symmetric or confined to one column in real devices: charge prefers the direction of lower barriers, and spills sideways once the channel stops are overwhelmed. Smear here assumes a frame-transfer CCD with no shutter and uniform transfer; with a mechanical shutter closed during transfer there is none.`));
  root.append(theory('Too much charge, and charge on the move', String.raw`
<div class="theory-cols"><div>
<h3>Blooming</h3>
<p>Each CCD pixel is a potential well held by gate voltages along the column and by implanted channel stops between columns. Once a well holds its full-well charge, further photo-electrons find the lowest barrier, which is the barrier to the neighbouring pixel in the same column, and spill there. The page fills the column outwards from a saturated pixel, conserving charge, so the spike's length is the excess charge divided by the full well. An anti-blooming structure, a lateral or vertical overflow drain beside each pixel, removes charge above a set level instead; it costs some full well and, for lateral drains, fill factor and quantum efficiency, which is why some scientific CCDs omit it and astronomers live with the spikes.</p>
<h3>Smear</h3>
<p>A frame-transfer CCD shifts the whole image into a shielded storage area in a few milliseconds and reads it out from there. Without a shutter, light keeps arriving during the shift, and each charge packet spends \(t_\text{tr}/N\) under each of the \(N\) rows it crosses, so it collects \(\frac{t_\text{tr}}{N}\sum \dot q\) from its whole column: a stripe as long as the image, through every bright object. An interline CCD moves each pixel's charge sideways into a shielded vertical register at once; only light that leaks into the registers (a small fraction, here \(10^{-4}\), during a 50 ms readout) smears. CMOS sensors read each pixel in place and have no column transfer at all; their saturated pixels clip, and the strongest overloads can spread a little to nearest neighbours.</p>
</div><div>
<h3>Living with it</h3>
<p>Astronomers using CCDs without anti-blooming keep bright stars out of the field or the exposures short, take many short frames and add them, and mask the bloomed columns in software. The total charge of a bloomed star is conserved as long as it does not run off the end of the column, so its brightness can still be measured by adding up the bloom. In video from CCD cameras, smear shows as vertical lines through the Sun or street lights.</p>
<h3>Approximations</h3>
<p>Charge spilling only along the column, alternately up and down; no blooming into the serial register; a frame-transfer time spread evenly over the rows; leakage smear as a fixed fraction of the light; Gaussian star images; no photon or read noise.</p>
</div></div>`));
  root.append(references([
    'J. R. Janesick, <i>Scientific Charge-Coupled Devices</i>, SPIE Press (2001).',
    'G. C. Holst &amp; T. S. Lomheim, <i>CMOS/CCD Sensors and Camera Systems</i>, 2nd ed., SPIE Press (2011).',
  ]));

  return () => [pic, prof, len].forEach((x) => x.destroy());
}
