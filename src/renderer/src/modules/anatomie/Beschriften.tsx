import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { Button, cx } from '../../design/ui'
import { displayName, isContext, structureById, type SetId } from '@/content/anatomie'
import { AnatomyModel, baseColor, isVesselSet, useSetModel, type SetModel } from './three/model'
import { Stage, VIEWS, viewDir, type ViewId } from './three/Stage'
import { ModeHeader, SetSwitch } from './chrome'
import { logStructureAnswer, shuffle, tone } from './lib'

const MAX_LABELS = 6
const DIST = 6

interface Anchor { id: string; x: number; y: number }

/** Standardansicht je Set (Schädel seitlich zeigt die meisten Knochen) */
const DEFAULT_VIEW: Partial<Record<SetId, ViewId>> = { skull: 'links', spine: 'posterior' }

export function Beschriften({ set, onSet, onBack }: { set: SetId; onSet: (s: SetId) => void; onBack: () => void }) {
  const [view, setView] = useState<ViewId>(DEFAULT_VIEW[set] ?? 'anterior')
  const [round, setRound] = useState(0)
  const [anchors, setAnchors] = useState<Anchor[] | null>(null)
  const [placed, setPlaced] = useState<Set<string>>(new Set())
  const [chips, setChips] = useState<string[]>([])
  const [wrongFlash, setWrongFlash] = useState<{ id: string; n: number } | null>(null)
  const [armed, setArmed] = useState<string | null>(null)
  const [mistakes, setMistakes] = useState<Record<string, number>>({})
  const logged = useRef<Set<string>>(new Set())
  const box = useRef<HTMLDivElement>(null)

  useEffect(() => { setView(DEFAULT_VIEW[set] ?? 'anterior') }, [set])
  useEffect(() => { setAnchors(null); setPlaced(new Set()); setChips([]); setMistakes({}); setArmed(null); logged.current = new Set() }, [set, view, round])

  const onAnchors = (list: Anchor[]): void => { setAnchors(list); setChips(shuffle(list.map((a) => a.id))) }

  const tryPlace = (chip: string, clientX: number, clientY: number): boolean => {
    if (!anchors || !box.current) return false
    const r = box.current.getBoundingClientRect()
    const x = clientX - r.left, y = clientY - r.top
    let best: Anchor | null = null, bd = Infinity
    for (const a of anchors) {
      if (placed.has(a.id)) continue
      const d = Math.hypot(a.x - x, a.y - y)
      if (d < bd) { bd = d; best = a }
    }
    if (!best || bd > 44) return false
    return drop(chip, best.id)
  }

  const drop = (chip: string, anchorId: string): boolean => {
    const ok = chip === anchorId
    if (!logged.current.has(chip)) { logged.current.add(chip); logStructureAnswer(chip, ok) }
    if (ok) {
      setPlaced((p) => new Set(p).add(chip)); setChips((c) => c.filter((x) => x !== chip)); tone('ok'); setArmed(null)
      return true
    }
    setMistakes((m) => ({ ...m, [chip]: (m[chip] ?? 0) + 1 }))
    setWrongFlash((w) => ({ id: anchorId, n: (w?.n ?? 0) + 1 })); tone('wrong')
    return false
  }

  const done = anchors !== null && anchors.length > 0 && placed.size === anchors.length
  const errors = Object.values(mistakes).reduce((a, b) => a + b, 0)
  const look = (id: string) => ({ color: placed.has(id) ? '#7fae8f' : baseColor(id) })

  return (
    <div className="relative h-full bg-black text-white">
      <div ref={box} className="absolute inset-0">
        <Stage className="absolute inset-0" controls={false} frameloop="demand" view={view} distance={DIST}>
          <Scene set={set} view={view} round={round} look={look} onAnchors={onAnchors} placedKey={[...placed].join()} />
        </Stage>

        {/* Markierungen */}
        {anchors?.map((a, i) => {
          const isPlaced = placed.has(a.id)
          const s = structureById(a.id)
          const flash = wrongFlash?.id === a.id
          return (
            <motion.button key={`${a.id}-${flash ? wrongFlash?.n : 0}`} onClick={() => armed && !isPlaced && drop(armed, a.id)}
              initial={false} animate={flash ? { x: [0, -6, 6, -3, 0] } : undefined} transition={{ duration: 0.3 }}
              className={cx('no-drag absolute z-10 flex -translate-x-1/2 -translate-y-1/2 items-center gap-2', armed && !isPlaced ? 'cursor-pointer' : 'cursor-default')}
              style={{ left: a.x, top: a.y }}>
              <span className={cx('grid h-6 w-6 place-items-center rounded-full border text-[10.5px] font-medium transition-colors',
                isPlaced ? 'border-[#3dd68c] bg-[#3dd68c] text-black' : flash ? 'border-[#ff5c5c] bg-[#ff5c5c]/20 text-white' : armed ? 'border-white bg-black/70 text-white' : 'border-white/70 bg-black/60 text-white/80')}>
                {i + 1}
              </span>
              {isPlaced && s && <span className="whitespace-nowrap rounded bg-black/70 px-1.5 py-0.5 text-[12px] text-white">{displayName(s)}</span>}
            </motion.button>
          )
        })}
      </div>

      <ModeHeader title="Anatomie beschriften" onBack={onBack} center={<SetSwitch value={set} onChange={onSet} />}
        right={
          <div className="no-drag flex items-center gap-0.5 rounded-full bg-white/[0.04] p-1">
            {VIEWS.map((v) => (
              <button key={v.id} title={v.label} onClick={() => setView(v.id)}
                className={cx('h-7 rounded-full px-2.5 text-[11.5px] font-medium transition-colors', view === v.id ? 'bg-white/[0.12] text-white' : 'text-white/45 hover:text-white')}>{v.short}</button>
            ))}
          </div>
        } />

      {/* Begriffe */}
      <div className="absolute inset-x-0 bottom-9 z-20 flex flex-col items-center gap-3 px-8">
        {anchors && anchors.length === 0 && <div className="text-[13px] text-white/50">In dieser Ansicht sind keine Strukturen gut sichtbar – bitte andere Ansicht wählen.</div>}
        {!done && chips.length > 0 && <div className="text-[11.5px] text-white/40">Begriffe auf die passende Markierung ziehen (oder antippen und Markierung anklicken)</div>}
        <div className="flex flex-wrap justify-center gap-2">
          <AnimatePresence>
            {chips.map((id) => {
              const s = structureById(id)!
              return (
                <motion.div key={id} layout drag dragSnapToOrigin dragMomentum={false} whileDrag={{ scale: 1.06, zIndex: 40 }}
                  initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.8 }}
                  onDragEnd={(e) => { const pe = e as PointerEvent; tryPlace(id, pe.clientX, pe.clientY) }}
                  onClick={() => setArmed((a) => (a === id ? null : id))}
                  className={cx('no-drag cursor-grab select-none rounded-full border px-3.5 py-1.5 text-[13px] active:cursor-grabbing',
                    armed === id ? 'border-white bg-white text-black' : 'border-white/15 bg-[#121214] text-white/85 hover:border-white/35')}>
                  {displayName(s)}
                  {(mistakes[id] ?? 0) > 0 && <span className="ml-1.5 text-[11px] text-[#ff8080]">×{mistakes[id]}</span>}
                </motion.div>
              )
            })}
          </AnimatePresence>
        </div>
        {done && (
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-4 rounded-full border border-white/[0.08] bg-black/80 py-2 pl-5 pr-2 backdrop-blur">
            <span className="text-[13px] text-white/75">Alle {anchors?.length} Begriffe zugeordnet · <span className={errors ? 'text-[#f5a524]' : 'text-[#3dd68c]'}>{errors} Fehlversuch{errors === 1 ? '' : 'e'}</span></span>
            <Button size="sm" variant="primary" onClick={() => setRound((r) => r + 1)}>Neue Auswahl</Button>
            <Button size="sm" variant="ghost" onClick={() => setView(VIEWS[(VIEWS.findIndex((v) => v.id === view) + 1) % VIEWS.length].id)}>Andere Ansicht</Button>
          </motion.div>
        )}
      </div>
      <div className="pointer-events-none absolute bottom-2 right-7 text-[10px] text-white/25">Modell: BodyParts3D (DBCLS) · CC BY-SA 2.1 JP</div>
    </div>
  )
}

