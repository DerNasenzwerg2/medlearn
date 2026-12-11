import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Hourglass, RotateCcw, UsersRound } from 'lucide-react'
import { Button, cx } from '../../design/ui'
import { logAnswer } from '../../lib/activity'
import { PatientMonitor } from '../notfall/monitor/PatientMonitor'
import { EkgFormular, EkgPapier } from '../notfall/faelle/EkgBefund'
import type { Vitals } from '../notfall/ecg/types'
import {
  AUFGABE_LABEL, antworte, bewerte, einsatzortLabel, ergebnis, erhebe, starte, uhrzeitPlus,
  type Antwort, type Bewertung, type EkgAntwort, type Fall, type Lauf, type Werte
} from '../../content/faelle'
import { Akte, type AkteTab } from './Akte'
import { Aufloesung, Auswahl, Baukasten, Dokumentation, Einschaetzung, Entscheidung, Erhebung, News2Aufgabe, Pflegeprobleme, Reihenfolge } from './Aufgaben'
import { Debriefing } from './Debriefing'
import { EASE, Quellen, Ueberzeile, Zurueck, dez, punktFarbe, useStation } from './parts'

const itemId = (fall: Fall, knoten: string): string => `fall.${fall.id}.${knoten}`

/** Stationswerte → Monitor-Vertrag (nur Intensivstation) */
function zuVitals(w: Werte): Vitals {
  const hf = w.hf ?? 80
  const id = hf > 100 ? 'sinustachykardie' : hf < 60 ? 'sinusbradykardie' : 'sinus'
  return { rhythm: { id, hr: hf, seed: 7 }, hr: w.hf, spo2: w.spo2, rr: w.af, nibp: w.sys !== null && w.dia !== null ? { sys: w.sys, dia: w.dia } : null, temp: w.temp, etco2: w.etco2 ?? null, pulse: true }
}

