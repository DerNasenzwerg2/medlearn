// Modul „Prüfungssimulation“ – Examensvorbereitung nach PflAPrV.
import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, CalendarClock, Clock, Play, SlidersHorizontal } from 'lucide-react'
import { Button, Page, PageHeader, Panel } from '../../design/ui'
import { useNav } from '../../lib/nav'
import { useSettings } from '../../lib/settings'
import {
  ABLAUF_META, EIGENE_AUFGABEN, FASSUNG, FIKTIV_HINWEIS, KBS, KB_META, MUENDLICHE_FAELLE, OPERATOREN, PRAKTISCHE_SIMULATIONEN, RECHTSSTAND, STANDARD_KONFIG,
  erzeugePruefung, historieProKb, noteAusProzent,
  type Antwort, type Aufgabe, type HistorienArt, type Konfiguration
} from '../../content/pruefung'
import { EASE, KbBalken, Kachel, NachOben, OperatorMarke, Quellen, Ueberzeile, vereine } from './parts'
import { usePruefung } from './store'
import Konfigurator from './Konfigurator'
import Durchfuehrung from './Durchfuehrung'
import Auswertung from './Auswertung'
import Muendlich from './Muendlich'
import Praktisch from './Praktisch'
import Grundlagen, { type Tab } from './Grundlagen'
import Historie, { ART_LABEL } from './Historie'

type Ansicht = 'uebersicht' | 'konfig' | 'lauf' | 'auswertung' | 'muendlich' | 'praktisch' | 'grundlagen' | 'historie'
const ANSICHTEN: Ansicht[] = ['uebersicht', 'konfig', 'lauf', 'auswertung', 'muendlich', 'praktisch', 'grundlagen', 'historie']

/** Vorgabe „Aufsichtsarbeit“: 120 Minuten, gemischte, überwiegend fallbezogene Aufgaben */
const AUFSICHTSARBEIT: Konfiguration = { ...STANDARD_KONFIG, form: 'schriftlich', anzahl: 15, zeitMin: 120 }

interface Lauf { nr: number; titel: string; art: HistorienArt; aufgaben: Aufgabe[]; konfig: Konfiguration }
interface Ergebnis extends Lauf { antworten: Antwort[]; dauer: number }

export default function Pruefung() {
  const params = useNav((s) => s.params)
  const laden = usePruefung((s) => s.laden)
  const pool = usePruefung((s) => s.pool)
  const [ansicht, setAnsicht] = useState<Ansicht>('uebersicht')
  const [konfig, setKonfig] = useState<Konfiguration>(STANDARD_KONFIG)
  const [lauf, setLauf] = useState<Lauf | null>(null)
  const [ergebnis, setErgebnis] = useState<Ergebnis | null>(null)
  useEffect(() => { void laden() }, [laden])

  const starte = (k: Konfiguration, titel: string, art: HistorienArt): void => {
    const aufgaben = erzeugePruefung(pool, k)
    setKonfig(k)
    setLauf((alt) => ({ nr: (alt?.nr ?? 0) + 1, titel, art, aufgaben, konfig: k }))
    setAnsicht('lauf')
  }
  const aufsichtsarbeit = (): void => starte({ ...AUFSICHTSARBEIT, seed: Math.floor(Math.random() * 2 ** 31) }, 'Aufsichtsarbeit (Simulation)', 'schriftlich')

  useEffect(() => {
    const v = params.view as Ansicht
    if (!ANSICHTEN.includes(v)) { setAnsicht('uebersicht'); return }
    if (v === 'lauf') { starte({ ...AUFSICHTSARBEIT, seed: Number(params.seed) || 1 }, 'Aufsichtsarbeit (Simulation)', 'schriftlich'); return }
    setAnsicht(v === 'auswertung' && !ergebnis ? 'uebersicht' : v)
  }, [params]) // eslint-disable-line react-hooks/exhaustive-deps

  const zurueck = (): void => setAnsicht('uebersicht')

  return (
    <Page>
      <AnimatePresence mode="wait">
        <motion.div key={ansicht + (lauf?.nr ?? '')} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.35, ease: EASE }}>
          <NachOben />
          {ansicht === 'uebersicht' && <Uebersicht oeffne={setAnsicht} aufsichtsarbeit={aufsichtsarbeit} anpassen={() => { setKonfig(AUFSICHTSARBEIT); setAnsicht('konfig') }} />}
          {ansicht === 'konfig' && <Konfigurator start={konfig} zurueck={zurueck} onStart={(k) => starte(k, k.form === 'schriftlich' ? 'Schriftliche Prüfung (Simulation)' : 'Training', k.form === 'schriftlich' ? 'schriftlich' : 'training')} />}
          {ansicht === 'lauf' && lauf && (
            <Durchfuehrung titel={lauf.titel} aufgaben={lauf.aufgaben} konfig={lauf.konfig} onAbbruch={zurueck}
              onAbgabe={(antworten, dauer) => { setErgebnis({ ...lauf, antworten, dauer }); setAnsicht('auswertung') }} />
          )}
          {ansicht === 'auswertung' && ergebnis && (
            <Auswertung titel={ergebnis.titel} art={ergebnis.art} aufgaben={ergebnis.aufgaben} antworten={ergebnis.antworten} dauer={ergebnis.dauer}
              onNeu={() => setAnsicht('konfig')} onUebersicht={zurueck} />
          )}
          {ansicht === 'muendlich' && <Muendlich startId={params.view === 'muendlich' ? params.id : undefined} zurueck={zurueck} />}
          {ansicht === 'praktisch' && <Praktisch startId={params.view === 'praktisch' ? params.id : undefined} zurueck={zurueck} />}
          {ansicht === 'grundlagen' && <Grundlagen start={(params.tab as Tab) || 'operatoren'} zurueck={zurueck} />}
          {ansicht === 'historie' && <Historie zurueck={zurueck} neu={() => setAnsicht('konfig')} />}
        </motion.div>
      </AnimatePresence>
    </Page>
  )
}

