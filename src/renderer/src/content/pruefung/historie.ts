// Historie der eigenen Prüfungen (gespeichert als JSON in den Einstellungen unter HISTORIE_KEY).
import { KBS, type Kb } from './kompetenz'

export const HISTORIE_KEY = 'pruefung.historie'
export const HISTORIE_MAX = 40

export type HistorienArt = 'schriftlich' | 'training' | 'muendlich' | 'praktisch'

export interface HistorienEintrag {
  id: string
  /** ISO-Zeitpunkt */
  datum: string
  art: HistorienArt
  titel: string
  anzahl: number
  punkte: number
  max: number
  /** Sekunden Bearbeitungszeit */
  dauer: number
  kb: Partial<Record<Kb, { punkte: number; max: number }>>
  /** Punkte nach Selbstbewertung angepasst */
  selbstbewertet?: boolean
}

/** Liest die Historie robust aus einem unbekannten Einstellungswert. */
export function leseHistorie(wert: unknown): HistorienEintrag[] {
  if (!Array.isArray(wert)) return []
  return wert.filter((e): e is HistorienEintrag =>
    !!e && typeof e === 'object' && typeof (e as HistorienEintrag).id === 'string' && typeof (e as HistorienEintrag).punkte === 'number' && typeof (e as HistorienEintrag).max === 'number')
}

/** Fügt einen Eintrag hinzu bzw. ersetzt ihn (gleiche id); neueste zuerst, begrenzt auf HISTORIE_MAX. */
export function mitEintrag(liste: HistorienEintrag[], e: HistorienEintrag): HistorienEintrag[] {
  return [e, ...liste.filter((x) => x.id !== e.id)].slice(0, HISTORIE_MAX)
}

/** Summe je Kompetenzbereich über alle Einträge */
export function historieProKb(liste: HistorienEintrag[]): Record<Kb, { punkte: number; max: number }> {
  const r = Object.fromEntries(KBS.map((k) => [k, { punkte: 0, max: 0 }])) as Record<Kb, { punkte: number; max: number }>
  liste.forEach((e) => KBS.forEach((k) => { const b = e.kb[k]; if (b) { r[k].punkte += b.punkte; r[k].max += b.max } }))
  return r
}
