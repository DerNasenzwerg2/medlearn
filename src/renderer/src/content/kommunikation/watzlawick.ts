// Die fünf pragmatischen Axiome nach Watzlawick, Beavin & Jackson (1969) – eigene Formulierungen.
import type { ContentMeta } from '../../../../shared/content'
import { Q, meta } from './quellen'

export interface Axiom {
  nr: 1 | 2 | 3 | 4 | 5
  kurz: string
  satz: string
  erklaerung: string
  pflege: string
}

export const AXIOME: Axiom[] = [
  {
    nr: 1, kurz: 'Nicht nicht kommunizieren',
    satz: 'Man kann nicht nicht kommunizieren.',
    erklaerung: 'Jedes Verhalten in Anwesenheit anderer hat Mitteilungscharakter – auch Schweigen, Wegschauen oder Nichtstun.',
    pflege: 'Wer wortlos und mit gesenktem Blick ins Zimmer kommt, sendet trotzdem eine Botschaft. Auch Menschen, die nicht sprechen (z. B. bei Aphasie oder fortgeschrittener Demenz), teilen sich mit.'
  },
  {
    nr: 2, kurz: 'Inhalts- und Beziehungsaspekt',
    satz: 'Jede Mitteilung hat einen Inhalts- und einen Beziehungsaspekt; der Beziehungsaspekt bestimmt, wie der Inhalt verstanden wird.',
    erklaerung: 'Neben dem „Was“ wird immer auch mitgeteilt, wie die Beteiligten zueinander stehen. Ist die Beziehung gestört, kommen auch Sachinformationen schlechter an.',
    pflege: 'Dieselbe Information zur Trinkmenge wird angenommen oder abgelehnt – je nachdem, ob sie wertschätzend oder belehrend wirkt.'
  },
  {
    nr: 3, kurz: 'Interpunktion',
    satz: 'Beziehungen werden durch die Interpunktion – die subjektive Gliederung – von Kommunikationsabläufen geprägt.',
    erklaerung: 'Jede Seite setzt den „Anfang“ einer Kette anders und sieht ihr eigenes Verhalten als Reaktion auf das der anderen. So entstehen Kreisläufe gegenseitiger Schuldzuweisung.',
    pflege: '„Ich komme seltener, weil er immer schimpft“ – „Ich schimpfe, weil sie so selten kommt.“ Beide haben aus ihrer Sicht recht.'
  },
  {
    nr: 4, kurz: 'Digital und analog',
    satz: 'Menschen kommunizieren digital (Worte, Begriffe) und analog (Mimik, Gestik, Tonfall, Haltung).',
    erklaerung: 'Digitale Kommunikation transportiert vor allem Inhalte, analoge vor allem Beziehung. Widersprechen sich beide, wirkt eine Botschaft unstimmig.',
    pflege: '„Ich habe Zeit für Sie“ – gesagt mit der Hand an der Türklinke – wird eher als Eile verstanden.'
  },
  {
    nr: 5, kurz: 'Symmetrisch oder komplementär',
    satz: 'Kommunikation verläuft symmetrisch (auf Augenhöhe, spiegelbildlich) oder komplementär (einander ergänzend, ungleich).',
    erklaerung: 'Symmetrische Beziehungen beruhen auf Gleichheit, komplementäre auf Unterschiedlichkeit, z. B. helfend – hilfesuchend. Beide Formen sind normal; problematisch wird es, wenn sie starr werden.',
    pflege: 'Pflegende und Pflegebedürftige stehen oft komplementär zueinander. Ziel ist, Selbstbestimmung zu stärken, statt die Abhängigkeit festzuschreiben.'
  }
]

export interface AxiomBeispiel { id: string; text: string; axiom: Axiom['nr']; erklaerung: string }

export const AXIOM_BEISPIELE: AxiomBeispiel[] = [
  { id: 'schweigen', axiom: 1, text: 'Ein Patient dreht sich zur Wand, als die Pflegekraft das Zimmer betritt, und sagt nichts.', erklaerung: 'Auch das Abwenden ist eine Mitteilung – etwa Rückzug, Ärger oder Erschöpfung.' },
  { id: 'kein-blick', axiom: 1, text: 'Eine Pflegekraft schiebt das Tablett wortlos auf den Nachttisch und geht.', erklaerung: 'Auch ohne Worte sagt das Verhalten etwas über Zeit und Zuwendung aus.' },
  { id: 'trinken-belehrend', axiom: 2, text: '„Wie oft soll ich Ihnen noch sagen, dass Sie mehr trinken müssen?“ – Die Bewohnerin schiebt das Glas weg.', erklaerung: 'Der Inhalt (mehr trinken) ist sachlich richtig, doch der belehrende Beziehungsaspekt bestimmt die Reaktion.' },
  { id: 'kollege-ton', axiom: 2, text: 'Ein Kollege gibt eine korrekte Information weiter, aber so herablassend, dass die Kollegin nur auf den Ton reagiert.', erklaerung: 'Die Beziehungsebene überlagert die Sachebene.' },
  { id: 'besuch-kreis', axiom: 3, text: 'Die Tochter: „Ich komme seltener, weil Vater nur schimpft.“ Der Vater: „Ich schimpfe, weil sie kaum noch kommt.“', erklaerung: 'Beide setzen den Beginn der Kette unterschiedlich – ein typischer Interpunktionskreislauf.' },
  { id: 'nachtdienst-kreis', axiom: 3, text: 'Frühdienst: „Der Nachtdienst lässt uns immer alles liegen.“ Nachtdienst: „Weil der Frühdienst uns nie hilft.“', erklaerung: 'Jede Gruppe sieht das eigene Verhalten nur als Reaktion auf das der anderen.' },
  { id: 'tuerklinke', axiom: 4, text: 'Die Pflegekraft sagt „Ich habe Zeit für Sie“, während sie die Hand an der Türklinke hat.', erklaerung: 'Digitale (Worte) und analoge Botschaft (Körperhaltung) widersprechen sich.' },
  { id: 'demenz-ton', axiom: 4, text: 'Ein Mensch mit fortgeschrittener Demenz versteht die Worte kaum, reagiert aber deutlich auf ruhige Stimme und Berührung.', erklaerung: 'Die analoge Kommunikation trägt hier die Beziehung.' },
  { id: 'streit-gleich', axiom: 5, text: 'Zwei gleich erfahrene Kollegen überbieten sich in einer Diskussion gegenseitig mit Argumenten, keiner gibt nach.', erklaerung: 'Symmetrische Kommunikation – beide streben nach Gleichheit bzw. Überlegenheit.' },
  { id: 'anleitung', axiom: 5, text: 'Eine Praxisanleiterin erklärt, die Auszubildende fragt nach und folgt den Hinweisen.', erklaerung: 'Komplementäre Kommunikation – die Rollen ergänzen sich.' },
  { id: 'abhaengigkeit', axiom: 5, text: 'Eine Pflegekraft übernimmt beim Waschen alles, obwohl der Patient Teile selbst könnte; er lässt es geschehen.', erklaerung: 'Eine starr gewordene komplementäre Beziehung, die Abhängigkeit verstärkt.' },
  { id: 'stille-uebergabe', axiom: 1, text: 'Bei der Übergabe erwähnt niemand den Patienten in Zimmer 5. Die neue Schicht schließt daraus, dort sei alles unauffällig.', erklaerung: 'Auch das Nichterwähnen wird als Mitteilung verstanden – ein Sicherheitsrisiko.' }
]

export const WATZLAWICK_META: ContentMeta = meta(Q.watzlawick, Q.icare)
