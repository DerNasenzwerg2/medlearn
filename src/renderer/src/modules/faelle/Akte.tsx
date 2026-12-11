// Patientenakte mit Reitern. Einträge mit `quelle` erscheinen erst, wenn die Information erhoben wurde.
import { useEffect, useMemo, useRef, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { AlertTriangle, ClipboardList, Lock } from 'lucide-react'
import { cx } from '../../design/ui'
import { BEWUSSTSEIN_LABEL, news2, uhrzeitPlus, type Fall, type Lauf, type Werte } from '../../content/faelle'
import { EASE, FiktivMarke, dez } from './parts'

export type AkteTab = 'ueberblick' | 'anamnese' | 'vital' | 'medikation' | 'labor' | 'pflege'
const TABS: { id: AkteTab; label: string }[] = [
  { id: 'ueberblick', label: 'Überblick' },
  { id: 'vital', label: 'Vitalwerte' },
  { id: 'anamnese', label: 'Anamnese' },
  { id: 'pflege', label: 'Pflege' },
  { id: 'medikation', label: 'Medikation' },
  { id: 'labor', label: 'Labor' }
]
export const TAB_LABEL = Object.fromEntries(TABS.map((t) => [t.id, t.label])) as Record<AkteTab, string>

/** In welchem Reiter landet eine erhobene Information? */
export function zielTab(fall: Fall, quelle: string, misst?: boolean): AkteTab | null {
  const a = fall.akte
  if (misst) return 'vital'
  if (a.beschwerden.some((x) => x.quelle === quelle)) return 'ueberblick'
  if (a.anamnese.some((x) => x.quelle === quelle) || a.vorerkrankungen.some((x) => x.quelle === quelle)) return 'anamnese'
  if (a.pflegeanamnese.some((x) => x.quelle === quelle) || a.berichte?.some((x) => x.quelle === quelle)) return 'pflege'
  if (a.medikation.some((x) => x.quelle === quelle)) return 'medikation'
  if (a.labor.some((x) => x.quelle === quelle)) return 'labor'
  return null
}

export function Akte({ fall, lauf, tab, setTab, newsVerdeckt }: { fall: Fall; lauf: Lauf; tab: AkteTab; setTab: (t: AkteTab) => void; newsVerdeckt?: boolean }) {
  const p = fall.patient
  const sichtbar = (q?: string): boolean => !q || lauf.erhoben.includes(q)
  const tabs = TABS.filter((t) => t.id !== 'labor' || fall.akte.labor.length > 0)
  return (
    <aside className="self-start rounded-[var(--radius-card)] bg-surface hairline 2xl:sticky 2xl:top-0">
      <div className="border-b border-line px-6 pb-5 pt-6">
        <div className="mb-3 flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-muted"><ClipboardList size={12} /> Patientenakte</div>
        <div className="font-serif text-[28px] leading-tight text-fg">{p.name}</div>
        <div className="num mt-1 text-[12.5px] text-muted">
          {p.alterText ?? `${p.alter} J.`} · {p.geschlecht === 'w' ? 'weiblich' : p.geschlecht === 'm' ? 'männlich' : 'divers'}
          {p.gewichtKg ? ` · ${dez(p.gewichtKg)} kg` : ''}{p.groesseCm ? ` · ${p.groesseCm} cm` : ''}
        </div>
        <div className="mt-2 flex items-center gap-3"><FiktivMarke /><span className="text-[11.5px] text-faint">{fall.ort}</span></div>
      </div>
      <div className="flex flex-wrap gap-1 border-b border-line px-4 py-2" role="tablist">
        {tabs.map((t) => (
          <button key={t.id} role="tab" aria-selected={tab === t.id} onClick={() => setTab(t.id)}
            className={cx('no-drag relative shrink-0 rounded-full px-3 py-1.5 text-[12px] transition-colors', tab === t.id ? 'text-fg' : 'text-muted hover:text-fg')}>
            {tab === t.id && <motion.span layoutId="akte-tab" className="absolute inset-0 rounded-full bg-raised hairline" transition={{ type: 'spring', stiffness: 500, damping: 40 }} />}
            <span className="relative">{t.label}</span>
          </button>
        ))}
      </div>
      <div className="max-h-[calc(100vh-260px)] min-h-[320px] overflow-y-auto px-6 py-5">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={tab} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.22, ease: EASE }}>
            {tab === 'ueberblick' && <Ueberblick fall={fall} sichtbar={sichtbar} />}
            {tab === 'anamnese' && (
              <>
                <Abschnitt titel="Anamnese"><Eintraege items={fall.akte.anamnese} sichtbar={sichtbar} /></Abschnitt>
                <Abschnitt titel="Vorerkrankungen"><Eintraege items={fall.akte.vorerkrankungen} sichtbar={sichtbar} /></Abschnitt>
              </>
            )}
            {tab === 'vital' && <Vitalkurve fall={fall} lauf={lauf} newsVerdeckt={newsVerdeckt} />}
            {tab === 'medikation' && <Medikation fall={fall} sichtbar={sichtbar} />}
            {tab === 'labor' && <Labor fall={fall} sichtbar={sichtbar} />}
            {tab === 'pflege' && <Pflege fall={fall} sichtbar={sichtbar} />}
          </motion.div>
        </AnimatePresence>
      </div>
    </aside>
  )
}

