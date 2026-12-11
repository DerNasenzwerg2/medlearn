import { useEffect, useMemo, useRef } from 'react'
import { useGLTF } from '@react-three/drei'
import { useFrame, type ThreeEvent } from '@react-three/fiber'
import * as THREE from 'three'
import manifestJson from '@/content/anatomie/modelManifest.json'
import { SET_INFO, SET_ORDER, isContextLayer, structureById, type SetId, type Structure } from '@/content/anatomie'

type V3 = [number, number, number]
/** tast = Tastpunkt einer Pulstaststelle (Gefäßmitte, Modellkoordinaten m; siehe scripts/build-models.mjs) */
export interface PartInfo { id: string; en: string | null; group: string; tris: number; centroid: V3; surface: V3; min: V3; max: V3; tast?: V3 }
interface SetManifest { file: string; lod?: string; bytes: number; min: V3; max: V3; center: V3; parts: PartInfo[] }
export const MANIFEST = manifestJson as unknown as { source: string; sets: Partial<Record<SetId, SetManifest>> }

/** Sets, für die wirklich ein GLB erzeugt wurde */
export const AVAILABLE_SETS: SetId[] = SET_ORDER.filter((s) => !!MANIFEST.sets[s])

export const modelUrl = (s: SetId, lod = false): string => `./models/${s}${lod ? '.lod' : ''}.glb`
/** Draco/Meshopt aus: keine Decoder-Worker/WASM (CSP), Modelle sind nur quantisiert. */
export const preloadSet = (s: SetId, lod = false): void => useGLTF.preload(modelUrl(s, lod), false, false)

export interface Part {
  id: string
  info: PartInfo
  structure: Structure | undefined
  geometry: THREE.BufferGeometry
  position: THREE.Vector3
  scale: THREE.Vector3
  quaternion: THREE.Quaternion
  /** Schwerpunkt in Modellkoordinaten (m) */
  centroid: THREE.Vector3
  /** Oberflächenpunkt nahe dem Schwerpunkt (Ankerpunkt für Beschriftungen) */
  anchor: THREE.Vector3
}

export interface SetModel {
  set: SetId
  parts: Part[]
  byId: Map<string, Part>
  center: THREE.Vector3
  /** halbe größte Ausdehnung (m) – Modell wird auf ±1 normiert */
  radius: number
}

/** Lädt ein Set einmal (useGLTF-Cache) und liefert die Geometrien je Struktur. Materialien erzeugt jede Ansicht selbst. */
export function useSetModel(set: SetId, lod = false): SetModel {
  const gltf = useGLTF(modelUrl(set, lod), false, false)
  return useMemo(() => {
    const m = MANIFEST.sets[set]!
    const infos = new Map(m.parts.map((p) => [p.id, p]))
    const parts: Part[] = []
    gltf.scene.traverse((o) => {
      const mesh = o as THREE.Mesh
      if (!mesh.isMesh) return
      const info = infos.get(mesh.name)
      if (!info) return
      mesh.geometry.computeBoundingSphere()
      parts.push({
        id: mesh.name, info, structure: structureById(mesh.name), geometry: mesh.geometry,
        position: mesh.position.clone(), scale: mesh.scale.clone(), quaternion: mesh.quaternion.clone(),
        centroid: new THREE.Vector3(...info.centroid), anchor: new THREE.Vector3(...info.surface)
      })
    })
    // Reihenfolge wie im Manifest (stabil für Listen)
    parts.sort((a, b) => m.parts.indexOf(a.info) - m.parts.indexOf(b.info))
    const radius = Math.max(m.max[0] - m.min[0], m.max[1] - m.min[1], m.max[2] - m.min[2]) / 2
    return { set, parts, byId: new Map(parts.map((p) => [p.id, p])), center: new THREE.Vector3(...m.center), radius }
  }, [gltf, set])
}

/** Modellkoordinate (m) → normierte Szenenkoordinate (Modell zentriert, ±1) */
export function toScene(model: SetModel, v: THREE.Vector3, out = new THREE.Vector3()): THREE.Vector3 {
  return out.copy(v).sub(model.center).divideScalar(model.radius)
}

/**
 * Kameraeinstellung für eine Struktur in Gefäß-Sets (aus dem Manifest): Ziel = Tastpunkt bzw. Schwerpunkt in
 * Szenenkoordinaten, Blick von vorn leicht zur Körperseite; A. poplitea von hinten, A. tibialis posterior von innen.
 */
