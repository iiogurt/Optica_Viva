// Pointing jitter: how a telescope's wobble during an exposure blurs a star, lowers the peak (Strehl
// ratio) and merges a close double star; random jitter, a vibration and a drift.
import { h, controls, stage, readouts, fmt, texNum } from '../lib/ui.js';
import { header, lab, idea, rule, theory, references, liveCalc } from '../lib/page.js';
import { plot } from '../lib/plot.js';
import { paint, encode, keyOf } from '../lib/pixels.js';
import { lut } from '../lib/color.js';
import { latest } from '../lib/compute.js';
import { wait } from '../lib/budget.js';
import { strehlGauss, strehlApprox, MAX_MOTION } from '../lib/jitter.js';
import { t, N_ } from '../lib/i18n.js';

const MAS = 206264806.247; // milliarcseconds per radian
const SCOPES = { jwst: { D: 6.5, eps: 0, lam: 2.0 }, hst: { D: 2.4, eps: 0.33, lam: 0.55 }, small: { D: 0.3, eps: 0.3, lam: 0.6 } };

export default function mount(root, meta) {
  root.append(header({ ...meta, domains: ['space'] }));
  root.append(idea(String.raw`<p>A space telescope can only show detail as fine as its mirror allows if it holds perfectly still. During an exposure it wobbles a little: reaction wheels hum, the guiding corrects in small steps, the structure flexes. Each star's image then wanders across the detector, and the picture records the smear of all its positions. A wobble much smaller than the image of a star costs almost nothing; one about half its size halves the peak brightness and merges close pairs of stars. That is why the largest telescopes are steadied to a few thousandths of an arcsecond.</p>`, [
    'With the JWST-sized mirror at 2 µm, raise the random jitter: at how many milliarcseconds does the peak fall to 80 %?',
    'Give the same amount of motion as a <strong>vibration</strong> instead of random jitter: what shape does the star take?',
    'Make the double star just resolved, then add jitter: how much does it take to merge the two?',
  ]));

  let lastScope = 'jwst';
  const ctl = controls({
    scope: { type: 'seg', label: 'Telescope', options: [['jwst', 'D = 6.5 m'], ['hst', 'D = 2.4 m'], ['small', 'D = 0.3 m']], value: 'jwst' },
    lam: { type: 'range', label: 'Wavelength', min: 0.3, max: 5, log: true, value: 2, fmt: (v) => `${fmt(v, 3)} µm` },
    sig: { type: 'range', label: 'Random jitter (rms per axis)', min: 0, max: 100, step: 0.5, value: 5, fmt: (v) => `${fmt(v, 3)} mas` },
    A: { type: 'range', label: 'Vibration amplitude (along a line)', min: 0, max: 100, step: 0.5, value: 0, fmt: (v) => `${fmt(v, 3)} mas` },
    drift: { type: 'range', label: 'Drift during the exposure', min: 0, max: 200, step: 1, value: 0, fmt: (v) => `${fmt(v, 3)} mas` },
    sep: { type: 'range', label: 'Double star separation', min: 0.5, max: 3, step: 0.05, value: 1.2, fmt: (v) => `${fmt(v, 3)} λ/D` },
  }, (st) => { if (st.scope !== lastScope) { lastScope = st.scope; ctl.set.lam(SCOPES[st.scope].lam); } update(); });
  lastScope = ctl.state.scope;
  const ro = h('div'), calc = liveCalc();
  const pic = stage({ aspect: 2.6, label: 'A star without and with the pointing motion (log scale), and a double star (linear)', draw: drawPic, minH: 190 });
  const sc = stage({ aspect: 1.45, label: '', name: N_('Peak brightness against random jitter'), draw: drawStrehl, cls: 'plain', minH: 200 });
  const ee = stage({ aspect: 1.45, label: '', name: N_('Light within a radius'), draw: drawEE, cls: 'plain', minH: 200 });
  const note = h('p.note', {}, t('Computing…'));
  const card = (s) => h('div.card', { style: { padding: '6px' } }, s.el);
  root.append(lab([pic.el, note, h('div.grid-2', {}, card(sc), card(ee))], [h('div.card', {}, ctl.el), h('div.card', {}, ro), calc.el]));

  const job = latest('jitter');
  let R = null, key = '', timer = 0;
  const unit = (st) => (st.lam * 1e-6 / SCOPES[st.scope].D) * MAS; // λ/D in mas
  const cap = (x) => Math.min(x, MAX_MOTION);
  const par = (st) => { const u = unit(st); return { eps: SCOPES[st.scope].eps, sigma: cap(st.sig / u), A: cap(st.A / u), drift: cap(st.drift / u), th: 0.5, sep: st.sep }; };
  function update() {
    const st = ctl.state, p = par(st), k = JSON.stringify(p);
    words();
    sc.redraw();
    if (k === key) return;
    key = k;
    clearTimeout(timer);
    timer = setTimeout(() => {
      note.textContent = t('Computing…');
      job('jitter', p).then((r) => {
        R = { ...r, key: k };
        note.textContent = t('The image is the diffraction pattern of the mirror convolved with the pointing positions during the exposure (Fourier transforms on a 256 × 256 grid).');
        words();
        [pic, ee].forEach((x) => x.redraw());
      }, (e) => console.error(e));
    }, R ? wait('jitter', 150) : 0);
  }

  function words() {
    const st = ctl.state, u = unit(st), s = st.sig / u, S = strehlGauss(s, SCOPES[st.scope].eps), ok = R && R.key === key;
    ro.replaceChildren(readouts([
      ['λ/D', `${fmt(u, 3)} mas`],
      ['Random jitter in units of λ/D', fmt(s, 3)],
      ['Peak (Strehl ratio), random jitter only', fmt(S, 3)],
      ['Brightest point with all the motion (computed image)', ok ? fmt(R.peak, 3) : '…'],
      ...(Math.max(st.sig, st.A, st.drift) / u > MAX_MOTION ? [[t('Note'), t('motion limited to {m} λ/D in the picture', { m: MAX_MOTION })]] : []),
      ['Light within 1.22 λ/D: still, moving', ok ? `${fmt(100 * R.ee0.at(-1), 3)} %, ${fmt(100 * R.ee1.at(-1), 3)} %` : '…'],
    ]));
    calc.say(t('For a {D} m mirror at {l} µm, λ/D is {u} mas. Random jitter of {s} mas is {x} λ/D, which lowers the peak of a star\'s image to <strong>{S} %</strong> of the still telescope\'s.', { D: SCOPES[st.scope].D, l: fmt(st.lam, 3), u: fmt(u, 3), s: fmt(st.sig, 3), x: fmt(s, 3), S: fmt(100 * S, 3) }));
    calc.set(String.raw`\begin{aligned}
    \frac{\lambda}{D} &= ${texNum(u, 4)}\ \text{mas}\\
    x &= \frac{\sigma}{\lambda/D} = ${texNum(s, 3)}\\
    S &= \frac{\int \mathrm{PSF}\,G_\sigma\,dA}{\mathrm{PSF}(0)} = ${texNum(S, 4)}\\
    S &\approx \frac{1}{1 + \frac{\pi^2}{2}(1 + \varepsilon^2)x^2} = ${texNum(strehlApprox(s, SCOPES[st.scope].eps), 4)}
    \end{aligned}`);
  }

  function drawPic(ctx, w, hh) {
    ctx.fillStyle = '#05070c'; ctx.fillRect(0, 0, w, hh);
    if (!R) return;
    const gap = 12, top = 44, side = Math.min((w - 2 * gap) / 3, hh - top - 14), x0 = (w - 3 * side - 2 * gap) / 2, n = R.n, half = Math.round(4 / R.dx), c = n / 2;
    const L = lut('inferno'), pk = R.P0[c * n + c];
    const draw = (A, i, logScale, label, norm) => {
      paint(pic, { x: x0 + i * (side + gap), y: top, w: side, h: side }, (u, v, o) => {
        const x = Math.min(n - 1, Math.max(0, Math.round(c - half + u * 2 * half))), y = Math.min(n - 1, Math.max(0, Math.round(c - half + v * 2 * half)));
        let q = A[y * n + x] / norm; q = logScale ? Math.max(0, 1 + Math.log10(Math.max(q, 1e-6)) / 4) : Math.min(1, q);
        const k = Math.min(255, Math.max(0, Math.round(q * 255))) * 3; o[0] = encode((L[k] / 255) ** 2.2); o[1] = encode((L[k + 1] / 255) ** 2.2); o[2] = encode((L[k + 2] / 255) ** 2.2);
      }, `${keyOf(R)}|${i}`, i);
      ctx.fillStyle = 'rgba(255,255,255,0.85)'; ctx.font = '11px "JetBrains Mono", monospace'; ctx.fillText(label, x0 + i * (side + gap), top - 8);
    };
    draw(R.P0, 0, true, t('still'), pk);
    draw(R.P1, 1, true, t('with the motion'), pk);
    let m = 0; for (const v of R.D) m = Math.max(m, v);
    draw(R.D, 2, false, t('double star, {s} λ/D apart', { s: fmt(ctl.state.sep, 3) }), m);
    ctx.fillStyle = 'rgba(255,255,255,0.6)'; ctx.fillText(t('each panel 8 λ/D wide'), x0, top + side + 12);
  }

  const curves = new Map();
  const curve = (eps) => { if (!curves.has(eps)) { const xs = Array.from({ length: 81 }, (_, i) => i * 0.0125); curves.set(eps, { exact: xs.map((x) => [x, strehlGauss(x, eps)]), approx: xs.map((x) => [x, strehlApprox(x, eps)]) }); } return curves.get(eps); };
  function drawStrehl(ctx, w, hh) {
    const st = ctl.state, eps = SCOPES[st.scope].eps, s = st.sig / unit(st), cv = curve(eps);
    plot(ctx, w, hh, {
      title: N_('Peak brightness against random jitter'), x: { min: 0, max: 1, label: N_('jitter σ per axis (λ/D)') }, y: { min: 0, max: 1.02, label: N_('Strehl ratio') },
      series: [
        { data: cv.exact, color: '#ffb547', width: 2, label: N_('exact (Airy ⊛ Gaussian)') },
        { data: cv.approx, color: '#6aa8ff', width: 1.5, dash: [5, 4], label: N_('1/(1 + π²(1 + ε²)σ²/2)') },
      ],
      vlines: [{ x: Math.min(1, s), color: 'rgba(255,255,255,0.5)' }], legend: true,
    });
  }

  function drawEE(ctx, w, hh) {
    const title = N_('Light within a radius'), x = { min: 0, max: 4, label: N_('radius (λ/D)') }, y = { min: 0, max: 1, label: N_('share of the light') };
    if (!R) { plot(ctx, w, hh, { title, x, y, series: [] }); return; }
    plot(ctx, w, hh, { title, x, y, series: [{ data: R.rs.slice(0, -1).map((r, i) => [r, R.ee0[i]]), color: '#aaa', width: 2, label: N_('still') }, { data: R.rs.slice(0, -1).map((r, i) => [r, R.ee1[i]]), color: '#ffb547', width: 2, label: N_('with the motion') }], vlines: [{ x: 1.22, color: 'rgba(255,255,255,0.4)', label: '1.22' }], legend: true });
  }

  update();

  const u0 = (2e-6 / 6.5) * MAS;
  root.append(rule(String.raw`\[S \approx \frac{1}{1 + \frac{\pi^2}{2}\left(\frac{\sigma}{\lambda/D}\right)^2}\]
<p>Random pointing jitter of \(\sigma\) per axis lowers the peak of a star's image to the Strehl ratio \(S\). For a 6.5 m mirror at 2 µm, \(\lambda/D = {unit}\) mas: 5 mas of jitter is 0.079 λ/D and leaves {left5} % of the peak; 20 mas leaves {left20} %.</p>`,
    String.raw`For a mirror without central obscuration; with an obscuration \(\varepsilon\) the coefficient becomes \(\pi^2(1 + \varepsilon^2)/2\). Treats the core as a Gaussian: within 0.5 % of the exact value up to σ = 0.2 λ/D, overestimating by 6 % at 0.5 λ/D and 11 % at 1 λ/D. Random jitter only; a vibration or drift during the exposure stretches the image in one direction instead, and short exposures freeze part of the motion.`, { unit: fmt(u0, 3), left5: fmt(100 * strehlGauss(5 / u0), 3), left20: fmt(100 * strehlGauss(20 / u0), 3) }));
  root.append(theory('Holding still', String.raw`
<div class="theory-cols"><div>
<h3>The long-exposure image</h3>
<p>If the line of sight moves by \(\boldsymbol\delta(t)\) during an exposure, every point of the image is the average of the shifted PSF, \(I(\mathbf x) = \langle \mathrm{PSF}(\mathbf x - \boldsymbol\delta(t)) \rangle_t\): the PSF convolved with the distribution of the pointing offsets. Random jitter with a Gaussian distribution of rms \(\sigma\) per axis multiplies the optical transfer function by \(e^{-2\pi^2\sigma^2 f^2}\); a sinusoidal vibration of amplitude \(A\) spends most of its time near its turning points (the arcsine distribution \(1/\pi\sqrt{A^2 - x^2}\)), so it makes a line with bright ends; a drift makes a uniform streak.</p>
<h3>The Strehl ratio</h3>
<p>The peak of the blurred image is the PSF weighted by the jitter distribution, \(S = \int \mathrm{PSF}(\mathbf x)\,G_\sigma(\mathbf x)\,d^2x / \mathrm{PSF}(0)\), computed here exactly by a radial integral and, independently, by Fourier transforms; they agree to \(10^{-3}\). Replacing the Airy pattern by a Gaussian with the same peak and the same total light (rms width \(\sqrt2/\pi\) λ/D per axis) gives the rule \(1/(1 + \pi^2\sigma^2/2)\) with \(\sigma\) in \(\lambda/D\); its coefficient is exact for small jitter, since \([2J_1(x)/x]^2 \approx 1 - x^2/4\) averaged over the jitter gives \(1 - \pi^2\sigma^2/2\). A central obscuration \(\varepsilon\) narrows the core and raises the coefficient to \(\pi^2(1 + \varepsilon^2)/2\). Olivier et al. (1993) used the same Gaussian approximation for tip-tilt residuals in adaptive optics. The loss is set by \(\sigma\) relative to \(\lambda/D\), so the same jitter costs more at short wavelengths and with larger mirrors.</p>
</div><div>
<h3>Where it comes from and what is done about it</h3>
<p>Reaction wheels spinning at changing speeds can excite the structure at discrete frequencies; cryocoolers and pumps vibrate; thermal changes make the pointing drift; and the attitude control loop itself leaves residual noise. Telescopes isolate the wheels and close a fine-guidance loop that measures a guide star at high rate and steers the line of sight. In commissioning, JWST's jitter measured about 1 mas (1σ per axis) against a requirement of 4 mas, with no measurable contribution from its reaction wheels or the MIRI cryocooler (Rigby et al. 2023): about 0.016 λ/D at 2 µm, a loss of peak of 0.1 %. Hubble was designed for 7 mas rms; its jitter is usually 2–3 mas per axis when quiet, and about 8 mas rms in its reduced-gyro mode (STScI). If that is per axis it is 0.17 λ/D at 550 nm and lowers the peak by about 14 % (with a 0.33 central obscuration); if it is the radial rms, about 7 %.</p>
<h3>Approximations</h3>
<p>A circular aperture (the segmented JWST mirror approximated by a circle without obscuration; 0.33 obscuration for the 2.4 m mirror); one wavelength; a long exposure that averages the motion completely; a vibration of a whole number of periods per exposure along one line; motion larger than 5 λ/D is capped to fit the grid; a grid of 0.06 λ/D, so the computed peak is that of a pixel 0.06 λ/D wide.</p>
</div></div>`));
  root.append(references([
    'M. Born &amp; E. Wolf, <i>Principles of Optics</i>, 7th ed., Cambridge University Press (1999): Fraunhofer diffraction at a circular aperture.',
    'J. W. Goodman, <i>Introduction to Fourier Optics</i>, 4th ed., W. H. Freeman (2017): the optical transfer function.',
    'J. Rigby et al., "The science performance of JWST as characterized in commissioning", <i>Publ. Astron. Soc. Pac.</i> <b>135</b>, 048001 (2023), §3.3.',
    'Space Telescope Science Institute, <i>Hubble Space Telescope Primer for Cycle 34</i>: guiding performance; HST observation log documentation: vehicle jitter.',
    'S. S. Olivier, C. E. Max, D. T. Gavel &amp; J. M. Brase, "Tip-tilt compensation: resolution limits for ground-based telescopes using laser guide star adaptive optics", <i>Astrophys. J.</i> <b>407</b>, 428 (1993).',
  ]));

  return () => { clearTimeout(timer); [pic, sc, ee].forEach((x) => x.destroy()); };
}
