// Einheit „Atemmechanik“: Zwerchfell und Rippen bewegen sich; Volumen, Alveolar- und Pleuradruck synchron.
import { useMemo } from 'react'
import { ATEMDRUCK, ATEMMECHANIK } from '../../../content/physiologie'
import { useBreite } from '../parts'
import type { Wiedergabe } from '../player'
import { ATEM_FLUSS_MAX, T_ATEM, T_EXSP0, T_INSP0, T_INSP1, alveolardruck, atemFluss, atemVolumen, pleuradruck } from '../modelle'
import { AnimEinheit, Feld } from './rahmen'

const VT = ATEMDRUCK.zugvolumenMl / 1000
const T_GES = T_ATEM
const flussBei = atemFluss
const FLUSS_MAX = ATEM_FLUSS_MAX

function Thorax({ t }: { t: number }) {
  const v = atemVolumen(t) / VT
  const fl = flussBei(t) / FLUSS_MAX
  const zw = 318 + 30 * v                 // Zwerchfell-Kuppel senkt sich
  const kuppel = 70 - 26 * v              // und flacht ab
  const rippe = -7 * v                    // Rippen heben sich
  const lunge = (s: 1 | -1) => {
    const mx = 210 + s * 20, lx = 210 + s * (136 + 10 * v)
    return `M ${mx} 140 C ${mx} 112, ${210 + s * 70} 96, ${210 + s * 104} 112 C ${lx + s * 6} 140, ${lx + s * 6} ${zw - 30}, ${lx} ${zw + 14} ` +
      `C ${210 + s * 104} ${zw - kuppel + 6}, ${210 + s * 56} ${zw - kuppel - 4}, ${mx} ${zw - kuppel * 0.6 - 6} Z`
  }
  return (
    <svg viewBox="0 0 420 420" className="mx-auto block w-full max-w-[460px]" role="img" aria-label="Brustkorb mit Lunge und Zwerchfell">
      {/* Luftröhre */}
      <path d="M 210 20 L 210 104 M 210 104 L 172 128 M 210 104 L 248 128" stroke="rgba(255,255,255,0.35)" strokeWidth={9} strokeLinecap="round" fill="none" />
      {Math.abs(fl) > 0.06 && (
        <path d={fl > 0 ? 'M 200 40 L 210 54 L 220 40' : 'M 200 54 L 210 40 L 220 54'} fill="none" stroke="var(--color-accent)" strokeWidth={2.4} strokeLinecap="round" opacity={Math.min(1, Math.abs(fl) * 1.4)} />
      )}
      {/* Lungen */}
      <path d={lunge(-1)} fill="rgba(237,237,238,0.13)" stroke="rgba(237,237,238,0.45)" />
      <path d={lunge(1)} fill="rgba(237,237,238,0.13)" stroke="rgba(237,237,238,0.45)" />
      {/* Rippen */}
      {[0, 1, 2, 3, 4, 5].map((k) => {
        const y = 118 + k * 34
        const neig = 16 + k * 2 + rippe
        return (
          <g key={k} stroke="rgba(237,237,238,0.28)" strokeWidth={3.5} fill="none" strokeLinecap="round">
            <path d={`M 204 ${y} C 150 ${y - 6}, 70 ${y + 4}, ${56 - k * 2} ${y + neig + 20}`} />
            <path d={`M 216 ${y} C 270 ${y - 6}, 350 ${y + 4}, ${364 + k * 2} ${y + neig + 20}`} />
          </g>
        )
      })}
      <rect x={204} y={110} width={12} height={190} rx={5} fill="rgba(237,237,238,0.22)" />
      {/* Zwerchfell */}
      <path d={`M 40 ${zw + 30} C 90 ${zw - kuppel}, 170 ${zw - kuppel - 6}, 210 ${zw - kuppel * 0.6} C 250 ${zw - kuppel - 6}, 330 ${zw - kuppel}, 380 ${zw + 30}`}
        fill="none" stroke="var(--color-accent)" strokeWidth={5} strokeLinecap="round" />
      <text x={392} y={zw + 30} textAnchor="end" fontSize={10.5} fill="var(--color-accent)" dy={18}>Zwerchfell</text>
      <text x={40} y={150} fontSize={10} fill="var(--color-faint)">Pleuraspalt</text>
    </svg>
  )
}