type Sichtbar = (q?: string) => boolean

function Abschnitt({ titel, children, warn }: { titel: string; children: ReactNode; warn?: boolean }) {
  return (
    <section className="mb-6 last:mb-0">
      <h3 className={cx('mb-2.5 flex items-center gap-2 text-[11px] uppercase tracking-[0.16em]', warn ? 'text-warn' : 'text-muted')}>{warn && <AlertTriangle size={12} />}{titel}</h3>
      {children}
    </section>
  )
}

function Verborgen({ n }: { n: number }) {
  if (!n) return null
  return (
    <p className="mt-2 flex items-center gap-2 text-[11.5px] text-faint">
      <Lock size={11} /> {n} {n === 1 ? 'Information' : 'Informationen'} noch nicht erhoben
    </p>
  )
}

function Eintraege({ items, sichtbar }: { items: { text: string; quelle?: string }[]; sichtbar: Sichtbar }) {
  const zeig = items.filter((x) => sichtbar(x.quelle))
  return (
    <>
      <ul className="space-y-2">
        {zeig.map((x) => (
          <motion.li key={x.text} initial={x.quelle ? { opacity: 0, backgroundColor: 'rgba(94,234,212,0.10)' } : false} animate={{ opacity: 1, backgroundColor: 'rgba(94,234,212,0)' }} transition={{ duration: 1.2 }}
            className="-mx-2 rounded-lg px-2 py-0.5 text-[13px] leading-relaxed text-fg/90">{x.text}</motion.li>
        ))}
      </ul>
      <Verborgen n={items.length - zeig.length} />
    </>
  )
}

function Ueberblick({ fall, sichtbar }: { fall: Fall; sichtbar: Sichtbar }) {
  const a = fall.akte
  const allergie = !a.allergien.every((x) => x.startsWith('keine'))
  return (
    <>
      <Abschnitt titel="Aufnahmegrund"><p className="text-[13px] leading-relaxed text-fg/90">{a.aufnahme}</p></Abschnitt>
      <Abschnitt titel="Aktuelle Beschwerden"><Eintraege items={a.beschwerden} sichtbar={sichtbar} /></Abschnitt>
      <Abschnitt titel="Allergien" warn={allergie}>
        <ul className="space-y-1">{a.allergien.map((x) => <li key={x} className={cx('text-[13px]', allergie ? 'text-warn' : 'text-fg/90')}>{x}</li>)}</ul>
      </Abschnitt>
    </>
  )
}

function Medikation({ fall, sichtbar }: { fall: Fall; sichtbar: Sichtbar }) {
  const m = fall.akte.medikation
  const zeig = m.filter((x) => sichtbar(x.quelle))
  return (
    <Abschnitt titel="Medikamentenplan (Information, ohne Dosierung)">
      <ul className="divide-y divide-line">
        {zeig.map((x) => (
          <li key={x.wirkstoff} className="py-2.5">
            <div className="text-[13.5px] text-fg">{x.wirkstoff}</div>
            <div className="text-[12px] text-muted">{x.gruppe}</div>
          </li>
        ))}
      </ul>
      <Verborgen n={m.length - zeig.length} />
      <p className="mt-3 text-[11.5px] leading-relaxed text-faint">Anordnung, Dosierung und Änderungen liegen beim ärztlichen Dienst.</p>
    </Abschnitt>
  )
}

