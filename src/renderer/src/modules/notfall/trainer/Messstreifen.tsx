import { useState, type PointerEvent } from 'react'
import { EcgStrip, stripPxPerMm } from '../ecg/EcgStrip'
import type { EcgModel } from '../ecg/engine'
import type { RhythmSpec } from '../ecg/types'
import { useBreite } from './parts'

/** Höhe eines Befundungsstreifens in mm */
const HOEHE_MM = 34

/**
 * Statischer EKG-Streifen (25 mm/s) mit optionalem Messschieber:
 * Ziehen mit der Maus setzt zwei Messlinien; angezeigt werden Abstand in mm und ms sowie die daraus berechnete Frequenz.
 */
export function Messstreifen({ spec, model, seconds, messschieber }: { spec: RhythmSpec; model: EcgModel; seconds: number; messschieber: boolean }) {
  const [ref, breite] = useBreite<HTMLDivElement>()
  const w = Math.max(320, breite)
  const px = stripPxPerMm(w, seconds)
  const h = Math.round(HOEHE_MM * px)
  const [a, setA] = useState<number | null>(null)
  const [b, setB] = useState<number | null>(null)
  const [zieht, setZieht] = useState(false)

  const xVon = (e: PointerEvent<HTMLDivElement>): number => {
    const r = e.currentTarget.getBoundingClientRect()
    // auf 0,5 mm einrasten – wie mit dem Stechzirkel
    return Math.round(Math.max(0, Math.min(w, e.clientX - r.left)) / (px / 2)) * (px / 2)
  }
  const down = (e: PointerEvent<HTMLDivElement>): void => {
    if (!messschieber) return
    e.currentTarget.setPointerCapture(e.pointerId)
    const x = xVon(e)
    setA(x); setB(x); setZieht(true)
  }
  const move = (e: PointerEvent<HTMLDivElement>): void => { if (zieht) setB(xVon(e)) }
  const up = (): void => setZieht(false)

  const dmm = a !== null && b !== null ? Math.abs(b - a) / px : 0
  const ms = dmm * 40
  const links = a !== null && b !== null ? Math.min(a, b) : 0
  const rechts = a !== null && b !== null ? Math.max(a, b) : 0

  return (
    <div ref={ref} className="w-full">
      {breite > 0 && (
        <div className="relative overflow-hidden rounded-xl hairline" style={{ width: w, height: h, cursor: messschieber ? 'col-resize' : 'default', touchAction: 'none' }}
          onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
          <EcgStrip rhythm={spec} model={model} width={w} height={h} mode="static" seconds={seconds} grid label="II" />
          {messschieber && a !== null && b !== null && dmm > 0.2 && (
            <>
              <div className="pointer-events-none absolute inset-y-0 w-px bg-accent/80" style={{ left: links }} />
              <div className="pointer-events-none absolute inset-y-0 w-px bg-accent/80" style={{ left: rechts }} />
              <div className="pointer-events-none absolute h-px bg-accent/60" style={{ left: links, width: rechts - links, top: 22 }} />
              <div className="num pointer-events-none absolute -translate-x-1/2 whitespace-nowrap rounded-full bg-black/85 px-2.5 py-1 text-[11.5px] text-accent hairline"
                style={{ left: Math.min(w - 120, Math.max(120, (links + rechts) / 2)), top: 30 }}>
                {dmm.toFixed(1).replace('.', ',')} mm · {Math.round(ms)} ms · {(dmm / 5).toFixed(1).replace('.', ',')} gr. K. · ≙ {Math.round(60000 / ms)}/min
              </div>
            </>
          )}
          {messschieber && (a === null || dmm <= 0.2) && (
            <div className="pointer-events-none absolute left-1/2 top-2 -translate-x-1/2 rounded-full bg-black/70 px-3 py-1 text-[11.5px] text-muted hairline">
              Messschieber: auf dem Streifen ziehen, z. B. von R-Zacke zu R-Zacke
            </div>
          )}
        </div>
      )}
    </div>
  )
}
