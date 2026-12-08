// The green flash: sunlight refracted through the whole atmosphere, wavelength by wavelength, with
// extinction along every ray; the setting Sun drawn as it would look through a telescope.
import { h, controls, stage, readouts, fmt, texNum } from '../lib/ui.js';
import { header, lab, idea, rule, theory, references, liveCalc } from '../lib/page.js';
import { plot } from '../lib/plot.js';
import { paint, encode } from '../lib/pixels.js';
import { latest } from '../lib/compute.js';
import { wait } from '../lib/budget.js';
import { sunsetImage, bennett, SUN_R, ARCMIN, ARCSEC, LAMS } from '../lib/greenflash.js';
import { airRefractivityPT } from '../lib/adc.js';
import { t, N_ } from '../lib/i18n.js';

const RATE = 15 * ARCSEC; // the Sun's hour angle advances 15″ per second
const SLOW = 0.25; // the player runs at a quarter of real time
const I540 = LAMS.indexOf(540);

export default function mount(root, meta) {
  root.append(header({ ...meta, domains: ['photo', 'space'] }));
  root.append(idea(String.raw`<p>Watch the last moment of a sunset over the sea through binoculars, and the final sliver of the Sun may turn green for a second. Air bends light, most of all near the horizon, where the light crosses the most air. It bends green light slightly more than red, so the Sun's green image sits a tiny bit higher than its red one and sets a moment later. Blue light would sit higher still, but the long path through the air scatters it away. Layers of warm or cold air near the water can stretch that green sliver, making the flash easier to see.</p>`, [
    'Press <strong>Play the last seconds</strong> (slowed down four times): what colour is the very last light?',
    'Make the <strong>haze</strong> much thicker: does the flash survive?',
    'Add a <strong>warm layer</strong> 30 m up: does the flash last longer?',
  ]));

  const ctl = controls({
    hs: { type: 'heading', label: 'Sun and observer' },
    s: { type: 'range', label: 'Sun\'s centre (true elevation)', min: -80, max: 10, step: 0.05, value: -55.45, fmt: (v) => `${fmt(v, 3)}′` },
    z0: { type: 'range', label: 'Eye height above the sea', min: 1, max: 100, log: true, value: 10, fmt: (v) => `${fmt(v, 2)} m` },
    lat: { type: 'range', label: 'Latitude (sets the Sun\'s speed)', min: 0, max: 65, step: 1, value: 30, unit: '°' },
    view: { type: 'range', label: 'Picture height', min: 2, max: 45, log: true, value: 4, fmt: (v) => `${fmt(v, 2)}′` },
    ha: { type: 'heading', label: 'Air' },
    dT: { type: 'range', label: 'Sea warmer than the air by', min: -3, max: 6, step: 0.1, value: 0, unit: 'K' },
    dI: { type: 'range', label: 'Warm layer above (inversion)', min: 0, max: 5, step: 0.1, value: 0, unit: 'K' },
    zi: { type: 'range', label: 'Height of the warm layer', min: 5, max: 100, log: true, value: 30, fmt: (v) => `${fmt(v, 2)} m` },
    aod: { type: 'range', label: 'Haze (aerosol optical depth)', min: 0.02, max: 0.5, log: true, value: 0.1, fmt: (v) => fmt(v, 2) },
  }, () => update());
  const ro = h('div'), calc = liveCalc();
  const pic = stage({ aspect: 4 / 3, label: 'The setting Sun as seen through a telescope, exposure following the eye', draw: drawPic, minH: 260 });
  const strip = stage({ aspect: 6, label: 'Colour of the last light, second by second (right: the last light)', draw: drawStrip, minH: 90 });
  const lum = stage({ aspect: 2.4, label: '', draw: drawLum, cls: 'plain', minH: 190 });
  const sep = stage({ aspect: 1.5, label: '', draw: drawSep, cls: 'plain', minH: 210 });
  const tmp = stage({ aspect: 1.5, label: '', draw: drawTemp, cls: 'plain', minH: 210 });
  const note = h('p.note', {}, t('Tracing rays through the atmosphere…'));
  const play = h('button.btn', { type: 'button', onclick: () => playLast() }, t('Play the last seconds (¼ speed)'));
  const jump = h('button.btn', { type: 'button', onclick: () => { if (D && D.flash.i0 >= 0) { stopPlay(); ctl.set.s(+(D.tl[D.flash.i0].s / ARCMIN).toFixed(2)); update(); } } }, t('Go to the flash'));
  const card = (s) => h('div.card', { style: { padding: '6px' } }, s.el);
  root.append(lab([pic.el, h('div.btn-row', { style: { display: 'flex', gap: '8px', flexWrap: 'wrap' } }, play, jump), note, strip.el, card(lum), h('div.grid-2', {}, card(sep), card(tmp))], [h('div.card', {}, ctl.el), h('div.card', {}, ro), calc.el]));

  const job = latest('greenFlash');
  let D = null, key = '', timer = 0, raf = 0;
  const atmOf = (st) => ({ Ta: 15, dT: st.dT, h: 1.5, dI: st.dI, zi: st.zi, wi: 2 });
  const rateOf = (st) => RATE * Math.cos((st.lat * Math.PI) / 180);

  function update() {
    const st = ctl.state, p = { atm: atmOf(st), z0: st.z0, aod: st.aod }, k = JSON.stringify(p);
    if (D) words(st);
    [pic, strip, lum, sep, tmp].forEach((x) => x.redraw());
    if (k === key) return;
    key = k;
    clearTimeout(timer);
    timer = setTimeout(() => {
      note.textContent = t('Tracing rays through the atmosphere…');
      job('greenFlash', p).then((r) => {
        D = { ...r, key: k };
        note.textContent = t('{n} rays traced from the eye to space at three wavelengths (other colours interpolated), each with the extinction along its own path; the picture uses 16 wavelengths from 400 to 700 nm.', { n: r.as.length * 3 });
        words(ctl.state);
        [pic, strip, lum, sep, tmp].forEach((x) => x.redraw());
      }, (e) => console.error(e));
    }, D ? wait('greenFlash', 250) : 0);
  }

  function stopPlay() { cancelAnimationFrame(raf); raf = 0; }
  function playLast() {
    if (!D) return;
    stopPlay();
    const st = ctl.state, last = D.tl[D.flash.i1 >= 0 ? D.flash.i1 : D.tl.length - 1].s, v = rateOf(st), start = last + 8 * v, end = last - 1.5 * v, t0 = performance.now();
    const step = () => {
      const s = start - ((performance.now() - t0) / 1000) * v * SLOW;
      ctl.set.s(+(s / ARCMIN).toFixed(3));
      // only the picture and the strip while playing; readouts, equations and the chart at the end
      pic.redraw(); strip.redraw();
      if (s > end) raf = requestAnimationFrame(step); else { raf = 0; words(ctl.state); [pic, lum].forEach((x) => x.redraw()); }
    };
    raf = requestAnimationFrame(step);
  }

  function words(st) {
    const v = rateOf(st), F = D.flash, dur = F.ds / v, sep0 = D.curve.length ? (D.curve[0][2] - D.curve[0][1]) / ARCSEC : 0, R0 = D.curve.length ? D.curve[0][2] / ARCMIN : 0;
    const first = R0 * 60 * ((airRefractivityPT(530) - airRefractivityPT(650)) / airRefractivityPT(590)); // the rule, in arcseconds
    const lastS = D.tl.reduce((acc, q) => (q.Y > 1e-14 ? q.s : acc), D.tl[0].s);
    ro.replaceChildren(readouts([
      ['Sea horizon below the eye level', `${fmt(D.dip / ARCMIN, 3)}′`],
      ['Refraction at the horizon (green)', `${fmt(R0, 3)}′`],
      ['Green image above the red one', `${fmt(sep0, 3)}″`],
      ['The Sun sinks by', `${fmt(v / ARCSEC, 3)}″/s`],
      ['Green last light', F.i0 >= 0 ? `${fmt(F.ds / ARCSEC, 3)}″ = ${fmt(dur, 2)} s` : t('none')],
      ['Time to the last light', `${fmt(Math.max(0, (st.s * ARCMIN - lastS) / v), 3)} s`],
    ]));
    calc.say(t('At the horizon the air lifts the Sun by <strong>{r}′</strong>, and its green image <strong>{d}″</strong> more than its red one. Sinking at {v}″ per second, the Sun shows green last light for <strong>{t} s</strong>.', { r: fmt(R0, 3), d: fmt(sep0, 3), v: fmt(v / ARCSEC, 3), t: fmt(dur, 2) }));
    calc.set(String.raw`\begin{aligned}
    R_\text{horizon} &= ${texNum(R0, 3)}'\quad(\text{Bennett: } ${texNum(bennett(0), 3)}')\\
    \Delta R &\approx R\,\frac{\Delta(n-1)}{n-1} = ${texNum(first, 3)}''\quad(\text{traced: } ${texNum(sep0, 3)}'')\\
    \dot h &= 15''\,\text{s}^{-1}\cos\varphi = ${texNum(v / ARCSEC, 3)}''\,\text{s}^{-1}\\
    t_\text{flash} &= ${texNum(F.ds / ARCSEC, 3)}''/\dot h = ${texNum(dur, 2)}\ \text{s}
    \end{aligned}`);
  }

  const W0 = 320, H0 = 240;
  let IMG = null, imgKey = '';
  function frame(st) {
    const s = st.s * ARCMIN, V = st.view * ARCMIN, R = D.rows, as = D.as, W = raf ? 128 : W0, H = raf ? 96 : H0; // small while playing
    // the window: the highest row that shows the Sun (in green) 30 % below the top, and the horizon
    // in view where that fits (with a mirage the last light can be well above the sea horizon)
    let up = null;
    for (let i = 0; i < R.length; i++) if (R[i] && Math.abs(R[i].t[I540] - s) < SUN_R) up = as[i];
    const top = Math.max(D.hz + 0.65 * V, (up ?? D.hz) + 0.3 * V), k = `${D.key}|${st.s}|${st.view}|${W}`;
    if (k !== imgKey) { IMG = { ...sunsetImage(R, as, { s, e0: top - V, e1: top, halfAz: (V * W) / H / 2, W, H }), e0: top - V, e1: top }; imgKey = k; }
    return IMG;
  }
  function drawPic(ctx, w, hh) {
    ctx.fillStyle = '#000'; ctx.fillRect(0, 0, w, hh);
    if (!D) return;
    const st = ctl.state, F = frame(st), { img, sea, W, H } = F;
    // exposure: the brightest channel anywhere at full scale (the eye adapting to the dimmed Sun)
    let top = 0, lum = 0;
    for (let i = 0; i < W * H; i++) { const m = Math.max(img[3 * i], img[3 * i + 1], img[3 * i + 2]); if (m > top) top = m; const y = 0.2126 * img[3 * i] + 0.7152 * img[3 * i + 1] + 0.0722 * img[3 * i + 2]; if (y > lum) lum = y; }
    const g = top > 0 ? 1 / top : 0, r = { x: 0, y: 0, w, h: hh };
    if (raf) {
      // playing: the small picture into an image, scaled by the canvas (fast)
      const id = new ImageData(W, H);
      for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
        const q = 3 * (j * W + i), o = 4 * (j * W + i);
        if (sea[j]) { id.data[o] = 8; id.data[o + 1] = 13; id.data[o + 2] = 20; } else { id.data[o] = 255 * encode(Math.max(0, img[q] * g) + 0.004); id.data[o + 1] = 255 * encode(Math.max(0, img[q + 1] * g) + 0.006); id.data[o + 2] = 255 * encode(Math.max(0, img[q + 2] * g) + 0.012); }
        id.data[o + 3] = 255;
      }
      const off = document.createElement('canvas'); off.width = W; off.height = H; off.getContext('2d').putImageData(id, 0, 0);
      ctx.imageSmoothingEnabled = true; ctx.drawImage(off, 0, 0, w, hh);
    } else paint(pic, r, (u, v, o) => {
      // bilinear between the samples; rows whose rays meet the sea are drawn as water
      const fx = u * W - 0.5, fy = v * H - 0.5, x0 = Math.max(0, Math.min(W - 2, Math.floor(fx))), y0 = Math.max(0, Math.min(H - 2, Math.floor(fy))), ax = Math.min(1, Math.max(0, fx - x0)), ay = Math.min(1, Math.max(0, fy - y0));
      if (sea[Math.min(H - 1, Math.max(0, Math.round(fy)))]) { o[0] = 0.03; o[1] = 0.05; o[2] = 0.08; return; }
      const add = [0.004, 0.006, 0.012];
      for (let c = 0; c < 3; c++) {
        const a = img[3 * (y0 * W + x0) + c], b = img[3 * (y0 * W + x0 + 1) + c], d = img[3 * ((y0 + 1) * W + x0) + c], e = img[3 * ((y0 + 1) * W + x0 + 1) + c];
        o[c] = encode(Math.max(0, ((a * (1 - ax) + b * ax) * (1 - ay) + (d * (1 - ax) + e * ax) * ay) * g) + add[c]);
      }
    }, `${imgKey}`);
    ctx.fillStyle = 'rgba(255,255,255,0.85)'; ctx.font = '10.5px "JetBrains Mono", monospace';
    const bar = st.view > 20 ? 5 : st.view > 8 ? 2 : st.view > 3 ? 1 : 0.5, px = (bar / st.view) * hh;
    ctx.fillRect(12, hh - 16, px, 2); ctx.fillText(`${bar}′`, 12, hh - 22);
    ctx.fillText(lum > 0 ? t('brightest point: {b} of the Sun above the air', { b: fmt(lum, 2) }) : t('the Sun has set'), 12, 34);
  }

  // the last seconds: each column the colour of the remaining light, normalised to its brightest channel
  function drawStrip(ctx, w, hh) {
    ctx.fillStyle = '#000'; ctx.fillRect(0, 0, w, hh);
    if (!D) return;
    const st = ctl.state, v = rateOf(st), tl = D.tl.filter((q) => q.Y > 1e-14), last = tl[tl.length - 1].s, span = 8, y0 = 22, y1 = hh - 18;
    const X = (s) => 6 + ((span - (s - last) / v) / (span + 1)) * (w - 12);
    for (let i = 0; i < tl.length; i++) {
      const q = tl[i], x0 = X(q.s), x1 = i + 1 < tl.length ? X(tl[i + 1].s) : x0 + 2;
      if (x1 < 6) continue;
      // the colour at full strength, dimmed with the logarithm of the brightness (10⁻¹⁴ … 10⁻⁸)
      const m = Math.max(...q.rgb, 1e-30), dim = Math.min(1, Math.max(0.12, (Math.log10(q.Y) + 14) / 6)), c = q.rgb.map((c) => Math.round(255 * encode(dim * Math.max(0, c / m))));
      ctx.fillStyle = `rgb(${c[0]},${c[1]},${c[2]})`; ctx.fillRect(Math.max(6, x0), y0, Math.max(1, x1 - x0 + 0.5), y1 - y0);
    }
    ctx.strokeStyle = 'rgba(255,255,255,0.8)'; const xs = X(st.s * ARCMIN); ctx.beginPath(); ctx.moveTo(xs, y0 - 4); ctx.lineTo(xs, y1 + 4); ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.75)'; ctx.font = '10.5px "JetBrains Mono", monospace';
    for (let k = -span; k <= 1; k += 2) ctx.fillText(`${k} s`, X(last - k * v) - 8, hh - 4);
  }

  function drawLum(ctx, w, hh) {
    const title = N_('Brightness of what is left of the Sun'), x = { min: -60, max: 2, label: N_('seconds to the last light') }, y = { min: 1e-14, max: 1e-4, log: true, label: N_('relative to the Sun above the air') };
    if (!D) { plot(ctx, w, hh, { title, x, y, series: [] }); return; }
    const st = ctl.state, v = rateOf(st), tl = D.tl.filter((q) => q.Y > 1e-14), last = tl[tl.length - 1].s, tt = (s) => (last - s) / v;
    const chan = (c, col, lab) => ({ data: tl.map((q) => [tt(q.s), Math.max(1e-15, q.rgb[c])]).filter((p) => p[0] >= -60), color: col, width: 1.6, label: t(lab) });
    plot(ctx, w, hh, { title, x, y, series: [chan(0, '#ff6a5a', N_('red')), chan(1, '#7fd68f', N_('green')), chan(2, '#6aa8ff', N_('blue'))], vlines: [{ x: tt(st.s * ARCMIN), color: 'rgba(255,255,255,0.5)' }], legend: true });
  }

  function drawSep(ctx, w, hh) {
    const title = N_('How far each colour sits above red'), x = { min: -10, max: 72, label: N_('apparent elevation (′)') }, y = { min: 0, max: 40, label: N_('arcseconds') };
    if (!D) { plot(ctx, w, hh, { title, x, y, series: [] }); return; }
    const c = D.curve.map((q) => [q[0] / ARCMIN, (q[2] - q[1]) / ARCSEC, (q[3] - q[1]) / ARCSEC]);
    plot(ctx, w, hh, { title, x, y, series: [{ data: c.map((q) => [q[0], q[1]]), color: '#7fd68f', width: 2, label: t('green (530 nm)') }, { data: c.map((q) => [q[0], q[2]]), color: '#6aa8ff', width: 2, label: t('blue (450 nm)') }], vlines: [{ x: D.hz / ARCMIN, color: 'rgba(255,255,255,0.4)' }], legend: true });
  }

  function drawTemp(ctx, w, hh) {
    const title = N_('Air temperature near the sea'), x = { min: 8, max: 22, label: N_('temperature (°C)') }, y = { min: 0, max: 200, label: N_('height (m)') };
    if (!D) { plot(ctx, w, hh, { title, x, y, series: [] }); return; }
    const st = ctl.state;
    plot(ctx, w, hh, { title, x, y, series: [{ data: D.temp, color: '#ffb547', width: 2, label: t('temperature') }], hlines: [{ y: st.z0, color: 'rgba(106,215,255,0.6)' }], legend: true });
  }

  update();

  root.append(rule(String.raw`\[\Delta R \approx R\,\frac{\Delta(n-1)}{n-1}\]
<p>At the horizon the air lifts the Sun by about 34′; green light (530 nm) is refracted about 0.7 % more than red (650 nm), which stacks the green image about 15″ above the red (traced: 15.4″ for an eye 10 m above the sea). The Sun sinks 15″ per second at the equator (13″ at latitude 30°), so a bare green rim lasts about one second.</p>`,
    String.raw`The formula assumes ordinary refraction, proportional to n − 1. Near the horizon, layers of warm or cold air change the refraction itself, and mirages can magnify the rim several times; the extinction of blue light depends on the haze. A rim of 15″ is also too thin to see without magnification unless a mirage stretches it.`));
  root.append(theory('Sunlight bent by the whole atmosphere', String.raw`
<div class="theory-cols"><div>
<h3>Rays through a layered atmosphere</h3>
<p>The air is taken as spherically stratified: its index \(n\) depends only on the height \(z\). A ray leaving the eye at apparent elevation \(a\) is followed by fourth-order Runge–Kutta in its arc length \(s\), with geocentric angle \(\phi\) and local elevation \(\psi\):</p>
\[\frac{dz}{ds} = \sin\psi,\quad \frac{d\phi}{ds} = \frac{\cos\psi}{R_\oplus+z},\quad \frac{d\psi}{ds} = \cos\psi\left(\frac{1}{R_\oplus+z} + \frac{n'}{n}\right).\]
<p>These equations conserve Bouguer's invariant \(n\,(R_\oplus+z)\cos\psi\) (to \(2\times10^{-7}\) with the page's steps) and pass through turning points without special care. A ray that turns from rising to falling can never reach space (its turning height is a ceiling), so it is stopped there: it meets the sea or is trapped in a duct. Above 100 km the ray is straight, and its direction \(\psi - \phi\) is the true elevation of what the eye sees at \(a\); the refraction is the difference. With a standard atmosphere the result follows Bennett's formula to within 2–3 % from the horizon to 45°.</p>
<h3>The air</h3>
<p>Temperature falls by 6.5 K/km up to 11 km and is constant above; a surface layer \(\Delta T\,e^{-z/1.5\,\text{m}}\) represents a sea warmer or colder than the air, and a smooth step of a few kelvin at height \(z_i\) an inversion. Pressure follows hydrostatic balance; \((n-1) = K P/T\) at 550 nm, scaled to other wavelengths by Edlén's dispersion of air. Rays are traced at 430, 550 and 680 nm and interpolated quadratically in \(n-1\) (to about 0.05″).</p>
</div><div>
<h3>Colour and extinction</h3>
<p>Along each traced ray the columns of air, aerosol and ozone are summed, and the light is dimmed by Rayleigh scattering, aerosol extinction (Ångström exponent 1.3) and ozone's Chappuis band, as in the sky laboratory. Along the ray that grazes the sea horizon (seen from 10 m) the path crosses about 39 air masses, and the aerosol near the surface many more: with an aerosol optical depth of 0.1, blue (440 nm) is dimmed to about \(3\times10^{-11}\), green (530 nm) to about \(10^{-7}\) and red (650 nm) to about \(2\times10^{-5}\). The Sun is a 5772 K blackbody with limb darkening \(1 - 0.6(1-\mu)\); the picture sums 16 wavelengths and is shown with its brightest point at full scale, roughly as an eye adapted to the dimming Sun would see it.</p>
<h3>The flash</h3>
<p>The images of the Sun in different colours are stacked by the dispersion of refraction. When the red image has set, the green one, 15–17″ higher, is still there; the blue one, higher again, has been scattered away. The page measures how long the remaining light is green before it disappears, with the Sun sinking at \(15''\,\text{s}^{-1}\cos\varphi\) (at the equinox). Mirages change the mapping from true to apparent elevation. In this model a warm layer above the eye stretches the green last light (16″ for 3 K at 30 m, against 13.5″ in still air), and a layer strong enough to trap light (5 K) stretches it to over a minute of arc; over a sea 3 K warmer than the air it lasts 12″. According to Young, most flashes seen from near sea level (two-thirds to three-quarters) are of the inferior-mirage kind, over water warmer than the air, and most of the rest are mock-mirage flashes, made by a warm layer above the eye.</p>
<h3>Approximations</h3>
<p>The last light is followed down to \(10^{-14}\) of the Sun above the air; the green phase sits between about \(10^{-11}\) and \(10^{-13}\), which a telescope shows but the eye may not (with more haze it fades sooner: an aerosol optical depth of 0.2 leaves none). A horizontally uniform atmosphere; dry air; no diffraction or turbulence (which blur a 15″ rim at the eye but not in a telescope's long exposure); a twilight sky not drawn; the Sun's vertical motion at the equinox.</p>
</div></div>`));
  root.append(references([
    'A. T. Young, “Green flashes” (explanations, simulations and bibliography), San Diego State University, aty.sdsu.edu (online).',
    'G. G. Bennett, “The calculation of astronomical refraction in marine navigation”, <em>Journal of Navigation</em> 35, 255–259 (1982).',
    'B. Edlén, “The refractive index of air”, <em>Metrologia</em> 2, 71 (1966).',
    'D. J. K. O\'Connell, <i>The Green Flash and Other Low Sun Phenomena</i>, Specola Vaticana, Castel Gandolfo (1958).',
  ]));

  return () => { clearTimeout(timer); stopPlay(); [pic, strip, lum, sep, tmp].forEach((x) => x.destroy()); };
}