function Kurven({ t }: { t: number }) {
  const [ref, w] = useBreite<HTMLDivElement>()
  const H = 330
  const spuren = useMemo(() => [
    { name: 'Volumen', einheit: 'l', f: atemVolumen, min: 0, max: 0.5, y: 10, h: 80, ticks: [0, 0.5], farbe: '#ededee' },
    { name: 'Alveolardruck', einheit: 'cmH₂O', f: alveolardruck, min: -1.2, max: 1.2, y: 118, h: 80, ticks: [-1, 0, 1], farbe: 'var(--color-accent)' },
    { name: 'Pleuradruck', einheit: 'cmH₂O', f: pleuradruck, min: -9, max: -4, y: 226, h: 90, ticks: [-8, -5], farbe: '#a1a1aa' }
  ], [])
  const L = 44, R = 12
  const X = (s: number): number => L + (s / T_GES) * (w - L - R)
  const x = ((t % T_GES) + T_GES) % T_GES
  return (
    <div ref={ref}>
      {w > 0 && (
        <svg width={w} height={H}>
          {spuren.map((s) => {
            const Y = (v: number): number => s.y + s.h - ((v - s.min) / (s.max - s.min)) * s.h
            let p = ''
            for (let k = 0; k <= 240; k++) { const tt = (k / 240) * T_GES * 0.9999; p += `${k ? 'L' : 'M'}${X(tt).toFixed(1)} ${Y(s.f(tt)).toFixed(1)}` }
            return (
              <g key={s.name}>
                <text x={L} y={s.y - 1} fontSize={10} fill="var(--color-muted)">{s.name} <tspan fill="var(--color-faint)">{s.einheit}</tspan></text>
                {s.ticks.map((v) => (
                  <g key={v}>
                    <line x1={L} x2={w - R} y1={Y(v)} y2={Y(v)} stroke="rgba(255,255,255,0.06)" />
                    <text x={L - 6} y={Y(v) + 3.5} textAnchor="end" fontSize={9.5} fill="var(--color-faint)" fontFamily="var(--font-mono)">{String(v).replace('.', ',')}</text>
                  </g>
                ))}
                <path d={p} fill="none" stroke={s.farbe} strokeWidth={1.7} />
                <circle cx={X(x)} cy={Y(s.f(x))} r={3.2} fill={s.farbe} />
              </g>
            )
          })}
          <rect x={X(T_INSP0)} y={0} width={X(T_INSP1) - X(T_INSP0)} height={H} fill="rgba(94,234,212,0.05)" />
          <text x={(X(T_INSP0) + X(T_INSP1)) / 2} y={H - 2} textAnchor="middle" fontSize={9.5} fill="var(--color-faint)">Inspiration</text>
          <text x={(X(T_EXSP0) + X(T_GES)) / 2} y={H - 2} textAnchor="middle" fontSize={9.5} fill="var(--color-faint)">Exspiration</text>
          <line x1={X(x)} x2={X(x)} y1={0} y2={H - 12} stroke="var(--color-accent)" strokeWidth={1} opacity={0.7} />
        </svg>
      )}
    </div>
  )
}

export default function Atemmechanik() {
  return (
    <AnimEinheit einheit={ATEMMECHANIK} titel="Brustkorb, Zwerchfell und Druckverhältnisse · ruhige Atmung"
      tempoHinweis={`1× = Echtzeit (ca. ${Math.round(60 / T_GES)} Atemzüge/min)`}
      szene={(w) => (
        <div className="grid grid-cols-2 items-center gap-4 max-lg:grid-cols-1">
          <Thorax t={w.t} />
          <Kurven t={w.t} />
        </div>
      )}
      seite={(w) => (
        <Feld titel="Jetzt">
          <div className="space-y-3">
            <Wert label="Volumen über Ruhelage" wert={(atemVolumen(w.t)).toFixed(2).replace('.', ',')} einheit="l" />
            <Wert label="Alveolardruck" wert={fmt(alveolardruck(w.t))} einheit="cmH₂O" />
            <Wert label="Pleuradruck" wert={fmt(pleuradruck(w.t))} einheit="cmH₂O" />
          </div>
          <p className="mt-4 text-[12px] leading-relaxed text-muted">Drücke relativ zum Umgebungsdruck. Der Pleuradruck bleibt bei ruhiger Atmung immer negativ.</p>
        </Feld>
      )} />
  )
}

const fmt = (x: number): string => (Math.abs(x) < 0.05 ? '0,0' : (x > 0 ? '+' : '−') + Math.abs(x).toFixed(1).replace('.', ','))

function Wert({ label, wert, einheit }: { label: string; wert: string; einheit: string }) {
  return (
    <div className="flex items-baseline justify-between">
      <span className="text-[12.5px] text-muted">{label}</span>
      <span><span className="num text-[20px] text-fg">{wert}</span> <span className="text-[11px] text-faint">{einheit}</span></span>
    </div>
  )
}
