// Aufgabenbereich: eine Komponente je Knotentyp. Jede gibt eine Antwort an die Fallansicht ab.
import { useMemo, useState, type ReactNode } from 'react'
import { motion } from 'motion/react'
import { ArrowDown, ArrowRight, ArrowUp, Check, Clock, Minus, Plus, X } from 'lucide-react'
import { Button, Pill, cx } from '../../design/ui'
import {
  BEWUSSTSEIN_LABEL, EINSTUFUNG_LABEL, LAGE_LABEL, REAKTIONEN, mische,
  type Antwort, type AuswahlKnoten, type BaukastenKnoten, type Bewertung, type DokuKnoten, type EinschaetzungsKnoten,
  type EntscheidungsKnoten, type ErhebungsKnoten, type Fall, type Lage, type Lauf, type News2Knoten, type PflegeproblemKnoten,
  type Reaktion, type ReihenfolgeKnoten
} from '../../content/faelle'
import { TAB_LABEL, zielTab } from './Akte'
import { Chip, EASE, ton } from './parts'

type Abgeben = (a: Antwort) => void

function Absenden({ children, onClick, disabled, hinweis }: { children: ReactNode; onClick: () => void; disabled?: boolean; hinweis?: string }) {
  return (
    <div className="mt-7 flex items-center gap-4">
      <Button variant="primary" onClick={onClick} disabled={disabled}>{children} <ArrowRight size={14} /></Button>
      {disabled && hinweis && <span className="text-[12px] text-faint">{hinweis}</span>}
    </div>
  )
}

/* ---------------- Entscheidung ---------------- */

export function Entscheidung({ knoten, abgeben }: { knoten: EntscheidungsKnoten; abgeben: Abgeben }) {
  return (
    <div className="space-y-2">
      {knoten.optionen.map((o, i) => (
        <button key={o.id} onClick={() => abgeben({ typ: 'entscheidung', option: o.id })}
          className="no-drag group flex w-full gap-4 rounded-2xl px-5 py-4 text-left transition-colors hairline hover:border-line-strong hover:bg-raised">
          <span className="num mt-0.5 text-[12px] text-faint group-hover:text-accent">{String.fromCharCode(65 + i)}</span>
          <span className="text-[14px] leading-relaxed text-fg">{o.text}</span>
        </button>
      ))}
    </div>
  )
}

/* ---------------- Erhebung ---------------- */

export function Erhebung({ fall, knoten, lauf, erhebe, abgeben }: { fall: Fall; knoten: ErhebungsKnoten; lauf: Lauf; erhebe: (id: string) => void; abgeben: Abgeben }) {
  const anzahl = knoten.optionen.filter((o) => lauf.erhoben.includes(o.id)).length
  return (
    <>
      <div className="grid grid-cols-2 gap-2.5 max-lg:grid-cols-1">
        {knoten.optionen.map((o) => {
          const da = lauf.erhoben.includes(o.id)
          const tab = zielTab(fall, o.id, o.misst)
          return (
            <motion.button key={o.id} layout onClick={() => !da && erhebe(o.id)} disabled={da}
              className={cx('no-drag flex flex-col rounded-2xl px-4 py-3.5 text-left transition-colors', da ? 'bg-accent-dim/50 ring-1 ring-accent/30' : 'hairline hover:border-line-strong hover:bg-raised')}>
              <span className="flex items-start justify-between gap-3">
                <span className={cx('text-[13.5px] leading-snug', da ? 'text-fg' : 'text-fg/90')}>{o.text}</span>
                {da ? <Check size={14} className="mt-0.5 shrink-0 text-accent" /> : <span className="num mt-0.5 flex shrink-0 items-center gap-1 text-[11px] text-faint"><Clock size={11} />{o.minuten} min</span>}
              </span>
              {da && (
                <motion.span initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} transition={{ duration: 0.35, ease: EASE }} className="mt-2 block text-[12.5px] leading-relaxed text-muted">
                  {o.befund}{tab && <span className="text-accent/80"> → Akte · {TAB_LABEL[tab]}</span>}
                </motion.span>
              )}
            </motion.button>
          )
        })}
      </div>
      <Absenden onClick={() => abgeben({ typ: 'erhebung' })} disabled={anzahl === 0} hinweis="Erheben Sie mindestens eine Information.">Erhebung abschließen</Absenden>
    </>
  )
}

/* ---------------- Auswahl (Risiken erkennen) ---------------- */

