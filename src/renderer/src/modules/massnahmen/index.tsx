import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Page, PageHeader, ProgressRing, cx } from '../../design/ui'
import { useNav } from '../../lib/nav'
import { ABLAEUFE, EXPERTENSTANDARDS, GRUPPEN, MOMENT_SITUATIONEN, PRAXIS_HINWEIS, THEMEN, BRADEN_MAX, BRADEN_MIN } from '../../content/massnahmen'
import { EASE, Kachel, NachOben, Quellen, Ueberzeile, vereine } from '../pflegewissenschaft/shared/parts'
import Ablaeufe from './Ablaeufe'
import Themen from './Themen'
import Standards from './Standards'
import Braden from './Braden'
import Hygiene from './Hygiene'
import { useFortschritt } from './store'

type Ansicht = 'uebersicht' | 'ablaeufe' | 'themen' | 'standards' | 'braden' | 'hygiene'
const ANSICHTEN: Ansicht[] = ['uebersicht', 'ablaeufe', 'themen', 'standards', 'braden', 'hygiene']

export default function Massnahmen() {
  const params = useNav((s) => s.params)
  const ausParams = (): Ansicht => (ANSICHTEN.includes(params.view as Ansicht) ? (params.view as Ansicht) : 'uebersicht')
  const [ansicht, setAnsicht] = useState<Ansicht>(ausParams)
  const [startId, setStartId] = useState<string | undefined>(params.id)
  useEffect(() => { setAnsicht(ausParams()); setStartId(params.id) }, [params]) // eslint-disable-line react-hooks/exhaustive-deps
  const oeffne = (a: Ansicht, id?: string): void => { setStartId(id); setAnsicht(a) }
  const zurueck = (): void => oeffne('uebersicht')

  return (
    <Page>
      <AnimatePresence mode="wait">
        <motion.div key={ansicht + (startId ?? '')} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.35, ease: EASE }}>
          <NachOben />
          {ansicht === 'uebersicht' && <Uebersicht oeffne={oeffne} />}
          {ansicht === 'ablaeufe' && <Ablaeufe zurueck={zurueck} startId={startId} zuThema={(id) => oeffne('themen', id)} />}
          {ansicht === 'themen' && <Themen zurueck={zurueck} startId={startId} zuAblauf={(id) => oeffne('ablaeufe', id)} zuStandard={(id) => oeffne('standards', id)} />}
          {ansicht === 'standards' && <Standards zurueck={zurueck} startId={startId} zuThema={(id) => oeffne('themen', id)} />}
          {ansicht === 'braden' && <Braden zurueck={zurueck} />}
          {ansicht === 'hygiene' && <Hygiene zurueck={zurueck} zuAblauf={() => oeffne('ablaeufe', 'haendedesinfektion')} />}
        </motion.div>
      </AnimatePresence>
    </Page>
  )
}