export function Fallansicht({ fall, zurueck, neu }: { fall: Fall; zurueck: () => void; neu: () => void }) {
  const [lauf, setLauf] = useState<Lauf>(() => starte(fall))
  const [offen, setOffen] = useState<{ antwort: Antwort; bewertung: Bewertung } | null>(null)
  const [tab, setTab] = useState<AkteTab>('ueberblick')
  const knoten = fall.knoten[lauf.knotenId]
  const ende = knoten.typ === 'ende'
  const oben = useRef<HTMLDivElement>(null)

  // Bei jedem neuen Knoten den Aufgabenbereich in den Blick rücken
  const erster = useRef(true)
  useEffect(() => {
    if (erster.current) { erster.current = false; return undefined }
    const t = setTimeout(() => oben.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 120)
    return () => clearTimeout(t)
  }, [knoten.id])

  const abgeben = (a: Antwort): void => {
    const b = bewerte(fall, lauf, a)
    logAnswer('faelle', itemId(fall, knoten.id), b.qualitaet >= 0.6, `faelle.${fall.einsatzort}`)
    setOffen({ antwort: a, bewertung: b })
  }
  const weiter = (): void => {
    if (!offen) return
    setLauf(antworte(fall, lauf, offen.antwort))
    setOffen(null)
  }
  const erheben = (id: string): void => {
    const o = knoten.typ === 'erhebung' ? knoten.optionen.find((x) => x.id === id) : undefined
    setLauf((l) => erhebe(fall, l, id))
    if (o?.misst) setTab('vital')
  }

  const erg = useMemo(() => ergebnis(lauf), [lauf])
  const gespeichert = useRef(false)
  useEffect(() => { if (ende && !gespeichert.current) { gespeichert.current = true; useStation.getState().speichere(fall.id, erg.gesamt) } }, [ende, erg.gesamt, fall.id])

  const letzte = lauf.messungen[lauf.messungen.length - 1]
  const ekgOffen = knoten.typ === 'ekg' && offen?.bewertung.ekg && offen.antwort.typ === 'ekg' ? { antwort: offen.antwort.antwort, pruefung: offen.bewertung.ekg } : null

  return (
    <>
      <Zurueck onClick={zurueck}>Stationsübersicht</Zurueck>
      <header className="mb-8 flex items-end justify-between gap-8">
        <div>
          <Ueberzeile className="mb-3">{einsatzortLabel(fall.einsatzort)} · {fall.kurz}</Ueberzeile>
          <h1 className="font-serif text-[46px] leading-[1.02] tracking-[-0.01em] text-fg">{fall.titel}</h1>
          <p className="mt-3 max-w-3xl text-[14.5px] leading-relaxed text-muted">{fall.rolle}</p>
        </div>
        <div className="no-drag flex shrink-0 items-end gap-8">
          <Uhr fall={fall} minute={lauf.minute} />
          <Button size="sm" variant="ghost" icon={<RotateCcw size={13} />} onClick={neu}>Neu beginnen</Button>
        </div>
      </header>

      <div className="grid grid-cols-[minmax(0,1fr)_440px] gap-10 max-2xl:grid-cols-[minmax(0,1fr)_380px] max-xl:grid-cols-1">
        <div className="min-w-0">
          <Schichtverlauf fall={fall} lauf={lauf} />
          <div ref={oben} className="mt-10 scroll-mt-6">
          {fall.monitor && <PatientMonitor vitals={zuVitals(lauf.werte)} title={fall.ort.split(',').pop()?.trim()} clock={uhrzeitPlus(fall.uhrzeit, lauf.minute)} compact className="mb-8" />}
          {!fall.monitor && <LetzteMessung fall={fall} werte={letzte?.werte} zeit={letzte ? uhrzeitPlus(fall.uhrzeit, letzte.minute) : null} />}

          <AnimatePresence mode="wait">
            <motion.div key={knoten.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.4, ease: EASE }}>
              {knoten.zeitsprung && (
                <div className="mb-6 flex items-center gap-3 text-accent">
                  <Hourglass size={14} />
                  <span className="font-serif text-[22px] italic">{knoten.zeitsprung}</span>
                  <span className="h-px flex-1 bg-line" />
                </div>
              )}
              <div className="mb-4 flex items-baseline gap-3">
                <Ueberzeile>{knoten.phase}</Ueberzeile>
                {!ende && <span data-aufgabe={knoten.typ} className="text-[11.5px] text-faint">{AUFGABE_LABEL[knoten.typ]}</span>}
              </div>
              {knoten.team && (
                <div className="mb-5 flex gap-3 rounded-2xl bg-raised/60 p-4 hairline">
                  <UsersRound size={15} className="mt-0.5 shrink-0 text-accent" />
                  <p className="text-[13.5px] leading-relaxed text-fg/90"><span className="text-muted">Ärztliches Team · </span>{knoten.team}</p>
                </div>
              )}
              <div className="space-y-2.5">
                {knoten.situation.map((t, i) => <p key={i} className="max-w-[72ch] text-[15px] leading-relaxed text-fg">{t}</p>)}
              </div>

              {!ende && knoten.frage && <div className="mb-5 mt-8 font-serif text-[26px] leading-snug text-fg">{knoten.frage}</div>}

              {offen && knoten.typ !== 'ekg' && (
                <Aufloesung bewertung={offen.bewertung} weiter={weiter}
                  text={knoten.typ === 'entscheidung' ? knoten.optionen.find((o) => offen.antwort.typ === 'entscheidung' && o.id === offen.antwort.option)?.text : undefined} />
              )}
              {!offen && (
                <>
                  {knoten.typ === 'entscheidung' && <Entscheidung knoten={knoten} abgeben={abgeben} />}
                  {knoten.typ === 'erhebung' && <Erhebung fall={fall} knoten={knoten} lauf={lauf} erhebe={erheben} abgeben={abgeben} />}
                  {knoten.typ === 'auswahl' && <Auswahl knoten={knoten} abgeben={abgeben} />}
                  {knoten.typ === 'pflegeproblem' && <Pflegeprobleme knoten={knoten} abgeben={abgeben} />}
                  {knoten.typ === 'reihenfolge' && <Reihenfolge fall={fall} knoten={knoten} abgeben={abgeben} />}
                  {knoten.typ === 'news2' && <News2Aufgabe knoten={knoten} lauf={lauf} abgeben={abgeben} />}
                  {knoten.typ === 'einschaetzung' && <Einschaetzung knoten={knoten} abgeben={abgeben} />}
                  {knoten.typ === 'baukasten' && <Baukasten knoten={knoten} abgeben={abgeben} />}
                  {knoten.typ === 'dokumentation' && <Dokumentation knoten={knoten} abgeben={abgeben} />}
                </>
              )}
              {knoten.typ === 'ekg' && (
                <div className="space-y-8">
                  <EkgPapier aufgabe={knoten.ekg} aufgeloest={!!ekgOffen} />
                  <EkgFormular key={knoten.id} aufgabe={knoten.ekg} pruefung={ekgOffen}
                    abgeben={(a: EkgAntwort) => abgeben({ typ: 'ekg', antwort: a })} weiter={weiter} />
                </div>
              )}
            </motion.div>
          </AnimatePresence>
          </div>
        </div>

        <Akte fall={fall} lauf={lauf} tab={tab} setTab={setTab} newsVerdeckt={knoten.typ === 'news2' && !offen} />
      </div>

      {ende && knoten.typ === 'ende' && <Debriefing fall={fall} knoten={knoten} lauf={lauf} erg={erg} neu={neu} zurueck={zurueck} />}
      {!ende && <Quellen meta={fall.meta} />}
    </>
  )
}

/* ---------------- Uhr ---------------- */

function Uhr({ fall, minute }: { fall: Fall; minute: number }) {
  const zeit = uhrzeitPlus(fall.uhrzeit, minute)
  const h = Math.floor(minute / 60)
  const m = minute % 60
  return (
    <div className="text-right">
      <div className="mb-1 text-[11px] uppercase tracking-[0.16em] text-faint">Uhrzeit · im Dienst</div>
      <div className="flex items-baseline justify-end gap-3">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span key={zeit} initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 6 }} transition={{ duration: 0.3, ease: EASE }}
            className="num text-[30px] font-light tracking-tight text-fg">{zeit}</motion.span>
        </AnimatePresence>
        <span className="num text-[13px] text-muted">+{h ? `${h} h ` : ''}{m} min</span>
      </div>
    </div>
  )
}

