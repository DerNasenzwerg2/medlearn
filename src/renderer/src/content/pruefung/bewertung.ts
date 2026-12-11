// Bewertung: Freitext gegen Erwartungshorizont (Kernaspekte mit Synonymen, Toleranz, Teilpunkte),
// geschlossene Formate, Auswertung je Kompetenzbereich und Verbesserungsvorschläge.
// Reine Funktionen ohne Zugriff auf window/API – testbar mit Vitest.
import { editDistance, matchTerm, normalize } from '../../lib/text'
import { KOMPETENZBEREICHE, KBS, ROEMISCH, type Kb } from './kompetenz'
import { OPERATOR, type OperatorId } from './operatoren'
import type { Antwort, Aufgabe, Kernaspekt } from './typen'

/** Normalisiert für den Freitextabgleich: zusätzlich alle Satzzeichen entfernen. */
export function saeubern(s: string): string {
  return normalize(s).replace(/[^\p{L}\p{N} ]/gu, ' ').replace(/\s+/g, ' ').trim()
}

function wortPasst(token: string, wort: string, stamm: boolean, tol: number): boolean {
  if (token === wort) return true
  if (wort.length < 4) return false // Kürzel (z. B. „rr“, „af“) nur exakt
  if (stamm) {
    if (token.startsWith(wort)) return true
    if (wort.length >= 7 && token.length >= wort.length && editDistance(token.slice(0, wort.length), wort) <= tol) return true
    return wort.length >= 6 && token.includes(wort) // Kompositum, z. B. „sturzrisiko“ ⊃ „risiko“
  }
  // Flexionsendungen zulassen (Ressource → Ressourcen, Angehörige → Angehörigen)
  if (token.startsWith(wort) && token.length - wort.length <= 2) return true
  // Kompositum: Begriff steckt in einem längeren Wort
  if (wort.length >= 7 && token.includes(wort)) return true
  // Tippfehlertoleranz erst ab 7 Buchstaben: in freiem Text passen kurze Wörter sonst zufällig (nicht ≈ licht)
  if (wort.length >= 7 && Math.abs(token.length - wort.length) <= tol && editDistance(token, wort) <= tol) return true
  return false
}

/** Prüft, ob ein Begriff (ein Wort, Wortstamm mit * oder Wortgruppe) im Text vorkommt; liefert die Fundstelle. */
export function findeBegriff(tokens: string[], begriff: string, tol: number): string | null {
  const stamm = begriff.trim().endsWith('*')
  const woerter = saeubern(begriff.replace(/\*/g, '')).split(' ').filter(Boolean)
  if (!woerter.length) return null
  if (woerter.length === 1) {
    const t = tokens.find((x) => wortPasst(x, woerter[0], stamm, tol))
    return t ?? null
  }
  // Wortgruppe: alle Wörter innerhalb eines Fensters (Länge + 2), Reihenfolge egal
  const fenster = woerter.length + 2
  for (let i = 0; i < tokens.length; i++) {
    const ausschnitt = tokens.slice(i, i + fenster)
    const treffer = woerter.map((w, k) => ausschnitt.findIndex((x) => wortPasst(x, w, stamm && k === woerter.length - 1, tol)))
    if (treffer.every((t) => t >= 0)) {
      const von = Math.min(...treffer)
      return ausschnitt.slice(von, Math.max(...treffer) + 1).join(' ')
    }
  }
  return null
}

export interface AspektErgebnis { id: string; label: string; punkte: number; max: number; treffer: boolean; fund?: string; tipp?: string }
export interface FreitextErgebnis { aspekte: AspektErgebnis[]; punkte: number; max: number }

