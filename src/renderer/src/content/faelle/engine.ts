// Ablauf eines Stationsfalls als reine Funktionen (UI-unabhängig, testbar).
// Verallgemeinert die Schockraum-Ablauflogik (content/notfall/faelle/ablauf.ts) um strukturierte Aufgaben:
// Erhebung, Auswahl, Pflegeprobleme, Priorisierung, NEWS2, Werteinterpretation, ISBAR-/Übergabe-Baukasten,
// Dokumentation und EKG-Befundung. Jede Aufgabe ergibt eine Qualität 0–1, Punkte je Dimension und den Folgeknoten.
import { pruefeEkg, type EkgPruefung } from '../notfall/faelle/typen'
import {
  DIMENSIONEN, einstufungAus, news2, patchWerte,
  type DimId, type EkgAntwort, type Einstufung, type Fall, type Knoten, type Lage, type Reaktion, type Scores, type Weiter, type Werte, type WertePatch
} from './typen'

export { uhrzeitPlus } from '../notfall/faelle/ablauf'

export type Antwort =
  | { typ: 'entscheidung'; option: string }
  | { typ: 'erhebung' }
  | { typ: 'auswahl'; gewaehlt: string[] }
  | { typ: 'pflegeproblem'; wahl: Record<string, number | null> }
  | { typ: 'reihenfolge'; reihenfolge: string[] }
  | { typ: 'news2'; score: number | null; reaktion: Reaktion | null }
  | { typ: 'einschaetzung'; wahl: Record<string, Lage | null> }
  | { typ: 'baukasten'; wahl: (number | null)[] }
  | { typ: 'dokumentation'; urteil: (boolean | null)[]; formulierung: number | null }
  | { typ: 'ekg'; antwort: EkgAntwort }

/** Ein bewertetes Detail für Auflösung und Debriefing */
export interface Detail { text: string; ok: boolean; hinweis: string }

export interface Bewertung {
  qualitaet: number
  einstufung: Einstufung
  s: Scores
  /** Was die Lernenden getan haben (Kurzform für die Zeitleiste) */
  kurz: string
  /** Begründung / Musterlösung */
  erklaerung: string
  details: Detail[]
  next: string
  minuten: number
  werte?: WertePatch
  folge?: string
  ekg?: EkgPruefung
}

export interface Messung { minute: number; werte: Werte; anlass: string }

export interface Eintrag {
  knotenId: string
  phase: string
  typ: Knoten['typ']
  minute: number
  antwort: Antwort
  bewertung: Bewertung
}

export interface Lauf {
  knotenId: string
  minute: number
  werte: Werte
  /** Ids erhobener Informationen */
  erhoben: string[]
  messungen: Messung[]
  verlauf: Eintrag[]
}

/* ---------------- Ablauf ---------------- */

function betrete(fall: Fall, id: string, lauf: Omit<Lauf, 'knotenId'>): Lauf {
  const n = fall.knoten[id]
  if (!n) throw new Error(`${fall.id}: Knoten ${id} fehlt`)
  if (n.sprung) lauf = { ...lauf, minute: lauf.minute + n.sprung }
  const werte = patchWerte(lauf.werte, n.werte)
  const letzte = lauf.messungen[lauf.messungen.length - 1]
  const unveraendert = !!letzte && JSON.stringify(letzte.werte) === JSON.stringify(werte)
  const messungen = (n.werte || n.misst) && !unveraendert ? [...lauf.messungen, { minute: lauf.minute, werte, anlass: n.phase }] : lauf.messungen
  return { ...lauf, knotenId: id, werte, messungen }
}

export function starte(fall: Fall): Lauf {
  return betrete(fall, fall.start, { minute: 0, werte: fall.startWerte, erhoben: [], messungen: [], verlauf: [] })
}

export const aktuellerKnoten = (fall: Fall, lauf: Lauf): Knoten => fall.knoten[lauf.knotenId]

/** Einzelne Information erheben (Erhebungsknoten): kostet Zeit, schaltet Akteneinträge frei, misst ggf. Vitalwerte. */
export function erhebe(fall: Fall, lauf: Lauf, optionId: string): Lauf {
  const n = aktuellerKnoten(fall, lauf)
  if (n.typ !== 'erhebung') throw new Error(`${fall.id}: ${n.id} ist keine Erhebung`)
  const o = n.optionen.find((x) => x.id === optionId)
  if (!o) throw new Error(`${fall.id}: Erhebung ${optionId} fehlt`)
  if (lauf.erhoben.includes(o.id)) return lauf
  const minute = lauf.minute + o.minuten
  const messungen = o.misst ? [...lauf.messungen, { minute, werte: lauf.werte, anlass: o.text }] : lauf.messungen
  return { ...lauf, minute, erhoben: [...lauf.erhoben, o.id], messungen }
}

