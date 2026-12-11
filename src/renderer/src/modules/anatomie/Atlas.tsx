import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Float } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { ChevronDown, ChevronRight, Eye, EyeOff, HeartPulse, RotateCcw, Tags } from 'lucide-react'
import { cx } from '../../design/ui'
import { SET_INFO, MODEL_LICENSE, displayName, structureById, structuresInSet, type SetId } from '@/content/anatomie'
import { AnatomyModel, COLORS, MANIFEST, baseColor, faceDir, toScene, vesselFocus, isVesselSet, quietColor, useSetModel, type Look, type SetModel } from './three/model'
import { TastRings } from './three/TastRings'
import { CameraRig, Stage, VIEWS, type ViewId } from './three/Stage'
import { ModeHeader, SetSwitch, Slider } from './chrome'
import { StructurePanel } from './StructurePanel'

type ClipAxis = 'aus' | 'sagittal' | 'frontal' | 'transversal'

export function Atlas({ set, onSet, onBack, initialStructure }: { set: SetId; onSet: (s: SetId) => void; onBack: () => void; initialStructure?: string }) {
  const [selected, setSelected] = useState<string | null>(initialStructure && structureById(initialStructure)?.sets.includes(set) ? initialStructure : null)
  const [hovered, setHovered] = useState<string | null>(null)
  const [hidden, setHidden] = useState<Set<string>>(new Set())
  const [hiddenLayers, setHiddenLayers] = useState<Set<string>>(new Set())
  const [isolated, setIsolated] = useState(false)
  const [opacity, setOpacity] = useState(1)
  const [explode, setExplode] = useState(0)
  const [clipAxis, setClipAxis] = useState<ClipAxis>('aus')
  const [clipPos, setClipPos] = useState(0)
  const [labels, setLabels] = useState(false)
  const [tast, setTast] = useState(true)
  const [view, setView] = useState<ViewState>(() => initialStructure && structureById(initialStructure)?.sets.includes(set) ? { v: 'anterior', n: 1, ...focusView(set, initialStructure) } : { v: 'anterior', n: 0 })
  const [pointer, setPointer] = useState<{ x: number; y: number } | null>(null)

  // Set-Wechsel: Zustand zurücksetzen
  const prevSet = useRef(set)
  useEffect(() => {
    if (prevSet.current === set) return
    prevSet.current = set
    setSelected(null); setHidden(new Set()); setHiddenLayers(new Set()); setIsolated(false); setExplode(0); setClipAxis('aus')
  }, [set])

  // neue Struktur über die Navigation (z. B. Link aus einem anderen Modul), während der Atlas schon offen ist
  const prevInitial = useRef(initialStructure)
  useEffect(() => {
    if (prevInitial.current === initialStructure) return
    prevInitial.current = initialStructure
    if (initialStructure && structureById(initialStructure)?.sets.includes(set)) { setSelected(initialStructure); setView((x) => ({ v: 'anterior', n: x.n + 1, ...focusView(set, initialStructure) })) }
  }, [initialStructure, set])

  const clipPlane = useMemo(() => new THREE.Plane(new THREE.Vector3(-1, 0, 0), 0), [])
  useEffect(() => {
    const n = clipAxis === 'sagittal' ? [-1, 0, 0] : clipAxis === 'frontal' ? [0, 0, -1] : [0, -1, 0]
    clipPlane.normal.set(n[0], n[1], n[2])
    clipPlane.constant = clipPos * 1.05
  }, [clipAxis, clipPos, clipPlane])

  const isVisible = (id: string): boolean => {
    const s = structureById(id)
    if (isolated && selected) return id === selected
    if (hidden.has(id)) return false
    if (s && hiddenLayers.has(s.layer)) return false
    return true
  }

  const look = (id: string): Look => {
    const sel = id === selected
    const hov = id === hovered && !sel
    return {
      // Gefäß-Sets: bei Auswahl übrige Gefäße gedämpft, damit die gewählte Arterie heraussticht
      color: sel ? COLORS.select : selected && isVesselSet(set) ? quietColor(id, set) : baseColor(id),
      opacity: sel ? 1 : opacity,
      visible: isVisible(id),
      glow: sel ? 0.5 : hov ? 0.9 : 0
    }
  }

  const focus = (id: string): void => { setSelected(id); setView((x) => ({ v: x.v, n: x.n + 1, ...focusView(set, id) })) }
  const sel = selected ? structureById(selected) : undefined
  const info = SET_INFO[set]
  const labelLayer = useRef(new Map<string, HTMLDivElement>()).current
  const labelIds = labels ? structuresInSet(set).map((x) => x.id).filter(isVisible) : selected ? [selected] : []
  // Tastpunkte (nur Sets mit Pulstaststellen): alle bei eingeschaltetem Schalter, sonst nur der ausgewählte
  const tastAll = useMemo(() => (MANIFEST.sets[set]?.parts ?? []).filter((p) => p.tast).map((p) => p.id), [set])
  const tastIds = (tast ? tastAll : tastAll.filter((id) => id === selected)).filter(isVisible)

  return (
    <div className="relative flex h-full bg-black text-white" onPointerMove={(e) => setPointer({ x: e.clientX, y: e.clientY })}>
      <div className="relative min-w-0 flex-1">
        <Stage className="absolute inset-0" clipping onMissed={() => setSelected(null)} view="anterior" minZoom={isVesselSet(set) ? 0.12 : 0.35}>
          <AtlasScene set={set} look={look} explode={explode} clipPlane={clipAxis === 'aus' ? null : clipPlane}
            onPick={(id) => setSelected((cur) => (cur === id ? null : id))} onHover={setHovered}
            labelIds={labelIds} selected={selected} layer={labelLayer} tastIds={tastIds} />
          <CameraRig view={view.v} request={view.n} dir={view.dir} target={view.target} distance={view.distance} />
        </Stage>

        <LabelLayer ids={labelIds} selected={selected} layer={labelLayer} />
        <ModeHeader title="Anatomie entdecken" onBack={onBack} right={<SetSwitch value={set} onChange={onSet} />} />

        {/* Ebenen */}
        <LayerPanel set={set} hidden={hidden} hiddenLayers={hiddenLayers} selected={selected}
          onToggle={(id) => setHidden((h) => toggle(h, id))} onToggleLayer={(l) => setHiddenLayers((h) => toggle(h, l))}
          onSelect={(id) => { focus(id); setHidden((h) => { const n = new Set(h); n.delete(id); return n }) }}
          onShowAll={() => { setHidden(new Set()); setHiddenLayers(new Set()); setIsolated(false) }} />

        {/* Werkzeugleiste */}
        <div className="absolute inset-x-0 bottom-7 z-10 flex justify-center px-6">
          <div className="no-drag flex items-center gap-x-4 rounded-full border border-white/[0.07] bg-black/70 px-4 py-2 backdrop-blur-md">
            <div className="flex items-center gap-0.5">
              {VIEWS.map((v) => (
                <button key={v.id} title={v.label} onClick={() => setView((x) => ({ v: v.id, n: x.n + 1, dir: undefined }))}
                  className={cx('h-7 rounded-full px-2.5 text-[11.5px] font-medium transition-colors', view.v === v.id && view.n > 0 && !view.dir ? 'bg-white/[0.12] text-white' : 'text-white/45 hover:text-white')}>
                  {v.short}
                </button>
              ))}
            </div>
            <Sep />
            <Slider label="Transparenz" value={1 - opacity} onChange={(v) => setOpacity(1 - v)} max={0.9} />
            <Slider label="Explosion" value={explode} onChange={setExplode} />
            <Sep />
            <div className="flex items-center gap-2">
              <select value={clipAxis} onChange={(e) => setClipAxis(e.target.value as ClipAxis)} title="Schnittebene"
                className="h-7 rounded-full border border-white/10 bg-black px-2.5 text-[11.5px] text-white/70 outline-none">
                <option value="aus">Schnitt aus</option>
                <option value="sagittal">Sagittal</option>
                <option value="frontal">Frontal</option>
                <option value="transversal">Transversal</option>
              </select>
              <Slider label="" value={clipPos} min={-1} max={1} onChange={setClipPos} disabled={clipAxis === 'aus'} />
            </div>
            <Sep />
            {tastAll.length > 0 && (
              <button onClick={() => setTast((t) => !t)} title="Tastpunkte zeigen" aria-pressed={tast}
                className={cx('inline-flex h-7 items-center gap-1.5 rounded-full px-2.5 text-[11.5px] font-medium transition-colors', tast ? 'bg-[#ff4d4d]/15 text-[#ff8a80]' : 'text-white/50 hover:text-white')}><HeartPulse size={14} />Tastpunkte</button>
            )}
            <button onClick={() => setLabels((l) => !l)} title="Beschriftungen"
              className={cx('grid h-7 w-7 place-items-center rounded-full transition-colors', labels ? 'bg-white text-black' : 'text-white/50 hover:text-white')}><Tags size={14} /></button>
            <button title="Zurücksetzen" onClick={() => { setSelected(null); setHidden(new Set()); setHiddenLayers(new Set()); setIsolated(false); setOpacity(1); setExplode(0); setClipAxis('aus'); setClipPos(0); setView((x) => ({ v: 'anterior', n: x.n + 1, dir: undefined })) }}
              className="grid h-7 w-7 place-items-center rounded-full text-white/50 transition-colors hover:text-white"><RotateCcw size={14} /></button>
          </div>
        </div>

        <div className="pointer-events-none absolute bottom-2 left-7 right-7 z-10 text-center text-[10px] text-white/25">
          {MODEL_LICENSE} · {info.title}
        </div>

        {/* Hover-Name am Mauszeiger */}
        {hovered && hovered !== selected && pointer && (
          <div className="pointer-events-none fixed z-30 -translate-x-1/2 rounded-full bg-black/80 px-2.5 py-1 text-[12px] text-white/85 backdrop-blur" style={{ left: pointer.x, top: pointer.y - 34 }}>
            {structureById(hovered) ? displayName(structureById(hovered)!) : hovered}
          </div>
        )}
      </div>

      <AnimatePresence initial={false}>
        {sel && (
          <motion.aside key="panel" initial={{ width: 0, opacity: 0 }} animate={{ width: 400, opacity: 1 }} exit={{ width: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }} className="relative z-20 shrink-0 overflow-hidden border-l border-white/[0.07] bg-[#050506]">
            <div className="h-full w-[400px] pt-8">
              <StructurePanel s={sel} onClose={() => { setSelected(null); setIsolated(false) }} onSelect={focus}
                isolated={isolated} onIsolate={() => setIsolated((i) => !i)}
                onHide={() => { setHidden((h) => new Set(h).add(sel.id)); setSelected(null); setIsolated(false) }}
                inModel={new Set(structureIdsOf(set))} />
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </div>
  )
}

interface ViewState { v: ViewId; n: number; dir?: THREE.Vector3; target?: THREE.Vector3; distance?: number }
/** Kamera auf eine Struktur: in Gefäß-Sets vergrößert auf die Arterie, sonst Drehung zur Struktur */
function focusView(set: SetId, id: string): Omit<ViewState, 'v' | 'n'> {
  const f = vesselFocus(set, id)
  return f ? { dir: f.dir, target: f.target, distance: f.distance } : { dir: faceDir(set, id) }
}

const structureIdsOf = (set: SetId): string[] => structuresInSet(set).map((c) => c.id)

function toggle<T>(set: Set<T>, v: T): Set<T> { const n = new Set(set); if (n.has(v)) n.delete(v); else n.add(v); return n }
const Sep = () => <span className="h-4 w-px bg-white/10" />

function AtlasScene({ set, look, explode, clipPlane, onPick, onHover, labelIds, selected, layer, tastIds }: {
  set: SetId; look: (id: string) => Look; explode: number; clipPlane: THREE.Plane | null; onPick: (id: string) => void; onHover: (id: string | null) => void
  labelIds: string[]; selected: string | null; layer: Map<string, HTMLDivElement>; tastIds: string[]
}) {
  const model = useSetModel(set)
  return (
    <Float speed={1.1} rotationIntensity={0.08} floatIntensity={0.35} floatingRange={[-0.03, 0.03]}>
      <AnatomyModel model={model} look={look} explode={explode} clipPlane={clipPlane} interactive onPick={onPick} onHover={onHover} />
      <Labels model={model} explode={explode} ids={labelIds} selected={selected} layer={layer} />
      {tastIds.length > 0 && <TastRings model={model} ids={tastIds} explode={explode} strong={selected} />}
    </Float>
  )
}

/** Beschriftungen: Ankerpunkte als unsichtbare Objekte in der Szene, projiziert auf eine DOM-Ebene außerhalb des Canvas. */
function Labels({ model, explode, ids, selected, layer }: { model: SetModel; explode: number; ids: string[]; selected: string | null; layer: Map<string, HTMLDivElement> }) {
  const refs = useRef(new Map<string, THREE.Object3D>())
  const v = useMemo(() => new THREE.Vector3(), [])
  const c = useMemo(() => new THREE.Vector3(), [])
  useFrame(({ camera, size }) => {
    const camDir = c.copy(camera.position).normalize()
    for (const id of ids) {
      const o = refs.current.get(id), el = layer.get(id)
      if (!o || !el) continue
      o.getWorldPosition(v)
      const facing = id === selected || v.clone().normalize().dot(camDir) > -0.05 || v.length() < 0.25
      v.project(camera)
      const x = (v.x * 0.5 + 0.5) * size.width, y = (-v.y * 0.5 + 0.5) * size.height
      el.style.transform = `translate(${x}px, ${y}px)`
      el.style.opacity = facing && v.z < 1 ? '1' : '0'
    }
  })
  return (
    <>
      {ids.map((id) => {
        const p = model.byId.get(id)
        if (!p) return null
        const off = p.centroid.clone().sub(model.center).multiplyScalar(explode * 1.1)
        const pos = toScene(model, p.anchor.clone().add(off))
        return <object3D key={id} position={pos} ref={(o: THREE.Object3D | null) => { if (o) refs.current.set(id, o); else refs.current.delete(id) }} />
      })}
    </>
  )
}

function LabelLayer({ ids, selected, layer }: { ids: string[]; selected: string | null; layer: Map<string, HTMLDivElement> }) {
  return (
    <div className="pointer-events-none absolute inset-0 z-[5] overflow-hidden">
      {ids.map((id) => {
        const s = structureById(id)
        const strong = id === selected
        return (
          <div key={id} ref={(el) => { if (el) layer.set(id, el); else layer.delete(id) }} className="absolute left-0 top-0 opacity-0 transition-opacity duration-300">
            <div className="flex -translate-x-[3px] -translate-y-1/2 items-center gap-1.5 whitespace-nowrap">
              <span className={cx('h-1.5 w-1.5 rounded-full', strong ? 'bg-[#ff4d4d]' : 'bg-white/80')} />
              <span className={cx('rounded px-1 text-[11px] leading-tight', strong ? 'bg-black/70 text-white' : 'bg-black/45 text-white/75')}>{s ? displayName(s) : id}</span>
            </div>
          </div>
        )
      })}
    </div>
  )
}

function LayerPanel({ set, hidden, hiddenLayers, selected, onToggle, onToggleLayer, onSelect, onShowAll }: {
  set: SetId; hidden: Set<string>; hiddenLayers: Set<string>; selected: string | null
  onToggle: (id: string) => void; onToggleLayer: (l: string) => void; onSelect: (id: string) => void; onShowAll: () => void
}) {
  const [open, setOpen] = useState<string | null>(null)
  const info = SET_INFO[set]
  const ids = structureIdsOf(set)
  return (
    <div className="no-drag absolute left-7 top-28 z-10 w-[230px]">
      <div className="mb-2 flex items-center justify-between">
        <span className="text-[10.5px] font-medium uppercase tracking-[0.18em] text-white/35">Ebenen</span>
        {(hidden.size > 0 || hiddenLayers.size > 0) && <button onClick={onShowAll} className="text-[11px] text-white/45 hover:text-white">alle zeigen</button>}
      </div>
      <div className="max-h-[calc(100vh-260px)] space-y-0.5 overflow-y-auto pr-1">
        {info.layers.map((l) => {
          const members = ids.filter((id) => structureById(id)?.layer === l.id)
          const off = hiddenLayers.has(l.id)
          return (
            <div key={l.id}>
              <div className="group flex h-8 items-center gap-1 rounded-lg px-1.5 hover:bg-white/[0.04]">
                <button onClick={() => setOpen((o) => (o === l.id ? null : l.id))} className="grid h-6 w-5 place-items-center text-white/35">
                  {open === l.id ? <ChevronDown size={13} /> : <ChevronRight size={13} />}
                </button>
                <button onClick={() => setOpen((o) => (o === l.id ? null : l.id))} className={cx('flex-1 truncate text-left text-[12.5px]', off ? 'text-white/30' : 'text-white/75')}>{l.label}</button>
                <span className="num text-[10px] text-white/25">{members.length}</span>
                <button onClick={() => onToggleLayer(l.id)} className="grid h-6 w-6 place-items-center text-white/40 hover:text-white" title={off ? 'Einblenden' : 'Ausblenden'}>
                  {off ? <EyeOff size={13} /> : <Eye size={13} />}
                </button>
              </div>
              {open === l.id && (
                <div className="mb-1 ml-6 space-y-px">
                  {members.map((id) => {
                    const s = structureById(id)!
                    const h = hidden.has(id) || off
                    return (
                      <div key={id} className={cx('flex h-7 items-center gap-1 rounded-md px-1.5', id === selected ? 'bg-[#ff4d4d]/12' : 'hover:bg-white/[0.04]')}>
                        <button onClick={() => onSelect(id)} className={cx('flex-1 truncate text-left text-[12px]', id === selected ? 'text-[#ff8080]' : h ? 'text-white/30' : 'text-white/60')}>{displayName(s)}</button>
                        <button onClick={() => onToggle(id)} className="grid h-6 w-6 place-items-center text-white/30 hover:text-white">{hidden.has(id) ? <EyeOff size={12} /> : <Eye size={12} />}</button>
                      </div>
                    )
                  })}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
