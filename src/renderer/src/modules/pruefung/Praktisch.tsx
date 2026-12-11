// Simulierte praktische Prüfung (textbasiert): Planung → Durchführung → Reflexion.
import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { AlertTriangle, ArrowRight, Info } from 'lucide-react'
import { Button, Panel, ProgressRing, cx } from '../../design/ui'
import { useSettings } from '../../lib/settings'
import {
  FIKTIV_HINWEIS, KBS, PHASE_LABEL, PRAKTISCHE_SIMULATIONEN, PRAKTISCH_HINWEIS, bewerteFreitext, maxPunkte, noteAusProzent,
  type AspektErgebnis, type FreitextAufgabe, type Kb, type Phase, type PraktischeSimulation
} from '../../content/pruefung'
import { EASE, Erwartungshorizont, KbBalken, KbMarken, Kopf, NachOben, OperatorMarke, Quellen, Ueberzeile, Zurueck, punkteAus } from './parts'
import { neueId, protokolliere, usePruefung } from './store'

const PHASEN: Phase[] = ['planung', 'durchfuehrung', 'reflexion']

export default function Praktisch({ startId, zurueck }: { startId?: string; zurueck: () => void }) {
  const [sim, setSim] = useState<PraktischeSimulation | null>(() => PRAKTISCHE_SIMULATIONEN.find((s) => s.id === startId) ?? null)
  if (sim) return <Simulation key={sim.id} sim={sim} zurueck={() => setSim(null)} />
  return (
    <>
      <NachOben />
      <Kopf zurueck={zurueck} eyebrow="Praktische Prüfung · § 16 PflAPrV" titel="Simulierte Pflegesituation"
        text="Der praktische Teil findet in einer realen Pflegesituation mit mindestens zwei zu pflegenden Menschen statt, davon einer mit erhöhtem Pflegebedarf: Pflegeplan, Fallvorstellung, Durchführung und Reflexionsgespräch. Hier übst du das Planen, Begründen und Reflektieren textbasiert." />
      <div className="grid grid-cols-2 gap-4 max-xl:grid-cols-1">
        {PRAKTISCHE_SIMULATIONEN.map((s, i) => (
          <button key={s.id} onClick={() => setSim(s)} className="no-drag rounded-[var(--radius-card)] bg-surface p-7 text-left transition-colors hairline hover:border-line-strong">
            <span className="num text-[12px] text-faint">{String(i + 1).padStart(2, '0')}</span>
            <h3 className="mt-4 font-serif text-[30px] leading-tight text-fg">{s.titel}</h3>
            <div className="mt-1.5 text-[12.5px] text-muted">{s.setting}</div>
            <div className="mt-6 space-y-2">
              {s.personen.map((p) => (
                <div key={p.name} className="flex items-baseline gap-3 text-[13px]">
                  <span className="text-fg">{p.name}, {p.alter}</span>
                  <span className="flex-1 truncate text-muted">{p.kurz}</span>
                  {p.erhoeht && <span className="text-[11px] text-warn">erhöhter Pflegebedarf</span>}
                </div>
              ))}
            </div>
            <div className="mt-6 text-[12px] text-faint">{PHASEN.map((ph) => `${PHASE_LABEL[ph]} (${s.phasen[ph].length})`).join(' · ')}</div>
          </button>
        ))}
      </div>
      <p className="mt-6 flex items-center gap-2 text-[12px] text-faint"><Info size={12} /> {PRAKTISCH_HINWEIS}</p>
    </>
  )
}

interface Stand { text: string; auto?: AspektErgebnis[]; erfuellt?: Record<string, boolean> }

