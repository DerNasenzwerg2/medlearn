// Prüfungsgenerator: stellt aus dem Pool eine Prüfung nach Konfiguration zusammen
// (Form, Kompetenzbereiche, Anzahl, Schwierigkeit) – gleichmäßig über die gewählten Kompetenzbereiche verteilt.
import { KBS, type Kb } from './kompetenz'
import { mischen, rng } from './pool'
import type { Aufgabe, Schwierigkeit } from './typen'

export type Form = 'schriftlich' | 'mc' | 'freitext' | 'fall' | 'anatomie' | 'zuordnung' | 'reihenfolge'

export const FORMEN: { id: Form; label: string; text: string }[] = [
  { id: 'schriftlich', label: 'Schriftliche Prüfung', text: 'Aufsichtsarbeit-Simulation: gemischte Aufgaben, mindestens 40 % Freitext- und Fallaufgaben' },
  { id: 'mc', label: 'Multiple Choice', text: 'Eine richtige Antwort je Frage' },
  { id: 'freitext', label: 'Freitext', text: 'Offene Aufgaben mit Operatoren und Erwartungshorizont' },
  { id: 'fall', label: 'Fallbezogen', text: 'Aufgaben zu einer Fallsituation' },
  { id: 'anatomie', label: 'Anatomie', text: 'Fachbegriffe und Pulstaststellen schreiben' },
  { id: 'zuordnung', label: 'Zuordnung', text: 'Begriffe und Aussagen zuordnen' },
  { id: 'reihenfolge', label: 'Reihenfolge', text: 'Handlungsabläufe sortieren' }
]

export interface Konfiguration {
  form: Form
  kbs: Kb[]
  anzahl: number
  /** Minuten, null = ohne Zeitlimit */
  zeitMin: number | null
  /** 0 = gemischt */
  schwierigkeit: 0 | Schwierigkeit
  seed: number
}

export const STANDARD_KONFIG: Konfiguration = { form: 'schriftlich', kbs: [...KBS], anzahl: 10, zeitMin: 30, schwierigkeit: 0, seed: 1 }

export function passtZurForm(a: Aufgabe, form: Form): boolean {
  switch (form) {
    case 'schriftlich': return true
    case 'mc': return a.typ === 'mc'
    case 'freitext': return a.typ === 'freitext'
    case 'fall': return !!a.fall && (a.typ === 'freitext' || a.typ === 'mc')
    case 'anatomie': return a.herkunft === 'anatomie'
    case 'zuordnung': return a.typ === 'zuordnung'
    case 'reihenfolge': return a.typ === 'reihenfolge'
  }
}

/** Kandidaten zur Konfiguration (ohne Anzahlbegrenzung) */
export function kandidaten(pool: Aufgabe[], k: Pick<Konfiguration, 'form' | 'kbs' | 'schwierigkeit'>): Aufgabe[] {
  return pool.filter((a) => passtZurForm(a, k.form) && a.kb.some((x) => k.kbs.includes(x)) && (k.schwierigkeit === 0 || a.schwierigkeit === k.schwierigkeit))
}

/** Stellt die Prüfung zusammen. Liefert höchstens `anzahl` Aufgaben (weniger, wenn der Pool nicht reicht). */
export function erzeugePruefung(pool: Aufgabe[], k: Konfiguration): Aufgabe[] {
  const r = rng(k.seed)
  const kbs = k.kbs.length ? k.kbs : [...KBS]
  let liste = kandidaten(pool, { ...k, kbs })
  // Reicht die gewählte Schwierigkeit nicht, werden andere Stufen ergänzt
  if (liste.length < k.anzahl && k.schwierigkeit !== 0) {
    const ids = new Set(liste.map((a) => a.id))
    liste = [...liste, ...mischen(kandidaten(pool, { ...k, kbs, schwierigkeit: 0 }).filter((a) => !ids.has(a.id)), r)]
  }
  const frei = mischen(liste, r)
  const gewaehlt: Aufgabe[] = []
  const herkunft = new Map<string, number>()
  const anzahl = Math.min(k.anzahl, frei.length)
  const freitextZiel = k.form === 'schriftlich' ? Math.ceil(anzahl * 0.4) : 0

  for (let i = 0; i < anzahl; i++) {
    const ziel = kbs[i % kbs.length]
    const fehlt = freitextZiel - gewaehlt.filter((a) => a.typ === 'freitext').length
    const brauchtFreitext = fehlt > 0 && (i % 2 === 1 || anzahl - i <= fehlt)
    const offen = frei.filter((a) => !gewaehlt.includes(a))
    const stufen: ((a: Aufgabe) => boolean)[] = [
      (a) => a.kb[0] === ziel && (!brauchtFreitext || a.typ === 'freitext'),
      (a) => a.kb.includes(ziel) && (!brauchtFreitext || a.typ === 'freitext'),
      (a) => a.kb[0] === ziel,
      (a) => a.kb.includes(ziel),
      () => true
    ]
    let auswahl: Aufgabe[] = []
    for (const s of stufen) { auswahl = offen.filter(s); if (auswahl.length) break }
    // Vielfalt: Herkunft bevorzugen, die bisher am seltensten vorkam (Reihenfolge innerhalb bleibt zufällig)
    auswahl.sort((a, b) => (herkunft.get(a.herkunft) ?? 0) - (herkunft.get(b.herkunft) ?? 0))
    const a = auswahl[0]
    if (!a) break
    gewaehlt.push(a)
    herkunft.set(a.herkunft, (herkunft.get(a.herkunft) ?? 0) + 1)
  }
  // Freitextaufgaben ans Ende einer schriftlichen Prüfung (erst Wissensfragen, dann Fälle)
  return k.form === 'schriftlich' ? [...gewaehlt.filter((a) => a.typ !== 'freitext'), ...gewaehlt.filter((a) => a.typ === 'freitext')] : gewaehlt
}

/** Verteilung der Aufgaben auf die Schwerpunkt-Kompetenzbereiche */
export function verteilung(aufgaben: Aufgabe[]): Record<Kb, number> {
  const v = Object.fromEntries(KBS.map((x) => [x, 0])) as Record<Kb, number>
  aufgaben.forEach((a) => { v[a.kb[0]]++ })
  return v
}

/** empfohlene Bearbeitungszeit in Minuten (Orientierung für das Zeitlimit) */
export function empfohleneMinuten(aufgaben: Aufgabe[]): number {
  return aufgaben.reduce((s, a) => s + (a.typ === 'freitext' ? a.minuten : a.typ === 'mc' || a.typ === 'begriff' ? 1.5 : 3), 0)
}
