import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { logAnswer } from '../../../lib/activity'
import { RHYTHMEN, TRAINER_RHYTHMEN } from '../../../content/notfall'
import { PatientMonitor } from '../monitor/PatientMonitor'
import type { RhythmId } from '../ecg/types'
import { neueAufgabe, vitalsFuer, type Aufgabe } from './aufgaben'
import { EASE, Rueckmeldung, Wahl, Weiter, mische, zufallsSaat } from './parts'

const POOL: RhythmId[] = [...TRAINER_RHYTHMEN, 'pea']

/** „Rhythmus am Monitor erkennen“ – laufende Kurven ohne Raster, wie im Alltag */
export default function MonitorQuiz() {
  const [aufgabe, setAufgabe] = useState<Aufgabe>(() => neueAufgabe(zufallsSaat(), undefined, POOL))
  const [wahl, setWahl] = useState<RhythmId | null>(null)
  const [stand, setStand] = useState({ n: 0, ok: 0 })
  const vitals = useMemo(() => vitalsFuer(aufgabe), [aufgabe])
  const optionen = useMemo(() => {
    const seed = aufgabe.spec.seed ?? 1
    const andere = mische(POOL.filter((x) => x !== aufgabe.id), seed).slice(0, 5)
    return mische([aufgabe.id, ...andere], seed + 1)
  }, [aufgabe])

  const waehle = (id: RhythmId): void => {
    if (wahl) return
    setWahl(id)
    const ok = id === aufgabe.id
    setStand((s) => ({ n: s.n + 1, ok: s.ok + (ok ? 1 : 0) }))
    logAnswer('notfall', `ekg.${aufgabe.id}`, ok, 'notfall.ekg')
  }
  const naechste = (): void => { setWahl(null); setAufgabe(neueAufgabe(zufallsSaat(), aufgabe.id, POOL)) }
  const info = RHYTHMEN[aufgabe.id]

  return (
    <div className="grid grid-cols-[minmax(0,1fr)_400px] gap-10 max-xl:grid-cols-1">
      <div>
        <PatientMonitor vitals={vitals} title="Überwachung · Bett 4" />
        <p className="mt-3 text-[12px] text-faint">Monitorbild ohne Millimeterraster – wie im Stationsalltag. Achte auch auf Pulskurve und Werte. Alle Kurven simuliert.</p>
      </div>
      <aside className="self-start rounded-[var(--radius-card)] bg-surface p-7 hairline">
        <div className="mb-5 flex items-center justify-between text-[13px]">
          <span className="font-medium text-muted">Welcher Rhythmus läuft?</span>
          {stand.n > 0 && <span className="num text-faint">{stand.ok}/{stand.n}</span>}
        </div>
        <div className="space-y-1.5">
          {optionen.map((id) => (
            <Wahl key={id} status={!wahl ? 'offen' : id === aufgabe.id ? 'ok' : id === wahl ? 'falsch' : 'aus'} onClick={() => waehle(id)}>{RHYTHMEN[id].name}</Wahl>
          ))}
        </div>
        <AnimatePresence>
          {wahl && (
            <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3, ease: EASE }} className="mt-6 space-y-4">
              <Rueckmeldung richtig={wahl === aufgabe.id} titel={wahl === aufgabe.id ? 'Richtig erkannt' : `Das ist: ${info.name}`}>
                <ul className="mt-1 space-y-1">{info.kriterien.slice(0, 3).map((k, i) => <li key={i}>· {k}</li>)}</ul>
                <div className="mt-3 text-fg">Zuerst: {info.massnahmen[0]}</div>
              </Rueckmeldung>
              <Weiter onClick={naechste}>Nächster Patient</Weiter>
            </motion.div>
          )}
        </AnimatePresence>
      </aside>
    </div>
  )
}