const DAY = 86_400_000

function Pruefungsdatum() {
  const examDate = useSettings((s) => s.examDate)
  const go = useNav((s) => s.go)
  if (!examDate) {
    return (
      <button onClick={() => go('einstellungen')} className="no-drag flex items-center gap-3 rounded-2xl px-5 py-3 text-left hairline hover:border-line-strong">
        <CalendarClock size={18} className="text-faint" />
        <span><span className="block text-[13px] text-fg">Prüfungsdatum festlegen</span><span className="block text-[11.5px] text-faint">in den Einstellungen</span></span>
      </button>
    )
  }
  const tage = Math.ceil((new Date(examDate).getTime() - Date.now()) / DAY)
  const datum = new Date(examDate).toLocaleDateString('de-DE', { day: 'numeric', month: 'long', year: 'numeric' })
  return (
    <div className="text-right">
      <div className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted">Prüfung</div>
      {tage >= 0
        ? <div className="mt-1"><span className="num text-[34px] tracking-tight text-fg">{tage}</span> <span className="text-[13px] text-muted">{tage === 1 ? 'Tag' : 'Tage'}</span></div>
        : <div className="mt-1 text-[13px] text-muted">liegt in der Vergangenheit</div>}
      <div className="text-[12px] text-faint">{datum}</div>
    </div>
  )
}

