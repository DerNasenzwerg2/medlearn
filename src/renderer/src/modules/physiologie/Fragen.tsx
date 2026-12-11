// Verständnisfragen einer Einheit: Multiple Choice, Zuordnung, Reihenfolge.
import { useMemo, useState } from 'react'
import { motion } from 'motion/react'
import { Check, RotateCcw, X } from 'lucide-react'
import { Button, cx } from '../../design/ui'
import { logAnswer } from '../../lib/activity'
import type { Einheit, Frage, McFrage, ReihenfolgeFrage, ZuordnungsFrage } from '../../content/physiologie'

/** stabile Pseudo-Zufallsreihenfolge */
export function mische<T>(arr: readonly T[], seed: string): T[] {
  let h = 2166136261
  for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) { h = (Math.imul(h, 1103515245) + 12345) >>> 0; const j = h % (i + 1); [a[i], a[j]] = [a[j], a[i]] }
  return a
}

type Ergebnis = Record<string, boolean>

export function Fragen({ einheit, className }: { einheit: Einheit; className?: string }) {
  const [k, setK] = useState(0)
  const [ergebnis, setErgebnis] = useState<Ergebnis>({})
  const [runde, setRunde] = useState(0)
  const f = einheit.fragen[k]
  const richtig = Object.values(ergebnis).filter(Boolean).length
  const beantwortet = Object.keys(ergebnis).length

  const melde = (frage: Frage, ok: boolean): void => {
    logAnswer('physiologie', `${einheit.id}.${frage.id}`, ok, `physiologie.${einheit.id}`)
    setErgebnis((e) => ({ ...e, [frage.id]: ok }))
  }

  return (
    <section className={cx('rounded-[var(--radius-card)] bg-surface p-6 hairline', className)}>
      <div className="mb-5 flex items-center justify-between gap-4">
        <div className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted">Verständnisfragen</div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1">
            {einheit.fragen.map((q, i) => (
              <button key={q.id} onClick={() => setK(i)} aria-label={`Frage ${i + 1}`}
                className={cx('h-[5px] rounded-full transition-all duration-300', i === k ? 'w-6 bg-fg' : ergebnis[q.id] === true ? 'w-3 bg-ok/80' : ergebnis[q.id] === false ? 'w-3 bg-warn/80' : 'w-3 bg-line-strong hover:bg-muted')} />
            ))}
          </div>
          <span className="num text-[12px] text-muted">{richtig}/{einheit.fragen.length}</span>
        </div>
      </div>

      <motion.div key={`${f.id}-${runde}`} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}>
        <div className="mb-1 text-[11.5px] text-faint">
          Frage {k + 1} von {einheit.fragen.length} · {f.typ === 'mc' ? 'eine Antwort ist richtig' : f.typ === 'zuordnung' ? 'Zuordnung' : 'Reihenfolge'}
        </div>
        <p className="mb-4 text-[15.5px] leading-snug text-fg">{f.frage}</p>
        {f.typ === 'mc' && <Mc frage={f} onErgebnis={(ok) => melde(f, ok)} />}
        {f.typ === 'zuordnung' && <Zuordnung frage={f} onErgebnis={(ok) => melde(f, ok)} />}
        {f.typ === 'reihenfolge' && <Reihenfolge frage={f} onErgebnis={(ok) => melde(f, ok)} />}
        {ergebnis[f.id] !== undefined && (
          <motion.div initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} className="mt-4 flex gap-3 rounded-2xl bg-raised/60 p-4 hairline">
            <span className={cx('mt-1.5 h-2 w-2 shrink-0 rounded-full', ergebnis[f.id] ? 'bg-ok' : 'bg-warn')} />
            <div className="text-[13.5px] leading-relaxed">
              <div className="mb-0.5 font-medium text-fg">{ergebnis[f.id] ? 'Richtig' : 'Nicht ganz'}</div>
              <div className="text-muted">{f.erklaerung}</div>
            </div>
          </motion.div>
        )}
      </motion.div>

      <div className="mt-5 flex items-center justify-between">
        <Button size="sm" variant="ghost" icon={<RotateCcw size={13} />} disabled={ergebnis[f.id] === undefined}
          onClick={() => { setErgebnis((e) => { const n = { ...e }; delete n[f.id]; return n }); setRunde((r) => r + 1) }}>Nochmal</Button>
        <div className="flex items-center gap-3">
          {beantwortet === einheit.fragen.length && <span className="text-[12px] text-muted">{richtig === einheit.fragen.length ? 'Alle richtig.' : `${richtig} von ${einheit.fragen.length} richtig`}</span>}
          {k < einheit.fragen.length - 1
            ? <Button size="sm" variant={ergebnis[f.id] !== undefined ? 'primary' : 'subtle'} onClick={() => setK(k + 1)}>Nächste Frage</Button>
            : <Button size="sm" variant="subtle" onClick={() => setK(0)}>Zur ersten Frage</Button>}
        </div>
      </div>
    </section>
  )
}

