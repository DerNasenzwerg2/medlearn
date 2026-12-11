import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Lightbulb, Ruler, RotateCcw } from 'lucide-react'
import { Button, Pill, Segmented, Toggle, cx } from '../../../design/ui'
import { logAnswer } from '../../../lib/activity'
import {
  P_LABEL, PQ_LABEL, QRS_LABEL, REGEL_LABEL, RHYTHMEN, TRAINER_RHYTHMEN,
  type PBefund, type PqBefund, type QrsBefund, type Regel
} from '../../../content/notfall'
import type { RhythmId } from '../ecg/types'
import { STREIFEN_SEKUNDEN, frequenzRichtig, neueAufgabe, pruefungsSerie, sollwerte, type Aufgabe, type Soll } from './aufgaben'
import { Messstreifen } from './Messstreifen'
import { EASE, Rueckmeldung, Schritte, SimuliertMarke, Wahl, Weiter, mische, zufallsSaat } from './parts'

type Modus = 'lernen' | 'pruefung'
type SchrittId = 'frequenz' | 'regel' | 'p' | 'pq' | 'qrs' | 'diagnose' | 'erst'
const SCHRITTE: { id: SchrittId; titel: string }[] = [
  { id: 'frequenz', titel: 'Frequenz' },
  { id: 'regel', titel: 'Rhythmus' },
  { id: 'p', titel: 'P-Wellen' },
  { id: 'pq', titel: 'PQ-Zeit' },
  { id: 'qrs', titel: 'QRS-Breite' },
  { id: 'diagnose', titel: 'Diagnose' },
  { id: 'erst', titel: 'Erstmaßnahme' }
]

interface Antworten {
  frequenz?: number | 'keine'
  regel?: Regel
  p?: PBefund
  pq?: PqBefund
  qrs?: QrsBefund
  diagnose?: RhythmId
  erst?: number
}

const HILFE: Record<SchrittId, string> = {
  frequenz: '300er-Regel: 300 ÷ Anzahl großer Kästchen (5 mm = 0,2 s) zwischen zwei R-Zacken. Bei unregelmäßigem Rhythmus: QRS-Komplexe im 10-s-Streifen zählen und × 6 nehmen.',
  regel: 'Miss mehrere RR-Abstände mit dem Messschieber. Unterscheiden sie sich deutlich, ist der Rhythmus unregelmäßig.',
  p: 'Suche vor jedem QRS eine kleine, runde, positive Welle. Zähle P-Wellen und QRS-Komplexe getrennt – sind es gleich viele?',
  pq: 'PQ-Zeit = Beginn der P-Welle bis Beginn des QRS. Normal 120–200 ms = 3–5 kleine Kästchen. Vergleiche die PQ-Zeiten mehrerer Schläge.',
  qrs: 'QRS-Dauer vom ersten Ausschlag bis zum Ende der S-Zacke. Schmal: unter 3 kleinen Kästchen (< 120 ms).',
  diagnose: 'Setze die Befunde zusammen: Frequenz + Regelmäßigkeit + P/PQ + QRS ergeben die Rhythmusdiagnose.',
  erst: 'Denke an die Pflegerolle: Patient ansehen, Bewusstsein/Atmung/Puls, Hilfe rufen – Medikamente nur nach ärztlicher Anordnung.'
}

function istRichtig(s: SchrittId, a: Antworten, aufgabe: Aufgabe, soll: Soll, erstIdx: number[]): boolean {
  const b = RHYTHMEN[aufgabe.id].befund
  switch (s) {
    case 'frequenz': return frequenzRichtig(a.frequenz ?? null, soll)
    case 'regel': return a.regel === b.regel
    case 'p': return a.p === b.p
    case 'pq': return a.pq === b.pq
    case 'qrs': return a.qrs === b.qrs
    case 'diagnose': return a.diagnose === aufgabe.id
    case 'erst': return a.erst !== undefined && RHYTHMEN[aufgabe.id].erstfrage.optionen[erstIdx[a.erst]]?.richtig === true
  }
}

const ms = (s: number): string => `${Math.round(s * 1000)} ms`

