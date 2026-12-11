// Einheit „Aktionspotenzial“: Membranpotenzial-Kurve, Na⁺-/K⁺-Kanäle, Refraktärzeiten und Reizversuch.
import { useState } from 'react'
import { Button, cx } from '../../../design/ui'
import { AKTIONSPOTENZIAL, AP_WERTE as AP } from '../../../content/physiologie'
import { smooth, useBreite } from '../parts'
import type { Wiedergabe } from '../player'
import { AP_ENDE, AP_ZEIT, REFRAKTAER, potenzial } from '../modelle'
import { AnimEinheit, Feld } from './rahmen'

const msAus = (w: Wiedergabe): number => { const [a, b] = AP_ZEIT[w.i]; return a + (b - a) * w.u }

function Kurve({ ms, breite }: { ms: number; breite: number }) {
  const H = 290, L = 44, R = 12, top = 14, h = 220
  const X = (t: number): number => L + (t / AP_ENDE) * (breite - L - R)
  const Y = (mv: number): number => top + h - ((mv + 95) / 135) * h
  let p = ''
  for (let k = 0; k <= 300; k++) { const t = (k / 300) * AP_ENDE; p += `${k ? 'L' : 'M'}${X(t).toFixed(1)} ${Y(potenzial(t)).toFixed(1)}` }
  let vorbei = ''
  for (let k = 0; k <= 300; k++) { const t = (k / 300) * ms; vorbei += `${k ? 'L' : 'M'}${X(t).toFixed(1)} ${Y(potenzial(t)).toFixed(1)}` }
  return (
    <svg width={breite} height={H}>
      <rect x={X(REFRAKTAER.absolut[0])} width={X(REFRAKTAER.absolut[1]) - X(REFRAKTAER.absolut[0])} y={top} height={h} fill="rgba(255,92,92,0.07)" />
      <rect x={X(REFRAKTAER.relativ[0])} width={X(REFRAKTAER.relativ[1]) - X(REFRAKTAER.relativ[0])} y={top} height={h} fill="rgba(245,165,36,0.06)" />
      <text x={(X(REFRAKTAER.absolut[0]) + X(REFRAKTAER.absolut[1])) / 2} y={top + h + 14} textAnchor="middle" fontSize={9.5} fill="var(--color-err)" opacity={0.8}>absolut refraktär</text>
      <text x={(X(REFRAKTAER.relativ[0]) + X(REFRAKTAER.relativ[1])) / 2} y={top + h + 27} textAnchor="middle" fontSize={9.5} fill="var(--color-warn)" opacity={0.8}>relativ refraktär</text>
      {[AP.overshoot, 0, AP.schwelle, AP.ruhe, AP.hyperpolarisation].map((v) => (
        <g key={v}>
          <line x1={L} x2={breite - R} y1={Y(v)} y2={Y(v)} stroke={v === AP.schwelle ? 'rgba(94,234,212,0.3)' : 'rgba(255,255,255,0.06)'} strokeDasharray={v === AP.schwelle ? '4 4' : undefined} />
          <text x={L - 6} y={Y(v) + 3.5} textAnchor="end" fontSize={9.5} fill="var(--color-faint)" fontFamily="var(--font-mono)">{v > 0 ? `+${v}` : v}</text>
        </g>
      ))}
      <text x={breite - R} y={Y(AP.schwelle) - 4} textAnchor="end" fontSize={9.5} fill="var(--color-accent)">Schwelle</text>
      <text x={breite - R} y={Y(0) - 4} textAnchor="end" fontSize={9.5} fill="var(--color-faint)">0 mV</text>
      <path d={p} fill="none" stroke="rgba(237,237,238,0.25)" strokeWidth={1.6} />
      <path d={vorbei} fill="none" stroke="#ededee" strokeWidth={2} />
      <circle cx={X(ms)} cy={Y(potenzial(ms))} r={4} fill="var(--color-accent)" />
      <text x={L} y={top - 2} fontSize={10} fill="var(--color-muted)">Membranpotenzial <tspan fill="var(--color-faint)">mV</tspan></text>
      <text x={breite - R} y={H - 2} textAnchor="end" fontSize={9.5} fill="var(--color-faint)" fontFamily="var(--font-mono)">{ms.toFixed(1).replace('.', ',')} ms</text>
    </svg>
  )
}

