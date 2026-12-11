import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { BookOpen, RotateCcw } from 'lucide-react'
import { Button, ProgressRing, Segmented } from '../../design/ui'
import { logAnswer } from '../../lib/activity'
import { useNav } from '../../lib/nav'
import { QUIZ, QUIZ_META, WIRKSTOFF, type QuizFrage } from '../../content/pharmakologie'
import { EASE, Fortschritt, Kopf, Quellen, Rueckmeldung, Wahl, mische, useOeffne } from './parts'

type Thema = 'alle' | QuizFrage['thema']
const THEMEN: { value: Thema; label: string }[] = [
  { value: 'alle', label: 'Alle' }, { value: 'mechanismus', label: 'Wirkmechanismus' }, { value: 'nebenwirkung', label: 'Nebenwirkungen' },
  { value: 'beobachtung', label: 'Beobachtung' }, { value: 'verabreichung', label: 'Verabreichung' }
]
const RUNDE = 10
const BUCHSTABEN = ['A', 'B', 'C', 'D', 'E']

interface Gemischt { frage: QuizFrage; reihenfolge: number[] }

function neueRunde(thema: Thema, wirkstoff?: string): Gemischt[] {
  const pool = QUIZ.filter((q) => (wirkstoff ? q.wirkstoff === wirkstoff : thema === 'alle' || q.thema === thema))
  return mische(pool).slice(0, RUNDE).map((frage) => ({ frage, reihenfolge: mische(frage.optionen.map((_, i) => i)) }))
}

