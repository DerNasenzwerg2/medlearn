import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { AlertTriangle, ArrowRight, ClipboardList, Pill as PillIcon, RotateCcw, Siren, Stethoscope, UsersRound } from 'lucide-react'
import { Button, Pill, cx } from '../../../design/ui'
import { logAnswer } from '../../../lib/activity'
import { PatientMonitor } from '../monitor/PatientMonitor'
import {
  EINSTUFUNG_LABEL, befunde, ergebnis, pruefeEkg, starte, tPlus, uhrzeitPlus, waehle,
  type EkgAntwort, type EkgPruefung, type Fall, type Lauf, type Option
} from '../../../content/notfall/faelle'
import { EkgFormular, EkgPapier } from './EkgBefund'
import { Debriefing } from './Debriefing'
import { EASE, FiktivMarke, Quellen, Ueberzeile, Zurueck, ton, useFaelle } from './parts'

const itemId = (fall: Fall, knoten: string): string => `fall.${fall.id}.${knoten}`

export function Fallansicht({ fall, nr, zurueck, neu }: { fall: Fall; nr: number; zurueck: () => void; neu: () => void }) {
  const feedback = useFaelle((s) => s.feedback)
  const [lauf, setLauf] = useState<Lauf>(() => starte(fall))
  /** Bei „Rückmeldung sofort“: gewählte Option und Folgezustand, bis „Weiter“ gedrückt wird */
  const [offen, setOffen] = useState<{ option: Option; nach: Lauf } | null>(null)
  /** EKG-Aufgabe des aktuellen Knotens nach dem Abgeben */
  const [ekg, setEkg] = useState<{ antwort: EkgAntwort; pruefung: EkgPruefung } | null>(null)
  /** Folge der letzten Entscheidung, im nächsten Knoten angezeigt */
  const [folge, setFolge] = useState<string | null>(null)

  const knoten = fall.knoten[lauf.knotenId]
  const ende = knoten.typ === 'ende'
  const stageRef = useRef<HTMLDivElement>(null)
  const paperRef = useRef<HTMLDivElement>(null)

  // Bei jedem neuen Knoten den Blick auf das Wesentliche lenken
  useEffect(() => {
    const ziel = knoten.typ === 'ekg' ? paperRef.current : null
    if (ziel) { const t = setTimeout(() => ziel.scrollIntoView({ behavior: 'smooth', block: 'start' }), 250); return () => clearTimeout(t) }
    return undefined
  }, [knoten.id, knoten.typ])

  const waehleOption = (o: Option): void => {
    logAnswer('notfall', itemId(fall, knoten.id), o.einstufung !== 'ungeeignet', 'notfall.faelle')
    const nach = waehle(fall, lauf, o)
    if (feedback === 'sofort') { setOffen({ option: o, nach }); setLauf((l) => ({ ...l, vitals: nach.verlauf[nach.verlauf.length - 1].vitals })) }
    else { setFolge(o.folge ?? null); setLauf(nach) }
  }
  const fortsetzen = (): void => { if (offen) { setFolge(offen.option.folge ?? null); setLauf(offen.nach); setOffen(null) } }

  const abgeben = (a: EkgAntwort): void => {
    if (knoten.typ !== 'ekg') return
    const p = pruefeEkg(knoten.ekg, a)
    logAnswer('notfall', itemId(fall, knoten.id), p.korrekt, 'notfall.faelle')
    logAnswer('notfall', `${itemId(fall, knoten.id)}.befund`, p.korrekt, 'notfall.ekg')
    setEkg({ antwort: a, pruefung: p })
  }
  const nachEkg = (): void => {
    if (!ekg) return
    setFolge(null)
    setLauf(befunde(fall, lauf, ekg.antwort))
    setEkg(null)
  }

  const erg = useMemo(() => ergebnis(lauf), [lauf])
  const gespeichert = useRef(false)
  useEffect(() => { if (ende && !gespeichert.current) { gespeichert.current = true; useFaelle.getState().speichere(fall.id, erg.gesamt) } }, [ende, erg.gesamt, fall.id])

  // Während der Befundung blendet der Monitor die HF-Zahl aus – die Frequenz soll aus dem Streifen bestimmt werden.
  const befundung = knoten.typ === 'ekg' && !ekg
  const monitorVitals = befundung ? { ...lauf.vitals, hr: null } : lauf.vitals

  return (
    <>
      <Zurueck onClick={zurueck}>Alle Schockraum-Fälle</Zurueck>
      <header className="mb-10 flex items-end justify-between gap-8">
        <div>
          <Ueberzeile className="mb-3">Schockraum · Fall {String(nr).padStart(2, '0')} · {fall.kurz}</Ueberzeile>
          <h1 className="font-serif text-[46px] leading-[1.02] tracking-[-0.01em] text-fg">{fall.titel}</h1>
          <p className="mt-3 max-w-2xl text-[14.5px] leading-relaxed text-muted">{fall.leitsymptom}</p>
        </div>
        <div className="no-drag flex shrink-0 items-end gap-8">
          <Uhr fall={fall} minute={lauf.minute} />
          <Button size="sm" variant="ghost" icon={<RotateCcw size={13} />} onClick={neu}>Neu beginnen</Button>
        </div>
      </header>

      <div className="grid grid-cols-[280px_minmax(0,1fr)] gap-10 max-xl:grid-cols-1">
        <Akte fall={fall} />

        <div className="min-w-0">
          <PatientMonitor vitals={monitorVitals} title="Schockraum 1" clock={uhrzeitPlus(fall.uhrzeit, lauf.minute)} />
          <AnimatePresence>
            {befundung && (
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="mt-2 text-[11.5px] text-faint">
                HF-Anzeige während der Befundung ausgeblendet – bestimmen Sie die Frequenz selbst.
              </motion.p>
            )}
          </AnimatePresence>

          <AnimatePresence mode="wait">
            {knoten.typ === 'ekg' && (
              <motion.div key={'p' + knoten.id} ref={paperRef} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.45, ease: EASE }} className="mt-8 scroll-mt-6">
                <EkgPapier aufgabe={knoten.ekg} aufgeloest={!!ekg} />
              </motion.div>
            )}
          </AnimatePresence>

          <div className="mt-10 grid grid-cols-[minmax(0,1fr)_250px] gap-10 max-2xl:grid-cols-1">
            <div ref={stageRef} className="min-w-0">
              <AnimatePresence mode="wait">
                <motion.div key={knoten.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.4, ease: EASE }}>
                  <div className="mb-4 flex items-baseline gap-3">
                    <Ueberzeile>{knoten.phase}</Ueberzeile>
                    <span className="num text-[11.5px] text-faint">{tPlus(lauf.minute)}</span>
                  </div>
                  {folge && <p className="mb-4 border-l-2 border-line-strong pl-4 text-[13.5px] italic leading-relaxed text-muted">{folge}</p>}
                  {knoten.team && (
                    <div className="mb-5 flex gap-3 rounded-2xl bg-raised/60 p-4 hairline">
                      <UsersRound size={15} className="mt-0.5 shrink-0 text-accent" />
                      <p className="text-[13.5px] leading-relaxed text-fg/90"><span className="text-muted">Team · </span>{knoten.team}</p>
                    </div>
                  )}
                  <div className="space-y-2.5">
                    {knoten.situation.map((t, i) => <p key={i} className="max-w-[68ch] text-[15px] leading-relaxed text-fg">{t}</p>)}
                  </div>

                  {knoten.typ === 'entscheidung' && !offen && (
                    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, ease: EASE, delay: 0.2 }} className="mt-8">
                      <div className="mb-3 font-serif text-[24px] leading-snug text-fg">{knoten.frage}</div>
                      <div className="space-y-2">
                        {knoten.optionen.map((o, i) => (
                          <button key={o.id} onClick={() => waehleOption(o)}
                            className="no-drag group flex w-full gap-4 rounded-2xl px-5 py-4 text-left transition-colors hairline hover:border-line-strong hover:bg-raised">
                            <span className="num mt-0.5 text-[12px] text-faint group-hover:text-accent">{String.fromCharCode(65 + i)}</span>
                            <span className="text-[14px] leading-relaxed text-fg">{o.text}</span>
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {knoten.typ === 'entscheidung' && offen && (
                    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mt-8 rounded-2xl bg-raised/60 p-5 hairline">
                      <p className="mb-3 text-[14px] text-fg">{offen.option.text}</p>
                      <div className="mb-2"><Pill tone={ton(offen.option.einstufung)}>{EINSTUFUNG_LABEL[offen.option.einstufung]}</Pill></div>
                      <p className="text-[13.5px] leading-relaxed text-muted">{offen.option.erklaerung}</p>
                      {offen.option.folge && <p className="mt-3 text-[13.5px] italic text-muted">{offen.option.folge}</p>}
                      <div className="mt-4"><Button size="sm" variant="primary" onClick={fortsetzen}>Weiter <ArrowRight size={14} /></Button></div>
                    </motion.div>
                  )}

                  {knoten.typ === 'ekg' && (
                    <div className="mt-8">
                      <div className="mb-5 font-serif text-[24px] leading-snug text-fg">Befunden Sie das EKG.</div>
                      <EkgFormular key={knoten.id} aufgabe={knoten.ekg} pruefung={ekg} abgeben={abgeben} weiter={nachEkg} />
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            <Zeitleiste fall={fall} lauf={lauf} />
          </div>
        </div>
      </div>

      {ende && knoten.typ === 'ende' && <Debriefing fall={fall} knoten={knoten} lauf={lauf} erg={erg} neu={neu} zurueck={zurueck} />}
      {!ende && <Quellen meta={fall.meta} />}
    </>
  )
}

/* ---------------- Uhr ---------------- */

function Uhr({ fall, minute }: { fall: Fall; minute: number }) {
  return (
    <div className="text-right">
      <div className="mb-1 text-[11px] uppercase tracking-[0.16em] text-faint">Uhrzeit · seit Eintreffen</div>
      <div className="flex items-baseline justify-end gap-3">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span key={uhrzeitPlus(fall.uhrzeit, minute)} initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 6 }} transition={{ duration: 0.3, ease: EASE }}
            className="num text-[30px] font-light tracking-tight text-fg">{uhrzeitPlus(fall.uhrzeit, minute)}</motion.span>
        </AnimatePresence>
        <span className="num text-[13px] text-muted">{tPlus(minute)}</span>
      </div>
    </div>
  )
}

/* ---------------- Akte ---------------- */

function Akte({ fall }: { fall: Fall }) {
  const p = fall.patient
  const allergie = !p.allergien.every((a) => a.startsWith('keine'))
  return (
    <aside className="space-y-8 self-start xl:sticky xl:top-0">
      <div>
        <div className="mb-3 flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-muted"><ClipboardList size={12} /> Patientenakte</div>
        <div className="font-serif text-[26px] leading-tight text-fg">{p.name}</div>
        <div className="num mt-1 text-[12.5px] text-muted">{p.alter} J. · {p.geschlecht === 'w' ? 'weiblich' : 'männlich'}{p.gewichtKg ? ` · ca. ${p.gewichtKg} kg` : ''}</div>
        <div className="mt-2"><FiktivMarke /></div>
      </div>

      <div>
        <div className="mb-3 flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-muted"><Siren size={12} /> Übergabe nach {fall.uebergabe.schema}</div>
        <dl className="space-y-2.5">
          {fall.uebergabe.teile.map((t) => (
            <div key={t.label} className="grid grid-cols-[22px_minmax(0,1fr)] gap-2">
              <dt className="num pt-px text-[12px] font-medium text-accent">{t.label}</dt>
              <dd className="text-[12.5px] leading-relaxed text-fg/85">{t.text}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-2.5 text-[11.5px] text-faint">von: {fall.uebergabe.von} · {fall.uhrzeit} Uhr</div>
      </div>

      <Liste icon={<Stethoscope size={12} />} titel="Vorerkrankungen" items={p.vorerkrankungen} />
      <Liste icon={<PillIcon size={12} />} titel="Medikamentenplan (Information)" items={p.medikation} />
      <div>
        <div className={cx('mb-2 flex items-center gap-2 text-[11px] uppercase tracking-[0.16em]', allergie ? 'text-warn' : 'text-muted')}><AlertTriangle size={12} /> Allergien</div>
        <ul className="space-y-1">{p.allergien.map((a) => <li key={a} className={cx('text-[12.5px] leading-relaxed', allergie ? 'text-warn' : 'text-fg/85')}>{a}</li>)}</ul>
      </div>
    </aside>
  )
}

function Liste({ icon, titel, items }: { icon: ReactNode; titel: string; items: string[] }) {
  return (
    <div>
      <div className="mb-2 flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-muted">{icon} {titel}</div>
      <ul className="space-y-1">{items.map((x) => <li key={x} className="text-[12.5px] leading-relaxed text-fg/85">{x}</li>)}</ul>
    </div>
  )
}

/* ---------------- Zeitleiste ---------------- */

function Zeitleiste({ fall, lauf }: { fall: Fall; lauf: Lauf }) {
  const aktuell = fall.knoten[lauf.knotenId]
  return (
    <aside className="self-start">
      <div className="mb-4 text-[11px] uppercase tracking-[0.16em] text-muted">Verlauf</div>
      <ol className="relative space-y-4 border-l border-line pl-5">
        <Punkt zeit={uhrzeitPlus(fall.uhrzeit, 0)} titel="Eintreffen" text={`Übergabe durch ${fall.uebergabe.von}`} />
        {lauf.verlauf.map((e, i) => (
          <Punkt key={i} zeit={uhrzeitPlus(fall.uhrzeit, e.minute)} titel={e.phase}
            text={e.option ? e.option.text : e.ekg ? `EKG befundet: ${e.ekg.pruefung.korrekt ? 'Rhythmus erkannt' : 'Rhythmus verkannt'}` : ''} />
        ))}
        {aktuell.typ !== 'ende' && <Punkt zeit={uhrzeitPlus(fall.uhrzeit, lauf.minute)} titel={aktuell.phase} text="jetzt" aktiv />}
      </ol>
    </aside>
  )
}

function Punkt({ zeit, titel, text, aktiv }: { zeit: string; titel: string; text: string; aktiv?: boolean }) {
  return (
    <motion.li initial={{ opacity: 0, x: -4 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.35, ease: EASE }} className="relative">
      <span className={cx('absolute -left-[24.5px] top-1.5 h-2 w-2 rounded-full ring-4 ring-ink', aktiv ? 'bg-accent' : 'bg-line-strong')} />
      {aktiv && <motion.span className="absolute -left-[24.5px] top-1.5 h-2 w-2 rounded-full bg-accent" animate={{ scale: [1, 2.4], opacity: [0.6, 0] }} transition={{ duration: 1.6, repeat: Infinity }} />}
      <div className="flex items-baseline gap-2">
        <span className="num text-[11.5px] text-muted">{zeit}</span>
        <span className="text-[12px] text-fg">{titel}</span>
      </div>
      <p className={cx('mt-0.5 line-clamp-2 text-[12px] leading-snug', aktiv ? 'text-accent' : 'text-faint')}>{text}</p>
    </motion.li>
  )
}