/* ---------------- Letzte Messung ---------------- */

function LetzteMessung({ fall, werte, zeit }: { fall: Fall; werte?: Werte; zeit: string | null }) {
  const felder: [string, string, string?][] = werte
    ? [
        ['AF', werte.af === null ? '–' : String(werte.af), '/min'],
        ['SpO₂', werte.spo2 === null ? '–' : String(werte.spo2), werte.o2 ? '% O₂' : '%'],
        ['RR', werte.sys === null ? '–' : `${werte.sys}/${werte.dia}`, 'mmHg'],
        ['HF', werte.hf === null ? '–' : String(werte.hf), '/min'],
        ['Temp', werte.temp === null ? '–' : dez(werte.temp), '°C'],
        ...(werte.bz != null ? [['BZ', String(werte.bz), 'mg/dl'] as [string, string, string]] : []),
        ...(werte.schmerz != null ? [['Schmerz', String(werte.schmerz), 'NRS'] as [string, string, string]] : []),
        ...(werte.rekap != null ? [['Rekap', String(werte.rekap), 's'] as [string, string, string]] : [])
      ]
    : []
  return (
    <div className="mb-10 flex flex-wrap items-end gap-x-9 gap-y-4 border-b border-line pb-6">
      <div className="min-w-[120px]">
        <div className="text-[11px] uppercase tracking-[0.16em] text-faint">Letzte Messung</div>
        <div className={cx('mt-1 text-[13px] text-muted', zeit && 'num')}>{zeit ?? 'noch keine'}</div>
      </div>
      {felder.map(([k2, v, e]) => (
        <div key={k2}>
          <div className="text-[11px] text-muted">{k2}</div>
          <div className="flex items-baseline gap-1"><span className="num text-[24px] font-light tracking-tight text-fg">{v}</span>{e && <span className="text-[11px] text-faint">{e}</span>}</div>
        </div>
      ))}
      {!werte && <p className="text-[12.5px] text-faint">Werte erscheinen, sobald Sie messen. Vorwerte stehen in der Akte unter „Vitalwerte“.</p>}
      {fall.normen && werte && <p className="w-full text-[11.5px] text-faint">Altersnormen ({fall.normen.quelle}): AF {fall.normen.af} · HF {fall.normen.hf}</p>}
    </div>
  )
}

/* ---------------- Schichtverlauf (horizontale Zeitleiste) ---------------- */

function Schichtverlauf({ fall, lauf }: { fall: Fall; lauf: Lauf }) {
  const aktuell = fall.knoten[lauf.knotenId]
  const ref = useRef<HTMLOListElement>(null)
  useEffect(() => { ref.current?.scrollTo({ left: ref.current.scrollWidth, behavior: 'smooth' }) }, [lauf.verlauf.length])
  return (
    <div>
      <div className="mb-3 text-[11px] uppercase tracking-[0.16em] text-muted">Schichtverlauf</div>
      <ol ref={ref} className="relative flex gap-0 overflow-x-auto pb-2">
        <Station zeit={fall.uhrzeit} titel="Fallbeginn" text={fall.ort.split(',')[0]} farbe="bg-line-strong" />
        {lauf.verlauf.map((e, i) => (
          <Station key={i} zeit={uhrzeitPlus(fall.uhrzeit, e.minute)} titel={e.phase} text={AUFGABE_LABEL[e.typ]} farbe={punktFarbe(e.bewertung.einstufung)} />
        ))}
        <Station zeit={uhrzeitPlus(fall.uhrzeit, lauf.minute)} titel={aktuell.phase} text={aktuell.typ === 'ende' ? 'Abschluss' : 'jetzt'} farbe="bg-accent" aktiv={aktuell.typ !== 'ende'} letzte />
      </ol>
    </div>
  )
}

function Station({ zeit, titel, text, farbe, aktiv, letzte }: { zeit: string; titel: string; text: string; farbe: string; aktiv?: boolean; letzte?: boolean }) {
  return (
    <motion.li initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.35, ease: EASE }} className="relative w-[150px] shrink-0 pr-4">
      {!letzte && <span className="absolute left-2 right-0 top-[5px] h-px bg-line" />}
      <span className={cx('relative block h-[11px] w-[11px] rounded-full ring-4 ring-ink', farbe)} />
      {aktiv && <motion.span className="absolute left-0 top-0 h-[11px] w-[11px] rounded-full bg-accent" animate={{ scale: [1, 2.4], opacity: [0.6, 0] }} transition={{ duration: 1.6, repeat: Infinity }} />}
      <div className="num mt-2.5 text-[11.5px] text-muted">{zeit}</div>
      <div className="mt-0.5 line-clamp-1 text-[12.5px] text-fg">{titel}</div>
      <div className={cx('line-clamp-1 text-[11.5px]', aktiv ? 'text-accent' : 'text-faint')}>{text}</div>
    </motion.li>
  )
}
