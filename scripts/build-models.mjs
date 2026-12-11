// Modell-Pipeline: BodyParts3D-STL (FMA-IDs) → GLB-Sets für den Anatomie-Atlas.
//
// Quelle: BodyParts3D, © Database Center for Life Science (DBCLS), CC BY-SA 2.1 JP.
// Abgeleitete Modelle stehen unter derselben Lizenz.
//
// Ablauf je Struktur: binäres STL lesen → Koordinaten umrechnen (mm → m, Z-up → Y-up,
// anterior = +Z, links = +X) → Vertices verschweißen → Windungsrichtung prüfen
// (positives Volumen = Normalen außen) → mit meshoptimizer vereinfachen → glatte
// Normalen berechnen → ein Knoten/Mesh pro Struktur (Name = FMA-ID).
// Anschließend KHR_mesh_quantization (von three.js nativ unterstützt, kein Decoder,
// kein WASM – passt zur strikten CSP). Kein Draco, keine meshopt-Kompression.
//
// Sets mit source: 'obj' (z. B. Pulstaststellen) stammen aus BodyParts3D/Anatomography 4.3 (OBJ). Ihre Meshes
// werden genauso verarbeitet; mehrere FJ-Dateien eines Knotens werden einzeln vereinfacht und zusammengeführt.
// Für Pulstaststellen wird zusätzlich ein Tastpunkt berechnet (siehe tastPoint, Regeln in sets.mjs).
//
// Nutzung: node scripts/build-models.mjs [STL-Ordner]   (OBJ-Ordner über BP3D_OBJ_DIR, Abruf: scripts/models/fetch-obj.mjs)
import { readFileSync, writeFileSync, mkdirSync, existsSync, statSync, readdirSync } from 'node:fs'
import { join, resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { Document, NodeIO } from '@gltf-transform/core'
import { KHRMeshQuantization } from '@gltf-transform/extensions'
import { quantize, prune, dedup } from '@gltf-transform/functions'
import { MeshoptSimplifier } from 'meshoptimizer'
import { SETS } from './models/sets.mjs'
import { renderSplash } from './models/splash.mjs'

const here = dirname(fileURLToPath(import.meta.url))
const root = resolve(here, '..')
const STL_DIR = resolve(process.argv[2] ?? '/home/user/kevin-mattheus-moerman/bodyparts3d/assets/BodyParts3D_data/stl')
const NAMES_DIR = resolve(STL_DIR, '..')
const OBJ_DIR = resolve(process.env.BP3D_OBJ_DIR ?? '/home/user/bodyparts3d-4.3/obj')
const objFiles = existsSync(OBJ_DIR) ? readdirSync(OBJ_DIR).filter((f) => f.endsWith('.obj')) : []
const objPath = (fj) => { const f = objFiles.find((x) => x.startsWith(`${fj}_`)); return f ? join(OBJ_DIR, f) : null }
const OUT = join(root, 'src/renderer/public/models')
mkdirSync(OUT, { recursive: true })

// englische FMA-Namen (parts_list_e.txt + composite_parts.txt, Tab-getrennt)
const names = new Map()
for (const f of ['parts_list_e.txt', 'composite_parts.txt']) {
  const p = join(NAMES_DIR, f)
  if (!existsSync(p)) continue
  for (const line of readFileSync(p, 'utf8').split(/\r?\n/)) {
    const [id, en] = line.split('\t')
    if (id && en && /^FMA\d+$/.test(id) && !names.has(id)) names.set(id, en.trim())
  }
}
// Ergänzung aus FMA.csv (FMAID,Preferred_Label,…) für Strukturen, die nur im OBJ-Satz vorkommen
if (existsSync(join(NAMES_DIR, 'FMA.csv'))) {
  for (const line of readFileSync(join(NAMES_DIR, 'FMA.csv'), 'utf8').split(/\r?\n/)) {
    const m = /^(\d+),("?)(.*?)\2,\d*$/.exec(line)
    if (m && !names.has(`FMA${m[1]}`)) names.set(`FMA${m[1]}`, m[3].toLowerCase())
  }
}

/** Binäres STL → Float32Array (9 Werte pro Dreieck), bereits in Zielkoordinaten (Meter, Y-up). */
function readStl(path) {
  const buf = readFileSync(path)
  const n = buf.readUInt32LE(80)
  if (84 + n * 50 !== buf.length) throw new Error(`${path}: kein binäres STL oder beschädigt`)
  const out = new Float32Array(n * 9)
  for (let t = 0; t < n; t++) {
    const o = 84 + t * 50 + 12
    for (let v = 0; v < 3; v++) {
      const x = buf.readFloatLE(o + v * 12), y = buf.readFloatLE(o + v * 12 + 4), z = buf.readFloatLE(o + v * 12 + 8)
      // BodyParts3D: X = links(+), Y = posterior(+), Z = kranial(+), Einheit mm
      out[t * 9 + v * 3] = x / 1000
      out[t * 9 + v * 3 + 1] = z / 1000
      out[t * 9 + v * 3 + 2] = -y / 1000
    }
  }
  return out
}

/** Wavefront-OBJ (BodyParts3D 4.3: nur v/vn/f, Dreiecke, Einheit mm) → Float32Array wie readStl. */
function readObjRaw(path) {
  const v = []
  const tri = []
  for (const line of readFileSync(path, 'utf8').split(/\r?\n/)) {
    if (line.startsWith('v ')) { const [, x, y, z] = line.trim().split(/\s+/); v.push(+x, +y, +z) }
    else if (line.startsWith('f ')) {
      const idx = line.trim().split(/\s+/).slice(1).map((t) => parseInt(t, 10) - 1)
      for (let k = 1; k + 1 < idx.length; k++) tri.push(idx[0], idx[k], idx[k + 1])
    }
  }
  return { v, tri }
}
function readObj(path) {
  const { v, tri } = readObjRaw(path)
  const out = new Float32Array(tri.length * 3)
  for (let i = 0; i < tri.length; i++) {
    const o = tri[i] * 3
    out[i * 3] = v[o] / 1000; out[i * 3 + 1] = v[o + 2] / 1000; out[i * 3 + 2] = -v[o + 1] / 1000
  }
  return out
}
/** Vertices eines OBJ in Quellkoordinaten (mm), für Tastpunkt-Regeln */
function objVertsMm(fj) {
  const { v } = readObjRaw(objPath(fj))
  return v
}

/** Verschweißt identische Positionen → indizierte Geometrie. */
function weld(tri) {
  const map = new Map()
  const pos = []
  const idx = new Uint32Array(tri.length / 3)
  for (let i = 0; i < tri.length / 3; i++) {
    const x = tri[i * 3], y = tri[i * 3 + 1], z = tri[i * 3 + 2]
    const key = `${x},${y},${z}`
    let k = map.get(key)
    if (k === undefined) { k = pos.length / 3; pos.push(x, y, z); map.set(key, k) }
    idx[i] = k
  }
  // degenerierte Dreiecke entfernen
  const clean = []
  for (let t = 0; t < idx.length; t += 3) {
    const a = idx[t], b = idx[t + 1], c = idx[t + 2]
    if (a !== b && b !== c && a !== c) clean.push(a, b, c)
  }
  return { positions: new Float32Array(pos), indices: new Uint32Array(clean) }
}

function signedVolume(p, ix) {
  let v = 0
  for (let t = 0; t < ix.length; t += 3) {
    const a = ix[t] * 3, b = ix[t + 1] * 3, c = ix[t + 2] * 3
    v += p[a] * (p[b + 1] * p[c + 2] - p[b + 2] * p[c + 1]) - p[a + 1] * (p[b] * p[c + 2] - p[b + 2] * p[c]) + p[a + 2] * (p[b] * p[c + 1] - p[b + 1] * p[c])
  }
  return v / 6
}

function compact(positions, indices) {
  const remap = new Int32Array(positions.length / 3).fill(-1)
  const pos = []
  const out = new Uint32Array(indices.length)
  for (let i = 0; i < indices.length; i++) {
    const o = indices[i]
    if (remap[o] < 0) { remap[o] = pos.length / 3; pos.push(positions[o * 3], positions[o * 3 + 1], positions[o * 3 + 2]) }
    out[i] = remap[o]
  }
  return { positions: new Float32Array(pos), indices: out }
}

/** flächengewichtete, glatte Vertexnormalen */
function smoothNormals(p, ix) {
  const n = new Float32Array(p.length)
  for (let t = 0; t < ix.length; t += 3) {
    const a = ix[t] * 3, b = ix[t + 1] * 3, c = ix[t + 2] * 3
    const ux = p[b] - p[a], uy = p[b + 1] - p[a + 1], uz = p[b + 2] - p[a + 2]
    const vx = p[c] - p[a], vy = p[c + 1] - p[a + 1], vz = p[c + 2] - p[a + 2]
    const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx
    for (const k of [a, b, c]) { n[k] += nx; n[k + 1] += ny; n[k + 2] += nz }
  }
  for (let i = 0; i < n.length; i += 3) {
    const l = Math.hypot(n[i], n[i + 1], n[i + 2]) || 1
    n[i] /= l; n[i + 1] /= l; n[i + 2] /= l
  }
  return n
}

function centroidAndBox(p, ix) {
  // Flächenschwerpunkt (robuster als Vertex-Mittel bei ungleichmäßiger Tessellierung)
  let cx = 0, cy = 0, cz = 0, area = 0
  for (let t = 0; t < ix.length; t += 3) {
    const a = ix[t] * 3, b = ix[t + 1] * 3, c = ix[t + 2] * 3
    const ux = p[b] - p[a], uy = p[b + 1] - p[a + 1], uz = p[b + 2] - p[a + 2]
    const vx = p[c] - p[a], vy = p[c + 1] - p[a + 1], vz = p[c + 2] - p[a + 2]
    const ar = 0.5 * Math.hypot(uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx)
    cx += ar * (p[a] + p[b] + p[c]) / 3; cy += ar * (p[a + 1] + p[b + 1] + p[c + 1]) / 3; cz += ar * (p[a + 2] + p[b + 2] + p[c + 2]) / 3
    area += ar
  }
  const min = [Infinity, Infinity, Infinity], max = [-Infinity, -Infinity, -Infinity]
  for (let i = 0; i < p.length; i += 3) for (let k = 0; k < 3; k++) { min[k] = Math.min(min[k], p[i + k]); max[k] = Math.max(max[k], p[i + k]) }
  // Ankerpunkt: Vertex, der dem Schwerpunkt am nächsten liegt (liegt sicher auf der Oberfläche)
  const c = [cx / area, cy / area, cz / area]
  let best = 0, bd = Infinity
  for (let i = 0; i < p.length; i += 3) {
    const d = (p[i] - c[0]) ** 2 + (p[i + 1] - c[1]) ** 2 + (p[i + 2] - c[2]) ** 2
    if (d < bd) { bd = d; best = i }
  }
  const r6 = (x) => Math.round(x * 1e5) / 1e5
  return { centroid: c.map(r6), surface: [p[best], p[best + 1], p[best + 2]].map(r6), min: min.map(r6), max: max.map(r6) }
}

const cache = new Map()
/** Ein Mesh aufbereiten: verschweißen, Windung prüfen, vereinfachen. */
function prepare(tri, maxTris, error) {
  let { positions, indices } = weld(tri)
  const rawTris = indices.length / 3
  if (signedVolume(positions, indices) < 0) {
    for (let t = 0; t < indices.length; t += 3) { const s = indices[t + 1]; indices[t + 1] = indices[t + 2]; indices[t + 2] = s }
  }
  if (rawTris > maxTris) {
    const [simplified] = MeshoptSimplifier.simplify(indices, positions, 3, maxTris * 3, error, [])
    indices = simplified
  }
  ;({ positions, indices } = compact(positions, indices))
  return { positions, indices, rawTris }
}

/** OBJ-Teil: jede FJ-Datei einzeln aufbereiten (maxTris je Datei) und zu einem Mesh zusammenführen. */
function processObjPart(id, files, maxTris, error) {
  const key = `obj:${id}:${maxTris}:${error}`
  if (cache.has(key)) return cache.get(key)
  const pos = [], idx = []
  let rawTris = 0
  for (const fj of files) {
    const r = prepare(readObj(objPath(fj)), maxTris, error)
    const base = pos.length / 3
    for (const x of r.positions) pos.push(x)
    for (const i of r.indices) idx.push(i + base)
    rawTris += r.rawTris
  }
  const positions = new Float32Array(pos), indices = new Uint32Array(idx)
  const normals = smoothNormals(positions, indices)
  const res = { positions, indices, normals, rawTris, tris: indices.length / 3, ...centroidAndBox(positions, indices) }
  cache.set(key, res)
  return res
}

/** mm (BodyParts3D: X links, Y posterior, Z kranial) → Modellkoordinaten (m, Y-up, anterior +Z) */
const toModel = (x, y, z) => [x / 1000, z / 1000, -y / 1000]
const HEART_MM = [10, -120, 1250] // ungefähr Aortenwurzel – bestimmt das herznahe Gefäßende

/**
 * Tastpunkt einer Pulstaststelle aus dem Original-Mesh (mm, unvereinfacht):
 * level → Gefäßquerschnitt in der Höhe (Z) Referenzknochen-Ende + offset;
 * t     → Querschnitt bei Anteil t der Länge entlang der Hauptachse (PCA), ab herznahem Ende.
 * Ergebnis = Mittelpunkt der Gefäß-Vertices im Querschnitt (±2,5 mm), also die Gefäßmitte.
 */
function tastPoint(files, rule) {
  const v = files.flatMap((fj) => objVertsMm(fj))
  const n = v.length / 3
  const pts = Array.from({ length: n }, (_, i) => [v[i * 3], v[i * 3 + 1], v[i * 3 + 2]])
  let key, at
  if (rule.level) {
    const ref = objVertsMm(rule.level.ref)
    let ext = rule.level.end === 'min' ? Infinity : -Infinity
    for (let i = 2; i < ref.length; i += 3) ext = rule.level.end === 'min' ? Math.min(ext, ref[i]) : Math.max(ext, ref[i])
    at = ext + rule.level.offset
    key = (p) => p[2]
  } else {
    const c = [0, 1, 2].map((k) => pts.reduce((a, p) => a + p[k], 0) / n)
    // Hauptachse per Potenziteration auf der Kovarianzmatrix
    const C = [[0, 0, 0], [0, 0, 0], [0, 0, 0]]
    for (const p of pts) for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) C[a][b] += (p[a] - c[a]) * (p[b] - c[b])
    let ax = [1, 1, 1]
    for (let it = 0; it < 50; it++) { const nx = [0, 1, 2].map((a) => C[a][0] * ax[0] + C[a][1] * ax[1] + C[a][2] * ax[2]); const l = Math.hypot(...nx); ax = nx.map((x) => x / l) }
    const proj = (p) => (p[0] - c[0]) * ax[0] + (p[1] - c[1]) * ax[1] + (p[2] - c[2]) * ax[2]
    let lo = Infinity, hi = -Infinity
    for (const p of pts) { const s = proj(p); lo = Math.min(lo, s); hi = Math.max(hi, s) }
    const endPt = (s) => c.map((x, k) => x + ax[k] * s)
    const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2])
    const loIsProximal = dist(endPt(lo), HEART_MM) <= dist(endPt(hi), HEART_MM)
    at = loIsProximal ? lo + (hi - lo) * rule.t : hi - (hi - lo) * rule.t
    key = proj
  }
  let sel = pts.filter((p) => Math.abs(key(p) - at) <= 2.5)
  if (sel.length < 3) sel = pts.slice().sort((a, b) => Math.abs(key(a) - at) - Math.abs(key(b) - at)).slice(0, 12)
  const m = [0, 1, 2].map((k) => sel.reduce((a, p) => a + p[k], 0) / sel.length)
  return toModel(...m).map((x) => Math.round(x * 1e5) / 1e5)
}

