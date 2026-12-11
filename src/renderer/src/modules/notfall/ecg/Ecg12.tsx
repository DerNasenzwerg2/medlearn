import { useEffect, useRef } from 'react'
import { MM_PER_MV, MM_PER_S, PAPER_DARK, drawCalibration, drawGrid, drawTrace, setupCanvas } from './draw'
import { useDpr, useEcgModel } from './EcgStrip'
import type { LeadId, RhythmSpec } from './types'

// Standardlayout 4 × 3 (je 2,5 s) + Rhythmusstreifen II über 10 s
const LAYOUT: LeadId[][] = [
  ['I', 'aVR', 'V1', 'V4'],
  ['II', 'aVL', 'V2', 'V5'],
  ['III', 'aVF', 'V3', 'V6']
]
const MARGIN_MM = 8   // Platz für die Eichzacke
const ROW_MM = 32
const SECONDS = 10

export interface Ecg12Props {
  rhythm: RhythmSpec
  width: number
  /* ---- additiv ---- */
  /** Ableitungen hervorheben (z. B. bei der Auflösung eines Falls) */
  highlight?: LeadId[]
  /** Rhythmusstreifen II unten (Standard: ja) */
  rhythmStrip?: boolean
  className?: string
}

/** Höhe der 12-Kanal-Ansicht für eine gegebene Breite */
export function ecg12Height(width: number, rhythmStrip = true): number {
  const px = width / (MARGIN_MM + SECONDS * MM_PER_S)
  return Math.round((rhythmStrip ? 4 : 3) * ROW_MM * px + 22)
}

export function Ecg12({ rhythm, width, highlight, rhythmStrip = true, className }: Ecg12Props) {
  const model = useEcgModel(rhythm)
  const ref = useRef<HTMLCanvasElement>(null)
  const dpr = useDpr()
  const pxPerMm = width / (MARGIN_MM + SECONDS * MM_PER_S)
  const rows = rhythmStrip ? 4 : 3
  const gridH = rows * ROW_MM * pxPerMm
  const height = Math.round(gridH + 22)
  const colW = 2.5 * MM_PER_S * pxPerMm
  const left = MARGIN_MM * pxPerMm

  const hl = highlight?.join(',') ?? ''
  useEffect(() => {
    const c = ref.current
    if (!c) return
    const ctx = setupCanvas(c, width, height)
    if (!ctx) return
    ctx.clearRect(0, 0, width, height)
    drawGrid(ctx, 0, 0, width, gridH, pxPerMm, PAPER_DARK, 0, 0)
    const pxPerMv = MM_PER_MV * pxPerMm
    const lw = Math.max(1.1, Math.min(1.6, pxPerMm * 0.3))
    const font = `${Math.max(10, Math.round(pxPerMm * 2.6))}px "Geist Mono Variable", ui-monospace, monospace`
    for (let r = 0; r < rows; r++) {
      const yBase = (r * ROW_MM + ROW_MM * 0.58) * pxPerMm
      drawCalibration(ctx, pxPerMm * 0.5, yBase, pxPerMm, PAPER_DARK.trace, lw)
      if (r < 3) {
        LAYOUT[r].forEach((lead, col) => {
          const x = left + col * colW
          const hi = hl.split(',').includes(lead)
          if (hi) { ctx.fillStyle = 'rgba(94, 234, 212, 0.07)'; ctx.fillRect(x, r * ROW_MM * pxPerMm, colW, ROW_MM * pxPerMm) }
          drawTrace(ctx, model, lead, col * 2.5, 2.5, x, colW, yBase, pxPerMv, hi ? '#5eead4' : PAPER_DARK.trace, lw)
          ctx.font = font
          ctx.fillStyle = hi ? '#5eead4' : 'rgba(237,237,238,0.75)'
          ctx.fillText(lead, x + pxPerMm * 1.2, r * ROW_MM * pxPerMm + pxPerMm * 4.2)
          if (col > 0) { // Ableitungswechsel
            ctx.fillStyle = 'rgba(237,237,238,0.6)'
            ctx.fillRect(x - 0.5, yBase - 3 * pxPerMm, 1, 6 * pxPerMm)
          }
        })
      } else {
        drawTrace(ctx, model, 'II', 0, SECONDS, left, SECONDS * MM_PER_S * pxPerMm, yBase, pxPerMv, PAPER_DARK.trace, lw)
        ctx.font = font
        ctx.fillStyle = 'rgba(237,237,238,0.75)'
        ctx.fillText('II', left + pxPerMm * 1.2, r * ROW_MM * pxPerMm + pxPerMm * 4.2)
      }
    }
    ctx.font = `10.5px "Geist Mono Variable", ui-monospace, monospace`
    ctx.fillStyle = 'rgba(139,139,146,0.9)'
    ctx.fillText('25 mm/s · 10 mm/mV · 12-Kanal-EKG (simuliert, vereinfacht)', 2, gridH + 15)
  }, [model, width, height, gridH, pxPerMm, colW, left, rows, hl, dpr])

  return <canvas ref={ref} className={className} role="img" aria-label="12-Kanal-EKG, simuliert" style={{ width, height, display: 'block' }} />
}

export default Ecg12
