import { Suspense, useEffect, useRef, type ReactNode } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { ContactShadows, OrbitControls, useProgress } from '@react-three/drei'
import * as THREE from 'three'
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib'

export type ViewId = 'anterior' | 'posterior' | 'links' | 'rechts' | 'superior' | 'inferior'
export const VIEWS: { id: ViewId; label: string; short: string }[] = [
  { id: 'anterior', label: 'Ansicht von vorn (anterior)', short: 'ant' },
  { id: 'posterior', label: 'Ansicht von hinten (posterior)', short: 'post' },
  { id: 'links', label: 'Ansicht von links (lateral)', short: 'li' },
  { id: 'rechts', label: 'Ansicht von rechts (lateral)', short: 're' },
  { id: 'superior', label: 'Ansicht von oben (superior)', short: 'sup' }
]

/** Kamerarichtung je Ansicht. Modellkoordinaten: anterior = +Z, links (Patient) = +X, kranial = +Y. */
export function viewDir(v: ViewId): THREE.Vector3 {
  switch (v) {
    case 'anterior': return new THREE.Vector3(0, 0.08, 1)
    case 'posterior': return new THREE.Vector3(0, 0.08, -1)
    case 'links': return new THREE.Vector3(1, 0.08, 0)
    case 'rechts': return new THREE.Vector3(-1, 0.08, 0)
    case 'superior': return new THREE.Vector3(0, 1, 0.02)
    case 'inferior': return new THREE.Vector3(0, -1, 0.02)
  }
}

/** Ruhige Studiobeleuchtung ohne Umgebungs-HDR (offline, CSP). */
export function Lights() {
  return (
    <>
      <ambientLight intensity={0.06} />
      <hemisphereLight args={['#f2eee6', '#050506', 0.28]} />
      <directionalLight position={[-3, 4.5, 4]} intensity={1.75} />
      <directionalLight position={[4.5, 0.5, 2]} intensity={0.32} color="#dfe6ff" />
      <directionalLight position={[1.5, 3, -5]} intensity={1.25} color="#cfd8ff" />
    </>
  )
}

interface StageProps {
  children: ReactNode
  className?: string
  /** Kameraabstand (Modell ist auf ±1 normiert) */
  distance?: number
  fov?: number
  controls?: boolean
  shadow?: boolean
  shadowY?: number
  frameloop?: 'always' | 'demand'
  clipping?: boolean
  onMissed?: () => void
  /** initiale Kamerarichtung */
  view?: ViewId
  /** kleinster Kameraabstand als Anteil von distance (Standard 0,35) */
  minZoom?: number
}

export function Stage({ children, className, distance = 6, fov = 30, controls = true, shadow = true, shadowY = -1.15, frameloop = 'always', clipping = false, onMissed, view = 'anterior', minZoom = 0.35 }: StageProps) {
  const pos = viewDir(view).normalize().multiplyScalar(distance)
  return (
    <div className={className ?? 'relative'}>
      <Canvas
        dpr={[1, 2]}
        frameloop={frameloop}
        camera={{ position: [pos.x, pos.y, pos.z], fov, near: 0.05, far: 50 }}
        gl={{ antialias: true, powerPreference: 'high-performance', localClippingEnabled: clipping } as THREE.WebGLRendererParameters}
        onCreated={({ gl }) => { gl.localClippingEnabled = true; gl.toneMapping = THREE.ACESFilmicToneMapping; gl.toneMappingExposure = 0.95 }}
        onPointerMissed={onMissed}
      >
        <color attach="background" args={['#000000']} />
        <Lights />
        <Suspense fallback={null}>
          {children}
          {shadow && <FloorGlow y={shadowY} />}
          {shadow && <ContactShadows position={[0, shadowY, 0]} scale={4.5} blur={2.6} far={2.4} opacity={0.8} resolution={256} color="#000000" />}
        </Suspense>
        {controls && <Controls distance={distance} minZoom={minZoom} />}
      </Canvas>
      <LoadingVeil />
    </div>
  )
}