/** Bewertet eine Antwort im aktuellen Knoten (ohne den Lauf zu verändern). */
export function bewerte(fall: Fall, lauf: Lauf, a: Antwort): Bewertung {
  const n = aktuellerKnoten(fall, lauf)
  if (n.typ === 'ende') throw new Error(`${fall.id}: ${n.id} ist ein Ende`)
  if (n.typ !== a.typ) throw new Error(`${fall.id}: Antwort ${a.typ} passt nicht zu ${n.id} (${n.typ})`)

  if (n.typ === 'entscheidung' && a.typ === 'entscheidung') {
    const o = n.optionen.find((x) => x.id === a.option)
    if (!o) throw new Error(`${fall.id}: Option ${a.option} fehlt in ${n.id}`)
    const q = o.s.reduce((x, y) => x + y, 0) / 15
    return { qualitaet: q, einstufung: o.einstufung, s: o.s, kurz: o.text, erklaerung: o.erklaerung, details: [], next: o.next, minuten: o.minuten, werte: o.werte, folge: o.folge }
  }

  if (n.typ === 'ekg' && a.typ === 'ekg') {
    const p = pruefeEkg(n.ekg, a.antwort)
    const q = p.korrekt ? Math.max(0.6, p.anteil) : Math.min(0.4, p.anteil)
    return {
      ...strukturiert(n.dims, q), kurz: p.korrekt ? 'Rhythmus richtig befundet' : 'Rhythmus nicht richtig befundet',
      erklaerung: n.ekg.befund, details: [], next: p.korrekt ? n.ekg.weiter.richtig : n.ekg.weiter.falsch,
      minuten: n.minuten, folge: p.korrekt ? undefined : n.ekg.folgeFalsch, ekg: p
    }
  }

  let q = 0
  let details: Detail[] = []
  let kurz = ''
  let erklaerung = ''

  switch (n.typ) {
    case 'erhebung': {
      const gew = n.optionen.filter((o) => lauf.erhoben.includes(o.id))
      const rel = n.optionen.filter((o) => o.relevant)
      const irr = n.optionen.filter((o) => !o.relevant)
      const treffer = gew.filter((o) => o.relevant).length
      const fehl = gew.filter((o) => !o.relevant).length
      q = clamp((rel.length ? treffer / rel.length : 1) - (irr.length ? 0.5 * fehl / irr.length : 0))
      details = n.optionen.map((o) => {
        const g = lauf.erhoben.includes(o.id)
        return { text: o.text, ok: g === o.relevant, hinweis: `${g ? 'erhoben' : 'nicht erhoben'} – ${o.erklaerung}` }
      })
      kurz = `${treffer} von ${rel.length} wesentlichen Informationen erhoben${fehl ? `, ${fehl} nachrangige` : ''}`
      erklaerung = `Wesentlich: ${rel.map((o) => o.text).join(' · ')}.`
      break
    }
    case 'auswahl': {
      if (a.typ !== 'auswahl') break
      details = n.optionen.map((o) => {
        const g = a.gewaehlt.includes(o.id)
        return { text: o.text, ok: g === o.richtig, hinweis: o.erklaerung }
      })
      q = anteil(details)
      const r = n.optionen.filter((o) => o.richtig)
      kurz = `${details.filter((d) => d.ok).length} von ${details.length} Einschätzungen zutreffend`
      erklaerung = `Zutreffend: ${r.map((o) => o.text).join(' · ')}.`
      break
    }
    case 'pflegeproblem': {
      if (a.typ !== 'pflegeproblem') break
      let summe = 0
      details = n.probleme.map((p) => {
        const w = a.wahl[p.id] ?? null
        const gewaehlt = w !== null
        let punkte = 0
        let ok = false
        if (!p.zutreffend) { punkte = gewaehlt ? 0 : 1; ok = !gewaehlt }
        else if (gewaehlt) { ok = w === p.richtig; punkte = ok ? 1 : 0.5 }
        summe += punkte
        const begr = p.zutreffend ? ` Passende Begründung: ${zit(p.begruendungen[p.richtig])}.` : ''
        return { text: p.text, ok, hinweis: `${p.zutreffend ? 'trifft zu' : 'trifft nicht zu'}${gewaehlt && p.zutreffend && !ok ? ' – Begründung nicht schlüssig' : ''}. ${p.erklaerung}${begr}` }
      })
      q = n.probleme.length ? summe / n.probleme.length : 0
      kurz = `${n.probleme.filter((p) => a.wahl[p.id] !== null && a.wahl[p.id] !== undefined).length} Pflegeprobleme formuliert`
      erklaerung = `Zutreffend: ${n.probleme.filter((p) => p.zutreffend).map((p) => p.text).join(' · ')}.`
      break
    }
    case 'reihenfolge': {
      if (a.typ !== 'reihenfolge') break
      const soll = n.schritte.map((s) => s.id)
      q = reihenfolgeQualitaet(soll, a.reihenfolge)
      details = soll.map((id, i) => {
        const s = n.schritte[i]
        const ist = a.reihenfolge.indexOf(id)
        return { text: `${i + 1}. ${s.text}`, ok: ist === i, hinweis: `${ist === i ? 'richtig eingeordnet' : `von Ihnen an Position ${ist + 1}`} – ${s.erklaerung}` }
      })
      kurz = a.reihenfolge[0] === soll[0] ? `Priorität richtig gesetzt: ${n.schritte[0].text}` : `Begonnen mit: ${n.schritte.find((s) => s.id === a.reihenfolge[0])?.text ?? '–'}`
      erklaerung = `Sinnvolle Reihenfolge: ${n.schritte.map((s, i) => `${i + 1}. ${s.text}`).join(' · ')}`
      break
    }
    case 'news2': {
      if (a.typ !== 'news2') break
      const r = news2(lauf.werte)
      const scoreOk = a.score === r.gesamt
      const scoreNah = a.score !== null && Math.abs(a.score - r.gesamt) === 1
      const reakOk = a.reaktion === r.reaktion
      q = ((scoreOk ? 1 : scoreNah ? 0.5 : 0) + (reakOk ? 1 : 0)) / 2
      details = [
        { text: `NEWS2 gesamt: ${r.gesamt}`, ok: scoreOk, hinweis: `Ihre Angabe: ${a.score ?? '–'}. ${r.teile.filter((t) => t.punkte > 0).map((t) => `${t.param} ${t.wert} → ${t.punkte}`).join(', ') || 'alle Parameter 0 Punkte'}.` },
        { text: 'Reaktion', ok: reakOk, hinweis: reaktionsText(r.reaktion, r.einzelwert3, r.gesamt) }
      ]
      kurz = `NEWS2 ${a.score ?? '–'} angegeben (richtig: ${r.gesamt})`
      erklaerung = reaktionsText(r.reaktion, r.einzelwert3, r.gesamt)
      break
    }
    case 'einschaetzung': {
      if (a.typ !== 'einschaetzung') break
      details = n.parameter.map((p) => ({ text: `${p.label}: ${p.wert}`, ok: a.wahl[p.id] === p.richtig, hinweis: `${p.norm}. ${p.erklaerung}` }))
      q = anteil(details)
      kurz = `${details.filter((d) => d.ok).length} von ${details.length} Werten richtig eingeordnet`
      erklaerung = n.parameter.map((p) => `${p.label} ${p.wert}: ${p.richtig === 'normal' ? 'im Normbereich' : p.richtig === 'hoch' ? 'erhöht' : 'erniedrigt'}`).join(' · ')
      break
    }
    case 'baukasten': {
      if (a.typ !== 'baukasten') break
      let summe = 0
      details = n.abschnitte.map((ab, i) => {
        const w = a.wahl[i]
        const b = w === null || w === undefined ? null : ab.bausteine[w]
        const p = b?.guete === 'gut' ? 1 : b?.guete === 'teil' ? 0.5 : 0
        summe += p
        const best = ab.bausteine.find((x) => x.guete === 'gut')
        return { text: `${ab.label} – ${ab.titel}: ${b ? b.text : '(leer)'}`, ok: p === 1, hinweis: b && p === 1 ? b.erklaerung : `${b ? b.erklaerung + ' ' : ''}Besser: ${zit(best?.text ?? '')}` }
      })
      q = n.abschnitte.length ? summe / n.abschnitte.length : 0
      kurz = `${n.schema} an ${n.empfaenger}: ${details.filter((d) => d.ok).length} von ${details.length} Teilen treffend`
      erklaerung = n.abschnitte.map((ab) => `${ab.label}: ${ab.bausteine.find((x) => x.guete === 'gut')?.text ?? ''}`).join(' ')
      break
    }
    case 'dokumentation': {
      if (a.typ !== 'dokumentation') break
      details = n.eintraege.map((e, i) => ({ text: e.text, ok: a.urteil[i] === e.sachlich, hinweis: `${e.sachlich ? 'sachlich und überprüfbar' : 'wertend oder ungenau'} – ${e.erklaerung}` }))
      if (n.formulierung) {
        const f = n.formulierung
        const w = a.formulierung
        const richtig = f.optionen.findIndex((o) => o.richtig)
        details.push({ text: `Formulierung: ${w === null ? '(keine Auswahl)' : f.optionen[w].text}`, ok: w === richtig, hinweis: w !== null && w !== richtig ? `${f.optionen[w].erklaerung} Besser: ${zit(f.optionen[richtig].text)}` : f.optionen[richtig].erklaerung })
      }
      q = anteil(details)
      kurz = `${details.filter((d) => d.ok).length} von ${details.length} Dokumentationsurteilen zutreffend`
      erklaerung = 'Pflegedokumentation beschreibt beobachtbare Fakten mit Uhrzeit, Messwerten und Wortlaut statt Bewertungen; Maßnahmen, Wirkung und Informationsweitergabe werden nachvollziehbar festgehalten.'
      break
    }
  }

  if (n.typ === 'entscheidung' || n.typ === 'ekg') throw new Error(`${fall.id}: ${n.id} unerwartet`)
  const w: Weiter = n.weiter
  const gut = q >= (w.schwelle ?? 0.6)
  return {
    ...strukturiert(n.dims, q), kurz, erklaerung, details,
    next: gut ? w.gut : w.schlecht, minuten: w.minuten,
    werte: gut ? w.werteGut : w.werteSchlecht, folge: gut ? w.folgeGut : w.folgeSchlecht
  }
}

