// Exposure metering and the sunny-16 rule: reflected-light meters (average, centre-weighted, spot)
// against an incident-light meter on illustrative scenes, and the photograph each exposure gives.
import { h, controls, stage, readouts, fmt, texNum } from '../lib/ui.js';
import { header, lab, idea, rule, theory, references, liveCalc } from '../lib/page.js';
import { plot } from '../lib/plot.js';
import { paint, encode } from '../lib/pixels.js';
import { K_REF, C_INC, scene, readings, display, timeFor, meterGrey, sunny16Lux } from '../lib/metering.js';
import { t, N_, fmtInt } from '../lib/i18n.js';

const MODES = [['average', N_('Average')], ['centre', N_('Centre-weighted')], ['spot', N_('Spot')], ['incident', N_('Incident')]];
const TIMES = [30, 15, 8, 4, 2, 1, 1 / 2, 1 / 4, 1 / 8, 1 / 15, 1 / 30, 1 / 60, 1 / 125, 1 / 250, 1 / 500, 1 / 1000, 1 / 2000, 1 / 4000, 1 / 8000];
const tStr = (s) => (s >= 1 ? `${fmt(s, 2)} s` : `1/${Math.round(1 / s)} s`);
const nearestT = (s) => TIMES.reduce((a, b) => (Math.abs(Math.log2(b / s)) < Math.abs(Math.log2(a / s)) ? b : a));