/** Freitext gegen Kernaspekte prüfen. Jeder gefundene Kernaspekt bringt seine Punkte (Teilpunkte). */
export function bewerteFreitext(text: string, aspekte: Kernaspekt[], toleranz = 1, deckel?: number): FreitextErgebnis {
  const tokens = saeubern(text).split(' ').filter(Boolean)
  const res = aspekte.map((a): AspektErgebnis => {
    let fund: string | null = null
    for (const b of a.begriffe) { fund = findeBegriff(tokens, b, toleranz); if (fund) break }
    return { id: a.id, label: a.label, max: a.punkte, punkte: fund ? a.punkte : 0, treffer: !!fund, fund: fund ?? undefined, tipp: a.tipp }
  })
  const summe = res.reduce((s, a) => s + a.punkte, 0)
  const max = res.reduce((s, a) => s + a.max, 0)
  return { aspekte: res, punkte: deckel ? Math.min(deckel, summe) : summe, max: deckel ? Math.min(deckel, max) : max }
}

/* ---------- alle Aufgabentypen ---------- */

export function maxPunkte(a: Aufgabe): number {
  switch (a.typ) {
    case 'freitext': { const m = a.kernaspekte.reduce((s, k) => s + k.punkte, 0); return a.deckel ? Math.min(a.deckel, m) : m }
    case 'zuordnung': case 'reihenfolge': return 2
    default: return 1
  }
}

export interface Ergebnis { punkte: number; max: number; freitext?: FreitextErgebnis; /** z. B. „3 von 4 Paaren richtig“ */ detail?: string }

const halb = (x: number): number => Math.round(x * 2) / 2

export function leereAntwort(a: Aufgabe): Antwort {
  switch (a.typ) {
    case 'mc': return { typ: 'mc', wahl: null }
    case 'freitext': return { typ: 'freitext', text: '' }
    case 'begriff': return { typ: 'begriff', text: '' }
    case 'zuordnung': return { typ: 'zuordnung', zuordnung: a.paare.map(() => null) }
    case 'reihenfolge': return { typ: 'reihenfolge', ordnung: [] }
  }
}

export function istBeantwortet(an: Antwort): boolean {
  switch (an.typ) {
    case 'mc': return an.wahl !== null
    case 'freitext': case 'begriff': return an.text.trim().length > 0
    case 'zuordnung': return an.zuordnung.some((x) => x !== null)
    case 'reihenfolge': return an.ordnung.length > 0
  }
}

export function bewerte(a: Aufgabe, an: Antwort, toleranz = 1): Ergebnis {
  const max = maxPunkte(a)
  if (a.typ === 'mc' && an.typ === 'mc') return { punkte: an.wahl === a.richtig ? 1 : 0, max }
  if (a.typ === 'begriff' && an.typ === 'begriff') {
    if (!an.text.trim()) return { punkte: 0, max }
    const m = matchTerm(an.text, a.akzeptiert, toleranz)
    return { punkte: m.ok ? 1 : 0, max, detail: m.ok ? (m.exact ? 'exakt' : `mit Toleranz (${m.matched})`) : undefined }
  }
  if (a.typ === 'freitext' && an.typ === 'freitext') {
    const f = bewerteFreitext(an.text, a.kernaspekte, toleranz, a.deckel)
    return { punkte: f.punkte, max, freitext: f }
  }
  if (a.typ === 'zuordnung' && an.typ === 'zuordnung') {
    // richtig, wenn die gewählte rechte Seite inhaltlich gleich ist (gleiche Texte zählen gleich)
    const ok = a.paare.filter((p, i) => an.zuordnung[i] !== null && a.paare[an.zuordnung[i]!].rechts === p.rechts).length
    return { punkte: halb((ok / a.paare.length) * max), max, detail: `${ok} von ${a.paare.length} Zuordnungen richtig` }
  }
  if (a.typ === 'reihenfolge' && an.typ === 'reihenfolge') {
    const n = a.schritte.length
    if (an.ordnung.length !== n) return { punkte: 0, max, detail: 'nicht vollständig sortiert' }
    // Anteil korrekter Nachbarschaften: ein verrutschter Schritt kostet nicht alle Punkte
    let ok = 0
    for (let k = 0; k < n - 1; k++) if (an.ordnung[k + 1] === an.ordnung[k] + 1) ok++
    const komplett = an.ordnung.every((x, i) => x === i)
    return { punkte: komplett ? max : halb((ok / (n - 1)) * max * 0.9), max, detail: komplett ? 'vollständig richtig' : `${ok} von ${n - 1} Übergängen richtig` }
  }
  return { punkte: 0, max }
}