/** Erklärung eines Schritts aus den tatsächlichen Werten des Streifens */
function erklaerung(s: SchrittId, aufgabe: Aufgabe, soll: Soll): string {
  const info = RHYTHMEN[aufgabe.id]
  const f = soll.facts
  switch (s) {
    case 'frequenz': {
      if (soll.frequenz === null) return 'Es sind keine Kammerkomplexe abgrenzbar – eine Herzfrequenz lässt sich nicht bestimmen.'
      const rr = f.rateRR ? 60 / f.rateRR : 0
      return `Kammerfrequenz etwa ${soll.frequenz}/min (gewertet: ${soll.min}–${soll.max}). Mittlerer RR-Abstand ${ms(rr)} ≙ ${(rr / 0.2).toFixed(1).replace('.', ',')} große Kästchen → 300 ÷ ${(rr / 0.2).toFixed(1).replace('.', ',')} ≈ ${Math.round(300 / (rr / 0.2))}/min. Im Streifen ${f.beats.length} QRS-Komplexe in 10 s → × 6 = ${f.beats.length * 6}/min.`
    }
    case 'regel': return info.befund.regel === 'keine' ? 'Keine Kammerkomplexe – Regelmäßigkeit nicht beurteilbar.' : `${REGEL_LABEL[info.befund.regel]}${f.rrCv !== null ? ` (RR-Abstände schwanken um ca. ${Math.round(f.rrCv * 100)} %)` : ''}. ${aufgabe.id === 'avb2-wenckebach' || aufgabe.id === 'avb2-mobitz' ? 'Die Unregelmäßigkeit entsteht durch die ausfallenden Kammerkomplexe.' : aufgabe.id === 'vorhofflimmern' ? 'Absolute Arrhythmie: kein Muster in den RR-Abständen.' : ''}`
    case 'p': {
      const nP = f.atrial.filter((x) => x.kind === 'p').length
      if (info.befund.p === 'mehr-p') return `${P_LABEL['mehr-p']}: im Streifen ${nP} P-Wellen, aber nur ${f.beats.length} QRS-Komplexe.`
      if (info.befund.p === 'flatter') return `Sägezahnartige Flatterwellen mit ca. 300/min; jede ${aufgabe.spec.conduction ?? 2}. wird übergeleitet (${aufgabe.spec.conduction ?? 2}:1).`
      if (info.befund.p === 'keine') return aufgabe.id === 'vorhofflimmern' ? 'Keine P-Wellen, nur feine, unregelmäßige Flimmerwellen der Grundlinie.' : 'Keine P-Wellen erkennbar.'
      return 'Vor jedem QRS-Komplex steht eine gleichförmige, positive P-Welle.'
    }
    case 'pq': {
      const pqs = f.beats.filter((b) => b.pq !== undefined).map((b) => b.pq!)
      const liste = pqs.slice(0, 6).map(ms).join(', ')
      const b = info.befund.pq
      if (b === 'entfaellt') return 'Ohne zugeordnete P-Wellen ist keine PQ-Zeit bestimmbar.'
      if (b === 'keine-beziehung') return 'P-Wellen und QRS-Komplexe laufen unabhängig voneinander (AV-Dissoziation) – die scheinbare PQ-Zeit ändert sich ständig.'
      return `${PQ_LABEL[b]}. Gemessene PQ-Zeiten: ${liste}${pqs.length > 6 ? ' …' : ''}.`
    }
    case 'qrs': {
      const d = f.beats[0]?.dur
      return d ? `QRS-Dauer ${ms(d)} (≙ ${(d / 0.04).toFixed(1).replace('.', ',')} kleine Kästchen) → ${QRS_LABEL[info.befund.qrs]}.` : 'Keine abgrenzbaren QRS-Komplexe.'
    }
    case 'diagnose': return `${info.name}: ${info.kriterien.slice(0, 3).join(' · ')}.`
    case 'erst': return ''
  }
}

export default function Befunden() {
  const [modus, setModus] = useState<Modus>('lernen')
  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <Segmented value={modus} onChange={setModus} options={[{ value: 'lernen', label: 'Lernen' }, { value: 'pruefung', label: 'Prüfung' }]} />
        <span className="text-[12.5px] text-muted">{modus === 'lernen' ? 'Mit Hilfen, Messschieber und sofortiger Rückmeldung' : '10 Streifen ohne Hilfen – Auswertung am Ende'}</span>
      </div>
      {modus === 'lernen' ? <Lernen key="l" /> : <Pruefung key="p" />}
    </div>
  )
}

/* ---------------- Lernen ---------------- */

