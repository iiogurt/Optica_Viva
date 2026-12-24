// Exercises with checked answers. Each one draws its numbers from a seeded generator, computes
// the answer with the same functions the laboratory uses, and can set the laboratory's controls
// so that its readouts show the answer. Shown after the simulation on the laboratories listed here.
import { h, setControl } from './ui.js';
import { uniform } from './random.js';
import { hyperfocal, dofLimits } from './optics.js';
import { SENSORS, diag } from './sensors.js';
import { t } from './i18n.js';
import { x } from './explain.js';

const pick = (u, a) => a[Math.floor(u() * a.length)];
const C_FF = diag(SENSORS.ff) / 1500; // mm, the dof laboratory's default criterion
const num = (v, p = 3) => String(+v.toPrecision(p));

export const EXERCISES = {
  dof: [
    {
      id: 'hyperfocal', title: 'Hyperfocal distance',
      gen: (u) => ({ f: pick(u, [20, 24, 28, 35, 50]), N: pick(u, [5.6, 8, 11, 16]) }),
      q: ({ f, N }) => x('A {f} mm lens on a full-frame camera at f/{N}, with the classic circle of confusion c = {c} µm. At what distance should you focus so that everything from half that distance to infinity looks sharp?', { f, N, c: num(C_FF * 1000) }),
      answer: ({ f, N }) => hyperfocal(f, N, C_FF) / 1000, unit: 'm', tol: 0.03,
      hint: 'The hyperfocal distance is the focal length squared divided by (f-number × circle of confusion), plus the focal length. Keep everything in millimetres.',
      solution: ({ f, N }) => x('H = f²/(N c) + f = {f}² / ({N} × {c} mm) + {f} mm = {H} mm ≈ {Hm} m. Everything from {half} m to infinity is acceptably sharp.', { f, N, c: num(C_FF, 4), H: num(hyperfocal(f, N, C_FF)), Hm: num(hyperfocal(f, N, C_FF) / 1000), half: num(hyperfocal(f, N, C_FF) / 2000) }),
      set: ({ f, N }) => ({ sensor: 'ff', coc: '1500', f, N, s: Math.min(100, +(hyperfocal(f, N, C_FF) / 1000).toPrecision(4)) }),
    },
    {
      id: 'dof-total', title: 'Depth of a portrait',
      gen: (u) => ({ f: pick(u, [50, 85, 105, 135]), N: pick(u, [1.4, 2, 2.8, 4]), s: pick(u, [1.5, 2, 2.5, 3]) }),
      q: ({ f, N, s }) => x('A {f} mm lens at f/{N} on full frame (c = {c} µm), focused at {s} m. How deep is the zone that looks sharp, in centimetres?', { f, N, s, c: num(C_FF * 1000) }),
      answer: ({ f, N, s }) => { const L = dofLimits(f, N, C_FF, s * 1000); return (L.far - L.near) / 10; }, unit: 'cm', tol: 0.05,
      hint: 'Far from the hyperfocal distance, depth of field ≈ 2 N c s² / f². Use millimetres throughout, then convert.',
      solution: ({ f, N, s }) => { const L = dofLimits(f, N, C_FF, s * 1000); return x('Near limit s f²/(f² + N c (s − f)) = {near} m, far limit s f²/(f² − N c (s − f)) = {far} m, so the depth is {d} cm. The shortcut 2 N c s²/f² gives {d0} cm.', { near: num(L.near / 1000, 4), far: num(L.far / 1000, 4), d: num((L.far - L.near) / 10), d0: num(2 * N * C_FF * (s * 1000) ** 2 / f ** 2 / 10) }); },
      set: ({ f, N, s }) => ({ sensor: 'ff', coc: '1500', f, N, s }),
    },
  ],
  mtf: [
    {
      id: 'cutoff', title: 'Diffraction cut-off',
      gen: (u) => ({ N: pick(u, [2.8, 4, 5.6, 8, 11, 16, 22]) }),
      q: ({ N }) => x('A perfect lens at f/{N} in green light (550 nm). What is the finest pattern, in cycles per millimetre, that it passes with any contrast at all?', { N }),
      answer: ({ N }) => 1 / (0.00055 * N), unit: 'cy/mm', tol: 0.02,
      hint: 'The cut-off frequency is 1 / (wavelength × f-number), with the wavelength in millimetres.',
      solution: ({ N }) => x('ν_c = 1/(λN) = 1 / (0.00055 mm × {N}) = {v} cycles/mm.', { N, v: num(1 / (0.00055 * N)) }),
      set: ({ N }) => ({ N, lam: '550', defocus: 0, sa: 0 }),
    },
    {
      id: 'match', title: 'Diffraction meets the pixels',
      gen: (u) => ({ p: pick(u, [2, 2.9, 3.76, 4.3, 5.9]) }),
      q: ({ p }) => x('A sensor has {p} µm pixels. At which f-number does the diffraction cut-off (550 nm) fall to the sensor\'s Nyquist frequency, the finest pattern the pixels can record?', { p }),
      answer: ({ p }) => (2 * p) / 0.55, unit: 'f-number', tol: 0.03,
      hint: 'Set 1/(λN) equal to 1/(2p) and solve for N.',
      solution: ({ p }) => x('1/(λN) = 1/(2p) gives N = 2p/λ = 2 × {p} µm / 0.55 µm = {v}.', { p, v: num((2 * p) / 0.55) }),
      set: ({ p }) => ({ p, N: Math.min(32, +((2 * p) / 0.55).toPrecision(3)), lam: '550' }),
    },
  ],
  psf: [
    {
      id: 'airy', title: 'Size of a star image',
      gen: (u) => ({ N: pick(u, [2.8, 4, 5.6, 8, 11, 16]) }),
      q: ({ N }) => x('A perfect round lens at f/{N} images a star in 550 nm light. How wide, in micrometres, is the bright core out to its first dark ring?', { N }),
      answer: ({ N }) => 2.44 * 0.55 * N, unit: 'µm', tol: 0.03,
      hint: 'The Airy disk diameter is 2.44 × wavelength × f-number.',
      solution: ({ N }) => x('d = 2.44 λ N = 2.44 × 0.55 µm × {N} = {d} µm, or {px} pixels of 4.3 µm.', { N, d: num(2.44 * 0.55 * N), px: num((2.44 * 0.55 * N) / 4.3) }),
      set: ({ N }) => ({ preset: 'circle', band: 'mono', N }),
    },
    {
      id: 'rayleigh', title: 'Telescope resolution',
      gen: (u) => pick(u, [{ key: 'hubble', name: 'Hubble Space Telescope', D: 2.4 }, { key: 'jwst', name: 'James Webb Space Telescope', D: 6.6 }, { key: 'keck', name: 'Keck I telescope', D: 10.95 }, { key: 'elt', name: 'Extremely Large Telescope', D: 39.3 }]),
      q: ({ name, D }) => x('{name}: the aperture is {D} m wide. What is the Rayleigh resolution at 550 nm, in milliarcseconds?', { name, D }),
      answer: ({ D }) => (1.22 * 0.55e-6 / D) * 206265 * 1000, unit: 'mas', tol: 0.03,
      hint: 'θ = 1.22 λ / D in radians; one radian is 206 265 arcseconds.',
      solution: ({ D }) => x('θ = 1.22 × 0.55 × 10⁻⁶ m / {D} m = {rad} µrad = {mas} mas.', { D, rad: num(1.22 * 0.55 / D), mas: num((1.22 * 0.55e-6 / D) * 206265 * 1000) }),
      set: ({ key }) => ({ preset: key, band: 'mono' }),
    },
  ],
  flare: [
    {
      id: 'ghosts', title: 'Counting ghosts',
      gen: (u) => ({ k: pick(u, [4, 6, 8, 10, 12, 14, 16, 20]) }),
      q: ({ k }) => x('A lens has {k} glass–air surfaces. A ghost forms when light reflects off one surface, back off an earlier one, and then reaches the sensor. How many such two-reflection ghosts are there?', { k }),
      answer: ({ k }) => (k * (k - 1)) / 2, unit: 'ghosts', tol: 0,
      hint: 'Every pair of surfaces makes one ghost. How many pairs can you choose from k surfaces?',
      solution: ({ k }) => x('Each pair of surfaces gives one ghost: k(k − 1)/2 = {k} × {k1} / 2 = {n}.', { k, k1: k - 1, n: (k * (k - 1)) / 2 }),
      set: ({ k }) => (k === 10 ? { lens: 'double-gauss' } : k === 6 ? { lens: 'cooke' } : null),
    },
  ],
};

