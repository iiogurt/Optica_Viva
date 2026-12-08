// The FDTD of fdtd.js on the GPU (WebGPU compute shaders), for the live picture of #/waves. The
// update is the same Yee scheme in the same order and in the same 32-bit floats: H from E, then E
// from H, the soft source and the intensity sum. The coefficients come from makeSim, so the
// scenes, the absorbing layer and the source are those of the CPU path; a perfect conductor is a
// cell with ca = cb = 0. The source's amplitude for each step is computed on the CPU (in 64 bits)
// and handed over per frame. The browser test in scripts/smoke.mjs checks the GPU fields against
// step() within single-precision tolerance.
import { S } from './fdtd.js';
import { storage, readBack } from './gpu.js';

const WG = 16;
const CODE = /* wgsl */ `
struct P { nx: u32, ny: u32, srcX: u32, pointK: u32, plane: u32, settle: u32, t0: u32, acc: u32 };
@group(0) @binding(0) var<uniform> p: P;
@group(0) @binding(1) var<storage, read_write> Ez: array<f32>;
@group(0) @binding(2) var<storage, read_write> Hx: array<f32>;
@group(0) @binding(3) var<storage, read_write> Hy: array<f32>;
@group(0) @binding(4) var<storage, read> co: array<vec4<f32>>; // ca, cb, da, db
@group(0) @binding(5) var<storage, read_write> I: array<f32>;
@group(0) @binding(6) var<storage, read> amp: array<f32>;
@group(0) @binding(7) var<storage, read> prof: array<f32>;
@group(0) @binding(8) var<storage, read_write> T: array<u32>; // the step counter

@compute @workgroup_size(${WG}, ${WG})
fn updH(@builtin(global_invocation_id) g: vec3<u32>) {
  let x = g.x; let y = g.y;
  if (x >= p.nx || y >= p.ny) { return; }
  let k = y * p.nx + x; let c = co[k];
  if (y < p.ny - 1u) { Hx[k] = c.z * Hx[k] - c.w * (Ez[k + p.nx] - Ez[k]); }
  if (x < p.nx - 1u) { Hy[k] = c.z * Hy[k] + c.w * (Ez[k + 1u] - Ez[k]); }
}

@compute @workgroup_size(${WG}, ${WG})
fn updE(@builtin(global_invocation_id) g: vec3<u32>) {
  let x = g.x; let y = g.y;
  if (x >= p.nx || y >= p.ny) { return; }
  let k = y * p.nx + x; let t = T[0];
  var e = Ez[k];
  if (x >= 1u && y >= 1u) { let c = co[k]; e = c.x * e + c.y * (Hy[k] - Hy[k - 1u] - Hx[k] + Hx[k - p.nx]); }
  let a = amp[t - p.t0];
  if (p.plane == 1u && x == p.srcX) { e = e + 0.5 * a * prof[y]; }
  if (p.plane == 0u && k == p.pointK) { e = e + a; }
  Ez[k] = e;
  let t1 = t + 1u;
  if (p.acc == 1u && t1 > p.settle && (t1 & 1u) == 0u) { I[k] = I[k] + e * e; }
}

@compute @workgroup_size(1)
fn tick() { T[0] = T[0] + 1u; }
`;