export default function Quiz({ wirkstoff: startWirkstoff }: { wirkstoff?: string }) {
  const go = useNav((s) => s.go)
  const oeffne = useOeffne()
  const [wirkstoff, setWirkstoff] = useState(startWirkstoff && WIRKSTOFF[startWirkstoff] ? startWirkstoff : undefined)
  const [thema, setThema] = useState<Thema>('alle')
  const [runde, setRunde] = useState(() => neueRunde('alle', wirkstoff))
  const [i, setI] = useState(0)
  const [antworten, setAntworten] = useState<(number | undefined)[]>([])

  const starte = (t: Thema, w?: string): void => { setRunde(neueRunde(t, w)); setI(0); setAntworten([]) }
  const ergebnisse = useMemo(() => antworten.map((a, k) => (a === undefined ? undefined : a === runde[k]?.frage.richtig)), [antworten, runde])
  const fertig = i >= runde.length
  const aktuell = runde[i]
  const gewaehlt = antworten[i]

  const antworte = (original: number): void => {
    if (gewaehlt !== undefined || !aktuell) return
    const neu = [...antworten]; neu[i] = original; setAntworten(neu)
    logAnswer('pharmakologie', aktuell.frage.id, original === aktuell.frage.richtig, 'pharmakologie.quiz')
  }

  // Tastatur: 1–4 bzw. A–D antworten, Enter weiter
  useEffect(() => {
    const onKey = (e: KeyboardEvent): void => {
      if (fertig || !aktuell || (e.target as HTMLElement)?.tagName === 'INPUT') return
      const idx = ['1', '2', '3', '4', '5'].indexOf(e.key) >= 0 ? Number(e.key) - 1 : BUCHSTABEN.indexOf(e.key.toUpperCase())
      if (gewaehlt === undefined && idx >= 0 && idx < aktuell.reihenfolge.length) antworte(aktuell.reihenfolge[idx])
      else if (gewaehlt !== undefined && e.key === 'Enter') setI((x) => x + 1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  const richtigeAnzahl = ergebnisse.filter(Boolean).length

  return (
    <>
      <Kopf eyebrow="Pharmakologie · Üben" titel="Medikamentenquiz"
        text="Fragen zu Wirkmechanismus, Nebenwirkungen, pflegerischer Beobachtung und Verabreichung. Antworten mit Maus oder Tasten 1–4, weiter mit Enter."
        rechts={wirkstoff
          ? <Button variant="subtle" size="sm" onClick={() => { setWirkstoff(undefined); go('pharmakologie', { view: 'quiz' }); starte(thema) }}>Alle Wirkstoffe</Button>
          : <Segmented size="sm" value={thema} onChange={(t) => { setThema(t); starte(t) }} options={THEMEN} />} />

      {wirkstoff && <p className="-mt-4 mb-6 text-[13px] text-muted">Nur Fragen zu <span className="text-fg">{WIRKSTOFF[wirkstoff].name}</span></p>}

      <div className="mx-auto max-w-3xl">
        <AnimatePresence mode="wait">
          {!fertig && aktuell ? (
            <motion.div key={aktuell.frage.id + i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.3, ease: EASE }}>
              <div className="mb-6 flex items-center justify-between gap-4">
                <Fortschritt n={runde.length} i={i} ergebnisse={ergebnisse} />
                <span className="num text-[12px] text-faint">{i + 1} / {runde.length}</span>
              </div>
              <div className="mb-2 text-[11px] font-medium uppercase tracking-[0.18em] text-muted">{THEMEN.find((t) => t.value === aktuell.frage.thema)?.label}{aktuell.frage.wirkstoff && ` · ${WIRKSTOFF[aktuell.frage.wirkstoff].name}`}</div>
              <h2 className="font-serif text-[30px] leading-snug text-fg">{aktuell.frage.frage}</h2>
              <div className="mt-7 space-y-2.5">
                {aktuell.reihenfolge.map((orig, k) => (
                  <Wahl key={orig} buchstabe={String(k + 1)} onClick={() => antworte(orig)}
                    status={gewaehlt === undefined ? 'offen' : orig === aktuell.frage.richtig ? 'ok' : orig === gewaehlt ? 'falsch' : 'aus'}>
                    {aktuell.frage.optionen[orig]}
                  </Wahl>
                ))}
              </div>
              {gewaehlt !== undefined && (
                <div className="mt-6 space-y-4">
                  <Rueckmeldung ton={gewaehlt === aktuell.frage.richtig ? 'ok' : 'err'} titel={gewaehlt === aktuell.frage.richtig ? 'Richtig' : `Nicht ganz – richtig ist: ${aktuell.frage.optionen[aktuell.frage.richtig]}`}>
                    {aktuell.frage.erklaerung}
                  </Rueckmeldung>
                  <div className="flex items-center justify-between gap-4">
                    {aktuell.frage.wirkstoff
                      ? <button onClick={() => oeffne('bibliothek', { wirkstoff: aktuell.frage.wirkstoff! })} className="no-drag inline-flex items-center gap-2 text-[13px] text-accent hover:underline"><BookOpen size={14} /> {WIRKSTOFF[aktuell.frage.wirkstoff].name} in der Bibliothek</button>
                      : <span />}
                    <Button variant="primary" onClick={() => setI(i + 1)}>{i + 1 < runde.length ? 'Weiter' : 'Auswertung'}</Button>
                  </div>
                </div>
              )}
            </motion.div>
          ) : (
            <motion.div key="ende" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, ease: EASE }}
              className="rounded-[var(--radius-card)] bg-surface p-10 text-center hairline">
              <div className="flex justify-center">
                <ProgressRing value={runde.length ? richtigeAnzahl / runde.length : 0} size={120} stroke={6}>
                  <span className="num text-[30px] font-light text-fg">{richtigeAnzahl}<span className="text-[16px] text-faint">/{runde.length}</span></span>
                </ProgressRing>
              </div>
              <h2 className="mt-6 font-serif text-[32px] text-fg">{richtigeAnzahl === runde.length ? 'Alles richtig' : richtigeAnzahl >= runde.length * 0.7 ? 'Gut gemacht' : 'Weiter üben'}</h2>
              <p className="mx-auto mt-2 max-w-md text-[14px] text-muted">Falsch beantwortete Fragen tauchen in der Lernstatistik als Wissenslücke auf.</p>
              <div className="mt-7 flex justify-center gap-3">
                <Button variant="primary" icon={<RotateCcw size={15} />} onClick={() => starte(thema, wirkstoff)}>Neue Runde</Button>
                <Button variant="subtle" onClick={() => oeffne('zuordnung')}>Zur Wirkstoffzuordnung</Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <Quellen meta={QUIZ_META} />
    </>
  )
}
