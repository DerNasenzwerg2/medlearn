// Kleine 3D-Ansicht: hebt die betroffenen Strukturen eines Krankheitsbildes im passenden Modell-Set hervor.
// Nutzt die Lade- und Darstellungsfunktionen des Anatomie-Moduls (nur lesend importiert).
import { useMemo, useState } from 'react'
import * as THREE from 'three'
import { ArrowUpRight, Box, Rotate3d } from 'lucide-react'
import { SET_INFO, displayName, structureById, type SetId } from '../../content/anatomie'
import type { AtlasBezug } from '../../content/krankheitslehre'
import { useNav } from '../../lib/nav'
import { cx } from '../../design/ui'
import { AVAILABLE_SETS, AnatomyModel, COLORS, MANIFEST, baseColor, isVesselSet, useSetModel, type Look } from '../anatomie/three/model'
import { CameraRig, Stage } from '../anatomie/three/Stage'

/** Set, in dem die meisten betroffenen Strukturen liegen; die erste Struktur gibt den Ausschlag */
export function waehleSet(ids: string[]): SetId | null {
  let best: { set: SetId; score: number } | null = null
  for (const set of AVAILABLE_SETS) {
    const parts = new Set(MANIFEST.sets[set]!.parts.map((p) => p.id))
    const n = ids.filter((id) => parts.has(id)).length
    if (!n) continue
    const score = n + (parts.has(ids[0]) ? 0.5 : 0)
    if (!best || score > best.score) best = { set, score }
  }
  return best?.set ?? null
}

/** Kameraziel und -abstand aus den Begrenzungsboxen der hervorgehobenen Teile (Szenenkoordinaten, Modell auf ±1 normiert) */
function fokus(set: SetId, ids: string[]): { target: THREE.Vector3; distance: number } {
  const m = MANIFEST.sets[set]!
  const r = Math.max(m.max[0] - m.min[0], m.max[1] - m.min[1], m.max[2] - m.min[2]) / 2
  const box = new THREE.Box3()
  for (const p of m.parts) if (ids.includes(p.id)) { box.expandByPoint(new THREE.Vector3(...p.min)); box.expandByPoint(new THREE.Vector3(...p.max)) }
  if (box.isEmpty()) return { target: new THREE.Vector3(), distance: 5.4 }
  const c = box.getCenter(new THREE.Vector3()).sub(new THREE.Vector3(...m.center)).divideScalar(r)
  const size = box.getSize(new THREE.Vector3()).divideScalar(r)
  const gross = Math.max(size.x, size.y, size.z)
  return { target: c, distance: THREE.MathUtils.clamp(gross * 2.9, 1.3, 5.4) }
}

/** „Herzwand – hier liegt …“ → „hier liegt …“ (der Name steht bereits darüber) */
const ohneVorsatz = (t: string): string => { const i = t.indexOf(' – '); return i > 0 && i < 40 ? t.slice(i + 3).replace(/^./, (c) => c.toUpperCase()) : t }

