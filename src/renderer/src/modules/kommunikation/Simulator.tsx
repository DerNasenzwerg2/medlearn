import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight, ChevronDown, RotateCcw, UserRound } from 'lucide-react'
import { Bar, Button, Pill, Segmented, cx } from '../../design/ui'
import { DIMENSIONEN, EINSTUFUNG_LABEL, SZENARIEN, auswerten, type Antwort, type DialogKnoten, type Einstufung, type Szenario } from '../../content/kommunikation'
import { EASE, FiktivMarke, Kopf, NachOben, Quellen, antworte, vereine } from './parts'
import { useFortschritt } from './store'

type Feedback = 'ende' | 'sofort'
interface Schritt { knoten: DialogKnoten; antwort: Antwort }

const ton = (e: Einstufung): 'ok' | 'neutral' | 'warn' => (e === 'geeignet' ? 'ok' : e === 'vertretbar' ? 'neutral' : 'warn')

export default function Simulator({ zurueck, startId }: { zurueck: () => void; startId?: string }) {
  const [aktiv, setAktiv] = useState<Szenario | null>(() => SZENARIEN.find((s) => s.id === startId) ?? null)
  const [feedback, setFeedback] = useState<Feedback>('ende')
  const [lauf, setLauf] = useState(0)
  return (
    <AnimatePresence mode="wait">
      {aktiv
        ? <motion.div key={aktiv.id + lauf} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
            <NachOben />
            <Dialog sz={aktiv} feedback={feedback} zurueck={() => setAktiv(null)} neu={() => setLauf(lauf + 1)} />
          </motion.div>
        : <motion.div key="liste" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
            <NachOben />
            <Auswahl zurueck={zurueck} feedback={feedback} setFeedback={setFeedback} waehle={setAktiv} />
          </motion.div>}
    </AnimatePresence>
  )
}

/* ---------------- Szenarioauswahl ---------------- */

function Auswahl({ zurueck, feedback, setFeedback, waehle }: { zurueck: () => void; feedback: Feedback; setFeedback: (f: Feedback) => void; waehle: (s: Szenario) => void }) {
  const best = useFortschritt((s) => s.szenarioBest)
  return (
    <>
      <Kopf zurueck={zurueck} eyebrow="Gesprächssimulator" titel="Gespräche führen"
        text="Verzweigte Dialoge mit fiktiven Patientinnen, Angehörigen und Kolleginnen. Ihre Antworten verändern den Verlauf. Oft ist mehr als eine Antwort fachlich vertretbar – die Auswertung erklärt, warum."
        rechts={<div className="flex items-center gap-3 text-[12px] text-muted">Rückmeldung <Segmented size="sm" value={feedback} onChange={setFeedback} options={[{ value: 'ende', label: 'am Ende' }, { value: 'sofort', label: 'nach jeder Antwort' }]} /></div>} />
      <div className="divide-y divide-line border-y border-line">
        {SZENARIEN.map((s, i) => (
          <button key={s.id} onClick={() => waehle(s)} className="no-drag group grid w-full grid-cols-[56px_minmax(0,1fr)_200px_24px] items-center gap-6 py-6 text-left">
            <span className="num text-[12px] text-faint">{String(i + 1).padStart(2, '0')}</span>
            <span>
              <span className="mb-1.5 block text-[11px] uppercase tracking-[0.16em] text-muted">{s.rolleGegenueber}</span>
              <span className="block font-serif text-[26px] leading-tight text-fg transition-colors group-hover:text-accent">{s.titel}</span>
              <span className="mt-1.5 block text-[13px] text-muted">{s.gegenueber}</span>
            </span>
            <span className="text-[12px] text-muted">
              {best[s.id] !== undefined
                ? <span className="flex items-center gap-3"><Bar value={best[s.id]} className="w-24" /><span className="num">{Math.round(best[s.id] * 100)} %</span></span>
                : <span className="text-faint">noch nicht geführt</span>}
            </span>
            <ArrowRight size={16} className="text-faint transition-transform group-hover:translate-x-1 group-hover:text-fg" />
          </button>
        ))}
      </div>
      <Quellen meta={vereine(...SZENARIEN.map((s) => s.meta))} fiktiv />
    </>
  )
}