function Lernen() {
  const [aufgabe, setAufgabe] = useState<Aufgabe>(() => neueAufgabe(zufallsSaat()))
  const [mess, setMess] = useState(true)
  const [nr, setNr] = useState(1)
  const [richtig, setRichtig] = useState(0)
  const naechste = (ok: number): void => { setRichtig((r) => r + ok); setNr((n) => n + 1); setAufgabe(neueAufgabe(zufallsSaat(), aufgabe.id)) }
  return (
    <div>
      <div className="mb-3 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 text-[12.5px] text-muted">
          <span className="num text-fg">Streifen {nr}</span>
          {nr > 1 && <span className="num text-faint">{richtig}/{nr - 1} Diagnosen richtig</span>}
          <SimuliertMarke />
        </div>
        <label className="flex items-center gap-2.5 text-[12.5px] text-muted"><Ruler size={14} /> Messschieber <Toggle checked={mess} onChange={setMess} label="Messschieber" /></label>
      </div>
      <Durchgang key={`${aufgabe.spec.seed}-${aufgabe.id}`} aufgabe={aufgabe} lernen messschieber={mess} fertig={(a, ok) => naechste(ok.diagnose ? 1 : 0)} />
    </div>
  )
}

/* ---------------- Prüfung ---------------- */

interface Ergebnis { aufgabe: Aufgabe; antworten: Antworten; ok: Record<SchrittId, boolean> }

function Pruefung() {
  const [saat, setSaat] = useState(zufallsSaat)
  const serie = useMemo(() => pruefungsSerie(saat, 10), [saat])
  const [i, setI] = useState(0)
  const [ergebnisse, setErgebnisse] = useState<Ergebnis[]>([])
  const fertig = i >= serie.length

  if (fertig) {
    const punkte = ergebnisse.reduce((s, e) => s + Object.values(e.ok).filter(Boolean).length, 0)
    const max = ergebnisse.length * SCHRITTE.length
    const diag = ergebnisse.filter((e) => e.ok.diagnose).length
    return (
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, ease: EASE }}>
        <div className="mb-8 flex items-end gap-10">
          <div>
            <div className="text-[12px] text-muted">Diagnosen richtig</div>
            <div className="num mt-1 text-[56px] font-light leading-none text-fg">{diag}<span className="text-faint">/{ergebnisse.length}</span></div>
          </div>
          <div>
            <div className="text-[12px] text-muted">Befundschritte richtig</div>
            <div className="num mt-1 text-[28px] text-fg">{punkte}<span className="text-faint">/{max}</span> <span className="text-[15px] text-muted">({Math.round((punkte / max) * 100)} %)</span></div>
          </div>
          <Button className="ml-auto" icon={<RotateCcw size={15} />} onClick={() => { setSaat(zufallsSaat()); setI(0); setErgebnisse([]) }}>Neue Prüfung</Button>
        </div>
        <div className="overflow-hidden rounded-[var(--radius-card)] bg-surface hairline">
          <div className="grid grid-cols-[44px_minmax(0,1.4fr)_minmax(0,1.4fr)_repeat(7,48px)] gap-2 border-b border-line px-5 py-3 text-[11px] uppercase tracking-[0.12em] text-faint">
            <span>Nr.</span><span>Lösung</span><span>Deine Diagnose</span>
            {SCHRITTE.map((s) => <span key={s.id} className="truncate text-center" title={s.titel}>{s.titel.slice(0, 4)}</span>)}
          </div>
          {ergebnisse.map((e, k) => (
            <div key={k} className="grid grid-cols-[44px_minmax(0,1.4fr)_minmax(0,1.4fr)_repeat(7,48px)] items-center gap-2 border-b border-line px-5 py-3 text-[13px] last:border-b-0">
              <span className="num text-faint">{k + 1}</span>
              <span className="text-fg">{RHYTHMEN[e.aufgabe.id].name}</span>
              <span className={e.ok.diagnose ? 'text-ok' : 'text-warn'}>{e.antworten.diagnose ? RHYTHMEN[e.antworten.diagnose].name : '–'}</span>
              {SCHRITTE.map((s) => <span key={s.id} className="grid place-items-center"><span className={cx('h-2 w-2 rounded-full', e.ok[s.id] ? 'bg-ok' : 'bg-warn')} /></span>)}
            </div>
          ))}
        </div>
      </motion.div>
    )
  }

  return (
    <div>
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-3 text-[12.5px] text-muted">
          <span className="num text-fg">Streifen {i + 1} von {serie.length}</span>
          <SimuliertMarke />
        </div>
        <Schritte n={serie.length} i={i} erledigt={(k) => k < i} />
      </div>
      <Durchgang key={i} aufgabe={serie[i]} lernen={false} messschieber={false}
        fertig={(antworten, ok) => { setErgebnisse((r) => [...r, { aufgabe: serie[i], antworten, ok }]); setI(i + 1) }} />
    </div>
  )
}