export function Auswahl({ knoten, abgeben }: { knoten: AuswahlKnoten; abgeben: Abgeben }) {
  const [gew, setGew] = useState<string[]>([])
  const toggle = (id: string): void => setGew((g) => (g.includes(id) ? g.filter((x) => x !== id) : [...g, id]))
  return (
    <>
      <div className="space-y-2">
        {knoten.optionen.map((o) => {
          const an = gew.includes(o.id)
          return (
            <button key={o.id} onClick={() => toggle(o.id)} aria-pressed={an}
              className={cx('no-drag flex w-full items-center gap-4 rounded-2xl px-5 py-3.5 text-left transition-colors', an ? 'bg-accent-dim/50 ring-1 ring-accent/30' : 'hairline hover:bg-raised')}>
              <span className={cx('grid h-5 w-5 shrink-0 place-items-center rounded-md', an ? 'bg-accent text-ink' : 'ring-1 ring-line-strong')}>{an && <Check size={13} />}</span>
              <span className="text-[14px] leading-relaxed text-fg">{o.text}</span>
            </button>
          )
        })}
      </div>
      <Absenden onClick={() => abgeben({ typ: 'auswahl', gewaehlt: gew })} disabled={gew.length === 0} hinweis="Mindestens eine Auswahl.">Einschätzung abgeben</Absenden>
    </>
  )
}

/* ---------------- Pflegeprobleme ---------------- */

export function Pflegeprobleme({ knoten, abgeben }: { knoten: PflegeproblemKnoten; abgeben: Abgeben }) {
  const [wahl, setWahl] = useState<Record<string, number | null | undefined>>({})
  const gewaehlt = knoten.probleme.filter((p) => wahl[p.id] !== undefined)
  const vollstaendig = gewaehlt.length > 0 && gewaehlt.every((p) => wahl[p.id] !== null)
  return (
    <>
      <div className="space-y-3">
        {knoten.probleme.map((p) => {
          const an = wahl[p.id] !== undefined
          return (
            <div key={p.id} className={cx('rounded-2xl px-5 py-4 transition-colors', an ? 'bg-raised/70 ring-1 ring-accent/25' : 'hairline')}>
              <button onClick={() => setWahl((w) => { const n = { ...w }; if (an) delete n[p.id]; else n[p.id] = null; return n })} aria-pressed={an}
                className="no-drag flex w-full items-center gap-4 text-left">
                <span className={cx('grid h-5 w-5 shrink-0 place-items-center rounded-md', an ? 'bg-accent text-ink' : 'ring-1 ring-line-strong')}>{an && <Check size={13} />}</span>
                <span className="text-[14px] text-fg">{p.text}</span>
              </button>
              {an && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} transition={{ duration: 0.3, ease: EASE }} className="overflow-hidden">
                  <div className="mb-2 mt-3 pl-9 text-[11px] uppercase tracking-[0.14em] text-faint">Begründung</div>
                  <div className="flex flex-wrap gap-2 pl-9">
                    {mische(p.begruendungen.map((b, i) => ({ b, i })), p.id).map(({ b, i }) => (
                      <Chip key={i} aktiv={wahl[p.id] === i} onClick={() => setWahl((w) => ({ ...w, [p.id]: i }))}>{b}</Chip>
                    ))}
                  </div>
                </motion.div>
              )}
            </div>
          )
        })}
      </div>
      <Absenden onClick={() => abgeben({ typ: 'pflegeproblem', wahl: Object.fromEntries(knoten.probleme.map((p) => [p.id, wahl[p.id] ?? null])) })}
        disabled={!vollstaendig} hinweis="Wählen Sie Probleme aus und begründen Sie jedes.">Pflegeprobleme festhalten</Absenden>
    </>
  )
}

/* ---------------- Reihenfolge ---------------- */

