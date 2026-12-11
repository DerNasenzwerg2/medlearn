// Einheit „Gasaustausch“: Erythrozyt passiert die Alveolarkapillare; Partialdrücke entlang der Kapillare.
import { useState } from 'react'
import { Toggle, cx } from '../../../design/ui'
import { GASAUSTAUSCH, PARTIALDRUCK as PD } from '../../../content/physiologie'
import { o2Farbe, smooth, useBreite } from '../parts'
import type { Wiedergabe } from '../player'
import { kontaktzeit, partialdruecke, type GasBedingung } from '../modelle'
import { AnimEinheit, Feld } from './rahmen'

/** Position des Erythrozyten (0…1 entlang der Kapillare) aus der Phase */
function position(w: Wiedergabe): number {
  if (w.i === 0) return -0.12 + 0.12 * smooth(w.u)
  if (w.i === 4) return 1 + 0.15 * smooth(w.u)
  // Phasen 1–3 decken die Strecke ab: O₂ (0–0,2), CO₂ (0,2–0,33), Ausgleich (0,33–1)
  return w.i === 1 ? 0.2 * w.u : w.i === 2 ? 0.2 + 0.13 * w.u : 0.33 + 0.67 * w.u
}

function Szene({ w, b }: { w: Wiedergabe; b: GasBedingung }) {
  const pos = position(w)
  const T = kontaktzeit(b)
  const p = partialdruecke(Math.max(0, Math.min(1, pos)) * T, b)
  const sat = (p.o2 - PD.venoesO2) / (PD.alveolarO2 - PD.venoesO2)
  const X0 = 50, X1 = 570
  const ex = X0 + (X1 - X0) * pos
  const dicke = b.membranDick ? 14 : 4
  const aktiv = w.i >= 1 && w.i <= 3
  const o2Rate = aktiv ? Math.max(0.08, (PD.alveolarO2 - p.o2) / 60) : 0
  const co2Rate = aktiv ? Math.max(0.08, (p.co2 - PD.alveolarCO2) / 6) : 0
  const lauf = w.t * 0.9
  return (
    <svg viewBox="0 0 620 360" className="block w-full" role="img" aria-label="Alveole und Lungenkapillare mit Diffusion von Sauerstoff und Kohlendioxid">
      {/* Alveole */}
      <path d="M 40 212 C 40 60, 160 24, 310 24 C 460 24, 580 60, 580 212 Z" fill="rgba(255,255,255,0.035)" stroke="rgba(255,255,255,0.22)" />
      <text x={310} y={66} textAnchor="middle" fontSize={13} fill="var(--color-fg)">Alveole</text>
      <text x={310} y={86} textAnchor="middle" fontSize={11} fill="var(--color-muted)" fontFamily="var(--font-mono)">pO₂ {PD.alveolarO2} · pCO₂ {PD.alveolarCO2} mmHg</text>
      {/* Blut-Luft-Schranke */}
      <rect x={40} y={212} width={540} height={dicke} fill="rgba(237,237,238,0.28)" />
      <text x={570} y={206} textAnchor="end" fontSize={9.5} fill="var(--color-faint)">Blut-Luft-Schranke{b.membranDick ? ' (verdickt)' : ''}</text>
      {/* Kapillare */}
      <rect x={20} y={212 + dicke + 4} width={580} height={70} rx={10} fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.14)" />
      <text x={30} y={212 + dicke + 92} fontSize={10.5} fill="var(--color-muted)">Lungenkapillare · Fließrichtung →</text>
      {/* Erythrozyt */}
      {pos > -0.1 && pos < 1.14 && (
        <g transform={`translate(${ex} ${212 + dicke + 39})`}>
          <ellipse rx={30} ry={20} fill={o2Farbe(sat)} />
          <ellipse rx={15} ry={8} fill="rgba(0,0,0,0.22)" />
        </g>
      )}
      {/* Moleküle */}
      {Array.from({ length: 7 }, (_, k) => {
        const ph = (lauf * (0.6 + o2Rate) + k / 7) % 1
        const x = 120 + k * 62
        const y = 130 + ph * 110
        return o2Rate > 0 ? <g key={`o${k}`} opacity={Math.min(1, o2Rate * 2) * (1 - Math.max(0, ph - 0.8) * 5)}>
          <circle cx={x} cy={y} r={7} fill="none" stroke="var(--color-fg)" strokeWidth={1.2} />
          <text x={x} y={y + 3} textAnchor="middle" fontSize={7.5} fill="var(--color-fg)">O₂</text>
        </g> : null
      })}
      {Array.from({ length: 5 }, (_, k) => {
        const ph = (lauf * (0.9 + co2Rate * 0.4) + k / 5 + 0.1) % 1
        const x = 150 + k * 80
        const y = 250 - ph * 120
        return co2Rate > 0 ? <g key={`c${k}`} opacity={Math.min(1, co2Rate) * (1 - Math.max(0, ph - 0.8) * 5)}>
          <circle cx={x} cy={y} r={8.5} fill="none" stroke="var(--color-accent)" strokeWidth={1.2} />
          <text x={x} y={y + 3} textAnchor="middle" fontSize={7} fill="var(--color-accent)">CO₂</text>
        </g> : null
      })}
      {/* aktuelle Werte im Blut */}
      <g fontFamily="var(--font-mono)" fontSize={11}>
        <text x={600} y={340} textAnchor="end" fill="var(--color-fg)">Blut: pO₂ {Math.round(p.o2)} · pCO₂ {Math.round(p.co2)} mmHg</text>
      </g>
    </svg>
  )
}

