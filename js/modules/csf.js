// Contrast sensitivity and Mach bands: Barten's model of the eye's contrast sensitivity, a
// Campbell–Robson chart scaled to the reader's viewing distance, and edges seen through lateral
// inhibition.
import { h, controls, stage, readouts, fmt, texNum } from '../lib/ui.js';
import { header, lab, idea, rule, theory, references, liveCalc } from '../lib/page.js';
import { plot } from '../lib/plot.js';
import { paint, encode } from '../lib/pixels.js';
import { csf, pupil, sigmaEye, retinal, peakOf, cutoff, mannosSakrison, campbellRobson, chartFreq, machProfile } from '../lib/csf.js';
import { t } from '../lib/i18n.js';

const C0 = 1, C1 = 0.001;
// a label on a dark backing, readable over the grey chart
function tag(ctx, text, x, y, color, align = 'left') {
  ctx.font = '10.5px "JetBrains Mono", monospace';
  const m = ctx.measureText(text).width, x0 = align === 'right' ? x - m : x;
  ctx.fillStyle = 'rgba(5,7,12,0.75)'; ctx.fillRect(x0 - 4, y - 11, m + 8, 15);
  ctx.fillStyle = color; ctx.textAlign = 'left'; ctx.fillText(text, x0, y);
}