export function Reihenfolge({ fall, knoten, abgeben }: { fall: Fall; knoten: ReihenfolgeKnoten; abgeben: Abgeben }) {
  const [liste, setListe] = useState(() => mische(knoten.schritte, fall.id + knoten.id))
  const schiebe = (i: number, d: -1 | 1): void => setListe((l) => {
    const j = i + d
    if (j < 0 || j >= l.length) return l
    const n = [...l]; [n[i], n[j]] = [n[j], n[i]]; return n
  })
  return (
    <>
      <ol className="space-y-2">
        {liste.map((s, i) => (
          <motion.li key={s.id} layout transition={{ type: 'spring', stiffness: 500, damping: 40 }} className="flex items-center gap-4 rounded-2xl bg-surface px-4 py-3 hairline">
            <span className="num w-6 text-center text-[18px] font-light text-accent">{i + 1}</span>
            <span className="flex-1 text-[14px] leading-snug text-fg">{s.text}</span>
            <span className="flex shrink-0 gap-1">
              <button onClick={() => schiebe(i, -1)} disabled={i === 0} aria-label="nach oben" className="no-drag grid h-8 w-8 place-items-center rounded-full text-muted hover:bg-raised hover:text-fg disabled:opacity-25"><ArrowUp size={15} /></button>
              <button onClick={() => schiebe(i, 1)} disabled={i === liste.length - 1} aria-label="nach unten" className="no-drag grid h-8 w-8 place-items-center rounded-full text-muted hover:bg-raised hover:text-fg disabled:opacity-25"><ArrowDown size={15} /></button>
            </span>
          </motion.li>
        ))}
      </ol>
      <Absenden onClick={() => abgeben({ typ: 'reihenfolge', reihenfolge: liste.map((s) => s.id) })}>Reihenfolge festlegen</Absenden>
    </>
  )
}

/* ---------------- NEWS2 ---------------- */

export function News2Aufgabe({ knoten, lauf, abgeben }: { knoten: News2Knoten; lauf: Lauf; abgeben: Abgeben }) {
  void knoten
  const [score, setScore] = useState(0)
  const [reaktion, setReaktion] = useState<Reaktion | null>(null)
  const w = lauf.werte
  const werte: [string, string][] = [
    ['Atemfrequenz', w.af === null ? '–' : `${w.af}/min`],
    ['SpO₂', w.spo2 === null ? '–' : `${w.spo2} %`],
    ['Sauerstoff', w.o2 ? 'ja' : 'nein (Raumluft)'],
    ['RR systolisch', w.sys === null ? '–' : `${w.sys} mmHg`],
    ['Puls', w.hf === null ? '–' : `${w.hf}/min`],
    ['Bewusstsein', BEWUSSTSEIN_LABEL[w.bewusstsein]],
    ['Temperatur', w.temp === null ? '–' : `${w.temp.toFixed(1).replace('.', ',')} °C`]
  ]
  return (
    <>
      <div className="grid grid-cols-[minmax(0,1fr)_220px] gap-8 max-xl:grid-cols-1">
        <dl className="grid grid-cols-2 gap-x-6 gap-y-3 rounded-2xl bg-surface p-5 hairline">
          {werte.map(([k2, v]) => (
            <div key={k2}><dt className="text-[11.5px] text-muted">{k2}</dt><dd className="num text-[17px] text-fg">{v}</dd></div>
          ))}
        </dl>
        <div>
          <div className="mb-2 text-[11px] uppercase tracking-[0.14em] text-muted">NEWS2 gesamt</div>
          <div className="flex items-center gap-3">
            <button onClick={() => setScore((s) => Math.max(0, s - 1))} aria-label="weniger" className="no-drag grid h-10 w-10 place-items-center rounded-full bg-raised hairline hover:text-fg"><Minus size={15} /></button>
            <span className="num w-14 text-center text-[40px] font-light text-fg">{score}</span>
            <button onClick={() => setScore((s) => Math.min(20, s + 1))} aria-label="mehr" className="no-drag grid h-10 w-10 place-items-center rounded-full bg-raised hairline hover:text-fg"><Plus size={15} /></button>
          </div>
          <p className="mt-2 text-[11.5px] leading-relaxed text-faint">SpO₂-Skala 1. Jeder Parameter 0–3 Punkte, Sauerstoffgabe 2 Punkte.</p>
        </div>
      </div>
      <div className="mb-2 mt-7 text-[11px] uppercase tracking-[0.14em] text-muted">Reaktion</div>
      <div className="space-y-2">
        {REAKTIONEN.map((r) => (
          <button key={r.id} onClick={() => setReaktion(r.id)} aria-pressed={reaktion === r.id}
            className={cx('no-drag flex w-full items-center gap-4 rounded-2xl px-5 py-3 text-left transition-colors', reaktion === r.id ? 'bg-accent-dim/50 ring-1 ring-accent/30' : 'hairline hover:bg-raised')}>
            <span className={cx('h-3 w-3 shrink-0 rounded-full', reaktion === r.id ? 'bg-accent' : 'ring-1 ring-line-strong')} />
            <span className="text-[13.5px] leading-relaxed text-fg">{r.text}</span>
          </button>
        ))}
      </div>
      <Absenden onClick={() => abgeben({ typ: 'news2', score, reaktion })} disabled={!reaktion} hinweis="Wählen Sie eine Reaktion.">Einschätzung abgeben</Absenden>
    </>
  )
}

