// Schockraum-Fallbeispiele: Fallauswahl und Fallansicht.
// Route: go('notfall', { view: 'faelle' }) bzw. go('notfall', { view: 'faelle', fall: '<id>' })
import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Activity, ArrowRight, HeartPulse } from 'lucide-react'
import { Bar, Segmented } from '../../../design/ui'
import { useNav } from '../../../lib/nav'
import { FAELLE, ROLLEN_HINWEIS, fallById, type Fall } from '../../../content/notfall/faelle'
import { Fallansicht } from './Fallansicht'
import { EASE, Quellen, Ueberzeile, Zurueck, useFaelle, vereine, type Feedback } from './parts'

export default function Faelle() {
  const params = useNav((s) => s.params)
  const go = useNav((s) => s.go)
  const fall = fallById(params.fall)
  const [durchlauf, setDurchlauf] = useState(0)
  const oeffne = (f: Fall): void => go('notfall', { view: 'faelle', fall: f.id })
  const zurListe = (): void => go('notfall', { view: 'faelle' })

  return (
    <AnimatePresence mode="wait">
      {fall
        ? <motion.div key={fall.id + durchlauf} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3, ease: EASE }}>
            <Fallansicht fall={fall} nr={FAELLE.indexOf(fall) + 1} zurueck={zurListe} neu={() => setDurchlauf((d) => d + 1)} />
          </motion.div>
        : <motion.div key="liste" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3, ease: EASE }}>
            <Auswahl oeffne={oeffne} zurueck={() => go('notfall', {})} />
          </motion.div>}
    </AnimatePresence>
  )
}

function Auswahl({ oeffne, zurueck }: { oeffne: (f: Fall) => void; zurueck: () => void }) {
  const best = useFaelle((s) => s.best)
  const feedback = useFaelle((s) => s.feedback)
  const setFeedback = useFaelle((s) => s.setFeedback)
  return (
    <>
      <Zurueck onClick={zurueck}>Notfallmedizin</Zurueck>
      <header className="mb-10 flex items-end justify-between gap-8">
        <div>
          <Ueberzeile className="mb-3">Schockraum</Ueberzeile>
          <h1 className="font-serif text-[44px] leading-[1.05] tracking-[-0.01em] text-fg">Fälle im Schockraum</h1>
          <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-muted">
            Übergabe durch den Rettungsdienst, Live-Monitor, Patientenakte. In jedem Fall befunden Sie ein EKG selbst – eine Fehlbefundung hat Folgen im Verlauf. Am Ende steht ein Debriefing mit Begründungen.
          </p>
        </div>
        <div className="no-drag flex shrink-0 items-center gap-3 text-[12px] text-muted">
          Rückmeldung
          <Segmented<Feedback> size="sm" value={feedback} onChange={setFeedback} options={[{ value: 'ende', label: 'am Ende' }, { value: 'sofort', label: 'nach jeder Entscheidung' }]} />
        </div>
      </header>

      <div className="divide-y divide-line border-y border-line">
        {FAELLE.map((f, i) => {
          const zwoelf = Object.values(f.knoten).some((n) => n.typ === 'ekg' && n.ekg.darstellung === '12kanal')
          const ekgs = Object.values(f.knoten).filter((n) => n.typ === 'ekg').length
          return (
            <button key={f.id} onClick={() => oeffne(f)} className="no-drag group grid w-full grid-cols-[56px_minmax(0,1fr)_220px_200px_24px] items-center gap-6 py-6 text-left max-xl:grid-cols-[48px_minmax(0,1fr)_160px_24px]">
              <span className="num text-[12px] text-faint">{String(i + 1).padStart(2, '0')}</span>
              <span className="min-w-0">
                <span className="mb-1.5 block text-[11px] uppercase tracking-[0.16em] text-muted">{f.kurz}</span>
                <span className="block font-serif text-[28px] leading-tight text-fg transition-colors group-hover:text-accent">{f.titel}</span>
                <span className="mt-1.5 block text-[13px] text-muted">{f.patient.name}, {f.patient.alter} J. · {f.leitsymptom}</span>
              </span>
              <span className="flex items-center gap-2 text-[12px] text-muted max-xl:hidden">
                {zwoelf ? <HeartPulse size={13} className="text-faint" /> : <Activity size={13} className="text-faint" />}
                {zwoelf ? '12-Kanal-EKG' : ekgs > 1 ? `${ekgs} Rhythmusanalysen` : 'Rhythmusstreifen'}
              </span>
              <span className="text-[12px] text-muted">
                {best[f.id] !== undefined
                  ? <span className="flex items-center gap-3"><Bar value={best[f.id]} className="w-24" /><span className="num">{Math.round(best[f.id] * 100)} %</span></span>
                  : <span className="text-faint">noch nicht bearbeitet</span>}
              </span>
              <ArrowRight size={16} className="text-faint transition-transform group-hover:translate-x-1 group-hover:text-fg" />
            </button>
          )
        })}
      </div>
      <p className="mt-6 max-w-3xl text-[12.5px] leading-relaxed text-faint">{ROLLEN_HINWEIS}</p>
      <Quellen meta={vereine(...FAELLE.map((f) => f.meta))} />
    </>
  )
}
