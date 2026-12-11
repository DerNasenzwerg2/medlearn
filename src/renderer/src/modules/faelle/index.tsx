// Klinische Fallbeispiele: Stationsübersicht nach Einsatzort und Fallansicht.
// Route: go('faelle') bzw. go('faelle', { fall: '<id>' }); Notaufnahme → go('notfall', { view: 'faelle' })
import { useState, type ComponentType } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Activity, ArrowRight, ArrowUpRight, Armchair, Baby, BedDouble, Brain, House, Scissors, Siren } from 'lucide-react'
import { Bar, Page } from '../../design/ui'
import { useNav } from '../../lib/nav'
import { EINSATZORTE, FAELLE, ROLLEN_HINWEIS, AUFGABE_LABEL, fallById, faelleAm, type Einsatzort, type Fall, type KnotenTyp } from '../../content/faelle'
import { FAELLE as SCHOCKRAUM } from '../../content/notfall/faelle'
import { Fallansicht } from './Fallansicht'
import { EASE, Quellen, Ueberzeile, useStation, vereine } from './parts'

const ICON: Record<Einsatzort, ComponentType<{ size?: number; className?: string }>> = {
  normalstation: BedDouble, chirurgie: Scissors, notaufnahme: Siren, intensiv: Activity,
  psychiatrie: Brain, paediatrie: Baby, ambulant: House, altenpflege: Armchair
}

export default function Module() {
  const params = useNav((s) => s.params)
  const go = useNav((s) => s.go)
  const fall = fallById(params.fall)
  const [durchlauf, setDurchlauf] = useState(0)

  return (
    <Page>
      <AnimatePresence mode="wait">
        {fall
          ? <motion.div key={fall.id + durchlauf} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3, ease: EASE }}>
              <Fallansicht fall={fall} zurueck={() => go('faelle', {})} neu={() => setDurchlauf((d) => d + 1)} />
            </motion.div>
          : <motion.div key="station" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3, ease: EASE }}>
              <Stationsuebersicht oeffne={(f) => go('faelle', { fall: f.id })} schockraum={() => go('notfall', { view: 'faelle' })} />
            </motion.div>}
      </AnimatePresence>
    </Page>
  )
}

const ZEIGE: KnotenTyp[] = ['news2', 'einschaetzung', 'ekg', 'pflegeproblem', 'auswahl']

function Stationsuebersicht({ oeffne, schockraum }: { oeffne: (f: Fall) => void; schockraum: () => void }) {
  const best = useStation((s) => s.best)
  const bearbeitet = FAELLE.filter((f) => best[f.id] !== undefined).length
  return (
    <>
      <header className="mb-12 flex items-end justify-between gap-8">
        <div>
          <Ueberzeile className="mb-3">Klinische Fallbeispiele</Ueberzeile>
          <h1 className="font-serif text-[48px] leading-[1.03] tracking-[-0.01em] text-fg">Stationsübersicht</h1>
          <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-muted">
            Ein Dienst, eine Patientin, ein Patient. Sie erheben gezielt Informationen, erkennen Risiken, priorisieren, melden nach ISBAR, dokumentieren und übergeben – der Zustand verändert sich mit Ihren Entscheidungen. Am Ende steht ein Debriefing mit Begründungen.
          </p>
        </div>
        <div className="shrink-0 text-right">
          <div className="text-[11px] uppercase tracking-[0.16em] text-faint">Bearbeitet</div>
          <div className="num mt-1 text-[30px] font-light text-fg">{bearbeitet}<span className="text-[15px] text-muted"> / {FAELLE.length}</span></div>
        </div>
      </header>

      <div className="grid grid-cols-4 gap-5 max-2xl:grid-cols-3 max-xl:grid-cols-2">
        {EINSATZORTE.map((e, i) => {
          const Icon = ICON[e.id]
          const f = faelleAm(e.id)[0]
          if (e.id === 'notaufnahme') {
            return (
              <motion.button key={e.id} onClick={schockraum} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, ease: EASE, delay: i * 0.04 }}
                className="no-drag group flex min-h-[260px] flex-col rounded-[var(--radius-card)] border border-dashed border-line-strong p-6 text-left transition-colors hover:border-accent/50 hover:bg-surface">
                <Kopf Icon={Icon} label={e.label} kurz={e.kurz} />
                <span className="mt-5 block font-serif text-[26px] leading-tight text-fg transition-colors group-hover:text-accent">{SCHOCKRAUM.length} Schockraum-Fälle</span>
                <span className="mt-2 block text-[13px] leading-relaxed text-muted">Übergabe durch den Rettungsdienst, Live-Monitor und EKG-Befundung im Modul Notfallmedizin.</span>
                <span className="mt-auto flex items-center gap-1.5 pt-5 text-[12px] text-accent">Zur Notfallmedizin <ArrowUpRight size={13} /></span>
              </motion.button>
            )
          }
          if (!f) return null
          const typen = ZEIGE.filter((t) => Object.values(f.knoten).some((n) => n.typ === t))
          return (
            <motion.button key={e.id} onClick={() => oeffne(f)} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, ease: EASE, delay: i * 0.04 }}
              className="no-drag group flex min-h-[260px] flex-col rounded-[var(--radius-card)] bg-surface p-6 text-left hairline transition-colors hover:border-line-strong hover:bg-raised">
              <Kopf Icon={Icon} label={e.label} kurz={e.kurz} />
              <span className="mt-5 block font-serif text-[26px] leading-tight text-fg transition-colors group-hover:text-accent">{f.titel}</span>
              <span className="mt-1.5 block text-[12.5px] text-muted">{f.patient.name}, {f.patient.alterText ?? `${f.patient.alter} J.`} · {f.kurz}</span>
              <span className="mt-2 block text-[12.5px] leading-relaxed text-faint">{f.leitsymptom}</span>
              <span className="mt-auto block pt-5">
                <span className="mb-3 flex flex-wrap gap-1.5">
                  {typen.map((t) => <span key={t} className="rounded-full bg-raised px-2 py-0.5 text-[10.5px] text-muted hairline">{AUFGABE_LABEL[t]}</span>)}
                </span>
                <span className="flex items-center gap-3 text-[12px] text-muted">
                  {best[f.id] !== undefined
                    ? <><Bar value={best[f.id]} className="w-24" /><span className="num">{Math.round(best[f.id] * 100)} %</span></>
                    : <span className="text-faint">noch nicht bearbeitet</span>}
                  <ArrowRight size={15} className="ml-auto text-faint transition-transform group-hover:translate-x-1 group-hover:text-fg" />
                </span>
              </span>
            </motion.button>
          )
        })}
      </div>

      <p className="mt-8 max-w-3xl text-[12.5px] leading-relaxed text-faint">
        Jeder Fall enthält Informationserhebung, Priorisierung, eine ISBAR-Meldung, Dokumentation und Übergabe. {ROLLEN_HINWEIS}
      </p>
      <Quellen meta={vereine(...FAELLE.map((f) => f.meta))} />
    </>
  )
}

function Kopf({ Icon, label, kurz }: { Icon: ComponentType<{ size?: number; className?: string }>; label: string; kurz: string }) {
  return (
    <span className="flex items-center gap-3">
      <span className="grid h-9 w-9 place-items-center rounded-full bg-raised text-muted hairline group-hover:text-accent"><Icon size={16} /></span>
      <span>
        <span className="block text-[11px] font-medium uppercase tracking-[0.16em] text-muted">{label}</span>
        <span className="block text-[11.5px] text-faint">{kurz}</span>
      </span>
    </span>
  )
}
