// The GPU, where the browser offers one (WebGPU). gpuDevice() resolves to a GPUDevice or null:
// no navigator.gpu, no adapter, a failed request or ?gpu=0 in the URL (tests, screenshots, and a
// way to compare with the CPU). Pages keep their CPU path, use the GPU only for pictures, and fall
// back silently; numbers that reach readouts or tests come from the CPU path.
let devP = null;

export function gpuWanted() {
  if (typeof location !== 'object') return true;
  const q = new URLSearchParams(location.search).get('gpu') ?? new URLSearchParams(location.hash.split('?')[1] || '').get('gpu');
  return q !== '0';
}

export function gpuDevice() {
  if (devP) return devP;
  devP = (async () => {
    try {
      if (!gpuWanted() || typeof navigator !== 'object' || !navigator.gpu) return null;
      const adapter = await navigator.gpu.requestAdapter();
      if (!adapter) return null;
      const device = await adapter.requestDevice();
      device.lost.then(() => { devP = null; });
      return device;
    } catch { return null; }
  })();
  return devP;
}

// A storage buffer holding `data` (a typed array), usable as a copy source and destination.
export function storage(device, data, extra = 0) {
  const b = device.createBuffer({ size: Math.max(16, Math.ceil(data.byteLength / 4) * 4), usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_SRC | GPUBufferUsage.COPY_DST | extra });
  device.queue.writeBuffer(b, 0, data);
  return b;
}

// Read buffers back as Float32Arrays: [[buffer, length], …] → [Float32Array, …], in one copy.
export async function readBack(device, list) {
  const bytes = list.reduce((a, [, n]) => a + n * 4, 0);
  const staging = device.createBuffer({ size: bytes, usage: GPUBufferUsage.MAP_READ | GPUBufferUsage.COPY_DST });
  const enc = device.createCommandEncoder();
  let off = 0;
  for (const [b, n] of list) { enc.copyBufferToBuffer(b, 0, staging, off, n * 4); off += n * 4; }
  device.queue.submit([enc.finish()]);
  await staging.mapAsync(GPUMapMode.READ);
  const all = new Float32Array(staging.getMappedRange().slice(0));
  staging.unmap(); staging.destroy();
  off = 0;
  return list.map(([, n]) => { const a = all.subarray(off, off + n); off += n; return a; });
}