export default function mount(root, meta) {
  root.append(header({ ...meta, domains: ['photo', 'cinema'] }));
  root.append(idea(String.raw`<p>How faint a pattern of stripes can you still see? It depends on how fine the stripes are. Very fine stripes blur in the eye's optics, and very wide ones are hard to see too, because the eye compares each spot with its surroundings and ignores slow changes. In between, at a few stripes per degree of view (a finger's width at arm's length is about a degree), the eye sees differences of well under 1 %. The chart below shows it: where the stripes fade into grey traces your own sensitivity. The same comparison with the surroundings draws light and dark bands beside a soft edge that are not really there: Mach bands.</p>`, [
    'Find where the stripes vanish on the chart, then step back from the screen: does that point move to the left or to the right?',
    'Make the <strong>surround</strong> weaker in the Mach-band model: do the bands fade?',
  ]));

  const ctl = controls({
    he: { type: 'heading', label: 'Eye and screen' },
    L: { type: 'range', label: 'Mean luminance', min: 0.01, max: 1000, log: true, value: 100, fmt: (v) => `${fmt(v, 2)} cd/m²` },
    X0: { type: 'range', label: 'Field size', min: 2, max: 60, log: true, value: 10, fmt: (v) => `${fmt(v, 2)}°` },
    D: { type: 'range', label: 'Viewing distance', min: 30, max: 300, log: true, value: 60, fmt: (v) => `${Math.round(v)} cm` },
    Wcm: { type: 'range', label: 'Width of the chart on your screen (measure it)', min: 5, max: 60, step: 0.5, value: 20, unit: 'cm' },
    model: { type: 'toggle', label: 'Draw the model\'s threshold on the chart', value: true },
    hm: { type: 'heading', label: 'Mach bands' },
    ramp: { type: 'range', label: 'Width of the soft edge', min: 0.02, max: 3, log: true, value: 1.2, fmt: (v) => `${fmt(v, 2)}°` },
    w: { type: 'range', label: 'Strength of the surround (lateral inhibition)', min: 0, max: 0.95, step: 0.05, value: 0.8 },
  }, () => update());
  const ro = h('div'), calc = liveCalc();
  const chart = stage({ aspect: 16 / 9, label: 'Campbell–Robson chart: stripes finer to the right, fainter upwards (scaled to your viewing distance)', draw: drawChart, minH: 260 });
  const curves = stage({ aspect: 1.5, label: '', draw: drawCurves, cls: 'plain', minH: 220 });
  const machPic = stage({ aspect: 5, label: 'A soft edge between two greys: look for a bright band at the top of the ramp and a dark one at its foot', draw: drawMachPic, minH: 90 });
  const mach = stage({ aspect: 1.5, label: '', draw: drawMach, cls: 'plain', minH: 220 });
  const card = (s) => h('div.card', { style: { padding: '6px' } }, s.el);
  root.append(lab([chart.el, card(curves), machPic.el, card(mach)], [h('div.card', {}, ctl.el), h('div.card', {}, ro), calc.el]));

  let span = null, machKey = '', MP = null;
  const XS = Array.from({ length: 401 }, (_, i) => -2 + (4 * i) / 400);
  const machOf = (st) => { const k = `${st.ramp}|${st.w}`; if (k !== machKey) { MP = machProfile({ ramp: st.ramp, w: st.w, xs: XS }); machKey = k; } return MP; };
  function chartSpan(st, w) {
    // the chart's width in degrees from its measured width and the viewing distance; frequencies stay
    // below 0.35 cycles per device pixel so the screen does not alias them
    const widthDeg = (2 * Math.atan(st.Wcm / 2 / st.D) * 180) / Math.PI, dev = w * (window.devicePixelRatio || 1), pd = widthDeg / dev, f1 = Math.min(64, 0.35 / pd), f0 = Math.max(0.1, f1 / 160);
    return { pd, widthDeg, f0, f1 };
  }

  function update() {
    const st = ctl.state, f = (u) => csf(u, st.L, st.X0), pk = peakOf(f), cut = cutoff(f, pk.u), d = pupil(st.L, st.X0), sg = sigmaEye(0.5 / 60, 0.08 / 60, d), E = retinal(st.L, d);
    const A = 0.6 / st.ramp ** 2; // acutance of the linear ramp (ΔL = 0.6): ΔL/a²
    span = chartSpan(st, chart.w || chart.canvas.clientWidth || 800);
    ro.replaceChildren(readouts([
      ['Pupil diameter', `${fmt(d, 3)} mm`],
      ['Retinal illuminance', `${fmt(E, 3)} td`],
      ['Blur of the eye σ', `${fmt(sg * 60, 3)}′`],
      ['Peak sensitivity', t('{s} at {u} c/deg', { s: fmt(pk.S, 3), u: fmt(pk.u, 3) })],
      ['Smallest visible contrast', `${fmt(100 / pk.S, 3)} %`],
      ['Finest grating seen (full contrast)', `${fmt(cut, 3)} c/deg`],
      ['The chart spans', t('{a}–{b} c/deg over {w}°', { a: fmt(span.f0, 2), b: fmt(span.f1, 3), w: fmt(span.widthDeg, 3) })],
      ['Acutance of the soft edge', `${fmt(A, 3)} /°²`],
    ]));
    calc.say(t('At <strong>{L} cd/m²</strong> the eye is most sensitive at <strong>{u} cycles per degree</strong>, where it sees a contrast of <strong>{c} %</strong>; it resolves a full-contrast grating up to <strong>{f} cycles per degree</strong>.', { L: fmt(st.L, 2), u: fmt(pk.u, 3), c: fmt(100 / pk.S, 3), f: fmt(cut, 3) }));
    calc.set(String.raw`\begin{aligned}
    d &= 5 - 3\tanh\!\big(0.4\log_{10}(L X_0^2/40^2)\big) = ${texNum(d, 3)}\ \text{mm}\\
    E &= \tfrac{\pi d^2}{4}L\cdot\text{SCE}(d) = ${texNum(E, 3)}\ \text{td}\\
    \sigma &= \sqrt{\sigma_0^2 + (C_{ab} d)^2} = ${texNum(sg * 60, 3)}'\\
    S_\text{max} &= ${texNum(pk.S, 3)}\ \text{at}\ ${texNum(pk.u, 3)}\ \text{c/deg}
    \end{aligned}`);
    [chart, curves, machPic, mach].forEach((x) => x.redraw());
  }

  function drawChart(ctx, w, hh) {
    const st = ctl.state, sp = chartSpan(st, w), opt = { f0: sp.f0, f1: sp.f1, c0: C0, c1: C1, widthDeg: sp.widthDeg }, top = 46, H = hh - top;
    span = sp;
    // linear luminance around a mean of 0.5, encoded to sRGB, so the contrast on a calibrated screen is right
    paint(chart, { x: 0, y: top, w, h: H }, (u, v, o) => { const g = encode(0.5 * campbellRobson(u, 1 - v, opt)); o[0] = g; o[1] = g; o[2] = g; }, JSON.stringify([sp, w, H]));
    ctx.fillStyle = '#05070c'; ctx.fillRect(0, 0, w, top);
    ctx.fillStyle = 'rgba(255,255,255,0.8)'; ctx.font = '10.5px "JetBrains Mono", monospace';
    for (const f of [0.5, 1, 2, 5, 10, 20, 50]) { if (f < sp.f0 || f > sp.f1) continue; const x = (Math.log(f / sp.f0) / Math.log(sp.f1 / sp.f0)) * w; ctx.fillRect(x, top - 6, 1, 6); ctx.fillText(`${f}`, x + 2, top - 4); }
    tag(ctx, `${t('cycles/degree')} →`, w - 8, hh - 8, '#ffffff', 'right');
    // the contrast an 8-bit sRGB screen can draw at mid-grey without dithering: half a code step, ≈ 0.6 %
    { const y8 = Math.log(0.006 / C0) / Math.log(C1 / C0), py = top + (1 - y8) * H; ctx.strokeStyle = 'rgba(120,200,255,0.7)'; ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.moveTo(0, py); ctx.lineTo(w, py); ctx.stroke(); ctx.setLineDash([]); tag(ctx, t('8-bit screen limit (above: dithered)'), 8, py - 4, '#8fd0ff'); }
    if (st.model) {
      ctx.strokeStyle = 'rgba(255,90,70,0.95)'; ctx.lineWidth = 2; ctx.beginPath();
      for (let i = 0; i <= 200; i++) {
        const x = i / 200, c = 1 / csf(chartFreq(x, sp.f0, sp.f1), st.L, st.X0), y = Math.log(c / C0) / Math.log(C1 / C0);
        const py = top + (1 - Math.min(1, Math.max(0, y))) * H;
        if (i) ctx.lineTo(x * w, py); else ctx.moveTo(x * w, py);
      }
      ctx.stroke(); ctx.lineWidth = 1;
    }
  }

  function drawCurves(ctx, w, hh) {
    const st = ctl.state, us = Array.from({ length: 120 }, (_, i) => 0.1 * 10 ** ((i / 119) * 2.85)), cols = ['#6aa8ff', '#7fd68f', '#ffd27a', '#ffb547', '#ff6a5a'];
    const pkNow = peakOf((u) => csf(u, st.L, st.X0)).S;
    plot(ctx, w, hh, {
      title: 'Contrast sensitivity (Barten) at five luminances', x: { min: 0.1, max: 70, log: true, label: 'spatial frequency (cycles/degree)' }, y: { min: 1, max: 1000, log: true, label: 'sensitivity 1/contrast' },
      series: [
        ...[0.1, 1, 10, 100, 1000].map((L, k) => ({ data: us.map((u) => [u, Math.max(0.5, csf(u, L, st.X0))]), color: cols[k], width: 1.3, label: `${L} cd/m²` })),
        { data: us.map((u) => [u, Math.max(0.5, csf(u, st.L, st.X0))]), color: '#ffffff', width: 2.4, label: t('now') },
        { data: us.map((u) => [u, Math.max(0.5, pkNow * mannosSakrison(u))]), color: 'rgba(255,255,255,0.5)', width: 1.2, dash: [5, 3], label: t('Mannos–Sakrison (scaled)') },
      ],
      vlines: span ? [{ x: span.f0, color: 'rgba(255,255,255,0.2)' }, { x: span.f1, color: 'rgba(255,255,255,0.2)' }] : [], legend: true,
    });
  }

  function drawMachPic(ctx, w, hh) {
    const st = ctl.state, sp = chartSpan(st, w), top = 18;
    paint(machPic, { x: 0, y: top, w, h: hh - top }, (u, v, o) => {
      const x = (u - 0.5) * sp.widthDeg, r = st.ramp, L = x <= -r / 2 ? 0.2 : x >= r / 2 ? 0.8 : 0.2 + (0.6 * (x + r / 2)) / r, g = encode(L);
      o[0] = g; o[1] = g; o[2] = g;
    }, JSON.stringify([sp.widthDeg, st.ramp, w, hh]));
  }

  function drawMach(ctx, w, hh) {
    const st = ctl.state, xs = XS, M = machOf(st), r = M.resp.map((v) => v / Math.max(0.05, 1 - st.w)), lo = Math.min(0, ...r) - 0.05, hi = Math.max(1, ...r) + 0.05;
    plot(ctx, w, hh, {
      title: 'Luminance and the response of a centre–surround cell', x: { min: -2, max: 2, label: 'position (degrees)' }, y: { min: lo, max: hi, label: 'relative (response ÷ its gain on flat areas)' },
      series: [{ data: xs.map((x, i) => [x, M.lum[i]]), color: 'rgba(255,255,255,0.6)', width: 1.4, dash: [5, 3], label: t('luminance') }, { data: xs.map((x, i) => [x, r[i]]), color: '#ffb547', width: 2.2, label: t('response (lateral inhibition)') }],
      vlines: [{ x: -st.ramp / 2, color: 'rgba(255,255,255,0.2)' }, { x: st.ramp / 2, color: 'rgba(255,255,255,0.2)' }], legend: true,
    });
  }

  update();

  root.append(rule(String.raw`\[c_\text{min} = \frac{1}{S_\text{max}}\]
<p>The smallest contrast the eye can see is the inverse of its peak sensitivity. In Barten's model, at 100 cd/m² (a bright screen) and for a field of 10°, the peak is at 3.2 cycles per degree with a sensitivity of about 680, so a grating of 0.15 % contrast is just visible; the finest grating seen at full contrast has about 48 cycles per degree, little more than half an arcminute per line.</p>`,
    String.raw`Sensitivity falls in dim light (the peak moves to lower frequencies and sinks), for small fields and for brief views; the model describes foveal vision of static, achromatic gratings at the eye's best focus, averaged over observers. Individuals differ by a factor of two or more.`));
  root.append(theory('What the eye can see', String.raw`
<div class="theory-cols"><div>
<h3>Barten's model</h3>
<p>A sine grating of contrast \(m\) and spatial frequency \(u\) is seen when its signal, filtered by the eye's optics, beats the noise of the visual system. Barten (1999) writes the contrast sensitivity, the inverse of the threshold contrast, as</p>
\[S(u) = \frac{M_\text{opt}(u)/k}{\sqrt{\dfrac{2}{T}\,\dfrac{1}{X(u)Y(u)}\left(\dfrac{1}{\eta p E} + \dfrac{\Phi_0}{1-e^{-(u/u_0)^2}}\right)}},\]
<p>with the optical MTF \(M_\text{opt} = e^{-2\pi^2\sigma^2u^2}\), the angular extent \(X(u)\) over which the eye integrates, \(X^{-2} = X_0^{-2} + X_\text{max}^{-2} + u^2/N_\text{max}^2\), photon noise falling with the retinal illuminance \(E\) (in trolands, corrected for the Stiles–Crawford effect), and neural noise \(\Phi_0\). The factor \(1 - e^{-(u/u_0)^2}\) is lateral inhibition: the retina subtracts each region's surroundings, so slow variations are suppressed and sensitivity falls at low frequencies. The pupil follows the luminance and field size, \(d = 5 - 3\tanh(0.4\log_{10}(LX_0^2/40^2))\), and the eye's blur grows with it, \(\sigma = \sqrt{\sigma_0^2 + (C_{ab}d)^2}\). With Barten's constants (\(k = 3\), \(T = 0.1\) s, \(\eta = 0.03\), \(\Phi_0 = 3\times10^{-8}\) s deg², \(u_0 = 7\) c/deg) the page reproduces the reference values of the colour-science library to \(10^{-12}\). Mannos and Sakrison's empirical curve, fitted to judgements of image quality rather than to thresholds, peaks near 8 cycles per degree, higher than Barten's threshold model.</p>
<h3>The Campbell–Robson chart</h3>
<p>Frequency rises logarithmically to the right and contrast falls logarithmically upwards, \(L = \bar L\,(1 + c(y)\sin\phi(x))\). The stripes vanish along your own sensitivity curve, an inverted U. The chart is drawn in linear luminance and encoded for an sRGB screen; its frequencies follow from the chart's width on your screen (measure it with a ruler) and your viewing distance, and are kept below 0.35 cycles per screen pixel so the screen does not alias them (step back to see finer gratings). An 8-bit screen changes mid-grey luminance in steps of about 1.2 %, so gratings fainter than about 0.6 % (above the dashed line) exist only through the dithering added before rounding; where they vanish there depends on the screen as much as on the eye.</p>
</div><div>
<h3>Mach bands</h3>
<p>Beside a soft edge, a narrow bright band appears at the top of the ramp and a dark band at its foot, although the luminance there is flat (described by Ernst Mach in 1865). A receptive field with an excitatory centre and an inhibitory surround, \(K(x) = G_{\sigma_c}(x) - w\,G_{\sigma_s}(x)\), responds most where the luminance bends: at the top of the ramp the surround includes darker light, the inhibition is weaker and the response overshoots. Its transfer function \(e^{-2\pi^2\sigma_c^2u^2} - w\,e^{-2\pi^2\sigma_s^2u^2}\) is band-pass, like the contrast sensitivity. The page uses \(\sigma_c = 1.2'\) and \(\sigma_s = 7.2'\) as illustrative values; weaker inhibition (smaller \(w\)) weakens the bands. Such a single linear filter has a known flaw: it predicts the strongest bands at a sharp step, where none are seen (Kingdom 2014 discusses models that avoid it), so the page shows the qualitative mechanism, not the full percept.</p>
<h3>Acutance</h3>
<p>Perceived sharpness follows the steepness of edges more than resolution. Higgins and Jones's (1952) acutance, the mean square gradient across an edge divided by its density difference, is \((\Delta D/a)^2/\Delta D = \Delta D/a^2\) for a linear ramp of width \(a\) (on the page, with relative luminance in place of density); image processing that steepens edges (unsharp masking) imitates what lateral inhibition does.</p>
<h3>Approximations</h3>
<p>Barten's model with his standard constants and a square field; the screen's real luminance, gamma and pixel size are not known to the page; the Mach-band receptive field is a qualitative model, not fitted to data.</p>
</div></div>`));
  root.append(references([
    'P. G. J. Barten, <i>Contrast Sensitivity of the Human Eye and Its Effects on Image Quality</i>, SPIE Press, Bellingham (1999).',
    'F. W. Campbell &amp; J. G. Robson, “Application of Fourier analysis to the visibility of gratings”, <em>Journal of Physiology</em> 197, 551–566 (1968).',
    'J. L. Mannos &amp; D. J. Sakrison, “The effects of a visual fidelity criterion on the encoding of images”, <em>IEEE Transactions on Information Theory</em> 20, 525–536 (1974).',
    'F. Ratliff, <i>Mach Bands: Quantitative Studies on Neural Networks in the Retina</i>, Holden-Day, San Francisco (1965).',
    'F. A. A. Kingdom, “Mach bands explained by response normalization”, <em>Frontiers in Human Neuroscience</em> 8, 843 (2014).',
    'G. C. Higgins &amp; L. A. Jones, “The nature and evaluation of the sharpness of photographic images”, <em>Journal of the SMPTE</em> 58 (1952).',
    'Colour Developers, colour-science (Python), module colour.contrast.barten1999: reference values used in the tests.',
  ]));

  return () => { [chart, curves, machPic, mach].forEach((x) => x.destroy()); };
}
