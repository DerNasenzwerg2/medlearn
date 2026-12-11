// Fragenpool: eigene Prüfungsaufgaben + lesend übernommene Fragen anderer Module (keine Änderung dort).
// Jede übernommene Frage erhält Kompetenzbereich, Operator und die Quellenangabe (meta) des Ursprungsmoduls.
import type { ContentMeta } from '../../../../shared/content'
import { CATALOG, acceptedTerms, isContext } from '../anatomie'
import { EINHEITEN as PHYSIO } from '../physiologie'
import { EINHEITEN as PW_EINHEITEN, RECHT, ZUORDNUNGEN } from '../pflegewissenschaft'
import { ABLAEUFE, THEMEN } from '../massnahmen'
import { AXIOME, AXIOM_BEISPIELE, WATZLAWICK_META } from '../kommunikation'
import { RHYTHMEN } from '../notfall'
import { QUIZ, QUIZ_META } from '../pharmakologie'
import { FREITEXT_AUFGABEN } from './aufgaben'
import { PRAKTISCHE_SIMULATIONEN } from './praktisch'
import type { Kb } from './kompetenz'
import type { Aufgabe, McAufgabe, ZuordnungAufgabe } from './typen'

/** Pseudozufall (mulberry32) – reproduzierbar je Saat */
export function rng(seed: number): () => number {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
export function mischen<T>(arr: T[], r: () => number): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] }
  return a
}
export const saat = (s: string): number => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0 }

/** MC-Optionen deterministisch mischen, damit „richtig“ nicht immer an derselben Stelle steht */
function mc(base: Omit<McAufgabe, 'typ' | 'optionen' | 'richtig'>, optionen: string[], richtig: number): McAufgabe {
  const idx = mischen(optionen.map((_, i) => i), rng(saat(base.id)))
  return { ...base, typ: 'mc', optionen: idx.map((i) => optionen[i]), richtig: idx.indexOf(richtig) }
}

/* ---------- Adapter ---------- */

const PHARMA_THEMA = { mechanismus: 'Wirkmechanismus', nebenwirkung: 'Nebenwirkungen', beobachtung: 'Beobachtung', verabreichung: 'Verabreichung' } as const

function ausPharmakologie(): Aufgabe[] {
  return QUIZ.map((q) => mc({
    id: `pharma:${q.id}`, kb: [3, 1] as Kb[], operator: q.thema === 'mechanismus' ? 'erlaeutern' : 'nennen', schwierigkeit: q.thema === 'mechanismus' ? 2 : 1,
    herkunft: 'pharmakologie', titel: `Arzneimittel · ${PHARMA_THEMA[q.thema]}`, frage: q.frage, erklaerung: q.erklaerung, meta: QUIZ_META
  }, q.optionen, q.richtig))
}

function ausPhysiologie(): Aufgabe[] {
  return PHYSIO.flatMap((e) => e.fragen.map((q): Aufgabe => {
    const basis = { id: `physio:${e.id}:${q.id}`, kb: [1, 5] as Kb[], herkunft: 'physiologie' as const, titel: `Physiologie · ${e.titel}`, frage: q.frage, erklaerung: q.erklaerung, meta: e.meta }
    if (q.typ === 'mc') return mc({ ...basis, operator: 'erlaeutern', schwierigkeit: 2 }, q.optionen, q.richtig)
    if (q.typ === 'zuordnung') return { ...basis, typ: 'zuordnung', operator: 'erlaeutern', schwierigkeit: 2, paare: q.paare }
    return { ...basis, typ: 'reihenfolge', operator: 'beschreiben', schwierigkeit: 2, schritte: q.schritte }
  }))
}