function Simulation({ sim, zurueck }: { sim: PraktischeSimulation; zurueck: () => void }) {
  const toleranz = useSettings((s) => s.spellingTolerance)
  const speichern = usePruefung((s) => s.speichern)
  const alle: { phase: Phase; a: FreitextAufgabe }[] = PHASEN.flatMap((phase) => sim.phasen[phase].map((a) => ({ phase, a })))
  const [i, setI] = useState(-1) // -1 Einführung, alle.length = Ergebnis
  const [stand, setStand] = useState<Record<string, Stand>>({})
  const [start] = useState(() => Date.now())
  const id = useRef(neueId())

  const fertig = i >= alle.length
  const punkte = alle.map(({ a }) => (stand[a.id]?.erfuellt ? punkteAus(a.kernaspekte, stand[a.id].erfuellt!, a.deckel) : 0))
  const maxe = alle.map(({ a }) => maxPunkte(a))
  const summe = punkte.reduce((s, p) => s + p, 0)
  const max = maxe.reduce((s, p) => s + p, 0)
  const kb: Partial<Record<Kb, { punkte: number; max: number }>> = {}
  alle.forEach(({ a }, k) => a.kb.forEach((x) => { const b = (kb[x] ??= { punkte: 0, max: 0 }); b.punkte += punkte[k]; b.max += maxe[k] }))

  useEffect(() => {
    if (!fertig) return
    speichern({ id: id.current, datum: new Date().toISOString(), art: 'praktisch', titel: `Praktisch: ${sim.titel}`, anzahl: alle.length, punkte: summe, max, dauer: Math.round((Date.now() - start) / 1000), kb })
  }, [fertig, summe]) // eslint-disable-line react-hooks/exhaustive-deps

  const auswerten = (a: FreitextAufgabe): void => {
    const r = bewerteFreitext(stand[a.id]?.text ?? '', a.kernaspekte, toleranz, a.deckel)
    setStand((s) => ({ ...s, [a.id]: { ...s[a.id], text: s[a.id]?.text ?? '', auto: r.aspekte, erfuellt: Object.fromEntries(r.aspekte.map((x) => [x.id, x.treffer])) } }))
    protokolliere(`praktisch:${a.id}`, a.kb[0], r.punkte, r.max)
  }
  const toggle = (aid: string, x: string): void => setStand((s) => ({ ...s, [aid]: { ...s[aid], erfuellt: { ...s[aid].erfuellt, [x]: !s[aid].erfuellt?.[x] } } }))
  const aktPhase = i >= 0 && !fertig ? alle[i].phase : null

  return (
    <div className="mx-auto max-w-[940px]">
      <NachOben />
      <div className="mb-10 flex items-center justify-between">
        <Zurueck onClick={zurueck} label="Alle Simulationen" />
        <div className="flex items-center gap-2">
          {PHASEN.map((ph, k) => {
            const aktiv = aktPhase === ph
            const erledigt = fertig || (aktPhase !== null && PHASEN.indexOf(aktPhase) > k)
            return (
              <span key={ph} className={cx('flex items-center gap-2 text-[12px]', aktiv ? 'text-fg' : erledigt ? 'text-muted' : 'text-faint')}>
                <span className={cx('h-1.5 w-1.5 rounded-full', aktiv ? 'bg-accent' : erledigt ? 'bg-muted' : 'bg-line-strong')} />{PHASE_LABEL[ph]}
                {k < PHASEN.length - 1 && <span className="mx-1 h-px w-6 bg-line-strong" />}
              </span>
            )
          })}
        </div>
      </div>

      <Ueberzeile className="mb-3">Praktische Prüfung (Simulation) · {sim.setting}</Ueberzeile>
      <h1 className="font-serif text-[44px] leading-[1.05] text-fg">{sim.titel}</h1>

      <AnimatePresence mode="wait">
        <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.3, ease: EASE }} className="mt-10">
          {i === -1 && (
            <>
              <div className="grid grid-cols-2 gap-4 max-xl:grid-cols-1">
                {sim.personen.map((p) => (
                  <div key={p.name} className="rounded-2xl bg-surface p-6 hairline">
                    <div className="flex items-baseline justify-between">
                      <h3 className="font-serif text-[26px] text-fg">{p.name}, <span className="num text-[22px]">{p.alter}</span></h3>
                      {p.erhoeht && <span className="text-[11.5px] text-warn">erhöhter Pflegebedarf</span>}
                    </div>
                    <div className="mt-1 text-[13px] text-muted">{p.kurz}</div>
                    <ul className="mt-4 space-y-1.5">{p.details.map((d) => <li key={d} className="flex gap-2 text-[13px] leading-snug text-fg/85"><span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-faint" />{d}</li>)}</ul>
                  </div>
                ))}
              </div>
              <p className="mt-6 text-[13px] leading-relaxed text-muted">Du übernimmst beide Personen. Bearbeite nacheinander die Aufgaben zur Planung, Durchführung und Reflexion. Nach jeder Antwort siehst du den Erwartungshorizont und bewertest dich selbst.</p>
              <div className="mt-8 flex justify-end"><Button variant="primary" onClick={() => setI(0)}>Mit der Planung beginnen <ArrowRight size={15} /></Button></div>
            </>
          )}

          {i >= 0 && !fertig && (() => {
            const { a, phase } = alle[i]
            const st = stand[a.id]
            const ausgewertet = !!st?.erfuellt
            return (
              <>
                {phase === 'durchfuehrung' && sim.phasen.durchfuehrung[0]?.id === a.id && (
                  <div className="mb-8 flex gap-4 rounded-2xl border border-warn/30 bg-warn/5 p-5">
                    <AlertTriangle size={17} className="mt-0.5 shrink-0 text-warn" />
                    <div><div className="mb-1 text-[12px] font-medium uppercase tracking-[0.14em] text-warn">Während der Durchführung</div><p className="text-[14.5px] leading-relaxed text-fg">{sim.ereignis}</p></div>
                  </div>
                )}
                <div className="mb-5 flex flex-wrap items-center gap-3">
                  <span className="num text-[12px] text-faint">{PHASE_LABEL[phase]} · {i + 1} / {alle.length}</span>
                  <OperatorMarke id={a.operator} gross /><KbMarken kbs={a.kb} />
                </div>
                <h2 className="font-serif text-[32px] leading-[1.18] text-fg">{a.frage}</h2>
                <textarea autoFocus value={st?.text ?? ''} disabled={ausgewertet} onChange={(e) => setStand({ ...stand, [a.id]: { ...st, text: e.target.value } })} spellCheck lang="de"
                  placeholder="Deine Antwort …"
                  className="no-drag mt-6 min-h-[220px] w-full resize-y rounded-2xl bg-surface p-5 text-[15px] leading-relaxed text-fg outline-none placeholder:text-faint hairline focus:border-line-strong disabled:opacity-70" />
                {!ausgewertet
                  ? <div className="mt-6 flex justify-end"><Button variant="subtle" onClick={() => auswerten(a)}>Antwort auswerten</Button></div>
                  : <div className="mt-8">
                      <Erwartungshorizont aspekte={a.kernaspekte} auto={st.auto} erfuellt={st.erfuellt!} onToggle={(x) => toggle(a.id, x)} deckel={a.deckel} muster={a.muster} />
                      <div className="mt-8 flex justify-end"><Button variant="primary" onClick={() => setI(i + 1)}>{i === alle.length - 1 ? 'Ergebnis anzeigen' : 'Weiter'} <ArrowRight size={15} /></Button></div>
                    </div>}
              </>
            )
          })()}

          {fertig && (
            <div className="grid grid-cols-12 gap-4">
              <Panel className="col-span-5 max-xl:col-span-12" title="Ergebnis">
                <div className="flex items-center gap-6">
                  <ProgressRing value={max ? summe / max : 0} size={88} stroke={5}><span className="num text-[15px] text-fg">{max ? Math.round((summe / max) * 100) : 0} %</span></ProgressRing>
                  <div><div className="num text-[26px] text-fg">{summe} / {max}</div><div className="text-[12.5px] text-muted">Punkte · {noteAusProzent(max ? (summe / max) * 100 : 0).label} (Orientierung)</div></div>
                </div>
                <ul className="mt-6 space-y-2">
                  {PHASEN.map((ph) => {
                    const idx = alle.map((x, k) => (x.phase === ph ? k : -1)).filter((k) => k >= 0)
                    return <li key={ph} className="flex justify-between text-[13px]"><span className="text-muted">{PHASE_LABEL[ph]}</span><span className="num text-fg">{idx.reduce((s, k) => s + punkte[k], 0)} / {idx.reduce((s, k) => s + maxe[k], 0)}</span></li>
                  })}
                </ul>
              </Panel>
              <Panel className="col-span-7 max-xl:col-span-12" title="Kompetenzbereiche">
                <div className="space-y-5">{KBS.filter((k) => kb[k]).map((k) => <KbBalken key={k} kb={k} punkte={kb[k]!.punkte} max={kb[k]!.max} />)}</div>
              </Panel>
              <div className="col-span-12 mt-2 flex justify-end"><Button variant="ghost" onClick={zurueck}>Andere Simulation wählen</Button></div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
      <Quellen meta={sim.meta} hinweise={[FIKTIV_HINWEIS, PRAKTISCH_HINWEIS]} />
    </div>
  )
}