/* ---------------- ein Streifen, stufenweise befunden ---------------- */

function Durchgang({ aufgabe, lernen, messschieber, fertig }: { aufgabe: Aufgabe; lernen: boolean; messschieber: boolean; fertig: (a: Antworten, ok: Record<SchrittId, boolean>) => void }) {
  const soll = useMemo(() => sollwerte(aufgabe, STREIFEN_SEKUNDEN), [aufgabe])
  const info = RHYTHMEN[aufgabe.id]
  const erstIdx = useMemo(() => mische(info.erstfrage.optionen.map((_, k) => k), aufgabe.spec.seed ?? 1), [info, aufgabe])
  const diagOptionen = TRAINER_RHYTHMEN
  const [schritt, setSchritt] = useState(0)
  const [antworten, setAntworten] = useState<Antworten>({})
  const [beantwortet, setBeantwortet] = useState(false)
  const [hilfe, setHilfe] = useState(false)
  const [freqText, setFreqText] = useState('')
  const s = SCHRITTE[schritt]

  const setze = <K extends keyof Antworten>(k: K, v: Antworten[K]): void => {
    if (beantwortet) return
    const neu = { ...antworten, [k]: v }
    setAntworten(neu)
    if (k === 'diagnose') logAnswer('notfall', `ekg.${aufgabe.id}`, v === aufgabe.id, 'notfall.ekg')
    if (lernen) setBeantwortet(true)
    else weiter(neu)
  }
  const weiter = (a = antworten): void => {
    setBeantwortet(false); setHilfe(false)
    if (schritt + 1 < SCHRITTE.length) setSchritt(schritt + 1)
    else {
      const ok = Object.fromEntries(SCHRITTE.map((x) => [x.id, istRichtig(x.id, a, aufgabe, soll, erstIdx)])) as Record<SchrittId, boolean>
      fertig(a, ok)
    }
  }
  const ok = beantwortet && istRichtig(s.id, antworten, aufgabe, soll, erstIdx)

  const status = <T,>(wert: T, gewaehlt: T | undefined, soll: T): 'offen' | 'ok' | 'falsch' | 'aus' => {
    if (!beantwortet) return 'offen'
    if (wert === soll) return 'ok'
    if (wert === gewaehlt) return 'falsch'
    return 'aus'
  }
  const gebeFrequenz = (): void => {
    const n = Number(freqText.replace(',', '.'))
    if (!freqText.trim() || !Number.isFinite(n) || n < 0 || n > 400) return
    setze('frequenz', Math.round(n))
  }

  return (
    <div>
      <Messstreifen spec={aufgabe.spec} model={soll.model} seconds={STREIFEN_SEKUNDEN} messschieber={lernen && messschieber} />

      <div className="mt-6 grid grid-cols-[220px_minmax(0,1fr)] gap-10 max-xl:grid-cols-1">
        {/* Schrittleiste */}
        <ol className="space-y-1 max-xl:flex max-xl:flex-wrap max-xl:gap-2 max-xl:space-y-0">
          {SCHRITTE.map((x, k) => {
            const erledigt = k < schritt || (k === schritt && beantwortet)
            const r = erledigt && lernen ? istRichtig(x.id, antworten, aufgabe, soll, erstIdx) : null
            return (
              <li key={x.id} className={cx('flex items-center gap-3 rounded-lg px-3 py-2 text-[13px]', k === schritt ? 'bg-raised text-fg hairline' : 'text-muted')}>
                <span className="num w-4 text-[11px] text-faint">{k + 1}</span>
                <span className="flex-1">{x.titel}</span>
                {r !== null && <span className={cx('h-1.5 w-1.5 rounded-full', r ? 'bg-ok' : 'bg-warn')} />}
                {!lernen && erledigt && <span className="h-1.5 w-1.5 rounded-full bg-line-strong" />}
              </li>
            )
          })}
        </ol>

        <AnimatePresence mode="wait">
          <motion.div key={s.id} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }} transition={{ duration: 0.28, ease: EASE }} className="min-h-[300px]">
            <div className="mb-4 flex items-start justify-between gap-4">
              <h3 className="font-serif text-[28px] leading-tight text-fg">{FRAGE[s.id]}</h3>
              {lernen && !beantwortet && (
                <Button size="sm" variant="ghost" icon={<Lightbulb size={14} />} onClick={() => setHilfe(!hilfe)}>{hilfe ? 'Hilfe ausblenden' : 'Hilfe'}</Button>
              )}
            </div>
            {hilfe && lernen && !beantwortet && (
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-5 max-w-3xl rounded-xl bg-accent-dim/60 px-4 py-3 text-[13px] leading-relaxed text-fg">{HILFE[s.id]}</motion.p>
            )}

            {s.id === 'frequenz' && (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-3">
                  <div className="flex h-11 items-center gap-2 rounded-full bg-raised pl-5 pr-2 hairline focus-within:border-line-strong">
                    <input value={freqText} disabled={beantwortet} onChange={(e) => setFreqText(e.target.value.replace(/[^\d,.]/g, ''))} onKeyDown={(e) => e.key === 'Enter' && gebeFrequenz()}
                      inputMode="numeric" placeholder="z. B. 75" aria-label="Herzfrequenz pro Minute" autoFocus
                      className="num w-24 bg-transparent text-[18px] text-fg outline-none placeholder:text-faint" />
                    <span className="text-[13px] text-muted">/min</span>
                    <Button size="sm" variant="primary" disabled={beantwortet || !freqText.trim()} onClick={gebeFrequenz}>Prüfen</Button>
                  </div>
                  <span className="text-[12.5px] text-faint">oder</span>
                  <Wahl className="!w-auto" status={beantwortet ? (soll.frequenz === null ? 'ok' : antworten.frequenz === 'keine' ? 'falsch' : 'aus') : 'offen'} onClick={() => setze('frequenz', 'keine')}>
                    keine Kammerkomplexe – nicht bestimmbar
                  </Wahl>
                </div>
                {lernen && !beantwortet && <Rechenhilfe onUebernehmen={(n) => setFreqText(String(n))} />}
              </div>
            )}
            {s.id === 'regel' && (
              <div className="grid max-w-2xl gap-1.5">
                {(Object.keys(REGEL_LABEL) as Regel[]).map((k) => <Wahl key={k} status={status(k, antworten.regel, info.befund.regel)} onClick={() => setze('regel', k)}>{REGEL_LABEL[k]}</Wahl>)}
              </div>
            )}
            {s.id === 'p' && (
              <div className="grid max-w-2xl gap-1.5">
                {(Object.keys(P_LABEL) as PBefund[]).map((k) => <Wahl key={k} status={status(k, antworten.p, info.befund.p)} onClick={() => setze('p', k)}>{P_LABEL[k]}</Wahl>)}
              </div>
            )}
            {s.id === 'pq' && (
              <div className="grid max-w-2xl gap-1.5">
                {(Object.keys(PQ_LABEL) as PqBefund[]).map((k) => <Wahl key={k} status={status(k, antworten.pq, info.befund.pq)} onClick={() => setze('pq', k)}>{PQ_LABEL[k]}</Wahl>)}
              </div>
            )}
            {s.id === 'qrs' && (
              <div className="grid max-w-2xl gap-1.5">
                {(Object.keys(QRS_LABEL) as QrsBefund[]).map((k) => <Wahl key={k} status={status(k, antworten.qrs, info.befund.qrs)} onClick={() => setze('qrs', k)}>{QRS_LABEL[k]}</Wahl>)}
              </div>
            )}
            {s.id === 'diagnose' && (
              <div className="grid grid-cols-2 gap-1.5 max-2xl:grid-cols-1">
                {diagOptionen.map((k) => <Wahl key={k} status={status(k, antworten.diagnose, aufgabe.id)} onClick={() => setze('diagnose', k)}>{RHYTHMEN[k].name}</Wahl>)}
              </div>
            )}
            {s.id === 'erst' && (
              <div>
                <p className="mb-4 max-w-3xl text-[14.5px] leading-relaxed text-muted">{info.erstfrage.frage}</p>
                <div className="grid max-w-3xl gap-1.5">
                  {erstIdx.map((orig, pos) => {
                    const o = info.erstfrage.optionen[orig]
                    const st = !beantwortet ? 'offen' : o.richtig ? 'ok' : antworten.erst === pos ? 'falsch' : 'aus'
                    return <Wahl key={orig} status={st} onClick={() => setze('erst', pos)}>{o.text}</Wahl>
                  })}
                </div>
              </div>
            )}

            {lernen && beantwortet && (
              <div className="mt-6 max-w-3xl space-y-4">
                <Rueckmeldung richtig={ok}>
                  {s.id === 'erst'
                    ? <>{info.erstfrage.optionen[erstIdx[antworten.erst ?? 0]].warum}{!ok && <> Richtig wäre: <span className="text-fg">{info.erstfrage.optionen.find((o) => o.richtig)?.text}</span> – {info.erstfrage.optionen.find((o) => o.richtig)?.warum}</>}</>
                    : erklaerung(s.id, aufgabe, soll)}
                </Rueckmeldung>
                {s.id === 'erst' && <Zusammenfassung id={aufgabe.id} />}
                <Weiter onClick={() => weiter()}>{schritt + 1 < SCHRITTE.length ? 'Nächster Schritt' : 'Nächster Streifen'}</Weiter>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}

const FRAGE: Record<SchrittId, string> = {
  frequenz: 'Wie hoch ist die Kammerfrequenz?',
  regel: 'Ist der Rhythmus regelmäßig?',
  p: 'Wie sehen die P-Wellen aus?',
  pq: 'Wie verhält sich die PQ-Zeit?',
  qrs: 'Sind die QRS-Komplexe schmal oder breit?',
  diagnose: 'Welcher Rhythmus liegt vor?',
  erst: 'Was bedeutet das – was tust du zuerst?'
}

/** Kleine Rechenhilfe: 300er-Regel oder Zählmethode */
function Rechenhilfe({ onUebernehmen }: { onUebernehmen: (n: number) => void }) {
  const [art, setArt] = useState<'300' | 'zaehlen'>('300')
  const [wert, setWert] = useState('')
  const n = Number(wert.replace(',', '.'))
  const erg = !wert || !Number.isFinite(n) || n <= 0 ? null : art === '300' ? Math.round(300 / n) : Math.round(n * 6)
  return (
    <div className="flex flex-wrap items-center gap-3 rounded-2xl bg-raised/50 px-4 py-3 text-[13px] text-muted hairline">
      <span className="text-[11px] uppercase tracking-[0.14em] text-faint">Rechenhilfe</span>
      <Segmented size="sm" value={art} onChange={(v) => { setArt(v); setWert('') }} options={[{ value: '300', label: '300er-Regel' }, { value: 'zaehlen', label: 'QRS in 10 s × 6' }]} />
      <span>{art === '300' ? '300 ÷' : ''}</span>
      <input value={wert} onChange={(e) => setWert(e.target.value.replace(/[^\d,.]/g, ''))} aria-label={art === '300' ? 'große Kästchen' : 'Anzahl QRS'}
        className="num w-16 rounded-lg bg-surface px-2 py-1 text-fg outline-none hairline" placeholder={art === '300' ? '4,2' : '12'} />
      <span>{art === '300' ? 'große Kästchen' : 'QRS × 6'}</span>
      <span className="num text-fg">= {erg ?? '–'}/min</span>
      {erg !== null && <Button size="sm" variant="ghost" onClick={() => onUebernehmen(erg)}>übernehmen</Button>}
    </div>
  )
}

function Zusammenfassung({ id }: { id: RhythmId }) {
  const r = RHYTHMEN[id]
  return (
    <div className="rounded-2xl p-5 hairline">
      <div className="mb-3 flex items-center gap-3">
        <span className="font-serif text-[22px] text-fg">{r.name}</span>
        <Pill tone={r.dringlichkeit === 'lebensbedrohlich' ? 'err' : r.dringlichkeit === 'dringend' ? 'warn' : 'neutral'}>{r.kurz}</Pill>
      </div>
      <p className="mb-3 text-[13.5px] leading-relaxed text-muted">{r.bedeutung}</p>
      <div className="mb-1.5 text-[11px] uppercase tracking-[0.14em] text-faint">Pflegerische Erstmaßnahmen</div>
      <ol className="space-y-1 text-[13px] text-fg">
        {r.massnahmen.map((m, k) => <li key={k} className="flex gap-2"><span className="num text-faint">{k + 1}.</span>{m}</li>)}
      </ol>
    </div>
  )
}
