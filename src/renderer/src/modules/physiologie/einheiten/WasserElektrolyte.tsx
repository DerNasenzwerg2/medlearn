// Einheit „Wasser- und Elektrolythaushalt“ (kompakt): Flüssigkeitsräume, Tagesbilanz, Elektrolyte.
import { useState } from 'react'
import { BILANZ, ELEKTROLYTE, WASSER, WASSER_ELEKTROLYTE } from '../../../content/physiologie'
import { smooth } from '../parts'
import type { Wiedergabe } from '../player'
import { AnimEinheit, Feld } from './rahmen'

const AKZ = 'var(--color-accent)'
// Räume als Rechtecke (Fläche ≈ Anteil)
const RAUM = {
  zelle: { x: 40, y: 60, w: 300, h: 240, titel: 'Intrazellulärraum', anteil: WASSER.intrazellulaer },
  inter: { x: 360, y: 60, w: 160, h: 170, titel: 'Interstitium', anteil: WASSER.interstitiell },
  plasma: { x: 360, y: 246, w: 160, h: 54, titel: 'Plasma', anteil: WASSER.intravasal }
}

function Szene({ w, kg }: { w: Wiedergabe; kg: number }) {
  const { i, u } = w
  const s = smooth(u)
  // Weg eines Wassertropfens: außen → Plasma → Interstitium → Zelle → (zurück) → außen
  const wege: [number, number, number, number][] = [[600, 270, 440, 273], [440, 273, 440, 273], [440, 273, 440, 150], [440, 150, 200, 180], [200, 180, 600, 20]]
  const [x0, y0, x1, y1] = wege[i]
  const x = x0 + (x1 - x0) * s, y = y0 + (y1 - y0) * s
  return (
    <svg viewBox="0 0 620 330" className="mx-auto block w-full max-w-[760px]" role="img" aria-label="Flüssigkeitsräume des Körpers">
      {Object.entries(RAUM).map(([k, r]) => {
        const aktiv = (k === 'plasma' && i === 1) || (k === 'inter' && i === 2) || (k === 'zelle' && i === 3)
        return (
          <g key={k}>
            <rect x={r.x} y={r.y} width={r.w} height={r.h} rx={18} fill={aktiv ? 'rgba(94,234,212,0.08)' : 'rgba(255,255,255,0.035)'} stroke={aktiv ? AKZ : 'rgba(255,255,255,0.18)'} />
            <text x={r.x + 14} y={r.y + 22} fontSize={12} fill="var(--color-fg)">{r.titel}</text>
            <text x={r.x + 14} y={r.y + 38} fontSize={10.5} fill="var(--color-muted)" fontFamily="var(--font-mono)">≈ {Math.round(r.anteil * 100)} % KG · ≈ {Math.round(r.anteil * kg)} l</text>
          </g>
        )
      })}
      <text x={52} y={280} fontSize={11} fill="var(--color-fg)">K⁺ hoch · Na⁺ niedrig</text>
      <text x={372} y={210} fontSize={11} fill="var(--color-fg)">Na⁺ hoch · K⁺ niedrig</text>
      <line x1={350} x2={350} y1={60} y2={300} stroke="rgba(255,255,255,0.35)" strokeDasharray="3 4" />
      <text x={346} y={320} textAnchor="end" fontSize={9.5} fill="var(--color-faint)">Zellmembran · Osmose</text>
      <line x1={366} x2={514} y1={238} y2={238} stroke="rgba(255,255,255,0.35)" strokeDasharray="3 4" />
      <text x={520} y={326} textAnchor="end" fontSize={9.5} fill="var(--color-faint)">Kapillarwand</text>
      <text x={40} y={36} fontSize={11} fill="var(--color-muted)">Körperwasser gesamt ≈ {Math.round(WASSER.gesamt * 100)} % des Körpergewichts ≈ {Math.round(WASSER.gesamt * kg)} l</text>
      <g transform={`translate(${x} ${y})`}>
        <path d="M 0 -11 C 6 -3, 8 2, 8 5 A 8 8 0 0 1 -8 5 C -8 2, -6 -3, 0 -11 Z" fill={AKZ} />
      </g>
    </svg>
  )
}

export default function WasserElektrolyte() {
  const [kg, setKg] = useState(70)
  const zu = BILANZ.zufuhr.reduce((a, b) => a + b.l, 0), ab = BILANZ.abgabe.reduce((a, b) => a + b.l, 0)
  return (
    <AnimEinheit einheit={WASSER_ELEKTROLYTE} titel="Flüssigkeitsräume (Erwachsene, vereinfacht)"
      szene={(w) => (
        <>
          <Szene w={w} kg={kg} />
          <div className="mx-auto mt-2 flex max-w-[520px] items-center gap-4 text-[12px] text-muted">
            <span>Körpergewicht</span>
            <input type="range" min={40} max={120} value={kg} onChange={(e) => setKg(Number(e.target.value))} aria-label="Körpergewicht" className="no-drag flex-1 accent-[var(--color-accent)]" />
            <span className="num w-14 text-right text-fg">{kg} kg</span>
          </div>
        </>
      )}
      seite={() => (
        <>
          <Feld titel="Tagesbilanz (ca.)">
            <div className="grid grid-cols-2 gap-4 text-[12.5px]">
              {[['Zufuhr', BILANZ.zufuhr, zu], ['Abgabe', BILANZ.abgabe, ab]].map(([t, liste, summe]) => (
                <div key={t as string}>
                  <div className="mb-1.5 text-muted">{t as string}</div>
                  {(liste as readonly { k: string; l: number }[]).map((x) => (
                    <div key={x.k} className="flex justify-between py-0.5"><span className="text-muted">{x.k}</span><span className="num text-fg">{x.l.toFixed(1).replace('.', ',')} l</span></div>
                  ))}
                  <div className="mt-1 flex justify-between border-t border-line pt-1"><span className="text-muted">Summe</span><span className="num text-fg">{(summe as number).toFixed(1).replace('.', ',')} l</span></div>
                </div>
              ))}
            </div>
          </Feld>
          <Feld titel="Elektrolyte im Serum">
            {ELEKTROLYTE.map((e) => (
              <div key={e.name} className="border-b border-line py-2 last:border-0">
                <div className="flex items-baseline justify-between">
                  <span className="text-[12.5px] text-fg">{e.name} <span className="text-faint">{e.zeichen}</span></span>
                  <span><span className="num text-[14px] text-fg">{e.bereich}</span> <span className="text-[10.5px] text-faint">{e.einheit}</span></span>
                </div>
                <div className="text-[11px] text-faint">{e.ort}</div>
              </div>
            ))}
            <p className="mt-2 text-[11px] text-faint">Referenzbereiche laborabhängig.</p>
          </Feld>
        </>
      )} />
  )
}