type Kanal = 'zu' | 'offen' | 'inaktiv'
function kanaele(ms: number): { na: Kanal; k: Kanal } {
  const na: Kanal = ms >= 1.4 && ms < 1.85 ? 'offen' : ms >= 1.85 && ms < 2.6 ? 'inaktiv' : 'zu'
  const k: Kanal = ms >= 1.75 && ms < 3.3 ? 'offen' : 'zu'
  return { na, k }
}

function Membran({ ms, t }: { ms: number; t: number }) {
  const { na, k } = kanaele(ms)
  const v = potenzial(ms)
  const innenPositiv = v > 0
  const kanal = (x: number, zustand: Kanal, name: string) => (
    <g transform={`translate(${x} 0)`}>
      <rect x={-22} y={92} width={16} height={56} rx={6} fill="rgba(237,237,238,0.55)" />
      <rect x={6} y={92} width={16} height={56} rx={6} fill="rgba(237,237,238,0.55)" />
      {zustand === 'zu' && <rect x={-7} y={112} width={14} height={16} rx={3} fill="rgba(237,237,238,0.55)" />}
      {zustand === 'inaktiv' && <circle cx={0} cy={150} r={8} fill="var(--color-warn)" opacity={0.9} />}
      <text x={0} y={84} textAnchor="middle" fontSize={10.5} fill="var(--color-fg)">{name}</text>
      <text x={0} y={166} textAnchor="middle" fontSize={9.5} fill={zustand === 'offen' ? 'var(--color-accent)' : zustand === 'inaktiv' ? 'var(--color-warn)' : 'var(--color-faint)'}>{zustand === 'offen' ? 'offen' : zustand === 'inaktiv' ? 'inaktiviert' : 'geschlossen'}</text>
    </g>
  )
  const fluss = (x: number, nach: 'innen' | 'aussen', label: string, an: boolean) => an ? Array.from({ length: 3 }, (_, j) => {
    const ph = (t * 1.6 + j / 3) % 1
    const y = nach === 'innen' ? 40 + ph * 170 : 210 - ph * 170
    return <g key={j} opacity={1 - Math.abs(ph - 0.5) * 1.2}><circle cx={x} cy={y} r={9} fill="none" stroke="var(--color-accent)" strokeWidth={1.3} /><text x={x} y={y + 3.5} textAnchor="middle" fontSize={8} fill="var(--color-accent)">{label}</text></g>
  }) : null
  return (
    <svg viewBox="0 0 460 250" className="block w-full" role="img" aria-label="Zellmembran mit Natrium- und Kaliumkanal">
      <text x={12} y={14} fontSize={11} fill="var(--color-muted)">außen (Ladung {innenPositiv ? '−' : '+'})</text>
      <text x={12} y={246} fontSize={11} fill="var(--color-muted)">innen (Ladung {innenPositiv ? '+' : '−'})</text>
      {/* Ionenverteilung */}
      {[40, 100, 210, 310, 420].map((x, j) => <text key={j} x={x} y={36 + (j % 2) * 16} fontSize={11} fill="var(--color-fg)" opacity={0.75}>Na⁺</text>)}
      {[50, 120, 210, 320, 420].map((x, j) => <text key={j} x={x} y={206 + (j % 2) * 16} fontSize={11} fill="var(--color-fg)" opacity={0.75}>K⁺</text>)}
      <rect x={0} y={96} width={460} height={48} fill="rgba(255,255,255,0.05)" />
      <line x1={0} x2={460} y1={96} y2={96} stroke="rgba(255,255,255,0.18)" /><line x1={0} x2={460} y1={144} y2={144} stroke="rgba(255,255,255,0.18)" />
      {kanal(160, na, 'Na⁺-Kanal')}
      {kanal(260, k, 'K⁺-Kanal')}
      <g transform="translate(360 0)">
        <circle cx={0} cy={120} r={20} fill="rgba(237,237,238,0.25)" stroke="rgba(237,237,238,0.5)" />
        <text x={0} y={124} textAnchor="middle" fontSize={9} fill="var(--color-fg)">Pumpe</text>
        <text x={0} y={84} textAnchor="middle" fontSize={10.5} fill="var(--color-fg)">Na⁺/K⁺-ATPase</text>
        <text x={0} y={166} textAnchor="middle" fontSize={9.5} fill="var(--color-faint)">arbeitet ständig</text>
      </g>
      {fluss(160, 'innen', 'Na⁺', na === 'offen')}
      {fluss(260, 'aussen', 'K⁺', k === 'offen')}
    </svg>
  )
}

