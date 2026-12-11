import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Billboard } from '@react-three/drei'
import * as THREE from 'three'
import { toScene, type SetModel } from './model'

/**
 * Tastpunkte der Pulstaststellen: kleiner, ruhig pulsierender Ring (etwa 60 Schläge/min) an der Landmarke.
 * Position = manifest.parts[].tast (Gefäßmitte, aus dem Mesh berechnet in scripts/build-models.mjs).
 * Wird immer über dem Modell gezeichnet, damit er auch hinter halbtransparenten Knochen sichtbar bleibt.
 */
export function TastRings({ model, ids, explode = 0, strong, size = 1 }: { model: SetModel; ids: string[]; explode?: number; strong?: string | null; size?: number }) {
  return (
    <>
      {ids.map((id) => {
        const p = model.byId.get(id)
        if (!p?.info.tast) return null
        const off = p.centroid.clone().sub(model.center).multiplyScalar(explode * 1.1)
        const pos = toScene(model, new THREE.Vector3(...p.info.tast).add(off))
        return <Ring key={id} position={pos} strong={id === strong} size={size} />
      })}
    </>
  )
}

const ringGeo = new THREE.RingGeometry(0.78, 1, 48)
const dotGeo = new THREE.CircleGeometry(0.32, 24)

function Ring({ position, strong, size }: { position: THREE.Vector3; strong: boolean; size: number }) {
  const wave = useRef<THREE.Mesh>(null)
  const base = useRef<THREE.Mesh>(null)
  const waveMat = useMemo(() => new THREE.MeshBasicMaterial({ color: '#ff6b5e', transparent: true, depthTest: false, depthWrite: false, toneMapped: false }), [])
  const baseMat = useMemo(() => new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.85, depthTest: false, depthWrite: false, toneMapped: false }), [])
  const group = useRef<THREE.Group>(null)
  const dot = useRef<THREE.Mesh>(null)
  const w = useMemo(() => new THREE.Vector3(), [])
  const ws = useMemo(() => new THREE.Vector3(), [])
  useFrame(({ clock, camera }) => {
    const t = (clock.elapsedTime % 1) // 1 s Periode ≈ 60/min
    // gleichbleibende Bildschirmgröße: Radius proportional zum Kameraabstand
    let r = (strong ? 0.0052 : 0.0038) * size
    if (group.current) r *= group.current.getWorldPosition(w).distanceTo(camera.position) / group.current.getWorldScale(ws).x
    if (wave.current) wave.current.scale.setScalar(r * (1 + t * 1.6))
    waveMat.opacity = (1 - t) * (strong ? 0.95 : 0.75)
    if (base.current) base.current.scale.setScalar(r * (1 + 0.12 * Math.max(0, Math.sin(t * Math.PI * 2))))
    if (dot.current) dot.current.scale.setScalar(r)
  })
  return (
    <Billboard ref={group} position={position}>
      <mesh ref={wave} geometry={ringGeo} material={waveMat} renderOrder={20} />
      <mesh ref={base} geometry={ringGeo} material={baseMat} renderOrder={21} />
      <mesh ref={dot} geometry={dotGeo} material={baseMat} renderOrder={21} />
    </Billboard>
  )
}
