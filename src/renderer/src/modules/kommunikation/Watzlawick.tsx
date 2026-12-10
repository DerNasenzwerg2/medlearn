import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight, RotateCcw } from 'lucide-react'
import { Button, cx } from '../../design/ui'
import { AXIOME, AXIOM_BEISPIELE, WATZLAWICK_META, type Axiom } from '../../content/kommunikation'
import { EASE, FiktivMarke, Kopf, Quellen, Rueckmeldung, Schritte, antworte } from './parts'

export default function Watzlawick({ zurueck }: { zurueck: () => void }) {
  const [offen, setOffen] = useState<number>(1)
  return (
    <>
      <Kopf zurueck={zurueck} eyebrow="Watzlawick, Beavin & Jackson" titel="Fünf Axiome der Kommunikation"
        text="Fünf Grundannahmen darüber, wie menschliche Kommunikation funktioniert – und warum sie manchmal misslingt. Erst verstehen, dann an Beispielen aus der Pflege zuordnen." />
      <div className="grid grid-cols-[minmax(0,1fr)_460px] gap-16 max-xl:grid-cols-1">
        <ol className="border-t border-line">
          {AXIOME.map((a) => (
            <li key={a.nr} className="border-b border-line">
              <button onClick={() => setOffen(offen === a.nr ? 0 : a.nr)} className="no-drag group grid w-full grid-cols-[64px_minmax(0,1fr)] items-baseline gap-4 py-6 text-left">
                <span className={cx('font-serif text-[40px] leading-none transition-colors', offen === a.nr ? 'text-accent' : 'text-faint group-hover:text-muted')}>{a.nr}</span>
                <span>
                  <span className="block text-[11px] uppercase tracking-[0.16em] text-muted">{a.kurz}</span>
                  <span className="mt-1.5 block font-serif text-[23px] leading-snug text-fg">{a.satz}</span>
                </span>
              </button>
              <AnimatePresence initial={false}>
                {offen === a.nr && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35, ease: EASE }} className="overflow-hidden">
                    <div className="grid grid-cols-2 gap-8 pb-7 pl-[80px] max-2xl:grid-cols-1">
                      <p className="text-[14px] leading-relaxed text-muted">{a.erklaerung}</p>
                      <div className="border-l border-line-strong pl-5">
                        <div className="mb-1.5 text-[11px] uppercase tracking-[0.16em] text-faint">In der Pflege</div>
                        <p className="text-[14px] leading-relaxed text-fg">{a.pflege}</p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          ))}
        </ol>
        <Quiz />
      </div>
      <Quellen meta={WATZLAWICK_META} fiktiv />
    </>
  )
}

function Quiz() {
  const [runde, setRunde] = useState(0)
  const folge = useMemo(() => [...AXIOM_BEISPIELE].sort(() => Math.random() - 0.5), [runde])
  const [i, setI] = useState(0)
  const [wahl, setWahl] = useState<Axiom['nr'] | null>(null)
  const [punkte, setPunkte] = useState(0)
  const b = folge[i]
  const fertig = i >= folge.length

  const waehle = (nr: Axiom['nr']): void => {
    if (wahl) return
    setWahl(nr)
    const ok = nr === b.axiom
    if (ok) setPunkte((p) => p + 1)
    antworte('watzlawick', b.id, ok)
  }
  const naechste = (): void => { setWahl(null); setI(i + 1) }

  return (
    <aside className="self-start rounded-[var(--radius-card)] bg-surface p-7 hairline xl:sticky xl:top-0">
      <div className="mb-6 flex items-center justify-between">
        <span className="text-[13px] font-medium text-muted">Zuordnungsquiz</span>
        <Schritte n={folge.length} i={Math.min(i, folge.length - 1)} />
      </div>
      {!fertig ? (
        <AnimatePresence mode="wait">
          <motion.div key={b.id} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }} transition={{ duration: 0.3, ease: EASE }}>
            <p className="min-h-[96px] font-serif text-[22px] leading-snug text-fg">{b.text}</p>
            <div className="mb-5 mt-2"><FiktivMarke /></div>
            <div className="space-y-1.5">
              {AXIOME.map((a) => {
                const status = wahl ? (a.nr === b.axiom ? 'ok' : a.nr === wahl ? 'falsch' : 'aus') : 'offen'
                return (
                  <button key={a.nr} onClick={() => waehle(a.nr)} disabled={!!wahl}
                    className={cx('no-drag flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-left text-[13.5px] transition-colors hairline',
                      status === 'offen' && 'text-fg hover:border-line-strong hover:bg-raised',
                      status === 'ok' && 'border-ok/40 text-fg', status === 'falsch' && 'border-warn/40 text-muted', status === 'aus' && 'text-faint')}>
                    <span className={cx('num w-4 text-[12px]', status === 'ok' ? 'text-ok' : status === 'falsch' ? 'text-warn' : 'text-faint')}>{a.nr}</span>
                    {a.kurz}
                  </button>
                )
              })}
            </div>
            {wahl && (
              <div className="mt-5 space-y-4">
                <Rueckmeldung richtig={wahl === b.axiom} titel={wahl === b.axiom ? 'Richtig' : `Gemeint ist Axiom ${b.axiom}`}>{b.erklaerung}</Rueckmeldung>
                <Button size="sm" variant="primary" onClick={naechste}>{i < folge.length - 1 ? 'Nächstes Beispiel' : 'Ergebnis'} <ArrowRight size={14} /></Button>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      ) : (
        <div>
          <div className="flex items-baseline gap-2"><span className="num text-[44px] font-medium tracking-tight text-fg">{punkte}</span><span className="text-[14px] text-muted">von {folge.length} richtig zugeordnet</span></div>
          <p className="mt-3 text-[13.5px] leading-relaxed text-muted">Die Axiome überschneiden sich im Alltag oft. Entscheidend ist, sie als Brille zu nutzen: Was passiert hier gerade zwischen den Beteiligten?</p>
          <Button className="mt-6" size="sm" icon={<RotateCcw size={13} />} onClick={() => { setRunde(runde + 1); setI(0); setPunkte(0); setWahl(null) }}>Neue Runde</Button>
        </div>
      )}
    </aside>
  )
}
