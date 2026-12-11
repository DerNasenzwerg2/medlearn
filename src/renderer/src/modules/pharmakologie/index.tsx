import type { ReactNode } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { Page, PageHeader, cx } from '../../design/ui'
import { useNav } from '../../lib/nav'
import { GRUPPEN, KLASSEN, QUIZ, WIRKSTOFFE } from '../../content/pharmakologie'
import { SZENARIEN } from '../../content/pharmakologie/sicherheit'
import { ANSICHTEN, EASE, Lernhinweis, NachOben, useOeffne, type Ansicht } from './parts'
import Bibliothek from './Bibliothek'
import Quiz from './Quiz'
import Zuordnung from './Zuordnung'
import Einheiten from './Einheiten'
import Rechnen from './Rechnen'
import Sicherheit from './Sicherheit'

export default function Pharmakologie() {
  const params = useNav((s) => s.params)
  const ansicht: Ansicht = ANSICHTEN.includes(params.view as Ansicht) ? (params.view as Ansicht) : 'uebersicht'
  return (
    <Page>
      <AnimatePresence mode="wait">
        <motion.div key={ansicht === 'rechnen' ? `rechnen-${params.typ ?? ''}` : ansicht} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.35, ease: EASE }}>
          <NachOben />
          {ansicht === 'uebersicht' && <Uebersicht />}
          {ansicht === 'bibliothek' && <Bibliothek start={params.wirkstoff} gruppe={params.gruppe} />}
          {ansicht === 'quiz' && <Quiz wirkstoff={params.wirkstoff} />}
          {ansicht === 'zuordnung' && <Zuordnung />}
          {ansicht === 'einheiten' && <Einheiten />}
          {ansicht === 'rechnen' && <Rechnen typ={params.typ} />}
          {ansicht === 'sicherheit' && <Sicherheit />}
        </motion.div>
      </AnimatePresence>
    </Page>
  )
}

/* ---------------- Übersicht ---------------- */

function Uebersicht() {
  const oeffne = useOeffne()
  return (
    <>
      <PageHeader eyebrow="Pharmakologie" title="Arzneimittel verstehen"
        subtitle="Wirkstoffe nachschlagen, Wirkweisen und Nebenwirkungen üben, sicher rechnen und die Regeln der Medikationssicherheit anwenden – mit dem Blick der Pflege: Was beobachte ich, worauf achte ich bei der Gabe?" />
      <Lernhinweis className="mb-8" />

      <div className="grid grid-cols-12 gap-4">
        <Kachel className="col-span-7 max-xl:col-span-12" nr="01" titel="Wirkstoffbibliothek" meta={`${WIRKSTOFFE.length} Wirkstoffe · ${GRUPPEN.length} Gruppen · durchsuchbar`} onClick={() => oeffne('bibliothek')}>
          <div className="mt-7 grid grid-cols-2 gap-x-8 gap-y-2.5 max-md:grid-cols-1">
            {KLASSEN.map((k) => {
              const n = WIRKSTOFFE.filter((w) => GRUPPEN.find((g) => g.id === w.gruppe)?.klasse === k).length
              return (
                <div key={k} className="flex items-baseline justify-between gap-3 border-b border-line pb-2 text-[13px]">
                  <span className="text-muted">{k}</span>
                  <span className="num text-faint">{n}</span>
                </div>
              )
            })}
          </div>
        </Kachel>

        <Kachel className="col-span-5 max-xl:col-span-12" nr="02" titel="Die 6 R" meta={`Regeln, Varianten und ${SZENARIEN.length} Fehlerszenarien`} onClick={() => oeffne('sicherheit')}>
          <ol className="mt-7 space-y-2">
            {['Patient', 'Arzneimittel', 'Dosierung', 'Applikationsart', 'Zeitpunkt', 'Dokumentation'].map((r, i) => (
              <li key={r} className="flex items-baseline gap-4">
                <span className="num w-5 text-[12px] text-faint">{i + 1}</span>
                <span className="font-serif text-[21px] leading-tight text-fg"><span className="text-accent">R</span>ichtige{i === 0 || i === 4 ? 'r' : i === 1 ? 's' : ''} {r}</span>
              </li>
            ))}
          </ol>
        </Kachel>

        <Kachel className="col-span-4 max-xl:col-span-12" nr="03" titel="Medikamentenquiz" meta={`${QUIZ.length} Fragen zu Wirkung, Nebenwirkung, Beobachtung, Gabe`} onClick={() => oeffne('quiz')}>
          <p className="mt-6 text-[13.5px] leading-relaxed text-muted">„Ein Patient unter Ciprofloxacin klagt über Schmerzen an der Ferse. Woran denkst du?“</p>
        </Kachel>

        <Kachel className="col-span-4 max-xl:col-span-12" nr="04" titel="Wirkstoffzuordnung" meta="Wirkstoff → Gruppe per Drag-and-drop" onClick={() => oeffne('zuordnung')}>
          <div className="mt-6 flex flex-wrap gap-1.5">
            {['-pril', '-sartan', '-olol', '-prazol', '-xaban', '-azepam'].map((e) => (
              <span key={e} className="num rounded-full px-3 py-1 text-[12px] text-muted hairline">{e}</span>
            ))}
          </div>
        </Kachel>

        <Kachel className="col-span-4 max-xl:col-span-12" nr="05" titel="Rechnen & Einheiten" meta="Dreisatz, Infusionen, Laufraten – fiktive Aufgaben" onClick={() => oeffne('rechnen')}>
          <div className="mt-6 flex items-end gap-6">
            <div><div className="num text-[34px] font-light leading-none text-fg">20</div><div className="mt-1 text-[11.5px] text-muted">Tropfen ≙ 1 ml</div></div>
            <div><div className="num text-[34px] font-light leading-none text-fg">1 %</div><div className="mt-1 text-[11.5px] text-muted">≙ 10 mg/ml</div></div>
          </div>
          <button onClick={(e) => { e.stopPropagation(); oeffne('einheiten') }} className="no-drag mt-5 self-start text-[12.5px] text-accent hover:underline">Einheiten umrechnen →</button>
        </Kachel>
      </div>
    </>
  )
}

function Kachel({ nr, titel, meta, onClick, className, children }: { nr: string; titel: string; meta: string; onClick: () => void; className?: string; children?: ReactNode }) {
  return (
    <motion.div role="button" tabIndex={0} onClick={onClick} onKeyDown={(e) => { if (e.target === e.currentTarget && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); onClick() } }}
      whileHover={{ y: -2 }} transition={{ duration: 0.25, ease: EASE }}
      className={cx('no-drag group flex cursor-pointer flex-col rounded-[var(--radius-card)] bg-surface p-7 text-left transition-colors hairline hover:border-line-strong', className)}>
      <div className="flex items-start justify-between">
        <span className="num text-[12px] text-faint">{nr}</span>
        <ArrowUpRight size={17} className="text-faint transition-colors group-hover:text-accent" />
      </div>
      <h3 className="mt-4 font-serif text-[30px] leading-tight text-fg">{titel}</h3>
      <div className="mt-1.5 text-[12.5px] text-muted">{meta}</div>
      {children}
    </motion.div>
  )
}