export function vesselFocus(set: SetId, id: string): { dir: THREE.Vector3; target: THREE.Vector3; distance: number } | null {
  const m = MANIFEST.sets[set]
  const p = m?.parts.find((x) => x.id === id)
  if (!m || !p || !isVesselSet(set)) return null
  const r = Math.max(m.max[0] - m.min[0], m.max[1] - m.min[1], m.max[2] - m.min[2]) / 2
  const at = new THREE.Vector3(...(p.tast ?? p.centroid))
  const target = at.clone().sub(new THREE.Vector3(...m.center)).divideScalar(r)
  const side = Math.sign(p.centroid[0] - m.center[0])
  const la = structureById(id)?.la
  const dir = la === 'Arteria poplitea' ? new THREE.Vector3(side * 0.3, 0.15, -1)
    : la === 'Arteria tibialis posterior' ? new THREE.Vector3(-side * 1, 0.15, 0.5)
      : new THREE.Vector3(side * 0.35, 0.12, 1)
  return { dir, target, distance: 2.2 }
}

/** Blickrichtung (normiert), aus der eine Struktur gut sichtbar ist – aus dem Manifest, ohne geladenes Modell */
export function faceDir(set: SetId, id: string): THREE.Vector3 {
  const m = MANIFEST.sets[set]
  const p = m?.parts.find((x) => x.id === id)
  if (!m || !p) return new THREE.Vector3(0, 0.08, 1)
  const d = new THREE.Vector3(...p.centroid).sub(new THREE.Vector3(...m.center))
  const r = Math.max(m.max[0] - m.min[0], m.max[1] - m.min[1], m.max[2] - m.min[2]) / 2
  if (d.length() < r * 0.15) d.set(-0.6, 0.25, 1)
  d.y = Math.max(-0.3, Math.min(d.y, 0.9)) * 0.6
  return d.normalize()
}

/* ---------------- Farben ---------------- */

export const COLORS = {
  bone: '#cfc7b8',
  highlight: '#ff4d4d',
  ok: '#3dd68c',
  wrong: '#ff5c5c',
  select: '#ff4d4d'
}

const ORGAN_COLORS: Record<string, string> = {
  FMA7274: '#9c4a43', FMA7234: '#e2cba6', FMA7235: '#e2cba6', FMA7246: '#e2cba6',
  FMA3736: '#b5463d', FMA3768: '#b5463d', FMA3784: '#b5463d', FMA4720: '#4f6fa3', FMA10951: '#4f6fa3',
  FMA7197: '#8a4536', FMA7148: '#c99583', FMA7204: '#93463b', FMA7205: '#93463b', FMA7196: '#7a3a46',
  FMA7202: '#6f8048', FMA7131: '#c48f80', FMA15900: '#d2b391',
  FMA7394: '#cfc5b4', FMA7409: '#cfc5b4', FMA13295: '#a8665b'
}
const LUNG = '#c7a2a0'
/** Arterien mit Pulstaststelle: kräftiges Rot; übrige Arterien des Pulse-Sets etwas dunkler */
const PULSE_ARTERY = '#e5463b'
const ARTERY = '#a8443b'

export function baseColor(id: string): string {
  if (ORGAN_COLORS[id]) return ORGAN_COLORS[id]
  const s = structureById(id)
  if (s?.layer === 'lunge') return LUNG
  if (s?.puls) return PULSE_ARTERY
  if (s?.system === 'herz-kreislauf') return ARTERY
  return COLORS.bone
}

/* ---------------- Sets mit Orientierungsebenen (Pulstaststellen) ---------------- */

/** Grundfarbe, wenn gerade eine andere Struktur rot markiert ist: Gefäße gedämpft, damit das Ziel heraussticht */
export const QUIET_VESSEL = '#6a2f2a'
export function quietColor(id: string, set: SetId): string {
  return isVesselSet(set) && structureById(id)?.system === 'herz-kreislauf' ? QUIET_VESSEL : baseColor(id)
}

/** Set mit dünnen Gefäßen als Lernzielen und Knochen nur zur Orientierung */
export const isVesselSet = (set: SetId): boolean => !!SET_INFO[set].contextLayers?.length
const isVessel = (s: Structure | undefined): boolean => s?.system === 'herz-kreislauf'
/** Knochen in Orientierungsebenen: halbtransparent, solange sie nicht hervorgehoben sind */
const CONTEXT_BONE_OPACITY = 0.34

