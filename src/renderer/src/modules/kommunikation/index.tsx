import { useEffect, useState, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { Bar, Page, PageHeader, ProgressRing, cx } from '../../design/ui'
import { useNav } from '../../lib/nav'
import {
  AUSSAGEN, AXIOME, AXIOM_BEISPIELE, ISBAR_FAELLE, SZENARIEN, VIER_SEITEN_META, WATZLAWICK_META, WISSENSKARTEN
} from '../../content/kommunikation'
import { EASE, NachOben, Quellen, vereine } from './parts'
import { useFortschritt } from './store'
import VierSeiten from './VierSeiten'
import Simulator from './Simulator'
import Watzlawick from './Watzlawick'
import Isbar from './Isbar'
import Wissen, { Raster } from './Wissen'

type Ansicht = 'uebersicht' | 'vier-seiten' | 'simulator' | 'watzlawick' | 'isbar' | 'wissen'
const ANSICHTEN: Ansicht[] = ['uebersicht', 'vier-seiten', 'simulator', 'watzlawick', 'isbar', 'wissen']

export default function Kommunikation() {
  const params = useNav((s) => s.params)
  const ausParams = (): Ansicht => (ANSICHTEN.includes(params.view as Ansicht) ? (params.view as Ansicht) : 'uebersicht')
  const [ansicht, setAnsicht] = useState<Ansicht>(ausParams)
  const [startId, setStartId] = useState<string | undefined>(params.id)
  // erneute Navigation zum Modul (z. B. über die Sidebar oder go('kommunikation', { view })) setzt die Ansicht zurück
  useEffect(() => { setAnsicht(ausParams()); setStartId(params.id) }, [params]) // eslint-disable-line react-hooks/exhaustive-deps
  const oeffne = (a: Ansicht, id?: string): void => { setStartId(id); setAnsicht(a) }
  const zurueck = (): void => oeffne('uebersicht')

  return (
    <Page>
      <AnimatePresence mode="wait">
        <motion.div key={ansicht} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.35, ease: EASE }}>
          <NachOben />
          {ansicht === 'uebersicht' && <Uebersicht oeffne={oeffne} />}
          {ansicht === 'vier-seiten' && <VierSeiten zurueck={zurueck} />}
          {ansicht === 'simulator' && <Simulator zurueck={zurueck} startId={startId} />}
          {ansicht === 'watzlawick' && <Watzlawick zurueck={zurueck} />}
          {ansicht === 'isbar' && <Isbar zurueck={zurueck} />}
          {ansicht === 'wissen' && <Wissen zurueck={zurueck} startId={startId} />}
        </motion.div>
      </AnimatePresence>
    </Page>
  )
}

/* ---------------- Übersicht ---------------- */

function Uebersicht({ oeffne }: { oeffne: (a: Ansicht, id?: string) => void }) {
  const erledigt = useFortschritt((s) => s.erledigt)
  const best = useFortschritt((s) => s.szenarioBest)
  const n = (b: keyof typeof erledigt): number => erledigt[b]?.length ?? 0
  const infos = ISBAR_FAELLE.reduce((a, f) => a + f.infos.length, 0)
  const anteile = {
    vierSeiten: (n('vier-seiten') + n('vier-ohren')) / (AUSSAGEN.length * 5),
    simulator: Object.keys(best).length / SZENARIEN.length,
    watzlawick: n('watzlawick') / AXIOM_BEISPIELE.length,
    isbar: n('isbar') / infos,
    wissen: n('wissen') / WISSENSKARTEN.length
  }
  const gesamt = Object.values(anteile).reduce((a, b) => a + b, 0) / 5

  return (
    <>
      <PageHeader eyebrow="Pflegerische Kommunikation" title="Kommunikation"
        subtitle="Modelle verstehen, Gespräche üben, Übergaben strukturieren. Alle Szenarien sind fiktiv; die Inhalte sind als Entwurf gekennzeichnet, bis sie fachlich geprüft sind."
        right={<div className="flex items-center gap-4"><div className="text-right text-[12px] text-muted">bearbeitet<br /><span className="text-faint">in diesem Modul</span></div><ProgressRing value={gesamt} size={56} stroke={4}><span className="num text-[12px] text-fg">{Math.round(gesamt * 100)}</span></ProgressRing></div>} />

      <div className="grid grid-cols-12 gap-4">
        {/* Gesprächssimulator – Hauptformat */}
        <Kachel className="col-span-7 max-xl:col-span-12" onClick={() => oeffne('simulator')} nr="01" titel="Gesprächssimulator"
          meta={`${SZENARIEN.length} Szenarien · Bewertung in 6 Dimensionen`} anteil={anteile.simulator}>
          <div className="mt-8 space-y-5">
            <div className="text-[11.5px] text-faint">Herr Krüger, 78 · Innere Station</div>
            <p className="font-serif text-[34px] italic leading-[1.1] text-fg">„Hier kümmert sich sowieso niemand um mich.“</p>
            <div className="flex flex-wrap gap-2 pt-1">
              {SZENARIEN.slice(1).map((s) => (
                <span key={s.id} onClick={(e) => { e.stopPropagation(); oeffne('simulator', s.id) }}
                  className="rounded-full px-3 py-1 text-[12px] text-muted transition-colors hairline hover:border-line-strong hover:text-fg">{s.kurz}</span>
              ))}
            </div>
          </div>
        </Kachel>

        {/* Vier-Seiten-Modell */}
        <Kachel className="col-span-5 max-xl:col-span-12" onClick={() => oeffne('vier-seiten')} nr="02" titel="Vier-Seiten-Modell"
          meta={`${AUSSAGEN.length} Aussagen · Zerlegen, Zuordnen, Vier Ohren`} anteil={anteile.vierSeiten}>
          <MiniQuadrat />
        </Kachel>

        <Kachel className="col-span-4 max-xl:col-span-12" onClick={() => oeffne('watzlawick')} nr="03" titel="Fünf Axiome nach Watzlawick"
          meta={`${AXIOME.length} Axiome · ${AXIOM_BEISPIELE.length} Praxisbeispiele`} anteil={anteile.watzlawick}>
          <div className="mt-6 flex items-baseline gap-3">
            {AXIOME.map((a) => <span key={a.nr} className="font-serif text-[30px] leading-none text-faint transition-colors group-hover:text-muted">{a.nr}</span>)}
          </div>
        </Kachel>
        <Kachel className="col-span-4 max-xl:col-span-12" onClick={() => oeffne('isbar')} nr="04" titel="ISBAR-Trainer"
          meta={`${ISBAR_FAELLE.length} Fälle · ${infos} Informationen sortieren`} anteil={anteile.isbar}>
          <div className="mt-6 flex gap-2">
            {['I', 'S', 'B', 'A', 'R'].map((l) => <span key={l} className="grid h-10 w-10 place-items-center rounded-xl font-serif text-[20px] text-accent hairline">{l}</span>)}
          </div>
        </Kachel>
        <Kachel className="col-span-4 max-xl:col-span-12" onClick={() => oeffne('wissen')} nr="05" titel="Wissenskarten"
          meta={`${WISSENSKARTEN.length} Themen · je eine Check-Frage`} anteil={anteile.wissen}>
          <p className="mt-6 text-[13px] leading-relaxed text-muted">Sender-Empfänger, Eisberg, GFK, Rogers, aktives Zuhören, Nähe und Distanz, Deeskalation, Demenz …</p>
        </Kachel>
      </div>

      <section className="mt-16">
        <div className="mb-5 flex items-baseline justify-between">
          <h2 className="font-serif text-[30px] text-fg">Themen</h2>
          <span className="text-[12px] text-muted">{WISSENSKARTEN.length} Wissenskarten</span>
        </div>
        <Raster oeffne={(id) => oeffne('wissen', id)} />
      </section>

      <Quellen meta={vereine(VIER_SEITEN_META, ...SZENARIEN.map((s) => s.meta), WATZLAWICK_META, ...ISBAR_FAELLE.map((f) => f.meta), ...WISSENSKARTEN.map((k) => k.meta))} fiktiv />
    </>
  )
}