/* ---------------- Werte einordnen ---------------- */

const LAGEN: Lage[] = ['niedrig', 'normal', 'hoch']

export function Einschaetzung({ knoten, abgeben }: { knoten: EinschaetzungsKnoten; abgeben: Abgeben }) {
  const [wahl, setWahl] = useState<Record<string, Lage | null>>({})
  const voll = knoten.parameter.every((p) => wahl[p.id])
  return (
    <>
      <div className="divide-y divide-line rounded-2xl hairline">
        {knoten.parameter.map((p) => (
          <div key={p.id} className="flex flex-wrap items-center gap-x-6 gap-y-3 px-5 py-4">
            <div className="min-w-[180px] flex-1">
              <div className="text-[12px] text-muted">{p.label}</div>
              <div className="num text-[20px] text-fg">{p.wert}</div>
            </div>
            <div className="flex gap-1.5">
              {LAGEN.map((l) => <Chip key={l} aktiv={wahl[p.id] === l} onClick={() => setWahl((w) => ({ ...w, [p.id]: l }))}>{LAGE_LABEL[l]}</Chip>)}
            </div>
          </div>
        ))}
      </div>
      <Absenden onClick={() => abgeben({ typ: 'einschaetzung', wahl })} disabled={!voll} hinweis="Bitte alle Werte einordnen.">Einordnung abgeben</Absenden>
    </>
  )
}

/* ---------------- ISBAR- / Übergabe-Baukasten ---------------- */

export function Baukasten({ knoten, abgeben }: { knoten: BaukastenKnoten; abgeben: Abgeben }) {
  const [wahl, setWahl] = useState<(number | null)[]>(() => knoten.abschnitte.map(() => null))
  const gemischt = useMemo(() => knoten.abschnitte.map((a, ai) => mische(a.bausteine.map((b, i) => ({ b, i })), `${knoten.id}.${ai}`)), [knoten])
  const voll = wahl.every((w) => w !== null)
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_300px] gap-8 max-2xl:grid-cols-1">
      <div className="space-y-6">
        {knoten.abschnitte.map((a, ai) => (
          <section key={a.label} className="grid grid-cols-[40px_minmax(0,1fr)] gap-3">
            <div className="font-serif text-[30px] leading-none text-accent">{a.label}</div>
            <div>
              <div className="mb-2 text-[12px] text-muted">{a.titel}</div>
              <div className="space-y-1.5">
                {gemischt[ai].map(({ b, i }) => (
                  <button key={i} onClick={() => setWahl((w) => w.map((x, j) => (j === ai ? i : x)))} aria-pressed={wahl[ai] === i}
                    className={cx('no-drag block w-full rounded-xl px-4 py-2.5 text-left text-[13.5px] leading-relaxed transition-colors', wahl[ai] === i ? 'bg-accent-dim/50 text-fg ring-1 ring-accent/30' : 'text-fg/85 hairline hover:bg-raised')}>
                    {b.text}
                  </button>
                ))}
              </div>
            </div>
          </section>
        ))}
      </div>
      <aside className="self-start rounded-2xl bg-surface p-5 hairline 2xl:sticky 2xl:top-4">
        <div className="mb-1 text-[11px] uppercase tracking-[0.14em] text-muted">{knoten.schema === 'ISBAR' ? 'Ihre Meldung' : 'Ihre Übergabe'}</div>
        <div className="mb-4 text-[12px] text-faint">an {knoten.empfaenger}</div>
        <div className="space-y-2.5">
          {knoten.abschnitte.map((a, ai) => (
            <p key={a.label} className="text-[12.5px] leading-relaxed">
              <span className="num mr-2 text-accent">{a.label}</span>
              {wahl[ai] !== null ? <span className="text-fg/90">{a.bausteine[wahl[ai]!].text}</span> : <span className="text-faint">…</span>}
            </p>
          ))}
        </div>
        <Absenden onClick={() => abgeben({ typ: 'baukasten', wahl })} disabled={!voll} hinweis="Alle Teile wählen.">{knoten.schema === 'ISBAR' ? 'Meldung absetzen' : 'Übergabe beenden'}</Absenden>
      </aside>
    </div>
  )
}