function ausPflegewissenschaft(): Aufgabe[] {
  const modelle = PW_EINHEITEN.map((e) => mc({
    id: `pw:${e.id}`, kb: (e.id === 'pflegeprozess' ? [1, 5] : [5]) as Kb[], operator: 'erlaeutern', schwierigkeit: 1, herkunft: 'pflegewissenschaft',
    titel: `Pflegewissenschaft · ${e.titel}`, frage: e.check.frage, erklaerung: e.check.erklaerung, meta: e.meta
  }, e.check.optionen, e.check.richtig))
  const recht = RECHT.map((r) => mc({
    id: `recht:${r.id}`, kb: [4] as Kb[], operator: 'beurteilen', schwierigkeit: 2, herkunft: 'pflegewissenschaft',
    titel: `Recht · ${r.titel}`, frage: r.check.frage, erklaerung: r.check.erklaerung, meta: r.meta
  }, r.check.optionen, r.check.richtig))
  // Zuordnungssets in Aufgaben zu je 4 Paaren mit unterschiedlichen Kategorien zerlegen
  const zuordnung: ZuordnungAufgabe[] = ZUORDNUNGEN.flatMap((z) => {
    const offen = [...z.items]
    const gruppen: typeof z.items[] = []
    while (offen.length >= 3) {
      const g: typeof z.items = []
      for (let i = 0; i < offen.length && g.length < 4; ) {
        if (!g.some((x) => x.kat === offen[i].kat)) g.push(...offen.splice(i, 1))
        else i++
      }
      if (g.length < 3) break
      gruppen.push(g)
    }
    const label = (id: string): string => z.kategorien.find((c) => c.id === id)?.label ?? id
    return gruppen.map((g, n): ZuordnungAufgabe => ({
      id: `pwz:${z.id}:${n + 1}`, typ: 'zuordnung', kb: [5] as Kb[], operator: 'analysieren', schwierigkeit: 2, herkunft: 'pflegewissenschaft',
      titel: `Zuordnung · ${z.titel}`, frage: z.aufgabe, paare: g.map((it) => ({ links: it.text, rechts: label(it.kat) })),
      erklaerung: g.map((it) => it.warum).join(' '), meta: z.meta
    }))
  })
  return [...modelle, ...recht, ...zuordnung]
}

function ausMassnahmen(): Aufgabe[] {
  const themen = THEMEN.map((t) => mc({
    id: `mn:${t.id}`, kb: [1] as Kb[], operator: 'begruenden', schwierigkeit: 1, herkunft: 'massnahmen',
    titel: `Maßnahmen · ${t.titel}`, frage: t.check.frage, erklaerung: t.check.erklaerung, meta: t.meta
  }, t.check.optionen, t.check.richtig))
  const ablaeufe = ABLAEUFE.map((a): Aufgabe => ({
    id: `ablauf:${a.id}`, typ: 'reihenfolge', kb: [1, 4] as Kb[], operator: 'beschreiben', schwierigkeit: 2, herkunft: 'massnahmen',
    titel: `Reihenfolge · ${a.titel}`, fall: a.kontext, frage: `Bringen Sie die Schritte „${a.titel}“ (${a.kurz}) in die richtige Reihenfolge.`,
    schritte: a.schritte.map((s) => s.text), erklaerung: a.schritte.map((s, i) => `${i + 1}. ${s.warum}`).join(' ') + (a.hinweis ? ` Hinweis: ${a.hinweis}` : ''), meta: a.meta
  }))
  return [...themen, ...ablaeufe]
}

function ausKommunikation(): Aufgabe[] {
  const opt = AXIOME.map((a) => `${a.nr}. Axiom – ${a.kurz}`)
  return AXIOM_BEISPIELE.map((b) => mc({
    id: `komm:axiom:${b.id}`, kb: [2] as Kb[], operator: 'analysieren', schwierigkeit: 2, herkunft: 'kommunikation',
    titel: 'Kommunikation · Axiome nach Watzlawick', fall: b.text, frage: 'Analysieren Sie die Situation: Welches Axiom nach Watzlawick wird hier vor allem deutlich?',
    erklaerung: b.erklaerung, meta: WATZLAWICK_META
  }, opt, b.axiom - 1))
}

function ausNotfall(): Aufgabe[] {
  const ids = Object.keys(RHYTHMEN) as (keyof typeof RHYTHMEN)[]
  const erst = ids.map((id) => {
    const r = RHYTHMEN[id]
    const richtig = r.erstfrage.optionen.findIndex((o) => o.richtig)
    return mc({
      id: `notfall:erst:${id}`, kb: [1, 3] as Kb[], operator: 'beurteilen', schwierigkeit: 2, herkunft: 'notfall',
      titel: `Notfall · ${r.name}`, fall: `Monitor: ${r.name} (${r.frequenz}).`, frage: r.erstfrage.frage,
      erklaerung: r.erstfrage.optionen[richtig].warum, meta: r.meta
    }, r.erstfrage.optionen.map((o) => o.text), richtig)
  })
  // EKG befunden: Welcher Rhythmus passt zu den Kriterien?
  const befund = ids.filter((id) => RHYTHMEN[id].trainer).map((id, n, liste) => {
    const r = RHYTHMEN[id]
    const andere = mischen(liste.filter((x) => x !== id && RHYTHMEN[x].name !== r.name), rng(saat(id))).slice(0, 3).map((x) => RHYTHMEN[x].name)
    return mc({
      id: `notfall:ekg:${id}`, kb: [1] as Kb[], operator: 'analysieren', schwierigkeit: 2, herkunft: 'notfall',
      titel: 'EKG befunden', fall: `Befund im Monitor-EKG: ${r.kriterien.join(' · ')}.`, frage: 'Analysieren Sie den Befund: Um welchen Rhythmus handelt es sich am ehesten?',
      erklaerung: `${r.name}: ${r.bedeutung}`, meta: r.meta
    }, [r.name, ...andere], 0)
  })
  return [...erst, ...befund]
}

