// „Prüfungsfragen zu diesem Krankheitsbild“: Multiple Choice mit Erklärung, Antworten werden protokolliert.
import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Check, RotateCcw, X } from 'lucide-react'
import { Button, cx } from '../../design/ui'
import { logAnswer } from '../../lib/activity'
import { fragenZu, topicFor, type Krankheit } from '../../content/krankheitslehre'
import { EASE } from './parts'

function mische<T>(arr: readonly T[]): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] }
  return a
}

export default function Fragen({ k }: { k: Krankheit }) {
  const [runde, setRunde] = useState(0)
  // Antwortreihenfolge je Runde mischen (Index der Originaloption bleibt erhalten)
  const fragen = useMemo(() => fragenZu(k.id).map((f) => ({ ...f, reihenfolge: mische(f.optionen.map((_, i) => i)) })), [k.id, runde]) // eslint-disable-line react-hooks/exhaustive-deps
  const [i, setI] = useState(0)
  const [wahl, setWahl] = useState<number | null>(null)
  const [ergebnisse, setErgebnisse] = useState<boolean[]>([])
  const fertig = i >= fragen.length
  const f = fragen[i]

  const antworte = (opt: number): void => {
    if (wahl !== null || !f) return
    const richtig = opt === f.richtig
    setWahl(opt)
    setErgebnisse((e) => [...e, richtig])
    logAnswer('krankheitslehre', f.id, richtig, topicFor(f))
  }
  const weiter = (): void => { setWahl(null); setI((n) => n + 1) }
  const neu = (): void => { setRunde((r) => r + 1); setI(0); setWahl(null); setErgebnisse([]) }

  const n = ergebnisse.filter(Boolean).length

  return (
    <div>
      <div className="mb-5 flex items-center gap-1" aria-label={`Frage ${Math.min(i + 1, fragen.length)} von ${fragen.length}`}>
        {fragen.map((_, kk) => (
          <span key={kk} className={cx('h-[3px] rounded-full transition-all duration-300',
            kk === i && !fertig ? 'w-6 bg-fg' : ergebnisse[kk] === true ? 'w-3 bg-ok/70' : ergebnisse[kk] === false ? 'w-3 bg-err/70' : 'w-3 bg-line-strong')} />
        ))}
        <span className="num ml-3 text-[12px] text-faint">{fertig ? `${n} von ${fragen.length} richtig` : `${i + 1} / ${fragen.length}`}</span>
      </div>

      <AnimatePresence mode="wait">
        {fertig ? (
          <motion.div key="ende" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, ease: EASE }}
            className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-raised/60 p-5 hairline">
            <div>
              <div className="font-serif text-[26px] leading-tight text-fg">{n === fragen.length ? 'Alles richtig.' : `${n} von ${fragen.length} richtig.`}</div>
              <p className="mt-1 text-[13px] text-muted">Die Antworten fließen in Statistik und Wissenslücken ein.</p>
            </div>
            <Button size="sm" icon={<RotateCcw size={13} />} onClick={neu}>Noch einmal</Button>
          </motion.div>
        ) : f ? (
          <motion.div key={`${runde}-${f.id}`} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} transition={{ duration: 0.28, ease: EASE }}>
            <p className="max-w-[68ch] text-[16px] leading-relaxed text-fg">{f.frage}</p>
            <div className="mt-5 grid gap-2">
              {f.reihenfolge.map((opt, pos) => {
                const status = wahl === null ? 'offen' : opt === f.richtig ? 'ok' : opt === wahl ? 'falsch' : 'aus'
                return (
                  <button key={opt} onClick={() => antworte(opt)} disabled={wahl !== null}
                    className={cx('no-drag flex w-full items-start gap-3 rounded-xl px-4 py-3 text-left text-[14px] leading-snug transition-colors hairline',
                      status === 'offen' && 'text-fg hover:border-line-strong hover:bg-raised',
                      status === 'ok' && 'border-ok/40 bg-ok/10 text-fg',
                      status === 'falsch' && 'border-err/40 bg-err/10 text-fg',
                      status === 'aus' && 'text-faint')}>
                    <span className="num mt-px w-4 shrink-0 text-[12px] text-faint">{String.fromCharCode(65 + pos)}</span>
                    <span className="flex-1">{f.optionen[opt]}</span>
                    {status === 'ok' && <Check size={15} className="mt-0.5 shrink-0 text-ok" />}
                    {status === 'falsch' && <X size={15} className="mt-0.5 shrink-0 text-err" />}
                  </button>
                )
              })}
            </div>
            {wahl !== null && (
              <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, ease: EASE }}
                className="mt-5 flex flex-wrap items-end justify-between gap-4 rounded-2xl bg-raised/60 p-5 hairline">
                <div className="max-w-[64ch] text-[14px] leading-relaxed">
                  <div className={cx('mb-1 font-medium', wahl === f.richtig ? 'text-ok' : 'text-err')}>{wahl === f.richtig ? 'Richtig.' : 'Nicht ganz.'}</div>
                  <div className="text-muted">{f.erklaerung}</div>
                </div>
                <Button size="sm" variant="primary" onClick={weiter}>{i + 1 < fragen.length ? 'Nächste Frage' : 'Auswertung'}</Button>
              </motion.div>
            )}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  )
}