/* ---------------- Dokumentation ---------------- */

export function Dokumentation({ knoten, abgeben }: { knoten: DokuKnoten; abgeben: Abgeben }) {
  const [urteil, setUrteil] = useState<(boolean | null)[]>(() => knoten.eintraege.map(() => null))
  const [form, setForm] = useState<number | null>(null)
  const formGemischt = useMemo(() => (knoten.formulierung ? mische(knoten.formulierung.optionen.map((o, i) => ({ o, i })), knoten.id) : []), [knoten])
  const voll = urteil.every((u) => u !== null) && (!knoten.formulierung || form !== null)
  return (
    <>
      <div className="space-y-2">
        {knoten.eintraege.map((e, i) => (
          <div key={i} className="flex flex-wrap items-center gap-x-5 gap-y-2 rounded-2xl px-5 py-3.5 hairline">
            <p className="min-w-[260px] flex-1 font-mono text-[12.5px] leading-relaxed text-fg/90">{e.text}</p>
            <div className="flex gap-1.5">
              <Chip tone="ok" aktiv={urteil[i] === true} onClick={() => setUrteil((u) => u.map((x, j) => (j === i ? true : x)))}>sachlich</Chip>
              <Chip tone="warn" aktiv={urteil[i] === false} onClick={() => setUrteil((u) => u.map((x, j) => (j === i ? false : x)))}>wertend / ungenau</Chip>
            </div>
          </div>
        ))}
      </div>
      {knoten.formulierung && (
        <>
          <div className="mb-3 mt-8 font-serif text-[21px] text-fg">{knoten.formulierung.frage}</div>
          <div className="space-y-2">
            {formGemischt.map(({ o, i }) => (
              <button key={i} onClick={() => setForm(i)} aria-pressed={form === i}
                className={cx('no-drag flex w-full items-start gap-4 rounded-2xl px-5 py-3 text-left transition-colors', form === i ? 'bg-accent-dim/50 ring-1 ring-accent/30' : 'hairline hover:bg-raised')}>
                <span className={cx('mt-1 h-3 w-3 shrink-0 rounded-full', form === i ? 'bg-accent' : 'ring-1 ring-line-strong')} />
                <span className="font-mono text-[12.5px] leading-relaxed text-fg/90">{o.text}</span>
              </button>
            ))}
          </div>
        </>
      )}
      <Absenden onClick={() => abgeben({ typ: 'dokumentation', urteil, formulierung: form })} disabled={!voll} hinweis="Bitte alle Einträge beurteilen.">Dokumentation prüfen</Absenden>
    </>
  )
}

/* ---------------- Auflösung ---------------- */

export function Aufloesung({ bewertung, weiter, text }: { bewertung: Bewertung; weiter: () => void; text?: string }) {
  const b = bewertung
  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, ease: EASE }} className="rounded-[var(--radius-card)] bg-surface p-6 hairline">
      <div className="mb-3 flex flex-wrap items-center gap-3">
        <Pill tone={ton(b.einstufung)}>{EINSTUFUNG_LABEL[b.einstufung]}</Pill>
        <span className="num text-[12px] text-muted">{Math.round(b.qualitaet * 100)} %</span>
        <span className="num text-[12px] text-faint">+{b.minuten} min</span>
      </div>
      <p className="mb-4 text-[14px] leading-relaxed text-fg">{text ?? b.kurz}</p>
      {b.details.length > 0 && (
        <ul className="mb-5 space-y-2.5">
          {b.details.map((d, i) => (
            <li key={i} className="grid grid-cols-[18px_minmax(0,1fr)] gap-3">
              {d.ok ? <Check size={14} className="mt-0.5 text-ok" /> : <X size={14} className="mt-0.5 text-warn" />}
              <span>
                <span className="block text-[13px] leading-relaxed text-fg/90">{d.text}</span>
                <span className="block text-[12.5px] leading-relaxed text-muted">{d.hinweis}</span>
              </span>
            </li>
          ))}
        </ul>
      )}
      {b.details.length === 0 && <p className="text-[13px] leading-relaxed text-muted">{b.erklaerung}</p>}
      {b.folge && <p className="mt-4 border-l-2 border-line-strong pl-4 text-[13.5px] italic leading-relaxed text-muted">{b.folge}</p>}
      <div className="mt-6"><Button variant="primary" onClick={weiter}>Weiter <ArrowRight size={14} /></Button></div>
    </motion.div>
  )
}
