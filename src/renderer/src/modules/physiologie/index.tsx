// Modul „Physiologie“: animierte, interaktive Darstellungen physiologischer Prozesse.
// Unteransichten: go('physiologie', { view: '<einheit>' })
import { useMemo, type ComponentType } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { Page, PageHeader, Pill, cx } from '../../design/ui'
import { useNav } from '../../lib/nav'
import { EINHEIT, EINHEITEN, SCHEMATISCH, type EinheitId, type Gruppe } from '../../content/physiologie'
import { EASE, NachOben, useBreite } from './parts'
import Herzzyklus from './herz/Herzzyklus'
import { Wiggers } from './herz/Wiggers'
import { zyklus } from './herz/modell'
import Erregungsleitung from './einheiten/Erregungsleitung'
import Kreislauf from './einheiten/Kreislauf'
import Atemmechanik from './einheiten/Atemmechanik'
import Gasaustausch from './einheiten/Gasaustausch'
import Aktionspotenzial from './einheiten/Aktionspotenzial'
import Synapse from './einheiten/Synapse'
import Niere from './einheiten/Niere'
import Hormone from './einheiten/Hormone'
import Gerinnung from './einheiten/Gerinnung'
import SaeureBasen from './einheiten/SaeureBasen'
import WasserElektrolyte from './einheiten/WasserElektrolyte'
import Verdauung from './einheiten/Verdauung'
import Immunabwehr from './einheiten/Immunabwehr'

const ANSICHT: Record<EinheitId, ComponentType> = {
  herzzyklus: Herzzyklus, erregungsleitung: Erregungsleitung, kreislauf: Kreislauf, atemmechanik: Atemmechanik,
  gasaustausch: Gasaustausch, aktionspotenzial: Aktionspotenzial, synapse: Synapse, niere: Niere, hormone: Hormone,
  gerinnung: Gerinnung, 'saeure-basen': SaeureBasen, 'wasser-elektrolyte': WasserElektrolyte, verdauung: Verdauung, immunabwehr: Immunabwehr
}

export default function Physiologie() {
  const params = useNav((s) => s.params)
  const id = (params.view && params.view in EINHEIT ? params.view : null) as EinheitId | null
  const Ansicht = id ? ANSICHT[id] : null
  return (
    <Page>
      <AnimatePresence mode="wait">
        <motion.div key={id ?? 'uebersicht'} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.35, ease: EASE }}>
          {Ansicht ? <Ansicht /> : <Uebersicht />}
        </motion.div>
      </AnimatePresence>
    </Page>
  )
}

const GRUPPEN: Gruppe[] = ['Herz und Kreislauf', 'Atmung', 'Nerv und Muskel', 'Niere und Milieu', 'Regulation und Abwehr']

function Uebersicht() {
  const go = useNav((s) => s.go)
  const oeffne = (id: EinheitId): void => go('physiologie', { view: id })
  const herz = EINHEIT.herzzyklus
  const fragen = EINHEITEN.reduce((a, e) => a + e.fragen.length, 0)
  return (
    <>
      <NachOben />
      <PageHeader eyebrow="Physiologie" title="Wie der Körper arbeitet"
        subtitle={<>Prozesse in Bewegung: pausieren, verlangsamen und Phase für Phase durchgehen. {EINHEITEN.length} Einheiten mit Lernkarte und {fragen} Verständnisfragen. Alle Animationen sind schematisch; die Inhalte sind Entwürfe, bis sie fachlich geprüft sind.</>} />

      <motion.div role="button" tabIndex={0} onClick={() => oeffne('herzzyklus')} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); oeffne('herzzyklus') } }}
        whileHover={{ y: -2 }} transition={{ duration: 0.25, ease: EASE }}
        className="no-drag group grid cursor-pointer grid-cols-12 gap-6 rounded-[var(--radius-card)] bg-surface p-7 transition-colors hairline hover:border-line-strong">
        <div className="col-span-4 flex flex-col max-xl:col-span-12">
          <div className="flex items-start justify-between">
            <span className="num text-[12px] text-faint">{herz.nr}</span>
            <ArrowUpRight size={17} className="text-faint transition-colors group-hover:text-accent" />
          </div>
          <h3 className="mt-4 font-serif text-[40px] leading-tight text-fg">{herz.titel}</h3>
          <p className="mt-2 text-[13.5px] leading-relaxed text-muted">{herz.kurz}</p>
          <div className="mt-auto flex flex-wrap gap-1.5 pt-6">
            {['Herz animiert', 'EKG synchron', 'Wiggers-Diagramm', 'Frequenzregler'].map((x) => <Pill key={x}>{x}</Pill>)}
          </div>
        </div>
        <div className="col-span-8 max-xl:col-span-12"><WiggersVorschau /></div>
      </motion.div>

      {GRUPPEN.map((g) => {
        const liste = EINHEITEN.filter((e) => e.gruppe === g && e.id !== 'herzzyklus')
        if (!liste.length) return null
        return (
          <section key={g} className="mt-10">
            <h2 className="mb-4 text-[11px] font-medium uppercase tracking-[0.18em] text-muted">{g}</h2>
            <div className="grid grid-cols-3 gap-4 max-xl:grid-cols-2">
              {liste.map((e) => (
                <motion.button key={e.id} onClick={() => oeffne(e.id)} whileHover={{ y: -2 }} transition={{ duration: 0.25, ease: EASE }}
                  className="no-drag group flex min-h-[168px] flex-col rounded-[var(--radius-card)] bg-surface p-6 text-left transition-colors hairline hover:border-line-strong">
                  <div className="flex w-full items-start justify-between">
                    <span className="num text-[12px] text-faint">{e.nr}</span>
                    <ArrowUpRight size={16} className="text-faint transition-colors group-hover:text-accent" />
                  </div>
                  <h3 className="mt-3 font-serif text-[27px] leading-tight text-fg">{e.titel}</h3>
                  <p className="mt-1.5 text-[12.5px] leading-relaxed text-muted">{e.kurz}</p>
                  <div className="mt-auto flex items-center gap-2 pt-4 text-[11.5px] text-faint">
                    <span className={cx(e.tiefe === 'voll' ? 'text-accent' : 'text-faint')}>{e.tiefe === 'voll' ? 'ausführlich' : 'kompakt'}</span>
                    <span>·</span><span>{e.phasen.length} Phasen</span><span>·</span><span>{e.fragen.length} Fragen</span>
                  </div>
                </motion.button>
              ))}
            </div>
          </section>
        )
      })}
      <p className="mt-10 max-w-3xl text-[12px] leading-relaxed text-faint">{SCHEMATISCH} Bedienung: Leertaste = Pause/Abspielen, Pfeiltasten = Phase zurück/vor.</p>
    </>
  )
}

function WiggersVorschau() {
  const [ref, w] = useBreite<HTMLDivElement>()
  const z = useMemo(() => zyklus(72), [])
  return (
    <div ref={ref} className="pointer-events-none h-[300px] overflow-hidden rounded-xl bg-ink px-2 pt-2 hairline">
      {w > 0 && <div style={{ transform: 'scale(0.6)', transformOrigin: 'top left', width: (w - 16) / 0.6 }}><Wiggers z={z} t={z.aortenOeffnung + 0.08} breite={(w - 16) / 0.6} aktiv={2} /></div>}
    </div>
  )
}