/* ---------- Auswertung ---------- */

export interface Bilanz { punkte: number; max: number }
export const anteil = (b: Bilanz): number => (b.max > 0 ? b.punkte / b.max : 0)

/** Punkte je Kompetenzbereich: eine Aufgabe zählt für jeden ihrer Kompetenzbereiche. */
export function proKompetenzbereich(aufgaben: Aufgabe[], punkte: number[]): Record<Kb, Bilanz> {
  const r = Object.fromEntries(KBS.map((k) => [k, { punkte: 0, max: 0 }])) as Record<Kb, Bilanz>
  aufgaben.forEach((a, i) => a.kb.forEach((k) => { r[k].punkte += punkte[i] ?? 0; r[k].max += maxPunkte(a) }))
  return r
}

export function proOperator(aufgaben: Aufgabe[], punkte: number[]): Partial<Record<OperatorId, Bilanz>> {
  const r: Partial<Record<OperatorId, Bilanz>> = {}
  aufgaben.forEach((a, i) => { const b = (r[a.operator] ??= { punkte: 0, max: 0 }); b.punkte += punkte[i] ?? 0; b.max += maxPunkte(a) })
  return r
}

export interface Vorschlag { art: 'kb' | 'operator' | 'aspekt'; titel: string; text: string; kb?: Kb }

/** Individuelle Verbesserungsvorschläge aus schwachen Kompetenzbereichen, Operatoren und verpassten Kernaspekten. */
export function verbesserungsvorschlaege(aufgaben: Aufgabe[], punkte: number[], freitext: (FreitextErgebnis | undefined)[], grenze = 0.6): Vorschlag[] {
  const out: Vorschlag[] = []
  const kb = proKompetenzbereich(aufgaben, punkte)
  KBS.filter((k) => kb[k].max > 0 && anteil(kb[k]) < grenze)
    .sort((a, b) => anteil(kb[a]) - anteil(kb[b]))
    .forEach((k) => {
      const b = KOMPETENZBEREICHE[k]
      out.push({ art: 'kb', kb: k, titel: `Kompetenzbereich ${ROEMISCH[k]} · ${b.kurz} (${Math.round(anteil(kb[k]) * 100)}\u00a0%)`,
        text: `Gezielt wiederholen: ${b.ueben.map((u) => u.label).join(', ')}.` })
    })
  const op = proOperator(aufgaben, punkte)
  ;(Object.keys(op) as OperatorId[]).filter((o) => op[o]!.max >= 2 && anteil(op[o]!) < grenze)
    .sort((a, b) => anteil(op[a]!) - anteil(op[b]!) || op[b]!.max - op[a]!.max).slice(0, 2).forEach((o) => {
    out.push({ art: 'operator', titel: `Operator „${OPERATOR[o].label}“`, text: `${OPERATOR[o].tipp} Häufiger Fehler: ${OPERATOR[o].fehler}` })
  })
  const gesehen = new Set<string>()
  freitext.forEach((f, i) => f?.aspekte.filter((a) => !a.treffer).forEach((a) => {
    if (gesehen.has(a.label) || out.filter((x) => x.art === 'aspekt').length >= 4) return
    gesehen.add(a.label)
    out.push({ art: 'aspekt', titel: aufgaben[i].titel, text: a.tipp ? `${a.label} – ${a.tipp}` : `Fehlender Kernaspekt: ${a.label}` })
  }))
  return out
}
