import { useState, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight, Check, Lightbulb, X } from 'lucide-react'
import { Button, cx } from '../../../design/ui'
import { EcgStrip } from '../ecg/EcgStrip'
import { Ecg12 } from '../ecg/Ecg12'
import {
  PWELLE_LABEL, QRS_LABEL, REGEL_LABEL, RHYTHMUS_LABEL,
  type EkgAntwort, type EkgAufgabe, type EkgPruefung, type PWelle, type Qrs, type Regelmaessigkeit, type RhythmId
} from '../../../content/notfall/faelle'
import { EASE, useBreite } from './parts'

/* ---------------- EKG-Papier ---------------- */

export function EkgPapier({ aufgabe, aufgeloest }: { aufgabe: EkgAufgabe; aufgeloest: boolean }) {
  const [ref, w] = useBreite<HTMLDivElement>()
  const sek = aufgabe.sekunden ?? 10
  return (
    <div ref={ref} className="w-full">
      {w > 0 && (aufgabe.darstellung === '12kanal'
        ? <Ecg12 rhythm={aufgabe.rhythm} width={w} highlight={aufgeloest ? aufgabe.highlight : undefined} className="rounded-xl" />
        : <EcgStrip rhythm={aufgabe.rhythm} width={w} height={Math.round(Math.min(230, Math.max(160, w * 0.2)))} mode="static" seconds={sek} grid calibration className="overflow-hidden rounded-xl" />)}
      <div className="mt-2 flex items-center justify-between text-[11.5px] text-faint">
        <span>{aufgabe.darstellung === '12kanal' ? '12-Kanal-EKG, 10 s' : `Rhythmusstreifen Ableitung II, ${sek} s`}</span>
        <span className="num">1 kleines Kästchen = 0,04 s · 1 großes = 0,2 s</span>
      </div>
    </div>
  )
}

/* ---------------- Befundformular ---------------- */

const REGEL: Regelmaessigkeit[] = ['regelmaessig', 'unregelmaessig', 'nicht-beurteilbar']
const PW: PWelle[] = ['normal', 'ohne-bezug', 'flimmerwellen', 'saegezahn', 'keine']
const QRS: Qrs[] = ['schmal', 'breit', 'keine']

interface Props {
  aufgabe: EkgAufgabe
  /** Ergebnis nach dem Abgeben (vom Elternteil gehalten, damit das Papier die Auflösung zeigen kann) */
  pruefung: { antwort: EkgAntwort; pruefung: EkgPruefung } | null
  abgeben: (a: EkgAntwort) => void
  weiter: () => void
}