function Mc({ frage, onErgebnis }: { frage: McFrage; onErgebnis: (ok: boolean) => void }) {
  const reihenfolge = useMemo(() => mische(frage.optionen.map((_, i) => i), frage.id), [frage])
  const [gewaehlt, setGewaehlt] = useState<number | null>(null)
  return (
    <div className="space-y-2">
      {reihenfolge.map((i) => {
        const fertig = gewaehlt !== null
        const status = !fertig ? 'offen' : i === frage.richtig ? 'ok' : i === gewaehlt ? 'falsch' : 'aus'
        return (
          <button key={i} disabled={fertig} onClick={() => { setGewaehlt(i); onErgebnis(i === frage.richtig) }}
            className={cx('no-drag flex w-full items-center gap-3 rounded-xl px-4 py-2.5 text-left text-[13.5px] leading-snug transition-colors hairline',
              status === 'offen' && 'text-fg hover:border-line-strong hover:bg-raised',
              status === 'ok' && 'border-ok/40 bg-ok/10 text-fg',
              status === 'falsch' && 'border-warn/40 bg-warn/10 text-fg',
              status === 'aus' && 'text-faint')}>
            <span className="flex-1">{frage.optionen[i]}</span>
            {status === 'ok' && <Check size={15} className="text-ok" />}
            {status === 'falsch' && <X size={15} className="text-warn" />}
          </button>
        )
      })}
    </div>
  )
}

function Zuordnung({ frage, onErgebnis }: { frage: ZuordnungsFrage; onErgebnis: (ok: boolean) => void }) {
  const rechts = useMemo(() => mische(frage.paare.map((_, i) => i), frage.id + 'r'), [frage])
  const [paar, setPaar] = useState<Record<number, number>>({})
  const [aktiv, setAktiv] = useState<number | null>(0)
  const [geprueft, setGeprueft] = useState(false)
  const vergeben = new Map(Object.entries(paar).map(([l, r]) => [r, Number(l)]))
  const vollstaendig = Object.keys(paar).length === frage.paare.length

  const waehleRechts = (r: number): void => {
    if (geprueft || aktiv === null) return
    const n = { ...paar }
    for (const [l, rr] of Object.entries(n)) if (rr === r) delete n[Number(l)]
    n[aktiv] = r
    setPaar(n)
    const naechst = frage.paare.findIndex((_, i) => n[i] === undefined)
    setAktiv(naechst >= 0 ? naechst : null)
  }

  return (
    <div>
      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-2">
          {frage.paare.map((p, l) => {
            const ok = geprueft && paar[l] === l
            const falsch = geprueft && paar[l] !== l
            return (
              <button key={l} disabled={geprueft} onClick={() => setAktiv(l)}
                className={cx('no-drag flex w-full items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-left text-[13px] leading-snug transition-colors hairline',
                  !geprueft && aktiv === l && 'border-accent/60 bg-accent-dim text-fg',
                  !geprueft && aktiv !== l && 'text-fg hover:border-line-strong',
                  ok && 'border-ok/40 bg-ok/10 text-fg', falsch && 'border-warn/40 bg-warn/10 text-fg')}>
                <span className="num grid h-5 w-5 shrink-0 place-items-center rounded-full bg-raised text-[11px] text-muted hairline">{l + 1}</span>
                <span className="flex-1">{p.links}</span>
              </button>
            )
          })}
        </div>
        <div className="space-y-2">
          {rechts.map((r) => {
            const l = vergeben.get(r)
            return (
              <button key={r} disabled={geprueft} onClick={() => waehleRechts(r)}
                className={cx('no-drag flex w-full items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-left text-[13px] leading-snug transition-colors hairline',
                  l !== undefined ? 'bg-raised text-fg' : 'text-muted hover:border-line-strong hover:text-fg')}>
                <span className={cx('num grid h-5 w-5 shrink-0 place-items-center rounded-full text-[11px] hairline', l !== undefined ? 'bg-fg text-ink' : 'text-faint')}>{l !== undefined ? l + 1 : ''}</span>
                <span className="flex-1">{frage.paare[r].rechts}</span>
              </button>
            )
          })}
        </div>
      </div>
      {geprueft && !frage.paare.every((_, l) => paar[l] === l) && (
        <ul className="mt-3 space-y-1 text-[12.5px] text-muted">
          {frage.paare.map((p, l) => <li key={l}><span className="text-fg">{p.links}</span> → {p.rechts}</li>)}
        </ul>
      )}
      {!geprueft && (
        <div className="mt-3 flex items-center justify-between text-[12px] text-faint">
          <span>{aktiv !== null ? `Links ${aktiv + 1} gewählt – jetzt rechts zuordnen.` : 'Alle zugeordnet.'}</span>
          <Button size="sm" variant="primary" disabled={!vollstaendig} onClick={() => { setGeprueft(true); onErgebnis(frage.paare.every((_, l) => paar[l] === l)) }}>Prüfen</Button>
        </div>
      )}
    </div>
  )
}