function Scene({ set, view, round, look, onAnchors, placedKey }: { set: SetId; view: ViewId; round: number; look: (id: string) => { color: string }; onAnchors: (a: Anchor[]) => void; placedKey: string }) {
  const model = useSetModel(set)
  const { gl, scene, camera, size, invalidate } = useThree()
  const cb = useRef(onAnchors)
  cb.current = onAnchors

  // feste Kamera je Ansicht
  useEffect(() => {
    const p = viewDir(view).normalize().multiplyScalar(DIST)
    camera.position.copy(p)
    camera.up.set(0, 1, 0)
    if (view === 'superior') camera.up.set(0, 0, -1)
    camera.lookAt(0, 0, 0)
    camera.updateMatrixWorld()
    invalidate()
  }, [view, camera, invalidate])

  // Ankerpunkte über ID-Rendering bestimmen (nur sichtbare Flächen)
  useEffect(() => {
    let raf = requestAnimationFrame(() => {
      raf = requestAnimationFrame(() => cb.current(pickAnchors(gl, scene, camera, model, size.width, size.height)))
    })
    return () => cancelAnimationFrame(raf)
  }, [gl, scene, camera, model, size.width, size.height, view, round])

  useEffect(() => { invalidate() }, [placedKey, invalidate])

  return <AnatomyModel model={model} look={look} instant />
}