function Reizversuch() {
  const [staerke, setStaerke] = useState(30)
  const [ausgeloest, setAusgeloest] = useState<number | null>(null)
  const [ref, w] = useBreite<HTMLDivElement>()
  const H = 120
  // Reiz verschiebt das Potenzial um 0,4 mV pro %; ab 50 % ist die Schwelle (−50 mV) erreicht
  const hub = staerke * 0.4
  const ueber = AP.ruhe + hub >= AP.schwelle
  const antwort = (ms: number): number => {
    if (ausgeloest === null) return AP.ruhe
    if (ueber) return potenzial(ms)
    if (ms < 1) return AP.ruhe
    const s = ms - 1
    return AP.ruhe + hub * (s < 0.4 ? smooth(s / 0.4) : Math.exp(-(s - 0.4) / 0.7))
  }
  const X = (t: number): number => 30 + (t / AP_ENDE) * (w - 40)
  const Y = (mv: number): number => 8 + (H - 20) - ((mv + 95) / 135) * (H - 20)
  let p = ''
  if (w > 0) for (let k = 0; k <= 200; k++) { const t = (k / 200) * AP_ENDE; p += `${k ? 'L' : 'M'}${X(t).toFixed(1)} ${Y(antwort(t)).toFixed(1)}` }
  return (
    <Feld titel="Reizversuch · Alles oder nichts">
      <div className="flex items-baseline justify-between text-[12px] text-muted">
        <span>Reizstärke</span><span className="num text-fg">{staerke} %</span>
      </div>
      <input type="range" min={0} max={100} value={staerke} onChange={(e) => { setStaerke(Number(e.target.value)); setAusgeloest(null) }} aria-label="Reizstärke" className="no-drag mt-1 w-full accent-[var(--color-accent)]" />
      <div ref={ref} className="mt-2 overflow-hidden rounded-xl bg-ink hairline">
        {w > 0 && (
          <svg width={w} height={H}>
            <line x1={30} x2={w - 10} y1={Y(AP.schwelle)} y2={Y(AP.schwelle)} stroke="rgba(94,234,212,0.35)" strokeDasharray="4 4" />
            <line x1={30} x2={w - 10} y1={Y(AP.ruhe)} y2={Y(AP.ruhe)} stroke="rgba(255,255,255,0.08)" />
            <path d={p} fill="none" stroke="#ededee" strokeWidth={1.8} />
            {ausgeloest !== null && <path d={`M ${X(1)} ${H - 4} L ${X(1)} ${H - 12}`} stroke="var(--color-accent)" strokeWidth={2} />}
          </svg>
        )}
      </div>
      <div className="mt-3 flex items-center justify-between gap-3">
        <span className={cx('text-[12px]', ausgeloest === null ? 'text-faint' : ueber ? 'text-accent' : 'text-muted')}>
          {ausgeloest === null ? 'Stärke wählen und Reiz setzen.' : ueber ? 'Schwelle erreicht: volles Aktionspotenzial.' : 'Unterschwellig: lokale Antwort, die verebbt.'}
        </span>
        <Button size="sm" variant="primary" onClick={() => setAusgeloest(Date.now())}>Reiz setzen</Button>
      </div>
      <p className="mt-2 text-[11px] text-faint">Stärkere Reize als nötig erzeugen kein höheres Aktionspotenzial.</p>
    </Feld>
  )
}

export default function Aktionspotenzial() {
  const [ref, w] = useBreite<HTMLDivElement>()
  return (
    <AnimEinheit einheit={AKTIONSPOTENZIAL} titel="Aktionspotenzial einer Nervenzelle · Zeitachse gedehnt"
      szene={(pb) => {
        const ms = msAus(pb)
        return (
          <div className="grid grid-cols-2 items-center gap-6 max-lg:grid-cols-1">
            <div ref={ref}>{w > 0 && <Kurve ms={ms} breite={w} />}</div>
            <Membran ms={ms} t={pb.t} />
          </div>
        )
      }}
      seite={() => <Reizversuch />} />
  )
}
