import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Pill, cx } from '../../../design/ui'
import { DRINGLICHKEIT_LABEL, RHYTHMEN, P_LABEL, PQ_LABEL, QRS_LABEL, REGEL_LABEL } from '../../../content/notfall'
import { EcgStrip, stripPxPerMm } from '../ecg/EcgStrip'
import { Ecg12 } from '../ecg/Ecg12'
import type { RhythmId, LeadId } from '../ecg/types'
import { EASE, useBreite } from './parts'

const REIHENFOLGE: RhythmId[] = [
  'sinus', 'sinustachykardie', 'sinusbradykardie', 'vorhofflimmern', 'vorhofflattern',
  'avb1', 'avb2-wenckebach', 'avb2-mobitz', 'avb3', 'vt', 'kammerflimmern', 'asystolie', 'pea',
  'stemi-inferior', 'stemi-anterior'
]
const HIGHLIGHT: Partial<Record<RhythmId, LeadId[]>> = { 'stemi-inferior': ['II', 'III', 'aVF'], 'stemi-anterior': ['V1', 'V2', 'V3', 'V4'] }

export const ton = (d: string): 'err' | 'warn' | 'neutral' | 'ok' => (d === 'lebensbedrohlich' ? 'err' : d === 'dringend' ? 'warn' : d === 'stabil' ? 'ok' : 'neutral')

/** Rhythmus-Atlas: alle Rhythmen mit Streifen, Kriterien und pflegerischen Erstmaßnahmen */
export default function Atlas({ start }: { start?: RhythmId }) {
  const [offen, setOffen] = useState<RhythmId>(start && RHYTHMEN[start] ? start : 'sinus')
  const [ref, breite] = useBreite<HTMLDivElement>()
  const r = RHYTHMEN[offen]
  const is12 = offen === 'stemi-inferior' || offen === 'stemi-anterior'
  const w = Math.max(320, breite)
  const h = Math.round(34 * stripPxPerMm(w, 8))

  return (
    <div className="grid grid-cols-[260px_minmax(0,1fr)] gap-10 max-xl:grid-cols-1">
      <nav className="space-y-0.5 self-start xl:sticky xl:top-0">
        {REIHENFOLGE.map((id) => (
          <button key={id} onClick={() => setOffen(id)}
            className={cx('no-drag flex w-full items-baseline gap-3 rounded-lg px-3 py-2 text-left text-[13px] transition-colors', offen === id ? 'bg-raised text-fg hairline' : 'text-muted hover:text-fg')}>
            <span className={cx('mb-0.5 h-1.5 w-1.5 shrink-0 self-center rounded-full', RHYTHMEN[id].dringlichkeit === 'lebensbedrohlich' ? 'bg-err' : RHYTHMEN[id].dringlichkeit === 'dringend' ? 'bg-warn' : RHYTHMEN[id].dringlichkeit === 'stabil' ? 'bg-ok' : 'bg-faint')} />
            <span className="flex-1 leading-snug">{RHYTHMEN[id].name}</span>
          </button>
        ))}
      </nav>

      <div ref={ref} className="min-w-0">
        <AnimatePresence mode="wait">
          <motion.div key={offen} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.3, ease: EASE }}>
            <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
              <div>
                <div className="mb-2 text-[11px] uppercase tracking-[0.16em] text-muted">{r.kurz} · {r.frequenz}</div>
                <h2 className="font-serif text-[38px] leading-tight text-fg">{r.name}</h2>
              </div>
              <Pill tone={ton(r.dringlichkeit)}>{DRINGLICHKEIT_LABEL[r.dringlichkeit]}</Pill>
            </div>

            {breite > 0 && (
              is12
                ? <div className="overflow-hidden rounded-xl hairline"><Ecg12 rhythm={{ id: offen, seed: 4 }} width={w - 2} highlight={HIGHLIGHT[offen]} /></div>
                : (
                  <div className="space-y-3">
                    <div className="overflow-hidden rounded-xl hairline">
                      <EcgStrip rhythm={{ id: offen, seed: 4 }} width={w - 2} height={h} mode="static" seconds={8} grid calibration />
                    </div>
                    {offen === 'pea' && <p className="text-[12.5px] text-muted">Das EKG allein sieht unauffällig aus – erst am Patienten (kein Puls, keine normale Atmung) bzw. am Monitor (keine Pulskurve) wird die PEA erkennbar.</p>}
                  </div>
                )
            )}

            <div className="mt-8 grid grid-cols-2 gap-10 max-2xl:grid-cols-1">
              <section>
                <h3 className="mb-3 text-[11px] uppercase tracking-[0.16em] text-faint">Erkennungskriterien</h3>
                <ul className="space-y-2">
                  {r.kriterien.map((k, i) => <li key={i} className="flex gap-3 text-[14px] leading-relaxed text-fg"><span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />{k}</li>)}
                </ul>
                <dl className="mt-6 grid grid-cols-[120px_minmax(0,1fr)] gap-x-4 gap-y-2 border-t border-line pt-5 text-[13px]">
                  <dt className="text-faint">Rhythmus</dt><dd className="text-muted">{REGEL_LABEL[r.befund.regel]}</dd>
                  <dt className="text-faint">P-Wellen</dt><dd className="text-muted">{P_LABEL[r.befund.p]}</dd>
                  <dt className="text-faint">PQ-Zeit</dt><dd className="text-muted">{PQ_LABEL[r.befund.pq]}</dd>
                  <dt className="text-faint">QRS</dt><dd className="text-muted">{QRS_LABEL[r.befund.qrs]}</dd>
                </dl>
              </section>
              <section>
                <h3 className="mb-3 text-[11px] uppercase tracking-[0.16em] text-faint">Bedeutung</h3>
                <p className="text-[14px] leading-relaxed text-muted">{r.bedeutung}</p>
                <h3 className="mb-3 mt-7 text-[11px] uppercase tracking-[0.16em] text-faint">Pflegerische Erstmaßnahmen</h3>
                <ol className="space-y-2">
                  {r.massnahmen.map((m, i) => (
                    <li key={i} className="grid grid-cols-[24px_minmax(0,1fr)] text-[14px] leading-relaxed text-fg"><span className="num text-faint">{i + 1}</span>{m}</li>
                  ))}
                </ol>
              </section>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
