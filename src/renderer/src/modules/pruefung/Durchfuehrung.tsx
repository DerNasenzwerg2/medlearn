// Prüfungsdurchführung: ruhig, ohne Hilfen, mit dezentem Timer.
import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowLeft, ArrowRight, X } from 'lucide-react'
import { Button, cx } from '../../design/ui'
import {
  HERKUNFT_LABEL, TYP_LABEL, istBeantwortet, leereAntwort, mischen, rng, saat,
  type Antwort, type Aufgabe, type Konfiguration
} from '../../content/pruefung'
import { EASE, KbMarken, OperatorMarke, Uhr, useVerstrichen } from './parts'

export default function Durchfuehrung({ titel, aufgaben, konfig, onAbgabe, onAbbruch }: {
  titel: string; aufgaben: Aufgabe[]; konfig: Konfiguration; onAbgabe: (antworten: Antwort[], dauer: number) => void; onAbbruch: () => void
}) {
  const [start] = useState(() => Date.now())
  const [i, setI] = useState(0)
  const [antworten, setAntworten] = useState<Antwort[]>(() => aufgaben.map(leereAntwort))
  const [frage, setFrage] = useState<'abgabe' | 'abbruch' | null>(null)
  const verstrichen = useVerstrichen(start)
  const abgegeben = useRef(false)

  const abgeben = (): void => {
    if (abgegeben.current) return
    abgegeben.current = true
    onAbgabe(antworten, Math.round((Date.now() - start) / 1000))
  }
  // Zeit abgelaufen → automatisch abgeben
  useEffect(() => { if (konfig.zeitMin && verstrichen >= konfig.zeitMin * 60) abgeben() }) // eslint-disable-line react-hooks/exhaustive-deps

  const a = aufgaben[i]
  const setze = (an: Antwort): void => setAntworten((alt) => alt.map((x, k) => (k === i ? an : x)))
  const offen = antworten.filter((x) => !istBeantwortet(x)).length

  return (
    <div className="mx-auto max-w-[860px]">
      {/* Kopfzeile: dezent */}
      <div className="mb-10 flex items-center justify-between gap-6">
        <button onClick={() => setFrage('abbruch')} className="no-drag inline-flex items-center gap-2 text-[12.5px] text-faint hover:text-fg"><X size={14} /> Abbrechen</button>
        <div className="min-w-0 flex-1 text-center text-[12px] text-faint"><span className="truncate">{titel}</span></div>
        <Uhr verstrichen={verstrichen} limitMin={konfig.zeitMin} />
      </div>

      {/* Aufgabenleiste */}
      <div className="mb-12 flex flex-wrap items-center gap-1.5" aria-label="Aufgabenübersicht">
        {aufgaben.map((x, k) => (
          <button key={x.id} onClick={() => setI(k)} aria-label={`Aufgabe ${k + 1}`}
            className={cx('no-drag num grid h-7 min-w-7 place-items-center rounded-full px-1.5 text-[11px] transition-colors',
              k === i ? 'bg-fg text-ink' : istBeantwortet(antworten[k]) ? 'bg-raised text-fg hairline' : 'text-faint hairline hover:text-fg')}>
            {k + 1}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.section key={a.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.3, ease: EASE }}>
          <div className="mb-5 flex flex-wrap items-center gap-3">
            <span className="num text-[12px] text-faint">Aufgabe {String(i + 1).padStart(2, '0')} / {String(aufgaben.length).padStart(2, '0')}</span>
            <OperatorMarke id={a.operator} gross />
            <KbMarken kbs={a.kb} />
            <span className="text-[11.5px] text-faint">{TYP_LABEL[a.typ]}{a.herkunft !== 'pruefung' ? ` · ${HERKUNFT_LABEL[a.herkunft]}` : ''}</span>
          </div>

          {a.fall && (
            <div className="mb-7 rounded-2xl bg-surface p-6 hairline">
              <div className="mb-2 text-[11px] font-medium uppercase tracking-[0.18em] text-faint">Fallsituation</div>
              <p className="text-[15px] leading-relaxed text-fg/90">{a.fall}</p>
            </div>
          )}

          <h2 className="font-serif text-[32px] leading-[1.18] tracking-[-0.005em] text-fg">{a.frage}</h2>
          {a.typ === 'freitext' && <div className="mt-3 text-[12px] text-faint">empfohlene Bearbeitungszeit etwa {a.minuten} Min.</div>}

          <div className="mt-8">
            <Eingabe aufgabe={a} antwort={antworten[i]} setze={setze} />
          </div>
        </motion.section>
      </AnimatePresence>

      <div className="mt-12 flex items-center justify-between border-t border-line pt-6">
        <Button variant="ghost" icon={<ArrowLeft size={15} />} disabled={i === 0} onClick={() => setI(i - 1)}>Zurück</Button>
        <div className="flex items-center gap-3">
          {i < aufgaben.length - 1 && <Button variant="subtle" onClick={() => setI(i + 1)}>Weiter <ArrowRight size={15} /></Button>}
          <Button variant={i === aufgaben.length - 1 ? 'primary' : 'ghost'} onClick={() => setFrage('abgabe')}>Abgeben</Button>
        </div>
      </div>

      <AnimatePresence>
        {frage && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 grid place-items-center bg-ink/70 backdrop-blur-sm" onClick={() => setFrage(null)}>
            <motion.div initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.3, ease: EASE }} onClick={(e) => e.stopPropagation()}
              className="w-[440px] rounded-[var(--radius-card)] bg-surface p-7 hairline" role="dialog" aria-modal="true">
              <h3 className="font-serif text-[28px] leading-tight text-fg">{frage === 'abgabe' ? 'Prüfung abgeben?' : 'Prüfung abbrechen?'}</h3>
              <p className="mt-3 text-[14px] leading-relaxed text-muted">
                {frage === 'abgabe'
                  ? offen ? `${offen} ${offen === 1 ? 'Aufgabe ist' : 'Aufgaben sind'} noch unbeantwortet. Nach der Abgabe siehst du Auswertung, Erwartungshorizonte und Musterlösungen.` : 'Alle Aufgaben sind bearbeitet. Nach der Abgabe siehst du Auswertung, Erwartungshorizonte und Musterlösungen.'
                  : 'Deine Antworten werden nicht gespeichert und nicht ausgewertet.'}
              </p>
              <div className="mt-7 flex justify-end gap-2">
                <Button variant="ghost" onClick={() => setFrage(null)}>Weiter bearbeiten</Button>
                {frage === 'abgabe' ? <Button variant="primary" onClick={abgeben}>Jetzt abgeben</Button> : <Button variant="danger" onClick={onAbbruch}>Abbrechen</Button>}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

/* ---------- Eingabeformate ---------- */

function Eingabe({ aufgabe: a, antwort, setze }: { aufgabe: Aufgabe; antwort: Antwort; setze: (a: Antwort) => void }) {
  if (a.typ === 'mc' && antwort.typ === 'mc') {
    return (
      <div className="space-y-2">
        {a.optionen.map((o, k) => (
          <button key={k} onClick={() => setze({ typ: 'mc', wahl: k })}
            className={cx('no-drag flex w-full items-start gap-4 rounded-2xl px-5 py-4 text-left text-[15px] leading-snug transition-colors hairline',
              antwort.wahl === k ? 'border-accent/60 bg-accent-dim text-fg' : 'text-fg/90 hover:border-line-strong hover:bg-raised')}>
            <span className={cx('num mt-px w-4 shrink-0 text-[13px]', antwort.wahl === k ? 'text-accent' : 'text-faint')}>{String.fromCharCode(65 + k)}</span>
            {o}
          </button>
        ))}
      </div>
    )
  }
  if (a.typ === 'freitext' && antwort.typ === 'freitext') {
    const woerter = antwort.text.trim() ? antwort.text.trim().split(/\s+/).length : 0
    return (
      <div>
        <textarea autoFocus value={antwort.text} onChange={(e) => setze({ typ: 'freitext', text: e.target.value })} spellCheck lang="de"
          placeholder="Antwort in ganzen Sätzen oder geordneten Stichpunkten …"
          className="no-drag min-h-[280px] w-full resize-y rounded-2xl bg-surface p-5 text-[15px] leading-relaxed text-fg outline-none placeholder:text-faint hairline focus:border-line-strong" />
        <div className="mt-2 text-right"><span className="num text-[11.5px] text-faint">{woerter} Wörter</span></div>
      </div>
    )
  }
  if (a.typ === 'begriff' && antwort.typ === 'begriff') {
    return (
      <input autoFocus value={antwort.text} onChange={(e) => setze({ typ: 'begriff', text: e.target.value })} spellCheck={false} autoComplete="off"
        placeholder="Fachbegriff eingeben"
        className="no-drag w-full rounded-2xl bg-surface px-6 py-5 font-serif text-[30px] text-fg outline-none placeholder:font-sans placeholder:text-[15px] placeholder:text-faint hairline focus:border-line-strong" />
    )
  }
  if (a.typ === 'zuordnung' && antwort.typ === 'zuordnung') return <Zuordnung aufgabe={a} antwort={antwort} setze={setze} />
  if (a.typ === 'reihenfolge' && antwort.typ === 'reihenfolge') return <Reihenfolge aufgabe={a} antwort={antwort} setze={setze} />
  return null
}

function Zuordnung({ aufgabe: a, antwort, setze }: { aufgabe: Extract<Aufgabe, { typ: 'zuordnung' }>; antwort: Extract<Antwort, { typ: 'zuordnung' }>; setze: (a: Antwort) => void }) {
  // rechte Seite: eindeutige Texte, gemischt; Wert = erster Index mit diesem Text
  const rechts = useMemo(() => {
    const m = new Map<string, number>()
    a.paare.forEach((p, k) => { if (!m.has(p.rechts)) m.set(p.rechts, k) })
    return mischen([...m.entries()].map(([text, idx]) => ({ text, idx })), rng(saat(a.id + 'r')))
  }, [a])
  const links = useMemo(() => mischen(a.paare.map((p, k) => ({ text: p.links, k })), rng(saat(a.id + 'l'))), [a])
  const waehle = (zeile: number, idx: number): void => setze({ typ: 'zuordnung', zuordnung: antwort.zuordnung.map((x, k) => (k === zeile ? (x === idx ? null : idx) : x)) })
  return (
    <div className="space-y-3">
      {links.map(({ text, k }) => (
        <div key={k} className="rounded-2xl bg-surface p-5 hairline">
          <div className="text-[14.5px] leading-snug text-fg">{text}</div>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {rechts.map((r) => {
              const an = antwort.zuordnung[k] === r.idx
              return (
                <button key={r.idx} onClick={() => waehle(k, r.idx)}
                  className={cx('no-drag rounded-full px-3 py-1 text-[12.5px] transition-colors hairline', an ? 'border-accent/60 bg-accent-dim text-accent' : 'text-muted hover:text-fg hover:border-line-strong')}>
                  {r.text}
                </button>
              )
            })}
          </div>
        </div>
      ))}
    </div>
  )
}

function Reihenfolge({ aufgabe: a, antwort, setze }: { aufgabe: Extract<Aufgabe, { typ: 'reihenfolge' }>; antwort: Extract<Antwort, { typ: 'reihenfolge' }>; setze: (a: Antwort) => void }) {
  const gemischt = useMemo(() => {
    const m = mischen(a.schritte.map((_, k) => k), rng(saat(a.id)))
    return m.every((x, k) => x === k) ? [...m].reverse() : m
  }, [a])
  const uebrig = gemischt.filter((k) => !antwort.ordnung.includes(k))
  return (
    <div className="grid grid-cols-2 gap-6 max-xl:grid-cols-1">
      <div>
        <div className="mb-3 text-[11px] font-medium uppercase tracking-[0.18em] text-faint">Schritte · anklicken zum Einordnen</div>
        <div className="space-y-2">
          {uebrig.map((k) => (
            <button key={k} onClick={() => setze({ typ: 'reihenfolge', ordnung: [...antwort.ordnung, k] })}
              className="no-drag w-full rounded-xl px-4 py-3 text-left text-[13.5px] leading-snug text-fg/90 transition-colors hairline hover:border-line-strong hover:bg-raised">
              {a.schritte[k]}
            </button>
          ))}
          {!uebrig.length && <div className="rounded-xl px-4 py-3 text-[13px] text-faint hairline">Alle Schritte eingeordnet.</div>}
        </div>
      </div>
      <div>
        <div className="mb-3 flex items-center justify-between">
          <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-faint">Deine Reihenfolge</span>
          {antwort.ordnung.length > 0 && <button onClick={() => setze({ typ: 'reihenfolge', ordnung: [] })} className="no-drag text-[11.5px] text-faint hover:text-fg">zurücksetzen</button>}
        </div>
        <ol className="space-y-2">
          {antwort.ordnung.map((k, pos) => (
            <li key={k}>
              <button onClick={() => setze({ typ: 'reihenfolge', ordnung: antwort.ordnung.filter((x) => x !== k) })} title="Entfernen"
                className="no-drag flex w-full items-start gap-3 rounded-xl bg-raised px-4 py-3 text-left text-[13.5px] leading-snug text-fg hairline hover:border-line-strong">
                <span className="num w-5 shrink-0 text-[12px] text-accent">{pos + 1}</span>{a.schritte[k]}
              </button>
            </li>
          ))}
          {!antwort.ordnung.length && <li className="rounded-xl border border-dashed border-line-strong px-4 py-6 text-center text-[12.5px] text-faint">Noch leer</li>}
        </ol>
      </div>
    </div>
  )
}