// Read a typed number: accepts a decimal comma and trailing units.
export const parseAnswer = (s) => parseFloat(String(s).trim().replace(/\s/g, '').replace(',', '.'));
export function check(ex, v, typed) {
  const want = ex.answer(v), got = parseAnswer(typed);
  if (!isFinite(got)) return null;
  return ex.tol ? Math.abs(got - want) <= ex.tol * Math.abs(want) : Math.round(got) === Math.round(want) && Math.abs(got - Math.round(got)) < 1e-9;
}

function card(ex, seed0) {
  let seed = seed0, v, tries = 0;
  const q = h('p.ex-q'), input = h('input.ex-in', { type: 'text', inputmode: 'decimal', autocomplete: 'off', 'aria-label': t('Your answer') });
  const verdict = h('p.ex-verdict', { 'aria-live': 'polite' }), sol = h('p.ex-sol');
  const show = h('button.tour-btn', { type: 'button', onClick: () => { sol.textContent = ex.solution(v); sol.hidden = false; } }, t('Show solution'));
  const inLab = h('button.tour-btn', { type: 'button', title: t('Set the controls above so the readouts show this case'), onClick: () => {
    const s = ex.set(v);
    for (const [k, val] of Object.entries(s || {})) if (!setControl(k, val)) console.error(`exercise ${ex.id}: no control "${k}"`);
    (document.querySelector('figure.stage') || document.querySelector('.controls'))?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  } }, t('Set it up in the lab'));
  function fresh() {
    v = ex.gen(uniform(seed));
    tries = 0; q.textContent = ex.q(v); input.value = ''; verdict.textContent = ''; verdict.className = 'ex-verdict';
    sol.hidden = true; inLab.hidden = !ex.set(v);
  }
  const submit = (e) => {
    e.preventDefault();
    const ok = check(ex, v, input.value);
    if (ok === null) { verdict.textContent = t('Type a number.'); return; }
    tries++;
    verdict.className = 'ex-verdict ' + (ok ? 'right' : 'wrong');
    verdict.textContent = ok ? t('Right: {value} {unit}.', { value: num(ex.answer(v), 4), unit: x(ex.unit) }) : tries === 1 ? t('Not yet. Hint:') + ' ' + x(ex.hint) : t('Not yet. Try again, or look at the solution.');
  };
  fresh();
  return h('div.ex', {}, h('h3', {}, x(ex.title)), q,
    h('form.ex-form', { onSubmit: submit }, input, h('span.ex-unit', {}, x(ex.unit)), h('button.tour-btn.primary', { type: 'submit' }, t('Check'))),
    verdict, h('div.ex-tools', {}, show, inLab, h('button.tour-btn', { type: 'button', onClick: () => { seed = (seed + 0x9e3779b9) >>> 0; fresh(); } }, t('New numbers'))), sol);
}

// Called by the router after a page mounts; inserts the exercises before the rule of thumb.
export function exercises(page, id, seed = (Date.now() >>> 0)) {
  const list = EXERCISES[id];
  if (!list) return;
  const el = h('section.block.exercises', { 'aria-label': t('Exercises') }, h('h2', {}, t('Try it yourself')),
    h('p.note', {}, t('Work it out on paper, type your answer, then check it in the laboratory.')),
    h('div.ex-grid', {}, ...list.map((ex, i) => card(ex, seed + i * 7919))));
  const before = page.querySelector('.rung-rule');
  if (before) before.before(el); else page.append(el);
}