function Uebersicht({ oeffne, aufsichtsarbeit, anpassen }: { oeffne: (a: Ansicht) => void; aufsichtsarbeit: () => void; anpassen: () => void }) {
  const historie = usePruefung((s) => s.historie)
  const pool = usePruefung((s) => s.pool)
  const examDate = useSettings((s) => s.examDate)
  const go = useNav((s) => s.go)
  const kb = historieProKb(historie)
  const tage = examDate ? Math.ceil((new Date(examDate).getTime() - Date.now()) / DAY) : null
  const datum = RECHTSSTAND.split('-').reverse().join('.')

  return (
    <>
      <PageHeader eyebrow="Examensvorbereitung" title="Prüfungssimulation"
        subtitle="Schriftlich, mündlich und praktisch üben – ausgerichtet an den Kompetenzbereichen I–V der PflAPrV. Ohne Hilfen während der Prüfung, mit Erwartungshorizont, Musterlösung und Auswertung danach."
        right={<Pruefungsdatum />} />

      <div className="grid grid-cols-12 gap-4">
        <section className="col-span-7 flex flex-col justify-between rounded-[var(--radius-card)] bg-surface p-8 hairline max-xl:col-span-12">
          <div>
            <div className="flex items-center justify-between"><span className="num text-[12px] text-faint">01</span><span className="flex items-center gap-1.5 text-[12px] text-faint"><Clock size={13} /> <span className="num">120′</span></span></div>
            <h3 className="mt-4 font-serif text-[40px] leading-tight text-fg">Schriftliche Prüfung</h3>
            <p className="mt-2 max-w-lg text-[13.5px] leading-relaxed text-muted">Simulation einer Aufsichtsarbeit: 15 gemischte Aufgaben über alle Kompetenzbereiche, mindestens 40 % Freitext- und Fallaufgaben, Zeitlimit 120 Minuten. Im Examen schreibst du drei solche Arbeiten an drei Tagen (§ 14 PflAPrV).</p>
            {tage !== null && tage >= 0 && <p className="mt-3 text-[12.5px] text-accent">Noch {tage} {tage === 1 ? 'Tag' : 'Tage'} bis zur Prüfung – übe regelmäßig unter Prüfungsbedingungen.</p>}
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button variant="primary" size="lg" icon={<Play size={16} />} onClick={aufsichtsarbeit}>Aufsichtsarbeit starten</Button>
            <Button variant="ghost" icon={<SlidersHorizontal size={15} />} onClick={anpassen}>Anpassen</Button>
          </div>
        </section>

        <Kachel className="col-span-5 max-xl:col-span-12" nr="02" titel="Mündliche Prüfung" meta={`${MUENDLICHE_FAELLE.length} Fallvorstellungen · KB III–V · Leitfragen und Selbstbewertung`} onClick={() => oeffne('muendlich')}>
          <ul className="mt-6 space-y-2">
            {MUENDLICHE_FAELLE.map((f) => <li key={f.id} className="flex items-baseline justify-between gap-3 border-t border-line pt-2 text-[13px]"><span className="text-fg">{f.titel}</span><span className="truncate text-[11.5px] text-faint">{f.setting}</span></li>)}
          </ul>
        </Kachel>

        <Kachel className="col-span-5 max-xl:col-span-12" nr="03" titel="Praktische Simulation" meta="Planung · Durchführung · Reflexion, textbasiert" onClick={() => oeffne('praktisch')}>
          <ul className="mt-6 space-y-2">
            {PRAKTISCHE_SIMULATIONEN.map((s) => <li key={s.id} className="flex items-baseline justify-between gap-3 border-t border-line pt-2 text-[13px]"><span className="text-fg">{s.titel}</span><span className="text-[11.5px] text-faint">{s.personen.length} Personen</span></li>)}
          </ul>
        </Kachel>

        <Kachel className="col-span-4 max-xl:col-span-6" nr="04" titel="Freies Training" meta={`Konfigurator · ${pool.length} Aufgaben im Pool`} onClick={() => oeffne('konfig')}>
          <div className="mt-6 flex flex-wrap gap-1.5">
            {['Multiple Choice', 'Freitext', 'Fallbezogen', 'Anatomie', 'Zuordnung', 'Reihenfolge'].map((x) => <span key={x} className="rounded-full px-2.5 py-0.5 text-[11.5px] text-muted hairline">{x}</span>)}
          </div>
        </Kachel>

        <Kachel className="col-span-3 max-xl:col-span-6" nr="05" titel="Operatoren" meta="Was verlangt die Aufgabe?" onClick={() => oeffne('grundlagen')}>
          <div className="mt-6 flex flex-wrap gap-1.5">{OPERATOREN.map((o) => <OperatorMarke key={o.id} id={o.id} />)}</div>
        </Kachel>

        <Panel className="col-span-7 max-xl:col-span-12" title="Deine Kompetenzbereiche" action={<button onClick={() => oeffne('historie')} className="no-drag inline-flex items-center gap-1 text-[12px] text-muted hover:text-fg">Historie <ArrowUpRight size={13} /></button>}>
          <div className="space-y-5">{KBS.map((k) => <KbBalken key={k} kb={k} punkte={kb[k].punkte} max={kb[k].max} />)}</div>
          {!historie.length && <p className="mt-5 text-[12.5px] text-faint">Noch keine Prüfung abgelegt – die Balken füllen sich mit deinen Ergebnissen.</p>}
        </Panel>

        <Panel className="col-span-5 max-xl:col-span-12" title="Zuletzt">
          {historie.length ? (
            <ul className="space-y-3">
              {historie.slice(0, 5).map((e) => {
                const p = e.max ? (e.punkte / e.max) * 100 : 0
                return (
                  <li key={e.id} className="flex items-baseline gap-3 text-[13px]">
                    <span className="num w-14 text-faint">{new Date(e.datum).toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit' })}</span>
                    <span className="w-20 text-muted">{ART_LABEL[e.art]}</span>
                    <span className="flex-1 truncate text-fg">{e.titel}</span>
                    <span className="num text-muted">{Math.round(p)} %</span>
                    <span className="w-24 text-right text-[12px] text-faint">{noteAusProzent(p).label}</span>
                  </li>
                )
              })}
            </ul>
          ) : <p className="text-[13px] leading-relaxed text-muted">Hier erscheinen deine letzten Simulationen.</p>}
          <div className="mt-6 border-t border-line pt-5">
            <Ueberzeile className="mb-3">Grundlagen</Ueberzeile>
            <div className="flex flex-wrap gap-2">
              <Button size="sm" variant="subtle" onClick={() => go('pruefung', { view: 'grundlagen', tab: 'kompetenzen' })}>Kompetenzbereiche</Button>
              <Button size="sm" variant="subtle" onClick={() => go('pruefung', { view: 'grundlagen', tab: 'ablauf' })}>Prüfungsablauf</Button>
              <Button size="sm" variant="subtle" onClick={() => go('pruefung', { view: 'grundlagen', tab: 'noten' })}>Notenstufen</Button>
            </div>
          </div>
        </Panel>
      </div>

      <Quellen meta={vereine(KB_META, ABLAUF_META)} hinweise={[
        `Rechtsgrundlage abgerufen am ${datum}: ${FASSUNG}.`,
        `${EIGENE_AUFGABEN.length} eigene Prüfungsaufgaben; weitere Fragen stammen aus den anderen Modulen und tragen deren Quellenangaben.`,
        FIKTIV_HINWEIS
      ]} />
    </>
  )
}