/** Rendert jede Struktur in eindeutiger Farbe in ein Offscreen-Ziel und wählt gut sichtbare Strukturen + Ankerpixel. */
function pickAnchors(gl: THREE.WebGLRenderer, scene: THREE.Scene, camera: THREE.Camera, model: SetModel, cssW: number, cssH: number): Anchor[] {
  // Gefäß-Sets: höhere Auflösung, damit dünne Arterien genug Pixel bekommen
  const W = isVesselSet(model.set) ? 900 : 400, H = Math.max(1, Math.round((W * cssH) / Math.max(1, cssW)))
  const rt = new THREE.WebGLRenderTarget(W, H)
  const ids = model.parts.map((p) => p.id)
  const index = new Map(ids.map((id, i) => [id, i + 1]))
  const saved: { o: THREE.Mesh; m: THREE.Material | THREE.Material[]; v: boolean }[] = []
  const mats: THREE.Material[] = []
  scene.traverse((o) => {
    const mesh = o as THREE.Mesh
    if (!mesh.isMesh) return
    saved.push({ o: mesh, m: mesh.material, v: mesh.visible })
    const k = index.get(mesh.name)
    // Orientierungsstrukturen (z. B. Knochen bei den Pulstaststellen) sind keine Ziele und verdecken nichts
    if (!k || isContext(model.set, mesh.name)) { mesh.visible = false; return }
    const mat = new THREE.MeshBasicMaterial({ color: new THREE.Color((k * 4) / 255, 0, 0), toneMapped: false })
    mats.push(mat)
    mesh.material = mat
  })
  const bg = scene.background
  scene.background = null
  const prevTarget = gl.getRenderTarget()
  const prevClear = gl.getClearColor(new THREE.Color())
  const prevAlpha = gl.getClearAlpha()
  const prevTone = gl.toneMapping
  gl.toneMapping = THREE.NoToneMapping
  gl.setRenderTarget(rt)
  gl.setClearColor(0x000000, 1)
  gl.clear()
  gl.render(scene, camera)
  const buf = new Uint8Array(W * H * 4)
  gl.readRenderTargetPixels(rt, 0, 0, W, H, buf)
  gl.setRenderTarget(prevTarget)
  gl.setClearColor(prevClear, prevAlpha)
  gl.toneMapping = prevTone
  scene.background = bg
  for (const s of saved) { s.o.material = s.m; s.o.visible = s.v }
  mats.forEach((m) => m.dispose())
  rt.dispose()

  // Pixel je Struktur sammeln
  const px = new Map<number, number[]>()
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const o = (y * W + x) * 4
    const k = Math.round(buf[o] / 4)
    if (!k) continue
    let arr = px.get(k)
    if (!arr) { arr = []; px.set(k, arr) }
    arr.push(x, y)
  }
  // dünne Gefäße bedecken nur wenige Pixel (ihre Hülle wird mitgerendert) → niedrigere Schwelle
  const minPx = isVesselSet(model.set) ? 40 : W * H * 0.0025
  const candidates: Anchor[] = []
  for (const [k, arr] of px) {
    const n = arr.length / 2
    if (n < minPx) continue
    let mx = 0, my = 0
    for (let i = 0; i < arr.length; i += 2) { mx += arr[i]; my += arr[i + 1] }
    mx /= n; my /= n
    // Pixel der Struktur, der dem Mittelwert am nächsten liegt (liegt sicher auf der Struktur)
    let bx = arr[0], by = arr[1], bd = Infinity
    for (let i = 0; i < arr.length; i += 2) { const d = (arr[i] - mx) ** 2 + (arr[i + 1] - my) ** 2; if (d < bd) { bd = d; bx = arr[i]; by = arr[i + 1] } }
    candidates.push({ id: ids[k - 1], x: ((bx + 0.5) / W) * cssW, y: (1 - (by + 0.5) / H) * cssH })
  }
  // zufällige Auswahl mit Mindestabstand
  const chosen: Anchor[] = []
  for (const c of shuffle(candidates)) {
    if (chosen.length >= MAX_LABELS) break
    if (c.y < 130 || c.y > cssH - 150) continue
    if (chosen.every((o) => Math.hypot(o.x - c.x, o.y - c.y) > 70)) chosen.push(c)
  }
  return chosen
}

