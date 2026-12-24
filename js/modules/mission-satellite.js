// Mission: design an Earth-observation satellite camera for a target ground resolution.
import { h, controls, stage, fmt, texNum } from '../lib/ui.js';
import { header, lab, idea, rule, theory, references, liveCalc, missionStep } from '../lib/page.js';
import { MODULES } from '../app.js';
import { designFor } from '../lib/satellite.js';
import { t, localNum } from '../lib/i18n.js';
import { x as expl } from '../lib/explain.js';
import { groundScene, imageFromOrbit } from '../lib/earthobs.js';
import { makeRng } from '../lib/random.js';
import { paint, encode, keyOf, bilinear } from '../lib/pixels.js';

const titleOf = (id) => MODULES.find((m) => m.id === id)?.title || id;
const len = (m) => (m < 1 ? (m * 100).toFixed(0) + ' cm' : m.toPrecision(3) + ' m');

export default function mount(root, meta) {
  root.append(header({ ...meta, domains: ['space'] }));
  root.append(idea(String.raw`<p>Start from what you want to see: cars need pixels of about half a metre on the ground, fields and forests 10 m. Everything else follows. The camera's pixels, magnified by the height of the orbit and divided by the focal length, must match that size; the mirror must be wide enough that diffraction does not blur it; and because the satellite races over the ground, each line of the image gets only a fraction of a millisecond of light.</p>
<p>This mission sizes the telescope, the number of times each line is exposed to collect enough light, and the flood of data the camera produces.</p>`, [
    'Halve the <strong>ground sample distance</strong> from 1 m to 0.5 m: the mirror doubles in width.',
    'Raise the <strong>swath</strong> from 15 to 100 km: the data rate grows nearly sevenfold.',
    'Lower the orbit from 600 to 400 km: a shorter telescope does the same job, but the satellite meets more air drag.',
  ]));

  const ctl = controls({
    gsd: { type: 'range', label: 'Target ground sample distance', min: 0.25, max: 30, log: true, value: 0.5, fmt: (v) => (v < 1 ? (v * 100).toFixed(0) + ' cm' : v.toPrecision(2) + ' m') },
    H: { type: 'range', label: 'Orbit height', min: 400, max: 800, step: 5, value: 600, unit: 'km' },
    p: { type: 'range', label: 'Detector pixel size', min: 3, max: 15, step: 0.1, value: 7, unit: 'µm' },
    Q: { type: 'range', label: 'Optics Q = λf/(Dp) (1 is a common compromise)', min: 0.5, max: 2, step: 0.05, value: 1 },
    snr: { type: 'range', label: 'Required signal-to-noise ratio', min: 20, max: 200, log: true, value: 100, fmt: (v) => Math.round(v) },
    swath: { type: 'range', label: 'Swath width', min: 5, max: 300, log: true, value: 15, unit: 'km' },
  }, () => update());
  const calc = liveCalc('Your satellite');
  const steps = [
    missionStep(1, expl('Focal length'), 'earthobs', titleOf('earthobs')),
    missionStep(2, expl('Mirror'), 'psf', titleOf('psf')),
    missionStep(3, expl('Light: TDI stages'), 'earthobs', titleOf('earthobs')),
    missionStep(4, expl('Data'), null, ''),
  ];
  const view = stage({ aspect: 2.6, label: 'The telescope to scale with a person (1.8 m)', draw: drawScale, minH: 200 });
  const shot = stage({ aspect: 2.45, label: 'Your satellite\'s picture, computed from the design: an 80 × 56 m crossroads', draw: drawShot, minH: 220 });
  root.append(lab([h('div.msteps', {}, ...steps.map((s) => s.el)), shot.el, view.el], [h('div.card', {}, ctl.el), calc.el]));

  // The picture the design gives, with the Earth-observation laboratory's models (js/lib/earthobs.js):
  // the ground at 10 cm, and the same ground blurred by the mirror, integrated over the pixel and one
  // pixel of motion, sampled at the GSD, with photon and read noise for the planned TDI signal.
  const SCENE = groundScene(80, 56, 0.1, makeRng(5).u);
  // the 10 cm ground averaged over 3 × 3 cells for display, so 15 cm lane markings shrink without vanishing
  const REF = (() => { const k = 3, W = Math.floor(SCENE.W / k), H = Math.floor(SCENE.H / k), g = new Float32Array(W * H); for (let y = 0; y < H * k; y++) for (let x = 0; x < W * k; x++) g[Math.floor(y / k) * W + Math.floor(x / k)] += SCENE.g[y * SCENE.W + x] / (k * k); return { g, W, H }; })();
  let SHOT = null;
  function drawShot(ctx, w, hh, st) {
    ctx.fillStyle = '#05060a'; ctx.fillRect(0, 0, w, hh);
    if (!SHOT) return;
    const gap = 14, top = 50, pw = Math.min((w - 3 * gap) / 2, ((hh - top - 10) * 80) / 56), ph = (pw * 56) / 80;
    const panels = [[REF.g, REF.W, REF.H, t('The ground (10 cm)')], [SHOT.img, SHOT.w, SHOT.h, t('From orbit: {gsd} pixels, SNR {snr}', { gsd: len(R.st.gsd), snr: R.snr.toFixed(0) })]];
    panels.forEach(([a, W, H, label], i) => {
      const x0 = gap + i * (pw + gap);
      // the reference is resampled smoothly, the satellite's pixels are shown as squares
      paint(st, { x: x0, y: top, w: pw, h: ph }, (u, v, o) => { const r = i ? a[Math.min(H - 1, (v * H) | 0) * W + Math.min(W - 1, (u * W) | 0)] : bilinear(a, W, H, u * W - 0.5, v * H - 0.5); o[0] = o[1] = o[2] = encode(Math.max(0, r) * 1.6); }, keyOf(SHOT), i);
      ctx.fillStyle = 'rgba(255,255,255,0.85)'; ctx.font = '12px Inter, sans-serif'; ctx.textAlign = 'left';
      ctx.fillText(label, x0, top - 8);
    });
  }

  let R = null;
  function update() {
    const st = ctl.state;
    R = { st, ...designFor({ gsd: st.gsd, H: st.H * 1000, p: st.p * 1e-6, Q: st.Q, snrTarget: st.snr, swathKm: st.swath }) };
    const r = R;
    steps[0].set({
      answer: localNum(len(r.f)),
      why: expl('A {p} µm pixel seen from {H} km covers {gsd} when the focal length is {f}. Folded with a secondary mirror, as in most satellite telescopes, the tube is a few times shorter.', { p: st.p, H: st.H, gsd: len(st.gsd), f: len(r.f) }),
      tex: String.raw`f = \frac{H\,p}{\text{GSD}} = ${texNum(r.f, 3)}\ \text{m}`,
    });
    steps[1].set({
      answer: expl('{D} wide', { D: len(r.D) }),
      why: expl('At Q = {Q} the diffraction blur ({blur} on the ground at 550 nm) matches the pixel; a smaller mirror would make the pixels finer than the detail the optics can deliver. Contrast at the finest recorded pattern: {c} %.', { Q: st.Q.toFixed(2), blur: len(r.diffGround), c: (r.mtf * 100).toFixed(0) }),
      tex: String.raw`D = \frac{\lambda f}{Q\,p} = ${texNum(r.D, 3)}\ \text{m}`,
    });
    steps[2].set({
      answer: r.targetMet ? expl('{N} stages <small>(SNR {snr})</small>', { N: r.N, snr: r.snr.toFixed(0) }) : expl('{N} stages <small>(SNR {snr} of the {need} required: <strong>not reached</strong>)</small>', { N: r.N, snr: r.snr.toFixed(0), need: r.snrTarget }),
      why: expl('The ground moves {v} km/s, so each line gets {t} µs. Exposing each line {N} times as it passes (time-delay integration) collects {e} electrons from a 20 % grey ground under a 45° Sun.', { v: (r.ground / 1000).toFixed(2), t: (r.t * 1e6).toFixed(0), N: r.N, e: fmt(r.e, 3) })
        + (r.targetMet ? '' : ' ' + expl('<strong>The requirement is not met:</strong> even the largest standard sensor, {max} stages, reaches only SNR {snr} of the {need} asked for. A larger mirror (a lower Q), a coarser GSD, a brighter scene or a lower required SNR would close the gap.', { max: r.maxStages, snr: r.snr.toFixed(0), need: r.snrTarget })),
      tex: String.raw`t_\text{line} = \frac{\text{GSD}}{v_g} = ${texNum(r.t * 1e6, 3)}\ \mu\text{s}`,
    });
    steps[3].set({
      answer: localNum(`${(r.dataRate / 1e9).toPrecision(3)} Gbit/s`),
      why: expl('{n} pixels across the swath, {lines} lines per second, 11 bits each: {gb} GB per minute of imaging. Radio downlinks carry roughly 0.1–3 Gbit/s, so images are compressed and stored until the next ground-station pass.', { n: fmt(r.pixelsAcross, 3), lines: fmt(r.lineRate, 3), gb: (r.dataRate * 60 / 8e9).toFixed(1) }),
      tex: String.raw`R = n_\text{px}\cdot\frac{v_g}{\text{GSD}}\cdot b`,
    });
    const v = { v1: len(st.gsd), H: st.H, v3: len(r.D), v4: len(r.f), N: r.N, snr: r.snr.toFixed(0), need: r.snrTarget, v7: (r.dataRate / 1e9).toPrecision(3), swath: st.swath };
    calc.say(r.targetMet
      ? t('For <strong>{v1} pixels from {H} km</strong>: a {v3} mirror, {v4} focal length, {N} TDI stages for SNR {snr}, and {v7} Gbit/s of raw data over a {swath} km swath.', v)
      : t('For <strong>{v1} pixels from {H} km</strong>: a {v3} mirror, {v4} focal length and {v7} Gbit/s of raw data over a {swath} km swath, but <strong>no standard TDI sensor reaches SNR {need}</strong>: {N} stages give {snr}.', v));
    calc.set(String.raw`\begin{aligned}
    f &= ${texNum(r.f, 3)}\ \text{m},\quad D = ${texNum(r.D, 3)}\ \text{m},\quad N = f/D = ${texNum(r.f / r.D, 3)}\\
    \text{lines} &= ${texNum(r.lineRate, 3)}\ \text{s}^{-1}
    \end{aligned}`);
    SHOT = imageFromOrbit(SCENE, { gsd: st.gsd, e: R.e }, { H: st.H * 1000, D: R.D, N: R.N }, makeRng(9).g);
    view.redraw(); shot.redraw();
  }

  function drawScale(ctx, w, hh) {
    ctx.clearRect(0, 0, w, hh);
    if (!R) return;
    const fold = 5, tube = R.f / fold, scale = Math.min((hh - 80) / Math.max(1.8, R.D * 1.2), (w - 200) / Math.max(tube, 1));
    const base = hh - 20, x0 = 60;
    // person
    ctx.strokeStyle = '#9aa1b5'; ctx.lineWidth = 2; const ph = 1.8 * scale, px = 30;
    ctx.beginPath(); ctx.arc(px, base - ph + ph * 0.07, ph * 0.07, 0, 2 * Math.PI); ctx.moveTo(px, base - ph * 0.86); ctx.lineTo(px, base - ph * 0.42); ctx.lineTo(px - ph * 0.1, base); ctx.moveTo(px, base - ph * 0.42); ctx.lineTo(px + ph * 0.1, base); ctx.moveTo(px - ph * 0.15, base - ph * 0.7); ctx.lineTo(px + ph * 0.15, base - ph * 0.7); ctx.stroke();
    // telescope tube (folded by a telephoto factor of 5) with the primary mirror
    const tw = tube * scale, td = R.D * scale;
    ctx.fillStyle = 'rgba(106,215,255,0.12)'; ctx.strokeStyle = '#6ad7ff'; ctx.lineWidth = 1.5;
    ctx.fillRect(x0, base - td - 6, tw, td + 6); ctx.strokeRect(x0, base - td - 6, tw, td + 6);
    ctx.fillStyle = '#ffd27a'; ctx.fillRect(x0 + tw - 4, base - td - 3, 4, td);
    ctx.fillStyle = '#e9ebf3'; ctx.font = '12px Inter, sans-serif'; ctx.textAlign = 'left';
    ctx.fillText(t('mirror {v1} · tube about {v2} (focal length {v3} folded ×{fold})', { v1: len(R.D), v2: len(tube), v3: len(R.f), fold }), x0, Math.max(14, base - td - 14));
  }

  update();

  root.append(rule(String.raw`\[f = \frac{H\,p}{\text{GSD}},\qquad D = \frac{\lambda f}{Q\,p} \approx \frac{\lambda H}{Q\,\text{GSD}}\]
<p>The mirror needed for a ground resolution depends only on the height and the wavelength: \(D \approx 0.55\,\mu\text{m}\times 600\,\text{km}/0.5\,\text{m} = 0.66\) m at Q = 1 for 50 cm pixels. Halving the pixel on the ground doubles the mirror and, at fixed pixel size, the focal length; satellite mass and cost grow faster still, which is why sub-30 cm imagery needs mirrors of a metre or more.</p>`,
    String.raw`These are nadir values for a diffraction-limited telescope in the visible. Looking sideways stretches the ground pixel, the atmosphere and pointing jitter blur it further, and real designs trade Q, aperture and TDI against mass, power and downlink capacity.`));

  root.append(theory('How the design is computed', String.raw`
<div class="theory-cols"><div>
<h3>Optics</h3>
<p>The focal length follows from GSD \(= Hp/f\), the aperture from \(Q = \lambda f/(Dp)\) at 550 nm. \(Q = 2\) samples the optical cut-off at the detector's Nyquist frequency; most Earth-observation systems choose \(Q \approx 1\), trading some aliasing for more light and contrast. The MTF shown is the diffraction-limited circular aperture times the pixel-aperture and one-pixel smear MTFs at Nyquist, as in the Earth-observation laboratory.</p>
</div><div>
<h3>Light and data</h3>
<p>Each line integrates for \(\text{GSD}/v_g\). The signal uses the laboratory's model of sunlit Lambertian ground (reflectance 0.2, Sun at 45°, two-way transmission 0.75) in a 300 nm panchromatic band, with throughput × quantum efficiency 0.4 and 2 e⁻ of read noise per stage; the number of TDI stages is the smallest standard count (1 to 256) reaching the required SNR. If none reaches it, the plan shows the 256-stage result as a best effort and says that the requirement is not met. The raw data rate is pixels across × line rate × 11 bits, before compression.</p>
</div></div>`));
  root.append(references([
    'J. R. Schott, <i>Remote Sensing: The Image Chain Approach</i>, 2nd ed., Oxford University Press (2007).',
    'R. D. Fiete, "Image quality and λFN/p for remote sensing systems", Optical Engineering 38, 1229 (1999).',
    'W. J. Larson and J. R. Wertz (eds.), <i>Space Mission Analysis and Design</i>, 3rd ed., Microcosm (1999).',
  ]));
  return () => [shot, view].forEach((s) => s.destroy());
}