export default function mount(root, meta) {
  root.append(header({ ...meta, domains: ['photo', 'video'] }));
  root.append(idea(String.raw`<p>A camera's light meter cannot know what it is looking at. It measures how much light comes back from the scene and picks the exposure that would make that amount look medium grey. For an ordinary scene that works. Point it at snow and it makes the snow grey (too dark); point it at a black cat and the cat comes out grey (too light). A meter that instead measures the light falling on the subject, held where the subject is, does not care what colour the subject is. Photographers also use a shortcut for bright sun: f/16 with a shutter time of one over the ISO, the "sunny 16" rule.</p>`, [
    'Choose the <strong>snow</strong> scene with the <strong>average</strong> meter: how much compensation makes the snow white without striping it as clipped?',
    'Switch to the <strong>incident</strong> meter: does the snow need compensation now?',
    'With the <strong>backlit</strong> scene, compare the average and spot meters: which one exposes the face?',
  ]));

  const ctl = controls({
    sc: { type: 'seg', label: 'Scene', options: [['street', 'Street'], ['snow', 'Snow'], ['cat', 'Black cat'], ['backlit', 'Backlit']], value: 'snow' },
    mode: { type: 'seg', label: 'Meter', options: MODES, value: 'average' },
    comp: { type: 'range', label: 'Exposure compensation', min: -3, max: 3, step: 1 / 3, value: 0, fmt: (v) => `${v > 0 ? '+' : ''}${fmt(v, 2)} EV` },
    E: { type: 'range', label: 'Sunlight on the subject (illuminance)', min: 1000, max: 100000, log: true, value: sunny16Lux(), fmt: (v) => `${fmtInt(Math.round(v))} lx` },
    S: { type: 'range', label: 'ISO', min: 50, max: 6400, log: true, value: 100, fmt: (v) => String(Math.round(v)) },
    N: { type: 'range', label: 'Aperture (aperture priority)', min: 1.4, max: 22, log: true, value: 16, fmt: (v) => `f/${fmt(v, 2)}` },
  }, () => update());
  const ro = h('div'), calc = liveCalc();
  const pic = stage({ aspect: 1.6, label: 'The photograph at the metered exposure (sRGB, highlights that clip striped)', draw: drawPic, minH: 220 });
  const hist = stage({ aspect: 1.5, label: '', name: N_('Scene brightness against the exposure'), draw: drawHist, cls: 'plain', minH: 200 });
  const bars = stage({ aspect: 1.5, label: '', name: N_('What each meter asks for'), draw: drawBars, cls: 'plain', minH: 200 });
  const card = (s) => h('div.card', { style: { padding: '6px' } }, s.el);
  root.append(lab([pic.el, h('div.grid-2', {}, card(hist), card(bars))], [h('div.card', {}, ctl.el), h('div.card', {}, ro), calc.el]));

  let SC = null, scName = '', R = null;
  function update() {
    const st = ctl.state;
    if (st.sc !== scName) { scName = st.sc; SC = scene(st.sc); }
    R = readings(SC, st.E, st.S);
    const ev = R[st.mode] + 0 - st.comp, tt = timeFor(ev, st.N), off = R.incident - ev;
    R.ev = ev; R.t = tt;
    ro.replaceChildren(readouts([
      [t('{m} meter reads', { m: t(MODES.find((m) => m[0] === st.mode)[1]) }), `EV ${fmt(R[st.mode], 3)}`],
      ['Exposure set', `f/${fmt(st.N, 2)}, ${tStr(tt)} (${t('nearest')} ${tStr(nearestT(tt))})`],
      ['Against the incident reading', `${off > 0 ? '+' : ''}${fmt(off, 2)} EV`],
      ['Sunny 16 at this ISO', `f/16, ${tStr(1 / st.S)}`],
      ['Kodak\'s table, bright sun (ISO 100)', 'f/11, 1/125 s'],
      ['Grey card the meters agree on', `${fmt(100 * meterGrey(), 3)} %`],
    ]));
    calc.say(t('Metering mode “{m}”: the meter reads EV {r} at ISO {S}; with {c} EV of compensation the camera sets f/{N} at {t}. That is <strong>{o} EV</strong> from what an incident meter at the subject asks for, so the scene comes out {how}.', { m: t(MODES.find((m) => m[0] === st.mode)[1]), r: fmt(R[st.mode], 3), S: Math.round(st.S), c: fmt(st.comp, 2), N: fmt(st.N, 2), t: tStr(tt), o: `${off > 0 ? '+' : ''}${fmt(off, 2)}`, how: Math.abs(off) < 0.34 ? t('as it looks') : off > 0 ? t('brighter than it looks') : t('darker than it looks') }));
    calc.set(String.raw`\begin{aligned}
    \frac{N^2}{t} &= \frac{\bar L\,S}{K}\quad(K = ${K_REF}\ \text{cd s m}^{-2})\\
    \frac{N^2}{t} &= \frac{E\,S}{C}\quad(C = ${C_INC}\ \text{lx s})\\
    \mathrm{EV} &= \log_2\frac{N^2}{t} = ${texNum(R[st.mode], 3)}\\
    t &= \frac{N^2}{2^{\mathrm{EV} - \Delta}} = ${texNum(tt, 3)}\ \text{s}\quad(\Delta = ${texNum(st.comp, 2)})
    \end{aligned}`);
    [pic, hist, bars].forEach((x) => x.redraw());
  }

  function drawPic(ctx, w, hh) {
    ctx.fillStyle = '#05070c'; ctx.fillRect(0, 0, w, hh);
    if (!R) return;
    const st = ctl.state, { w: W, h: H } = SC, L = R.L, top = 24, ph = hh - top - 6, pw = Math.min(w, (ph * W) / H), x0 = (w - pw) / 2;
    paint(pic, { x: x0, y: top, w: pw, h: ph }, (u, v, o) => {
      const i = Math.min(H - 1, (v * H) | 0) * W + Math.min(W - 1, (u * W) | 0), d = display(L[i], st.N, R.t, st.S), C = SC.col, j = 3 * i;
      const lum = 0.2126 * C[j] + 0.7152 * C[j + 1] + 0.0722 * C[j + 2], clip = d >= 1, stripe = clip && ((((u * pw + v * ph) / 6) | 0) % 2 === 0);
      for (let k = 0; k < 3; k++) o[k] = stripe ? 0.55 : encode(Math.min(1, (d * C[j + k]) / lum));
    }, `${scName}|${st.mode}|${st.comp}|${st.E}|${st.S}|${st.N}`);
    if (st.mode === 'spot') { ctx.strokeStyle = 'rgba(255,220,120,0.8)'; ctx.beginPath(); ctx.arc(x0 + pw / 2, top + ph / 2, Math.sqrt((0.03 * pw * ph) / Math.PI), 0, 7); ctx.stroke(); }
  }

  function drawHist(ctx, w, hh) {
    if (!R) return;
    const st = ctl.state, bins = new Float64Array(64), lo = -8, hi = 5, L = R.L;
    for (let i = 0; i < L.length; i++) { const s = Math.log2(Math.max(1e-6, display(L[i], st.N, R.t, st.S)) / 0.18), b = Math.floor(((s - lo) / (hi - lo)) * 64); if (b >= 0 && b < 64) bins[b] += 1 / L.length; }
    const data = []; bins.forEach((v, b) => { const x0 = lo + ((hi - lo) * b) / 64, x1 = x0 + (hi - lo) / 64; data.push([x0, 0], [x0, v], [x1, v], [x1, 0]); });
    plot(ctx, w, hh, {
      title: N_('Scene brightness against the exposure'), x: { min: lo, max: hi, label: N_('stops above the metered grey') }, y: { min: 0, max: Math.max(...bins) * 1.15 || 1, label: N_('share of the picture') },
      series: [{ data, color: '#ffb547', width: 1.5, label: N_('pixels') }],
      vlines: [{ x: 0, color: 'rgba(255,255,255,0.6)', label: N_('grey') }, { x: Math.log2(1 / 0.18), color: '#ff6a5a', label: N_('white clips') }], legend: true,
    });
  }

  function drawBars(ctx, w, hh) {
    if (!R) return;
    const st = ctl.state;
    ctx.fillStyle = 'rgba(255,255,255,0.9)'; ctx.font = '600 12.5px Inter, system-ui, sans-serif'; ctx.fillText(t('What each meter asks for'), 12, 18);
    ctx.font = '11px "JetBrains Mono", monospace';
    const left = 128, right = w - 16, X = (e) => left + ((e + 5) / 10) * (right - left), y0 = 44, rh = Math.min(30, (hh - y0 - 30) / 4);
    ctx.strokeStyle = 'rgba(255,255,255,0.25)';
    for (let e = -5; e <= 5; e++) { ctx.beginPath(); ctx.moveTo(X(e), y0 - 8); ctx.lineTo(X(e), y0 + 4 * rh); ctx.stroke(); ctx.fillStyle = 'rgba(255,255,255,0.6)'; ctx.fillText(`${e > 0 ? '+' : ''}${e}`, X(e) - 6, y0 + 4 * rh + 14); }
    MODES.forEach(([k, lab], i) => {
      const d = Math.max(-5, Math.min(5, R.incident - R[k])), y = y0 + i * rh;
      ctx.fillStyle = k === st.mode ? '#ffb547' : 'rgba(170,180,200,0.6)';
      ctx.fillRect(Math.min(X(0), X(d)), y + 4, Math.abs(X(d) - X(0)) || 2, rh - 10);
      ctx.fillStyle = 'rgba(255,255,255,0.85)'; ctx.fillText(t(lab), 10, y + rh / 2 + 3);
    });
    ctx.fillStyle = 'rgba(255,255,255,0.6)'; ctx.fillText(t('+ brighter, − darker than incident (EV)'), 10, hh - 4);
  }

  update();

  root.append(rule(String.raw`\[\frac{N^2}{t} = \frac{L\,S}{K},\qquad K \approx 12.5\ \text{cd s m}^{-2}\]
<p>A reflected-light meter sets the f-number \(N\) and time \(t\) from the scene's average luminance \(L\) and the ISO speed \(S\). An incident meter uses the illuminance instead, \(N^2/t = E\,S/C\). The two agree for a matte surface of reflectance \(\pi K/C\): {grey} % for \(C = 250\). Sunny 16 (f/16 at \(1/S\)) is what an incident meter asks for under \(E = 256\,C\) = {lux} lx.</p>`,
    String.raw`A reflected meter is right only when the scene averages to about that grey; snow (reflectance near 0.85) is about 2.4 stops brighter; on the snow scene here +1⅔ EV of compensation makes it white just below clipping, and +2 EV clips it. A black subject needs the opposite. Sunny 16 is a rule of thumb: Kodak's data sheet for Ektar 100 gives f/11 at 1/125 s for front-lit subjects in bright sun (EV 14.0) and f/16 only on light sand or snow, so the rule asks for about two thirds of a stop less exposure than Kodak's table.`, { grey: fmt(100 * meterGrey(), 3), lux: fmtInt(sunny16Lux()) }));
  root.append(theory('What a light meter knows', String.raw`
<div class="theory-cols"><div>
<h3>Reflected and incident meters</h3>
<p>ISO 2720 calibrates a reflected-light meter by \(N^2/t = L S/K\), with \(L\) the luminance it averages over its field, and an incident-light meter by \(N^2/t = E S/C\), with \(E\) the illuminance on its receptor. The standard allows a range for each constant, and manufacturers differ: Sekonic uses \(K = 12.5\) with \(C = 250\) for a flat diffuser and 340 for a dome, Minolta's Auto Meter VF \(K = 14\) with 250 and 330. For a matte (Lambertian) surface \(L = \rho E/\pi\), so the two meters agree only for \(\rho = \pi K/C\): 15.7 % for \(K = 12.5\) and \(C = 250\), 11.5 % with Sekonic's dome (\(C = 340\)), 13.3 % for Minolta's \(K = 14\), \(C = 330\). The familiar "18 % grey" card is close to these, not exactly what any meter assumes. ISO 12232 likewise defines a camera's exposure index from the exposure of an average scene, which it notes is close to that of an 18 % card.</p>
<h3>Why the reflected meter is fooled</h3>
<p>The reflected meter sees only \(\bar L = \bar\rho E/\pi\) and cannot separate the reflectance of the scene from the light on it. A scene of snow, with \(\bar\rho\) several times the meter's grey, is exposed as if it were grey: about two stops too dark. A black cat on dark slate comes out about two thirds of a stop too bright with the averaging meter, and more than a stop with centre-weighted or spot metering, which see more of the cat. Centre-weighted and spot metering change which part of the frame counts: a spot reading on a mid-toned subject gives the right exposure for it whatever the background. The incident meter, held in the light that falls on the subject, measures \(E\) directly and is independent of the reflectance; its limitation is that it must be in the same light as the subject.</p>
</div><div>
<h3>Sunny 16</h3>
<p>In sunshine the illuminance is fairly predictable, so the exposure is too: the sunny-16 rule says f/16 at \(1/S\) seconds, an exposure value of \(\log_2(256 S)\), 14.6 at ISO 100. By the incident-meter equation this corresponds to \(E = 256\,C\), {lux} lx for \(C = 250\). Kodak's exposure table for Ektar 100 is a little more generous: f/11 at 1/125 s (EV 14.0) for front-lit subjects in bright or hazy sun between two hours after sunrise and two hours before sunset, f/16 (EV 15.0) for subjects on light sand or snow, f/8, f/5.6 and f/4 as the sun weakens and for overcast and open shade.</p>
<h3>The rendering</h3>
<p>The page shows each pixel at \(0.18\,L S t/(K N^2)\) in linear light, so a surface that reads exactly as the meter's grey lands at sRGB 118 of 255 and whites clip 2.47 stops above it, roughly how a camera's JPEG is set up (the standard output sensitivity of digital cameras is defined so that the metered mid-tone comes out near 118). The scenes are illustrative: reflectances and lighting chosen for this page (snow 0.85, a black coat 0.04–0.08, open shade 12–15 % of the sunlight, sky luminance 0.35 to 0.6 of a white card's in the sun), not measurements.</p>
<h3>Approximations</h3>
<p>Matte surfaces; meters averaging luminance linearly with a fixed weighting (centre-weighted: a Gaussian of 18 % of the frame; spot: the central 3 %); no multi-zone (evaluative) metering, flare or vignetting; the incident meter held in the light at the centre of the frame.</p>
</div></div>`, { lux: fmtInt(sunny16Lux()) }));
  root.append(references([
    'ISO 2720:1974, General purpose photographic exposure meters (photoelectric type) — Guide to product specification.',
    'ISO 12232:2019, Photography — Digital still cameras — Determination of exposure index, ISO speed ratings, standard output sensitivity, and recommended exposure index.',
    'Kodak, <i>KODAK PROFESSIONAL EKTAR 100 Film</i>, Technical Data E-4046 (2025): daylight exposure table.',
    'Sekonic, L-398A operating instructions (calibration constants K = 12.5, C = 250 and 340); Minolta, Auto Meter VF specifications (K = 14, C = 250 and 330).',
    'S. F. Ray, <i>Applied Photographic Optics</i>, 3rd ed., Focal Press (2002): exposure and metering.',
  ]));

  return () => [pic, hist, bars].forEach((x) => x.destroy());
}
