// Lädt die in sets.mjs (source: 'obj') benötigten BodyParts3D/Anatomography-4.3-Meshes einzeln herunter.
//
// Daten: BodyParts3D 4.3, © Database Center for Life Science (DBCLS), CC BY-SA 2.1 JP.
// Bezug über den vollständigen, verifizierten 4.3-Spiegel https://github.com/olivercase/body_parts_3d_api
// (Git LFS). Dateinamen kommen aus dem Git-Baum (MANIFEST.csv des Spiegels nennt teils abweichende BP/FMA-Kennungen).
// Es werden nur die gelisteten FJ-Dateien geladen, nicht das ganze Archiv.
//
// Nutzung: node scripts/models/fetch-obj.mjs [Zielordner]   (Standard: $BP3D_OBJ_DIR bzw. /home/user/bodyparts3d-4.3/obj)
// Danach: npm run models
import { existsSync, mkdirSync, writeFileSync, readFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { execFileSync } from 'node:child_process'
import { SETS } from './sets.mjs'

const REPO = 'olivercase/body_parts_3d_api'
const OUT = resolve(process.argv[2] ?? process.env.BP3D_OBJ_DIR ?? '/home/user/bodyparts3d-4.3/obj')
mkdirSync(OUT, { recursive: true })

const want = new Set(SETS.filter((s) => s.source === 'obj').flatMap((s) => s.parts.flatMap((p) => p.obj ?? [])))
// Dateiliste: GitHub-API oder – falls nicht erreichbar – ein partieller Klon (BP3D_CLONE, z. B. git clone --filter=blob:none --no-checkout)
let paths = []
try {
  const tree = await (await fetch(`https://api.github.com/repos/${REPO}/git/trees/main?recursive=1`)).json()
  paths = (tree.tree ?? []).map((t) => t.path)
} catch { /* offline */ }
if (!paths.length && process.env.BP3D_CLONE) paths = execFileSync('git', ['-C', process.env.BP3D_CLONE, 'ls-tree', '--name-only', 'HEAD', 'meshes/'], { encoding: 'utf8' }).split('\n')
const files = new Map()
for (const path of paths) {
  const m = /^meshes\/((FJ\d+M?)_.*\.obj)$/.exec(path)
  if (m && want.has(m[2])) files.set(m[2], m[1])
}
let n = 0
for (const fj of want) {
  const f = files.get(fj)
  if (!f) { console.log(`✗ ${fj} nicht im Manifest`); continue }
  const dest = join(OUT, f)
  if (existsSync(dest) && readFileSync(dest, 'utf8').startsWith('#')) continue
  const res = await fetch(`https://media.githubusercontent.com/media/${REPO}/main/meshes/${encodeURIComponent(f)}`)
  if (!res.ok) { console.log(`✗ ${f}: HTTP ${res.status}`); continue }
  writeFileSync(dest, Buffer.from(await res.arrayBuffer()))
  n++
}
console.log(`${n} Dateien geladen, ${want.size} benötigt → ${OUT}`)
