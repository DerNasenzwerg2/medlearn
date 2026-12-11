import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Check, ChevronDown, GraduationCap, RotateCcw, X } from 'lucide-react'
import { Bar, Button, Pill, cx } from '../../design/ui'
import {
  AUFGABE_LABEL, DIMENSIONEN, EINSTUFUNG_LABEL, uhrzeitPlus,
  type Eintrag, type EndeKnoten, type Ergebnis, type Fall, type Lauf
} from '../../content/faelle'
import { EASE, Quellen, Ueberzeile, punktFarbe, ton } from './parts'

export function Debriefing({ fall, knoten, lauf, erg, neu, zurueck }: { fall: Fall; knoten: EndeKnoten; lauf: Lauf; erg: Ergebnis; neu: () => void; zurueck: () => void }) {
  const e = knoten.ende
  const h = Math.floor(lauf.minute / 60)
  return (
    <motion.section initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: EASE, delay: 0.3 }} className="mt-16 border-t border-line pt-12">
      <div className="mb-2 flex items-center gap-3">
        <span className={cx('h-2 w-2 rounded-full', e.ton === 'gut' ? 'bg-ok' : e.ton === 'neutral' ? 'bg-muted' : 'bg-warn')} />
        <Ueberzeile>Debriefing · {uhrzeitPlus(fall.uhrzeit, lauf.minute)}</Ueberzeile>
      </div>
      <h2 className="font-serif text-[40px] leading-tight text-fg">{e.titel}</h2>
      <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-muted">{e.text}</p>

      <div className="mt-12 grid grid-cols-[300px_minmax(0,1fr)] gap-14 max-xl:grid-cols-1">
        <div>
          <div className="flex items-baseline gap-2"><span className="num text-[64px] font-light leading-none tracking-tight text-fg">{Math.round(erg.gesamt * 100)}</span><span className="text-[14px] text-muted">% gesamt</span></div>
          <p className="mt-4 text-[13px] text-muted"><span className="num text-fg">{erg.geeignet}</span> von <span className="num text-fg">{erg.aufgaben}</span> Aufgaben geeignet gelöst</p>
          <p className="mt-1 text-[13px] text-muted">Fallzeit <span className="num text-fg">{h ? `${h} h ` : ''}{lauf.minute % 60} min</span></p>
        </div>
        <dl className="space-y-4">
          {DIMENSIONEN.map((d, i) => (
            <div key={d.id} className="grid grid-cols-[210px_minmax(0,1fr)_44px] items-center gap-4">
              <dt><span className="block text-[13.5px] text-fg">{d.label}</span><span className="block text-[11.5px] text-faint">{d.kurz}</span></dt>
              <dd><Bar value={erg.dimensionen[i]} /></dd>
              <dd className="num text-right text-[12px] text-muted">{Math.round(erg.dimensionen[i] * 100)}</dd>
            </div>
          ))}
        </dl>
      </div>

      <h3 className="mb-6 mt-16 text-[13px] font-medium tracking-wide text-muted">Zeitleiste mit Begründungen</h3>
      <ol className="relative space-y-5 border-l border-line pl-8">
        {lauf.verlauf.map((x, i) => <Schritt key={i} fall={fall} eintrag={x} />)}
        <li className="relative">
          <span className={cx('absolute -left-[36.5px] top-1.5 h-2 w-2 rounded-full ring-4 ring-ink', e.ton === 'gut' ? 'bg-ok' : e.ton === 'neutral' ? 'bg-muted' : 'bg-warn')} />
          <div className="flex items-baseline gap-3"><span className="num text-[12px] text-muted">{uhrzeitPlus(fall.uhrzeit, lauf.minute)}</span><span className="text-[13.5px] text-fg">{e.titel}</span></div>
        </li>
      </ol>

      <div className="mt-14 rounded-[var(--radius-card)] bg-surface p-6 hairline">
        <div className="mb-4 flex items-center gap-2 text-[13px] font-medium tracking-wide text-muted"><GraduationCap size={15} /> Merksätze</div>
        <ul className="space-y-2.5">
          {fall.lernhinweise.map((l) => <li key={l} className="grid grid-cols-[14px_minmax(0,1fr)] gap-3 text-[13.5px] leading-relaxed text-fg/90"><span className="mt-2 h-1 w-1 rounded-full bg-accent" />{l}</li>)}
        </ul>
      </div>

      <div className="mt-10 flex gap-3">
        <Button variant="primary" icon={<RotateCcw size={14} />} onClick={neu}>Fall neu beginnen</Button>
        <Button onClick={zurueck}>Zur Stationsübersicht</Button>
      </div>
      <Quellen meta={fall.meta} />
    </motion.section>
  )
}

function Schritt({ fall, eintrag: x }: { fall: Fall; eintrag: Eintrag }) {
  const [offen, setOffen] = useState(false)
  const b = x.bewertung
  const n = fall.knoten[x.knotenId]
  const optText = x.antwort.typ === 'entscheidung' && n.typ === 'entscheidung' ? n.optionen.find((o) => x.antwort.typ === 'entscheidung' && o.id === x.antwort.option)?.text : undefined
  return (
    <li className="relative">
      <span className={cx('absolute -left-[36.5px] top-1.5 h-2 w-2 rounded-full ring-4 ring-ink', punktFarbe(b.einstufung))} />
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <span className="num text-[12px] text-muted">{uhrzeitPlus(fall.uhrzeit, x.minute)}</span>
        <span className="text-[13.5px] text-fg">{x.phase}</span>
        <span className="text-[11.5px] text-faint">{AUFGABE_LABEL[x.typ]}</span>
        <Pill tone={ton(b.einstufung)}>{EINSTUFUNG_LABEL[b.einstufung]}</Pill>
      </div>
      <p className="mt-1.5 max-w-[80ch] text-[13.5px] leading-relaxed text-fg/90">{optText ?? b.kurz}</p>
      <p className="mt-1 max-w-[80ch] text-[13px] leading-relaxed text-muted">{b.erklaerung}</p>
      {b.details.length > 0 && (
        <>
          <button onClick={() => setOffen(!offen)} aria-expanded={offen} className="no-drag mt-2 inline-flex items-center gap-1.5 text-[12px] text-accent hover:underline">
            Einzelbewertung {offen ? 'ausblenden' : 'anzeigen'} <ChevronDown size={12} className={cx('transition-transform', offen && 'rotate-180')} />
          </button>
          <AnimatePresence initial={false}>
            {offen && (
              <motion.ul initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease: EASE }} className="mt-3 max-w-[80ch] space-y-2 overflow-hidden">
                {b.details.map((d, i) => (
                  <li key={i} className="grid grid-cols-[16px_minmax(0,1fr)] gap-3 text-[12.5px] leading-relaxed">
                    {d.ok ? <Check size={13} className="mt-0.5 text-ok" /> : <X size={13} className="mt-0.5 text-warn" />}
                    <span><span className="text-fg/90">{d.text}</span><span className="block text-muted">{d.hinweis}</span></span>
                  </li>
                ))}
              </motion.ul>
            )}
          </AnimatePresence>
        </>
      )}
    </li>
  )
}
