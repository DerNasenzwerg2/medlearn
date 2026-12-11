// Einheit „Säure-Basen-Haushalt“: Pufferanimation und interaktive Einordnung (pCO₂/HCO₃⁻ verändern).
import { useState } from 'react'
import { cx } from '../../../design/ui'
import { NORM, SAEURE_BASEN, SB_BEISPIELE, einordnen, ph } from '../../../content/physiologie'
import { Einheitsrahmen, smooth } from '../parts'
import type { Wiedergabe } from '../player'
import { AnimationsBlock, Feld } from './rahmen'

const AKZ = 'var(--color-accent)'

function Molekuel({ x, y, text, farbe = '#ededee', o = 1 }: { x: number; y: number; text: string; farbe?: string; o?: number }) {
  return (
    <g opacity={o}>
      <rect x={x - 26} y={y - 12} width={52} height={24} rx={12} fill="rgba(0,0,0,0.6)" stroke={farbe} strokeWidth={1.2} />
      <text x={x} y={y + 4} textAnchor="middle" fontSize={11} fill={farbe}>{text}</text>
    </g>
  )
}

function Puffer({ w }: { w: Wiedergabe }) {
  const { i, u } = w
  const s = smooth(u)
  return (
    <svg viewBox="0 0 640 300" className="mx-auto block w-full max-w-[760px]" role="img" aria-label="Bikarbonatpuffer mit Lunge und Niere">
      <text x={20} y={28} fontSize={11} fill="var(--color-muted)">Blut</text>
      <text x={20} y={46} fontSize={13} fill="var(--color-fg)" fontFamily="var(--font-mono)">H⁺ + HCO₃⁻ ⇌ H₂CO₃ ⇌ CO₂ + H₂O</text>
      <rect x={20} y={70} width={400} height={200} rx={20} fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.12)" />
      <rect x={450} y={40} width={170} height={100} rx={20} fill="rgba(255,255,255,0.03)" stroke={i === 2 ? AKZ : 'rgba(255,255,255,0.12)'} />
      <text x={535} y={62} textAnchor="middle" fontSize={11.5} fill="var(--color-fg)">Lunge</text>
      <text x={535} y={78} textAnchor="middle" fontSize={9.5} fill="var(--color-muted)">Minuten</text>
      <rect x={450} y={170} width={170} height={100} rx={20} fill="rgba(255,255,255,0.03)" stroke={i === 3 ? AKZ : 'rgba(255,255,255,0.12)'} />
      <text x={535} y={192} textAnchor="middle" fontSize={11.5} fill="var(--color-fg)">Niere</text>
      <text x={535} y={208} textAnchor="middle" fontSize={9.5} fill="var(--color-muted)">Stunden bis Tage</text>

      {/* Phase 0: H⁺ entsteht */}
      <Molekuel x={90} y={120} text="H⁺" farbe="var(--color-warn)" o={i === 0 ? s : i === 1 ? 1 - s : 0} />
      <Molekuel x={90 + 0} y={200} text="HCO₃⁻" farbe={AKZ} o={i === 0 ? 1 : i === 1 ? 1 - s : 0} />
      {/* Phase 1: Pufferung */}
      <Molekuel x={220} y={160} text="H₂CO₃" o={i === 1 ? (s < 0.6 ? s / 0.6 : 1 - (s - 0.6) / 0.4) : 0} />
      <Molekuel x={340} y={120 - (i === 2 ? s * 0 : 0)} text="CO₂" o={i === 1 ? Math.max(0, (s - 0.6) / 0.4) : i === 2 ? 1 - s * 0.2 : 0} />
      <Molekuel x={340} y={210} text="H₂O" o={i === 1 ? Math.max(0, (s - 0.6) / 0.4) : i >= 2 ? 0.6 : 0} />
      {/* Phase 2: CO₂ wird abgeatmet */}
      {i === 2 && <Molekuel x={340 + 195 * s} y={120 - 20 * s} text="CO₂" o={s} />}
      {i === 2 && <path d={`M 560 110 l 0 -${30 * s}`} stroke={AKZ} strokeWidth={2} />}
      {/* Phase 3: Niere */}
      {i === 3 && <Molekuel x={535} y={230 + 30 * s} text="H⁺" farbe="var(--color-warn)" o={1 - s * 0.5} />}
      {i === 3 && <Molekuel x={535 - 300 * s} y={240 - 40 * s} text="HCO₃⁻" farbe={AKZ} o={s} />}
      {i === 3 && <text x={600} y={292} textAnchor="end" fontSize={9.5} fill="var(--color-faint)">H⁺ mit dem Urin</text>}
    </svg>
  )
}

