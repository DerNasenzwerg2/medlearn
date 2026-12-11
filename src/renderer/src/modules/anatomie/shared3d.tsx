import { useEffect } from 'react'
import { useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { cx } from '../../design/ui'
import { SET_INFO, structureById, type SetId } from '@/content/anatomie'
import { isVesselSet, toScene, type SetModel } from './three/model'
import { Eye, EyeOff } from 'lucide-react'

/** Beschreibt, wo das Gesuchte relativ zum Angeklickten liegt (aus den Modellschwerpunkten; Patientensicht). */
export function relativePosition(model: SetModel, targetId: string, clickedId: string): string | null {
  const a = model.byId.get(targetId)?.centroid, b = model.byId.get(clickedId)?.centroid
  if (!a || !b) return null
  const d = a.clone().sub(b)
  const ax = [
    { v: d.y, pos: 'weiter oben (kranial)', neg: 'weiter unten (kaudal)' },
    { v: d.z, pos: 'weiter vorn (anterior)', neg: 'weiter hinten (posterior)' },
    { v: d.x, pos: 'weiter links (Patientensicht)', neg: 'weiter rechts (Patientensicht)' }
  ].sort((p, q) => Math.abs(q.v) - Math.abs(p.v))
  if (Math.abs(ax[0].v) < model.radius * 0.04) return 'direkt benachbart bzw. auf ähnlicher Höhe'
  const parts = [ax[0].v > 0 ? ax[0].pos : ax[0].neg]
  if (Math.abs(ax[1].v) > Math.abs(ax[0].v) * 0.5) parts.push(ax[1].v > 0 ? ax[1].pos : ax[1].neg)
  return parts.join(' und ')
}

/** erster Satz eines Textes */
export const firstSentence = (t: string): string => (t.match(/^.*?[.!?](\s|$)/)?.[0] ?? t).trim()

/** Ebenen ein/aus (ohne Namen der Einzelstrukturen – verrät keine Antworten) */
export function LayerChips({ set, hidden, onToggle }: { set: SetId; hidden: Set<string>; onToggle: (l: string) => void }) {
  const layers = SET_INFO[set].layers
  if (layers.length < 2) return null
  return (
    <div className="no-drag flex flex-wrap items-center gap-1">
      {layers.map((l) => {
        const off = hidden.has(l.id)
        return (
          <button key={l.id} onClick={() => onToggle(l.id)}
            className={cx('inline-flex h-7 items-center gap-1.5 rounded-full px-2.5 text-[11.5px] transition-colors', off ? 'text-white/30 hover:text-white/60' : 'bg-white/[0.06] text-white/70 hover:bg-white/[0.1]')}>
            {off ? <EyeOff size={12} /> : <Eye size={12} />}{l.label}
          </button>
        )
      })}
    </div>
  )
}

export const layerOf = (id: string): string => structureById(id)?.layer ?? ''

/** Richtet die Kamera so aus, dass die Struktur zur Kamera zeigt (einmal beim Wechsel). */
export function FaceStructure({ model, id, distance = 6 }: { model: SetModel; id: string | null; distance?: number }) {
  const { camera, controls, invalidate } = useThree() as unknown as { camera: THREE.PerspectiveCamera; controls: { target: THREE.Vector3; update(): void } | null; invalidate: () => void }
  useEffect(() => {
    if (!id) {
      // Gefäß-Sets: nach einer vergrößerten Ansicht wieder das ganze Modell zeigen
      if (isVesselSet(model.set)) {
        camera.position.set(0, 0.5, distance)
        camera.lookAt(0, 0, 0)
        if (controls) { controls.target.set(0, 0, 0); controls.update() }
        invalidate()
      }
      return
    }
    const p = model.byId.get(id)
    if (!p) return
    const d = p.centroid.clone().sub(model.center)
    if (d.length() < model.radius * 0.15) d.set(-0.6, 0.25, 1)
    d.y = Math.max(-0.3, Math.min(d.y, 0.9)) * 0.6
    // dünne Gefäße: näher heran und auf die Struktur statt auf die Modellmitte zielen
    const vessel = isVesselSet(model.set)
    const look = vessel ? toScene(model, p.centroid) : new THREE.Vector3()
    if (vessel) d.set(Math.sign(d.x) * 0.35, 0.12, 1)
    d.normalize().multiplyScalar(vessel ? distance * 0.36 : distance).add(look)
    camera.position.copy(d)
    camera.lookAt(look)
    if (controls) { controls.target.copy(look); controls.update() }
    invalidate()
  }, [id, model, camera, controls, distance, invalidate])
  return null
}
