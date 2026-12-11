// Auswertung: Punkte, Note (Orientierung), Kompetenzbereiche, Verbesserungsvorschläge,
// je Aufgabe Antwort, Erwartungshorizont, Musterlösung und Selbstbewertung.
import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ChevronDown, Info, Lightbulb } from 'lucide-react'
import { Button, Panel, ProgressRing, cx } from '../../design/ui'
import { useSettings } from '../../lib/settings'
import {
  KBS, NOTE_HINWEIS, TYP_LABEL, bewerte, maxPunkte, noteAusProzent, proKompetenzbereich, verbesserungsvorschlaege,
  type Antwort, type Aufgabe, type HistorienArt, type Kb
} from '../../content/pruefung'
import { EASE, Erwartungshorizont, KbBalken, KbMarken, OperatorMarke, Ueberzeile, mmss, punkteAus, vereine, Quellen } from './parts'
import { neueId, protokolliere, usePruefung } from './store'

export default function Auswertung({ titel, art, aufgaben, antworten, dauer, onNeu, onUebersicht }: {
  titel: string; art: HistorienArt; aufgaben: Aufgabe[]; antworten: Antwort[]; dauer: number; onNeu: () => void; onUebersicht: () => void
}) {
  const toleranz = useSettings((s) => s.spellingTolerance)
  const speichern = usePruefung((s) => s.speichern)
  const ergebnisse = useMemo(() => aufgaben.map((a, i) => bewerte(a, antworten[i], toleranz)), [aufgaben, antworten, toleranz])
  // Selbstbewertung je Freitextaufgabe: Kernaspekt erfüllt?
  const [selbst, setSelbst] = useState<Record<number, Record<string, boolean>>>(() =>
    Object.fromEntries(ergebnisse.map((e, i) => [i, Object.fromEntries((e.freitext?.aspekte ?? []).map((x) => [x.id, x.treffer]))])))
  const [geaendert, setGeaendert] = useState(false)
  const punkte = aufgaben.map((a, i) => (a.typ === 'freitext' ? punkteAus(a.kernaspekte, selbst[i] ?? {}, a.deckel) : ergebnisse[i].punkte))
  const summe = punkte.reduce((s, p) => s + p, 0)
  const max = aufgaben.reduce((s, a) => s + maxPunkte(a), 0)
  const prozent = max ? (summe / max) * 100 : 0
  const note = noteAusProzent(prozent)
  const kb = proKompetenzbereich(aufgaben, punkte)
  const vorschlaege = verbesserungsvorschlaege(aufgaben, punkte, ergebnisse.map((e) => e.freitext))

  // einmalig protokollieren (automatische Bewertung)
  const id = useRef(neueId())
  const geloggt = useRef(false)
  useEffect(() => {
    if (geloggt.current) return
    geloggt.current = true
    aufgaben.forEach((a, i) => protokolliere(a.id, a.kb[0], ergebnisse[i].punkte, ergebnisse[i].max))
  }, []) // eslint-disable-line react-hooks/exhaustive-deps
  // Historie (bei Selbstbewertung aktualisiert)
  useEffect(() => {
    speichern({
      id: id.current, datum: new Date().toISOString(), art, titel, anzahl: aufgaben.length, punkte: summe, max, dauer,
      kb: Object.fromEntries(KBS.filter((k) => kb[k].max > 0).map((k) => [k, kb[k]])) as Partial<Record<Kb, { punkte: number; max: number }>>,
      selbstbewertet: geaendert || undefined
    })
  }, [summe]) // eslint-disable-line react-hooks/exhaustive-deps

  const toggle = (i: number, aspekt: string): void => {
    setGeaendert(true)
    setSelbst((s) => ({ ...s, [i]: { ...s[i], [aspekt]: !s[i]?.[aspekt] } }))
  }
  const meta = vereine(...aufgaben.map((a) => a.meta))

  return (
    <div className="mx-auto max-w-[1080px]">
      <header className="mb-10 flex items-end justify-between gap-8">
        <div>
          <Ueberzeile className="mb-3">Auswertung · {titel}</Ueberzeile>
          <h1 className="font-serif text-[52px] leading-[1.02] tracking-[-0.01em] text-fg">
            <span className="num text-[48px] tracking-tight">{fmt(summe)}</span> <span className="text-muted">von</span> <span className="num text-[48px] tracking-tight">{fmt(max)}</span> <span className="text-muted">Punkten</span>
          </h1>
          <p className="mt-3 text-[14px] text-muted">{aufgaben.length} Aufgaben · Bearbeitungszeit <span className="num">{mmss(dauer)}</span>{geaendert && <span className="text-accent"> · nach Selbstbewertung</span>}</p>
        </div>
        <div className="flex items-center gap-6">
          <div className="text-right">
            <div className="font-serif text-[30px] leading-none text-fg">{note.label}</div>
            <div className="mt-1.5 text-[12px] text-faint">Note {note.note} · Orientierung</div>
          </div>
          <ProgressRing value={prozent / 100} size={84} stroke={5} color={prozent >= 50 ? 'var(--color-accent)' : 'var(--color-warn)'}>
            <span className="num text-[15px] text-fg">{Math.round(prozent)}<span className="text-[11px] text-muted"> %</span></span>
          </ProgressRing>
        </div>
      </header>

      <div className="grid grid-cols-12 items-start gap-4">
        <Panel className="col-span-7 max-xl:col-span-12" title="Kompetenzbereiche nach PflAPrV">
          <div className="space-y-5">
            {KBS.filter((k) => kb[k].max > 0).map((k) => <KbBalken key={k} kb={k} punkte={kb[k].punkte} max={kb[k].max} />)}
          </div>
          <p className="mt-6 flex items-start gap-2 text-[12px] leading-relaxed text-faint"><Info size={12} className="mt-0.5 shrink-0" /> {NOTE_HINWEIS}</p>
        </Panel>
        <Panel className="col-span-5 max-xl:col-span-12" title="Verbesserungsvorschläge">
          {vorschlaege.length ? (
            <ul className="space-y-4">
              {vorschlaege.map((v, k) => (
                <li key={k} className="flex gap-3">
                  <Lightbulb size={15} className={cx('mt-0.5 shrink-0', v.art === 'aspekt' ? 'text-faint' : 'text-accent')} />
                  <div>
                    <div className="text-[13px] font-medium text-fg">{v.titel}</div>
                    <div className="mt-0.5 text-[12.5px] leading-relaxed text-muted">{v.text}</div>
                  </div>
                </li>
              ))}
            </ul>
          ) : <p className="text-[13.5px] leading-relaxed text-muted">Keine auffälligen Lücken – alle Kompetenzbereiche liegen bei mindestens 60 %. Prüfe trotzdem die Musterlösungen.</p>}
        </Panel>
      </div>

      <div className="mt-12 mb-4 flex items-baseline justify-between">
        <h2 className="font-serif text-[30px] text-fg">Aufgaben im Einzelnen</h2>
        <span className="text-[12px] text-faint">Freitexte: Kernaspekte anklicken, um selbst zu bewerten</span>
      </div>
      <div className="space-y-2">
        {aufgaben.map((a, i) => (
          <AufgabeZeile key={a.id} nr={i + 1} aufgabe={a} antwort={antworten[i]} punkte={punkte[i]} detail={ergebnisse[i].detail}
            auto={ergebnisse[i].freitext?.aspekte} erfuellt={selbst[i] ?? {}} onToggle={(x) => toggle(i, x)} />
        ))}
      </div>

      <div className="mt-10 flex justify-end gap-3">
        <Button variant="ghost" onClick={onUebersicht}>Zur Übersicht</Button>
        <Button variant="primary" onClick={onNeu}>Neue Prüfung</Button>
      </div>
      <Quellen meta={meta} hinweise={['Gespeichert in deiner Prüfungshistorie (nur lokal auf diesem Gerät).']} />
    </div>
  )
}

