#!/usr/bin/env node
// Regenerate the README screenshots (docs/screenshots/*.webp) with real-time headless Chrome.
// Usage: npm run screenshots [-- page …]
import { writeFileSync, mkdirSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { launch, serve, sleep } from './lib/browser.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = resolve(ROOT, 'docs/screenshots');
// page → crop box [left, top, right, bottom] in CSS px at 1440 px width (sidebar is 268 px).
// LAB crops are measured from the top of the page's first laboratory, which moves with the text above it.
const LAB = { lab: [296, -8, 1412, 812] };
const PAGES = {
  home: ['', [268, 0, 1440, 680]], foundations: ['foundations', [296, 0, 1412, 760]], catalogue: ['catalogue', [296, 176, 1412, 996]], gallery: ['gallery', [296, 0, 1412, 760]], 'catalogue-entry': ['catalogue?g=diffraction-and-wave-optics&e=airy-disk', [296, 176, 1412, 996]],
  'mission-milkyway': ['mission-milkyway', LAB], 'mission-jupiter': ['mission-jupiter', LAB], 'mission-portrait': ['mission-portrait', LAB], 'mission-eclipse': ['mission-eclipse', LAB], 'mission-led': ['mission-led', LAB], 'mission-choose': ['mission-choose', LAB], 'mission-satellite': ['mission-satellite', LAB], 'mission-exoplanet': ['mission-exoplanet', LAB], 'mission-survey': ['mission-survey', LAB], gear: ['gear', LAB], raytracer: ['raytracer', LAB], dof: ['dof', LAB], 'dof-ladder': ['dof', [296, 20, 1412, 510]], sensor: ['sensor', LAB], projection: ['projection', LAB], perspective: ['perspective', LAB],
  tiltshift: ['tiltshift', LAB], vignetting: ['vignetting', LAB], psf: ['psf', LAB], zernike: ['zernike', LAB],
  mtf: ['mtf', LAB], chromatic: ['chromatic', LAB], bokeh: ['bokeh', LAB], lighting: ['lighting', LAB], underwater: ['underwater', LAB], autofocus: ['autofocus', LAB], computational: ['computational', LAB], flare: ['flare', LAB],
  sampling: ['sampling', LAB], noise: ['noise', LAB], motion: ['motion', LAB], seeing: ['seeing', LAB],
  transits: ['transits', LAB], earthobs: ['earthobs', LAB], telescope: ['telescope', { lab: [296, -47, 1412, 773] }], lensing: ['lensing', LAB], bench: ['bench', LAB], blackhole: ['blackhole', LAB], mirage: ['mirage', LAB], pinhole: ['pinhole', LAB], gaussbeam: ['gaussbeam', LAB], lgs: ['lgs', LAB], zoneplate: ['zoneplate', LAB], sensorflare: ['sensorflare', LAB], nulling: ['nulling', LAB], greenflash: ['greenflash', LAB], purkinje: ['purkinje', LAB], csf: ['csf', LAB], waveplates: ['waveplates', LAB], aplanat: ['aplanat', LAB], hood: ['hood', LAB], dust: ['dust', LAB], scatter: ['scatter', LAB], tir: ['tir', LAB], flattener: ['flattener', LAB], emccd: ['emccd', LAB], metering: ['metering', LAB], pulldown: ['pulldown', LAB], jitter: ['jitter', LAB], bloom: ['bloom', LAB], bsi: ['bsi', LAB], polab: ['polab', LAB], floating: ['floating', LAB], caustics: ['caustics', LAB], halation: ['halation', LAB], sky: ['sky', LAB], corrections: ['corrections', LAB], irphoto: ['irphoto', LAB], trails: ['trails', LAB], stereo: ['stereo', LAB], hdrdisplay: ['hdrdisplay', LAB], ligo: ['ligo', LAB], rv: ['rv', LAB], lasercom: ['lasercom', LAB], startracker: ['startracker', LAB], glint: ['glint', LAB], thermal: ['thermal', LAB], zoom: ['zoom', LAB], ifu: ['ifu', LAB], haze: ['haze', LAB], speckle: ['speckle', LAB], lightfield: ['lightfield', LAB], microlensing: ['microlensing', LAB], nightsky: ['nightsky', LAB], atmospheric: ['atmospheric', LAB], waves: ['waves', LAB], polarisation: ['polarisation', LAB], macro: ['macro', LAB], colour: ['colour', LAB], spectral: ['spectral', LAB], wfs: ['wfs', LAB], filters: ['filters', LAB], spectro: ['spectro', LAB], panorama: ['panorama', LAB], cinema: ['cinema', LAB], hdr: ['hdr', LAB], shake: ['shake', LAB], eye: ['eye', LAB], film: ['film', LAB], vp: ['vp', LAB], interferometry: ['interferometry', LAB], detectors: ['detectors', LAB], adc: ['adc', LAB], lucky: ['lucky', LAB], stacking: ['stacking', LAB], starshade: ['starshade?err=clock&d=1000', LAB], fieldpsf: ['fieldpsf', LAB],
};
const wanted = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(PAGES);
mkdirSync(OUT, { recursive: true });
const site = await serve(ROOT);
const page = await launch({ width: 1440, height: 1400 });
try {
  for (const key of wanted) {
    const [route, crop] = PAGES[key];
    let [l, t, r, b] = crop.lab || crop;
    if (crop.lab) {
      await page.size(1440, 2400);
      await page.goto(site.url + '#/' + route, 7000);
      const y = await page.eval("Math.round(document.querySelector('.lab').getBoundingClientRect().top + scrollY)");
      t += y; b += y;
    }
    await page.size(1440, Math.max(1400, b + 40));
    await page.goto(site.url + '#/' + route, 7000);
    // the crop is in page coordinates from the top: undo a page's own scrolling (an opened catalogue
    // entry scrolls itself into view, which would bring the sticky search bar down over the crop)
    await page.eval('scrollTo(0, 0)');
    await sleep(300);
    const img = await page.screenshot({ clip: { x: l, y: t, width: r - l, height: b - t } });
    writeFileSync(resolve(OUT, key + '.webp'), img);
    console.log(`docs/screenshots/${key}.webp  ${Math.round(img.length / 1024)} KB`);
  }
} finally { await page.close(); site.stop(); }
