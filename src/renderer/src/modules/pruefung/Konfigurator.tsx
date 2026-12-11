// Prüfungskonfigurator: Form, Kompetenzbereiche, Anzahl, Zeitlimit, Schwierigkeit.
import { useMemo, useState } from 'react'
import { Play } from 'lucide-react'
import { Button, Panel, Segmented, cx } from '../../design/ui'
import {
  FORMEN, HERKUNFT_LABEL, KBS, KOMPETENZBEREICHE, ROEMISCH, SCHWIERIGKEIT_LABEL, empfohleneMinuten, erzeugePruefung, kandidaten,
  type Herkunft, type Kb, type Konfiguration
} from '../../content/pruefung'
import { Kopf } from './parts'
import { usePruefung } from './store'

const ANZAHLEN = [5, 10, 15, 20, 30] as const
const ZEITEN = [0, 15, 30, 60, 120] as const

export default function Konfigurator({ start, zurueck, onStart }: { start: Konfiguration; zurueck: () => void; onStart: (k: Konfiguration) => void }) {
  const pool = usePruefung((s) => s.pool)
  const krank = usePruefung((s) => s.krankheitslehre)
  const [k, setK] = useState<Konfiguration>(start)
  const passend = useMemo(() => kandidaten(pool, k), [pool, k])
  const vorschau = useMemo(() => erzeugePruefung(pool, { ...k, seed: 1 }), [pool, k])
  const herkunft = useMemo(() => {
    const m = new Map<Herkunft, number>()
    passend.forEach((a) => m.set(a.herkunft, (m.get(a.herkunft) ?? 0) + 1))
    return [...m.entries()].sort((a, b) => b[1] - a[1])
  }, [passend])
  const toggleKb = (kb: Kb): void => setK((x) => ({ ...x, kbs: x.kbs.includes(kb) ? (x.kbs.length > 1 ? x.kbs.filter((y) => y !== kb) : x.kbs) : [...x.kbs, kb].sort() }))
  const empf = Math.ceil(empfohleneMinuten(vorschau) / 5) * 5

  return (
    <>
      <Kopf zurueck={zurueck} eyebrow="Prüfungskonfigurator" titel="Eigene Prüfung zusammenstellen"
        text="Wähle Form, Kompetenzbereiche, Umfang und Zeit. Während der Prüfung gibt es keine Hilfen und keine Rückmeldung – die Auswertung folgt nach der Abgabe." />
      <div className="grid grid-cols-12 gap-4">
        <div className="col-span-8 space-y-4 max-xl:col-span-12">
          <Panel title="Prüfungsform">
            <div className="grid grid-cols-2 gap-2">
              {FORMEN.map((f) => (
                <button key={f.id} onClick={() => setK({ ...k, form: f.id })}
                  className={cx('no-drag rounded-2xl px-5 py-4 text-left transition-colors hairline', k.form === f.id ? 'border-accent/50 bg-accent-dim' : 'hover:border-line-strong hover:bg-raised')}>
                  <div className={cx('text-[14px] font-medium', k.form === f.id ? 'text-accent' : 'text-fg')}>{f.label}</div>
                  <div className="mt-0.5 text-[12px] leading-snug text-muted">{f.text}</div>
                </button>
              ))}
            </div>
          </Panel>
          <Panel title="Kompetenzbereiche (PflAPrV Anlage 2)">
            <div className="space-y-1.5">
              {KBS.map((kb) => {
                const an = k.kbs.includes(kb)
                return (
                  <button key={kb} onClick={() => toggleKb(kb)} aria-pressed={an}
                    className={cx('no-drag flex w-full items-center gap-4 rounded-xl px-4 py-3 text-left transition-colors hairline', an ? 'border-line-strong bg-raised' : 'opacity-60 hover:opacity-100')}>
                    <span className={cx('font-serif text-[22px] w-8', an ? 'text-accent' : 'text-faint')}>{ROEMISCH[kb]}</span>
                    <span className="flex-1 text-[13px] leading-snug text-fg">{KOMPETENZBEREICHE[kb].titel}</span>
                    <span className="num text-[11.5px] text-faint">{pool.filter((a) => a.kb.includes(kb) && kandidaten([a], { ...k, kbs: [kb] }).length).length}</span>
                  </button>
                )
              })}
            </div>
          </Panel>
        </div>
        <div className="col-span-4 space-y-4 max-xl:col-span-12">
          <Panel title="Umfang">
            <div className="space-y-6">
              <Feld label="Anzahl Aufgaben"><Segmented size="sm" value={String(k.anzahl)} onChange={(v) => setK({ ...k, anzahl: Number(v) })} options={ANZAHLEN.map((n) => ({ value: String(n), label: String(n) }))} /></Feld>
              <Feld label="Zeitlimit" hint={`empfohlen für diese Auswahl: etwa ${empf} Min.`}>
                <Segmented size="sm" value={String(k.zeitMin ?? 0)} onChange={(v) => setK({ ...k, zeitMin: Number(v) || null })} options={ZEITEN.map((n) => ({ value: String(n), label: n ? `${n}′` : 'ohne' }))} />
              </Feld>
              <Feld label="Schwierigkeit">
                <Segmented size="sm" value={String(k.schwierigkeit)} onChange={(v) => setK({ ...k, schwierigkeit: Number(v) as Konfiguration['schwierigkeit'] })}
                  options={[{ value: '0', label: 'gemischt' }, ...([1, 2, 3] as const).map((s) => ({ value: String(s), label: SCHWIERIGKEIT_LABEL[s] }))]} />
              </Feld>
            </div>
          </Panel>
          <Panel title="Fragenpool">
            <div className="flex items-baseline gap-2"><span className="num text-[28px] text-fg">{passend.length}</span><span className="text-[13px] text-muted">passende Aufgaben</span></div>
            {passend.length < k.anzahl && <p className="mt-2 text-[12px] text-warn">Der Pool reicht für {vorschau.length} Aufgaben{k.schwierigkeit ? ' (andere Schwierigkeitsstufen werden ergänzt)' : ''}.</p>}
            <ul className="mt-4 space-y-1 text-[12.5px] text-muted">
              {herkunft.map(([h, n]) => <li key={h} className="flex justify-between"><span>{HERKUNFT_LABEL[h]}</span><span className="num text-faint">{n}</span></li>)}
            </ul>
            {!krank && <p className="mt-3 text-[11.5px] leading-relaxed text-faint">Fragen der Krankheitslehre werden automatisch ergänzt, sobald das Modul Inhalte bereitstellt.</p>}
          </Panel>
          <Button variant="primary" size="lg" className="w-full" icon={<Play size={16} />} disabled={!vorschau.length}
            onClick={() => onStart({ ...k, seed: Math.floor(Math.random() * 2 ** 31) })}>Prüfung starten</Button>
        </div>
      </div>
    </>
  )
}

function Feld({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="mb-2 text-[12.5px] text-muted">{label}</div>
      {children}
      {hint && <div className="mt-2 text-[11.5px] text-faint">{hint}</div>}
    </div>
  )
}
