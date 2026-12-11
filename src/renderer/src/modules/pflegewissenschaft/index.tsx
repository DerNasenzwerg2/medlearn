import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import { Page, PageHeader, ProgressRing, cx } from '../../design/ui'
import { useNav } from '../../lib/nav'
import { EINHEITEN, GRUPPEN, PLANUNGSFAELLE, RECHT, RECHTSSTAND, ZUORDNUNGEN } from '../../content/pflegewissenschaft'
import { EASE, Kachel, NachOben, Quellen, Ueberzeile, vereine } from './shared/parts'
import { Regelkreis } from './Prozess'
import Prozess from './Prozess'
import Wissen from './Wissen'
import Zuordnungen from './Zuordnungen'
import Planung from './Planung'
import Recht from './Recht'
import { useFortschritt } from './store'

type Ansicht = 'uebersicht' | 'prozess' | 'wissen' | 'zuordnen' | 'planung' | 'recht'
const ANSICHTEN: Ansicht[] = ['uebersicht', 'prozess', 'wissen', 'zuordnen', 'planung', 'recht']

export default function Pflegewissenschaft() {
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
        <motion.div key={ansicht} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.35, ease: EASE }}>
          <NachOben />
          {ansicht === 'uebersicht' && <Uebersicht oeffne={oeffne} />}
          {ansicht === 'prozess' && <Prozess zurueck={zurueck} />}
          {ansicht === 'wissen' && <Wissen zurueck={zurueck} startId={startId} />}
          {ansicht === 'zuordnen' && <Zuordnungen zurueck={zurueck} startId={startId} />}
          {ansicht === 'planung' && <Planung zurueck={zurueck} startId={startId} />}
          {ansicht === 'recht' && <Recht zurueck={zurueck} startId={startId} />}
        </motion.div>
      </AnimatePresence>
    </Page>
  )
}