export function antworte(fall: Fall, lauf: Lauf, a: Antwort): Lauf {
  const n = aktuellerKnoten(fall, lauf)
  const b = bewerte(fall, lauf, a)
  const eintrag: Eintrag = { knotenId: n.id, phase: n.phase, typ: n.typ, minute: lauf.minute, antwort: a, bewertung: b }
  const nach = { ...lauf, minute: lauf.minute + b.minuten, werte: patchWerte(lauf.werte, b.werte), verlauf: [...lauf.verlauf, eintrag] }
  return betrete(fall, b.next, nach)
}

/* ---------------- Musterlösungen (für Tests und Auflösung) ---------------- */

export function musterAntwort(fall: Fall, lauf: Lauf, gut = true): Antwort {
  const n = aktuellerKnoten(fall, lauf)
  switch (n.typ) {
    case 'entscheidung': {
      const sort = [...n.optionen].sort((x, y) => sum(y.s) - sum(x.s))
      return { typ: 'entscheidung', option: (gut ? sort[0] : sort[sort.length - 1]).id }
    }
    case 'erhebung': return { typ: 'erhebung' }
    case 'auswahl': return { typ: 'auswahl', gewaehlt: n.optionen.filter((o) => o.richtig === gut).map((o) => o.id) }
    case 'pflegeproblem': return { typ: 'pflegeproblem', wahl: Object.fromEntries(n.probleme.map((p) => [p.id, gut ? (p.zutreffend ? p.richtig : null) : (p.zutreffend ? null : 0)])) }
    case 'reihenfolge': {
      const ids = n.schritte.map((s) => s.id)
      return { typ: 'reihenfolge', reihenfolge: gut ? ids : [...ids].reverse() }
    }
    case 'news2': {
      const r = news2(lauf.werte)
      return gut ? { typ: 'news2', score: r.gesamt, reaktion: r.reaktion } : { typ: 'news2', score: r.gesamt + 4, reaktion: r.reaktion === 'routine' ? 'notfall' : 'routine' }
    }
    case 'einschaetzung': return { typ: 'einschaetzung', wahl: Object.fromEntries(n.parameter.map((p) => [p.id, gut ? p.richtig : p.richtig === 'normal' ? 'hoch' : 'normal'])) }
    case 'baukasten': return { typ: 'baukasten', wahl: n.abschnitte.map((ab) => ab.bausteine.findIndex((b) => (gut ? b.guete === 'gut' : b.guete === 'falsch'))) }
    case 'dokumentation': return {
      typ: 'dokumentation', urteil: n.eintraege.map((e) => (gut ? e.sachlich : !e.sachlich)),
      formulierung: n.formulierung ? n.formulierung.optionen.findIndex((o) => o.richtig === gut) : null
    }
    case 'ekg': {
      const e = n.ekg
      const diagnose = gut ? e.diagnose : e.optionen.find((x) => x !== e.diagnose) ?? e.diagnose
      return { typ: 'ekg', antwort: { frequenz: e.frequenz?.wert ?? null, regelmaessig: e.regelmaessig, pWellen: e.pWellen, qrs: e.qrs, diagnose, zusatz: e.zusatz?.richtig } }
    }
    case 'ende': throw new Error('Ende hat keine Antwort')
  }
}