/* ---------------- Dialogbühne ---------------- */

function Dialog({ sz, feedback, zurueck, neu }: { sz: Szenario; feedback: Feedback; zurueck: () => void; neu: () => void }) {
  const [verlauf, setVerlauf] = useState<Schritt[]>([])
  const [knotenId, setKnotenId] = useState(sz.start)
  const [anspannung, setAnspannung] = useState(sz.startAnspannung)
  const [gezeigt, setGezeigt] = useState<string | null>(null)
  const tippt = gezeigt !== knotenId
  const [offenesFeedback, setOffenesFeedback] = useState<Antwort | null>(null)
  const knoten = sz.knoten[knotenId]
  const ende = !!knoten.ende
  const endRef = useRef<HTMLDivElement>(null)

  useEffect(() => { const t = setTimeout(() => setGezeigt(knotenId), 750); return () => clearTimeout(t) }, [knotenId])
  const auswertungRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (ende && !tippt) { const t = setTimeout(() => auswertungRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 350); return () => clearTimeout(t) }
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
  }, [verlauf.length, tippt, offenesFeedback, ende])

  const waehle = (a: Antwort): void => {
    antworte('simulator', `${sz.id}.${knoten.id}`, a.einstufung !== 'ungeeignet')
    setVerlauf((v) => [...v, { knoten, antwort: a }])
    setAnspannung((x) => Math.max(0, Math.min(100, x + a.delta)))
    if (feedback === 'sofort') setOffenesFeedback(a)
    else setKnotenId(a.next)
  }
  const fortsetzen = (): void => { if (offenesFeedback) { setKnotenId(offenesFeedback.next); setOffenesFeedback(null) } }

  const werte = useMemo(() => auswerten(verlauf.map((v) => v.antwort)), [verlauf])
  const gesamt = werte.reduce((a, b) => a + b, 0) / werte.length
  const gespeichert = useRef(false)
  useEffect(() => { if (ende && !gespeichert.current) { gespeichert.current = true; useFortschritt.getState().szenario(sz.id, gesamt) } }, [ende, gesamt, sz.id])

  return (
    <>
      <Kopf zurueck={zurueck} eyebrow={`Gesprächssimulator · ${sz.rolleGegenueber}`} titel={sz.titel} />
      <div className="grid grid-cols-[300px_minmax(0,1fr)] gap-16 max-xl:grid-cols-1">
        {/* Seitenleiste: Setting und Anspannung */}
        <aside className="space-y-8 self-start xl:sticky xl:top-0">
          <div>
            <div className="mb-2 flex items-center gap-2 text-[13px] text-fg"><UserRound size={14} className="text-muted" /> {sz.gegenueber}</div>
            <p className="text-[13px] leading-relaxed text-muted">{sz.setting}</p>
            <div className="mt-3"><FiktivMarke /></div>
          </div>
          <div>
            <div className="mb-1.5 text-[11px] uppercase tracking-[0.16em] text-muted">Ihr Ziel</div>
            <p className="text-[13px] leading-relaxed text-muted">{sz.ziel}</p>
          </div>
          <Spannung wert={anspannung} achse={sz.achse} />
          <Button size="sm" variant="ghost" icon={<RotateCcw size={13} />} onClick={neu}>Neu beginnen</Button>
        </aside>

        {/* Gesprächsverlauf */}
        <div className="min-w-0 max-w-[760px]">
          <div className="space-y-7">
            {verlauf.map((v, i) => (
              <div key={i} className="space-y-7">
                <Gegenueber knoten={v.knoten} name={sz.gegenueber} />
                <Ich a={v.antwort} />
              </div>
            ))}
            {!offenesFeedback && (tippt ? <Tippt /> : <Gegenueber knoten={knoten} name={sz.gegenueber} />)}
          </div>

          <AnimatePresence mode="wait">
            {offenesFeedback && (
              <motion.div key="fb" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-10 rounded-2xl bg-raised/60 p-5 hairline">
                <div className="mb-2"><Pill tone={ton(offenesFeedback.einstufung)}>{EINSTUFUNG_LABEL[offenesFeedback.einstufung]}</Pill></div>
                <p className="text-[14px] leading-relaxed text-muted">{offenesFeedback.erklaerung}</p>
                <div className="mt-4"><Button size="sm" variant="primary" onClick={fortsetzen}>Gespräch fortsetzen <ArrowRight size={14} /></Button></div>
              </motion.div>
            )}
            {!tippt && !offenesFeedback && knoten.antworten && (
              <motion.div key={knoten.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.4, ease: EASE, delay: 0.15 }} className="mt-12">
                <div className="mb-3 text-[11px] uppercase tracking-[0.16em] text-faint">Ihre Antwort</div>
                <div className="space-y-2">
                  {knoten.antworten.map((a, i) => (
                    <button key={a.id} onClick={() => waehle(a)}
                      className="no-drag group flex w-full gap-4 rounded-2xl px-5 py-4 text-left transition-colors hairline hover:border-line-strong hover:bg-raised">
                      <span className="num mt-0.5 text-[12px] text-faint group-hover:text-accent">{String.fromCharCode(65 + i)}</span>
                      <span className="text-[14.5px] leading-relaxed text-fg">
                        {a.handlung && <span className="mb-1 block text-[13px] italic text-muted">{a.handlung}</span>}
                        „{a.text}“
                      </span>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div ref={auswertungRef} className="scroll-mt-6" />
          {ende && !tippt && <Auswertung sz={sz} knoten={knoten} verlauf={verlauf} werte={werte} gesamt={gesamt} neu={neu} zurueck={zurueck} />}
          <div ref={endRef} />
        </div>
      </div>
      <Quellen meta={sz.meta} fiktiv />
    </>
  )
}

function Gegenueber({ knoten, name }: { knoten: DialogKnoten; name: string }) {
  return (
    <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, ease: EASE }} className="max-w-[620px]">
      <div className="mb-2 text-[11.5px] text-faint">{name.split(',')[0]}</div>
      {knoten.wirkt && <p className="mb-2 text-[13px] italic text-muted">{knoten.wirkt}</p>}
      {knoten.sagt.map((t, i) => <p key={i} className="mb-1.5 font-serif text-[24px] leading-snug text-fg">„{t}“</p>)}
    </motion.div>
  )
}

function Ich({ a }: { a: Antwort }) {
  return (
    <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, ease: EASE }} className="ml-auto max-w-[560px] rounded-2xl rounded-br-md bg-raised px-5 py-3.5 hairline">
      {a.handlung && <p className="mb-1 text-[12.5px] italic text-muted">{a.handlung}</p>}
      <p className="text-[14.5px] leading-relaxed text-fg">{a.text}</p>
    </motion.div>
  )
}