function processPart(id, maxTris, error) {
  const key = `${id}:${maxTris}:${error}`
  if (cache.has(key)) return cache.get(key)
  const tri = readStl(join(STL_DIR, `${id}.stl`))
  let { positions, indices } = weld(tri)
  const rawTris = indices.length / 3
  if (signedVolume(positions, indices) < 0) {
    for (let t = 0; t < indices.length; t += 3) { const s = indices[t + 1]; indices[t + 1] = indices[t + 2]; indices[t + 2] = s }
  }
  if (rawTris > maxTris) {
    const [simplified] = MeshoptSimplifier.simplify(indices, positions, 3, maxTris * 3, error, [])
    indices = simplified
  }
  ;({ positions, indices } = compact(positions, indices))
  const normals = smoothNormals(positions, indices)
  const res = { positions, indices, normals, rawTris, tris: indices.length / 3, ...centroidAndBox(positions, indices) }
  cache.set(key, res)
  return res
}

await MeshoptSimplifier.ready
const io = new NodeIO().registerExtensions([KHRMeshQuantization])
const manifest = { generated: new Date().toISOString().slice(0, 10), source: 'BodyParts3D, © Database Center for Life Science (DBCLS), CC BY-SA 2.1 JP', units: 'm', up: 'y', anterior: '+z', left: '+x', sets: {} }
let total = 0
const LOD_TRIS = 2500

