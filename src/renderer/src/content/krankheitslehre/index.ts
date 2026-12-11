import type { Fachbereich, FachbereichId, Krankheit, KrankheitFrage } from './types'
import { normalize } from '../../lib/text'
import { KARDIOLOGIE } from './kardiologie'
import { PNEUMOLOGIE } from './pneumologie'
import { NEUROLOGIE } from './neurologie'
import { GASTROENTEROLOGIE, NEPHROLOGIE } from './gastro-nephro'
import { ENDOKRINOLOGIE } from './endokrinologie'
import { CHIRURGIE, ORTHOPAEDIE } from './chirurgie-orthopaedie'
import { GERIATRIE, PAEDIATRIE, PSYCHIATRIE } from './psyche-alter-kind'
import { INFEKTIOLOGIE, INTENSIVMEDIZIN, ONKOLOGIE } from './onko-infekt-intensiv'

export * from './types'
export { HINWEIS, STAND, Q } from './quellen'

/** Reihenfolge = Anzeige */
export const FACHBEREICHE: Fachbereich[] = [
  { id: 'kardiologie', name: 'Kardiologie', text: 'Herz und Kreislauf' },
  { id: 'pneumologie', name: 'Pneumologie', text: 'Lunge und Atemwege' },
  { id: 'neurologie', name: 'Neurologie', text: 'Gehirn und Nervensystem' },
  { id: 'gastroenterologie', name: 'Gastroenterologie', text: 'Verdauungstrakt und Leber' },
  { id: 'nephrologie', name: 'Nephrologie', text: 'Nieren' },
  { id: 'endokrinologie', name: 'Endokrinologie', text: 'Hormone und Stoffwechsel' },
  { id: 'chirurgie', name: 'Chirurgie', text: 'Akutes Abdomen' },
  { id: 'orthopaedie', name: 'Orthopädie', text: 'Knochen und Gelenke' },
  { id: 'psychiatrie', name: 'Psychiatrie', text: 'Psychische Erkrankungen' },
  { id: 'paediatrie', name: 'Pädiatrie', text: 'Kinder und Jugendliche' },
  { id: 'geriatrie', name: 'Geriatrie', text: 'Erkrankungen im Alter' },
  { id: 'onkologie', name: 'Onkologie', text: 'Tumorerkrankungen' },
  { id: 'infektiologie', name: 'Infektiologie', text: 'Infektionen und Hygiene' },
  { id: 'intensivmedizin', name: 'Intensivmedizin', text: 'Organversagen und Schock' }
]

export const FACHBEREICH = Object.fromEntries(FACHBEREICHE.map((f) => [f.id, f])) as Record<FachbereichId, Fachbereich>

export const KRANKHEITEN: Krankheit[] = [
  ...KARDIOLOGIE, ...PNEUMOLOGIE, ...NEUROLOGIE, ...GASTROENTEROLOGIE, ...NEPHROLOGIE, ...ENDOKRINOLOGIE,
  ...CHIRURGIE, ...ORTHOPAEDIE, ...PSYCHIATRIE, ...PAEDIATRIE, ...GERIATRIE, ...ONKOLOGIE, ...INFEKTIOLOGIE, ...INTENSIVMEDIZIN
]

const BY_ID = new Map(KRANKHEITEN.map((k) => [k.id, k]))
export const krankheitById = (id: string | undefined): Krankheit | undefined => (id ? BY_ID.get(id) : undefined)

export const krankheitenIn = (f: FachbereichId): Krankheit[] => KRANKHEITEN.filter((k) => k.fachbereich === f)

/** Topic für logAnswer: krankheitslehre.<fachbereich> */
export const topicFor = (k: Pick<Krankheit, 'fachbereich'>): string => `krankheitslehre.${k.fachbereich}`

/**
 * Alle Prüfungsfragen (MC, genau eine richtige Antwort) – z. B. für die Prüfungssimulation.
 * ID: `<krankheitId>.f<n>` (stabil, da Lernfortschritt daran hängt: Fragen nur am Ende ergänzen).
 */
export const KRANKHEIT_FRAGEN: KrankheitFrage[] = KRANKHEITEN.flatMap((k) =>
  k.fragen.map((f, i) => ({
    id: `${k.id}.f${i + 1}`,
    krankheitId: k.id,
    fachbereich: k.fachbereich,
    frage: f.frage,
    optionen: f.optionen,
    richtig: f.richtig,
    erklaerung: f.erklaerung,
    meta: k.meta
  }))
)

export const fragenZu = (krankheitId: string): KrankheitFrage[] => KRANKHEIT_FRAGEN.filter((f) => f.krankheitId === krankheitId)

/** Volltextsuche über Name, Synonyme, ICD, Kurzbeschreibung und Fachbereich; Treffer im Namen zuerst */
export function sucheKrankheiten(q: string, liste: Krankheit[] = KRANKHEITEN): Krankheit[] {
  const n = normalize(q)
  if (!n) return liste
  const teile = n.split(' ').filter(Boolean)
  const rang = (k: Krankheit): number => {
    const name = normalize(k.name)
    const syn = k.synonyme.map(normalize).join(' | ')
    const rest = normalize([k.icd ?? '', k.kurz, FACHBEREICH[k.fachbereich].name].join(' '))
    const alles = `${name} | ${syn} | ${rest}`
    if (!teile.every((t) => alles.includes(t))) return -1
    if (name.startsWith(n)) return 3
    if (name.includes(n)) return 2
    if (syn.includes(n)) return 1
    return 0
  }
  return liste
    .map((k) => ({ k, r: rang(k) }))
    .filter((x) => x.r >= 0)
    .sort((a, b) => b.r - a.r)
    .map((x) => x.k)
}