function Verlauf({ w, b }: { w: Wiedergabe; b: GasBedingung }) {
  const [ref, br] = useBreite<HTMLDivElement>()
  const H = 200, L = 36, R = 10, top = 10, h = 150
  const T = kontaktzeit(b)
  const X = (pos: number): number => L + pos * (br - L - R)
  const Y = (mm: number): number => top + h - (mm / 110) * h
  const kurve = (f: (pos: number) => number): string => { let s = ''; for (let k = 0; k <= 100; k++) s += `${k ? 'L' : 'M'}${X(k / 100).toFixed(1)} ${Y(f(k / 100)).toFixed(1)}`; return s }
  const pos = Math.max(0, Math.min(1, position(w)))
  return (
    <div ref={ref}>
      {br > 0 && (
        <svg width={br} height={H}>
          {[40, 100].map((v) => (
            <g key={v}><line x1={L} x2={br - R} y1={Y(v)} y2={Y(v)} stroke="rgba(255,255,255,0.06)" />
              <text x={L - 5} y={Y(v) + 3.5} textAnchor="end" fontSize={9.5} fill="var(--color-faint)" fontFamily="var(--font-mono)">{v}</text></g>
          ))}
          <path d={kurve((x) => partialdruecke(x * T, b).o2)} fill="none" stroke="var(--color-fg)" strokeWidth={1.7} />
          <path d={kurve((x) => partialdruecke(x * T, b).co2)} fill="none" stroke="var(--color-accent)" strokeWidth={1.7} />
          {!b.belastung && <line x1={X(PD.ausgleich / PD.kontaktzeit)} x2={X(PD.ausgleich / PD.kontaktzeit)} y1={top} y2={top + h} stroke="rgba(255,255,255,0.14)" strokeDasharray="2 4" />}
          <line x1={X(pos)} x2={X(pos)} y1={top} y2={top + h} stroke="var(--color-accent)" opacity={0.6} />
          <text x={br - R} y={Y(partialdruecke(T, b).o2) - 6} textAnchor="end" fontSize={10} fill="var(--color-fg)">pO₂</text>
          <text x={br - R} y={Y(partialdruecke(T, b).co2) - 6} textAnchor="end" fontSize={10} fill="var(--color-accent)">pCO₂</text>
          <text x={L} y={H - 22} fontSize={9.5} fill="var(--color-faint)">Kapillaranfang</text>
          <text x={br - R} y={H - 22} textAnchor="end" fontSize={9.5} fill="var(--color-faint)">Ende · {String(T).replace('.', ',')} s</text>
          <text x={L} y={H - 6} fontSize={9.5} fill="var(--color-faint)">mmHg im Kapillarblut · Modell</text>
        </svg>
      )}
    </div>
  )
}

export default function Gasaustausch() {
  const [b, setB] = useState<GasBedingung>({ membranDick: false, belastung: false })
  const ende = partialdruecke(kontaktzeit(b), b)
  return (
    <AnimEinheit einheit={GASAUSTAUSCH} titel="Alveole und Lungenkapillare"
      szene={(w) => <Szene w={w} b={b} />}
      seite={(w) => (
        <>
          <Feld titel="Partialdrücke entlang der Kapillare"><Verlauf w={w} b={b} /></Feld>
          <Feld titel="Bedingungen ausprobieren">
            <Schalter label="Verdickte Membran" hinweis="z. B. Lungenödem, Lungenfibrose" an={b.membranDick} onChange={(v) => setB({ ...b, membranDick: v })} />
            <Schalter label="Körperliche Belastung" hinweis="kürzere Kontaktzeit (ca. 0,25 s)" an={b.belastung} onChange={(v) => setB({ ...b, belastung: v })} />
            <div className={cx('mt-3 rounded-xl px-3.5 py-2.5 text-[12.5px] hairline', ende.o2 < 90 ? 'border-warn/40 bg-warn/10 text-fg' : 'text-muted')}>
              pO₂ am Kapillarende: <span className="num text-fg">{Math.round(ende.o2)} mmHg</span>
              {ende.o2 < 98.5 ? ' – der Ausgleich gelingt nicht mehr vollständig.' : ' – Ausgleich (nahezu) vollständig.'}
              <div className="mt-1 text-[11px] text-faint">Modellwert zur Veranschaulichung, keine Messgröße.</div>
            </div>
          </Feld>
        </>
      )} />
  )
}

function Schalter({ label, hinweis, an, onChange }: { label: string; hinweis: string; an: boolean; onChange: (v: boolean) => void }) {
  return (
    <div className="flex items-center justify-between gap-3 py-1.5">
      <div><div className="text-[13px] text-fg">{label}</div><div className="text-[11px] text-faint">{hinweis}</div></div>
      <Toggle checked={an} onChange={onChange} label={label} />
    </div>
  )
}
