// Polarisation aberrations: the Jones pupil of a fast singlet and of a metal fold mirror, the leak
// between crossed polarisers, and the image and the cross-polarised "ghost" each polarisation makes.
import { h, controls, stage, readouts, fmt, texNum } from '../lib/ui.js';
import { header, lab, idea, rule, theory, references, liveCalc } from '../lib/page.js';
import { plot } from '../lib/plot.js';
import { paint, encode, keyOf } from '../lib/pixels.js';
import { lut } from '../lib/color.js';
import { latest } from '../lib/compute.js';
import { METALS, singletRay, foldRay, jonesProps, interfaceCoeffs, leakShare, C } from '../lib/polab.js';
import { t, N_ } from '../lib/i18n.js';

const INF = lut('inferno'), DEG = Math.PI / 180, W = (r) => r / (2 * Math.PI);
const MET = [['al', N_('Aluminium')], ['ag', N_('Silver')], ['au', N_('Gold')]];
const sci = (v) => (v > 0 ? `${fmt(v, 2)}` : '0');

export default function mount(root, meta) {
  root.append(header({ ...meta, domains: ['photo', 'space'] }));
  root.append(idea(String.raw`<p>Light is a wave that vibrates across its direction of travel, and its direction of vibration is its polarisation. Every glass surface and every mirror treats the two ways a ray can vibrate (along its plane of incidence or across it) a little differently, and different rays through a lens or onto a tilted mirror meet them at different angles. So a perfect lens is still not perfect for polarised light: between two crossed polarisers, which should pass nothing, it leaks light in a cross pattern, and a star's image gets a faint second image, a "ghost", in the other polarisation. For telescopes hunting planets a billion times fainter than their star, that ghost matters.</p>`, [
    'Between crossed polarisers, where does the uncoated lens leak, and what happens to the leak at f/4?',
    'Switch to the fold mirror: does its leak grow with the fold angle or with the speed of the beam?',
    'Try silver and gold mirrors: which gives the largest shift between the x- and y-polarised images?',
  ]));

  const ctl = controls({
    kind: { type: 'seg', label: 'System', options: [['lens', N_('Fast singlet')], ['fold', N_('Fold mirror')]], value: 'lens' },
    N: { type: 'range', label: 'f-number', min: 1.5, max: 8, step: 0.1, value: 2, fmt: (v) => `f/${fmt(v, 2)}`, when: (st) => st.kind === 'lens' },
    coat: { type: 'seg', label: 'Coating', options: [['none', N_('Uncoated')], ['mgf2', N_('MgF₂ quarter-wave')]], value: 'none', when: (st) => st.kind === 'lens' },
    Nf: { type: 'range', label: 'f-number of the beam', min: 3, max: 30, log: true, value: 8, fmt: (v) => `f/${fmt(v, 2)}`, when: (st) => st.kind === 'fold' },
    metal: { type: 'seg', label: 'Mirror', options: MET, value: 'al', when: (st) => st.kind === 'fold' },
    beta: { type: 'range', label: 'Angle of incidence on the mirror', min: 5, max: 60, step: 0.5, value: 45, fmt: (v) => `${fmt(v, 3)}°`, when: (st) => st.kind === 'fold' },
    vec: { type: 'toggle', label: 'Include the turn of the field in the focusing cone', value: true },
  }, () => update());
  const ro = h('div'), calc = liveCalc(), note = h('p.note');
  const pic = stage({ aspect: 3.3, label: 'Pupil maps and images for light polarised along x (images on a logarithmic scale)', draw: drawPic, minH: 220 });
  const lk = stage({ aspect: 1.45, label: '', name: N_('Light in the crossed polarisation against f-number'), draw: drawLeak, cls: 'plain', minH: 200 });
  const cut = stage({ aspect: 1.45, label: '', name: N_('Retardance and diattenuation across the pupil'), draw: drawCut, cls: 'plain', minH: 200 });
  const card = (s) => h('div.card', { style: { padding: '6px' } }, s.el);
  root.append(lab([pic.el, note, h('div.grid-2', {}, card(lk), card(cut))], [h('div.card', {}, ctl.el), h('div.card', {}, ro), calc.el]));

  const job = latest('polab');
  let R = null, key = '', timer = 0;
  const optsOf = (st) => (st.kind === 'lens' ? { N: st.N, coat: st.coat } : { N: st.Nf, beta: st.beta * DEG, metal: METALS[st.metal].n });
  const rayJ = (st, x, y) => (st.kind === 'lens' ? singletRay(x, y, optsOf(st)) : foldRay(x, y, optsOf(st))).J;

  function update() {
    const st = ctl.state, p = { kind: st.kind, opts: optsOf(st), vector: st.vec }, k = JSON.stringify(p);
    words();
    [lk, cut].forEach((x) => x.redraw());
    if (k === key) return;
    key = k;
    clearTimeout(timer);
    timer = setTimeout(() => {
      note.textContent = t('Computing…');
      job('polab', p).then((r) => {
        R = { ...r, key: k };
        note.textContent = t('Each ray is traced with the Fresnel coefficients of every surface it meets; the images are Fourier transforms of the Jones pupil on a 256 × 256 grid.');
        words();
        pic.redraw();
      }, (e) => console.error(e));
    }, R ? 150 : 0);
  }

  function words() {
    const st = ctl.state;
    const rim = jonesProps(rayJ(st, Math.SQRT1_2, Math.SQRT1_2));
    const ready = R && R.key === key;
    const rows = [];
    if (st.kind === 'fold') {
      const c = jonesProps(rayJ(st, 0, 0));
      rows.push([N_('Retardance / diattenuation of the central ray'), `${fmt(W(c.ret), 3)} ${t('waves')} / ${fmt(c.D, 3)}`]);
    }
    if (ready) {
      rows.push(
        [N_('Retardance across the pupil'), R.retMax > 1e-9 ? `${fmt(W(R.retMin), 3)}–${fmt(W(R.retMax), 3)} ${t('waves')}` : '0'],
        [N_('Diattenuation across the pupil'), `${fmt(R.diaMin, 3)}–${fmt(R.diaMax, 3)}`],
        [N_('Light in the crossed polarisation'), sci(R.leakFrac)],
        [N_('Ghost peak / image peak'), sci(R.peakGhost / R.peakX)],
        [N_('Peak of the x image (ideal system = 1)'), fmt(R.peakX, 4)],
      );
      if (st.kind === 'fold') rows.push([N_('Shift between the x and y images'), `${fmt(R.cenY[1] - R.cenX[1], 3)} λ/D`]);
    }
    ro.replaceChildren(readouts(rows));
    if (st.kind === 'lens') {
      const A = singletRay(Math.SQRT1_2, Math.SQRT1_2, optsOf(st)), J = A.J, jyx = Math.sqrt(C.abs2(J[1][0]));
      calc.say(t('At the rim of the f/{N} pupil the rays meet the lens\'s surfaces at {a}° and {b}°. Transmission favours light vibrating in the plane of incidence: the rim\'s diattenuation is {D}, so at 45° to the polarisation {L} of the amplitude turns into the crossed polarisation.', { N: fmt(st.N, 2), a: fmt(A.aoi[0] / DEG, 3), b: fmt(A.aoi[1] / DEG, 3), D: fmt(rim.D, 3), L: sci(jyx) }) + (ready ? ' ' + t('Over the whole pupil, <strong>{f}</strong> of the light ends up crossed.', { f: sci(R.leakFrac) }) : ''));
      calc.set(String.raw`\begin{aligned}
      \mathbf J(\rho,\varphi) &= \mathbf R(\varphi)\begin{pmatrix}\tau_p & 0\\ 0 & \tau_s\end{pmatrix}\mathbf R(-\varphi)\\
      J_{yx} &= \tfrac12(\tau_p-\tau_s)\sin 2\varphi\\
      |J_{yx}|_{\rho=1,\ \varphi=45^\circ} &= ${texNum(jyx, 3)}\\
      D_\text{rim} &= ${texNum(rim.D, 3)}\qquad \delta_\text{rim} = ${texNum(W(rim.ret), 3)}\ \text{waves}
      \end{aligned}`);
    } else {
      const c = jonesProps(rayJ(st, 0, 0)), r = interfaceCoeffs(1, [], METALS[st.metal].n, st.beta * DEG, 550);
      const ret = C.arg(C.div(r.rp, r.rs));
      calc.say(t('At {b}° the mirror ({m}) reflects {Rs} % of s light and {Rp} % of p light and delays one against the other by {d} waves. Across an f/{N} beam the angle of incidence and the plane of incidence change from ray to ray, so these vary over the pupil.', { b: fmt(st.beta, 3), m: t(MET.find((x) => x[0] === st.metal)[1]), Rs: fmt(100 * C.abs2(r.rs), 3), Rp: fmt(100 * C.abs2(r.rp), 3), d: fmt(W(c.ret), 3), N: fmt(st.Nf, 3) }) + (ready ? ' ' + t('The x- and y-polarised images land <strong>{s} λ/D</strong> apart, and {f} of the light ends up crossed.', { s: fmt(R.cenY[1] - R.cenX[1], 3), f: sci(R.leakFrac) }) : ''));
      calc.set(String.raw`\begin{aligned}
      r_{s,p} &= \frac{\eta_0-\eta_{s,p}}{\eta_0+\eta_{s,p}},\quad \tilde n = ${texNum(METALS[st.metal].n[0], 4)} + ${texNum(METALS[st.metal].n[1], 4)}i\\
      |r_s|^2 &= ${texNum(C.abs2(r.rs), 4)}\qquad |r_p|^2 = ${texNum(C.abs2(r.rp), 4)}\\
      \delta &= \arg(r_p/r_s) = ${texNum(Math.abs(W(ret)), 3)}\ \text{waves}
      \end{aligned}`);
    }
  }

  // ---- the picture: four panels ----
  function drawPic(ctx, w, hh) {
    ctx.fillStyle = '#05070c'; ctx.fillRect(0, 0, w, hh);
    if (!R) return;
    const top = 58, gap = 10, sz = Math.min((w - 3 * gap) / 4, hh - top - 6), x0 = (w - (4 * sz + 3 * gap)) / 2;
    const m = R.m, cr = R.crop;
    const lmax = R.leak.reduce((a, v) => Math.max(a, v), 0) || 1, rmax = R.retMax || 1;
    const panels = [
      { title: t('Image of a star (x-polarised)'), sub: t('±{r} λ/D, 10⁻⁹ to 1', { r: fmt(cr / 2 / R.scale, 2) }), f: (u, v) => logv(R.psfX[Math.min(cr - 1, (v * cr) | 0) * cr + Math.min(cr - 1, (u * cr) | 0)]) },
      { title: t('Pupil between crossed polarisers'), sub: t('max {v}', { v: sci(lmax) }), f: (u, v) => { const k = Math.min(m - 1, (v * m) | 0) * m + Math.min(m - 1, (u * m) | 0); return R.mask[k] ? Math.sqrt(R.leak[k] / lmax) : -1; } },
      { title: t('Ghost: through a crossed analyser'), sub: t('same scale as the image'), f: (u, v) => logv(R.ghostX[Math.min(cr - 1, (v * cr) | 0) * cr + Math.min(cr - 1, (u * cr) | 0)]) },
      { title: t('Retardance across the pupil'), sub: R.retMax > 1e-9 ? t('max {v} waves', { v: fmt(W(rmax), 3) }) : t('none (uncoated glass)'), f: (u, v) => { const k = Math.min(m - 1, (v * m) | 0) * m + Math.min(m - 1, (u * m) | 0); return R.mask[k] ? (R.retMax > 1e-9 ? R.ret[k] / rmax : 0) : -1; } },
    ];
    ctx.font = '12px system-ui, sans-serif'; ctx.textBaseline = 'top';
    panels.forEach((P, i) => {
      const px = x0 + i * (sz + gap);
      ctx.fillStyle = '#c9d1e0'; ctx.fillText(P.title, px, top - 36, sz);
      ctx.fillStyle = '#8b93a5'; ctx.fillText(P.sub, px, top - 16, sz);
      paint(pic, { x: px, y: top, w: sz, h: sz }, (u, v, o) => {
        const val = P.f(u, v);
        if (val < 0) { o[0] = o[1] = o[2] = encode(0.02); return; }
        const q = Math.max(0, Math.min(255, Math.round(val * 255)));
        o[0] = encode((INF[3 * q] / 255) ** 2.2); o[1] = encode((INF[3 * q + 1] / 255) ** 2.2); o[2] = encode((INF[3 * q + 2] / 255) ** 2.2);
      }, `${keyOf(R)}|${i}`, i);
    });
  }
  const logv = (v) => Math.max(0, Math.min(1, 1 + Math.log10(Math.max(v, 1e-12)) / 9));

  // ---- charts ----
  const leakCache = new Map();
  function drawLeak(ctx, w, hh) {
    const st = ctl.state, lens = st.kind === 'lens', o = optsOf(st), ck = JSON.stringify({ k: st.kind, ...o, N: 0 });
    const Ns = Array.from({ length: 13 }, (_, i) => (lens ? 1.5 * (8 / 1.5) ** (i / 12) : 3 * 10 ** (i / 12)));
    if (!leakCache.has(ck)) {
      if (leakCache.size > 30) leakCache.clear();
      leakCache.set(ck, {
        sys: Ns.map((N) => [N, leakShare(st.kind, { ...o, N }, false, 32)]),
        both: Ns.map((N) => [N, leakShare(st.kind, { ...o, N }, true, 32)]),
        foc: Ns.map((N) => [N, leakShare('none', { N }, true, 32)]),
      });
    }
    const L = leakCache.get(ck), all = [...L.sys, ...L.both, ...L.foc].map((p) => p[1]).filter((v) => v > 0);
    plot(ctx, w, hh, {
      title: N_('Light in the crossed polarisation against f-number'), x: { min: Ns[0], max: Ns[Ns.length - 1], log: true, label: N_('f-number') },
      y: { min: Math.max(1e-10, Math.min(...all) / 2), max: Math.max(...all) * 2, log: true, label: N_('share of the light') },
      series: [
        { data: L.both, color: '#ffb547', width: 3, label: N_('both together') },
        { data: L.sys, color: '#6aa8ff', width: 1.5, label: lens ? N_('lens surfaces') : N_('mirror') },
        { data: L.foc, color: '#8b93a5', width: 1.2, dash: [5, 4], label: N_('focusing cone alone') },
      ],
      vlines: [{ x: lens ? st.N : st.Nf, color: 'rgba(255,255,255,0.5)' }], legend: true,
    });
  }
  function drawCut(ctx, w, hh) {
    const st = ctl.state, xs = Array.from({ length: 41 }, (_, i) => -1 + i / 20);
    const along = (f, ax) => xs.map((x) => [x, f(jonesProps(ax === 'x' ? rayJ(st, x, 0) : rayJ(st, 0, x)))]);
    const S = [along((p) => W(p.ret), 'x'), along((p) => W(p.ret), 'y'), along((p) => p.D, 'x'), along((p) => p.D, 'y')];
    const top = Math.max(1e-6, ...S.flat().map((q) => q[1])) * 1.1;
    plot(ctx, w, hh, {
      title: N_('Retardance and diattenuation across the pupil'), x: { min: -1, max: 1, label: N_('position across the pupil') }, y: { min: 0, max: top, label: N_('retardance (waves), diattenuation') },
      series: [
        { data: S[0], color: '#ffb547', width: 2, label: N_('retardance along x') },
        { data: S[1], color: '#ffb547', width: 1.2, dash: [5, 4], label: N_('retardance along y') },
        { data: S[2], color: '#6aa8ff', width: 2, label: N_('diattenuation along x') },
        { data: S[3], color: '#6aa8ff', width: 1.2, dash: [5, 4], label: N_('diattenuation along y') },
      ], legend: true,
    });
  }

  update();

  root.append(rule(String.raw`\[F_{yx} \approx \frac{|1 - r_p/r_s|^2}{16\,N^2\tan^2\beta}\]
<p>A fold mirror at angle of incidence \(\beta\) in an f/\(N\) beam: the planes of incidence of the rays turn by about \(x/(2N\tan\beta)\) across the pupil, so the mirror's difference between s and p, \(1 - r_p/r_s\), sends a share \(F_{yx}\) of x-polarised light into y. Bare aluminium at 45° and 550 nm reflects 94.0 % of s and 88.3 % of p light with 0.033 waves between them: \(|1 - r_p/r_s|^2 = 0.042\), and at f/8 \(F_{yx} = 0.042/1024 = 4.1\times10^{-5}\), as the full calculation gives. For a lens the leak instead grows as \(1/N^4\): \(1.7\times10^{-5}\) for the uncoated f/2 singlet, \(8.4\times10^{-7}\) at f/4.</p>`,
    String.raw`Small angles across the beam, and x light lined up with the mirror's s direction (at 45° to it the central ray alone would already turn the polarisation). Leaves out the focusing cone's own turn of the field, which can add to or subtract from the leak, and any coating or oxide on the metal, which changes \(r_p/r_s\) a lot.`));
  root.append(theory('The Jones pupil', String.raw`
<div class="theory-cols"><div>
<h3>One Jones matrix per ray</h3>
<p>At each surface a ray's field splits into the component in the plane of incidence (p) and the one across it (s), and the Fresnel coefficients \(t_s, t_p\) or \(r_s, r_p\) multiply them. Tracing every ray and multiplying the 2 × 2 matrices gives the Jones pupil \(\mathbf J(x, y)\). Its eigenvalues give the retardance (the delay of one eigenpolarisation behind the other) and its singular values the diattenuation \(D = (\sigma_1^2 - \sigma_2^2)/(\sigma_1^2 + \sigma_2^2)\). On this page each ray's matrix is referred to an ideal system, a lens without reflection losses or a perfectly conducting mirror, so that \(\mathbf J = \mathbf 1\) means no polarisation aberration (McGuire &amp; Chipman 1994; Chipman, Lam &amp; Young 2018).</p>
<h3>A lens on axis</h3>
<p>For a point on the axis every ray stays in its meridional plane, so p is radial and s tangential: \(\mathbf J = \mathbf R(\varphi)\,\mathrm{diag}(\tau_p, \tau_s)\,\mathbf R(-\varphi)\) at pupil azimuth \(\varphi\), with \(\tau\) the product over both surfaces. Light polarised along x leaks into y as \(\tfrac12(\tau_p - \tau_s)\sin 2\varphi\): nothing along the x and y axes, most at 45°, the dark Maltese cross between crossed polarisers. Uncoated glass transmits real coefficients, so it only diattenuates; a coating adds a little retardance. Both grow as the square of the angle of incidence, and the leaked light as the fourth power of the aperture.</p>
<h3>The focusing cone</h3>
<p>Focusing itself turns each ray's field as the ray turns: projected on the image plane, the radial component shrinks by \(\cos\theta\) and the azimuthal one does not (Richards &amp; Wolf 1959). This gives a cross term \(-\tfrac12(1 - \cos\theta)\sin 2\varphi\), of opposite sign to the lens's, so the two partly cancel; the chart shows each alone and together.</p>
</div><div>
<h3>A fold mirror</h3>
<p>A flat mirror at \(\beta\) in a converging beam meets each ray at a slightly different angle and in a slightly turned plane of incidence. A metal reflects s and p differently in amplitude and phase, so the Jones pupil has a constant part (bare aluminium at 45°: 0.033 waves of retardance, diattenuation 0.031), a tilt of the phase difference across the pupil, which moves the x- and y-polarised images apart, and off-diagonal terms from the turning plane of incidence, which make a two-lobed ghost. Breckinridge, Lam &amp; Chipman (2015) computed a 2.4 m Cassegrain telescope at f/8 with a 45° aluminium fold at 800 nm (\(\tilde n = 2.80 + 8.45i\)) and found the x and y images 0.625 mas apart, a ghost peak about \(10^{-5}\) of the image's and the x image 9 % brighter. With their index, this page's fold alone gives 0.615 mas, \(1.2\times10^{-5}\) and 10 %, retardance 0.150 rad against their 0.151 and diattenuation 0.049 against 0.050; their whole telescope puts \(4.8\times10^{-5}\) of the light into the ghosts, the fold alone \(2.3\times10^{-5}\).</p>
<h3>Why coronagraphs care</h3>
<p>A coronagraph removes the star's light to about \(10^{-10}\) of its peak to see planets beside it. Its deformable mirrors can correct one wavefront, but the two polarisations carry different ones, and the ghost is incoherent with the main image of the other polarisation; Anche et al. (2023) find that polarisation aberrations limit the contrast of coronagraphs on the next giant telescopes. As the rule of thumb shows, smaller angles of incidence and slower beams reduce them; analysing one polarisation at a time removes the crossed ghost but halves the light.</p>
<h3>Approximations</h3>
<p>A star on the axis at one wavelength, 550 nm; the singlet's own scalar aberrations left out so that only polarisation shows, with the angles of an ideal lens (\(\sin\theta = \rho/2N\)) for the focusing; bare metals without oxide or overcoat (Rakić 1995 for aluminium, Johnson &amp; Christy 1972 for silver and gold); scalar diffraction of the transverse field components, without the longitudinal field of very fast cones; a 64 × 64 pupil in a 256 × 256 transform.</p>
</div></div>`));
  root.append(references([
    'J. B. Breckinridge, W. S. T. Lam &amp; R. A. Chipman, "Polarization aberrations in astronomical telescopes: the point spread function", <i>Publ. Astron. Soc. Pac.</i> <b>127</b>, 445–468 (2015).',
    'J. P. McGuire &amp; R. A. Chipman, "Polarization aberrations. 1. Rotationally symmetric optical systems", <i>Appl. Opt.</i> <b>33</b>, 5080 (1994).',
    'R. A. Chipman, W. S. T. Lam &amp; G. Young, <i>Polarized Light and Optical Systems</i>, CRC Press (2018).',
    'B. Richards &amp; E. Wolf, "Electromagnetic diffraction in optical systems. II. Structure of the image field in an aplanatic system", <i>Proc. R. Soc. Lond. A</i> <b>253</b>, 358–379 (1959).',
    'R. M. Anche et al., "Polarization aberrations in next-generation giant segmented mirror telescopes (GSMTs). I. Effect on the coronagraphic performance", <i>Astron. Astrophys.</i> <b>672</b>, A121 (2023).',
    'A. D. Rakić, "Algorithm for the determination of intrinsic optical constants of metal films: application to aluminum", <i>Appl. Opt.</i> <b>34</b>, 4755 (1995); P. B. Johnson &amp; R. W. Christy, "Optical constants of the noble metals", <i>Phys. Rev. B</i> <b>6</b>, 4370 (1972).',
  ]));

  return () => { clearTimeout(timer); [pic, lk, cut].forEach((x) => x.destroy()); };
}
