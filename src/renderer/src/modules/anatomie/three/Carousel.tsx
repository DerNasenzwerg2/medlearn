import { Suspense, useMemo, useRef, type MutableRefObject } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import type { SetId } from '@/content/anatomie'
import { AnatomyModel, COLORS, baseColor, useSetModel, type SetModel } from './model'
import { Lights, floorTexture } from './Stage'
import { isDeep } from '../lib'

export type ItemState = 'neutral' | 'correct' | 'wrong'

interface Props {
  set: SetId
  /** Folge der Zielstrukturen (eine pro Aufgabe) */
  track: string[]
  /** aktuelle Position in track */
  pos: number
  state: ItemState
  className?: string
}

/**
 * Drei Modelle in einer Reihe (Referenzbild): links das vorherige (abgedunkelt), Mitte das aktuelle mit
 * rot markierter Zielstruktur, rechts das nächste (angeschnitten, dunkel). Beim Weiterschalten gleitet die Reihe.
 */
export function Carousel({ set, track, pos, state, className }: Props) {
  return (
    <div className={className}>
      <Canvas dpr={[1, 2]} camera={{ position: [0, 0.25, 7.6], fov: 26, near: 0.1, far: 60 }}
        onCreated={({ gl, camera }) => { gl.toneMapping = THREE.ACESFilmicToneMapping; camera.lookAt(0, -0.05, 0) }}>
        <color attach="background" args={['#000000']} />
        <Lights />
        <Suspense fallback={null}>
          <Track set={set} track={track} pos={pos} state={state} />
        </Suspense>
      </Canvas>
    </div>
  )
}

function Track({ set, track, pos, state }: { set: SetId; track: string[]; pos: number; state: ItemState }) {
  const model = useSetModel(set)
  const lod = useSetModel(set, true)
  const shown = useRef(pos)
  const t = useRef(0)
  useFrame((_, dt) => {
    shown.current += (pos - shown.current) * (1 - Math.exp(-dt * 3.2))
    t.current += dt
  })
  return (
    <>
      {track.map((id, i) => (Math.abs(i - pos) <= 2 ? (
        <Item key={i} index={i} id={id} model={i === pos ? model : lod} shown={shown} time={t} current={i === pos} state={i === pos ? state : 'neutral'} />
      ) : null))}
    </>
  )
}

/** x-Position und Größe abhängig vom Abstand zur Mitte (asymmetrisch: rechts angeschnitten) */
function layout(d: number): { x: number; s: number } {
  const pts: [number, number, number][] = [[-3, -13, 0.6], [-2, -9.2, 0.62], [-1, -4.2, 0.7], [0, 0, 1.14], [1, 4.9, 0.72], [2, 9.2, 0.62], [3, 13.5, 0.6]]
  if (d <= -3) return { x: -13, s: 0.6 }
  if (d >= 3) return { x: 13.5, s: 0.6 }
  for (let k = 0; k < pts.length - 1; k++) {
    const [d0, x0, s0] = pts[k], [d1, x1, s1] = pts[k + 1]
    if (d >= d0 && d <= d1) { const f = (d - d0) / (d1 - d0); return { x: x0 + (x1 - x0) * f, s: s0 + (s1 - s0) * f } }
  }
  return { x: 0, s: 1 }
}

/** Drehwinkel, damit die Zielstruktur zur Kamera zeigt (+ leichte Neigung bei kranialen Strukturen) */
function facing(model: SetModel, id: string): { yaw: number; tilt: number } {
  const p = model.byId.get(id)
  if (!p || isDeep(id)) return { yaw: -0.65, tilt: 0.1 }
  const d = p.centroid.clone().sub(model.center)
  const h = Math.hypot(d.x, d.z)
  if (h < model.radius * 0.12) return { yaw: -0.65, tilt: 0.25 }
  const yaw = -Math.atan2(d.x, d.z)
  const tilt = THREE.MathUtils.clamp(Math.atan2(d.y, h) * 0.45, -0.25, 0.45)
  return { yaw, tilt }
}

function Item({ index, id, model, shown, time, current, state }: { index: number; id: string; model: SetModel; shown: MutableRefObject<number>; time: MutableRefObject<number>; current: boolean; state: ItemState }) {
  const outer = useRef<THREE.Group>(null)
  const spin = useRef<THREE.Group>(null)
  const face = useMemo(() => facing(model, id), [model, id])
  const phase = useMemo(() => index * 1.7, [index])
  useFrame((_, dt) => {
    const d = index - shown.current
    const { x, s } = layout(d)
    const g = outer.current
    if (g) {
      g.position.set(x, Math.sin(time.current * 0.9 + phase) * 0.045 + (1 - Math.min(1, Math.abs(d))) * 0.05, -Math.min(2, Math.abs(d)) * 0.9)
      g.scale.setScalar(s)
    }
    const r = spin.current
    if (r) {
      if (Math.abs(d) < 0.5) {
        // aktuelles Modell: zur Zielstruktur gedreht, sanftes Pendeln
        const want = face.yaw + Math.sin(time.current * 0.32 + phase) * 0.38
        r.rotation.y += (want - r.rotation.y) * (1 - Math.exp(-dt * 2.2))
        r.rotation.x += (face.tilt - r.rotation.x) * (1 - Math.exp(-dt * 2.2))
      } else {
        r.rotation.y += dt * 0.16
        r.rotation.x *= 0.98
      }
    }
  })
  const deep = isDeep(id)
  const look = (pid: string) => {
    const target = pid === id
    if (!current) {
      return { color: target ? '#7a2626' : dim(baseColor(pid)), opacity: 1 }
    }
    if (target) return { color: state === 'correct' ? COLORS.ok : COLORS.highlight, glow: 0.35 }
    return { color: baseColor(pid), opacity: deep ? 0.22 : 1 }
  }
  return (
    <group ref={outer}>
      <group ref={spin} rotation={[face.tilt, face.yaw - 0.4, 0]}>
        <AnatomyModel model={model} look={look} />
      </group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.22, 0]} renderOrder={-1}>
        <planeGeometry args={[3.8, 1.5]} />
        <meshBasicMaterial map={floorTexture()} transparent depthWrite={false} opacity={current ? 1 : 0.5} toneMapped={false} />
      </mesh>
    </group>
  )
}

const dimCache = new Map<string, string>()
function dim(hex: string): string {
  let v = dimCache.get(hex)
  if (!v) { v = '#' + new THREE.Color(hex).multiplyScalar(0.32).getHexString(); dimCache.set(hex, v) }
  return v
}