function adjustLook(set: SetId, s: Structure | undefined, look: Look): Look {
  if (!s || !isVesselSet(set) || isVessel(s) || !isContextLayer(set, s.layer)) return look
  if (look.glow) return look
  return { ...look, opacity: Math.min(look.opacity ?? 1, CONTEXT_BONE_OPACITY) }
}

/** Gefäßhülle (nur Darstellung): Oberfläche entlang der Normalen aufgeblasen – macht dünne Arterien sicht- und klickbar */
function haloGeometry(part: Part, widthM: number): THREE.BufferGeometry {
  const pos = part.geometry.getAttribute('position')
  const nor = part.geometry.getAttribute('normal')
  const out = new Float32Array(pos.count * 3)
  const sx = widthM / part.scale.x, sy = widthM / part.scale.y, sz = widthM / part.scale.z
  for (let i = 0; i < pos.count; i++) {
    out[i * 3] = pos.getX(i) + nor.getX(i) * sx
    out[i * 3 + 1] = pos.getY(i) + nor.getY(i) * sy
    out[i * 3 + 2] = pos.getZ(i) + nor.getZ(i) * sz
  }
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.BufferAttribute(out, 3))
  if (part.geometry.index) g.setIndex(part.geometry.index)
  g.computeBoundingSphere()
  return g
}
const haloCache = new WeakMap<THREE.BufferGeometry, THREE.BufferGeometry>()
function haloFor(part: Part): THREE.BufferGeometry {
  let g = haloCache.get(part.geometry)
  if (!g) { g = haloGeometry(part, part.structure?.puls ? 0.0045 : 0.0025); haloCache.set(part.geometry, g) }
  return g
}

/* ---------------- Darstellung ---------------- */

export interface Look {
  color: string
  opacity?: number
  visible?: boolean
  /** leichte Eigenleuchtkraft (Hover/Hervorhebung), 0–1 */
  glow?: number
  /** Deckkraft der Gefäßhülle (nur Gefäße in Sets mit Orientierungsebenen); Standard abhängig von der Hervorhebung */
  halo?: number
}

interface ModelProps {
  model: SetModel
  look: (id: string) => Look
  /** 0 = zusammen, 1 = maximal auseinander */
  explode?: number
  clipPlane?: THREE.Plane | null
  /** mehrere Schnittebenen (z. B. Ausschnitt um ein Gefäß); ersetzt clipPlane */
  clipPlanes?: THREE.Plane[] | null
  interactive?: boolean
  onPick?: (id: string, point: THREE.Vector3) => void
  onHover?: (id: string | null) => void
  /** sofort statt weich überblenden (z. B. bei frameloop="demand") */
  instant?: boolean
}

/** Rendert ein Set zentriert und auf ±1 normiert. Jede Struktur bekommt ein eigenes Material (geteilte Geometrie). */
export function AnatomyModel({ model, look, explode = 0, clipPlane = null, clipPlanes = null, interactive = false, onPick, onHover, instant = false }: ModelProps) {
  const s = 1 / model.radius
  const planes = useMemo(() => clipPlanes ?? (clipPlane ? [clipPlane] : null), [clipPlanes, clipPlane])
  return (
    <group scale={s} position={[-model.center.x * s, -model.center.y * s, -model.center.z * s]}>
      {model.parts.map((p) => (
        <PartMesh key={p.id} part={p} model={model} look={adjustLook(model.set, p.structure, look(p.id))} explode={explode} clipPlanes={planes}
          interactive={interactive} onPick={onPick} onHover={onHover} instant={instant} halo={isVesselSet(model.set) && isVessel(p.structure)} />
      ))}
    </group>
  )
}

const noRaycast = (): void => {}
const tmpColor = new THREE.Color()