function Rechner() {
  const [pco2, setPco2] = useState(40)
  const [hco3, setHco3] = useState(24)
  const [beispiel, setBeispiel] = useState<string>('normal')
  const e = einordnen(pco2, hco3)
  const p = ph(pco2, hco3)
  const PH_MIN = 7.0, PH_MAX = 7.7
  const pos = (v: number): number => ((Math.max(PH_MIN, Math.min(PH_MAX, v)) - PH_MIN) / (PH_MAX - PH_MIN)) * 100
  const bsp = SB_BEISPIELE.find((b) => b.id === beispiel)
  const pfeil = (v: number, min: number, max: number): string => (v > max ? '↑' : v < min ? '↓' : '→')
  return (
    <section className="mt-12 rounded-[var(--radius-card)] bg-surface p-7 hairline">
      <div className="mb-1 text-[11px] font-medium uppercase tracking-[0.18em] text-muted">Blutgasanalyse einordnen</div>
      <p className="mb-6 max-w-3xl text-[13px] text-muted">Verändere pCO₂ und Bikarbonat – der pH ergibt sich aus der Henderson-Hasselbalch-Gleichung. Die Beispiele sind fiktiv.</p>
      <div className="mb-6 flex flex-wrap gap-2">
        {SB_BEISPIELE.map((b) => (
          <button key={b.id} onClick={() => { setPco2(b.pco2); setHco3(b.hco3); setBeispiel(b.id) }}
            className={cx('no-drag rounded-full px-3.5 py-1.5 text-[12.5px] transition-colors hairline', beispiel === b.id ? 'bg-fg text-ink' : 'text-muted hover:border-line-strong hover:text-fg')}>{b.titel}</button>
        ))}
      </div>
      <div className="grid grid-cols-12 gap-8">
        <div className="col-span-5 space-y-6 max-xl:col-span-12">
          <Regler label="pCO₂" einheit="mmHg" wert={pco2} min={20} max={80} step={1} norm={[NORM.pco2Min, NORM.pco2Max]} onChange={(v) => { setPco2(v); setBeispiel('') }} hinweis="Lunge – respiratorisch" />
          <Regler label="HCO₃⁻" einheit="mmol/l" wert={hco3} min={8} max={40} step={1} norm={[NORM.hco3Min, NORM.hco3Max]} onChange={(v) => { setHco3(v); setBeispiel('') }} hinweis="Stoffwechsel, Niere – metabolisch" />
          {bsp && <p className="rounded-xl bg-raised/60 px-4 py-3 text-[12.5px] leading-relaxed text-muted hairline">{bsp.kontext}</p>}
        </div>
        <div className="col-span-7 max-xl:col-span-12">
          <div className="flex items-baseline gap-3">
            <span className="text-[12px] text-muted">pH</span>
            <span className={cx('num text-[52px] font-light leading-none', e.richtung === 'normal' ? 'text-fg' : p < NORM.phMin || p > NORM.phMax ? 'text-warn' : 'text-fg')}>{p.toFixed(2).replace('.', ',')}</span>
          </div>
          <div className="relative mt-4 h-8">
            <div className="absolute inset-x-0 top-3 h-1.5 rounded-full bg-line-strong" />
            <div className="absolute top-3 h-1.5 rounded-full bg-ok/60" style={{ left: `${pos(NORM.phMin)}%`, width: `${pos(NORM.phMax) - pos(NORM.phMin)}%` }} />
            <div className="absolute top-0 h-7 w-[3px] -translate-x-1/2 rounded-full bg-fg transition-[left] duration-200" style={{ left: `${pos(p)}%` }} />
            <div className="num absolute top-5 flex w-full justify-between pt-1 text-[10.5px] text-faint"><span>7,0 Azidose</span><span>7,35–7,45</span><span>Alkalose 7,7</span></div>
          </div>
          <div className="mt-8 rounded-2xl bg-raised/60 p-5 hairline">
            <div className="font-serif text-[26px] leading-tight text-fg">{e.text}</div>
            <ol className="mt-4 space-y-2 text-[13px] text-muted">
              <li><span className="num mr-2 text-faint">1</span>pH {p.toFixed(2).replace('.', ',')} → {p < NORM.phMin ? 'Azidose' : p > NORM.phMax ? 'Alkalose' : 'im Normbereich'}{p >= NORM.phMin && p <= NORM.phMax && e.richtung !== 'normal' ? ` (Tendenz ${e.richtung === 'azidose' ? 'sauer' : 'basisch'}, Seite von 7,40)` : ''}</li>
              <li><span className="num mr-2 text-faint">2</span>pCO₂ {pco2} mmHg {pfeil(pco2, NORM.pco2Min, NORM.pco2Max)} · HCO₃⁻ {hco3} mmol/l {pfeil(hco3, NORM.hco3Min, NORM.hco3Max)}</li>
              <li><span className="num mr-2 text-faint">3</span>{e.ursache === null ? 'Keine eindeutige Ursache aus diesen zwei Werten.' : e.ursache === 'gemischt' ? 'Beide Werte verschieben den pH in dieselbe Richtung.' : `Der ${e.ursache === 'respiratorisch' ? 'pCO₂' : 'HCO₃⁻-Wert'} erklärt die Richtung → ${e.ursache}. ${e.kompensation === 'keine' ? 'Der andere Wert ist normal: keine Kompensation.' : 'Der andere Wert bewegt sich mit: Kompensation.'}`}</li>
            </ol>
          </div>
          <p className="mt-3 text-[11.5px] text-faint">Vereinfachtes Lernschema. Die Beurteilung echter Blutgase gehört in ärztliche Hand und berücksichtigt weitere Werte (z. B. pO₂, Base Excess, Laktat, Anionenlücke).</p>
        </div>
      </div>
    </section>
  )
}