function Uebersicht({ oeffne }: { oeffne: (a: Ansicht, id?: string) => void }) {
  const erledigt = useFortschritt((s) => s.erledigt)
  const n = (b: string): number => erledigt[b]?.length ?? 0
  const zItems = ZUORDNUNGEN.reduce((a, z) => a + z.items.length, 0)
  const anteile = {
    planung: (erledigt.planung ?? []).filter((x) => x.endsWith('.abschluss')).length / PLANUNGSFAELLE.length,
    prozess: Math.min(1, n('prozess')),
    wissen: n('wissen') / EINHEITEN.length,
    zuordnen: n('zuordnen') / zItems,
    recht: n('recht') / RECHT.length
  }
  const gesamt = Object.values(anteile).reduce((a, b) => a + b, 0) / 5
  const modelle = EINHEITEN.filter((e) => e.gruppe === 'modell' && e.id !== 'pflegeprozess')
  const datum = RECHTSSTAND.split('-').reverse().join('.')

  return (
    <>
      <PageHeader eyebrow="Theorie für die Praxis" title="Pflegewissenschaft"
        subtitle="Pflegeprozess, Modelle und Methoden verstehen, Pflegeplanung an fiktiven Anamnesen üben, rechtliche Grundlagen kennen. Alle Inhalte sind als Entwurf gekennzeichnet, bis sie fachlich geprüft sind."
        right={<div className="flex items-center gap-4"><div className="text-right text-[12px] text-muted">bearbeitet<br /><span className="text-faint">in diesem Modul</span></div><ProgressRing value={gesamt} size={56} stroke={4}><span className="num text-[12px] text-fg">{Math.round(gesamt * 100)}</span></ProgressRing></div>} />

      <div className="grid grid-cols-12 gap-4">
        <Kachel className="col-span-7 max-xl:col-span-12" nr="01" titel="Pflegeplanungs-Trainer" onClick={() => oeffne('planung')}
          meta={`${PLANUNGSFAELLE.length} fiktive Anamnesen · PESR, Ressourcen, SMART, Maßnahmen`} anteil={anteile.planung}>
          <div className="mt-8 grid grid-cols-4 gap-2">
            {(['P', 'E', 'S', 'R'] as const).map((k, i) => (
              <motion.div key={k} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 + i * 0.08, duration: 0.4, ease: EASE }}
                className="rounded-xl px-4 py-3 hairline">
                <div className="font-serif text-[34px] leading-none text-accent">{k}</div>
                <div className="mt-2 text-[11.5px] text-muted">{['Problem', 'Einflussfaktoren', 'Symptome', 'Ressourcen'][i]}</div>
              </motion.div>
            ))}
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            {PLANUNGSFAELLE.map((f) => (
              <span key={f.id} onClick={(e) => { e.stopPropagation(); oeffne('planung', f.id) }}
                className="rounded-full px-3 py-1 text-[12px] text-muted transition-colors hairline hover:border-line-strong hover:text-fg">{f.name.replace(/^(Frau|Herr) /, '')}, {f.alter}</span>
            ))}
          </div>
        </Kachel>

        <Kachel className="col-span-5 max-xl:col-span-12" nr="02" titel="Pflegeprozess" onClick={() => oeffne('prozess')} meta="Regelkreis nach Fiechter & Meier · 6 Schritte" anteil={anteile.prozess}>
          <div className="mt-4 flex justify-center"><MiniKreis /></div>
        </Kachel>

        <Kachel className="col-span-4 max-xl:col-span-12" nr="03" titel="Modelle und Theorien" onClick={() => oeffne('wissen', 'aedl')} meta={`${EINHEITEN.length} Einheiten mit Prüffrage`} anteil={anteile.wissen}>
          <p className="mt-6 font-serif text-[19px] leading-snug text-faint transition-colors group-hover:text-muted">
            {modelle.map((m) => m.person?.split(',')[0].split(' ').slice(-1)[0]).filter((x, i, a) => a.indexOf(x) === i).join(' · ')}
          </p>
        </Kachel>
        <Kachel className="col-span-4 max-xl:col-span-12" nr="04" titel="Zuordnen" onClick={() => oeffne('zuordnen')} meta={`${ZUORDNUNGEN.length} Übungen · ${zItems} Aussagen`} anteil={anteile.zuordnen}>
          <div className="mt-6 flex flex-wrap gap-1.5">
            {ZUORDNUNGEN.slice(0, 5).map((z) => <span key={z.id} className="rounded-full px-2.5 py-1 text-[11.5px] text-muted hairline">{z.titel}</span>)}
          </div>
        </Kachel>
        <Kachel className="col-span-4 max-xl:col-span-12" nr="05" titel="Recht & Berufskunde" onClick={() => oeffne('recht')} meta={`${RECHT.length} Themen · Rechtsstand ${datum}`} anteil={anteile.recht}>
          <div className="mt-6 flex items-baseline gap-4">
            <span className="font-serif text-[56px] leading-none text-faint transition-colors group-hover:text-accent">§</span>
            <span className="num text-[12.5px] leading-relaxed text-muted">4 PflBG · 203 StGB<br />630f BGB · 1831 BGB</span>
          </div>
        </Kachel>
      </div>

      <section className="mt-16">
        <div className="mb-6 flex items-baseline justify-between">
          <h2 className="font-serif text-[30px] text-fg">Alle Einheiten</h2>
          <span className="text-[12px] text-muted">{EINHEITEN.length} Einheiten · je mit Prüffrage</span>
        </div>
        <div className="grid grid-cols-3 gap-12 max-xl:grid-cols-1">
          {GRUPPEN.map((g) => (
            <div key={g.id}>
              <Ueberzeile className="mb-1">{g.label}</Ueberzeile>
              <p className="mb-3 text-[12.5px] text-faint">{g.text}</p>
              <ul className="border-t border-line">
                {EINHEITEN.filter((e) => e.gruppe === g.id).map((e) => (
                  <li key={e.id} className="border-b border-line">
                    <button onClick={() => oeffne(e.id === 'pflegeprozess' ? 'prozess' : 'wissen', e.id)} className="no-drag group flex w-full items-baseline justify-between gap-3 py-2.5 text-left">
                      <span className={cx('text-[14px] transition-colors', (erledigt.wissen ?? []).includes(e.id) ? 'text-fg' : 'text-muted group-hover:text-fg')}>{e.titel}</span>
                      <span className="flex items-center gap-2 text-[11.5px] text-faint">{e.person?.split(',')[0]}<ArrowRight size={12} className="opacity-0 transition-opacity group-hover:opacity-100" /></span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <Quellen meta={vereine(...EINHEITEN.map((e) => e.meta), ...PLANUNGSFAELLE.map((f) => f.meta), ...RECHT.map((r) => r.meta))} hinweise={['Alle Fallbeispiele und Anamnesen sind frei erfunden.', 'Recht & Berufskunde: Lerninhalt, keine Rechtsberatung.']} />
    </>
  )
}

function MiniKreis() {
  const [a, setA] = useState(0)
  useEffect(() => { const t = setInterval(() => setA((x) => (x + 1) % 6), 1800); return () => clearInterval(t) }, [])
  return <Regelkreis aktiv={a} klein />
}
