// Translated explanations. The page toolkit passes every block of a laboratory's explanation (idea,
// things to try, rule of thumb, derivation, intuition check, tour steps, exercises) through x().
// js/locales/labs/<id>.js holds the translations as [{ of, de, fr, es }], where `of` is the
// fingerprint of the English block. When the English changes, the fingerprint no longer matches:
// the page shows the new English block, and test/explain.test.mjs fails until it is translated again.
//   node scripts/explain.mjs <id>   lists a laboratory's blocks, their fingerprints and what is missing
import { lang, fill, localNum } from './i18n.js';

// laboratories whose explanation is translated
export const EXPLAINED = new Set([
  'foundations', 'gallery', 'mission-milkyway', 'mission-jupiter', 'mission-portrait',
  'mission-eclipse', 'mission-led', 'mission-choose', 'mission-satellite', 'mission-exoplanet',
  'mission-survey', 'gear', 'raytracer', 'dof', 'sensor', 'projection', 'perspective', 'tiltshift',
  'panorama', 'macro', 'eye', 'aplanat', 'vignetting', 'zoom', 'pinhole', 'thermal', 'bench',
  'caustics', 'flattener', 'tir', 'floating', 'psf', 'zernike', 'mtf',
  'speckle', 'chromatic', 'bokeh', 'waves', 'polarisation', 'waveplates', 'atmospheric', 'haze',
  'mirage', 'greenflash', 'sky', 'gaussbeam', 'scatter', 'zoneplate', 'polab', 'lighting', 'underwater',
  'autofocus', 'computational', 'lightfield', 'corrections', 'sensorflare', 'hood', 'dust', 'flare',
  'sampling', 'metering', 'bloom', 'bsi',
  'noise', 'hdr', 'colour', 'purkinje', 'csf',
  'spectral', 'cinema', 'hdrdisplay', 'stereo', 'pulldown', 'motion', 'shake', 'film', 'halation',
  'irphoto', 'vp', 'seeing', 'lucky', 'wfs', 'lgs', 'filters', 'spectro', 'ifu', 'interferometry',
  'jitter', 'emccd', 'detectors', 'adc', 'stacking', 'microlensing', 'nightsky', 'glint', 'startracker',
  'lasercom', 'rv', 'ligo', 'trails', 'nulling', 'transits', 'earthobs', 'starshade', 'fieldpsf',
  'telescope', 'lensing', 'blackhole',
]);

// FNV-1a (32 bits) of the text with runs of white space collapsed, so re-indenting changes nothing
export function fingerprint(s) {
  let a = 0x811c9dc5;
  for (const c of new TextEncoder().encode(s.replace(/\s+/g, ' ').trim())) a = Math.imul(a ^ c, 0x01000193) >>> 0;
  return a.toString(16).padStart(8, '0');
}

let dict = new Map();
// Called by the router before a page mounts. Returns true when the page's explanation is translated.
export async function loadExplanation(id) {
  dict = new Map();
  if (lang === 'en' || !EXPLAINED.has(id)) return false;
  const { default: blocks } = await import(`../locales/labs/${id}.js`);
  dict = new Map(blocks.map((b) => [b.of, b[lang]]));
  return true;
}

// A block in the chosen language, or in English when it has no translation; {name} is filled from
// vars. A value inside a formula gets TeX's decimal comma, {,}.
export function x(s, vars) {
  const text = (dict.size && dict.get(fingerprint(s))) || s;
  if (!vars || !/\\\(|\\\[/.test(text)) return fill(text, vars);
  return text.replace(/\{(\w+)\}/g, (m, k, at) => {
    if (!(k in vars)) return m;
    const v = localNum(String(vars[k])), before = text.slice(0, at);
    const inMath = Math.max(before.lastIndexOf('\\('), before.lastIndexOf('\\[')) > Math.max(before.lastIndexOf('\\)'), before.lastIndexOf('\\]'));
    return inMath ? v.replace(/(\d),(\d)/g, '$1{,}$2') : v;
  });
}
