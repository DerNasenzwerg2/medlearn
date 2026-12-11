// Operatoren: Was verlangt die Aufgabenstellung? Eigene Erläuterungen (siehe Q.operatoren).
import type { ContentMeta } from '../../../../shared/content'
import { Q, meta } from './quellen'

export type OperatorId = 'nennen' | 'beschreiben' | 'erlaeutern' | 'begruenden' | 'analysieren' | 'beurteilen' | 'reflektieren'

export interface Operator {
  id: OperatorId
  label: string
  /** Anforderungsbereich: I Reproduktion · II Reorganisation/Transfer · III Reflexion/Problemlösung */
  ab: 1 | 2 | 3
  verlangt: string
  /** woran man eine gute Antwort erkennt */
  tipp: string
  /** typischer Fehler */
  fehler: string
}

export const AB_LABEL: Record<Operator['ab'], string> = { 1: 'AB I · Wiedergeben', 2: 'AB II · Anwenden, Zusammenhänge herstellen', 3: 'AB III · Bewerten, Urteilen, Reflektieren' }

export const OPERATOREN: Operator[] = [
  { id: 'nennen', label: 'Nennen', ab: 1,
    verlangt: 'Begriffe, Fakten oder Merkmale ohne Erklärung aufzählen.',
    tipp: 'Knapp und vollständig: Stichpunkte genügen. Auf die geforderte Anzahl achten.',
    fehler: 'Lange Erklärungen kosten Zeit und bringen keine Zusatzpunkte.' },
  { id: 'beschreiben', label: 'Beschreiben', ab: 1,
    verlangt: 'Einen Sachverhalt, Ablauf oder Zustand mit eigenen Worten geordnet und genau darstellen.',
    tipp: 'In ganzen Sätzen, in sinnvoller Reihenfolge, mit Fachbegriffen – aber ohne zu bewerten.',
    fehler: 'Nur Schlagworte aufzählen oder schon begründen, wo nur dargestellt werden soll.' },
  { id: 'erlaeutern', label: 'Erläutern', ab: 2,
    verlangt: 'Einen Sachverhalt darstellen und durch zusätzliche Informationen, Beispiele oder Zusammenhänge verständlich machen.',
    tipp: 'Aussage + Erklärung + Beispiel aus der Pflegepraxis oder dem Fall.',
    fehler: 'Nur die Definition wiedergeben, ohne Zusammenhang oder Beispiel.' },
  { id: 'begruenden', label: 'Begründen', ab: 2,
    verlangt: 'Eine Aussage oder Maßnahme durch Argumente (fachlich, rechtlich, wissenschaftlich) stützen.',
    tipp: 'Maßnahme → weil … → Bezug zum Fall. Quellenbasis nennen, z. B. Expertenstandard oder Gesetz.',
    fehler: 'Behauptungen ohne „weil“; allgemeine Begründungen ohne Bezug zur Person im Fall.' },
  { id: 'analysieren', label: 'Analysieren', ab: 2,
    verlangt: 'Eine Situation oder einen Fall kriteriengeleitet untersuchen und die wesentlichen Elemente und Zusammenhänge herausarbeiten.',
    tipp: 'Kriterien offenlegen (z. B. Pflegeprozess, Kommunikationsmodell, Risikofaktoren) und den Fall systematisch danach ordnen.',
    fehler: 'Den Fall nur nacherzählen.' },
  { id: 'beurteilen', label: 'Beurteilen', ab: 3,
    verlangt: 'Zu einem Sachverhalt ein begründetes, fachlich fundiertes Urteil fällen, ohne persönliche Wertung.',
    tipp: 'Kriterien nennen, Pro und Contra abwägen, zu einem klaren Ergebnis kommen.',
    fehler: 'Kein Urteil fällen oder nur die eigene Meinung ohne Fachbezug äußern.' },
  { id: 'reflektieren', label: 'Reflektieren', ab: 3,
    verlangt: 'Das eigene Handeln, Erleben oder eine Situation kritisch betrachten, mit Wissen, Normen und Werten in Beziehung setzen und Schlüsse für künftiges Handeln ziehen.',
    tipp: 'Was ist passiert? Wie habe ich gehandelt und warum? Was sagen Fachwissen, Recht und Ethik? Was mache ich künftig anders?',
    fehler: 'Nur Gefühle schildern oder nur loben bzw. kritisieren – ohne Konsequenz für das künftige Handeln.' }
]

export const OPERATOR: Record<OperatorId, Operator> = Object.fromEntries(OPERATOREN.map((o) => [o.id, o])) as Record<OperatorId, Operator>
export const OPERATOREN_META: ContentMeta = meta(Q.operatoren)
