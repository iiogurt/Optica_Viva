#!/usr/bin/env node
// Kernel benchmarks (Node, main thread). Prints a Markdown table; in GitHub Actions it is also
// appended to the job summary. Compare runs on the same machine (CI runner or development VM).
// --gpu adds the WebGPU kernels, timed in headless Chrome: on a machine with a GPU they measure it;
// without one (CI, cloud sessions) Chrome runs them on SwiftShader, which checks they run but says
// nothing about a GPU's speed.
import { appendFileSync } from 'node:fs';
import { fft2d } from '../js/lib/fft.js';
import { rasterAperture, psf, zernikeWavefront } from '../js/lib/pupil.js';
import { LENSES, paraxial, aimRay, trace } from '../js/lib/raytrace.js';
import { gaussianBlurRGBA } from '../js/lib/blur.js';
import { probe } from '../js/lib/probe.js';
import { PROBE_REF } from '../js/lib/budget.js';
import { autoSemiDiameters } from '../js/lib/raytrace.js';
import { ghostSystem, renderGhosts } from '../js/lib/ghosts.js';
import { renderLake } from '../js/lib/polar.js';
import { spectralBasis, linspace } from '../js/lib/color.js';
import { dropRadius } from '../js/lib/atmo.js';
import { bokehKernels } from '../js/lib/bokeh.js';
import { makeSim, step } from '../js/lib/fdtd.js';
import { TASKS } from '../js/lib/tasks.js';

const time = (f, reps = 3) => { f(); const t = performance.now(); for (let i = 0; i < reps; i++) f(); return (performance.now() - t) / reps; };
const rows = [];
for (const n of [256, 512]) {
  const re = new Float64Array(n * n), im = new Float64Array(n * n);
  rows.push([`2-D FFT ${n}²`, time(() => fft2d(re, im, n))]);
}
rows.push(['JWST pupil raster 512² (cold)', time(() => rasterAperture({ type: 'jwst', bench: Math.random() }, 512, 128, 4), 1)]);
rows.push(['JWST pupil raster 512² (cached)', time(() => rasterAperture({ type: 'jwst' }, 512, 128, 4))]);
const amp = rasterAperture({ type: 'circle' }, 512, 128, 4);
rows.push(['Monochrome PSF 512²', time(() => psf(amp, null, 512, 0.55))]);
const W = zernikeWavefront(512, 128, { 4: 0.3, 8: 0.2 });
rows.push(['Aberrated PSF 512² (one λ)', time(() => psf(amp, W, 512, 0.55))]);
const L = LENSES.cooke, p = paraxial(L);
rows.push(['1000 aimed rays, Cooke triplet', time(() => { for (let i = 0; i < 1000; i++) { const a = aimRay(L, 587.56, 14, 0, i / 500 - 1, p); trace(L, 587.56, a.p, a.d, { zv: p.zv }); } }, 1)]);
const DG = { ...LENSES['double-gauss'], epd: LENSES['double-gauss'].epd / 2 }, pg = paraxial(DG), lams = linspace(420, 680, 8);
const gsys = ghostSystem(DG, { lambdas: lams, coat: 'mgf2', sd: autoSemiDiameters(LENSES['double-gauss']), stopR: pg.stopR, blades: 7, zImg: pg.zImage });
for (const [label, grid, Wpx] of [['draft', 16, 240], ['refined', 32, 360]]) {
  rows.push([`Real-ray flare ghosts, Double-Gauss, 8 λ (${label})`, time(() => renderGhosts(gsys, { theta: [0.065, 0.048], basis: spectralBasis(lams), W: Wpx, grid, cull: 1e-6 }), 1)]);
}
const D = Math.PI / 180;
rows.push(['Polarised lake render 480×270 (Stokes per pixel)', time(() => renderLake({ W: 480, H: 270, hfov: 90 * D, pitch: -12 * D, height: 1.7, sunEl: 30 * D, sunAz: 160 * D, pmax: 0.75, depth: 1.5, cdom: 0.5, ripple: 0.03, pol: true, polAngle: 90 * D }), 2)]);
const rgba = new Uint8ClampedArray(640 * 427 * 4).fill(200);
rows.push(['Gaussian blur 640×427, σ = 8', time(() => gaussianBlurRGBA(rgba, 640, 427, 8))]);