/** Erhebungsauswahl für Muster-/Fehlpfad: relevant (gut) oder nur nachrangig (schlecht). */
export function musterErhebung(fall: Fall, lauf: Lauf, gut = true): Lauf {
  const n = aktuellerKnoten(fall, lauf)
  if (n.typ !== 'erhebung') return lauf
  return n.optionen.filter((o) => o.relevant === gut).reduce((l, o) => erhebe(fall, l, o.id), lauf)
}

/* ---------------- Ergebnis ---------------- */

export interface Ergebnis {
  dimensionen: number[]
  gesamt: number
  aufgaben: number
  geeignet: number
}

export function ergebnis(lauf: Lauf): Ergebnis {
  const e = lauf.verlauf
  const dimensionen = DIMENSIONEN.map((_, i) => {
    const relevant = e.filter((x) => x.bewertung.s[i] >= 0 && gewertet(x, i))
    return relevant.length ? relevant.reduce((s, x) => s + x.bewertung.s[i], 0) / (3 * relevant.length) : 0
  })
  const gesamt = e.length ? e.reduce((s, x) => s + x.bewertung.qualitaet, 0) / e.length : 0
  return { dimensionen, gesamt, aufgaben: e.length, geeignet: e.filter((x) => x.bewertung.einstufung === 'geeignet').length }
}