// A GPU copy of the simulation sim (from makeSim, not yet stepped). step(n, intensity) advances n
// steps and resolves to { ez, I, nI, t } like the worker task waveStep; the I sum and nI follow
// the CPU's rule (every second step once t > 2.2 nx/S).
export function gpuSim(device, sim) {
  const { nx, ny } = sim, N = nx * ny;
  const co = new Float32Array(4 * N);
  for (let k = 0; k < N; k++) { const pc = sim.pec[k] ? 0 : 1; co[4 * k] = sim.ca[k] * pc; co[4 * k + 1] = sim.cb[k] * pc; co[4 * k + 2] = sim.da[k]; co[4 * k + 3] = sim.db[k]; }
  const sig = ny * 0.3, prof = Float32Array.from({ length: ny }, (_, y) => Math.exp(-(((y - ny / 2) / sig) ** 2)));
  const MAXN = 256;
  const buf = {
    Ez: storage(device, sim.Ez), Hx: storage(device, sim.Hx), Hy: storage(device, sim.Hy), co: storage(device, co),
    I: storage(device, sim.I), amp: storage(device, new Float32Array(MAXN)), prof: storage(device, prof), T: storage(device, new Uint32Array([sim.t, 0, 0, 0])),
    P: device.createBuffer({ size: 32, usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST }),
  };
  const module = device.createShaderModule({ code: CODE });
  const layout = device.createBindGroupLayout({ entries: [
    { binding: 0, visibility: GPUShaderStage.COMPUTE, buffer: { type: 'uniform' } },
    ...[1, 2, 3, 5, 8].map((binding) => ({ binding, visibility: GPUShaderStage.COMPUTE, buffer: { type: 'storage' } })),
    ...[4, 6, 7].map((binding) => ({ binding, visibility: GPUShaderStage.COMPUTE, buffer: { type: 'read-only-storage' } })),
  ] });
  const pl = device.createPipelineLayout({ bindGroupLayouts: [layout] });
  const pipe = (entryPoint) => device.createComputePipeline({ layout: pl, compute: { module, entryPoint } });
  const H = pipe('updH'), E = pipe('updE'), TICK = pipe('tick');
  const group = device.createBindGroup({ layout, entries: [
    { binding: 0, resource: { buffer: buf.P } }, { binding: 1, resource: { buffer: buf.Ez } }, { binding: 2, resource: { buffer: buf.Hx } },
    { binding: 3, resource: { buffer: buf.Hy } }, { binding: 4, resource: { buffer: buf.co } }, { binding: 5, resource: { buffer: buf.I } },
    { binding: 6, resource: { buffer: buf.amp } }, { binding: 7, resource: { buffer: buf.prof } }, { binding: 8, resource: { buffer: buf.T } },
  ] });
  const settle = 2.2 * nx / S, w = (2 * Math.PI * S) / sim.lam;
  const pointK = Math.round(ny / 2) * nx + sim.x0 - Math.round(4 * sim.lam);
  let t = sim.t, nI = sim.nI, dead = false;
  const gx = Math.ceil(nx / WG), gy = Math.ceil(ny / WG);
  function submit(n, acc) {
    const amp = new Float32Array(n);
    for (let s = 0; s < n; s++) { const tt = t + s, ramp = Math.min(1, tt / (3 * sim.lam / S)); amp[s] = Math.sin(w * tt) * ramp; }
    device.queue.writeBuffer(buf.amp, 0, amp);
    device.queue.writeBuffer(buf.P, 0, new Uint32Array([nx, ny, sim.srcX, sim.source === 'point' ? pointK : 0xffffffff, sim.source === 'point' ? 0 : 1, Math.floor(settle), t, acc ? 1 : 0]));
    const enc = device.createCommandEncoder(), pass = enc.beginComputePass();
    pass.setBindGroup(0, group);
    for (let s = 0; s < n; s++) {
      pass.setPipeline(H); pass.dispatchWorkgroups(gx, gy);
      pass.setPipeline(E); pass.dispatchWorkgroups(gx, gy);
      pass.setPipeline(TICK); pass.dispatchWorkgroups(1);
    }
    pass.end();
    device.queue.submit([enc.finish()]);
    for (let s = 0; s < n; s++) { t++; if (t > settle && t % 2 === 0) nI++; }
  }
  return {
    // the intensity sum is always kept (as on the CPU); `intensity` only decides whether it is read back
    async step(n, intensity = false) {
      if (dead) return null;
      for (let left = n; left > 0; left -= MAXN) submit(Math.min(MAXN, left), true);
      const [ez, I] = await readBack(device, intensity ? [[buf.Ez, N], [buf.I, N]] : [[buf.Ez, N]]);
      return dead ? null : { ez, I: intensity ? I : null, nI, t };
    },
    destroy() { dead = true; for (const b of Object.values(buf)) b.destroy(); },
  };
}