const isObj = (set) => set.source === 'obj'
const partData = (set, p, maxTris, error) => (isObj(set) ? processObjPart(p.id, p.obj, maxTris, error) : processPart(p.id, maxTris, error))
const partPresent = (set, p) => (isObj(set) ? p.obj.every((fj) => objPath(fj)) : existsSync(join(STL_DIR, `${p.id}.stl`)))

for (const set of SETS) {
  const present = set.parts.filter((p) => partPresent(set, p))
  const missing = set.parts.filter((p) => !present.includes(p))
  if (missing.length) console.log(`  ${set.id}: nicht vorhanden → ${missing.map((m) => m.id).join(', ')}`)
  if (present.length < (set.minParts ?? 3)) { console.log(`✗ ${set.id}: zu wenige Strukturen (${present.length}) – Set entfällt`); continue }

  const doc = new Document()
  doc.createBuffer()
  const scene = doc.createScene(set.id)
  doc.getRoot().setDefaultScene(scene)
  const mat = doc.createMaterial('bone').setBaseColorFactor([0.86, 0.84, 0.8, 1]).setRoughnessFactor(0.75).setMetallicFactor(0)
  const parts = []
  for (const p of present) {
    const r = partData(set, p, p.maxTris ?? set.maxTris, p.error ?? set.error)
    const prim = doc.createPrimitive()
      .setAttribute('POSITION', doc.createAccessor().setType('VEC3').setArray(r.positions))
      .setAttribute('NORMAL', doc.createAccessor().setType('VEC3').setArray(r.normals))
      .setIndices(doc.createAccessor().setType('SCALAR').setArray(r.positions.length / 3 < 65535 ? new Uint16Array(r.indices) : r.indices))
      .setMaterial(mat)
    const mesh = doc.createMesh(p.id).addPrimitive(prim)
    scene.addChild(doc.createNode(p.id).setMesh(mesh).setExtras({ en: names.get(p.id) ?? null, group: p.group }))
    const part = { id: p.id, en: names.get(p.id) ?? null, group: p.group, rawTris: r.rawTris, tris: r.tris, centroid: r.centroid, surface: r.surface, min: r.min, max: r.max }
    if (p.obj) part.source = p.obj
    if (p.tast) part.tast = tastPoint(p.obj, p.tast)
    parts.push(part)
  }
  await doc.transform(dedup(), prune(), quantize({ quantizationVolume: 'scene', quantizePosition: 16, quantizeNormal: 10 }))
  const file = join(OUT, `${set.id}.glb`)
  await io.write(file, doc)
  const size = statSync(file).size
  total += size

  // LOD-Variante (stark vereinfacht) für Nebenansichten, z. B. die seitlichen Modelle im Schreibmodus
  const lod = new Document()
  lod.createBuffer()
  const lodScene = lod.createScene(`${set.id}-lod`)
  lod.getRoot().setDefaultScene(lodScene)
  const lodMat = lod.createMaterial('bone').setBaseColorFactor([0.86, 0.84, 0.8, 1]).setRoughnessFactor(0.75).setMetallicFactor(0)
  for (const p of present) {
    const r = partData(set, p, isObj(set) ? Math.min(LOD_TRIS, Math.max(60, Math.round((p.maxTris ?? set.maxTris) / 3))) : LOD_TRIS, 0.02)
    const prim = lod.createPrimitive()
      .setAttribute('POSITION', lod.createAccessor().setType('VEC3').setArray(r.positions))
      .setAttribute('NORMAL', lod.createAccessor().setType('VEC3').setArray(r.normals))
      .setIndices(lod.createAccessor().setType('SCALAR').setArray(r.positions.length / 3 < 65535 ? new Uint16Array(r.indices) : r.indices))
      .setMaterial(lodMat)
    lodScene.addChild(lod.createNode(p.id).setMesh(lod.createMesh(p.id).addPrimitive(prim)))
  }
  await lod.transform(dedup(), prune(), quantize({ quantizationVolume: 'scene', quantizePosition: 14, quantizeNormal: 8 }))
  const lodFile = join(OUT, `${set.id}.lod.glb`)
  await io.write(lodFile, lod)
  total += statSync(lodFile).size
  const min = [0, 1, 2].map((k) => Math.min(...parts.map((p) => p.min[k])))
  const max = [0, 1, 2].map((k) => Math.max(...parts.map((p) => p.max[k])))
  manifest.sets[set.id] = { file: `${set.id}.glb`, lod: `${set.id}.lod.glb`, bytes: size, min, max, center: min.map((v, k) => Math.round(((v + max[k]) / 2) * 1e5) / 1e5), parts }
  console.log(`✓ ${set.id}.glb  ${parts.length} Strukturen  ${parts.reduce((a, p) => a + p.tris, 0)} Dreiecke  ${(size / 1e6).toFixed(2)} MB  (+ LOD ${(statSync(lodFile).size / 1e6).toFixed(2)} MB)`)
}

writeFileSync(join(OUT, 'manifest.json'), JSON.stringify(manifest, null, 1))
// Kopie für den Renderer (statischer Import; fetch über file:// ist nicht zuverlässig)
writeFileSync(join(root, 'src/renderer/src/content/anatomie/modelManifest.json'), JSON.stringify(manifest))
console.log(`Gesamt: ${(total / 1e6).toFixed(2)} MB`)

// Splash-Bild (Schädel, schwarzer Hintergrund) per Software-Rasterisierung
if (manifest.sets.skull) {
  const skull = SETS.find((s) => s.id === 'skull')
  const meshes = skull.parts.filter((p) => existsSync(join(STL_DIR, `${p.id}.stl`))).map((p) => processPart(p.id, p.maxTris ?? skull.maxTris, p.error ?? skull.error))
  const png = renderSplash(meshes, 900, 1000)
  writeFileSync(join(root, 'src/renderer/public/splash-skull.png'), png)
  console.log('✓ splash-skull.png')
}
