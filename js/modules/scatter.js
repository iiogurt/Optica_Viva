// Surface-roughness scatter: a random polished surface, the far field of the light it reflects or
// transmits (FFT of a phase screen), and the smooth-surface theory (TIS and Rayleigh–Rice BSDF).
import { h, controls, stage, readouts, fmt, texNum } from '../lib/ui.js';
import { header, lab, idea, rule, theory, references, liveCalc } from '../lib/page.js';
import { plot } from '../lib/plot.js';
import { paintMap, keyOf } from '../lib/pixels.js';
import { lut } from '../lib/color.js';
import { latest } from '../lib/compute.js';
import { wait } from '../lib/budget.js';
import { phaseFactor, tisSimple, tisScalar, grid } from '../lib/scatter.js';
import { t, N_ } from '../lib/i18n.js';

const VMIN = -8, VMAX = 2; // decades of BSDF·cos θ shown in the far-field map (sr⁻¹)
const SURFACES = 20; // surfaces in a typical camera lens, for the glare readout

export default function mount(root, meta) {
  root.append(header({ ...meta, domains: ['photo', 'space'] }));
  root.append(idea(String.raw`<p>No polished surface is perfectly smooth: it carries bumps only a few millionths of a millimetre high. Each regular pattern hidden in the bumps acts like a faint grating and sends a little light off to the side: fine patterns send it far, broad ones only slightly off course. Together they put a dim halo around the reflection of a bright light. How much light goes into the halo depends on how tall the bumps are compared with the wavelength: bumps twice as tall scatter four times as much. A mirror is about 16 times more sensitive than a lens surface, which is one reason telescope mirrors get the finest polish.</p>`, [
    'Change the wavelength from red (<strong>633 nm</strong>) to ultraviolet (<strong>250 nm</strong>): does the halo grow by (633/250)² ≈ 6.4 times? (The bumps that scatter change a little with the wavelength.)',
    'Switch from the <strong>mirror</strong> to a <strong>lens surface</strong>: is the halo really about 16 times fainter?',
    'Raise the roughness towards <strong>100 nm</strong>: when does the reflection itself fade away?',
  ]));

  const ctl = controls({
    sigma: { type: 'range', label: 'RMS roughness σ', min: 0.1, max: 100, log: true, value: 2, fmt: (v) => `${fmt(v, 2)} nm`, hint: 'Illustrative: super-polished optics reach a few tenths of a nanometre, ordinary optical polish a nanometre or a few, fine-ground glass hundreds.' },
    ell: { type: 'range', label: 'Correlation length ℓ (size of the bumps)', min: 0.5, max: 10, log: true, value: 3, fmt: (v) => `${fmt(v, 2)} µm` },
    lam: { type: 'range', label: 'Wavelength', min: 0.25, max: 10.6, log: true, value: 0.633, fmt: (v) => `${Math.round(v * 1000)} nm` },
    th: { type: 'range', label: 'Angle of incidence', min: 0, max: 80, step: 1, value: 0, unit: '°', hint: 'For the lens surface, the angle of the beam in air after the surface.' },
    kind: { type: 'seg', label: 'Surface', options: [['mirror', 'Mirror'], ['lens', 'Lens surface (n = 1.5)']], value: 'mirror' },
  }, () => update());
  const ro = h('div'), calc = liveCalc();
  const pic = stage({ aspect: 2.1, label: 'A rough surface and where its light goes (log scale)', draw: drawPic, minH: 220 });
  const bsdf = stage({ aspect: 1.5, label: '', name: 'Scatter by spatial frequency', draw: drawBsdf, cls: 'plain', minH: 210 });
  const tisc = stage({ aspect: 1.5, label: '', name: 'Total scatter against roughness', draw: drawTis, cls: 'plain', minH: 210 });
  const note = h('p.note', {}, t('Computing the scatter…'));
  const card = (s) => h('div.card', { style: { padding: '6px' } }, s.el);
  root.append(lab([pic.el, note, h('div.grid-2', {}, card(bsdf), card(tisc))], [h('div.card', {}, ctl.el), h('div.card', {}, ro), calc.el]));

  const job = latest('scatter');
  let R = null, key = '', timer = 0;
  const params = (st) => ({ sigma: st.sigma * 1e-3, ell: st.ell, lam: st.lam, th: (st.th * Math.PI) / 180, kind: st.kind });
  function update() {
    const st = ctl.state, p = params(st), k = JSON.stringify(p);
    words();
    tisc.redraw();
    if (k === key) return;
    key = k;
    clearTimeout(timer);
    timer = setTimeout(() => {
      note.textContent = t('Computing the scatter…');
      job('scatter', p).then((r) => {
        R = { ...r, key: k };
        note.textContent = t('One random surface of {n} × {n} points, {s} µm square; the light leaving it computed by a fast Fourier transform. With laser light the halo is grainy (speckle); a white light would smooth it.', { n: 512, s: fmt(r.G.L, 3) });
        words();
        [pic, bsdf, tisc].forEach((x) => x.redraw());
      }, (e) => console.error(e));
    }, R ? wait('scatter', 200) : 0);
  }

  function words() {
    const st = ctl.state, p = params(st), G = grid(p.lam, p.th), g = phaseFactor(p.kind, p.lam, G.th), ok = R && R.key === key;
    const sR = ok ? R.sigmaRel : NaN, simple = tisSimple(g, sR), scal = tisScalar(g, sR);
    ro.replaceChildren(readouts([
      ['Light scattered (simulated)', ok ? `${fmt(100 * R.tis, 3)} %` : '…'],
      ['Light left in the reflection or beam', ok ? `${fmt(100 * R.spec, 4)} %` : '…'],
      ['Roughness in the band that scatters', ok ? `${fmt(sR * 1e3, 3)} nm` : '…'],
      ['Sent beyond the horizon (where the model fails)', ok ? `${fmt(100 * R.evan, 2)} %` : '…'],
      [t('Scattered by {n} such surfaces', { n: SURFACES }), ok ? `${fmt(100 * (1 - (1 - R.tis) ** SURFACES), 3)} %` : '…'],
    ]));
    if (!ok) return;
    calc.say(t('At {l} nm the surface\'s bumps with periods between {a} µm and {b} µm scatter light into the room; their roughness is <strong>{s} nm</strong>. The simple formula predicts <strong>{f} %</strong> of the light scattered, the simulation finds <strong>{m} %</strong>.', { l: Math.round(st.lam * 1000), a: fmt(p.lam / (1 + Math.sin(G.th)), 2), b: fmt(G.L, 3), s: fmt(sR * 1e3, 3), f: fmt(100 * simple, 3), m: fmt(100 * R.tis, 3) }));
    if (simple > 1) calc.say(t('The simple formula gives more than all the light: it holds only for surfaces much smoother than the wavelength. The simulation finds <strong>{m} %</strong> scattered and <strong>{s} %</strong> still in the reflection or beam.', { m: fmt(100 * R.tis, 3), s: fmt(100 * R.spec, 3) }));
    const gTex = p.kind === 'lens' ? String.raw`g &= \frac{2\pi(n\cos\theta_g-\cos\theta)}{\lambda}` : String.raw`g &= \frac{4\pi\cos\theta}{\lambda}`;
    calc.set(String.raw`\begin{aligned}
    ${gTex} \\
      &= ${texNum(g, 4)}\ \mu\text{m}^{-1}\\
    \sigma_\text{rel} &= ${texNum(sR * 1e3, 3)}\ \text{nm}\\
    \mathrm{TIS} \approx (g\sigma_\text{rel})^2 &= ${texNum(100 * simple, 3)}\ \%\\
    1-e^{-(g\sigma_\text{rel})^2} &= ${texNum(100 * scal, 3)}\ \%\\
    \text{simulated} &= ${texNum(100 * R.tis, 3)}\ \%
    \end{aligned}`);
  }

  function drawPic(ctx, w, hh) {
    ctx.fillStyle = '#05070c'; ctx.fillRect(0, 0, w, hh);
    if (!R) return;
    const side = Math.min(hh - 58, (w - 90) / 2), top = 40, xL = 10, xR = w - side - 60;
    ctx.font = '11px "JetBrains Mono", monospace'; ctx.fillStyle = 'rgba(255,255,255,0.85)';
    // the surface
    const hs = Math.max(1e-6, 3 * R.sigmaGrid * 1e3);
    paintMap(pic, { x: xL, y: top, w: side, h: side }, { a: R.hm, w: R.S, h: R.S, lut: lut('diverging'), value: (v) => 0.5 + v / (2 * hs) }, keyOf(R), 0);
    ctx.fillText(t('surface height (±{v} nm)', { v: fmt(hs, 2) }), xL, top - 7);
    const bar = (10 / R.G.L) * side >= 20 && (10 / R.G.L) * side <= side / 2 ? 10 : (100 / R.G.L) * side <= side / 2 ? 100 : 1;
    ctx.fillRect(xL + 8, top + side - 10, (bar / R.G.L) * side, 2); ctx.fillText(`${bar} µm`, xL + 8, top + side - 15);
    // the far field over the unit disc
    const M = R.M, mask = new Float32Array(M * M);
    for (let i = 0; i < M * M; i++) mask[i] = Number.isNaN(R.far[i]) ? 0 : 1;
    paintMap(pic, { x: xR, y: top, w: side, h: side }, { a: R.far, w: M, h: M, lut: lut('inferno'), mask, linear: true, pre: (v) => (Number.isNaN(v) ? VMIN : v), value: (v) => (v - VMIN) / (VMAX - VMIN) }, keyOf(R), 1);
    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    ctx.fillText(R.kind === 'lens' ? t('light through the surface') : t('light reflected by the surface'), xR, top - 7);
    const cx = xR + side / 2, cy = top + side / 2, rr = side / 2;
    ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.setLineDash([3, 4]);
    for (const a of [30, 60]) { ctx.beginPath(); ctx.arc(cx, cy, rr * Math.sin((a * Math.PI) / 180), 0, 7); ctx.stroke(); ctx.fillText(`${a}°`, cx + rr * Math.sin((a * Math.PI) / 180) * 0.71 + 3, cy - rr * Math.sin((a * Math.PI) / 180) * 0.71 - 3); }
    ctx.setLineDash([]); ctx.beginPath(); ctx.arc(cx, cy, rr, 0, 7); ctx.stroke();
    const sx = xR + ((R.specIdx[0] + 0.5) / M) * side;
    ctx.strokeStyle = '#6ad7ff'; ctx.beginPath(); ctx.arc(sx, cy, 6, 0, 7); ctx.stroke();
    ctx.fillStyle = '#6ad7ff'; ctx.fillText(R.kind === 'lens' ? t('beam') : t('reflection'), Math.min(sx + 9, xR + side - 70), cy + 18);
    // colour bar
    const bx = xR + side + 12, bh = side;
    const lt = lut('inferno');
    for (let j = 0; j < bh; j++) { const i = Math.round(255 * (1 - j / bh)) * 3; ctx.fillStyle = `rgb(${lt[i]},${lt[i + 1]},${lt[i + 2]})`; ctx.fillRect(bx, top + j, 10, 1); }
    ctx.fillStyle = 'rgba(255,255,255,0.8)'; ctx.font = '10px "JetBrains Mono", monospace';
    for (let d = VMIN; d <= VMAX; d += 2) ctx.fillText(`1e${d}`, bx + 13, top + bh * (1 - (d - VMIN) / (VMAX - VMIN)) + 3);
    ctx.fillText('sr⁻¹', bx + 13, top + bh + 14);
  }

  function drawBsdf(ctx, w, hh) {
    const title = N_('Scatter by spatial frequency'), x = { min: 0.01, max: 10, log: true, label: N_('spatial frequency of the bumps (cycles per µm)') }, y = { min: 1e-10, max: 1e3, log: true, label: N_('BSDF (per steradian)') };
    if (!R) { plot(ctx, w, hh, { title, x, y, series: [] }); return; }
    const ring = R.ring.filter((q) => q.bsdf > 0), xs = { ...x, min: Math.min(...ring.map((q) => q.f)) * 0.8, max: 4 / R.G.lam };
    const vals = ring.flatMap((q) => [q.bsdf, q.theory]).filter((v) => v > 0), ys = { ...y, min: 10 ** Math.floor(Math.log10(Math.min(...vals)) - 0.5), max: 10 ** Math.ceil(Math.log10(Math.max(...vals)) + 0.5) };
    plot(ctx, w, hh, {
      title, x: xs, y: ys,
      series: [
        { data: ring.map((q) => [q.f, q.theory]), color: '#ffb547', width: 2, label: N_('smooth-surface theory') },
        { data: ring.map((q) => [q.f, Math.max(ys.min, q.bsdf)]), color: '#6ad7ff', points: true, label: N_('simulated (ring average)') },
      ],
      legend: true,
    });
  }

  function drawTis(ctx, w, hh) {
    const st = ctl.state, p = params(st), G = grid(p.lam, p.th), g = phaseFactor(p.kind, p.lam, G.th);
    const ss = Array.from({ length: 120 }, (_, i) => 0.1 * 1e4 ** (i / 119));
    const ser = [
      { data: ss.map((s) => [s, Math.min(10, tisSimple(g, s * 1e-3))]), color: '#ffb547', width: 2, dash: [5, 4], label: N_('(4πσ cos θ/λ)²') },
      { data: ss.map((s) => [s, Math.max(1e-9, tisScalar(g, s * 1e-3))]), color: '#7fd68f', width: 2, label: N_('1 − exp(−(4πσ cos θ/λ)²)') },
    ];
    if (p.kind === 'lens') { ser[0].label = N_('(gσ)², lens surface'); ser[1].label = N_('1 − exp(−(gσ)²), lens surface'); }
    if (R && R.key === key) ser.push({ data: [[R.sigmaRel * 1e3, Math.max(1e-9, R.tis)]], color: '#6ad7ff', points: true, label: N_('simulated') });
    plot(ctx, w, hh, {
      title: N_('Total scatter against roughness'), x: { min: 0.1, max: 1000, log: true, label: N_('roughness in the band that scatters σ (nm)') }, y: { min: 1e-8, max: 2, log: true, label: N_('share of the light scattered') },
      series: ser, hlines: [{ y: 1, color: 'rgba(255,255,255,0.3)' }], legend: true,
    });
  }

  update();

  root.append(rule(String.raw`\[\mathrm{TIS} \approx \left(\frac{4\pi\sigma\cos\theta}{\lambda}\right)^2\]
<p>The share of the light a mirror scatters grows as the square of its roughness \(\sigma\) over the wavelength. A mirror with \(\sigma = 1\) nm in red light (633 nm) at normal incidence scatters \((4\pi/633)^2 = 0.039\ \%\); a lens surface (glass of \(n = 1.5\), where the phase changes by \(2\pi(n-1)\sigma/\lambda\) instead of \(4\pi\sigma/\lambda\)) scatters \(((n-1)/2)^2 = 1/16\) of that, 0.0025 %.</p>`,
    String.raw`Only roughness with periods between about the wavelength and the size of the patch you consider counts. Smooth surfaces only (\(\sigma \ll \lambda\)): at \(\sigma = \lambda/40\) the formula gives 9.9 % where the exact scalar result \(1 - e^{-(4\pi\sigma\cos\theta/\lambda)^2}\) gives 9.4 %, and at \(\sigma = \lambda/4\pi\) it reaches 100 %.`));
  root.append(theory('Gratings hidden in a polished surface', String.raw`
<div class="theory-cols"><div>
<h3>Every surface is a sum of gratings</h3>
<p>Write the height of the surface \(z(x, y)\) as a sum of sinusoids. One sinusoid of spatial frequency \(f\) and amplitude \(a\) is a weak phase grating: it diffracts light into two orders at the grating equation \(\sin\theta_s = \sin\theta_i \pm \lambda f\), each carrying \((ga/2)^2\) of the light, with \(g = 4\pi\cos\theta_i/\lambda\) for reflection. The statistics of a random surface are summarised by its power spectral density \(\mathrm{PSD}(f_x, f_y)\), the mean square height per unit area of frequency space, with \(\sigma^2 = \iint \mathrm{PSD}\,df_x\,df_y\). To first order in \(g\sigma\) the scatter is therefore a picture of the PSD: the Rayleigh–Rice result</p>
\[\mathrm{BRDF} = \frac{16\pi^2}{\lambda^4}\cos\theta_i\cos\theta_s\,Q\,\mathrm{PSD}\!\left(\frac{\sin\theta_s - \sin\theta_i}{\lambda}\right),\]
<p>where \(Q\) is close to the mirror's reflectance. Integrating over the directions near the beam (exactly, in the phase-screen form used here) gives the total integrated scatter \(\mathrm{TIS} = (4\pi\sigma_\text{rel}\cos\theta_i/\lambda)^2\), with \(\sigma_\text{rel}\) the roughness in the band of frequencies that reach propagating directions: periods shorter than \(\lambda/(1 + \sin\theta_i)\) produce only evanescent waves, and periods longer than the illuminated patch do not leave the reflected beam. That is why the same surface does not have one TIS: it depends on the wavelength and the instrument. On this page the patch is 128 wavelengths across, so both ends of the band move with the wavelength: going from 633 to 250 nm multiplies the scatter by 6.0, not quite \((633/250)^2 = 6.4\).</p>
<h3>Rough surfaces</h3>
<p>For Gaussian heights the light left in the specular beam is exactly \(e^{-(g\sigma)^2}\) in scalar theory (the Debye–Waller factor of X-ray physics), so \(\mathrm{TIS} = 1 - e^{-(g\sigma)^2}\), which reduces to \((g\sigma)^2\) for smooth surfaces. Beyond \(g\sigma \approx 1\) the reflection fades out and the scatter pattern no longer follows the PSD: it widens to the distribution of the surface's slopes, as from ground glass.</p>
<h3>Mirrors and lenses, and grazing incidence</h3>
<p>A bump of height \(z\) delays light reflected from it by \(2z\cos\theta\), but light transmitted through a glass–air surface by only \((n\cos\theta_g - \cos\theta)z\), about \(0.5z\) at normal incidence. Mirrors are therefore about 16 times more sensitive to roughness than lens surfaces. At grazing incidence the \(\cos\theta\) factor helps: X-ray telescopes must reflect at about a degree or less from the surface for X-rays to reflect at all, and at that angle the \(\cos\theta\) factor is what makes sub-nanometre roughness tolerable at wavelengths of a nanometre.</p>
</div><div>
<h3>The simulation</h3>
<p>The page draws one random surface whose heights have the autocorrelation \(\sigma^2 e^{-r/\ell}\), the K-correlation (ABC) model with \(C = 2\):</p>
\[\mathrm{PSD}(f) = \frac{2\pi\sigma^2\ell^2}{\left[1 + (2\pi\ell f)^2\right]^{3/2}},\]
<p>sampled on 512 × 512 points four to a wavelength, so that every propagating direction is represented, over a patch 128 wavelengths across. The surface becomes a thin phase screen \(e^{igz}\), and a fast Fourier transform of it gives the light in every direction; the angle of incidence is rounded so that the reflection falls exactly on one frequency bin. The share of light per bin, divided by the bin's solid angle in direction cosines \((\lambda/L)^2\), is the BSDF; the ring averages in the chart are compared with \(g^2\,\mathrm{PSD}(f)/\lambda^2\), the same first-order theory in the phase-screen form. For smooth surfaces they agree within the speckle noise, the reflection keeps \(e^{-(g\sigma)^2}\) of the light and the TIS equals \((g\sigma_\text{rel})^2\).</p>
<h3>Approximations</h3>
<p>Scalar theory with the phase fixed by the angle of incidence (a thin screen): accurate near the reflected beam, while at large angles Rayleigh–Rice has \(\cos\theta_i\cos\theta_s Q\) where the screen has \(\cos^2\theta_i\); no polarisation, a perfectly reflecting mirror, no multiple scattering or shadowing. Light the screen sends into evanescent directions is reported, not redistributed; it becomes large only for surfaces rough on the scale of the wavelength, where the thin-screen model fails (the generalised Harvey–Shack theory treats this). Spatial periods longer than the patch are left out; on a real mirror they are figure errors and mid-spatial-frequency ripple, which scatter close to the image.</p>
<h3>Where it matters</h3>
<p>In a camera lens of 20 surfaces each scattering \(10^{-4}\), 0.2 % of the light from a bright lamp spreads into a veil over the picture (see the flare laboratory). In a telescope the halo of a bright star limits how faint a companion can be seen beside it, which is why coronagraph and ultraviolet optics are super-polished.</p>
</div></div>`));
  root.append(references([
    'H. E. Bennett &amp; J. O. Porteus, "Relation between surface roughness and specular reflectance at normal incidence", <i>J. Opt. Soc. Am.</i> <b>51</b>, 123–129 (1961).',
    'H. Davies, "The reflection of electromagnetic waves from a rough surface", <i>Proc. IEE Part IV</i> <b>101</b>, 209–214 (1954).',
    'P. Beckmann &amp; A. Spizzichino, <i>The Scattering of Electromagnetic Waves from Rough Surfaces</i>, Pergamon Press (1963).',
    'E. L. Church, H. A. Jenkinson &amp; J. M. Zavada, "Relationship between surface scattering and microtopographic features", <i>Opt. Eng.</i> <b>18</b>, 125–136 (1979).',
    'E. L. Church, "Fractal surface finish", <i>Appl. Opt.</i> <b>27</b>, 1518–1526 (1988).',
    'A. Krywonos, J. E. Harvey &amp; N. Choi, "Linear systems formulation of scattering theory for rough surfaces with arbitrary incident and scattering angles", <i>J. Opt. Soc. Am. A</i> <b>28</b>, 1121–1138 (2011).',
    'J. C. Stover, <i>Optical Scattering: Measurements and Analysis</i>, 3rd ed., SPIE Press (2012).',
  ]));

  return () => { clearTimeout(timer); [pic, bsdf, tisc].forEach((x) => x.destroy()); };
}