function Labor({ fall, sichtbar }: { fall: Fall; sichtbar: Sichtbar }) {
  const l = fall.akte.labor
  const zeig = l.filter((x) => sichtbar(x.quelle))
  return (
    <Abschnitt titel={`Laborbefunde${fall.akte.laborZeit ? ` · ${fall.akte.laborZeit}` : ''}`}>
      {zeig.length > 0 && (
        <table className="w-full text-[12.5px]">
          <thead><tr className="text-left text-[11px] text-faint"><th className="pb-2 font-normal">Parameter</th><th className="pb-2 font-normal">Wert</th><th className="pb-2 font-normal">Referenz</th></tr></thead>
          <tbody className="divide-y divide-line">
            {zeig.map((x) => (
              <tr key={x.parameter}>
                <td className="py-2 text-fg/90">{x.parameter}</td>
                <td className={cx('num py-2', x.bewertung === 'hoch' || x.bewertung === 'niedrig' ? 'text-warn' : 'text-fg')}>
                  {x.wert} <span className="text-faint">{x.einheit}</span>{x.bewertung === 'hoch' ? ' ↑' : x.bewertung === 'niedrig' ? ' ↓' : ''}
                </td>
                <td className="num py-2 text-muted">{x.referenz ?? '–'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      <Verborgen n={l.length - zeig.length} />
      <p className="mt-3 text-[11.5px] leading-relaxed text-faint">Referenzbereiche sind laborabhängig; angegeben sind übliche Bereiche des fiktiven Hauslabors.</p>
    </Abschnitt>
  )
}

function Pflege({ fall, sichtbar }: { fall: Fall; sichtbar: Sichtbar }) {
  const pa = fall.akte.pflegeanamnese
  const zeig = pa.filter((x) => sichtbar(x.quelle))
  const b = fall.akte.berichte ?? []
  const bz = b.filter((x) => sichtbar(x.quelle))
  return (
    <>
      <Abschnitt titel="Pflegeanamnese und Befunde">
        <dl className="space-y-3">
          {zeig.map((x) => (
            <motion.div key={x.bereich + x.text} initial={x.quelle ? { opacity: 0 } : false} animate={{ opacity: 1 }} transition={{ duration: 0.6 }}>
              <dt className="text-[11.5px] text-muted">{x.bereich}</dt>
              <dd className="text-[13px] leading-relaxed text-fg/90">{x.text}</dd>
            </motion.div>
          ))}
        </dl>
        <Verborgen n={pa.length - zeig.length} />
      </Abschnitt>
      {b.length > 0 && (
        <Abschnitt titel="Pflegebericht und Bilanz">
          <ul className="space-y-2.5">
            {bz.map((x) => (
              <li key={x.zeit + x.text} className="grid grid-cols-[110px_minmax(0,1fr)] gap-3 text-[12.5px]">
                <span className="num text-muted">{x.zeit}</span><span className="leading-relaxed text-fg/90">{x.text}</span>
              </li>
            ))}
          </ul>
          <Verborgen n={b.length - bz.length} />
        </Abschnitt>
      )}
    </>
  )
}

/* ---------------- Vitalkurve als Tabelle ---------------- */

interface Zeile { zeit: string; werte: Werte; jetzt?: boolean; notiz?: string; vor?: boolean }

const SPALTEN: { key: keyof Werte; label: string; fmt: (w: Werte) => string }[] = [
  { key: 'af', label: 'AF', fmt: (w) => (w.af === null ? '–' : String(w.af)) },
  { key: 'spo2', label: 'SpO₂ %', fmt: (w) => (w.spo2 === null ? '–' : `${w.spo2}${w.o2 ? '*' : ''}`) },
  { key: 'sys', label: 'RR', fmt: (w) => (w.sys === null ? '–' : `${w.sys}/${w.dia ?? '–'}`) },
  { key: 'hf', label: 'HF', fmt: (w) => (w.hf === null ? '–' : String(w.hf)) },
  { key: 'temp', label: 'Temp °C', fmt: (w) => (w.temp === null ? '–' : dez(w.temp)) },
  { key: 'bewusstsein', label: 'ACVPU', fmt: (w) => w.bewusstsein }
]
const OPTIONAL: { key: keyof Werte; label: string; fmt: (w: Werte) => string }[] = [
  { key: 'etco2', label: 'etCO₂', fmt: (w) => (w.etco2 == null ? '–' : String(w.etco2)) },
  { key: 'bz', label: 'BZ', fmt: (w) => (w.bz == null ? '–' : String(w.bz)) },
  { key: 'schmerz', label: 'NRS', fmt: (w) => (w.schmerz == null ? '–' : String(w.schmerz)) },
  { key: 'rekap', label: 'Rekap', fmt: (w) => (w.rekap == null ? '–' : `${w.rekap} s`) },
  { key: 'gewicht', label: 'kg', fmt: (w) => (w.gewicht == null ? '–' : dez(w.gewicht)) }
]

export function Vitalkurve({ fall, lauf, newsVerdeckt }: { fall: Fall; lauf: Lauf; newsVerdeckt?: boolean }) {
  const zeilen: Zeile[] = useMemo(() => [
    ...fall.akte.vorwerte.map((v) => ({ zeit: v.zeit, werte: v.werte, notiz: v.notiz, vor: true })),
    ...lauf.messungen.map((m, i) => ({ zeit: uhrzeitPlus(fall.uhrzeit, m.minute), werte: m.werte, jetzt: i === lauf.messungen.length - 1, notiz: m.anlass }))
  ], [fall, lauf.messungen])
  const scroller = useRef<HTMLDivElement>(null)
  useEffect(() => { scroller.current?.scrollTo({ left: scroller.current.scrollWidth }) }, [zeilen.length])
  const optional = OPTIONAL.filter((s) => zeilen.some((z) => z.werte[s.key] !== undefined && z.werte[s.key] !== null))
  const spalten = [...SPALTEN, ...optional]
  return (
    <>
      <div ref={scroller} className="-mx-1 overflow-x-auto pb-1">
        <table className="text-[12px]">
          <thead>
            <tr>
              <th className="sticky left-0 z-10 bg-surface pb-2 pr-3 text-left text-[10.5px] font-normal uppercase tracking-[0.08em] text-faint">Zeit</th>
              {zeilen.map((z, i) => (
                <th key={i} title={z.notiz} className={cx('min-w-[64px] px-2 pb-2 text-right align-bottom text-[11px] font-normal leading-tight', z.jetzt ? 'text-accent' : 'text-muted')}>
                  <span className="num block whitespace-pre-line">{z.zeit.replace(/ (\d\d:\d\d)$/, '\n$1')}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {spalten.map((s2) => (
              <tr key={s2.key}>
                <td className="sticky left-0 z-10 bg-surface py-1.5 pr-3 text-[11.5px] text-muted">{s2.label}</td>
                {zeilen.map((z, i) => <td key={i} className={cx('num px-2 py-1.5 text-right', z.jetzt ? 'bg-accent-dim/50 text-fg' : 'text-fg/85')}>{s2.fmt(z.werte)}</td>)}
              </tr>
            ))}
            {fall.news2 && (
              <tr>
                <td className="sticky left-0 z-10 bg-surface py-1.5 pr-3 text-[11.5px] text-muted">NEWS2</td>
                {zeilen.map((z, i) => <td key={i} className={cx('num px-2 py-1.5 text-right font-medium', z.jetzt ? 'bg-accent-dim/50 text-fg' : 'text-fg/85')}>{newsVerdeckt && !z.vor ? '?' : news2(z.werte).gesamt}</td>)}
              </tr>
            )}
          </tbody>
        </table>
      </div>
      {lauf.messungen.length === 0 && <p className="mt-3 flex items-center gap-2 text-[11.5px] text-faint"><Lock size={11} /> In dieser Schicht noch nicht gemessen.</p>}
      <div className="mt-4 space-y-1 text-[11.5px] leading-relaxed text-faint">
        <p>AF Atemfrequenz/min · * mit Sauerstoff · RR mmHg · HF/min · ACVPU ({Object.entries(BEWUSSTSEIN_LABEL).map(([k2, v]) => `${k2} ${v.replace(/ \(.\)$/, '')}`).join(', ')})</p>
        {fall.normen && <p>Altersnormen: AF {fall.normen.af}, HF {fall.normen.hf} ({fall.normen.quelle}). NEWS2 ist für Kinder nicht vorgesehen.</p>}
      </div>
    </>
  )
}