function ausAnatomie(): Aufgabe[] {
  const gesehen = new Set<string>()
  const out: Aufgabe[] = []
  for (const s of CATALOG) {
    if (s.sets.every((set) => isContext(set, s.id))) continue
    if (s.puls) {
      if (gesehen.has('puls:' + s.de)) continue
      gesehen.add('puls:' + s.de)
      out.push({
        id: `anat:puls:${s.id}`, typ: 'begriff', kb: [1] as Kb[], operator: 'nennen', schwierigkeit: 2, herkunft: 'anatomie',
        titel: 'Anatomie · Pulstaststelle', fall: `Tastort: ${s.puls.stelle}`, frage: 'Nennen Sie die Arterie, deren Puls an dieser Stelle getastet wird (deutsch oder lateinisch).',
        akzeptiert: [...acceptedTerms(s, 'de'), ...acceptedTerms(s, 'la')], loesung: `${s.la} (${s.de})`, erklaerung: s.puls.technik, meta: s.meta
      })
      continue
    }
    if (gesehen.has(s.la) || s.la.toLowerCase() === s.de.toLowerCase()) continue
    gesehen.add(s.la)
    out.push({
      id: `anat:${s.id}`, typ: 'begriff', kb: [1] as Kb[], operator: 'nennen', schwierigkeit: 1, herkunft: 'anatomie',
      titel: 'Anatomie · Fachbegriff', frage: `Nennen Sie den lateinischen Fachbegriff für „${s.de}“.`,
      akzeptiert: acceptedTerms(s, 'la'), loesung: s.la, erklaerung: `${s.de} – ${s.funktion}`, meta: s.meta
    })
  }
  return out
}

/* ---------- Krankheitslehre (optional, entsteht parallel) ---------- */

interface KrankheitFrage { id: string; krankheitId: string; fachbereich: string; frage: string; optionen: string[]; richtig: number; erklaerung: string; meta: ContentMeta }

/** Lädt KRANKHEIT_FRAGEN, falls das Modul existiert; sonst leere Liste (Build bleibt grün). */
export async function ladeKrankheitslehre(): Promise<Aufgabe[]> {
  const mods = import.meta.glob('../krankheitslehre/index.ts')
  const lade = Object.values(mods)[0]
  if (!lade) return []
  try {
    const m = (await lade()) as { KRANKHEIT_FRAGEN?: KrankheitFrage[] }
    return (m.KRANKHEIT_FRAGEN ?? []).filter((q) => q.optionen?.length >= 2 && q.meta).map((q) => mc({
      id: `krank:${q.id}`, kb: [1] as Kb[], operator: 'erlaeutern', schwierigkeit: 2, herkunft: 'krankheitslehre',
      titel: `Krankheitslehre · ${q.fachbereich.charAt(0).toUpperCase()}${q.fachbereich.slice(1)}`, frage: q.frage, erklaerung: q.erklaerung, meta: q.meta
    }, q.optionen, q.richtig))
  } catch {
    return []
  }
}

/* ---------- Gesamtpool ---------- */

/** Freitextaufgaben aus den praktischen Simulationen sind auch einzeln im Pool (fallbezogen). */
const AUS_SIMULATION: Aufgabe[] = PRAKTISCHE_SIMULATIONEN.flatMap((p) => {
  const kontext = `${p.titel}. ${p.personen.map((x) => `${x.name}, ${x.alter} J.: ${x.kurz}`).join(' – ')}.`
  return [...p.phasen.planung, ...p.phasen.durchfuehrung, ...p.phasen.reflexion].map((a) => ({
    ...a, fall: a.fall ?? (a.id.endsWith('ereignis') ? `${kontext} ${p.ereignis}` : kontext)
  }))
})

export const EIGENE_AUFGABEN: Aufgabe[] = [...FREITEXT_AUFGABEN, ...AUS_SIMULATION]

let cache: Aufgabe[] | null = null
/** Statischer Pool (ohne Krankheitslehre) */
export function basisPool(): Aufgabe[] {
  cache ??= [...EIGENE_AUFGABEN, ...ausNotfall(), ...ausPflegewissenschaft(), ...ausMassnahmen(), ...ausKommunikation(), ...ausPharmakologie(), ...ausPhysiologie(), ...ausAnatomie()]
  return cache
}
