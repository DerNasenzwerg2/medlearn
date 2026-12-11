// Schema der koronaren Versorgungsgebiete (Kurzachsenschnitt, vereinfacht) mit EKG-Lokalisation.
// Ehrlich gekennzeichnet: Die Koronararterien sind im 3D-Modell nicht enthalten; Versorgung variiert je nach Versorgungstyp.
import { useState } from 'react'
import { cx } from '../../design/ui'

type Arterie = 'lad' | 'rcx' | 'rca'

const ARTERIEN: { id: Arterie; kurz: string; name: string; gebiet: string; ekg: string; hinweis: string }[] = [
  {
    id: 'lad', kurz: 'RIVA / LAD', name: 'Ramus interventricularis anterior der linken Koronararterie',
    gebiet: 'Vorderwand des linken Ventrikels, vordere zwei Drittel der Kammerscheidewand, Herzspitze',
    ekg: 'Vorderwandinfarkt: V1–V4 (anteroseptal V1–V2); bei großem Infarkt zusätzlich I, aVL, V5–V6',
    hinweis: 'Proximaler Verschluss betrifft ein großes Gebiet – hohes Risiko für Pumpversagen.'
  },
  {
    id: 'rcx', kurz: 'RCX', name: 'Ramus circumflexus der linken Koronararterie',
    gebiet: 'Seitenwand (lateral) und Teile der Hinterwand des linken Ventrikels',
    ekg: 'Seitenwandinfarkt: I, aVL, V5–V6; posteriore Infarkte zeigen sich oft nur indirekt (ST-Senkung V1–V3)',
    hinweis: 'Infarkte im RCX-Gebiet sind im Standard-EKG leicht zu übersehen.'
  },
  {
    id: 'rca', kurz: 'RCA', name: 'Rechte Koronararterie',
    gebiet: 'Untere Wand (inferior) des linken Ventrikels, hinteres Drittel der Scheidewand, rechter Ventrikel; meist auch Sinus- und AV-Knoten',
    ekg: 'Hinterwandinfarkt (inferior): II, III, aVF; rechtsventrikuläre Beteiligung: rechtspräkordiale Ableitungen (V4R)',
    hinweis: 'Bradykardien und AV-Blockierungen sind beim inferioren Infarkt häufiger.'
  }
]

/** Sektoren der linken Kammer im Uhrzeigersinn ab 12 Uhr (anterior oben, Septum links, lateral rechts) */
const SEKTOREN: { von: number; bis: number; arterie: Arterie; label: string }[] = [
  { von: -45, bis: 45, arterie: 'lad', label: 'anterior' },
  { von: 45, bis: 135, arterie: 'rcx', label: 'lateral' },
  { von: 135, bis: 225, arterie: 'rca', label: 'inferior' },
  { von: 225, bis: 270, arterie: 'rca', label: 'inferoseptal' },
  { von: 270, bis: 315, arterie: 'lad', label: 'anteroseptal' }
]

const C = { x: 170, y: 150 }
const punkt = (r: number, grad: number): [number, number] => {
  const a = ((grad - 90) * Math.PI) / 180
  return [C.x + r * Math.cos(a), C.y + r * Math.sin(a)]
}
function ringsektor(ri: number, ra: number, von: number, bis: number): string {
  const [x1, y1] = punkt(ra, von), [x2, y2] = punkt(ra, bis), [x3, y3] = punkt(ri, bis), [x4, y4] = punkt(ri, von)
  const gross = bis - von > 180 ? 1 : 0
  return `M${x1},${y1} A${ra},${ra} 0 ${gross} 1 ${x2},${y2} L${x3},${y3} A${ri},${ri} 0 ${gross} 0 ${x4},${y4} Z`
}

const ANAT = 'var(--color-anat)'

export default function KoronarSchema() {
  const [wahl, setWahl] = useState<Arterie>('lad')
  const a = ARTERIEN.find((x) => x.id === wahl)!
  // rechter Ventrikel: Sichel links neben dem Septum
  const rv = ringsektor(98, 132, 215, 325)
  return (
    <div className="grid grid-cols-[340px_minmax(0,1fr)] items-start gap-8 max-lg:grid-cols-1">
      <figure className="m-0">
        <svg viewBox="0 0 340 300" className="w-full" role="img" aria-label={`Schema Kurzachsenschnitt: Versorgungsgebiet ${a.kurz} hervorgehoben`}>
          <path d={rv} fill={wahl === 'rca' ? ANAT : 'var(--color-raised)'} fillOpacity={wahl === 'rca' ? 0.75 : 1} stroke="var(--color-line-strong)" strokeWidth={1} />
          {SEKTOREN.map((s) => {
            const an = s.arterie === wahl
            return (
              <path key={s.label} d={ringsektor(58, 95, s.von, s.bis)} fill={an ? ANAT : 'var(--color-raised)'} fillOpacity={an ? 0.85 : 1}
                stroke="var(--color-ink)" strokeWidth={2} />
            )
          })}
          <circle cx={C.x} cy={C.y} r={57} fill="var(--color-ink)" stroke="var(--color-line-strong)" />
          <text x={C.x} y={C.y + 4} textAnchor="middle" className="fill-[var(--color-faint)] text-[11px]">LV-Lumen</text>
          {SEKTOREN.map((s) => {
            const [x, y] = punkt(113, (s.von + s.bis) / 2)
            if (s.label.endsWith('septal')) return null
            return <text key={s.label} x={x} y={y + 4} textAnchor="middle" className="fill-[var(--color-muted)] text-[11px]">{s.label}</text>
          })}
          <text x={punkt(116, 270)[0] - 8} y={C.y + 4} textAnchor="middle" className="fill-[var(--color-muted)] text-[11px]">RV</text>
        </svg>
        <figcaption className="mt-2 text-[11.5px] leading-relaxed text-faint">
          Schema, Kurzachsenschnitt durch beide Kammern (anterior oben, Kammerscheidewand links zwischen linkem und rechtem Ventrikel, lateral rechts). Vereinfachte Darstellung für den häufigsten
          Rechtsversorgungstyp – individuelle Versorgung variiert. Die Koronararterien selbst sind im 3D-Modell nicht enthalten.
        </figcaption>
      </figure>

      <div>
        <div className="mb-5 inline-flex rounded-full bg-raised p-1 hairline" role="tablist" aria-label="Koronararterie wählen">
          {ARTERIEN.map((x) => (
            <button key={x.id} role="tab" aria-selected={wahl === x.id} onClick={() => setWahl(x.id)}
              className={cx('no-drag h-8 rounded-full px-4 text-[13px] font-medium transition-colors', wahl === x.id ? 'bg-fg text-ink' : 'text-muted hover:text-fg')}>
              {x.kurz}
            </button>
          ))}
        </div>
        <div className="font-serif text-[24px] leading-tight text-fg">{a.name}</div>
        <dl className="mt-4 space-y-3.5 text-[14px] leading-relaxed">
          <div><dt className="text-[11px] font-medium uppercase tracking-[0.16em] text-muted">Versorgungsgebiet</dt><dd className="mt-1 text-fg/90">{a.gebiet}</dd></div>
          <div><dt className="text-[11px] font-medium uppercase tracking-[0.16em] text-muted">EKG-Ableitungen bei Infarkt</dt><dd className="mt-1 text-fg/90">{a.ekg}</dd></div>
          <div><dt className="text-[11px] font-medium uppercase tracking-[0.16em] text-muted">Merke</dt><dd className="mt-1 text-muted">{a.hinweis}</dd></div>
        </dl>
      </div>
    </div>
  )
}
