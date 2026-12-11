// Wiggers-Diagramm: EKG, Drücke (Aorta, linke Kammer, linker Vorhof), Volumen der linken Kammer, Herztöne –
// auf gemeinsamer Zeitachse mit Phasenbändern und Abspielmarke.
import { memo, useMemo } from 'react'
import { HERZZYKLUS } from '../../../content/physiologie'
import { druckAorta, druckLA, druckLV, ekgBei, falte, volumen, type Zyklus } from './modell'

const PAD_L = 46, PAD_R = 64
const SPUR = {
  phasen: { y: 0, h: 30 },
  ekg: { y: 38, h: 82 },
  druck: { y: 130, h: 214 },
  vol: { y: 368, h: 72 },
  toene: { y: 466, h: 34 }
}
export const WIGGERS_HOEHE = 506
const P_MAX = 135, V_MIN = 35, V_MAX = 135

const KURZ: Record<string, string> = {
  vorhofsystole: 'Vorhof', anspannung: 'Ansp.', austreibung: 'Austreibung', entspannung: 'Entsp.', 'schnelle-fuellung': 'schnelle F.', diastase: 'langsame F.'
}

export const Wiggers = memo(function Wiggers({ z, t, breite, aktiv }: { z: Zyklus; t: number; breite: number; aktiv: number }) {
  const W = Math.max(320, breite)
  const iw = W - PAD_L - PAD_R
  const X = (s: number): number => PAD_L + (s / z.rr) * iw
  const yP = (p: number): number => SPUR.druck.y + SPUR.druck.h - (p / P_MAX) * SPUR.druck.h
  const yV = (v: number): number => SPUR.vol.y + SPUR.vol.h - ((v - V_MIN) / (V_MAX - V_MIN)) * SPUR.vol.h
  const ekgNull = SPUR.ekg.y + SPUR.ekg.h * 0.68
  const yE = (mv: number): number => ekgNull - mv * 42

  const pfade = useMemo(() => {
    const n = Math.max(200, Math.round(iw))
    const pts = (f: (s: number) => number): string => {
      let d = ''
      for (let i = 0; i <= n; i++) {
        const s = (i / n) * z.rr * 0.9999
        d += `${i ? 'L' : 'M'}${X(s).toFixed(1)} ${f(s).toFixed(1)}`
      }
      return d
    }
    return {
      ekg: pts((s) => yE(ekgBei(z, s))),
      lv: pts((s) => yP(druckLV(z, s))),
      ao: pts((s) => yP(druckAorta(z, s))),
      la: pts((s) => yP(druckLA(z, s))),
      vol: pts((s) => yV(volumen(z, s)))
    }
  }, [z, iw]) // eslint-disable-line react-hooks/exhaustive-deps

  const x = falte(z, t)
  const px = X(x)
  const werte = { lv: druckLV(z, x), ao: druckAorta(z, x), la: druckLA(z, x), v: volumen(z, x) }
  const ereignisse = [
    { s: z.mitralSchluss, l: 'Mitral zu' },
    { s: z.aortenOeffnung, l: 'Aorta auf' },
    { s: z.aortenSchluss, l: 'Aorta zu' },
    { s: z.mitralOeffnung, l: 'Mitral auf' }
  ]
  const systole = { a: z.mitralSchluss, b: z.aortenSchluss }

  return (
    <svg width={W} height={WIGGERS_HOEHE} viewBox={`0 0 ${W} ${WIGGERS_HOEHE}`} role="img" aria-label="Wiggers-Diagramm des Herzzyklus">
      {/* Phasenbänder */}
      {z.phasen.map((p, i) => (
        <g key={p.id}>
          <rect x={X(p.start)} y={SPUR.phasen.y} width={Math.max(0, X(p.ende) - X(p.start))} height={WIGGERS_HOEHE}
            fill={i === aktiv ? 'rgba(94,234,212,0.07)' : i % 2 ? 'rgba(255,255,255,0.018)' : 'transparent'} />
          {X(p.ende) - X(p.start) > 34 && (
            <text x={(X(p.start) + X(p.ende)) / 2} y={SPUR.phasen.y + 12} textAnchor="middle" fontSize={10}
              fill={i === aktiv ? 'var(--color-accent)' : 'var(--color-muted)'}>{KURZ[p.id] ?? HERZZYKLUS.phasen[i]?.titel}</text>
          )}
        </g>
      ))}
      {/* Systole / Diastole */}
      <g fontSize={9.5} fill="var(--color-faint)">
        <rect x={X(systole.a)} y={SPUR.phasen.y + 20} width={X(systole.b) - X(systole.a)} height={3} rx={1.5} fill="var(--color-fg)" opacity={0.8} />
        <rect x={X(0)} y={SPUR.phasen.y + 20} width={X(systole.a) - X(0)} height={3} rx={1.5} fill="var(--color-line-strong)" />
        <rect x={X(systole.b)} y={SPUR.phasen.y + 20} width={X(z.rr) - X(systole.b)} height={3} rx={1.5} fill="var(--color-line-strong)" />
        <text x={W - PAD_R + 6} y={SPUR.phasen.y + 24} fill="var(--color-muted)">Systole</text>
      </g>

      {/* Ereignislinien */}
      {ereignisse.map((e) => (
        <line key={e.l} x1={X(e.s)} x2={X(e.s)} y1={SPUR.ekg.y} y2={SPUR.toene.y + SPUR.toene.h} stroke="rgba(255,255,255,0.13)" strokeDasharray="2 4" />
      ))}

      {/* EKG */}
      <Beschriftung y={SPUR.ekg.y + 12} text="EKG II" />
      <path d={pfade.ekg} fill="none" stroke="#3ff08f" strokeWidth={1.5} strokeLinejoin="round" />
      <g fontSize={10} fill="var(--color-muted)" fontFamily="var(--font-mono)">
        <text x={X(0.05)} y={yE(0.15) - 6} textAnchor="middle">P</text>
        <text x={X(z.rZacke)} y={SPUR.ekg.y + 9} textAnchor="middle">QRS</text>
        <text x={X(z.tGipfel)} y={yE(0.32) - 8} textAnchor="middle">T</text>
      </g>

      {/* Druck */}
      <Beschriftung y={SPUR.druck.y + 12} text="Druck" einheit="mmHg" />
      {[0, 40, 80, 120].map((p) => (
        <g key={p}>
          <line x1={PAD_L} x2={W - PAD_R} y1={yP(p)} y2={yP(p)} stroke="rgba(255,255,255,0.05)" />
          <text x={PAD_L - 8} y={yP(p) + 3.5} textAnchor="end" fontSize={10} fill="var(--color-faint)" fontFamily="var(--font-mono)">{p}</text>
        </g>
      ))}
      <path d={pfade.ao} fill="none" stroke="var(--color-accent)" strokeWidth={1.8} />
      <path d={pfade.lv} fill="none" stroke="#ededee" strokeWidth={1.8} />
      <path d={pfade.la} fill="none" stroke="#a1a1aa" strokeWidth={1.4} strokeDasharray="5 3" />
      <g fontSize={10.5}>
        <text x={W - PAD_R + 6} y={yP(druckAorta(z, z.rr * 0.999)) + 4} fill="var(--color-accent)">Aorta</text>
        <text x={W - PAD_R + 6} y={yP(42) + 4} fill="#ededee">li. Kammer</text>
        <text x={W - PAD_R + 6} y={yP(druckLA(z, z.rr * 0.999)) - 6} fill="#a1a1aa">li. Vorhof</text>
      </g>
      {ereignisse.map((e, i) => (
        <text key={e.l} x={X(e.s) + (i % 2 ? 3 : -3)} y={SPUR.vol.y + SPUR.vol.h + 14} textAnchor={i % 2 ? 'start' : 'end'} fontSize={9} fill="var(--color-faint)">{e.l}</text>
      ))}

      {/* Volumen */}
      <Beschriftung y={SPUR.vol.y + 12} text="Volumen LV" einheit="ml" />
      {[50, 120].map((v) => (
        <g key={v}>
          <line x1={PAD_L} x2={W - PAD_R} y1={yV(v)} y2={yV(v)} stroke="rgba(255,255,255,0.05)" />
          <text x={PAD_L - 8} y={yV(v) + 3.5} textAnchor="end" fontSize={10} fill="var(--color-faint)" fontFamily="var(--font-mono)">{v}</text>
        </g>
      ))}
      <path d={pfade.vol} fill="none" stroke="#ededee" strokeWidth={1.6} opacity={0.85} />

      {/* Herztöne */}
      <Beschriftung y={SPUR.toene.y + 12} text="Herztöne" />
      <Ton x={X(z.mitralSchluss)} y={SPUR.toene.y + SPUR.toene.h / 2 + 4} breite={(0.1 / z.rr) * iw} label="I" />
      <Ton x={X(z.aortenSchluss)} y={SPUR.toene.y + SPUR.toene.h / 2 + 4} breite={(0.08 / z.rr) * iw} label="II" />

      {/* Abspielmarke */}
      <line x1={px} x2={px} y1={SPUR.ekg.y - 4} y2={WIGGERS_HOEHE} stroke="var(--color-accent)" strokeWidth={1.2} opacity={0.9} />
      <circle cx={px} cy={yE(ekgBei(z, x))} r={3} fill="#3ff08f" />
      <circle cx={px} cy={yP(werte.ao)} r={3.4} fill="var(--color-accent)" />
      <circle cx={px} cy={yP(werte.lv)} r={3.4} fill="#ededee" />
      <circle cx={px} cy={yP(werte.la)} r={2.8} fill="#a1a1aa" />
      <circle cx={px} cy={yV(werte.v)} r={3.2} fill="#ededee" />
    </svg>
  )
})

function Beschriftung({ y, text, einheit }: { y: number; text: string; einheit?: string }) {
  return (
    <text x={4} y={y - 16} fontSize={10} fill="var(--color-muted)">
      {text}{einheit && <tspan fill="var(--color-faint)" dx={4}>{einheit}</tspan>}
    </text>
  )
}

function Ton({ x, y, breite, label }: { x: number; y: number; breite: number; label: string }) {
  const n = 14
  let d = ''
  for (let i = 0; i <= n * 4; i++) {
    const u = i / (n * 4)
    const a = Math.sin(Math.PI * u) * (0.55 + 0.45 * Math.sin(u * 37)) * 11
    d += `${i ? 'L' : 'M'}${(x + u * breite).toFixed(1)} ${(y - a * Math.sin(u * n * Math.PI * 2)).toFixed(1)}`
  }
  return (
    <g>
      <path d={d} fill="none" stroke="#ededee" strokeWidth={1} opacity={0.8} />
      <text x={x + breite / 2} y={y - 14} textAnchor="middle" fontSize={10.5} fill="var(--color-fg)" fontFamily="var(--font-serif)">{label}</text>
    </g>
  )
}
