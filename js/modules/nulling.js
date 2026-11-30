// Nulling interferometry: telescopes combined in antiphase cancel a star on the axis and pass the
// light of a planet beside it. Transmission maps, stellar leakage, instrumental and chromatic leaks.
import { h, controls, stage, readouts, fmt, texNum } from '../lib/ui.js';
import { header, lab, idea, rule, theory, references, liveCalc } from '../lib/page.js';
import { plot } from '../lib/plot.js';
import { paint, encode } from '../lib/pixels.js';
import { lut } from '../lib/color.js';
import { array, response, leakage, instrumentalNull, instrumentalLeak, smallStarLeak, contrast, tEq, nullingLab, MAS, AU, PC, RSUN } from '../lib/nulling.js';
import { t, N_ } from '../lib/i18n.js';

const INF = lut('inferno');
const KINDS = { bracewell: N_('Bracewell pair'), xarray: N_('X-array, chopped'), line: N_('Four in a line (1 : 3 : 3 : 1)') };

export default function mount(root, meta) {
  root.append(header({ ...meta, domains: ['space'] }));
  root.append(idea(String.raw`<p>In infrared light a star like the Sun outshines an Earth-like planet about ten million times, and seen from far away the two are closer together than a telescope can separate. A <em>nulling interferometer</em> combines the light of two or more telescopes so that the star's light waves arrive exactly out of step and cancel. It works like noise-cancelling headphones, except that the cancelling works for only one direction. A planet slightly to the side reaches the telescopes with a small extra delay, so its light is no longer cancelled. Turning the telescopes around the star makes the planet's light rise and fall.</p>`, [
    'Double the <strong>baseline</strong>: does more or less starlight leak through?',
    'Switch to <strong>four in a line</strong>: how much deeper does the null become, and what happens to the planet?',
    'Choose a <strong>delay line</strong> for the phase shift and change the wavelength: how deep is the null away from 10 µm?',
  ]));

  const ctl = controls({
    ha: { type: 'heading', label: 'Interferometer' },
    kind: { type: 'seg', label: 'Arrangement', value: 'bracewell', options: Object.entries(KINDS) },
    B: { type: 'range', label: 'Nulling baseline', min: 5, max: 100, log: true, value: 10, fmt: (v) => `${fmt(v, 3)} m` },
    lam: { type: 'range', label: 'Wavelength', min: 4, max: 18.5, step: 0.1, value: 10, unit: 'µm' },
    shift: { type: 'seg', label: 'Half-wave phase shift', value: 'achromatic', options: [['achromatic', 'Achromatic'], ['delay', 'Delay line (exact at 10 µm)']] },
    phi: { type: 'range', label: 'Array rotation', min: 0, max: 360, step: 1, value: 30, unit: '°' },
    sigma: { type: 'range', label: 'Piston error per telescope (rms)', min: 0, max: 10, step: 0.1, value: 1, unit: 'nm' },
    ea: { type: 'range', label: 'Amplitude error per telescope (rms)', min: 0, max: 2, step: 0.05, value: 0.1, unit: '%' },
    hs: { type: 'heading', label: 'Star and planet' },
    dist: { type: 'range', label: 'Distance', min: 3, max: 30, step: 0.5, value: 10, unit: 'pc' },
    Rstar: { type: 'range', label: 'Star radius', min: 0.2, max: 2, step: 0.05, value: 1, unit: 'R☉' },
    Tstar: { type: 'range', label: 'Star temperature', min: 3000, max: 7000, step: 50, value: 5772, unit: 'K' },
    a: { type: 'range', label: 'Planet orbit', min: 0.1, max: 3, step: 0.05, value: 1, unit: 'AU' },
  }, () => update());
  const ro = h('div'), calc = liveCalc();
  const sky = stage({ aspect: 1, label: 'Transmission on the sky around the star (dashed: the planet\'s orbit)', draw: drawSky, minH: 260 });
  const lay = stage({ aspect: 3.4, label: 'The telescopes and their phases, seen from the star (not to scale)', draw: drawLayout, minH: 140 });
  const leak = stage({ aspect: 1.5, label: '', draw: drawLeak, cls: 'plain', minH: 210 });
  const band = stage({ aspect: 1.5, label: '', draw: drawBand, cls: 'plain', minH: 210 });
  const turn = stage({ aspect: 2.4, label: '', draw: drawTurn, cls: 'plain', minH: 190 });
  const card = (s) => h('div.card', { style: { padding: '6px' } }, s.el);
  root.append(lab([sky.el, lay.el, h('div.grid-2', {}, card(leak), card(band)), card(turn)], [h('div.card', {}, ctl.el), h('div.card', {}, ro), calc.el]));

  const optOf = (st) => ({ kind: st.kind, B: st.B, lam: st.lam * 1e-6, lam0: 10e-6, chromatic: st.shift === 'delay', dist: st.dist, Rstar: st.Rstar, Tstar: st.Tstar, a: st.a, phi: (st.phi * Math.PI) / 180, sigma: st.sigma * 1e-9, ea: st.ea / 100 });
  let L = null;
  // the leak and band charts do not depend on the rotation: their series are kept until an input changes
  const memo = new Map(), once = (k, f) => { if (!memo.has(k)) { if (memo.size > 8) memo.clear(); memo.set(k, f()); } return memo.get(k); };

  function update() {
    const st = ctl.state, o = optOf(st);
    L = nullingLab(o);
    const sep = L.thP / (o.lam / o.B);
    ro.replaceChildren(readouts([
      ['Star radius on the sky', `${fmt(L.thStar / MAS, 3)} mas`],
      ['Planet separation', `${fmt(L.thP / MAS, 3)} mas = ${fmt(sep, 3)} λ/B`],
      ['Planet temperature, contrast', `${Math.round(L.Tp)} K, ${fmt(L.C, 3)}`],
      [o.kind === 'xarray' ? N_('Planet signal (chopped)') : N_('Planet transmission'), fmt(L.tP, 3)],
      ['Leak: star\'s size', fmt(L.geo, 3)],
      ['Leak: phase shifter', fmt(L.chrom, 3)],
      ['Leak: piston and amplitude errors', fmt(L.instr, 3)],
      ['Planet : leaked starlight', fmt(L.ratio, 3)],
    ]));
    calc.say(t('The star’s disc lets <strong>{g}</strong> of its light through the null; the instrument’s errors add <strong>{i}</strong>{c}. The planet, {p} mas from the star, sends <strong>{tp}</strong> of its light, so it is <strong>{r}</strong> times as bright as the leaked starlight.', { g: fmt(L.geo, 3), i: fmt(L.instr, 3), c: L.chrom > 1e-12 ? t(' and the delay line <strong>{v}</strong>', { v: fmt(L.chrom, 3) }) : '', p: fmt(L.thP / MAS, 3), tp: fmt(Math.abs(L.tP), 3), r: fmt(L.ratio, 3) }));
    const x = (Math.PI * o.B * L.thStar) / o.lam, star = { bracewell: String.raw`\frac{x^2}{4}`, line: String.raw`\frac{5x^6}{64}`, xarray: String.raw`\frac{x^2}{8}` }[o.kind], coef = { bracewell: String.raw`\tfrac12`, line: String.raw`\tfrac{5}{16}`, xarray: String.raw`\tfrac14` }[o.kind];
    calc.set(String.raw`\begin{aligned}
    \theta_\star &= \frac{R_\star}{d} = ${texNum(L.thStar / MAS, 3)}\ \text{mas}\\
    x &= \frac{\pi B\theta_\star}{\lambda} = ${texNum(x, 3)}\\
    N_\star &\approx ${star} = ${texNum(smallStarLeak(o.kind, o.B, o.lam, L.thStar), 3)}\\
    N_\text{instr} &\approx ${coef}\,(\phi^2 + \varepsilon^2) = ${texNum(instrumentalLeak(o.kind, o.lam, o.sigma, o.ea), 3)}\\
    C &= \left(\frac{R_p}{R_\star}\right)^2\frac{B_\lambda(T_p)}{B_\lambda(T_\star)}\\
      &= ${texNum(L.C, 3)}
    \end{aligned}`);
    [sky, lay, leak, band, turn].forEach((x) => x.redraw());
  }

  // the field shown: the orbit and at least two fringes
  const fieldOf = (o) => Math.max(1.35 * ((o.a * AU) / (o.dist * PC)), (2 * o.lam) / o.B);
  function drawSky(ctx, w, hh) {
    const st = ctl.state, o = optOf(st), arr = array(o.kind, o.B), F = fieldOf(o), sz = Math.min(w, hh) - 4, r = { x: (w - sz) / 2, y: (hh - sz) / 2, w: sz, h: sz };
    const chop = !!arr.chop, opt = { lam0: o.lam0, chromatic: o.chromatic };
    paint(sky, r, (u, v, out) => {
      const tv = response(arr, o.lam, (2 * u - 1) * F, (1 - 2 * v) * F, opt);
      if (chop) {
        // positive red, negative blue, zero black
        const m = Math.sqrt(Math.min(1, Math.abs(tv)));
        if (tv >= 0) { out[0] = encode(m); out[1] = encode(0.25 * m * m); out[2] = encode(0.08 * m); } else { out[0] = encode(0.12 * m); out[1] = encode(0.45 * m); out[2] = encode(m); }
        return;
      }
      const k = Math.max(0, Math.min(255, Math.round(255 * tv))) * 3;
      out[0] = INF[k] / 255; out[1] = INF[k + 1] / 255; out[2] = INF[k + 2] / 255;
    }, JSON.stringify([o.kind, o.B, o.lam, o.chromatic, F]));
    const X = (tx) => r.x + ((tx / F + 1) / 2) * sz, Y = (ty) => r.y + ((1 - ty / F) / 2) * sz, pr = (L.thP / F) * (sz / 2);
    ctx.strokeStyle = 'rgba(255,255,255,0.6)'; ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.arc(X(0), Y(0), pr, 0, 7); ctx.stroke(); ctx.setLineDash([]);
    const ph = -o.phi, px = X(L.thP * Math.cos(ph)), py = Y(L.thP * Math.sin(ph));
    ctx.fillStyle = '#6ad7ff'; ctx.beginPath(); ctx.arc(px, py, 5, 0, 7); ctx.fill();
    ctx.strokeStyle = '#ffd27a'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(X(0), Y(0), 6, 0, 7); ctx.stroke(); ctx.lineWidth = 1;
    ctx.fillStyle = 'rgba(255,255,255,0.85)'; ctx.font = '10.5px "JetBrains Mono", monospace';
    ctx.fillText(t('planet'), px + 8, py - 6); ctx.fillText(t('star'), X(0) + 9, Y(0) - 8);
    ctx.fillText(t('{f} mas across', { f: fmt((2 * F) / MAS, 3) }), r.x + 10, r.y + sz - 10);
    ctx.fillText(chop ? t('red +, blue −: chopped difference of the two outputs') : t('dark: light cancelled; bright: light passed'), r.x + 10, r.y + 34);
  }

  function drawLayout(ctx, w, hh) {
    ctx.fillStyle = '#05070c'; ctx.fillRect(0, 0, w, hh);
    const st = ctl.state, arr = array(st.kind, st.B), xs = arr.tel.map((q) => q.x), ys = arr.tel.map((q) => q.y);
    // across and along scaled separately (not to scale), so that the X-array's short side stays readable
    const ex = Math.max(...xs.map(Math.abs), st.B / 2), ey = Math.max(...ys.map(Math.abs)), sx = Math.min(w * 0.32, 90 * arr.tel.length) / ex, sy = ey ? (hh / 2 - 58) / ey : 0, cx = w / 2, cy = hh / 2 + 6;
    ctx.font = '10.5px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
    ctx.strokeStyle = 'rgba(255,255,255,0.25)'; ctx.beginPath();
    arr.tel.forEach((q, i) => { const x = cx + q.x * sx, y = cy - q.y * sy; if (i && q.y === arr.tel[i - 1].y) ctx.lineTo(x, y); else ctx.moveTo(x, y); });
    ctx.stroke();
    arr.tel.forEach((q, i) => {
      const x = cx + q.x * sx, y = cy - q.y * sy, [a, b] = q.w, ph = Math.round((Math.atan2(b, a) * 180) / Math.PI), m = Math.hypot(a, b);
      ctx.fillStyle = '#9aa1b5'; ctx.beginPath(); ctx.arc(x, y, 10, 0, 7); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.85)'; ctx.fillText(`${m !== 1 ? m + '× ' : ''}${ph}°`, x, y - 15);
      if (arr.chop) ctx.fillText(`${Math.round((Math.atan2(arr.chop[i].w[1], arr.chop[i].w[0]) * 180) / Math.PI)}°`, x, y + 24);
    });
    ctx.textAlign = 'left'; ctx.fillStyle = 'rgba(255,255,255,0.7)';
    ctx.fillText(t('B = {b} m', { b: fmt(st.B, 3) }), 10, hh - 10);
    if (arr.chop) { ctx.textAlign = 'right'; ctx.fillText(t('second state below each telescope'), w - 10, hh - 10); ctx.textAlign = 'left'; }
  }

  function drawLeak(ctx, w, hh) {
    const st = ctl.state, o = optOf(st), th = Array.from({ length: 40 }, (_, i) => 0.05 * MAS * 10 ** ((i / 39) * 2.3)), cols = { bracewell: '#ffb547', xarray: '#6ad7ff', line: '#9be37a' };
    plot(ctx, w, hh, {
      title: 'Starlight leaking through the null', x: { min: th[0] / MAS, max: th[th.length - 1] / MAS, log: true, label: 'star radius on the sky (mas)' }, y: { min: 1e-12, max: 1e-2, log: true, label: 'leaked fraction' },
      series: once(JSON.stringify(['leak', o.kind, o.B, o.lam]), () => Object.keys(KINDS).map((k) => ({ data: th.map((q) => [q / MAS, Math.max(1e-16, leakage(array(k, o.B), o.lam, q))]).filter((p) => p[1] > 1e-12), color: cols[k], width: k === o.kind ? 2.4 : 1.3, label: t(KINDS[k]) }))),
      vlines: [{ x: L.thStar / MAS, color: 'rgba(255,255,255,0.45)' }], legend: true,
    });
  }

  function drawBand(ctx, w, hh) {
    const st = ctl.state, o = optOf(st), arr = array(o.kind, o.B), ls = Array.from({ length: 60 }, (_, i) => (4 + (14.5 * i) / 59) * 1e-6), Ts = o.Tstar, Rs = o.Rstar * RSUN;
    const Tp = tEq(Ts, Rs, o.a * AU), thS = Rs / (o.dist * PC);
    plot(ctx, w, hh, {
      title: 'Across the band: starlight left and the planet', x: { min: 4, max: 18.5, label: 'wavelength (µm)' }, y: { min: 1e-10, max: 1, log: true, label: 'fraction of the starlight' },
      series: once(JSON.stringify(['band', o.kind, o.B, o.chromatic, o.sigma, o.ea, o.dist, o.Rstar, o.Tstar, o.a]), () => [
        { data: ls.map((l) => [l * 1e6, Math.max(1e-12, leakage(arr, l, thS))]), color: '#ffb547', width: 1.8, label: t('star\'s size') },
        ...(o.chromatic ? [{ data: ls.map((l) => [l * 1e6, Math.max(1e-12, response({ tel: arr.tel }, l, 0, 0, { lam0: 10e-6, chromatic: true }))]), color: '#ff6a5a', width: 1.4, dash: [5, 3], label: t('delay line') }] : []),
        { data: ls.map((l) => [l * 1e6, Math.max(1e-12, instrumentalNull(arr, l, o.sigma, o.ea, 120))]), color: '#c18cff', width: 1.4, label: t('piston and amplitude') },
        { data: ls.map((l) => [l * 1e6, contrast(l, { Ts, Rs, Tp })]), color: '#6ad7ff', width: 2.2, label: t('planet') },
      ]),
      vlines: [{ x: st.lam, color: 'rgba(255,255,255,0.4)' }], legend: true,
    });
  }

  function drawTurn(ctx, w, hh) {
    const st = ctl.state, o = optOf(st), arr = array(o.kind, o.B), opt = { lam0: o.lam0, chromatic: o.chromatic }, chop = !!arr.chop;
    const data = Array.from({ length: 361 }, (_, i) => { const p = (-i * Math.PI) / 180; return [i, response(arr, o.lam, L.thP * Math.cos(p), L.thP * Math.sin(p), opt)]; });
    plot(ctx, w, hh, {
      title: 'The planet\'s signal as the array turns', x: { min: 0, max: 360, label: 'array rotation (°)' }, y: { min: chop ? -1 : 0, max: 1, label: chop ? N_('chopped signal') : N_('planet transmission') },
      series: [{ data, color: '#6ad7ff', width: 2, label: t('planet') }], vlines: [{ x: st.phi, color: 'rgba(255,255,255,0.5)' }], hlines: chop ? [{ y: 0, color: 'rgba(255,255,255,0.25)' }] : [], legend: true,
    });
  }

  update();

  root.append(rule(String.raw`\[N_\star \approx \frac{1}{4}\left(\frac{\pi B\theta_\star}{\lambda}\right)^2\]
<p>A Bracewell pair leaks this share of a star of angular radius \(\theta_\star\). For the Sun seen from 10 pc (\(\theta_\star\) = 0.465 mas), a 10 m baseline and 10 µm light, \(N_\star = 1.3\times10^{-5}\). An Earth there has a contrast of \(8\times10^{-8}\), so even a perfect pair leaves about 150 times more starlight than planet light: the leak is steady and can be calibrated, but its photon noise remains.</p>`,
    String.raw`The formula is for a pair and a small, uniform stellar disc. Arrays of four can null as \(\theta_\star^4\) or \(\theta_\star^6\), and then the instrument's own errors, of the order of \((\delta\phi^2 + \delta a^2)/4\), set the floor: a nanometre of path error at 10 µm already gives about \(2\times10^{-7}\).`));
  root.append(theory('Cancelling a star', String.raw`
<div class="theory-cols"><div>
<h3>Transmission maps</h3>
<p>Telescopes at positions \(\mathbf{r}_k\) receive a plane wave from the direction \(\boldsymbol\theta\) with phases \(2\pi\,\mathbf{r}_k\cdot\boldsymbol\theta/\lambda\). Combined with complex weights \(w_k\), the output is</p>
\[T(\boldsymbol\theta) = \frac{\left|\sum_k w_k\, e^{2\pi i\,\mathbf{r}_k\cdot\boldsymbol\theta/\lambda}\right|^2}{\left(\sum_k |w_k|\right)^2},\]
<p>normalised so that light adding in phase from every telescope gives 1. Weights that sum to zero cancel the star on the axis. For Bracewell's pair, \(w = (1, -1)\) at \(\pm B/2\), \(T = \sin^2(\pi B\theta_x/\lambda)\): the first bright fringe is \(\lambda/2B\) from the star. A line of four with weights \((1, -3, 3, -1)\) gives \(T = \sin^6(\pi B\theta_x/\lambda)\), a far broader and deeper null, in the spirit of the four elements in line of Angel and Woolf; its price is that planets close to the star are cancelled too. The X-array, chosen for LIFE, combines two Bracewell pairs with \(\pm 90^\circ\) and subtracts the two outputs. Anything symmetric about the star, such as its leak, the zodiacal dust around it and many instrumental drifts, cancels in the difference, and the planet stays as an antisymmetric signal.</p>
<h3>Stellar leakage</h3>
<p>A star is not a point. Averaging \(T\) over a uniform disc of angular radius \(\theta_\star\) gives, for the pair, exactly</p>
\[N_\star = \tfrac12\left(1 - \frac{2J_1(k)}{k}\right),\qquad k = \frac{2\pi B\theta_\star}{\lambda},\]
<p>which is \(x^2/4\) for small stars, \(x = \pi B\theta_\star/\lambda\); the line of four leaks \(5x^6/64\) and each X-array output \(x^2/8\). Other arrays are averaged numerically over the disc (16 radii, 48 angles); the chart shows the slopes 2 and 6 on logarithmic axes.</p>
</div><div>
<h3>The instrument's own leak</h3>
<p>If one beam of a pair arrives with a phase error \(\delta\phi\) and a relative amplitude error \(\delta a\), the null is \(|1 - (1-\delta a)e^{i\delta\phi}|^2/4 \approx (\delta\phi^2 + \delta a^2)/4\). On the page each telescope gets a random piston (rms \(\sigma\), so \(\delta\phi = 2\pi\sqrt2\,\sigma/\lambda\) between two of them) and a random amplitude error, and the leak is averaged over 400 seeded draws. For any array whose weights sum to zero, small independent errors \(\phi = 2\pi\sigma/\lambda\) and \(\varepsilon\) per telescope leak \((\phi^2+\varepsilon^2)\sum|w_k|^2/(\sum|w_k|)^2\): \(\tfrac12\) of it for the pair, \(\tfrac{5}{16}\) for the line and \(\tfrac14\) for each X-array output. Lay (2004) showed that what limits a real mission is not this mean leak, which can be calibrated, but its fluctuations, dominated by products of amplitude and phase errors.</p>
<h3>Achromatic phase shifts</h3>
<p>A delay line of half the design wavelength \(\lambda_0\) shifts the phase by \(\pi\lambda_0/\lambda\), exactly π only at \(\lambda_0\). The leak \(\sin^2(\tfrac{\pi}{2}(1 - \lambda_0/\lambda))\) is 15 % at 8 µm for \(\lambda_0\) = 10 µm. Real nullers therefore use achromatic phase shifters (periscopes that flip the field, through-focus passages or dispersive plates).</p>
<h3>Why the mid-infrared</h3>
<p>In thermal emission an Earth at 255 K against a 5772 K Sun has the contrast \((R_\oplus/R_\odot)^2 B_\lambda(255\ \text{K})/B_\lambda(5772\ \text{K})\), about \(10^{-7}\) at 10 µm, compared with about \(10^{-10}\) in visible reflected light. The planet's equilibrium temperature here is \(T_\star\sqrt{R_\star/2a}\,(1-A)^{1/4}\) with Bond albedo \(A = 0.3\).</p>
<h3>Approximations</h3>
<p>Monochromatic, scalar, perfectly matched single-mode beams (no field of view or diffraction pattern of each telescope); a uniform stellar disc; leaks from the star's size, the phase shifter and random errors added as independent terms; blackbody spectra; no zodiacal dust, exozodiacal dust or photon noise.</p>
</div></div>`));
  root.append(references([
    'R. N. Bracewell, “Detecting nonsolar planets by spinning infrared interferometer”, <em>Nature</em> 274, 780–781 (1978).',
    'J. R. P. Angel &amp; N. J. Woolf, “An imaging nulling interferometer to study extrasolar planets”, <em>The Astrophysical Journal</em> 475, 373–379 (1997).',
    'O. P. Lay, “Systematic errors in nulling interferometers”, <em>Applied Optics</em> 43, 6100 (2004).',
    'S. P. Quanz et al., “Large Interferometer For Exoplanets (LIFE). I. Improved exoplanet detection yield estimates for a large mid-infrared space-interferometer mission”, <em>Astronomy &amp; Astrophysics</em> 664, A21 (2022).',
  ]));

  return () => { [sky, lay, leak, band, turn].forEach((x) => x.destroy()); };
}