function Uebersicht({ oeffne }: { oeffne: (a: Ansicht, id?: string) => void }) {
  const erledigt = useFortschritt((s) => s.erledigt)
  const n = (b: string): number => erledigt[b]?.length ?? 0
  const anteile = { ablaeufe: n('ablaeufe') / ABLAEUFE.length, themen: n('themen') / THEMEN.length, hygiene: n('hygiene') / MOMENT_SITUATIONEN.length }
  const gesamt = (anteile.ablaeufe + anteile.themen + anteile.hygiene) / 3
  const jahre = [...new Set(EXPERTENSTANDARDS.map((s) => s.jahr))].sort()

  return (
    <>
      <PageHeader eyebrow="Pflegepraxis" title="Pflegerische Maßnahmen"
        subtitle="Prophylaxen, Pflegetechniken und Hygiene – mit Handlungsabläufen zum Sortieren, Expertenstandards im Überblick und Risikoeinschätzung. Lernsoftware, kein Ersatz für Praxisanleitung und Hausstandards."
        right={<div className="flex items-center gap-4"><div className="text-right text-[12px] text-muted">bearbeitet<br /><span className="text-faint">in diesem Modul</span></div><ProgressRing value={gesamt} size={56} stroke={4}><span className="num text-[12px] text-fg">{Math.round(gesamt * 100)}</span></ProgressRing></div>} />

      <div className="grid grid-cols-12 gap-4">
        <Kachel className="col-span-7 max-xl:col-span-12" nr="01" titel="Handlungsabläufe" onClick={() => oeffne('ablaeufe')}
          meta={`${ABLAEUFE.length} Abläufe · Drag-and-drop mit Begründung`} anteil={anteile.ablaeufe}>
          <MiniSortierung />
          <div className="mt-5 flex flex-wrap gap-2">
            {ABLAEUFE.slice(0, 6).map((a) => (
              <span key={a.id} onClick={(e) => { e.stopPropagation(); oeffne('ablaeufe', a.id) }}
                className="rounded-full px-3 py-1 text-[12px] text-muted transition-colors hairline hover:border-line-strong hover:text-fg">{a.titel}</span>
            ))}
          </div>
        </Kachel>
        <Kachel className="col-span-5 max-xl:col-span-12" nr="02" titel="Themen" onClick={() => oeffne('themen')} meta={`${THEMEN.length} Themen in ${GRUPPEN.length} Bereichen`} anteil={anteile.themen}>
          <div className="mt-6 space-y-2">
            {GRUPPEN.map((g) => (
              <div key={g.id} className="flex items-baseline justify-between gap-4 border-b border-line pb-1.5 text-[13px]">
                <span className="text-muted">{g.label}</span>
                <span className="num text-[12px] text-faint">{THEMEN.filter((t) => t.gruppe === g.id).length}</span>
              </div>
            ))}
          </div>
        </Kachel>
        <Kachel className="col-span-4 max-xl:col-span-12" nr="03" titel="Expertenstandards" onClick={() => oeffne('standards')} meta={`${EXPERTENSTANDARDS.length} Standards · aktueller Stand`}>
          <div className="mt-6 flex items-end gap-1">
            {jahre.map((j, i) => {
              const k = EXPERTENSTANDARDS.filter((s) => s.jahr === j).length
              return (
                <div key={j} className="flex flex-1 flex-col items-center gap-1.5">
                  <motion.div initial={{ height: 0 }} animate={{ height: 14 + k * 16 }} transition={{ delay: 0.1 + i * 0.06, duration: 0.5, ease: EASE }} className="w-full rounded-md bg-accent/25 transition-colors group-hover:bg-accent/45" />
                  <span className="num text-[10.5px] text-faint">{String(j).slice(2)}</span>
                </div>
              )
            })}
          </div>
        </Kachel>
        <Kachel className="col-span-4 max-xl:col-span-12" nr="04" titel="Braden-Skala" onClick={() => oeffne('braden')} meta="Rechner zum Üben · 6 Kategorien">
          <div className="mt-6 flex items-baseline gap-3">
            <span className="num text-[44px] font-light leading-none text-fg">{BRADEN_MIN}</span>
            <span className="h-px flex-1 bg-line-strong" />
            <span className="num text-[44px] font-light leading-none text-faint">{BRADEN_MAX}</span>
          </div>
          <div className="mt-2 flex justify-between text-[11px] text-faint"><span>höheres Risiko</span><span>niedrigeres Risiko</span></div>
        </Kachel>
        <Kachel className="col-span-4 max-xl:col-span-12" nr="05" titel="5 Momente" onClick={() => oeffne('hygiene')} meta={`Händehygiene nach WHO · ${MOMENT_SITUATIONEN.length} Situationen`} anteil={anteile.hygiene}>
          <div className="mt-6 flex gap-2">
            {[1, 2, 3, 4, 5].map((k) => <span key={k} className="grid h-10 w-10 place-items-center rounded-full font-serif text-[20px] text-accent hairline">{k}</span>)}
          </div>
        </Kachel>
      </div>

      <section className="mt-16">
        <div className="mb-6 flex items-baseline justify-between">
          <h2 className="font-serif text-[30px] text-fg">Alle Themen</h2>
          <span className="text-[12px] text-muted">mit Bezug zu Expertenstandard und Ablauf</span>
        </div>
        <div className="grid grid-cols-3 gap-x-12 gap-y-10 max-xl:grid-cols-1">
          {GRUPPEN.map((g) => (
            <div key={g.id}>
              <Ueberzeile className="mb-3">{g.label}</Ueberzeile>
              <ul className="border-t border-line">
                {THEMEN.filter((t) => t.gruppe === g.id).map((t) => {
                  const std = EXPERTENSTANDARDS.find((s) => t.standards?.[0] === s.id)
                  return (
                    <li key={t.id} className="border-b border-line">
                      <button onClick={() => oeffne('themen', t.id)} className="no-drag group flex w-full items-baseline justify-between gap-3 py-2.5 text-left">
                        <span className={cx('text-[14px] transition-colors', (erledigt.themen ?? []).includes(t.id) ? 'text-fg' : 'text-muted group-hover:text-fg')}>{t.titel}</span>
                        <span className="flex items-center gap-3 text-[11.5px] text-faint">
                          {t.ablaeufe?.length ? <span>{t.ablaeufe.length} Ablauf</span> : null}
                          {std && <span className="num">ES {std.jahr}</span>}
                        </span>
                      </button>
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </div>
      </section>
      <Quellen meta={vereine(...THEMEN.map((t) => t.meta), ...ABLAEUFE.map((a) => a.meta), ...EXPERTENSTANDARDS.map((s) => s.meta))} hinweise={[PRAXIS_HINWEIS]} />
    </>
  )
}

/** Kleine Endlos-Animation: drei Schritte sortieren sich in die richtige Reihenfolge. */
function MiniSortierung() {
  const schritte = ['Hände desinfizieren', 'Material richten', 'Person informieren']
  const [geordnet, setGeordnet] = useState(false)
  useEffect(() => { const t = setInterval(() => setGeordnet((g) => !g), 2600); return () => clearInterval(t) }, [])
  const folge = geordnet ? [2, 0, 1] : [1, 2, 0]
  return (
    <div className="mt-7 space-y-1.5">
      {folge.map((k, i) => (
        <motion.div key={k} layout transition={{ duration: 0.6, ease: EASE }} className="flex items-center gap-3 rounded-xl px-4 py-2.5 hairline">
          <span className={cx('num w-4 text-[12px] transition-colors', geordnet ? 'text-accent' : 'text-faint')}>{i + 1}</span>
          <span className="text-[13px] text-fg">{schritte[k]}</span>
        </motion.div>
      ))}
    </div>
  )
}
