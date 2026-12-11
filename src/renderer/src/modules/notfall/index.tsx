import { Suspense, lazy, useMemo, type ComponentType, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { Page, PageHeader, cx } from '../../design/ui'
import { useNav } from '../../lib/nav'
import { RHYTHMEN, TRAINER_RHYTHMEN, XABCDE } from '../../content/notfall'
import type { RhythmId, Vitals } from './ecg/types'
import { EcgStrip } from './ecg/EcgStrip'
import { PatientMonitor } from './monitor/PatientMonitor'
import Trainer, { type TrainerTab } from './trainer'
import Sandbox from './monitor/Sandbox'
import Schemata, { SCHEMA_TABS, type SchemaTab } from './schemata'
import { EASE, NachOben, useBreite } from './trainer/parts'

// Schockraum-Fälle (eigener Teil, parallel entwickelt): lazy und nur, wenn vorhanden
const faelleModul = import.meta.glob<{ default: ComponentType }>('./faelle/index.tsx')
const faelleLader = faelleModul['./faelle/index.tsx']
const Faelle = faelleLader ? lazy(faelleLader) : null

type Ansicht = 'uebersicht' | 'faelle' | 'trainer' | 'monitor' | 'schemata'
const ANSICHTEN: Ansicht[] = ['uebersicht', 'faelle', 'trainer', 'monitor', 'schemata']

export default function Notfall() {
  const params = useNav((s) => s.params)
  const ansicht: Ansicht = ANSICHTEN.includes(params.view as Ansicht) && (params.view !== 'faelle' || Faelle) ? (params.view as Ansicht) : 'uebersicht'
  const trainerTab = (['atlas', 'befunden', 'monitor'] as TrainerTab[]).includes(params.tab as TrainerTab) ? (params.tab as TrainerTab) : undefined
  const schemaTab = SCHEMA_TABS.includes(params.tab as SchemaTab) ? (params.tab as SchemaTab) : undefined
  const key = `${ansicht}-${params.tab ?? ''}-${params.rhythmus ?? ''}`

  return (
    <Page>
      <AnimatePresence mode="wait">
        <motion.div key={key} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.35, ease: EASE }}>
          <NachOben />
          {ansicht === 'uebersicht' && <Uebersicht />}
          {ansicht === 'faelle' && Faelle && (
            <Suspense fallback={<div className="py-24 text-center text-[13px] text-faint">Fälle werden geladen …</div>}><Faelle /></Suspense>
          )}
          {ansicht === 'trainer' && <Trainer tab={trainerTab} rhythmus={params.rhythmus as RhythmId | undefined} />}
          {ansicht === 'monitor' && <Sandbox />}
          {ansicht === 'schemata' && <Schemata tab={schemaTab} />}
        </motion.div>
      </AnimatePresence>
    </Page>
  )
}

/* ---------------- Übersicht ---------------- */

const VORSCHAU: Vitals = { rhythm: { id: 'stemi-inferior', hr: 96, seed: 7 }, hr: 96, spo2: 93, rr: 22, nibp: { sys: 104, dia: 66 }, temp: 36.9, etco2: 34, pulse: true }

