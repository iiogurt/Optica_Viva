// Floating elements: a Double-Gauss lens focused close by moving it as a whole, against moving its rear
// doublet by a different amount (a floating group); exact rays from a finite object.
import { h, controls, stage, readouts, fmt, texNum } from '../lib/ui.js';
import { header, lab, idea, rule, theory, references, liveCalc } from '../lib/page.js';
import { plot } from '../lib/plot.js';
import { latest } from '../lib/compute.js';
import { wait } from '../lib/budget.js';
import { autoSemiDiameters, sag, paraxial } from '../lib/raytrace.js';
import { BASE, FLOAT, M_MAX, LAM } from '../lib/floating.js';
import { t, N_ } from '../lib/i18n.js';

const SD = autoSemiDiameters(BASE), EFL = paraxial(BASE, LAM).efl;
const FCOL = ['#6ad7ff', '#7fd68f', '#ffb547'], MODE = { unit: '#ff8a7a', float: '#6aa8ff' };
const ratio = (m) => (m < 1e-6 ? '∞' : `1 : ${fmt(1 / m, 3)}`);

export default function mount(root, meta) {
  root.append(header({ ...meta, domains: ['photo', 'video'] }));
  root.append(idea(String.raw`<p>A camera lens is designed so that light from far away comes to a sharp point everywhere in the picture. To focus on something close, the simplest lenses move forward as a whole. But light from a near object enters the lens at steeper angles than the designer planned for, so the careful balance between the lens's errors falls apart: close-ups get soft, especially towards the corners. Many lenses therefore move one group of glass a little differently from the rest while focusing, a "floating" group, which puts the balance back. It is like retuning one string of a guitar after the room warms up, except that here the retuning is planned in advance for every distance.</p>`, [
    'Focus at 1 : 5 with the floating group switched off (travel 0 %): which part of the picture suffers most?',
    'Move the floating group in steps up to 130 %: is the designed travel the best, and what happens beyond it?',
    'At 1 : 2.5, the closest this lens goes, how much of the sharpness at infinity does the floating group keep?',
  ]));

  const ctl = controls({
    m: { type: 'range', label: 'Magnification (0 = infinity)', min: 0, max: M_MAX, step: 0.01, value: 0.2, fmt: (v) => ratio(v) },
    k: { type: 'range', label: 'Travel of the floating group (share of the design)', min: 0, max: 1.3, step: 0.05, value: 1, fmt: (v) => `${Math.round(100 * v)} %` },
  }, () => update());
  const ro = h('div'), calc = liveCalc(), note = h('p.note');
  const pic = stage({ aspect: 2.2, label: 'Lens and rays in both modes, and their spots at three points of the field', draw: drawPic, minH: 300 });
  const sw = stage({ aspect: 1.45, label: '', name: N_('Blur against magnification'), draw: drawSweep, cls: 'plain', minH: 200 });
  const fc = stage({ aspect: 1.45, label: '', name: N_('Focus across the field'), draw: drawCurves, cls: 'plain', minH: 200 });
  const card = (s) => h('div.card', { style: { padding: '6px' } }, s.el);
  root.append(lab([pic.el, note, h('div.grid-2', {}, card(sw), card(fc))], [h('div.card', {}, ctl.el), h('div.card', {}, ro), calc.el]));

  const job = latest('floating');
  let R = null, SW = null, key = '', timer = 0;
  function update() {
    words();
    const st = ctl.state, p = { m: st.m, k: st.k, sweep: !SW }, k = `${st.m}|${st.k}`;
    if (k === key) return;
    key = k;
    clearTimeout(timer);
    timer = setTimeout(() => {
      note.textContent = t('Computing…');
      job('floating', p).then((r) => {
        R = { ...r, key: k }; if (r.sweep) SW = r.sweep;
        note.textContent = t('Exact rays from the object through every surface: about 200 rays for each spot, all on one image plane chosen for the least blur over the three field points.');
        words();
        [pic, sw, fc].forEach((x) => x.redraw());
      }, (e) => console.error(e));
    }, R ? wait('floating', 120) : 0);
  }

  function words() {
    if (!R) { ro.replaceChildren(readouts([['Object to sensor', '…']])); calc.say(t('Computing…')); return; }
    const st = ctl.state, U = R.unit, F = R.float, um = (v) => fmt(1000 * v, 3);
    const objToSensor = (S) => S.s + S.z;
    ro.replaceChildren(readouts([
      ['Object to sensor', st.m < 1e-6 ? '∞' : `${fmt(objToSensor(U), 4)} mm`],
      ['Lens moved out from its infinity position', `${fmt(U.ext - R.inf.unit, 3)} mm`],
      ['Floating doublet moved towards the stop', `${fmt(F.a, 3)} mm${F.limited ? ` (${t('stopped by the diaphragm')})` : ''}`],
      ['Clearance between the doublet\'s rim and the stop', `${fmt(F.clear, 3)} mm`],
      ['rms blur, whole lens (centre / 0.7 / corner)', `${U.fields.map((f) => um(f.rms)).join(' / ')} µm`],
      ['rms blur, floating (centre / 0.7 / corner)', `${F.fields.map((f) => um(f.rms)).join(' / ')} µm`],
    ]));
    if (st.m < 1e-6) calc.say(t('Focused at infinity, the state it was designed for, the lens blurs points by <strong>{i} µm</strong> rms across the field; the floating doublet stays where it is.', { i: um(R.inf.rms) }));
    else calc.say(t('At {r} the object is {d} from the sensor. Moved out as a whole by {e} mm, the lens blurs points by <strong>{u} µm</strong> rms across the field; with the doublet moved {a} mm as well, by <strong>{f} µm</strong>. At infinity it is {i} µm.', { r: ratio(st.m), d: st.m < 1e-6 ? '∞' : `${fmt(objToSensor(U) / 1000, 3)} m`, e: fmt(U.ext - R.inf.unit, 3), u: um(U.rmsTot), a: fmt(F.a, 3), f: um(F.rmsTot), i: um(R.inf.rms) }));
    calc.set(String.raw`\begin{aligned}
    \Delta &\approx f\,|m| = ${texNum(EFL * st.m, 3)}\ \text{mm}\\
    \Delta_\text{traced} &= ${texNum(U.ext - R.inf.unit, 3)}\ \text{mm}\\
    a &= ${texNum(F.a, 3)}\ \text{mm}\\
    \sigma_\text{whole} &= ${texNum(1000 * U.rmsTot, 3)}\ \mu\text{m}\\
    \sigma_\text{float} &= ${texNum(1000 * F.rmsTot, 3)}\ \mu\text{m}
    \end{aligned}`);
  }

  // ---- the picture ----
  function drawPic(ctx, w, hh) {
    ctx.fillStyle = '#05070c'; ctx.fillRect(0, 0, w, hh);
    if (!R) return;
    const big = Math.max(...[R.unit, R.float].flatMap((S) => S.fields.flatMap((f) => f.pts.map((p) => Math.max(Math.abs(p[0]), Math.abs(p[1]))))));
    const spotHalf = [0.02, 0.05, 0.1, 0.2, 0.3].find((v) => v >= big * 1.02) || 0.4;
    const top = 34, rowH = (hh - top) / 2, lw = w * 0.62, box = Math.min((w - lw - 30) / 3 - 8, rowH - 50);
    [['unit', R.unit, R.fansU, t('Whole lens moves')], ['float', R.float, R.fansF, t('Floating doublet')]].forEach(([mode, S, F, title], row) => {
      const y0 = top + row * rowH;
      drawLayout(ctx, 6, y0, lw - 12, rowH - 6, S, F, title, mode);
      if (row === 1) { ctx.fillStyle = '#8b93a5'; ctx.font = '11px system-ui, sans-serif'; ctx.textBaseline = 'bottom'; ctx.fillText(t('spot boxes ±{v} µm', { v: Math.round(1000 * spotHalf) }), lw + 10, hh - 2); ctx.textBaseline = 'top'; }
      S.fields.forEach((f, k) => {
        const half = spotHalf;
        const bx = lw + 10 + k * (box + 10), by = y0 + 16;
        ctx.strokeStyle = 'rgba(255,255,255,0.18)'; ctx.strokeRect(bx, by, box, box);
        const sc = box / (2 * half);
        ctx.fillStyle = FCOL[k];
        for (const [x, y] of f.pts) { const px = bx + box / 2 + x * sc, py = by + box / 2 - y * sc; if (px > bx && px < bx + box && py > by && py < by + box) ctx.fillRect(px - 0.8, py - 0.8, 1.6, 1.6); }
        ctx.fillStyle = '#c9d1e0'; ctx.font = '11px system-ui, sans-serif'; ctx.textBaseline = 'top';
        if (row === 0) ctx.fillText([t('centre'), t('0.7 of the field'), t('corner')][k], bx, by - 14, box + 8);
        ctx.fillText(`${fmt(1000 * f.rms, 3)} µm`, bx, by + box + 3, box + 8);
      });
    });
  }

  function drawLayout(ctx, x0, y0, W, H, S, fansSet, title, mode) {
    // axis: from 40 mm before the first vertex to the image plane; heights scaled separately
    const zMin = -40, zMax = S.z + 4, sx = W / (zMax - zMin), maxH = Math.max(...SD) * 1.15, sy = Math.min(sx * 1.6, (H - 24) / (2 * maxH)), cy = y0 + 14 + (H - 14) / 2;
    const X = (z) => x0 + (z - zMin) * sx, Y = (y) => cy - y * sy;
    ctx.fillStyle = '#c9d1e0'; ctx.font = '12px system-ui, sans-serif'; ctx.textBaseline = 'top'; ctx.fillText(title, x0, y0);
    ctx.strokeStyle = 'rgba(255,255,255,0.15)'; ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.moveTo(X(zMin), cy); ctx.lineTo(X(zMax), cy); ctx.stroke(); ctx.setLineDash([]);
    // elements
    const zs = []; let z = 0; S.surfaces.forEach((s) => { zs.push(z); z += s.t; });
    S.surfaces.forEach((s, i) => {
      if (s.glass === 'air' || i + 1 >= S.surfaces.length) return;
      const r = Math.min(SD[i], SD[i + 1]), n = 24, pts = [];
      for (let k = 0; k <= n; k++) { const y = -r + (2 * r * k) / n; pts.push([zs[i] + sag(s.R, Math.abs(y)), y]); }
      for (let k = n; k >= 0; k--) { const y = -r + (2 * r * k) / n; pts.push([zs[i + 1] + sag(S.surfaces[i + 1].R, Math.abs(y)), y]); }
      ctx.beginPath(); pts.forEach(([zz, y], q) => (q ? ctx.lineTo(X(zz), Y(y)) : ctx.moveTo(X(zz), Y(y)))); ctx.closePath();
      const fl = FLOAT.includes(i) && mode === 'float';
      ctx.fillStyle = fl ? 'rgba(106,168,255,0.35)' : 'rgba(160,190,230,0.18)'; ctx.fill();
      ctx.strokeStyle = fl ? '#6aa8ff' : 'rgba(200,220,255,0.6)'; ctx.lineWidth = 1; ctx.stroke();
    });
    // stop
    const si = S.surfaces.findIndex((s) => s.stop);
    if (si >= 0) { ctx.strokeStyle = '#d7b4ff'; ctx.lineWidth = 2; const zz = X(zs[si]), r0 = SD[si] * 0.95; ctx.beginPath(); ctx.moveTo(zz, Y(maxH)); ctx.lineTo(zz, Y(r0)); ctx.moveTo(zz, Y(-maxH)); ctx.lineTo(zz, Y(-r0)); ctx.stroke(); }
    // rays
    fansSet.forEach((fan, k) => {
      ctx.strokeStyle = FCOL[k]; ctx.globalAlpha = 0.75; ctx.lineWidth = 0.9;
      for (const path of fan) { ctx.beginPath(); path.forEach(([, y, zz], q) => { const px = X(Math.max(zMin, zz)), py = Y(y); if (q) ctx.lineTo(px, py); else ctx.moveTo(px, py); }); ctx.stroke(); }
      ctx.globalAlpha = 1;
    });
    // sensor
    ctx.strokeStyle = '#e6e9ef'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(X(S.z), Y(maxH)); ctx.lineTo(X(S.z), Y(-maxH)); ctx.stroke();
    ctx.fillStyle = '#8b93a5'; ctx.font = '11px system-ui, sans-serif'; ctx.textAlign = 'right'; ctx.fillText(t('sensor'), X(S.z) - 4, Y(maxH)); ctx.textAlign = 'left';
  }

  // ---- charts ----
  function drawSweep(ctx, w, hh) {
    if (!SW) return;
    const st = ctl.state;
    plot(ctx, w, hh, {
      title: N_('Blur against magnification'), x: { min: 0, max: M_MAX, label: N_('magnification') }, y: { min: 0, max: Math.max(...SW.unit) * 1100, label: N_('rms blur over the field (µm)') },
      series: [
        { data: SW.ms.map((m, i) => [m, SW.unit[i] * 1000]), color: MODE.unit, width: 2, label: N_('whole lens moves') },
        { data: SW.ms.map((m, i) => [m, SW.float[i] * 1000]), color: MODE.float, width: 2, label: N_('floating doublet (design)') },
        ...(R ? [{ data: [[st.m, R.float.rmsTot * 1000]], color: '#ffffff', width: 0, points: true, label: N_('this travel') }] : []),
      ],
      vlines: [{ x: st.m, color: 'rgba(255,255,255,0.5)' }], legend: true,
    });
  }
  function drawCurves(ctx, w, hh) {
    if (!R) return;
    const S = (c, key) => c.filter((p) => isFinite(p[key])).map((p) => [p.f, p[key]]);
    const all = [...R.curvesU, ...R.curvesF].flatMap((p) => [p.zt, p.zs]).filter(isFinite), lim = Math.max(0.3, ...all.map(Math.abs)) * 1.1;
    plot(ctx, w, hh, {
      title: N_('Focus across the field'), x: { min: 0, max: 1, label: N_('image height (share of the corner)') }, y: { min: -lim, max: lim, label: N_('focus behind the image plane (mm)') },
      series: [
        { data: S(R.curvesU, 'zt'), color: MODE.unit, width: 2, label: N_('whole lens: tangential') },
        { data: S(R.curvesU, 'zs'), color: MODE.unit, width: 1.2, dash: [5, 4], label: N_('whole lens: sagittal') },
        { data: S(R.curvesF, 'zt'), color: MODE.float, width: 2, label: N_('floating: tangential') },
        { data: S(R.curvesF, 'zs'), color: MODE.float, width: 1.2, dash: [5, 4], label: N_('floating: sagittal') },
      ],
      hlines: [{ y: 0, color: 'rgba(255,255,255,0.3)' }], legend: true,
    });
  }

  update();

  root.append(rule(String.raw`\[\Delta \approx f\,|m|\]
<p>To focus at magnification \(m\) by moving the whole lens, it must move out from its infinity position by about its focal length times the magnification: for this 100 mm lens at 1 : 5 (\(m = 0.2\)), \(99.5 \times 0.2 = 19.9\) mm; the traced best focus needs 19.4 mm. The lens's balance of errors does not travel with it: its rms blur over the field grows from 7 µm at infinity to 45 µm at 1 : 5 and 82 µm at 1 : 2.5. Moving the rear doublet towards the stop as well, by 2.9 mm at 1 : 5 and 6.6 mm at 1 : 2.5, holds it at 10 µm and 16 µm.</p>`,
    String.raw`\(\Delta = f|m|\) is exact for the image measured from the rear focal point (Newton's \(x' = f\,m\)) in paraxial optics; the best focus of a real lens moves a little differently. The blur figures are for this Double-Gauss at full aperture, f/3, on one common image plane; other designs lose their correction at different rates and in different aberrations.`));
  root.append(theory('Correction at every distance', String.raw`
<div class="theory-cols"><div>
<h3>Why close-ups go soft</h3>
<p>A photographic lens is corrected for one object distance, usually infinity. Olympus's patent US 4,747,677 puts it plainly: "the aberration state when the photographic lens is focused on a near distance object will be worse than the best state", and "the deterioration of the spherical aberration and astigmatism (curvature of field) will be particularly a problem"; for Gauss-type lenses it becomes "remarkable" beyond a magnification of about 1/10. Canon's US 4,871,243 gives the cause: the beam from a near object diverges more, so "the height of incidence of the on-axis light beam on the photograhic lens becomes higher" [sic], and "particularly the meridional image surface becomes more under-corrected than the sagittal image surface".</p>
<p>This page's traces show the same for its Double-Gauss focused as a whole at 1 : 5. On the axis, even at its own best focus, the blur grows from 7 to 12 µm (spherical aberration). At the corner it is 47 µm at its own best focus (coma and astigmatism), and the tangential (meridional) focus there lies 0.7 mm in front of the sagittal one. The common image plane can only split the difference: 37 µm in the centre, 60 µm in the corner.</p>
<h3>A floating group</h3>
<p>A floating system varies an air space between groups while the lens focuses. Nikon's first lens with its "close-range correction" was the NIKKOR-N Auto 24 mm f/2.8 of 1967 (Ohshita); there the separation that changes "makes almost no effect on spherical aberration and makes effect only on astigmatism", so that the astigmatism of close focusing "is canceled out". Olympus found that with one space varied in proportion to the focusing "it is difficult to correct both spherical aberration and astigmatism", and varied two spaces non-linearly; and Canon's macro lens moves its third unit "less (or slower) than the front lens part".</p>
</div><div>
<h3>This page's design</h3>
<p>The rear cemented doublet of the Double-Gauss moves towards the stop by \(a(m)\) while the whole lens moves out: 0.64 mm at 1 : 20, 2.9 mm at 1 : 5 and 6.6 mm at 1 : 2.5, a little faster than in proportion, so a cam would drive it. The travel was solved for this project at eleven magnifications (golden-section search for the least mean square blur at 0, 0.7 and 1 of the field on one common image plane, at 587.6 nm). Two independent air spaces, before and after the doublet, gave almost the same result (10.2 against 10.3 µm at 1 : 5, on a grid of the same rays), and re-optimising them at infinity gains only 0.1 µm, so the improvement comes from floating, not from a better lens. At 486 and 656 nm, each at its own best focus and about its own centroid, the floating lens blurs by 10.3 and 10.5 µm at 1 : 5, so the colour does not undo the gain (lateral colour, the shift between the colours' images, was not compared). The doublet's front surface is concave towards the stop, so its rim reaches the diaphragm before its vertex does: this lens stops at 1 : 2.5 with 1.7 mm to spare, and the travel slider is held 0.5 mm short of the diaphragm. Going closer takes other schemes, such as Olympus's two varied spaces or Canon's units moving at different rates.</p>
<h3>Field curves</h3>
<p>The right-hand chart traces a thin fan in each section around each field point's chief ray and finds where it comes to focus: the tangential and sagittal image surfaces. Their separation is the astigmatism, their common bend the field curvature; on the axis their distance from the image plane comes partly from spherical aberration (the whole aperture focuses away from a thin central fan) and partly from the common plane's compromise across the field.</p>
<h3>Approximations</h3>
<p>One wavelength, 587.6 nm, for the spots; the full f/3 aperture without vignetting; geometric spots (the Airy radius at f/3 is 2.2 µm, smaller than every spot here); rms radius about each spot's centroid, so distortion is not counted; the Double-Gauss prescription of the ray-tracing laboratory; object heights chosen so the images fall at the same heights as at infinity.</p>
</div></div>`));
  root.append(references([
    'Y. Horikawa, T. Imai &amp; Y. Ogata (Olympus), "Lens system having aberrations corrected at near distance focusing", US patent 4,747,677 (1988).',
    'H. Ogawa &amp; T. Matsushita (Canon), "Photographic lens of improved near distance performance", US patent 4,871,243 (1989).',
    'K. Ohshita, "NIKKOR – The Thousand and One Nights No. 14", Nikon Corporation: the NIKKOR-N Auto 24mm f/2.8 of 1967.',
    'S. Chee, J. Ryu &amp; H. Choi, "New optical design method of floating type collimator for microscopic camera inspection", <i>Appl. Sci.</i> <b>11</b>, 6203 (2021).',
  ]));

  return () => { clearTimeout(timer); [pic, sw, fc].forEach((x) => x.destroy()); };
}
