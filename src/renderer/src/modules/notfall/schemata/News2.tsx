import { useMemo, useState, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { RotateCcw } from 'lucide-react'
import { Button, Segmented, Toggle, cx } from '../../../design/ui'
import { logAnswer } from '../../../lib/activity'
import {
  ACVPU_LABEL, NEWS2_FAELLE, NEWS2_HINWEISE, NEWS2_RISIKO_LABEL, NEWS2_TABELLE, news2,
  type Acvpu, type News2Eingabe, type News2Param, type News2Risiko
} from '../../../content/notfall'
import { EASE, Rueckmeldung, Schritte, Wahl, mische, zufallsSaat } from '../trainer/parts'

const PUNKT_FARBE = ['bg-transparent', 'bg-warn/15 text-warn', 'bg-[#ff8a3d]/20 text-[#ffa060]', 'bg-err/20 text-err']
const RISIKO_FARBE: Record<News2Risiko | 'null', string> = { null: 'text-ok', niedrig: 'text-ok', 'niedrig-mittel': 'text-warn', mittel: 'text-[#ffa060]', hoch: 'text-err' }

export function News2Rechner() {
  const [e, setE] = useState<News2Eingabe>({ af: 16, spo2: 97, skala: 1, sauerstoff: false, sys: 124, puls: 78, bewusstsein: 'A', temp: 36.8 })
  const r = news2(e)
  const set = (p: Partial<News2Eingabe>): void => setE({ ...e, ...p })
  const zeile = (k: News2Param, label: string, eingabe: ReactNode) => (
    <div className="grid grid-cols-[150px_minmax(0,1fr)_44px] items-center gap-4 border-b border-line py-3 last:border-b-0">
      <span className="text-[13px] text-muted">{label}</span>
      <div className="min-w-0">{eingabe}</div>
      <span className={cx('num grid h-8 w-11 place-items-center rounded-lg text-[15px]', PUNKT_FARBE[r.punkte[k]] || 'text-faint', r.punkte[k] === 0 && 'text-faint hairline')}>{r.punkte[k]}</span>
    </div>
  )
  const zahl = (wert: number, min: number, max: number, schritt: number, onChange: (v: number) => void, einheit: string, label: string) => (
    <div className="flex items-center gap-4">
      <input type="range" min={min} max={max} step={schritt} value={wert} onChange={(x) => onChange(Number(x.target.value))} aria-label={label} className="w-full" style={{ accentColor: 'var(--color-accent)' }} />
      <span className="num w-24 shrink-0 text-right text-[14px] text-fg">{schritt < 1 ? wert.toFixed(1).replace('.', ',') : wert} <span className="text-[11px] text-faint">{einheit}</span></span>
    </div>
  )
  const stufe = r.summe === 0 ? 'null' : r.risiko

  return (
    <div className="grid grid-cols-[minmax(0,1fr)_340px] gap-6 max-xl:grid-cols-1">
      <div className="rounded-2xl bg-surface px-6 py-2 hairline">
        {zeile('af', 'Atemfrequenz', zahl(e.af, 4, 40, 1, (af) => set({ af }), '/min', 'Atemfrequenz'))}
        {zeile('spo2', 'SpO₂', (
          <div className="space-y-2">
            {zahl(e.spo2, 75, 100, 1, (spo2) => set({ spo2 }), '%', 'Sauerstoffsättigung')}
            <Segmented size="sm" value={String(e.skala) as '1' | '2'} onChange={(v) => set({ skala: Number(v) as 1 | 2 })}
              options={[{ value: '1', label: 'Skala 1' }, { value: '2', label: 'Skala 2 (Ziel 88–92 %)' }]} />
          </div>
        ))}
        {zeile('sauerstoff', 'Sauerstoffgabe', <Toggle checked={e.sauerstoff} onChange={(sauerstoff) => set({ sauerstoff })} label="Sauerstoffgabe" />)}
        {zeile('sys', 'RR systolisch', zahl(e.sys, 60, 240, 1, (sys) => set({ sys }), 'mmHg', 'systolischer Blutdruck'))}
        {zeile('puls', 'Puls', zahl(e.puls, 30, 170, 1, (puls) => set({ puls }), '/min', 'Puls'))}
        {zeile('bewusstsein', 'Bewusstsein', (
          <div className="flex flex-wrap gap-1.5">
            {(Object.keys(ACVPU_LABEL) as Acvpu[]).map((k) => (
              <button key={k} onClick={() => set({ bewusstsein: k })} title={ACVPU_LABEL[k]}
                className={cx('no-drag h-8 min-w-8 rounded-lg px-2.5 text-[13px] font-medium transition-colors hairline', e.bewusstsein === k ? 'border-accent/50 bg-accent-dim text-accent' : 'text-muted hover:text-fg')}>{k}</button>
            ))}
            <span className="ml-2 self-center text-[12px] text-faint">{ACVPU_LABEL[e.bewusstsein]}</span>
          </div>
        ))}
        {zeile('temp', 'Temperatur', zahl(e.temp, 33, 41, 0.1, (temp) => set({ temp: Math.round(temp * 10) / 10 }), '°C', 'Temperatur'))}
      </div>

      <aside className="self-start rounded-2xl bg-surface p-6 hairline xl:sticky xl:top-0">
        <div className="text-[12px] text-muted">NEWS2-Summe</div>
        <div className={cx('num mt-1 text-[72px] font-light leading-none', RISIKO_FARBE[stufe])}>{r.summe}</div>
        <div className="mt-3 text-[13px] text-fg">Klinisches Risiko: <span className={RISIKO_FARBE[stufe]}>{r.summe === 0 ? 'niedrig' : NEWS2_RISIKO_LABEL[r.risiko]}</span></div>
        {r.einzel3 && r.summe < 5 && <div className="mt-1 text-[12.5px] text-warn">Einzelparameter mit 3 Punkten („red score“)</div>}
        <p className="mt-4 text-[13.5px] leading-relaxed text-muted">{r.reaktion}</p>
        <div className="mt-4 border-t border-line pt-4 text-[12.5px] text-muted">Überwachung: <span className="text-fg">{r.ueberwachung}</span></div>
      </aside>
    </div>
  )
}

/** Visuelle Lernkarte: Bewertungstabelle */
export function News2Tabelle() {
  return (
    <div className="overflow-hidden rounded-2xl hairline">
      {NEWS2_TABELLE.map((z) => (
        <div key={z.param} className="grid grid-cols-[170px_minmax(0,1fr)] border-b border-line last:border-b-0">
          <div className="bg-surface px-4 py-2.5 text-[12.5px] text-muted">{z.param}</div>
          <div className="flex">
            {z.zellen.map((c, i) => (
              <div key={i} className={cx('flex flex-1 items-center justify-between gap-2 border-l border-line px-3 py-2.5 text-[12.5px]', PUNKT_FARBE[c.p], c.p === 0 && 'text-fg')}>
                <span className="num">{c.text}</span>
                <span className="num text-[11px] opacity-70">{c.p}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

export function News2Hinweise() {
  return (
    <ul className="space-y-1.5 text-[13px] leading-relaxed text-muted">
      {NEWS2_HINWEISE.map((h, i) => <li key={i} className="flex gap-2"><span className="text-faint">·</span>{h}</li>)}
    </ul>
  )
}

/** Übungsfälle: Summe und Risikostufe bestimmen */
export function News2Quiz() {
  const [saat, setSaat] = useState(zufallsSaat)
  const folge = useMemo(() => mische(NEWS2_FAELLE, saat), [saat])
  const [i, setI] = useState(0)
  const [wahl, setWahl] = useState<News2Risiko | 'null' | null>(null)
  const [punkte, setPunkte] = useState(0)
  const fertig = i >= folge.length
  const f = folge[i]
  const r = f ? news2(f.e) : null
  const loesung: News2Risiko | 'null' = r ? (r.summe === 0 ? 'null' : r.risiko) : 'null'
  const optionen: { v: News2Risiko | 'null'; label: string }[] = [
    { v: 'null', label: '0 Punkte' }, { v: 'niedrig', label: 'niedrig (1–4)' }, { v: 'niedrig-mittel', label: 'niedrig–mittel (Einzelwert 3)' },
    { v: 'mittel', label: 'mittel (5–6)' }, { v: 'hoch', label: 'hoch (≥ 7)' }
  ]
  const waehle = (v: News2Risiko | 'null'): void => {
    if (wahl) return
    setWahl(v)
    if (v === loesung) setPunkte((p) => p + 1)
    logAnswer('notfall', `schemata.news2.${f.id}`, v === loesung, 'notfall.schemata')
  }
  const NAMEN: Record<News2Param, string> = { af: 'AF', spo2: 'SpO₂', sauerstoff: 'O₂', sys: 'RR', puls: 'Puls', bewusstsein: 'ACVPU', temp: 'Temp' }

  return (
    <aside className="rounded-[var(--radius-card)] bg-surface p-7 hairline">
      <div className="mb-5 flex items-center justify-between">
        <span className="text-[13px] font-medium text-muted">Übungsfälle (fiktiv)</span>
        <Schritte n={folge.length} i={Math.min(i, folge.length - 1)} erledigt={(k) => k < i} />
      </div>
      {!fertig && r ? (
        <AnimatePresence mode="wait">
          <motion.div key={f.id} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }} transition={{ duration: 0.28, ease: EASE }}>
            <p className="min-h-[88px] text-[15px] leading-relaxed text-fg">{f.text}</p>
            <div className="mb-3 mt-4 text-[12px] text-muted">Welche Risikostufe ergibt sich?</div>
            <div className="space-y-1.5">
              {optionen.map((o) => <Wahl key={o.v} status={!wahl ? 'offen' : o.v === loesung ? 'ok' : o.v === wahl ? 'falsch' : 'aus'} onClick={() => waehle(o.v)}>{o.label}</Wahl>)}
            </div>
            {wahl && (
              <div className="mt-5 space-y-4">
                <Rueckmeldung richtig={wahl === loesung} titel={`NEWS2 = ${r.summe}`}>
                  <span className="num">{(Object.keys(r.punkte) as News2Param[]).map((k) => `${NAMEN[k]} ${r.punkte[k]}`).join(' · ')}</span>
                  <div className="mt-2">{r.reaktion}</div>
                </Rueckmeldung>
                <Button variant="primary" onClick={() => { setWahl(null); setI(i + 1) }}>Weiter</Button>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      ) : (
        <div className="space-y-5">
          <div className="num text-[44px] font-light text-fg">{punkte}<span className="text-faint">/{folge.length}</span></div>
          <Button icon={<RotateCcw size={14} />} onClick={() => { setSaat(zufallsSaat()); setI(0); setPunkte(0); setWahl(null) }}>Noch einmal</Button>
        </div>
      )}
    </aside>
  )
}
