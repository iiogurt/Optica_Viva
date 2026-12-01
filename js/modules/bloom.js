// Blooming and smear: what a CCD does with more light than a pixel can hold, and with light that
// arrives while the charge is being moved; against an anti-blooming CCD, an interline CCD and CMOS.
import { h, controls, stage, readouts, fmt, texNum } from '../lib/ui.js';
import { header, lab, idea, rule, theory, references, liveCalc } from '../lib/page.js';
import { plot } from '../lib/plot.js';
import { paint, encode, keyOf } from '../lib/pixels.js';
import { scene, frame, columnFrame } from '../lib/bloom.js';
import { t, N_, fmtInt } from '../lib/i18n.js';

const W = 200, H = 140, KINDS = [['ccd', N_('CCD, frame transfer')], ['ccdab', N_('CCD with anti-blooming')], ['il', N_('Interline CCD')], ['cmos', N_('CMOS')]];
const COLS = { ccd: '#ffb547', ccdab: '#6aa8ff', il: '#7fd68f', cmos: '#c18cff' };
const tStr = (v) => (v < 0.5 ? `1/${Math.round(1 / v)} s` : `${fmt(v, 2)} s`);

export default function mount(root, meta) {
  root.append(header({ ...meta, domains: ['photo', 'space'] }));
  root.append(idea(String.raw`<p>Each pixel of a camera sensor is a small bucket for electrons freed by light. When a bright star fills a bucket, an old-style CCD lets the extra charge spill into the next buckets up and down its column, because walls only separate the columns: a bright vertical spike called blooming. A CCD also moves its charge down the columns to read it out, and if light keeps falling during that move, every pixel of a column collects a little light from the bright star as it passes: a faint stripe through the whole picture, called smear. Drains for the extra charge stop blooming; a shutter or a faster transfer reduces smear; CMOS sensors have neither problem.</p>`, [
    'Lengthen the exposure: does the blooming spike grow in proportion to the exposure?',
    'Switch on <strong>anti-blooming</strong>: what is left of the bright star\'s marks?',
    'With a short exposure, make the transfer slower: when does the smear stripe show?',
  ]));

  const ctl = controls({
    kind: { type: 'seg', label: 'Sensor', options: KINDS, value: 'ccd' },
    t: { type: 'range', label: 'Exposure', min: 0.01, max: 30, log: true, value: 4, fmt: (v) => tStr(v) },
    fwc: { type: 'range', label: 'Full well (electrons per pixel)', min: 10000, max: 200000, log: true, value: 50000, fmt: (v) => fmtInt(Math.round(v / 1000) * 1000) },
    tr: { type: 'range', label: 'Frame transfer time', min: 0.1, max: 50, log: true, value: 5, fmt: (v) => `${fmt(v, 2)} ms`, when: (st) => st.kind === 'ccd' || st.kind === 'ccdab' },
    leak: { type: 'range', label: 'Light leaking into the shielded registers', min: 0.0001, max: 0.1, log: true, value: 0.001, fmt: (v) => `${fmt(100 * v, 2)} %`, when: (st) => st.kind === 'il' },
  }, () => update());
  const ro = h('div'), calc = liveCalc();
  const pic = stage({ aspect: W / H, label: 'A star field with one very bright star, as the sensor records it (square-root stretch)', draw: drawPic, minH: 230 });
  const prof = stage({ aspect: 1.45, label: '', name: N_('Down the bright star\'s column'), draw: drawProf, cls: 'plain', minH: 200 });
  const len = stage({ aspect: 1.45, label: '', name: N_('Length of the bloom against exposure'), draw: drawLen, cls: 'plain', minH: 200 });
  const card = (s) => h('div.card', { style: { padding: '6px' } }, s.el);
  root.append(lab([pic.el, h('div.grid-2', {}, card(prof), card(len))], [h('div.card', {}, ctl.el), h('div.card', {}, ro), calc.el]));

  const rate = scene(W, H), CX = Math.round(0.5 * W), CY = Math.round(0.45 * H);
  let F = null, all = null;
  const opts = (st, kind, tt = st.t) => ({ t: tt, fwc: st.fwc, kind, tr: st.tr / 1000, leak: st.leak, tro: 0.05 });
  const colRate = Float64Array.from({ length: H }, (_, y) => rate[y * W + CX]);
  const lenCache = new Map();
  const bloomLen = (img, fwc, col = true) => { let n = 0; for (let y = 0; y < H; y++) if (img[col ? y : y * W + CX] >= fwc * 0.999) n++; return n; };
  function update() {
    const st = ctl.state;
    F = frame(rate, W, H, opts(st, st.kind));
    all = Object.fromEntries(KINDS.map(([k]) => [k, columnFrame(colRate, H, opts(st, k))]));
    let starQ = 0; for (let y = 0; y < H; y++) starQ += colRate[y] * st.t; // the star's column, in electrons
    const ccdCol = all.ccd, L = bloomLen(ccdCol.img, st.fwc), sky = rate[5 * W + 5] * st.t;
    const eff = st.kind === 'ccd' || st.kind === 'ccdab' ? st.tr / 1000 : st.kind === 'il' ? 0.05 * st.leak : 0, smear = (eff / H) * (starQ / st.t);
    ro.replaceChildren(readouts([
      ['Brightest pixel without a limit', `${fmtInt(rate[CY * W + CX] * st.t)} e⁻`],
      ['Charge in the star\'s column / full well', fmt(starQ / st.fwc, 3)],
      ['Full pixels in that column (CCD without drain)', `${L}${ccdCol.lost > 0 ? ` (${t('{e} e⁻ ran off the ends', { e: fmtInt(ccdCol.lost) })})` : ''}`],
      ['Smear per pixel in that column (this sensor)', `${fmt(smear, 3)} e⁻ (${t('sky')}: ${fmt(sky, 3)} e⁻)`],
    ]));
    const head = t('In {t} the bright star puts {Q} electrons into its column, {n} full wells\' worth.', { t: tStr(st.t), Q: fmtInt(starQ), n: fmt(starQ / st.fwc, 3) });
    const tail = st.kind === 'ccd' ? t('This CCD has no drain, so the charge spills along the column: {L} pixels are full{lost}. During the {tr} ms transfer each pixel of the column also collects <strong>{s} electrons</strong> of smear, against {sky} from the sky.', { L, lost: ccdCol.lost > 0 ? t(', and {e} electrons ran off the ends of the column', { e: fmtInt(ccdCol.lost) }) : '', tr: fmt(st.tr, 2), s: fmt(smear, 3), sky: fmt(sky, 3) })
      : st.kind === 'ccdab' ? t('An anti-blooming drain removes the charge above the full well, so there is no spike; the transfer still adds <strong>{s} electrons</strong> of smear to each pixel of the column, against {sky} from the sky.', { s: fmt(smear, 3), sky: fmt(sky, 3) })
      : st.kind === 'il' ? t('The interline CCD drains the excess and moves the charge under shields at once; only the light leaking into the shielded registers during the readout smears: <strong>{s} electrons</strong> per pixel, against {sky} from the sky.', { s: fmt(smear, 3), sky: fmt(sky, 3) })
      : t('A CMOS sensor reads every pixel in place: the star\'s pixels simply clip at the full well, with <strong>no blooming and no smear</strong>.');
    calc.say(`${head} ${tail}`);
    calc.set(String.raw`\begin{aligned}
    L_\text{bloom} &\approx \frac{Q_\text{column}}{Q_\text{FW}}\\
      &= \frac{${texNum(starQ, 3)}}{${texNum(st.fwc, 3)}} = ${texNum(starQ / st.fwc, 3)}\ \text{rows}\\
    q_\text{smear} &= \frac{t_\text{tr}}{N_\text{rows}}\sum_\text{column} \dot q\\
      &= ${texNum(smear, 3)}\ e^-\\
    \frac{q_\text{smear}}{\bar q} &= \frac{t_\text{tr}}{t_\text{exp}} = ${texNum(eff / st.t, 3)}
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
      title: N_('Down the bright star\'s column'), x: { min: 0, max: H - 1, label: N_('row') }, y: { min: 0.5, max: Math.max(st.fwc * 3, rate[CY * W + CX] * st.t * 2), log: true, label: N_('electrons') },
      series: [
        { data: ys.map((y) => [y, Math.max(0.5, rate[y * W + CX] * st.t)]), color: 'rgba(255,255,255,0.5)', width: 1, dash: [4, 3], label: N_('light received') },
        ...KINDS.map(([k, lab]) => ({ data: ys.map((y) => [y, Math.max(0.5, all[k].img[y])]), color: COLS[k], width: k === st.kind ? 2.5 : 1.2, label: lab })),
      ],
      hlines: [{ y: st.fwc, color: 'rgba(255,90,80,0.6)', label: N_('full well') }], legend: true,
    });
  }

  function drawLen(ctx, w, hh) {
    const st = ctl.state, ts = Array.from({ length: 25 }, (_, i) => 0.01 * 3000 ** (i / 24));
    let colSum = 0; for (let y = 0; y < H; y++) colSum += colRate[y];
    const ck = `${st.fwc}|${st.tr}`;
    if (!lenCache.has(ck)) lenCache.set(ck, ts.map((tt) => [tt, Math.max(0.5, bloomLen(columnFrame(colRate, H, opts(st, 'ccd', tt)).img, st.fwc, true))]));
    const sim = lenCache.get(ck);
    plot(ctx, w, hh, {
      title: N_('Length of the bloom against exposure'), x: { min: 0.01, max: 30, log: true, label: N_('exposure (s)') }, y: { min: 0.5, max: H, log: true, label: N_('full pixels in the column') },
      series: [
        { data: sim, color: '#ffb547', width: 2, points: true, label: N_('simulated CCD') },
        { data: ts.map((tt) => [tt, Math.max(0.5, (colSum * tt) / st.fwc)]), color: '#6aa8ff', width: 1.5, dash: [5, 4], label: N_('column charge / full well') },
      ],
      vlines: [{ x: st.t, color: 'rgba(255,255,255,0.5)' }], legend: true,
    });
  }

  update();

  root.append(rule(String.raw`\[L_\text{bloom} \approx \frac{Q}{Q_\text{FW}},\qquad \frac{q_\text{smear}}{\bar q} = \frac{t_\text{transfer}}{t_\text{exposure}}\]
<p>A star that deposits \(Q\) electrons in a column of a CCD without anti-blooming fills about \(Q/Q_\text{FW}\) pixels: on this page 2.9 million electrons in 4 s with a 50 000-electron full well make a spike 58 pixels long, growing in proportion to the exposure. Smear adds to every pixel of a column the column's light for the time the transfer spends under that pixel: relative to the signal, transfer time over exposure time, so a 5 ms transfer during a 1/100 s exposure adds half of the column's average signal to every pixel of it.</p>`,
    String.raw`Only well past saturation: while just a few pixels are full, the star's image itself holds part of the charge below the full well and the spike is shorter than \(Q/Q_\text{FW}\). Blooming is not perfectly symmetric or confined to one column in real devices: charge prefers the direction of lower barriers, and spills sideways once the channel stops are overwhelmed. Smear here assumes a frame-transfer CCD with no shutter and uniform transfer; with a mechanical shutter closed during transfer there is none.`));
  root.append(theory('Too much charge, and charge on the move', String.raw`
<div class="theory-cols"><div>
<h3>Blooming</h3>
<p>Each CCD pixel is a potential well held by gate voltages along the column and by implanted channel stops between columns. Once a well holds its full-well charge, further photo-electrons find the lowest barrier, which is the barrier to the neighbouring pixel in the same column, and spill there. The page fills the column outwards from a saturated pixel, conserving charge, so the spike's length is the excess charge divided by the full well. An anti-blooming structure, a lateral or vertical overflow drain beside each pixel, removes charge above a set level instead, at the price of extra structure in every pixel.</p>
<h3>Smear</h3>
<p>A frame-transfer CCD shifts the whole image into a shielded storage area in a few milliseconds and reads it out from there. Without a shutter, light keeps arriving during the shift, and each charge packet spends \(t_\text{tr}/N\) under each of the \(N\) rows it crosses, so it collects \(\frac{t_\text{tr}}{N}\sum \dot q\) from its whole column: a stripe as long as the image, through every bright object. An interline CCD moves each pixel's charge sideways into a shielded vertical register at once; only light that leaks into the registers (a small adjustable fraction, during a 50 ms readout) smears. CMOS sensors read each pixel in place and have no column transfer at all; their saturated pixels clip, and the strongest overloads can spread a little to nearest neighbours.</p>
</div><div>
<h3>Living with it</h3>
<p>With a CCD without anti-blooming, the spike grows with the exposure, so bright stars call for short exposures (several short frames can be added). Because the charge of a bloomed star is conserved as long as none runs off the end of the column, its brightness can in principle still be measured by adding up the bloom. In video from CCD cameras, smear shows as vertical lines through the Sun or street lights.</p>
<h3>Approximations</h3>
<p>Charge spilling only along the column, alternately up and down; no blooming into the serial register; a frame-transfer time spread evenly over the rows; leakage smear as a fixed fraction of the light; Gaussian star images; no photon or read noise.</p>
</div></div>`));
  root.append(references([
    'J. R. Janesick, <i>Scientific Charge-Coupled Devices</i>, SPIE Press (2001).',
    'G. C. Holst &amp; T. S. Lomheim, <i>CMOS/CCD Sensors and Camera Systems</i>, 2nd ed., SPIE Press (2011).',
  ]));

  return () => [pic, prof, len].forEach((x) => x.destroy());
}