function Regler({ label, einheit, wert, min, max, step, norm, onChange, hinweis }: { label: string; einheit: string; wert: number; min: number; max: number; step: number; norm: [number, number]; onChange: (v: number) => void; hinweis: string }) {
  const pos = (v: number): number => ((v - min) / (max - min)) * 100
  return (
    <div>
      <div className="flex items-baseline justify-between">
        <span className="text-[13px] text-fg">{label} <span className="text-[11px] text-faint">{hinweis}</span></span>
        <span><span className={cx('num text-[22px]', wert < norm[0] || wert > norm[1] ? 'text-warn' : 'text-fg')}>{wert}</span> <span className="text-[11px] text-faint">{einheit}</span></span>
      </div>
      <div className="relative mt-2">
        <div className="pointer-events-none absolute top-[9px] h-1.5 rounded-full bg-ok/30" style={{ left: `${pos(norm[0])}%`, width: `${pos(norm[1]) - pos(norm[0])}%` }} />
        <input type="range" min={min} max={max} step={step} value={wert} onChange={(e) => onChange(Number(e.target.value))} aria-label={label} className="no-drag relative w-full accent-[var(--color-accent)]" />
      </div>
      <div className="num flex justify-between text-[10.5px] text-faint"><span>{min}</span><span>Norm {norm[0]}–{norm[1]}</span><span>{max}</span></div>
    </div>
  )
}

export default function SaeureBasen() {
  return (
    <Einheitsrahmen einheit={SAEURE_BASEN}>
      <AnimationsBlock phasen={SAEURE_BASEN.phasen} titel="Bikarbonatpuffer, Lunge und Niere" szene={(w) => <Puffer w={w} />}
        seite={() => (
          <Feld titel="Normwerte arteriell">
            {SAEURE_BASEN.karte.werte?.map((x) => (
              <div key={x.label} className="flex items-baseline justify-between border-b border-line py-2 last:border-0">
                <span className="text-[12.5px] text-muted">{x.label}</span>
                <span><span className="num text-[15px] text-fg">{x.wert}</span> <span className="text-[11px] text-faint">{x.einheit}</span></span>
              </div>
            ))}
          </Feld>
        )} />
      <Rechner />
    </Einheitsrahmen>
  )
}