const fmt = (x: number): string => (Number.isInteger(x) ? String(x) : x.toFixed(1).replace('.', ','))

function AufgabeZeile({ nr, aufgabe: a, antwort, punkte, detail, auto, erfuellt, onToggle }: {
  nr: number; aufgabe: Aufgabe; antwort: Antwort; punkte: number; detail?: string
  auto?: NonNullable<ReturnType<typeof bewerte>['freitext']>['aspekte']; erfuellt: Record<string, boolean>; onToggle: (id: string) => void
}) {
  const [offen, setOffen] = useState(false)
  const max = maxPunkte(a)
  const q = max ? punkte / max : 0
  return (
    <div className="rounded-2xl bg-surface hairline">
      <button onClick={() => setOffen(!offen)} className="no-drag flex w-full items-center gap-4 px-5 py-4 text-left">
        <span className="num w-6 text-[12px] text-faint">{String(nr).padStart(2, '0')}</span>
        <span className={cx('h-2 w-2 shrink-0 rounded-full', q >= 0.99 ? 'bg-ok' : q >= 0.5 ? 'bg-accent' : q > 0 ? 'bg-warn' : 'bg-err')} />
        <span className="min-w-0 flex-1 truncate text-[14px] text-fg">{a.titel}</span>
        <OperatorMarke id={a.operator} />
        <KbMarken kbs={a.kb} />
        <span className="num w-16 text-right text-[12.5px] text-muted">{fmt(punkte)} / {max}</span>
        <ChevronDown size={15} className={cx('text-faint transition-transform', offen && 'rotate-180')} />
      </button>
      <AnimatePresence initial={false}>
        {offen && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease: EASE }} className="overflow-hidden">
            <div className="space-y-6 border-t border-line px-6 py-6 pl-[60px]">
              {a.fall && <p className="text-[13px] leading-relaxed text-muted">{a.fall}</p>}
              <p className="font-serif text-[22px] leading-snug text-fg">{a.frage}</p>
              <div className="text-[11.5px] text-faint">{TYP_LABEL[a.typ]}{detail ? ` · ${detail}` : ''}</div>
              <Loesung aufgabe={a} antwort={antwort} auto={auto} erfuellt={erfuellt} onToggle={onToggle} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function Loesung({ aufgabe: a, antwort, auto, erfuellt, onToggle }: {
  aufgabe: Aufgabe; antwort: Antwort; auto?: NonNullable<ReturnType<typeof bewerte>['freitext']>['aspekte']; erfuellt: Record<string, boolean>; onToggle: (id: string) => void
}) {
  if (a.typ === 'freitext' && antwort.typ === 'freitext') {
    return (
      <div className="space-y-6">
        <div>
          <Ueberzeile className="mb-2">Deine Antwort</Ueberzeile>
          <p className="whitespace-pre-wrap rounded-xl bg-raised/60 p-4 text-[13.5px] leading-relaxed text-fg/90 hairline">{antwort.text.trim() || <span className="text-faint">keine Antwort</span>}</p>
        </div>
        <Erwartungshorizont aspekte={a.kernaspekte} auto={auto} erfuellt={erfuellt} onToggle={onToggle} deckel={a.deckel} muster={a.muster} />
      </div>
    )
  }
  if (a.typ === 'mc' && antwort.typ === 'mc') {
    return (
      <div className="space-y-4">
        <div className="space-y-1.5">
          {a.optionen.map((o, k) => {
            const st = k === a.richtig ? 'ok' : k === antwort.wahl ? 'falsch' : 'aus'
            return (
              <div key={k} className={cx('flex items-start gap-3 rounded-xl px-4 py-2.5 text-[13.5px] leading-snug hairline', st === 'ok' && 'border-ok/40 text-fg', st === 'falsch' && 'border-err/40 text-muted', st === 'aus' && 'text-faint')}>
                <span className={cx('num w-4 shrink-0 text-[12px]', st === 'ok' ? 'text-ok' : st === 'falsch' ? 'text-err' : 'text-faint')}>{String.fromCharCode(65 + k)}</span>
                <span className="flex-1">{o}</span>
                {k === antwort.wahl && <span className="text-[11px] text-faint">deine Wahl</span>}
              </div>
            )
          })}
        </div>
        {antwort.wahl === null && <p className="text-[12.5px] text-faint">Nicht beantwortet.</p>}
        <Erklaerung text={a.erklaerung} />
      </div>
    )
  }
  if (a.typ === 'begriff' && antwort.typ === 'begriff') {
    return (
      <div className="space-y-4">
        <div className="flex flex-wrap items-baseline gap-x-8 gap-y-2">
          <div><Ueberzeile className="mb-1">Deine Eingabe</Ueberzeile><span className="font-serif text-[24px] text-fg/90">{antwort.text.trim() || <span className="font-sans text-[13px] text-faint">keine</span>}</span></div>
          <div><Ueberzeile className="mb-1">Lösung</Ueberzeile><span className="font-serif text-[24px] text-ok">{a.loesung}</span></div>
        </div>
        {a.akzeptiert.length > 1 && <p className="text-[12px] text-faint">Ebenfalls akzeptiert: {a.akzeptiert.slice(1).join(', ')}</p>}
        <Erklaerung text={a.erklaerung} />
      </div>
    )
  }
  if (a.typ === 'zuordnung' && antwort.typ === 'zuordnung') {
    return (
      <div className="space-y-4">
        <div className="space-y-1.5">
          {a.paare.map((p, k) => {
            const gew = antwort.zuordnung[k]
            const ok = gew !== null && a.paare[gew].rechts === p.rechts
            return (
              <div key={k} className="grid grid-cols-[1fr_auto] gap-4 rounded-xl px-4 py-2.5 text-[13.5px] hairline">
                <span className="text-fg/90">{p.links}</span>
                <span className="text-right">
                  <span className={ok ? 'text-ok' : 'text-fg'}>{p.rechts}</span>
                  {!ok && <span className="block text-[11.5px] text-err">{gew === null ? 'nicht zugeordnet' : `deine Wahl: ${a.paare[gew].rechts}`}</span>}
                </span>
              </div>
            )
          })}
        </div>
        <Erklaerung text={a.erklaerung} />
      </div>
    )
  }
  if (a.typ === 'reihenfolge' && antwort.typ === 'reihenfolge') {
    return (
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-6 max-xl:grid-cols-1">
          <div>
            <Ueberzeile className="mb-2">Richtige Reihenfolge</Ueberzeile>
            <ol className="space-y-1.5">{a.schritte.map((s, k) => <li key={k} className="flex gap-3 text-[13px] leading-snug text-fg/90"><span className="num w-4 text-ok">{k + 1}</span>{s}</li>)}</ol>
          </div>
          <div>
            <Ueberzeile className="mb-2">Deine Reihenfolge</Ueberzeile>
            <ol className="space-y-1.5">{antwort.ordnung.length ? antwort.ordnung.map((x, k) => <li key={k} className={cx('flex gap-3 text-[13px] leading-snug', x === k ? 'text-fg/90' : 'text-muted')}><span className={cx('num w-4', x === k ? 'text-ok' : 'text-warn')}>{k + 1}</span>{a.schritte[x]}</li>) : <li className="text-[13px] text-faint">nicht bearbeitet</li>}</ol>
          </div>
        </div>
        <Erklaerung text={a.erklaerung} />
      </div>
    )
  }
  return null
}

function Erklaerung({ text }: { text: string }) {
  return (
    <div>
      <Ueberzeile className="mb-2">Erklärung</Ueberzeile>
      <p className="text-[13.5px] leading-relaxed text-muted">{text}</p>
    </div>
  )
}