function Controls({ distance, minZoom }: { distance: number; minZoom: number }) {
  return <OrbitControls makeDefault enablePan enableDamping dampingFactor={0.08} minDistance={distance * minZoom} maxDistance={distance * 2.2} rotateSpeed={0.7} zoomSpeed={0.8} />
}

/** Fährt die Kamera weich in eine Standardansicht. `request` ändert sich bei jedem Klick (Zähler). */
export function CameraRig({ view, request, distance = 6, dir, target }: { view: ViewId; request: number; distance?: number; dir?: THREE.Vector3; target?: THREE.Vector3 }) {
  const { camera, controls } = useThree() as unknown as { camera: THREE.PerspectiveCamera; controls: OrbitControlsImpl | null }
  const goal = useRef<THREE.Vector3 | null>(null)
  const aim = useRef(new THREE.Vector3())
  useEffect(() => {
    if (request === 0) return
    aim.current.copy(target ?? new THREE.Vector3())
    goal.current = (dir ? dir.clone() : viewDir(view)).normalize().multiplyScalar(distance).add(aim.current)
  }, [view, request, distance, dir, target])
  useFrame((_, dt) => {
    if (!goal.current) return
    const k = 1 - Math.exp(-dt * 6)
    camera.position.lerp(goal.current, k)
    if (controls) { controls.target.lerp(aim.current, k); controls.update() }
    camera.lookAt(controls ? controls.target : aim.current)
    if (camera.position.distanceTo(goal.current) < 0.01) goal.current = null
  })
  return null
}

/** dezente Ladeanzeige über dem Canvas, solange Modelle geladen werden */
function LoadingVeil() {
  const { active, progress } = useProgress()
  if (!active) return null
  return (
    <div className="pointer-events-none absolute inset-0 grid place-items-center">
      <div className="flex flex-col items-center gap-3">
        <div className="h-[2px] w-32 overflow-hidden rounded-full bg-white/10">
          <div className="h-full bg-white/50 transition-[width] duration-300" style={{ width: `${Math.max(8, progress)}%` }} />
        </div>
        <div className="text-[11px] tracking-[0.18em] text-white/35 uppercase">Modell wird geladen</div>
      </div>
    </div>
  )
}

/**
 * Boden unter dem Modell: schwacher Lichtkegel mit dunklem Kern. Auf reinem Schwarz ist ein Schatten
 * sonst unsichtbar – erst der umgebende Lichtschimmer macht ihn wahrnehmbar.
 */
let floorTex: THREE.Texture | null = null
export function floorTexture(): THREE.Texture {
  if (floorTex) return floorTex
  const c = document.createElement('canvas')
  c.width = c.height = 256
  const g = c.getContext('2d')!
  const grd = g.createRadialGradient(128, 128, 0, 128, 128, 128)
  // Graustufen-Verlauf: Kern schwarz (Schatten), weicher Lichtschimmer außen, Rand transparent
  grd.addColorStop(0, 'rgba(0,0,0,1)')
  grd.addColorStop(0.22, 'rgba(4,4,5,0.9)')
  grd.addColorStop(0.45, 'rgba(22,22,24,0.55)')
  grd.addColorStop(0.7, 'rgba(18,18,20,0.25)')
  grd.addColorStop(1, 'rgba(0,0,0,0)')
  g.fillStyle = grd
  g.fillRect(0, 0, 256, 256)
  floorTex = new THREE.CanvasTexture(c)
  return floorTex
}

export function FloorGlow({ y, width = 4.4, depth = 1.7 }: { y: number; width?: number; depth?: number }) {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, y - 0.005, 0]} renderOrder={-2}>
      <planeGeometry args={[width, depth]} />
      <meshBasicMaterial map={floorTexture()} transparent depthWrite={false} toneMapped={false} />
    </mesh>
  )
}
