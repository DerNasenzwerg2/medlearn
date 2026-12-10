import { useEffect, useMemo, useRef } from 'react'
import { useGLTF } from '@react-three/drei'
import { useFrame, type ThreeEvent } from '@react-three/fiber'
import * as THREE from 'three'
import manifestJson from '@/content/anatomie/modelManifest.json'
import { SET_ORDER, structureById, type SetId, type Structure } from '@/content/anatomie'

type V3 = [number, number, number]
export interface PartInfo { id: string; en: string | null; group: string; tris: number; centroid: V3; surface: V3; min: V3; max: V3 }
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

export function baseColor(id: string): string {
  if (ORGAN_COLORS[id]) return ORGAN_COLORS[id]
  const s = structureById(id)
  if (s?.layer === 'lunge') return LUNG
  return COLORS.bone
}

/* ---------------- Darstellung ---------------- */

export interface Look {
  color: string
  opacity?: number
  visible?: boolean
  /** leichte Eigenleuchtkraft (Hover/Hervorhebung), 0–1 */
  glow?: number
}

interface ModelProps {
  model: SetModel
  look: (id: string) => Look
  /** 0 = zusammen, 1 = maximal auseinander */
  explode?: number
  clipPlane?: THREE.Plane | null
  interactive?: boolean
  onPick?: (id: string, point: THREE.Vector3) => void
  onHover?: (id: string | null) => void
  /** sofort statt weich überblenden (z. B. bei frameloop="demand") */
  instant?: boolean
}

/** Rendert ein Set zentriert und auf ±1 normiert. Jede Struktur bekommt ein eigenes Material (geteilte Geometrie). */
export function AnatomyModel({ model, look, explode = 0, clipPlane = null, interactive = false, onPick, onHover, instant = false }: ModelProps) {
  const s = 1 / model.radius
  return (
    <group scale={s} position={[-model.center.x * s, -model.center.y * s, -model.center.z * s]}>
      {model.parts.map((p) => (
        <PartMesh key={p.id} part={p} model={model} look={look(p.id)} explode={explode} clipPlane={clipPlane}
          interactive={interactive} onPick={onPick} onHover={onHover} instant={instant} />
      ))}
    </group>
  )
}

const noRaycast = (): void => {}
const tmpColor = new THREE.Color()

function PartMesh({ part, model, look, explode, clipPlane, interactive, onPick, onHover, instant }: { part: Part; model: SetModel; look: Look; explode: number; clipPlane: THREE.Plane | null; interactive: boolean; onPick?: ModelProps['onPick']; onHover?: ModelProps['onHover']; instant: boolean }) {
  const ref = useRef<THREE.Mesh>(null)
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

  useEffect(() => {
    mat.clippingPlanes = clipPlane ? [clipPlane] : []
    mat.side = clipPlane ? THREE.DoubleSide : THREE.FrontSide
    mat.needsUpdate = true
  }, [clipPlane, mat])

  useEffect(() => {
    const transparent = opacity < 0.999
    if (mat.transparent !== transparent) { mat.transparent = transparent; mat.depthWrite = !transparent; mat.needsUpdate = true }
    if (ref.current) ref.current.raycast = visible && interactive && opacity > 0.08 ? THREE.Mesh.prototype.raycast : noRaycast
  }, [opacity, visible, interactive, mat])

  const apply = (k: number): void => {
    const t = target.current
    mat.color.lerp(t.color, k)
    mat.opacity += (t.opacity - mat.opacity) * k
    tmpColor.copy(t.color).multiplyScalar(t.glow * 0.35)
    mat.emissive.lerp(tmpColor, k)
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
    />
  )
}
const tmpV = new THREE.Vector3()