function Tippt() {
  return (
    <div className="flex h-10 items-center gap-1.5" aria-label="Gegenüber antwortet">
      {[0, 1, 2].map((i) => (
        <motion.span key={i} className="h-1.5 w-1.5 rounded-full bg-muted" animate={{ opacity: [0.25, 1, 0.25] }} transition={{ duration: 1, repeat: Infinity, delay: i * 0.15 }} />
      ))}
    </div>
  )
}

function Spannung({ wert, achse = ['ruhig', 'angespannt'] }: { wert: number; achse?: [string, string] }) {
  const wort = wert < 30 ? 'entspannt' : wert < 55 ? 'zurückhaltend' : wert < 75 ? 'angespannt' : 'sehr angespannt'
  return (
    <div>
      <div className="mb-3 flex items-baseline justify-between">
        <span className="text-[11px] uppercase tracking-[0.16em] text-muted">Stimmung des Gegenübers</span>
        <motion.span key={wort} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-[12px] text-fg">{wort}</motion.span>
      </div>
      <div className="relative h-4">
        <div className="absolute inset-x-0 top-1/2 h-px bg-line-strong" />
        {[25, 50, 75].map((t) => <div key={t} className="absolute top-1/2 h-2 w-px -translate-y-1/2 bg-line-strong" style={{ left: `${t}%` }} />)}
        <motion.div className="absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-fg ring-4 ring-ink"
          initial={false} animate={{ left: `${wert}%` }} transition={{ type: 'spring', stiffness: 120, damping: 20 }} />
      </div>
      <div className="mt-1.5 flex justify-between text-[11px] text-faint"><span>{achse[0]}</span><span>{achse[1]}</span></div>
    </div>
  )
}