function PartMesh({ part, model, look, explode, clipPlanes, interactive, onPick, onHover, instant, halo }: { part: Part; model: SetModel; look: Look; explode: number; clipPlanes: THREE.Plane[] | null; interactive: boolean; onPick?: ModelProps['onPick']; onHover?: ModelProps['onHover']; instant: boolean; halo: boolean }) {
  const ref = useRef<THREE.Mesh>(null)
  const haloRef = useRef<THREE.Mesh>(null)
  const haloGeo = useMemo(() => (halo ? haloFor(part) : null), [halo, part])
  const haloMat = useMemo(() => (halo ? new THREE.MeshBasicMaterial({ color: look.color, transparent: true, opacity: 0, depthWrite: false, side: THREE.BackSide, toneMapped: false }) : null), [halo]) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => () => haloMat?.dispose(), [haloMat])
  const mat = useMemo(() => new THREE.MeshStandardMaterial({ color: look.color, roughness: 0.62, metalness: 0.0 }), []) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => () => mat.dispose(), [mat])

  const dir = useMemo(() => part.centroid.clone().sub(model.center), [part, model])
  const target = useRef({ color: new THREE.Color(look.color), opacity: 1, glow: 0, offset: new THREE.Vector3() })
  const visible = look.visible !== false
  const opacity = look.opacity ?? 1

  target.current.color.set(look.color)
  target.current.opacity = opacity
  target.current.glow = look.glow ?? 0
  target.current.offset.copy(dir).multiplyScalar(explode * 1.1)
  const haloOpacity = !halo ? 0 : look.halo ?? (look.glow ? 0.55 : look.color === QUIET_VESSEL ? 0.05 : part.structure?.puls ? 0.3 : 0.14) * Math.min(1, opacity * 1.4)

  useEffect(() => {
    mat.clippingPlanes = clipPlanes ?? []
    mat.side = clipPlanes ? THREE.DoubleSide : THREE.FrontSide
    mat.needsUpdate = true
    if (haloMat) { haloMat.clippingPlanes = clipPlanes ?? []; haloMat.needsUpdate = true }
  }, [clipPlanes, mat, haloMat])

  useEffect(() => {
    const transparent = opacity < 0.999
    if (mat.transparent !== transparent) { mat.transparent = transparent; mat.depthWrite = !transparent; mat.needsUpdate = true }
    if (ref.current) ref.current.raycast = visible && interactive && opacity > 0.08 ? THREE.Mesh.prototype.raycast : noRaycast
    // Gefäßhülle als vergrößerte Trefferfläche (Klick/Hover werden an das Gefäß weitergereicht)
    if (haloRef.current) haloRef.current.raycast = visible && interactive && opacity > 0.08 ? THREE.Mesh.prototype.raycast : noRaycast
  }, [opacity, visible, interactive, mat])

  const apply = (k: number): void => {
    const t = target.current
    mat.color.lerp(t.color, k)
    mat.opacity += (t.opacity - mat.opacity) * k
    tmpColor.copy(t.color).multiplyScalar(t.glow * 0.35 + (halo ? 0.12 : 0))
    mat.emissive.lerp(tmpColor, k)
    if (haloMat) { haloMat.color.lerp(t.color, k); haloMat.opacity += (haloOpacity - haloMat.opacity) * k }
    if (ref.current) {
      const want = tmpV.copy(part.position).add(t.offset)
      ref.current.position.lerp(want, k)
    }
  }
  // Geometriewechsel (z. B. LOD → volle Auflösung): Transform sofort übernehmen, nicht überblenden
  useEffect(() => { ref.current?.position.copy(part.position).add(target.current.offset) }, [part])
  useFrame((_, dt) => apply(instant ? 1 : 1 - Math.exp(-dt * 9)))
  useEffect(() => { if (instant) apply(1) }) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <mesh
      ref={ref}
      name={part.id}
      geometry={part.geometry}
      material={mat}
      position={part.position}
      scale={part.scale}
      quaternion={part.quaternion}
      visible={visible}
      onPointerOver={interactive ? (e: ThreeEvent<PointerEvent>) => { e.stopPropagation(); onHover?.(part.id); document.body.style.cursor = 'pointer' } : undefined}
      onPointerOut={interactive ? () => { onHover?.(null); document.body.style.cursor = '' } : undefined}
      onClick={interactive ? (e: ThreeEvent<MouseEvent>) => { if (e.delta > 6) return; e.stopPropagation(); onPick?.(part.id, e.point) } : undefined}
    >
      {haloGeo && haloMat && <mesh ref={haloRef} name={part.id} geometry={haloGeo} material={haloMat} renderOrder={1} />}
    </mesh>
  )
}
const tmpV = new THREE.Vector3()