export default function Organ3D({ atlas, hinweis }: { atlas: AtlasBezug[]; hinweis?: string }) {
  const go = useNav((s) => s.go)
  const ids = useMemo(() => atlas.map((a) => a.id), [atlas])
  const set = useMemo(() => waehleSet(ids), [ids])
  const imSet = useMemo(() => new Set(set ? MANIFEST.sets[set]!.parts.map((p) => p.id) : []), [set])
  const [aktiv, setAktiv] = useState<string | null>(null)
  const f = useMemo(() => (set ? fokus(set, ids.filter((id) => imSet.has(id))) : null), [set, ids, imSet])
  const zeige = (id: string): void => go('anatomie', { mode: 'atlas', structure: id })

  return (
    <div>
      {set && f ? (
        <div className="relative h-[340px] overflow-hidden rounded-2xl bg-black hairline">
          <Stage className="absolute inset-0" distance={f.distance} shadow={false} minZoom={0.3} view="anterior">
            <Szene set={set} ids={ids} aktiv={aktiv} onPick={(id) => setAktiv((a) => (a === id ? null : id))} />
            <CameraRig view="anterior" request={1} distance={f.distance} target={f.target} />
          </Stage>
          <div className="pointer-events-none absolute left-4 top-3.5 text-[11px] uppercase tracking-[0.16em] text-white/45">{SET_INFO[set].title}</div>
          <div className="pointer-events-none absolute bottom-3 left-4 flex items-center gap-1.5 text-[11px] text-white/35"><Rotate3d size={12} /> Ziehen zum Drehen · Scrollen zum Zoomen</div>
        </div>
      ) : (
        <p className="flex items-start gap-2.5 rounded-2xl bg-raised/50 px-4 py-3.5 text-[13px] leading-relaxed text-muted hairline">
          <Box size={15} strokeWidth={1.6} className="mt-0.5 shrink-0 text-faint" />
          <span>{hinweis ?? 'Für dieses Krankheitsbild gibt es keine passende Struktur im 3D-Atlas.'}</span>
        </p>
      )}

      <div className="mt-4 min-w-0">
        {atlas.length > 0 ? (
          <ul className="grid grid-cols-2 gap-x-4 gap-y-1 max-2xl:grid-cols-1">
            {atlas.map((a) => {
              const s = structureById(a.id)
              if (!s) return null
              const an = aktiv === a.id
              return (
                <li key={a.id}>
                  <div
                    onMouseEnter={() => imSet.has(a.id) && setAktiv(a.id)}
                    onMouseLeave={() => setAktiv(null)}
                    className={cx('group flex items-start gap-3 rounded-xl px-3 py-2.5 transition-colors', an ? 'bg-raised' : 'hover:bg-raised/60')}
                  >
                    <span className={cx('mt-[7px] h-2 w-2 shrink-0 rounded-full', imSet.has(a.id) ? 'bg-anat' : 'bg-faint')} />
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-baseline gap-x-2">
                        <span className="font-serif text-[19px] leading-tight text-fg">{displayName(s)}</span>
                        <span className="text-[12px] italic text-faint">{s.la}</span>
                      </div>
                      <p className="mt-0.5 text-[13px] leading-relaxed text-muted">{ohneVorsatz(a.rolle)}</p>
                      <button onClick={() => zeige(a.id)} className="no-drag -ml-2 mt-1 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[12.5px] text-accent transition-colors hover:bg-accent-dim"
                        title={`${displayName(s)} im 3D-Atlas öffnen`}>
                        Im 3D-Atlas zeigen <ArrowUpRight size={12} />
                      </button>
                    </div>
                  </div>
                </li>
              )
            })}
          </ul>
        ) : null}
        {atlas.length > 0 && set && hinweis && <p className="mt-3 px-3 text-[12px] leading-relaxed text-faint">{hinweis}</p>}
        {set && atlas.some((a) => !imSet.has(a.id)) && (
          <p className="mt-2 px-3 text-[12px] leading-relaxed text-faint">Grau markierte Strukturen liegen in einem anderen Modell – „Im 3D-Atlas zeigen“ öffnet sie dort.</p>
        )}
      </div>
    </div>
  )
}

function Szene({ set, ids, aktiv, onPick }: { set: SetId; ids: string[]; aktiv: string | null; onPick: (id: string) => void }) {
  const model = useSetModel(set)
  const gefaess = isVesselSet(set)
  const look = (id: string): Look => {
    if (ids.includes(id)) {
      const an = aktiv === null || aktiv === id
      return { color: COLORS.highlight, glow: an ? 0.6 : 0.2, opacity: an ? 1 : 0.55 }
    }
    const s = structureById(id)
    // Gefäß-Set (Pulstaststellen): nicht betroffene Arterien ausblenden, Knochen nur als Orientierung
    if (gefaess && s?.system === 'herz-kreislauf') return { color: baseColor(id), visible: false }
    return { color: baseColor(id), opacity: gefaess ? 0.3 : 0.16 }
  }
  return <AnatomyModel model={model} look={look} interactive onPick={(id) => ids.includes(id) && onPick(id)} />
}