/* ---------------- Auswertung ---------------- */

function Auswertung({ sz, knoten, verlauf, werte, gesamt, neu, zurueck }: { sz: Szenario; knoten: DialogKnoten; verlauf: Schritt[]; werte: number[]; gesamt: number; neu: () => void; zurueck: () => void }) {
  const e = knoten.ende!
  return (
    <motion.section initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: EASE, delay: 0.3 }} className="mt-16 border-t border-line pt-12">
      <div className="mb-2 flex items-center gap-3">
        <span className={cx('h-2 w-2 rounded-full', e.ton === 'gut' ? 'bg-ok' : e.ton === 'neutral' ? 'bg-muted' : 'bg-warn')} />
        <span className="text-[11px] uppercase tracking-[0.16em] text-muted">Gesprächsende</span>
      </div>
      <h2 className="font-serif text-[36px] leading-tight text-fg">{e.titel}</h2>
      <p className="mt-3 max-w-2xl text-[14.5px] leading-relaxed text-muted">{e.text}</p>

      <div className="mt-12 grid grid-cols-[320px_minmax(0,1fr)] items-center gap-12 max-2xl:grid-cols-1">
        <Radar werte={werte} />
        <div>
          <div className="mb-5 flex items-baseline gap-3">
            <span className="num text-[34px] font-medium tracking-tight text-fg">{Math.round(gesamt * 100)}</span>
            <span className="text-[13px] text-muted">% über alle Dimensionen · {verlauf.length} Entscheidungen</span>
          </div>
          <dl className="space-y-3.5">
            {DIMENSIONEN.map((d, i) => (
              <div key={d.id} className="grid grid-cols-[170px_minmax(0,1fr)_44px] items-center gap-4">
                <dt><span className="block text-[13px] text-fg">{d.label}</span><span className="block text-[11.5px] text-faint">{d.kurz}</span></dt>
                <dd><Bar value={werte[i]} /></dd>
                <dd className="num text-right text-[12px] text-muted">{Math.round(werte[i] * 100)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <h3 className="mb-6 mt-16 text-[13px] font-medium tracking-wide text-muted">Ihre Entscheidungen</h3>
      <ol className="space-y-4">
        {verlauf.map((v, i) => <Entscheidung key={i} nr={i + 1} schritt={v} />)}
      </ol>

      <div className="mt-10 flex gap-3">
        <Button variant="primary" icon={<RotateCcw size={14} />} onClick={neu}>Anders entscheiden</Button>
        <Button onClick={zurueck}>Anderes Szenario</Button>
      </div>
      <p className="mt-6 max-w-2xl text-[12px] leading-relaxed text-faint">Die Punktwerte sind eine didaktische Rückmeldung zu diesem fiktiven Szenario ({sz.titel.replace(/[„“]/g, '')}), keine Leistungsbewertung.</p>
    </motion.section>
  )
}

function Entscheidung({ nr, schritt }: { nr: number; schritt: Schritt }) {
  const [alt, setAlt] = useState(false)
  const { knoten, antwort } = schritt
  const andere = knoten.antworten!.filter((x) => x.id !== antwort.id)
  return (
    <li className="rounded-2xl p-5 hairline">
      <div className="grid grid-cols-[28px_minmax(0,1fr)] gap-4">
        <span className="num pt-0.5 text-[12px] text-faint">{nr}</span>
        <div>
          <p className="text-[13px] text-muted">„{knoten.sagt[0] ?? knoten.wirkt}“</p>
          <div className="mt-3 flex flex-wrap items-start gap-3">
            <p className="min-w-0 flex-1 text-[14.5px] text-fg">{antwort.text}</p>
            <Pill tone={ton(antwort.einstufung)}>{EINSTUFUNG_LABEL[antwort.einstufung]}</Pill>
          </div>
          <p className="mt-2 text-[13.5px] leading-relaxed text-muted">{antwort.erklaerung}</p>
          <button onClick={() => setAlt(!alt)} className="no-drag mt-3 inline-flex items-center gap-1.5 text-[12px] text-muted hover:text-fg">
            {andere.length} Alternativen <ChevronDown size={13} className={cx('transition-transform', alt && 'rotate-180')} />
          </button>
          <AnimatePresence initial={false}>
            {alt && (
              <motion.ul initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                {andere.map((x) => (
                  <li key={x.id} className="mt-3 border-l border-line-strong pl-4">
                    <div className="flex flex-wrap items-start gap-3"><p className="min-w-0 flex-1 text-[13.5px] text-fg">{x.text}</p><Pill tone={ton(x.einstufung)}>{EINSTUFUNG_LABEL[x.einstufung]}</Pill></div>
                    <p className="mt-1 text-[13px] leading-relaxed text-muted">{x.erklaerung}</p>
                  </li>
                ))}
              </motion.ul>
            )}
          </AnimatePresence>
        </div>
      </div>
    </li>
  )
}

/** Ruhiges Netzdiagramm über sechs Dimensionen (eine Serie, Werte 0–1). */
function Radar({ werte }: { werte: number[] }) {
  const S = 320, c = S / 2, R = 108
  const pt = (i: number, r: number): [number, number] => {
    const w = -Math.PI / 2 + (i * 2 * Math.PI) / DIMENSIONEN.length
    return [c + Math.cos(w) * r, c + Math.sin(w) * r]
  }
  const poly = (r: (i: number) => number): string => DIMENSIONEN.map((_, i) => pt(i, r(i)).join(',')).join(' ')
  return (
    <svg viewBox={`0 0 ${S} ${S}`} className="w-full max-w-[320px] overflow-visible" role="img" aria-label="Ergebnis in sechs Dimensionen">
      {[1 / 3, 2 / 3, 1].map((f) => <polygon key={f} points={poly(() => R * f)} fill="none" stroke="var(--color-line-strong)" strokeWidth={1} />)}
      {DIMENSIONEN.map((_, i) => { const [x, y] = pt(i, R); return <line key={i} x1={c} y1={c} x2={x} y2={y} stroke="var(--color-line)" /> })}
      <motion.polygon points={poly((i) => R * Math.max(0.04, werte[i]))} fill="var(--color-accent)" fillOpacity={0.12} stroke="var(--color-accent)" strokeWidth={2} strokeLinejoin="round"
        initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} style={{ transformOrigin: `${c}px ${c}px` }} transition={{ duration: 1, ease: EASE, delay: 0.5 }} />
      {DIMENSIONEN.map((d, i) => {
        const [x, y] = pt(i, R * Math.max(0.04, werte[i]))
        return <circle key={d.id} cx={x} cy={y} r={4} fill="var(--color-accent)" stroke="var(--color-ink)" strokeWidth={2}><title>{`${d.label}: ${Math.round(werte[i] * 100)} %`}</title></circle>
      })}
      {DIMENSIONEN.map((d, i) => {
        const [x, y] = pt(i, R + 22)
        const anchor = Math.abs(x - c) < 4 ? 'middle' : x > c ? 'start' : 'end'
        return <text key={d.id} x={x} y={y} dy="0.35em" textAnchor={anchor} fontSize={11.5} fill="var(--color-muted)">{d.label}</text>
      })}
    </svg>
  )
}
