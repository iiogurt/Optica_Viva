// Dust on the sensor and on the lens: Fresnel shadows of particles on the cover glass, averaged over
// the cone of light the lens delivers; why dust shows at f/16 and hides at f/2.8.
import { h, controls, stage, readouts, fmt, texNum } from '../lib/ui.js';
import { header, lab, idea, rule, theory, references, liveCalc } from '../lib/page.js';
import { plot } from '../lib/plot.js';
import { paint, encode } from '../lib/pixels.js';
import { latest } from '../lib/compute.js';
import { wait } from '../lib/budget.js';
import { coneRadius, frontLoss } from '../lib/dust.js';
import { t, N_ } from '../lib/i18n.js';

const RS = [10e-6, 25e-6, 50e-6, 100e-6]; // particle radii (diameters 20, 50, 100, 200 µm)
const COLS = ['#6aa8ff', '#7fd68f', '#ffb547', '#ff6a5a'];
// where the particles sit on the sensor crop (fractions of its width and height)
const POS = [[0.16, 0.4], [0.38, 0.62], [0.62, 0.38], [0.84, 0.6]];

export default function mount(root, meta) {
  root.append(header({ ...meta, domains: ['photo', 'space'] }));
  root.append(idea(String.raw`<p>Specks of dust settle on the thin glass that covers a camera's sensor. They sit a millimetre or so above the pixels, so they do not appear sharp: each pixel sees the lens through a cone of light, and a speck blocks only part of that cone. With the lens wide open the cone is wide and the speck blocks almost nothing; stopped down to f/16 the cone is narrow, and the same speck casts a small dark spot. That is why dust shows in pictures of a clear sky taken at small apertures. Dust on the front of the lens is far from the sensor and only dims the whole picture by a tiny amount.</p>`, [
    'Stop down from <strong>f/2.8</strong> to <strong>f/22</strong>: which specks appear first?',
    'Make the cover glass <strong>thicker</strong>: do the spots grow or shrink, and do they get darker or lighter?',
  ]));

  const ctl = controls({
    N: { type: 'range', label: 'Aperture (f-number)', min: 1.4, max: 32, log: true, value: 16, fmt: (v) => `f/${fmt(v, 2)}` },
    hmm: { type: 'range', label: 'Height of the dust above the pixels (glass)', min: 0.3, max: 4, step: 0.05, value: 1.5, unit: 'mm' },
    diff: { type: 'toggle', label: 'Include diffraction', value: true },
    f: { type: 'range', label: 'Focal length (for dust on the front lens)', min: 14, max: 300, log: true, value: 50, fmt: (v) => `${Math.round(v)} mm` },
  }, () => update());
  const ro = h('div'), calc = liveCalc();
  const photo = stage({ aspect: 1.6, label: 'Clear sky on the sensor (2 mm wide), specks of 0.02 to 0.2 mm on the cover glass', draw: drawPhoto, minH: 230 });
  const prof = stage({ aspect: 1.5, label: '', name: 'Light reaching the pixels beside a speck', draw: drawProf, cls: 'plain', minH: 210 });
  const depth = stage({ aspect: 1.5, label: '', name: 'How dark the spots get (geometric)', draw: drawDepth, cls: 'plain', minH: 210 });
  const note = h('p.note', {}, t('Computing the shadows…'));
  const card = (s) => h('div.card', { style: { padding: '6px' } }, s.el);
  root.append(lab([photo.el, note, h('div.grid-2', {}, card(prof), card(depth))], [h('div.card', {}, ctl.el), h('div.card', {}, ro), calc.el]));

  const job = latest('dust');
  let R = null, key = '', timer = 0;
  function update() {
    const st = ctl.state, hm = st.hmm * 1e-3, rc = coneRadius(hm, st.N), p = { rs: RS, h: hm, N: st.N, diffraction: st.diff }, k = JSON.stringify(p);
    words(st, hm, rc);
    [depth].forEach((x) => x.redraw());
    if (k === key) return;
    key = k;
    clearTimeout(timer);
    timer = setTimeout(() => {
      note.textContent = t('Computing the shadows…');
      job('dust', p).then((r) => {
        R = { ...r, key: k };
        note.textContent = t('Each speck\'s Fresnel shadow, computed for every direction of the cone of light ({n} directions) and for five wavelengths from 450 to 650 nm, then averaged.', { n: 700 });
        words(ctl.state, ctl.state.hmm * 1e-3, coneRadius(ctl.state.hmm * 1e-3, ctl.state.N));
        [photo, prof, depth].forEach((x) => x.redraw());
      }, (e) => console.error(e));
    }, R ? wait('dust', 200) : 0);
  }

  function words(st, hm, rc) {
    const mins = R && R.key === key ? R.T.map((T) => Math.min(...T)) : null, loss = frontLoss(25e-6, st.f * 1e-3, st.N);
    ro.replaceChildren(readouts([
      ['Cone of light at the dust\'s height (diameter)', `${fmt(2 * rc * 1e6, 3)} µm`],
      ['Light blocked at each spot\'s centre (20, 50, 100, 200 µm)', mins ? mins.map((m) => `${fmt(100 * (1 - m), 2)} %`).join(', ') : '…'],
      ['Spot diameter (200 µm speck)', `${fmt((2 * RS[3] + 2 * rc) * 1e6, 3)} µm`],
      ['A 50 µm speck on the front lens dims the picture by', `${fmt(100 * loss, 2)} %`],
    ]));
    const g = RS.map((r) => Math.min(1, (r * r) / (rc * rc)));
    calc.say(t('At f/{N} the cone of light is <strong>{c} µm</strong> wide where the dust sits, so a 50 µm speck blocks about <strong>{d} %</strong> of it at the centre of its spot. The same speck on the front lens would take away <strong>{l} %</strong> of the light, spread over the whole picture.', { N: fmt(st.N, 2), c: fmt(2 * rc * 1e6, 3), d: fmt(100 * g[1], 2), l: fmt(100 * loss, 2) }));
    calc.set(String.raw`\begin{aligned}
    \rho_c &= h\tan\!\Big(\arcsin\frac{1}{2nN}\Big)\\
      &= ${texNum(rc * 1e6, 3)}\ \mu\text{m}\\
    1 - T_\text{min} &\approx \frac{r^2}{\rho_c^2} = ${texNum(100 * g[1], 3)}\ \%\quad(r = 25\ \mu\text{m})\\
    \frac{A_\text{dust}}{A_\text{pupil}} &= \frac{r^2}{(f/2N)^2} = ${texNum(100 * loss, 2)}\ \%
    \end{aligned}`);
  }

  function drawPhoto(ctx, w, hh) {
    ctx.fillStyle = '#000'; ctx.fillRect(0, 0, w, hh);
    if (!R) return;
    const W = 2e-3, H = (W * hh) / w, { xs, T } = R, dx = xs[1] - xs[0], top = 0;
    const look = (k, d) => { const u = d / dx; if (u >= xs.length - 1) return 1; const i = u | 0, f = u - i; return T[k][i] + (T[k][i + 1] - T[k][i]) * f; };
    paint(photo, { x: 0, y: top, w, h: hh }, (u, v, o) => {
      const x = u * W, y = v * H;
      let tr = 1;
      for (let k = 0; k < RS.length; k++) tr *= look(k, Math.hypot(x - POS[k][0] * W, y - POS[k][1] * H));
      // a clear sky, a little brighter towards the top
      const sky = [0.28 + 0.1 * (1 - v), 0.48 + 0.1 * (1 - v), 0.85];
      o[0] = encode(sky[0] * tr); o[1] = encode(sky[1] * tr); o[2] = encode(sky[2] * tr);
    }, `${R.key}|${w}|${hh}`);
    ctx.fillStyle = 'rgba(255,255,255,0.85)'; ctx.font = '10.5px "JetBrains Mono", monospace';
    ['20', '50', '100', '200'].forEach((s, k) => ctx.fillText(`${s} µm`, POS[k][0] * w - 18, POS[k][1] * hh + 44));
    ctx.fillRect(10, hh - 14, w / 4, 2); ctx.fillText('0.5 mm', 10, hh - 20);
  }

  function drawProf(ctx, w, hh) {
    const title = N_('Light reaching the pixels beside a speck'), x = { min: 0, max: 300, label: N_('distance from the spot\'s centre (µm)') }, y = { min: 0, max: 1.1, label: N_('light reaching the pixel') };
    if (!R) { plot(ctx, w, hh, { title, x, y, series: [] }); return; }
    const { xs, T, G } = R, xm = Math.min(Math.max(...xs) * 1e6, 600);
    plot(ctx, w, hh, {
      title, x: { ...x, max: xm }, y,
      series: [...RS.map((r, k) => ({ data: xs.map((v, i) => [v * 1e6, T[k][i]]), color: COLS[k], width: 2, label: `${Math.round(2 * r * 1e6)} µm` })), ...RS.map((r, k) => ({ data: xs.map((v, i) => [v * 1e6, G[k][i]]), color: COLS[k], width: 1, dash: [4, 3] }))],
      hlines: [{ y: 1, color: 'rgba(255,255,255,0.3)' }], legend: true,
    });
  }

  function drawDepth(ctx, w, hh) {
    const st = ctl.state, hm = st.hmm * 1e-3, Ns = Array.from({ length: 80 }, (_, i) => 1.4 * (32 / 1.4) ** (i / 79));
    plot(ctx, w, hh, {
      title: 'How dark the spots get (geometric)', x: { min: 1.4, max: 32, log: true, label: 'f-number' }, y: { min: 0.001, max: 1, log: true, label: 'light blocked at the centre' },
      series: RS.map((r, k) => ({ data: Ns.map((N) => [N, Math.max(0.001, Math.min(1, (r * r) / coneRadius(hm, N) ** 2))]), color: COLS[k], width: 2, label: `${Math.round(2 * r * 1e6)} µm` })),
      vlines: [{ x: st.N, color: 'rgba(255,255,255,0.5)' }], hlines: [{ y: 0.02, color: 'rgba(255,255,255,0.3)' }], legend: true,
    });
  }

  update();

  root.append(rule(String.raw`\[1 - T_\text{min} \approx \left(\frac{r}{\rho_c}\right)^2,\qquad \rho_c \approx \frac{h}{2nN}\]
<p>A speck of radius \(r\) a height \(h\) above the pixels, in glass of index \(n\), blocks the share \((r/\rho_c)^2\) of the cone of light, whose radius there is \(h/2nN\). With 1.5 mm of glass at f/16 the cone is 62 µm across: a 50 µm speck darkens the centre of its spot by about 64 %, a clearly visible blemish, while at f/2.8 (a cone of 360 µm) the same speck darkens it by 2 %, about the limit of what shows on a smooth sky.</p>`,
    String.raw`Geometric: when the cone is narrower than the speck the rule says the centre is black, but diffraction fills it partly (specks are not much larger than the Fresnel scale \(\sqrt{\lambda h/n}\), about 23 µm here), and near \(r \approx \rho_c\) diffraction changes the depth by several per cent either way. The rule ignores the lens's chief-ray angle, which shifts the spots sideways towards the corners of the frame.`));
  root.append(theory('Shadows from a little way off', String.raw`
<div class="theory-cols"><div>
<h3>The cone of light</h3>
<p>A pixel receives light from the whole exit pupil: a cone of half-angle \(u\) with \(\sin u = 1/2N\) in air, and \(\sin u' = 1/2nN\) inside the cover glass. At the height \(h\) of a speck the cone is a disc of radius \(\rho_c = h\tan u'\). Geometrically the speck blocks the overlap of the two discs, so the pixel straight below loses \((r/\rho_c)^2\) of its light (or all of it when \(r > \rho_c\)), and the spot's diameter is \(2(r + \rho_c)\). Whatever the aperture, the light missing from the whole spot adds up to the speck's own area: stopping down concentrates the same loss into a smaller, darker spot.</p>
<h3>Diffraction</h3>
<p>A speck of 20 µm is not much larger than the Fresnel scale \(\sqrt{\lambda h/n}\) at a millimetre's distance, so its shadow is a Fresnel pattern rather than a sharp disc. By Babinet's principle the field behind an opaque disc is the unobstructed wave minus the field of a disc-shaped aperture,</p>
\[U(\rho) = 1 - \frac{2\pi}{i\lambda h}\,e^{i\pi\rho^2/\lambda h}\int_0^r e^{i\pi s^2/\lambda h}J_0\!\Big(\frac{2\pi s\rho}{\lambda h}\Big)s\,ds,\]
<p>with \(\lambda\) the wavelength in the glass; on the axis \(|U|^2 = 1\) exactly, the Poisson–Arago spot. The page computes this pattern for five wavelengths and averages it over 700 directions of the cone (each direction shifts it by \(h\tan\) of its angle). The averaging washes out the rings, but the depth of the spot changes: when the speck is wider than the cone, diffracted light fills its geometrically black core (a 50 µm speck at f/22 through 1.5 mm keeps about 20 % of the light at its centre), and when the cone is a little wider than the speck the spot can come out somewhat darker than the geometric estimate (29 % against 36 % of the light at f/16). The light missing in total stays the speck's area.</p>
</div><div>
<h3>Dust on the front lens</h3>
<p>A speck on the front element is in the beam of every point of the picture, but it covers only \(A_\text{dust}/A_\text{pupil}\) of it: a 50 µm grain in the 25 mm pupil of a 50 mm f/2 lens takes away 0.0004 % of the light, evenly. Front-lens dust and scratches matter only by scattering light from bright sources into the picture, which adds veiling glare (see the lens-hood and flare laboratories); they never show as spots.</p>
<h3>Approximations</h3>
<p>Opaque round specks; a uniform cone of light (no vignetting, the exit pupil far away compared with \(h\)); light arriving along the axis (no chief-ray angle); scalar Fresnel diffraction; a sensor that records intensity directly, without microlenses or pixel size.</p>
</div></div>`));
  root.append(references([
    'M. Born &amp; E. Wolf, <i>Principles of Optics</i>, 7th ed., Cambridge University Press (1999), ch. 8: Fresnel diffraction and Babinet\'s principle.',
    'J. W. Goodman, <i>Introduction to Fourier Optics</i>, 4th ed., W. H. Freeman (2017): Fresnel diffraction.',
  ]));

  return () => { clearTimeout(timer); [photo, prof, depth].forEach((x) => x.destroy()); };
}