function Kachel({ nr, titel, meta, anteil, onClick, className, children }: { nr: string; titel: string; meta: string; anteil: number; onClick: () => void; className?: string; children?: ReactNode }) {
  return (
    <motion.button onClick={onClick} whileHover={{ y: -2 }} transition={{ duration: 0.25, ease: EASE }}
      className={cx('no-drag group flex flex-col justify-between rounded-[var(--radius-card)] bg-surface p-7 text-left transition-colors hairline hover:border-line-strong', className)}>
      <div>
        <div className="flex items-start justify-between">
          <span className="num text-[12px] text-faint">{nr}</span>
          <ArrowUpRight size={17} className="text-faint transition-colors group-hover:text-accent" />
        </div>
        <h3 className="mt-4 font-serif text-[30px] leading-tight text-fg">{titel}</h3>
        <div className="mt-1.5 text-[12.5px] text-muted">{meta}</div>
        {children}
      </div>
      <div className="mt-8 flex items-center gap-3">
        <Bar value={anteil} className="flex-1" />
        <span className="num w-10 text-right text-[11px] text-faint">{Math.round(anteil * 100)} %</span>
      </div>
    </motion.button>
  )
}

/** Dezent animiertes Kommunikationsquadrat als Vorschau */
function MiniQuadrat() {
  const seiten = [
    { d: 'M20 20 H140', l: 'Sachinhalt', x: 80, y: 12, a: 'middle' },
    { d: 'M140 20 V140', l: 'Appell', x: 150, y: 84, a: 'start' },
    { d: 'M140 140 H20', l: 'Beziehung', x: 80, y: 158, a: 'middle' },
    { d: 'M20 140 V20', l: 'Selbstoffenbarung', x: 10, y: 84, a: 'end' }
  ] as const
  return (
    <div className="mt-6 flex justify-center">
      <svg viewBox="-110 0 380 170" className="h-[170px] w-full max-w-[380px] overflow-visible">
        {seiten.map((s, i) => (
          <g key={s.l}>
            <motion.path d={s.d} fill="none" strokeWidth={1.5} strokeLinecap="round"
              initial={{ pathLength: 0, stroke: 'var(--color-line-strong)' }}
              animate={{ pathLength: 1, stroke: ['var(--color-line-strong)', 'var(--color-accent)', 'var(--color-line-strong)'] }}
              transition={{ pathLength: { duration: 0.8, delay: i * 0.15, ease: EASE }, stroke: { duration: 2.4, delay: 1 + i * 1.2, repeat: Infinity, repeatDelay: 2.4 } }} />
            <text x={s.x} y={s.y} textAnchor={s.a} dy={s.y > 100 ? 8 : 0} fontSize={11} fill="var(--color-muted)">{s.l}</text>
          </g>
        ))}
        <text x={80} y={86} textAnchor="middle" fontSize={20} fill="var(--color-fg)" fontFamily="var(--font-serif)" fontStyle="italic">Nachricht</text>
      </svg>
    </div>
  )
}