function Reihenfolge({ frage, onErgebnis }: { frage: ReihenfolgeFrage; onErgebnis: (ok: boolean) => void }) {
  const pool = useMemo(() => {
    let m = mische(frage.schritte.map((_, i) => i), frage.id)
    if (m.every((x, i) => x === i)) m = [...m.slice(1), m[0]]
    return m
  }, [frage])
  const [folge, setFolge] = useState<number[]>([])
  const [geprueft, setGeprueft] = useState(false)
  const ok = folge.every((x, i) => x === i)
  return (
    <div className="grid grid-cols-2 gap-3">
      <div className="space-y-2">
        <div className="text-[11.5px] text-faint">Antippen in der richtigen Reihenfolge</div>
        {pool.map((i) => {
          const benutzt = folge.includes(i)
          return (
            <button key={i} disabled={benutzt || geprueft} onClick={() => setFolge([...folge, i])}
              className={cx('no-drag w-full rounded-xl px-3.5 py-2.5 text-left text-[13px] leading-snug transition-colors hairline', benutzt ? 'text-faint opacity-50' : 'text-fg hover:border-line-strong hover:bg-raised')}>
              {frage.schritte[i]}
            </button>
          )
        })}
      </div>
      <div className="space-y-2">
        <div className="text-[11.5px] text-faint">Deine Reihenfolge</div>
        {frage.schritte.map((_, pos) => {
          const i = folge[pos]
          const st = geprueft && i !== undefined ? (i === pos ? 'ok' : 'falsch') : undefined
          return (
            <button key={pos} disabled={geprueft || i === undefined} onClick={() => setFolge(folge.filter((_, p) => p < pos))}
              title={i !== undefined && !geprueft ? 'Ab hier zurücknehmen' : undefined}
              className={cx('no-drag flex w-full items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-left text-[13px] leading-snug hairline',
                i === undefined && 'border-dashed text-faint', st === 'ok' && 'border-ok/40 bg-ok/10', st === 'falsch' && 'border-warn/40 bg-warn/10', i !== undefined && !st && 'bg-raised text-fg')}>
              <span className="num w-4 text-[11px] text-faint">{pos + 1}</span>
              <span className="flex-1 text-fg">{i !== undefined ? frage.schritte[i] : ''}</span>
            </button>
          )
        })}
        {!geprueft && (
          <div className="flex justify-end pt-1">
            <Button size="sm" variant="primary" disabled={folge.length !== frage.schritte.length} onClick={() => { setGeprueft(true); onErgebnis(ok) }}>Prüfen</Button>
          </div>
        )}
        {geprueft && !ok && <div className="pt-1 text-[12px] text-muted">Richtig: {frage.schritte.join(' → ')}</div>}
      </div>
    </div>
  )
}