/* ---------------- Hilfen ---------------- */

/** Zitat nur einmal in Anführungszeichen setzen */
const zit = (t: string): string => (t.startsWith('„') ? t : `„${t}“`)

const clamp = (x: number): number => Math.max(0, Math.min(1, x))
const sum = (s: Scores): number => s.reduce((a, b) => a + b, 0)
const anteil = (d: Detail[]): number => (d.length ? d.filter((x) => x.ok).length / d.length : 0)

/** Strukturierte Aufgaben bewerten nur ihre Dimensionen; nicht bewertete Dimensionen erhalten −1 (ignoriert). */
function strukturiert(dims: DimId[], q: number): { qualitaet: number; einstufung: Einstufung; s: Scores } {
  const s = DIMENSIONEN.map((d) => (dims.includes(d.id) ? Math.round(q * 30) / 10 : -1)) as Scores
  return { qualitaet: q, einstufung: einstufungAus(q), s }
}
const gewertet = (e: Eintrag, i: number): boolean => e.bewertung.s[i] >= 0

/** 1 bei exakter Reihenfolge, 0 bei umgekehrter (normierte Positionsabweichung) */
export function reihenfolgeQualitaet(soll: string[], ist: string[]): number {
  const n = soll.length
  if (n < 2) return 1
  const max = Math.floor((n * n) / 2)
  const abw = soll.reduce((s, id, i) => s + Math.abs(ist.indexOf(id) - i), 0)
  return clamp(1 - abw / max)
}

function reaktionsText(r: Reaktion, _einzel3: boolean, g: number): string {
  switch (r) {
    case 'notfall': return `Score ${g} (≥ 7): Notfallbewertung durch ein Team mit intensivmedizinischer Kompetenz, kontinuierliches Monitoring.`
    case 'dringlich': return g >= 5 ? `Score ${g} (5–6): dringliche ärztliche Einschätzung, Messung mindestens stündlich.` : `Score ${g}, aber ein Einzelparameter mit 3 Punkten: dringliche ärztliche Einschätzung, Messung mindestens stündlich.`
    case 'niedrig': return `Score ${g} (1–4): pflegefachliche Einschätzung, Messung alle 4–6 Stunden; Intervall und Eskalation nach Situation festlegen.`
    case 'routine': return 'Score 0: weiter beobachten, Messung mindestens alle 12 Stunden.'
  }
}

/** Deterministisches Mischen (gleiche Reihenfolge bei jedem Öffnen) */
export function mische<T>(arr: T[], saat: string): T[] {
  let h = 2166136261
  for (const c of saat) h = Math.imul(h ^ c.charCodeAt(0), 16777619)
  const rnd = (): number => { h = Math.imul(h ^ (h >>> 15), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909); h ^= h >>> 16; return (h >>> 0) / 4294967296 }
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] }
  // nie die Musterreihenfolge anbieten
  if (a.length > 1 && a.every((x, i) => x === arr[i])) a.push(a.shift()!)
  return a
}