// v1.103: the sizes the budget may now choose
const lams32 = linspace(420, 680, 32), gsys32 = ghostSystem(DG, { lambdas: lams32, coat: 'qhq', sd: autoSemiDiameters(LENSES['double-gauss']), stopR: pg.stopR, blades: 7, zImg: pg.zImage });
rows.push(['Real-ray flare ghosts, Double-Gauss, 32 λ (refined)', time(() => renderGhosts(gsys32, { theta: [0.065, 0.048], basis: spectralBasis(lams32), W: 360, grid: 32, cull: 1e-6 }), 1)]);
rows.push(['Mie drop job, 150 µm (one radius of nine, 550 nm)', time(() => dropRadius(550, 150, 0.1, 4, 9, 2), 2)]);
const DGl = LENSES['double-gauss'], sdDG = autoSemiDiameters(DGl), G3 = [-1, 0, 1], fields = G3.flatMap((fy) => G3.map((fx) => [fx * 16, fy * 10.7]));
for (const n of [8, 16]) { const l = linspace(420, 680, n); rows.push([`Traced bokeh, 18 kernels, ${n} λ`, time(() => bokehKernels({ lens: DGl, sd: sdDG, lambdas: l, basis: spectralBasis(l), focus: 1500, near: 750, stop: 0.6, blades: 9, round: 0.55, fields, K: 112, grid: 36 }), 1)]); }
const pc = paraxial(L), sdC = autoSemiDiameters(L);
for (const n of [256, 512]) rows.push([`Traced lens PSF ${n}², Cooke at 14°`, time(() => TASKS.lensPSF({ lens: L, sd: sdC, theta: 14, zImg: pc.zImage, N: pc.efl / L.epd, n }), 2)]);
const fd = makeSim({ nx: 280, ny: 190, lam: 12, x0: 90, scene: 'double', p: { w: 18, d: 48 } });
rows.push(['FDTD 280 × 190, 4 steps (one CPU frame)', time(() => step(fd, 4), 20)]);

rows.push([`Budget probe (reference ${PROBE_REF} ms)`, probe()]);

if (process.argv.includes('--gpu')) {
  const { launch, serveStatic } = await import('./lib/browser.mjs');
  const { fileURLToPath } = await import('node:url');
  const site = await serveStatic(fileURLToPath(new URL('..', import.meta.url)));
  const page = await launch({ flags: ['--enable-unsafe-webgpu', ...(process.argv.includes('--swiftshader') ? ['--use-webgpu-adapter=swiftshader'] : [])] });
  await page.goto(site.url, 800);
  const r = await page.eval(`(async () => {
    const { gpuDevice } = await import('./js/lib/gpu.js');
    const { gpuSim } = await import('./js/lib/fdtdgpu.js');
    const { makeSim } = await import('./js/lib/fdtd.js');
    const dev = await gpuDevice();
    if (!dev) return null;
    const info = dev.adapterInfo || {};
    const g = gpuSim(dev, makeSim({ nx: 1024, ny: 695, lam: 43.9, x0: 329, scene: 'double', abs: 102, p: { w: 66, d: 176 } }));
    await g.step(15);
    const t = performance.now(); for (let i = 0; i < 5; i++) await g.step(15); const ms = (performance.now() - t) / 5;
    g.destroy();
    return { ms, name: [info.vendor, info.architecture, info.device].filter(Boolean).join(' ') || 'unknown adapter' };
  })()`);
  await page.close(); await site.stop();
  if (r) rows.push([`FDTD 1024 × 695, 15 steps + read-back (one GPU frame; ${r.name})`, r.ms]);
  else rows.push(['FDTD on the GPU: no WebGPU adapter (try --swiftshader)', NaN]);
}


const md = ['| Kernel | Time (ms) |', '|---|---:|', ...rows.map(([k, v]) => `| ${k} | ${v.toFixed(1)} |`)].join('\n');
console.log(md);
if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, `### Kernel benchmarks (${process.version}, ${process.arch})\n\n${md}\n`);