export function EkgFormular({ aufgabe, pruefung, abgeben, weiter }: Props) {
  const [freq, setFreq] = useState('')
  const [unbestimmbar, setUnbestimmbar] = useState(false)
  const [regel, setRegel] = useState<Regelmaessigkeit | null>(null)
  const [pw, setPw] = useState<PWelle | null>(null)
  const [qrs, setQrs] = useState<Qrs | null>(null)
  const [dx, setDx] = useState<RhythmId | null>(null)
  const [zusatz, setZusatz] = useState<number | null>(null)

  const zahl = Number(freq.replace(',', '.'))
  const freqOk = unbestimmbar || (freq.trim() !== '' && Number.isFinite(zahl) && zahl >= 0 && zahl <= 400)
  const vollstaendig = freqOk && regel && pw && qrs && dx && (!aufgabe.zusatz || zusatz !== null)
  const fertig = !!pruefung

  const senden = (): void => {
    if (!vollstaendig) return
    abgeben({ frequenz: unbestimmbar ? null : Math.round(zahl), regelmaessig: regel, pWellen: pw, qrs, diagnose: dx, zusatz: aufgabe.zusatz ? zusatz : undefined })
  }

  if (fertig) return <Ergebnis aufgabe={aufgabe} {...pruefung} weiter={weiter} />

  return (
    <div className="space-y-7">
      <Feld nr={1} titel="Kammerfrequenz" hinweis="Regelmäßig: 300 ÷ große Kästchen zwischen zwei R-Zacken. Unregelmäßig: QRS-Komplexe in 10 s × 6.">
        <div className="flex flex-wrap items-center gap-3">
          <label className={cx('flex h-11 items-center gap-2 rounded-full bg-raised px-4 hairline', unbestimmbar && 'opacity-40')}>
            <input type="number" inputMode="numeric" min={0} max={400} value={freq} disabled={unbestimmbar} onChange={(e) => setFreq(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter') senden() }}
              aria-label="Kammerfrequenz pro Minute" placeholder="—"
              className="num w-16 bg-transparent text-[18px] text-fg outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none" />
            <span className="text-[12.5px] text-muted">/min</span>
          </label>
          <Chip aktiv={unbestimmbar} onClick={() => setUnbestimmbar(!unbestimmbar)}>nicht bestimmbar</Chip>
        </div>
      </Feld>
      <Feld nr={2} titel="Rhythmus">
        <Chips werte={REGEL} wert={regel} setze={setRegel} label={(x) => REGEL_LABEL[x]} />
      </Feld>
      <Feld nr={3} titel="P-Wellen / Vorhofaktivität">
        <Chips werte={PW} wert={pw} setze={setPw} label={(x) => PWELLE_LABEL[x]} />
      </Feld>
      <Feld nr={4} titel="QRS-Breite">
        <Chips werte={QRS} wert={qrs} setze={setQrs} label={(x) => QRS_LABEL[x]} />
      </Feld>
      {aufgabe.zusatz && (
        <Feld nr={5} titel={aufgabe.zusatz.frage}>
          <Chips werte={aufgabe.zusatz.optionen.map((_, i) => i)} wert={zusatz} setze={setZusatz} label={(i) => aufgabe.zusatz!.optionen[i]} />
        </Feld>
      )}
      <Feld nr={aufgabe.zusatz ? 6 : 5} titel="Ihre Rhythmusdiagnose">
        <Chips werte={aufgabe.optionen} wert={dx} setze={setDx} label={(x) => RHYTHMUS_LABEL[x]} />
      </Feld>
      <div className="flex items-center gap-4 pt-1">
        <Button variant="primary" onClick={senden} disabled={!vollstaendig}>Befund abgeben <ArrowRight size={14} /></Button>
        {!vollstaendig && <span className="text-[12px] text-faint">Bitte alle Felder ausfüllen.</span>}
      </div>
    </div>
  )
}

function Feld({ nr, titel, hinweis, children }: { nr: number; titel: string; hinweis?: string; children: ReactNode }) {
  return (
    <fieldset>
      <legend className="mb-3 flex items-baseline gap-3">
        <span className="num text-[11px] text-faint">{String(nr).padStart(2, '0')}</span>
        <span className="text-[13.5px] font-medium text-fg">{titel}</span>
      </legend>
      {children}
      {hinweis && <p className="mt-2.5 text-[12px] leading-relaxed text-faint">{hinweis}</p>}
    </fieldset>
  )
}

function Chips<T extends string | number>({ werte, wert, setze, label }: { werte: T[]; wert: T | null; setze: (v: T) => void; label: (v: T) => string }) {
  return (
    <div className="flex flex-wrap gap-2" role="radiogroup">
      {werte.map((w) => <Chip key={String(w)} aktiv={wert === w} onClick={() => setze(w)} radio>{label(w)}</Chip>)}
    </div>
  )
}

function Chip({ aktiv, onClick, children, radio }: { aktiv: boolean; onClick: () => void; children: ReactNode; radio?: boolean }) {
  return (
    <button onClick={onClick} role={radio ? 'radio' : 'switch'} aria-checked={aktiv}
      className={cx('no-drag rounded-full px-3.5 py-2 text-left text-[12.5px] leading-snug transition-colors',
        aktiv ? 'bg-fg text-ink' : 'bg-raised text-muted hairline hover:border-line-strong hover:text-fg')}>
      {children}
    </button>
  )
}

/* ---------------- Auflösung ---------------- */

export function befundZeilen(aufgabe: EkgAufgabe, antwort: EkgAntwort, p: EkgPruefung): { feld: string; ihre: string; soll: string; ok: boolean }[] {
  const f = (v: number | null): string => (v === null ? 'nicht bestimmbar' : `${v}/min`)
  const zeilen = [
    { feld: 'Frequenz', ihre: f(antwort.frequenz), soll: aufgabe.frequenz ? `${aufgabe.frequenz.wert}/min (± ${aufgabe.frequenz.toleranz})` : 'nicht bestimmbar', ok: p.frequenz },
    { feld: 'Rhythmus', ihre: antwort.regelmaessig ? REGEL_LABEL[antwort.regelmaessig] : '–', soll: REGEL_LABEL[aufgabe.regelmaessig], ok: p.regelmaessig },
    { feld: 'P-Wellen', ihre: antwort.pWellen ? PWELLE_LABEL[antwort.pWellen] : '–', soll: PWELLE_LABEL[aufgabe.pWellen], ok: p.pWellen },
    { feld: 'QRS', ihre: antwort.qrs ? QRS_LABEL[antwort.qrs] : '–', soll: QRS_LABEL[aufgabe.qrs], ok: p.qrs }
  ]
  if (aufgabe.zusatz) zeilen.push({ feld: 'ST-Hebungen', ihre: antwort.zusatz != null ? aufgabe.zusatz.optionen[antwort.zusatz] : '–', soll: aufgabe.zusatz.optionen[aufgabe.zusatz.richtig], ok: !!p.zusatz })
  zeilen.push({ feld: 'Diagnose', ihre: antwort.diagnose ? RHYTHMUS_LABEL[antwort.diagnose] : '–', soll: RHYTHMUS_LABEL[aufgabe.diagnose], ok: p.diagnose })
  return zeilen
}

export function BefundTabelle({ aufgabe, antwort, pruefung }: { aufgabe: EkgAufgabe; antwort: EkgAntwort; pruefung: EkgPruefung }) {
  return (
    <table className="w-full text-left text-[12.5px]">
      <thead>
        <tr className="text-[11px] uppercase tracking-[0.14em] text-faint">
          <th className="pb-2 font-medium">Merkmal</th><th className="pb-2 font-medium">Ihr Befund</th><th className="pb-2 font-medium">Musterbefund</th><th className="w-6 pb-2" />
        </tr>
      </thead>
      <tbody className="divide-y divide-line">
        {befundZeilen(aufgabe, antwort, pruefung).map((z) => (
          <tr key={z.feld} className="align-top">
            <td className="py-2 pr-3 text-muted">{z.feld}</td>
            <td className={cx('py-2 pr-3', z.ok ? 'text-fg' : 'text-warn')}>{z.ihre}</td>
            <td className="py-2 pr-3 text-muted">{z.soll}</td>
            <td className="py-2">{z.ok ? <Check size={14} className="text-ok" aria-label="richtig" /> : <X size={14} className="text-warn" aria-label="abweichend" />}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

function Ergebnis({ aufgabe, antwort, pruefung, weiter }: { aufgabe: EkgAufgabe; antwort: EkgAntwort; pruefung: EkgPruefung; weiter: () => void }) {
  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, ease: EASE }} className="space-y-6">
      <div className="flex items-baseline gap-3">
        <span className={cx('h-2 w-2 rounded-full', pruefung.korrekt ? 'bg-ok' : 'bg-warn')} />
        <span className="text-[15px] text-fg">{pruefung.korrekt ? 'Rhythmus richtig erkannt' : 'Rhythmus nicht richtig erkannt'}</span>
        <span className="num text-[12px] text-muted">{Math.round(pruefung.anteil * 100)} % der Merkmale</span>
      </div>
      <BefundTabelle aufgabe={aufgabe} antwort={antwort} pruefung={pruefung} />
      <div className="rounded-2xl bg-raised/60 p-5 hairline">
        <div className="mb-2 flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-muted"><Lightbulb size={12} /> Musterbefund</div>
        <p className="text-[13.5px] leading-relaxed text-fg/90">{aufgabe.befund}</p>
      </div>
      <AnimatePresence>
        {!pruefung.korrekt && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="rounded-2xl border border-warn/30 bg-warn/[0.06] p-5">
            <div className="mb-1.5 text-[11px] uppercase tracking-[0.16em] text-warn">Folge im Verlauf</div>
            <p className="text-[13.5px] leading-relaxed text-fg/90">{aufgabe.folgeFalsch}</p>
          </motion.div>
        )}
      </AnimatePresence>
      <Button variant="primary" onClick={weiter}>Weiter im Fall <ArrowRight size={14} /></Button>
    </motion.div>
  )
}