function Uebersicht() {
  const go = useNav((s) => s.go)
  const oeffne = (view: Ansicht, extra: Record<string, string> = {}): void => go('notfall', { view, ...extra })

  return (
    <>
      <PageHeader eyebrow="Notfallmedizin" title="Notfall & Schockraum"
        subtitle="Ruhig bleiben, strukturiert handeln: EKG-Rhythmen sicher befunden, den Monitor lesen, Notfallschemata anwenden – und alles in Schockraum-Fällen zusammenführen. Alle Kurven sind simuliert; die Inhalte sind als Entwurf gekennzeichnet, bis sie fachlich geprüft sind." />

      <div className="grid grid-cols-12 gap-4">
        <Kachel className="col-span-7 max-xl:col-span-12" nr="01" titel="Schockraum-Fälle"
          meta={Faelle ? 'Patientinnen und Patienten mit Monitor, EKG und Verlauf' : 'wird gerade fertiggestellt'}
          onClick={Faelle ? () => oeffne('faelle') : undefined}>
          <div className="mt-6 overflow-hidden rounded-[14px]">
            <PatientMonitor vitals={VORSCHAU} compact alarms={false} title="Schockraum 1" />
          </div>
        </Kachel>

        <Kachel className="col-span-5 max-xl:col-span-12" nr="02" titel="EKG-Trainer"
          meta={`${TRAINER_RHYTHMEN.length} Rhythmen · Lernen, Prüfung, Monitor`} onClick={() => oeffne('trainer')}>
          <LiveStreifen />
          <div className="mt-5 flex flex-wrap gap-1.5">
            {TRAINER_RHYTHMEN.slice(0, 8).map((id) => (
              <span key={id} onClick={(e) => { e.stopPropagation(); oeffne('trainer', { tab: 'atlas', rhythmus: id }) }}
                className="rounded-full px-3 py-1 text-[12px] text-muted transition-colors hairline hover:border-line-strong hover:text-fg">{RHYTHMEN[id].kurz}</span>
            ))}
          </div>
        </Kachel>

        <Kachel className="col-span-4 max-xl:col-span-12" nr="03" titel="Patientenmonitor" meta="Kurven, Werte und Alarme verstehen" onClick={() => oeffne('monitor')}>
          <div className="mt-6 grid grid-cols-3 gap-3">
            {[['HF', '#3ff08f', '74'], ['SpO₂', '#38e1f5', '97'], ['etCO₂', '#f5d33b', '38']].map(([k, c, v]) => (
              <div key={k} className="rounded-xl bg-black px-3 py-2.5 hairline" style={{ color: c }}>
                <div className="text-[10.5px] opacity-80">{k}</div>
                <div className="num text-right text-[26px] font-light leading-none">{v}</div>
              </div>
            ))}
          </div>
        </Kachel>

        <Kachel className="col-span-4 max-xl:col-span-12" nr="04" titel="Notfallschemata" meta="xABCDE · SAMPLER · OPQRST · GCS · NEWS2 · BLS" onClick={() => oeffne('schemata')}>
          <div className="mt-6 flex gap-2">
            {XABCDE.schritte.map((s) => (
              <span key={s.k} className="grid h-10 w-10 place-items-center rounded-xl font-serif text-[20px] text-accent hairline">{s.k}</span>
            ))}
          </div>
        </Kachel>

        <Kachel className="col-span-4 max-xl:col-span-12" nr="05" titel="NEWS2 & GCS" meta="Interaktive Rechner mit Übungsfällen" onClick={() => oeffne('schemata', { tab: 'news2' })}>
          <div className="mt-6 flex items-end gap-6">
            <div><div className="num text-[40px] font-light leading-none text-fg">7</div><div className="mt-1 text-[11.5px] text-muted">NEWS2 · hoch</div></div>
            <div><div className="num text-[40px] font-light leading-none text-fg">11</div><div className="mt-1 text-[11.5px] text-muted">GCS · E3 V3 M5</div></div>
          </div>
        </Kachel>
      </div>
    </>
  )
}

function LiveStreifen() {
  const [ref, w] = useBreite<HTMLDivElement>()
  const spec = useMemo(() => ({ id: 'vorhofflimmern' as const, hr: 96, seed: 11 }), [])
  return (
    <div ref={ref} className="mt-6 overflow-hidden rounded-xl bg-black hairline">
      {w > 0 && <EcgStrip rhythm={spec} width={w - 2} height={120} mode="live" seconds={5} grid={false} />}
    </div>
  )
}

function Kachel({ nr, titel, meta, onClick, className, children }: { nr: string; titel: string; meta: string; onClick?: () => void; className?: string; children?: ReactNode }) {
  return (
    <motion.div role={onClick ? 'button' : undefined} tabIndex={onClick ? 0 : undefined} onClick={onClick} onKeyDown={(e) => { if (onClick && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); onClick() } }}
      whileHover={onClick ? { y: -2 } : undefined} transition={{ duration: 0.25, ease: EASE }}
      className={cx('no-drag group flex flex-col rounded-[var(--radius-card)] bg-surface p-7 text-left transition-colors hairline', onClick ? 'cursor-pointer hover:border-line-strong' : 'opacity-70', className)}>
      <div className="flex items-start justify-between">
        <span className="num text-[12px] text-faint">{nr}</span>
        {onClick && <ArrowUpRight size={17} className="text-faint transition-colors group-hover:text-accent" />}
      </div>
      <h3 className="mt-4 font-serif text-[30px] leading-tight text-fg">{titel}</h3>
      <div className="mt-1.5 text-[12.5px] text-muted">{meta}</div>
      {children}
    </motion.div>
  )
}
