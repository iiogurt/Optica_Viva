// Electron-multiplying CCDs: an avalanche register lifts single photo-electrons above the read noise,
// at the price of a doubled shot-noise variance; photon counting removes that price at low light.
import { h, controls, stage, readouts, fmt, texNum } from '../lib/ui.js';
import { header, lab, idea, rule, theory, references, liveCalc } from '../lib/page.js';
import { plot } from '../lib/plot.js';
import { paint, encode, keyOf } from '../lib/pixels.js';
import { latest } from '../lib/compute.js';
import { wait } from '../lib/budget.js';
import { excess2, snrCCD, snrCCDLong, snrEM, snrPC, snrIdeal, histogram, probFor } from '../lib/emccd.js';
import { t, N_ } from '../lib/i18n.js';

const NST = 512; // stages in the gain register (illustrative; real registers have several hundred)

export default function mount(root, meta) {
  root.append(header({ ...meta, domains: ['space'] }));
  root.append(idea(String.raw`<p>In very faint light a pixel may catch less than one photon per picture, and an ordinary CCD drowns that single electron in its read-out noise. An electron-multiplying CCD first pushes the charge through hundreds of steps where each electron may knock loose another, so one electron becomes hundreds or thousands. The catch: the multiplication is random, which doubles the noise variance of the light itself. In the faintest light the camera can instead just ask, in each picture, "did this pixel get a photon or not?", which avoids that cost. All this matters when pictures must be short; for a long exposure an ordinary CCD pays its read noise only once.</p>`, [
    'At <strong>0.3</strong> electrons per pixel per frame, compare the ordinary CCD with the EMCCD. Then raise the light to <strong>30</strong>: which wins now?',
    'Lower the gain to <strong>10</strong>: what is left of the EMCCD\'s advantage?',
    'In photon counting, raise the light until the counted picture saturates: why does it stop getting brighter?',
  ]));

  const ctl = controls({
    S: { type: 'range', label: 'Light: electrons per pixel per frame (brightest part)', min: 0.01, max: 30, log: true, value: 0.3, fmt: (v) => fmt(v, 2) },
    M: { type: 'range', label: 'Frames added', min: 1, max: 200, log: true, value: 20, fmt: (v) => String(Math.round(v)) },
    sr: { type: 'range', label: 'Read noise', min: 1, max: 60, log: true, value: 10, fmt: (v) => `${fmt(v, 2)} e⁻` },
    G: { type: 'range', label: 'EM gain', min: 10, max: 1000, log: true, value: 300, fmt: (v) => String(Math.round(v)) },
    c: { type: 'range', label: 'Clock-induced charge (e⁻ per pixel per frame)', min: 0, max: 0.05, step: 0.001, value: 0.005, fmt: (v) => fmt(v, 2) },
    k: { type: 'range', label: 'Photon-counting threshold', min: 2, max: 10, step: 0.5, value: 5, fmt: (v) => `${fmt(v, 2)} σ` },
  }, () => update());
  const ro = h('div'), calc = liveCalc();
  const pic = stage({ aspect: 1.45, label: 'A faint galaxy seen by three cameras (frames added)', draw: drawPic, minH: 180 });
  const snr = stage({ aspect: 1.4, label: '', name: N_('Signal-to-noise ratio'), draw: drawSnr, cls: 'plain', minH: 210 });
  const hist = stage({ aspect: 1.4, label: '', name: N_('What the amplifier puts out'), draw: drawHist, cls: 'plain', minH: 210 });
  const note = h('p.note', {}, t('Simulating frames…'));
  const card = (s) => h('div.card', { style: { padding: '6px' } }, s.el);
  root.append(lab([pic.el, note, h('div.grid-2', {}, card(snr), card(hist))], [h('div.card', {}, ctl.el), h('div.card', {}, ro), calc.el]));

  const job = latest('emccd');
  let R = null, key = '', timer = 0;
  const par = (st) => ({ peak: st.S, M: Math.round(st.M), sr: st.sr, G: st.G, c: st.c, k: st.k });
  function update() {
    const p = par(ctl.state), k = JSON.stringify(p);
    words();
    [snr, hist].forEach((x) => x.redraw());
    if (k === key) return;
    key = k;
    clearTimeout(timer);
    timer = setTimeout(() => {
      note.textContent = t('Simulating frames…');
      job('emccd', p).then((r) => {
        R = { ...r, key: k };
        note.textContent = t('{M} frames simulated photon by photon: Poisson light, the gain register\'s random multiplication, read noise; added up (photon counting: the share of frames that counted, corrected for coincidences).', { M: Math.round(ctl.state.M) });
        pic.redraw();
      }, (e) => console.error(e));
    }, R ? wait('emccd', 150) : 0);
  }

  function words() {
    const st = ctl.state, M = Math.round(st.M), F2 = excess2(st.G, NST), T = st.k * st.sr;
    const a = snrCCD(st.S, 0, st.sr, M), b = snrEM(st.S, st.c, st.sr, st.G, F2, M), c = snrPC(st.S, st.c, st.G, T, st.sr, M), id = snrIdeal(st.S, M);
    ro.replaceChildren(readouts([
      ['Excess-noise factor F²', fmt(F2, 4)],
      ['Read noise after the gain (σ/G)', `${fmt(st.sr / st.G, 3)} e⁻`],
      ['SNR at the brightest pixel: CCD, EMCCD, photon counting', `${fmt(a, 3)}, ${fmt(b, 3)}, ${fmt(c, 3)}`],
      ['Ordinary CCD, one exposure as long as all frames', fmt(snrCCDLong(st.S, st.sr, M), 3)],
      ['Perfect detector (shot noise only)', fmt(id, 3)],
      ['Single electrons lost below the threshold', `${fmt(100 * (1 - Math.exp(-T / st.G)), 3)} %`],
    ]));
    const best = c > b && c > a ? t('counting photons') : b > a ? t('the EMCCD in linear mode') : t('the ordinary CCD');
    calc.say(t('With {S} electrons per pixel per frame and {M} frames, the ordinary CCD reaches a signal-to-noise ratio of <strong>{a}</strong>, the EMCCD <strong>{b}</strong> and photon counting <strong>{c}</strong>, against {id} for a perfect detector: <strong>{best}</strong> does best here.', { S: fmt(st.S, 2), M, a: fmt(a, 3), b: fmt(b, 3), c: fmt(c, 3), id: fmt(id, 3), best }));
    calc.set(String.raw`\begin{aligned}
    G &= (1 + p)^{N} = ${texNum(st.G, 3)}\\
    &\quad(N = ${NST},\ p = ${texNum(100 * probFor(st.G, NST), 3)}\ \%)\\
    F^2 &= 2(G-1)G^{-(N+1)/N} + \tfrac1G\\
    &= ${texNum(F2, 4)}\\
    \mathrm{SNR}_\text{CCD} &= \frac{S\sqrt M}{\sqrt{S + \sigma_r^2}} = ${texNum(a, 3)}\\
    \mathrm{SNR}_\text{EM} &= \frac{S\sqrt M}{\sqrt{F^2(S + c) + (\sigma_r/G)^2}}\\
    &= ${texNum(b, 3)}
    \end{aligned}`);
  }

  function drawPic(ctx, w, hh) {
    ctx.fillStyle = '#05070c'; ctx.fillRect(0, 0, w, hh);
    if (!R) return;
    const gap = 12, top = 46, pw = Math.min((w - gap) / 2, (((hh - top - 44) / 2) * R.w) / R.h), ph = (pw * R.h) / R.w, xs = (w - 2 * pw - gap) / 2;
    const imgs = [R.truth.map((v) => v * R.peak), ...R.frames], labels = [t('the scene (noise-free)'), t('ordinary CCD'), t('EMCCD, linear'), t('EMCCD, photon counting')];
    ctx.font = '11px "JetBrains Mono", monospace';
    imgs.forEach((A, i) => {
      const x0 = xs + (i % 2) * (pw + gap), y0 = top + Math.floor(i / 2) * (ph + 24);
      paint(pic, { x: x0, y: y0, w: pw, h: ph }, (u, v, o) => {
        const q = A[Math.min(R.h - 1, (v * R.h) | 0) * R.w + Math.min(R.w - 1, (u * R.w) | 0)] / R.peak, L = encode(Math.max(0, Math.min(1, q * 0.9)));
        o[0] = L; o[1] = L; o[2] = L;
      }, `${keyOf(R)}|${i}`, i);
      ctx.fillStyle = 'rgba(255,255,255,0.85)'; ctx.fillText(labels[i], x0, y0 - 7);
    });
  }

  function drawSnr(ctx, w, hh) {
    const st = ctl.state, M = Math.round(st.M), F2 = excess2(st.G, NST), T = st.k * st.sr, Ss = Array.from({ length: 81 }, (_, i) => 0.01 * 10 ** (i / 20));
    plot(ctx, w, hh, {
      title: t('Signal-to-noise ratio after {M} frames', { M }), x: { min: 0.01, max: 100, log: true, label: N_('electrons per pixel per frame') }, y: { min: 0.01, max: 1000, log: true, label: N_('signal-to-noise ratio') },
      series: [
        { data: Ss.map((S) => [S, snrIdeal(S, M)]), color: 'rgba(255,255,255,0.6)', width: 1.5, dash: [4, 3], label: N_('perfect detector') },
        { data: Ss.map((S) => [S, Math.max(0.01, snrCCD(S, 0, st.sr, M))]), color: '#6aa8ff', width: 2, label: N_('ordinary CCD') },
        { data: Ss.map((S) => [S, Math.max(0.01, snrCCDLong(S, st.sr, M))]), color: '#6aa8ff', width: 1.5, dash: [2, 3], label: N_('ordinary CCD, one long exposure') },
        { data: Ss.map((S) => [S, Math.max(0.01, snrEM(S, st.c, st.sr, st.G, F2, M))]), color: '#ffb547', width: 2, label: N_('EMCCD, linear') },
        { data: Ss.map((S) => [S, Math.max(0.01, snrPC(S, st.c, st.G, T, st.sr, M))]), color: '#7fd68f', width: 2, label: N_('photon counting') },
      ],
      vlines: [{ x: st.S, color: 'rgba(255,255,255,0.5)' }], legend: true,
    });
  }

  function drawHist(ctx, w, hh) {
    const st = ctl.state, xs = Array.from({ length: 301 }, (_, i) => -0.5 + (6.5 * i) / 300), H = histogram(st.S, st.G, st.sr, xs), T = (st.k * st.sr) / st.G;
    const top = Math.max(...H.pdf.filter((_, i) => xs[i] > 3 * st.sr / st.G + 0.05), ...H.parts[0]) * 1.4 || 1;
    plot(ctx, w, hh, {
      title: t('Output of the brightest pixel ({S} e⁻ on average)', { S: fmt(st.S, 2) }), x: { min: -0.5, max: 6, label: N_('output, in units of the gain G') }, y: { min: 0, max: top, label: N_('probability density') },
      series: [
        { data: xs.map((x, i) => [x, H.pdf[i]]), color: '#ffffff', width: 2, label: N_('all') },
        ...H.parts.map((P, j) => ({ data: xs.map((x, i) => [x, P[i]]), color: ['#7fd68f', '#ffb547', '#ff6a5a'][j], width: 1.5, dash: [4, 3], label: [N_('1 electron'), N_('2 electrons'), N_('3 electrons')][j] })),
      ],
      vlines: [{ x: T, color: '#7fd68f', label: N_('threshold') }], legend: true,
    });
  }

  update();

  root.append(rule(String.raw`\[\mathrm{SNR} = \frac{S}{\sqrt{F^2 (S + c) + (\sigma_r/G)^2}},\qquad F^2 \to 2\]
<p>With gain \(G = 300\) a read noise of 10 e⁻ becomes 0.03 e⁻, so even \(S = 0.1\) electron per frame is no longer buried: one frame gives \(\mathrm{SNR} = 0.1/\sqrt{2 \times 0.105 + 0.001} = 0.22\), against \(0.1/\sqrt{0.1 + 100} = 0.010\) for an ordinary CCD with the same read noise. The price is \(F^2 = 2\): as if half the photons were lost.</p>`,
    String.raw`Only for frames that must be short (fast motion, lucky imaging, spectra read out quickly). If the same light can be gathered in one long exposure, an ordinary CCD pays its read noise once: with 20 frames of 0.3 electrons and 10 e⁻ read noise it reaches 0.58 in one exposure, and with a slow-scan read noise of 2 e⁻ it beats the EMCCD's linear mode. Above about \(\sigma_r^2\) electrons per frame an ordinary CCD wins anyway, because it has no excess noise. Photon counting beats the linear mode by removing \(F^2\) at low light: with the settings here up to about 1.15 electrons per pixel per frame, beyond which coincidences cost more than \(F^2\); at the faintest levels clock-induced charge sets its floor.`));
  root.append(theory('One electron made visible', String.raw`
<div class="theory-cols"><div>
<h3>The gain register</h3>
<p>An EMCCD (Mackay et al. 2001; Hynecek 2001) has an extra serial register in which one clock phase is driven at a much higher voltage than usual. In each of its \(N\) stages an electron gains enough energy to cause impact ionisation with a small probability \(p\), of order 1 %, so the mean gain is \(G = (1 + p)^N\), and with several hundred stages the gain reaches hundreds or thousands. Because the multiplication is random, the output for a fixed input fluctuates. Following the mean \(m\) and variance \(v\) stage by stage (\(m \to m(1+p)\), \(v \to v(1+p)^2 + m\,p(1-p)\)) gives the excess-noise factor of Robbins and Hadwen,</p>
\[F^2 = \frac{\sigma^2_\text{out}}{G^2\sigma^2_\text{in}} = 2(G - 1)G^{-(N+1)/N} + \frac1G \;\to\; 2,\]
<p>so the variance of the shot noise is doubled: an EMCCD in linear mode behaves like a detector with half the quantum efficiency and no read noise.</p>
<h3>The output distribution</h3>
<p>For \(n\) electrons entering a high-gain register the output is close to an Erlang distribution (Basden, Haniff and Mackay 2003),</p>
\[p(x\,|\,n) = \frac{x^{n-1}e^{-x/G}}{G^n (n-1)!},\]
<p>a decaying exponential for one electron: most single electrons give outputs well below \(G\), and overlap with the outputs of two or three electrons. That overlap is the excess noise.</p>
</div><div>
<h3>Photon counting</h3>
<p>When most pixels receive no electron in a frame, a threshold \(T\) a few read-noise widths above zero classifies each pixel as 0 or 1. The variance of the output no longer matters, so \(F^2\) disappears. Two things are lost: single electrons whose output falls below the threshold (a share \(1 - e^{-T/G}\)), and coincidences, two electrons counted as one. Coincidences are corrected statistically, \(\hat S = -\ln(1 - f)\) for a counted fraction \(f\), but the noise grows steeply as \(f \to 1\), so photon counting needs frames short enough to keep well below one electron per pixel. The page computes its signal-to-noise ratio from the probability of counting, including read-noise false counts \(Q(T/\sigma_r)\), by error propagation (valid for many frames).</p>
<h3>Clock-induced charge</h3>
<p>Clocking the charge also creates spurious electrons. Daigle et al. (2009) brought this clock-induced charge down to 0.001–0.002 per pixel per frame with a dedicated controller; a commercial camera they measured showed 0.0084, dark current included. These electrons are multiplied like photo-electrons and are indistinguishable from them, so they set the floor of photon counting; deep cooling makes dark current small beside them.</p>
<h3>Approximations</h3>
<p>The same quantum efficiency for all three cameras; the ordinary CCD read out as often as the EMCCD (its one-long-exposure curve is drawn for comparison); no dark current; read noise neglected for outputs of one or more electrons in photon counting (they are near \(G \gg \sigma_r\)); a register of 512 stages; Erlang outputs for every \(n\) (exact Poisson-binomial statistics differ slightly at low gain). The photon-counting picture does not subtract read-noise false counts, and its correction for single electrons lost below the threshold, \(1/e^{-T/G}\), assumes \(T \ll G\).</p>
</div></div>`));
  root.append(references([
    'M. S. Robbins &amp; B. J. Hadwen, "The noise performance of electron multiplying charge-coupled devices", <i>IEEE Trans. Electron Devices</i> <b>50</b>, 1227–1232 (2003).',
    'C. D. Mackay, R. N. Tubbs, R. Bell, D. J. Burt, P. Jerram &amp; I. Moody, "Subelectron read noise at MHz pixel rates", <i>Proc. SPIE</i> <b>4306</b>, 289 (2001).',
    'J. Hynecek, "Impactron — a new solid state image intensifier", <i>IEEE Trans. Electron Devices</i> <b>48</b>, 2238–2241 (2001).',
    'A. G. Basden, C. A. Haniff &amp; C. D. Mackay, "Photon counting strategies with low-light-level CCDs", <i>Mon. Not. R. Astron. Soc.</i> <b>345</b>, 985–991 (2003).',
    'O. Daigle, C. Carignan, J.-L. Gach, C. Guillaume, S. Lessard, C.-A. Fortin &amp; S. Blais-Ouellette, "Extreme faint flux imaging with an EMCCD", <i>Publ. Astron. Soc. Pac.</i> <b>121</b>, 866–884 (2009).',
  ]));

  return () => { clearTimeout(timer); [pic, snr, hist].forEach((x) => x.destroy()); };
}
