// Minimaler Software-Rasterizer (Z-Buffer, Lambert + Rim) → Graustufen-PNG auf Schwarz.
// Erzeugt das dezente Schädelbild für den Splashscreen aus den BodyParts3D-Daten.
import { deflateSync } from 'node:zlib'

function crc32(buf) {
  let c, crc = 0xffffffff
  for (let n = 0; n < buf.length; n++) {
    c = (crc ^ buf[n]) & 0xff
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1
    crc = (crc >>> 8) ^ c
  }
  return (crc ^ 0xffffffff) >>> 0
}
function chunk(type, data) {
  const len = Buffer.alloc(4); len.writeUInt32BE(data.length)
  const td = Buffer.concat([Buffer.from(type, 'ascii'), data])
  const crc = Buffer.alloc(4); crc.writeUInt32BE(crc32(td))
  return Buffer.concat([len, td, crc])
}
function png(gray, w, h) {
  const raw = Buffer.alloc((w + 1) * h)
  for (let y = 0; y < h; y++) { raw[y * (w + 1)] = 0; for (let x = 0; x < w; x++) raw[y * (w + 1) + 1 + x] = gray[y * w + x] }
  const ihdr = Buffer.alloc(13)
  ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(h, 4); ihdr[8] = 8; ihdr[9] = 0; ihdr[10] = 0; ihdr[11] = 0; ihdr[12] = 0
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', ihdr), chunk('IDAT', deflateSync(raw, { level: 9 })), chunk('IEND', Buffer.alloc(0))])
}

/** meshes: [{ positions, normals, indices }] in Metern, Y-up, anterior +Z */
export function renderSplash(meshes, W, H) {
  // Bounding Box
  const min = [Infinity, Infinity, Infinity], max = [-Infinity, -Infinity, -Infinity]
  for (const m of meshes) for (let i = 0; i < m.positions.length; i += 3) for (let k = 0; k < 3; k++) { min[k] = Math.min(min[k], m.positions[i + k]); max[k] = Math.max(max[k], m.positions[i + k]) }
  const c = min.map((v, k) => (v + max[k]) / 2)
  // Dreiviertelansicht von vorn-rechts, leicht von oben
  const ay = (-35 * Math.PI) / 180, ax = (8 * Math.PI) / 180
  const rot = (x, y, z) => {
    let X = x * Math.cos(ay) + z * Math.sin(ay), Z = -x * Math.sin(ay) + z * Math.cos(ay)
    const Y = y * Math.cos(ax) - Z * Math.sin(ax); Z = y * Math.sin(ax) + Z * Math.cos(ax)
    return [X, Y, Z]
  }
  const ext = Math.max(max[0] - min[0], max[1] - min[1], max[2] - min[2])
  const s = (Math.min(W, H) * 0.86) / ext
  const zb = new Float32Array(W * H).fill(-Infinity)
  const img = new Float32Array(W * H)
  const L = (() => { const v = [-0.4, 0.6, 0.7]; const l = Math.hypot(...v); return v.map((x) => x / l) })()
  for (const m of meshes) {
    const n = m.positions.length / 3
    const sx = new Float32Array(n), sy = new Float32Array(n), sz = new Float32Array(n), sh = new Float32Array(n)
    for (let i = 0; i < n; i++) {
      const [X, Y, Z] = rot(m.positions[i * 3] - c[0], m.positions[i * 3 + 1] - c[1], m.positions[i * 3 + 2] - c[2])
      sx[i] = W / 2 + X * s; sy[i] = H / 2 - Y * s; sz[i] = Z
      const [nx, ny, nz] = rot(m.normals[i * 3], m.normals[i * 3 + 1], m.normals[i * 3 + 2])
      const lam = Math.max(0, nx * L[0] + ny * L[1] + nz * L[2])
      const rim = Math.pow(1 - Math.max(0, nz), 3)
      sh[i] = Math.min(1, 0.08 + 0.78 * lam + 0.35 * rim)
    }
    const ix = m.indices
    for (let t = 0; t < ix.length; t += 3) {
      const a = ix[t], b = ix[t + 1], d = ix[t + 2]
      const x0 = Math.max(0, Math.floor(Math.min(sx[a], sx[b], sx[d]))), x1 = Math.min(W - 1, Math.ceil(Math.max(sx[a], sx[b], sx[d])))
      const y0 = Math.max(0, Math.floor(Math.min(sy[a], sy[b], sy[d]))), y1 = Math.min(H - 1, Math.ceil(Math.max(sy[a], sy[b], sy[d])))
      const area = (sx[b] - sx[a]) * (sy[d] - sy[a]) - (sx[d] - sx[a]) * (sy[b] - sy[a])
      if (Math.abs(area) < 1e-9) continue
      for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
        const px = x + 0.5, py = y + 0.5
        const w0 = ((sx[b] - px) * (sy[d] - py) - (sx[d] - px) * (sy[b] - py)) / area
        const w1 = ((sx[d] - px) * (sy[a] - py) - (sx[a] - px) * (sy[d] - py)) / area
        const w2 = 1 - w0 - w1
        if (w0 < 0 || w1 < 0 || w2 < 0) continue
        const z = w0 * sz[a] + w1 * sz[b] + w2 * sz[d]
        const k = y * W + x
        if (z > zb[k]) { zb[k] = z; img[k] = w0 * sh[a] + w1 * sh[b] + w2 * sh[d] }
      }
    }
  }
  const gray = new Uint8Array(W * H)
  for (let i = 0; i < gray.length; i++) gray[i] = Math.round(Math.pow(Math.min(1, img[i]), 1 / 1.6) * 235)
  return png(gray, W, H)
}
