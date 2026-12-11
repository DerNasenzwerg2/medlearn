// Wissenseinheiten: Pflegemodelle, Theorien und Methoden. Eigene, knappe Lernzusammenfassungen.
import type { ContentMeta } from '../../../../shared/content'
import { Q, meta } from './quellen'

/** Darstellungsform des Modells in der Oberfläche */
export type Form = 'kreis' | 'raster' | 'trias' | 'stufen' | 'phasen' | 'fluss' | 'kategorien'
export type Gruppe = 'modell' | 'methode' | 'haltung'

export interface Check { frage: string; optionen: string[]; richtig: number; erklaerung: string }

export interface Einheit {
  id: string
  gruppe: Gruppe
  titel: string
  /** Urheberin/Urheber und Jahr, sofern zutreffend */
  person?: string
  kern: string
  form: Form
  elemente: { label: string; text?: string }[]
  /** Bedeutung für die Pflegepraxis */
  pflege: string
  merke?: string
  check: Check
  meta: ContentMeta
}

export const EINHEITEN: Einheit[] = [
  /* ---------------- Pflegemodelle und Theorien ---------------- */
  {
    id: 'pflegeprozess', gruppe: 'modell', titel: 'Pflegeprozess', person: 'Fiechter & Meier, 1981', form: 'kreis', meta: meta(Q.fiechterMeier, Q.icare),
    kern: 'Der Pflegeprozess ist ein Regelkreis: Pflege wird systematisch geplant, durchgeführt und überprüft – und die Ergebnisse fließen in die nächste Runde ein.',
    elemente: [
      { label: 'Informationssammlung', text: 'Gespräch, Beobachtung, Assessments, Dokumente, Angehörige' },
      { label: 'Probleme und Ressourcen erkennen', text: 'Pflegeprobleme formulieren, Fähigkeiten benennen' },
      { label: 'Pflegeziele festlegen', text: 'gemeinsam mit der Person, überprüfbar formuliert' },
      { label: 'Maßnahmen planen', text: 'wer, was, wann, wie oft, womit' },
      { label: 'Maßnahmen durchführen', text: 'nach Plan, Abweichungen begründen' },
      { label: 'Wirkung beurteilen', text: 'Ziel erreicht? Plan anpassen – der Kreis beginnt neu' }
    ],
    pflege: 'Die Steuerung des Pflegeprozesses ist eine vorbehaltene Aufgabe von Pflegefachpersonen (§ 4 PflBG). Andere Modelle (z. B. vier Schritte der WHO) fassen Schritte zusammen; das Prinzip des Regelkreises bleibt gleich.',
    merke: 'Ein Regelkreis, kein Formular: Jede Evaluation kann zu neuen Informationen und damit zu einem neuen Durchlauf führen.',
    check: { frage: 'Frau K. erreicht ihr Ziel „trinkt 1500 ml täglich“ nach einer Woche nicht. Welcher Schritt folgt laut Regelkreis?', optionen: ['Der Plan wird unverändert weitergeführt', 'Informationen erneut sammeln, Ursachen klären und Ziel bzw. Maßnahmen anpassen', 'Das Pflegeproblem wird gestrichen', 'Nur die Dokumentation wird ergänzt'], richtig: 1,
      erklaerung: 'Die Evaluation schließt den Kreis: Nicht erreichte Ziele sind ein Anlass, Ursachen zu klären und Ziel oder Maßnahmen anzupassen.' }
  },
  {
    id: 'aedl', gruppe: 'modell', titel: 'AEDL', person: 'Monika Krohwinkel', form: 'raster', meta: meta(Q.krohwinkel, Q.krohwinkel1993),
    kern: 'Die Aktivitäten und existenziellen Erfahrungen des Lebens (AEDL) gliedern, worin ein Mensch Unterstützung braucht – und wo er Fähigkeiten hat. Krohwinkel entwickelte das Modell in einer Studie zur Pflege von Menschen nach Schlaganfall (Fördernde Prozesspflege).',
    elemente: [
      { label: 'Kommunizieren' }, { label: 'Sich bewegen' }, { label: 'Vitale Funktionen aufrechterhalten' }, { label: 'Sich pflegen' },
      { label: 'Essen und trinken' }, { label: 'Ausscheiden' }, { label: 'Sich kleiden' }, { label: 'Ruhen und schlafen' },
      { label: 'Sich beschäftigen' }, { label: 'Sich als Mann oder Frau fühlen und verhalten' }, { label: 'Für eine sichere Umgebung sorgen' },
      { label: 'Soziale Bereiche des Lebens sichern' }, { label: 'Mit existenziellen Erfahrungen des Lebens umgehen' }
    ],
    pflege: 'Die AEDL-Struktur ist in vielen Einrichtungen Grundlage für Anamnese und Pflegeplanung. Typisch für Krohwinkel: Fähigkeiten (Ressourcen) werden gleichrangig mit Defiziten erfasst, und auch Angehörige werden einbezogen.',
    merke: 'Krohwinkel hat das Modell später zu den ABEDL weiterentwickelt (Beziehungen ausdrücklich ergänzt).',
    check: { frage: 'Ein Bewohner trauert um seine verstorbene Ehefrau und sagt, er sehe keinen Sinn mehr. Welche AEDL ist vor allem berührt?', optionen: ['Sich beschäftigen', 'Mit existenziellen Erfahrungen des Lebens umgehen', 'Kommunizieren', 'Ruhen und schlafen'], richtig: 1,
      erklaerung: 'Verlust, Trauer und Sinnfragen gehören zu den existenziellen Erfahrungen – auch wenn andere AEDL (z. B. Schlaf) mitbetroffen sein können.' }
  },
  {
    id: 'abedl', gruppe: 'modell', titel: 'ABEDL', person: 'Monika Krohwinkel', form: 'kategorien', meta: meta(Q.krohwinkel),
    kern: 'Die Aktivitäten, Beziehungen und existenziellen Erfahrungen des Lebens (ABEDL) sind die Weiterentwicklung der AEDL. Sie ordnen die Lebensbereiche in drei Kategorien und betonen Beziehungen als eigenen Bereich.',
    elemente: [
      { label: 'Lebensaktivitäten realisieren können', text: 'z. B. kommunizieren, sich bewegen, vitale Funktionen, sich pflegen, essen und trinken, ausscheiden, sich kleiden, ruhen und schlafen, sich beschäftigen, Sexualität, sichere Umgebung' },
      { label: 'Soziale Kontakte, Beziehungen und Bereiche sichern und gestalten können', text: 'Beziehungen zu Angehörigen, Freundinnen und Freunden, Pflegenden; soziale Teilhabe' },
      { label: 'Mit existenziellen Erfahrungen des Lebens umgehen und sich dabei entwickeln können', text: 'z. B. Angst, Verlust, Hoffnung, Sinn, Freude, Glaube' }
    ],
    pflege: 'Die ABEDL machen sichtbar, dass Pflege nicht nur Verrichtungen umfasst: Wie ein Mensch Beziehungen erlebt und mit Krisen umgeht, beeinflusst seine Gesundheit und ist Teil der Pflegeplanung.',
    check: { frage: 'Was unterscheidet die ABEDL vor allem von den AEDL?', optionen: ['Sie verzichten auf existenzielle Erfahrungen', 'Beziehungen und soziale Bereiche werden als eigene Kategorie hervorgehoben', 'Sie sind ein reines Dokumentationsformular', 'Sie stammen von Liliane Juchli'], richtig: 1,
      erklaerung: 'Das „B“ steht für Beziehungen. Krohwinkel ordnet die Bereiche in drei Kategorien und stellt Beziehungen ausdrücklich heraus.' }
  },
  {
    id: 'atl', gruppe: 'modell', titel: 'ATL', person: 'Liliane Juchli', form: 'raster', meta: meta(Q.juchli, Q.roper),
    kern: 'Die Aktivitäten des täglichen Lebens (ATL) nach Liliane Juchli beschreiben zwölf Lebensbereiche. Juchli knüpfte an das Modell der Lebensaktivitäten von Roper, Logan und Tierney an.',
    elemente: [
      { label: 'Wach sein und schlafen' }, { label: 'Sich bewegen' }, { label: 'Sich waschen und kleiden' }, { label: 'Essen und trinken' },
      { label: 'Ausscheiden' }, { label: 'Körpertemperatur regulieren' }, { label: 'Atmen' }, { label: 'Sich sicher fühlen und verhalten' },
      { label: 'Raum und Zeit gestalten – arbeiten und spielen' }, { label: 'Kommunizieren' }, { label: 'Kind, Frau, Mann sein' }, { label: 'Sinn finden im Werden, Sein, Vergehen' }
    ],
    pflege: 'Die ATL waren lange das verbreitetste Gliederungsmodell in der deutschsprachigen Pflegeausbildung. Sie helfen, eine Anamnese vollständig zu strukturieren.',
    merke: 'ATL (Juchli, 12 Bereiche) ≠ AEDL (Krohwinkel, 13 Bereiche). Beide Modelle wurden in den Ausgaben ihrer Lehrbücher weiterentwickelt.',
    check: { frage: 'Welcher Bereich ist ein ATL nach Juchli, aber keine eigene AEDL?', optionen: ['Kommunizieren', 'Körpertemperatur regulieren', 'Ausscheiden', 'Essen und trinken'], richtig: 1,
      erklaerung: 'Juchli führt „Körpertemperatur regulieren“ und „Atmen“ getrennt. Bei Krohwinkel stecken sie in „Vitale Funktionen aufrechterhalten“.' }
  },
  {
    id: 'orem', gruppe: 'modell', titel: 'Selbstpflegedefizit-Theorie', person: 'Dorothea E. Orem', form: 'trias', meta: meta(Q.orem),
    kern: 'Menschen sorgen normalerweise selbst für sich (Selbstpflege). Pflege wird nötig, wenn die Selbstpflegefähigkeit nicht ausreicht, um den Selbstpflegebedarf zu decken – dann besteht ein Selbstpflegedefizit.',
    elemente: [
      { label: 'Vollständig kompensatorisch', text: 'Pflege übernimmt die Selbstpflege weitgehend, z. B. bei Bewusstlosigkeit' },
      { label: 'Teilweise kompensatorisch', text: 'Pflegende und Betroffene teilen sich die Aufgaben' },
      { label: 'Unterstützend-erziehend', text: 'die Person kann es selbst, braucht Beratung, Anleitung, Begleitung' }
    ],
    pflege: 'Orem beschreibt zudem drei Arten von Selbstpflegeerfordernissen (allgemeine, entwicklungsbedingte, gesundheitsbedingte) und Hilfsmethoden wie für jemanden handeln, anleiten, unterstützen, eine fördernde Umgebung schaffen und unterrichten.',
    merke: 'Ziel ist, so viel Selbstpflege wie möglich zu erhalten – Pflege kompensiert nur das Defizit.',
    check: { frage: 'Ein junger Mann mit neu diagnostiziertem Diabetes lernt, sich Insulin zu spritzen. Welches Pflegesystem passt?', optionen: ['Vollständig kompensatorisch', 'Teilweise kompensatorisch', 'Unterstützend-erziehend', 'Keines – er braucht keine Pflege'], richtig: 2,
      erklaerung: 'Er kann die Handlung körperlich selbst ausführen, braucht aber Wissen und Anleitung.' }
  },
  {
    id: 'henderson', gruppe: 'modell', titel: 'Bedürfnismodell', person: 'Virginia Henderson, 1960', form: 'raster', meta: meta(Q.henderson),
    kern: 'Henderson beschreibt die besondere Aufgabe der Pflege: Menschen bei Aktivitäten zu unterstützen, die zu Gesundheit, Genesung oder einem friedlichen Sterben beitragen und die sie ohne Hilfe selbst ausführen würden, wenn sie die nötige Kraft, den Willen oder das Wissen hätten – mit dem Ziel, Unabhängigkeit so rasch wie möglich wiederzuerlangen.',
    elemente: [
      { label: 'Normal atmen' }, { label: 'Ausreichend essen und trinken' }, { label: 'Ausscheiden' }, { label: 'Sich bewegen und eine gewünschte Haltung einnehmen' },
      { label: 'Schlafen und ruhen' }, { label: 'Passende Kleidung wählen, sich an- und auskleiden' }, { label: 'Körpertemperatur im Normbereich halten' },
      { label: 'Körper sauber und gepflegt halten, Haut schützen' }, { label: 'Gefahren vermeiden und andere nicht gefährden' },
      { label: 'Mit anderen kommunizieren' }, { label: 'Nach dem eigenen Glauben leben' }, { label: 'Einer Arbeit nachgehen, die Befriedigung gibt' },
      { label: 'Spielen oder sich erholen' }, { label: 'Lernen, entdecken, Neugier befriedigen' }
    ],
    pflege: 'Die 14 Grundbedürfnisse sind die Grundlage späterer Lebensaktivitäten-Modelle. Hendersons Pflegedefinition wurde 1960 vom ICN veröffentlicht.',
    check: { frage: 'Welches Ziel steht bei Henderson im Mittelpunkt?', optionen: ['Möglichst viele Tätigkeiten für den Menschen übernehmen', 'Unabhängigkeit so rasch wie möglich wiedererlangen – oder ein friedliches Sterben ermöglichen', 'Ärztliche Anordnungen umsetzen', 'Krankheiten diagnostizieren'], richtig: 1,
      erklaerung: 'Henderson betont die Unabhängigkeit der Person; wo diese nicht erreichbar ist, die Begleitung zu einem friedlichen Tod.' }
  },
  {
    id: 'peplau', gruppe: 'modell', titel: 'Interpersonale Beziehung', person: 'Hildegard E. Peplau, 1952', form: 'phasen', meta: meta(Q.peplau),
    kern: 'Pflege ist ein zwischenmenschlicher Prozess. Die Beziehung zwischen Pflegeperson und Patientin bzw. Patient durchläuft Phasen und ist selbst ein Mittel der Pflege.',
    elemente: [
      { label: 'Orientierung', text: 'man lernt sich kennen, das Problem wird gemeinsam erfasst' },
      { label: 'Identifikation', text: 'die Person wendet sich Pflegenden zu, die helfen können' },
      { label: 'Nutzung', text: 'Angebote der Beziehung werden aktiv genutzt (engl. exploitation)' },
      { label: 'Ablösung', text: 'Bedürfnisse sind erfüllt, die Beziehung wird bewusst beendet (resolution)' }
    ],
    pflege: 'Peplau beschreibt außerdem Rollen der Pflegenden, z. B. Fremde, Ressourcenperson, Lehrende, Beratende, Stellvertretende und Führende. Für Entlassung und Abschied heißt das: Die Ablösung ist Teil der Pflege und will vorbereitet sein.',
    check: { frage: 'Ein Patient stellt kurz vor der Entlassung viele Fragen zu Hilfen zu Hause und verabschiedet sich. In welcher Phase befindet sich die Beziehung?', optionen: ['Orientierung', 'Identifikation', 'Nutzung', 'Ablösung'], richtig: 3,
      erklaerung: 'Die gemeinsame Arbeit ist weitgehend abgeschlossen; Selbstständigkeit und Abschied stehen im Vordergrund.' }
  },
  {
    id: 'salutogenese', gruppe: 'modell', titel: 'Salutogenese', person: 'Aaron Antonovsky', form: 'trias', meta: meta(Q.antonovsky),
    kern: 'Statt zu fragen, was krank macht, fragt die Salutogenese: Was hält Menschen gesund? Gesundheit und Krankheit sind Pole eines Kontinuums. Zentral ist das Kohärenzgefühl (Sense of Coherence).',
    elemente: [
      { label: 'Verstehbarkeit', text: 'Ereignisse sind nachvollziehbar und einzuordnen' },
      { label: 'Handhabbarkeit', text: 'es gibt Mittel, Anforderungen zu bewältigen – eigene oder fremde' },
      { label: 'Bedeutsamkeit', text: 'es lohnt sich, sich zu engagieren; das Leben hat Sinn' }
    ],
    pflege: 'Pflege kann das Kohärenzgefühl stärken: verständlich informieren (Verstehbarkeit), Hilfsmittel und Unterstützung anbieten (Handhabbarkeit), an Werten und Zielen der Person anknüpfen (Bedeutsamkeit). Antonovsky nennt Hilfen dafür generalisierte Widerstandsressourcen.',
    check: { frage: 'Eine Patientin sagt nach der Schulung: „Jetzt weiß ich, warum mein Zucker abends so hoch ist.“ Welche Komponente wurde gestärkt?', optionen: ['Verstehbarkeit', 'Handhabbarkeit', 'Bedeutsamkeit', 'Keine'], richtig: 0,
      erklaerung: 'Sie kann das Geschehen nun einordnen und erklären – das ist Verstehbarkeit.' }
  },
  {
    id: 'maslow', gruppe: 'modell', titel: 'Bedürfnishierarchie', person: 'Abraham H. Maslow, 1943', form: 'stufen', meta: meta(Q.maslow, Q.maslow1954),
    kern: 'Maslow ordnet menschliche Bedürfnisse in eine Rangfolge: Grundlegende Bedürfnisse drängen sich meist vor, bevor höhere handlungsleitend werden.',
    elemente: [
      { label: 'Selbstverwirklichung', text: 'Potenziale entfalten' },
      { label: 'Wertschätzung', text: 'Anerkennung, Selbstachtung' },
      { label: 'Soziale Bedürfnisse', text: 'Zugehörigkeit, Liebe' },
      { label: 'Sicherheit', text: 'Schutz, Stabilität, Ordnung' },
      { label: 'Physiologische Bedürfnisse', text: 'Atmung, Nahrung, Schlaf, Wärme' }
    ],
    pflege: 'Hilfreich zur Priorisierung: Atemnot geht vor Freizeitgestaltung. Aber: Die bekannte Pyramide stammt nicht von Maslow selbst, und Maslow beschrieb die Rangfolge nicht als starr – Menschen können auch bei Not nach Würde und Sinn streben.',
    check: { frage: 'Welche Aussage zur Bedürfnishierarchie trifft zu?', optionen: ['Eine Stufe muss vollständig erfüllt sein, bevor die nächste zählt', 'Die Rangfolge ist eine Orientierung; sie gilt nicht starr', 'Selbstverwirklichung ist die unterste Stufe', 'Das Modell stammt von Virginia Henderson'], richtig: 1,
      erklaerung: 'Maslow beschreibt eine Tendenz. Für die Pflege ist das Modell eine Priorisierungshilfe, kein Gesetz.' }
  },

  /* ---------------- Methoden ---------------- */
  {
    id: 'sis', gruppe: 'methode', titel: 'Strukturmodell und SIS', person: 'Ein-STEP, Projekt seit 2015', form: 'fluss', meta: meta(Q.einstep, Q.bmgEntbuerokratisierung),
    kern: 'Das Strukturmodell vereinfacht die Pflegedokumentation in der Langzeitpflege. Es besteht aus vier Elementen und beginnt mit der Strukturierten Informationssammlung (SIS), die die Sicht der pflegebedürftigen Person an den Anfang stellt.',
    elemente: [
      { label: 'SIS', text: 'Feld B: Was bewegt die Person, was wünscht sie sich? Themenfelder (C1) und Risikomatrix (C2) mit der fachlichen Einschätzung' },
      { label: 'Maßnahmenplanung', text: 'individuell, aus der SIS abgeleitet' },
      { label: 'Berichteblatt', text: 'Fokus auf Abweichungen und Besonderheiten' },
      { label: 'Evaluation', text: 'Zeitpunkte und Anlässe aus SIS und Verlauf' }
    ],
    pflege: 'Sechs Themenfelder: 1. Kognitive und kommunikative Fähigkeiten, 2. Mobilität und Beweglichkeit, 3. Krankheitsbezogene Anforderungen und Belastungen, 4. Selbstversorgung, 5. Leben in sozialen Beziehungen, 6. Wohnen/Häuslichkeit (stationär) bzw. Haushaltsführung (ambulant). Die Risikomatrix fragt Dekubitus, Sturz, Inkontinenz, Schmerz und Ernährung ab: Liegt ein Risiko vor, ist eine weitere Einschätzung nötig?',
    merke: 'Die Risikomatrix ersetzt keine Expertenstandards – sie zeigt, wo eine vertiefte Einschätzung folgen muss.',
    check: { frage: 'Was steht in der SIS ganz am Anfang?', optionen: ['Die Risikomatrix', 'Die Sicht der pflegebedürftigen Person in eigenen Worten', 'Die ärztlichen Diagnosen', 'Die Maßnahmenplanung'], richtig: 1,
      erklaerung: 'Das Feld B hält fest, was die Person selbst beschäftigt und was sie sich wünscht – möglichst im Originalton.' }
  },
  {
    id: 'assessment', gruppe: 'methode', titel: 'Pflegeassessment', form: 'fluss', meta: meta(Q.barthel, Q.icare),
    kern: 'Ein Assessment ist die strukturierte Einschätzung eines Pflegephänomens, oft mit einem Instrument. Es ergänzt – ersetzt aber nicht – die fachliche Beurteilung.',
    elemente: [
      { label: 'Screening', text: 'kurze Prüfung: Liegt überhaupt ein Risiko vor?' },
      { label: 'Vertiefte Einschätzung', text: 'Ursachen, Ausprägung, Ressourcen' },
      { label: 'Instrument', text: 'z. B. Barthel-Index (Alltagsfunktionen), Schmerzskalen, Ernährungsscreenings' },
      { label: 'Wiederholung', text: 'bei Veränderungen und in festgelegten Abständen' }
    ],
    pflege: 'Gute Instrumente sind geprüft (Gültigkeit, Zuverlässigkeit) und passen zur Zielgruppe. Ein Zahlenwert allein begründet noch keine Maßnahme.',
    check: { frage: 'Ein Screening ergibt „Sturzrisiko kann nicht ausgeschlossen werden“. Was folgt?', optionen: ['Sofort Bettgitter anbringen', 'Eine vertiefte Einschätzung der individuellen Risikofaktoren', 'Nichts, Screenings sind nur informativ', 'Die Person darf nicht mehr allein gehen'], richtig: 1,
      erklaerung: 'Ein positives Screening ist der Anlass für die vertiefte Einschätzung, aus der individuelle Maßnahmen abgeleitet werden.' }
  },
  {
    id: 'biografie', gruppe: 'methode', titel: 'Biografiearbeit', form: 'fluss', meta: meta(Q.icare, Q.thiemesPflege),
    kern: 'Biografiearbeit nutzt das Wissen über Lebensgeschichte, Gewohnheiten und Werte eines Menschen, um Pflege individuell zu gestalten und Verhalten besser zu verstehen.',
    elemente: [
      { label: 'Erfragen', text: 'mit Einverständnis, im Gespräch, auch mit Angehörigen' },
      { label: 'Verstehen', text: 'Gewohnheiten, Rituale, prägende Erfahrungen' },
      { label: 'Nutzen', text: 'Tagesstruktur, Ansprache, Beschäftigung anpassen' },
      { label: 'Schützen', text: 'nur Pflegerelevantes dokumentieren, Grenzen respektieren' }
    ],
    pflege: 'Besonders bei Menschen mit Demenz kann das Wissen um frühere Gewohnheiten (z. B. frühes Aufstehen eines ehemaligen Landwirts) Unruhe erklären. Niemand muss seine Lebensgeschichte erzählen.',
    check: { frage: 'Was ist bei der Biografiearbeit wichtig?', optionen: ['Möglichst alle Lebensereignisse lückenlos dokumentieren', 'Freiwilligkeit und Datensparsamkeit – nur pflegerelevante Informationen', 'Angehörige ohne Wissen der Person befragen', 'Sie ist nur in der Altenpflege sinnvoll'], richtig: 1,
      erklaerung: 'Biografische Daten sind sensibel. Erhebung braucht Einverständnis und Zweckbindung.' }
  },
  {
    id: 'ressourcen', gruppe: 'methode', titel: 'Ressourcenorientierung', form: 'kategorien', meta: meta(Q.krohwinkel, Q.antonovsky, Q.icare),
    kern: 'Ressourcen sind Fähigkeiten, Kräfte und Hilfen, die ein Mensch zur Bewältigung einbringen kann. Sie werden in der Pflegeplanung ebenso erfasst wie Probleme.',
    elemente: [
      { label: 'Innere (persönliche) Ressourcen', text: 'körperlich, geistig, emotional: z. B. kann die Hände gut bewegen, ist motiviert, kennt ihre Erkrankung' },
      { label: 'Äußere Ressourcen', text: 'sozial, räumlich, materiell: z. B. Tochter besucht täglich, Rollator vorhanden, ebenerdige Wohnung' }
    ],
    pflege: 'Ressourcen konkret und überprüfbar formulieren: nicht „ist fit“, sondern „kann mit Rollator 20 m allein gehen“. Ressourcen erhalten und fördern ist ein Ziel an sich.',
    check: { frage: 'Welche Formulierung ist eine gut formulierte Ressource?', optionen: ['„Patient ist kooperativ.“', '„Kann das Gesicht nach Vorbereitung des Waschbeckens selbstständig waschen.“', '„Keine Probleme.“', '„Familie vorhanden.“'], richtig: 1,
      erklaerung: 'Gut formulierte Ressourcen sind konkret und beobachtbar – daraus lassen sich Maßnahmen ableiten.' }
  },
  {
    id: 'pesr', gruppe: 'methode', titel: 'PESR-Schema', person: 'nach Gordon (PES)', form: 'fluss', meta: meta(Q.gordon, Q.icare),
    kern: 'Pflegeprobleme werden nach dem PESR-Schema vollständig formuliert: Was ist das Problem, wodurch entsteht es, woran zeigt es sich – und welche Ressourcen bestehen?',
    elemente: [
      { label: 'P – Problem', text: 'das Pflegeproblem bzw. die Pflegediagnose' },
      { label: 'E – Einflussfaktoren', text: 'Ursachen, beeinflussende Faktoren (Ätiologie)' },
      { label: 'S – Symptome', text: 'Merkmale, Zeichen, Äußerungen der Person' },
      { label: 'R – Ressourcen', text: 'Fähigkeiten und Hilfen der Person' }
    ],
    pflege: 'Beispiel: „Beeinträchtigte Gehfähigkeit (P) aufgrund von Schmerzen im rechten Hüftgelenk nach Operation (E), zeigt sich durch unsicheres Gangbild und Aussage ‚Ich traue mich nicht‘ (S). Ressource: möchte bald wieder allein zum Bad gehen, kann Gehhilfe sicher halten (R).“',
    merke: 'Aktuelle Probleme haben Symptome; bei Risiken (potenzielle Probleme) werden stattdessen die Risikofaktoren beschrieben.',
    check: { frage: 'Welcher Bestandteil fehlt: „Gefahr eines Dekubitus aufgrund eingeschränkter Mobilität nach Schlaganfall.“?', optionen: ['P', 'E', 'Ressourcen', 'Nichts – Risikoprobleme brauchen nie mehr'], richtig: 2,
      erklaerung: 'Problem und Einflussfaktor stehen da; die Ressourcen fehlen. Symptome entfallen bei einem Risiko, weil das Problem noch nicht eingetreten ist.' }
  },
  {
    id: 'smart', gruppe: 'methode', titel: 'SMART-Ziele', person: 'nach Doran, 1981', form: 'raster', meta: meta(Q.doran, Q.icare),
    kern: 'Pflegeziele beschreiben den erwünschten Zustand aus Sicht der pflegebedürftigen Person. SMART hilft, sie überprüfbar zu machen.',
    elemente: [
      { label: 'S – spezifisch', text: 'eindeutig, auf die Person und das Problem bezogen' },
      { label: 'M – messbar', text: 'beobachtbar: Menge, Strecke, Häufigkeit, Skalenwert' },
      { label: 'A – akzeptiert', text: 'mit der Person vereinbart (auch: attraktiv, angemessen)' },
      { label: 'R – realistisch', text: 'erreichbar mit den vorhandenen Ressourcen' },
      { label: 'T – terminiert', text: 'mit Datum oder Zeitraum zur Überprüfung' }
    ],
    pflege: 'Ziel: „Frau B. geht bis zum 14.03. mit Rollator und einer Begleitperson dreimal täglich 20 m im Flur.“ Kein Ziel: „Mobilisation fördern“ – das ist eine Maßnahme aus Sicht der Pflegenden.',
    merke: 'Ziele werden aus Sicht der Person formuliert (Frau B. kann …), Maßnahmen aus Sicht der Pflegenden.',
    check: { frage: 'Welches ist ein SMART formuliertes Pflegeziel?', optionen: ['„Patient soll mehr trinken.“', '„Herr T. trinkt ab sofort täglich mindestens 1500 ml, überprüft am 20.05.“', '„Flüssigkeitszufuhr steigern.“', '„Trinkprotokoll führen.“'], richtig: 1,
      erklaerung: 'Personbezogen, messbar (1500 ml), terminiert (Überprüfung am 20.05.). Die anderen Antworten sind unscharfe Wünsche oder Maßnahmen.' }
  },
  {
    id: 'planung', gruppe: 'methode', titel: 'Pflegeplanung', form: 'fluss', meta: meta(Q.fiechterMeier, Q.icare),
    kern: 'Die Pflegeplanung hält fest, welche Probleme, Ressourcen, Ziele und Maßnahmen für eine Person gelten. Sie macht Pflege nachvollziehbar, überprüfbar und übergabefähig.',
    elemente: [
      { label: 'Probleme und Ressourcen', text: 'nach PESR, priorisiert' },
      { label: 'Ziele', text: 'Nah- und Fernziele, SMART' },
      { label: 'Maßnahmen', text: 'konkret: wer, was, wann, wie oft, womit, wie' },
      { label: 'Evaluation', text: 'Datum der Überprüfung festlegen' }
    ],
    pflege: 'Maßnahmen konkret formulieren: nicht „Hilfe beim Waschen“, sondern „Tägl. 7 Uhr: Waschschüssel am Waschbecken vorbereiten, Rücken und Füße übernehmen, Gesicht und Oberkörper wäscht Frau S. selbst“.',
    check: { frage: 'Was gehört nicht in eine Maßnahmenbeschreibung?', optionen: ['Zeitpunkt und Häufigkeit', 'Material und Hilfsmittel', 'Persönliche Meinung über den Charakter der Person', 'Wer die Maßnahme ausführt bzw. was die Person selbst übernimmt'], richtig: 2,
      erklaerung: 'Bewertungen der Persönlichkeit haben in der Pflegeplanung nichts verloren. Beschrieben wird, was beobachtbar ist und getan wird.' }
  },
  {
    id: 'evaluation', gruppe: 'methode', titel: 'Evaluation', form: 'kreis', meta: meta(Q.fiechterMeier, Q.einstep),
    kern: 'Die Evaluation überprüft, ob Ziele erreicht wurden und Maßnahmen wirken. Sie ist geplant (fester Termin) und anlassbezogen (bei Veränderungen).',
    elemente: [
      { label: 'Ziel erreicht', text: 'Maßnahme beenden oder neues Ziel vereinbaren' },
      { label: 'Teilweise erreicht', text: 'Maßnahmen anpassen, Zeitraum prüfen' },
      { label: 'Nicht erreicht', text: 'Ursachen klären: Ziel unrealistisch? Problem falsch eingeschätzt? Maßnahme ungeeignet?' }
    ],
    pflege: 'Anlässe außerhalb des Termins: Sturz, neue Diagnose, Krankenhausaufenthalt, Wunsch der Person, deutliche Zustandsveränderung.',
    check: { frage: 'Wann muss eine Pflegeplanung außerhalb des Evaluationstermins überprüft werden?', optionen: ['Nie', 'Bei deutlicher Zustandsveränderung, z. B. nach einem Sturz', 'Nur bei Wechsel der Pflegekraft', 'Nur einmal im Jahr'], richtig: 1,
      erklaerung: 'Neben festen Terminen sind Veränderungen der Situation Anlass zur Evaluation.' }
  },
  {
    id: 'ebn', gruppe: 'methode', titel: 'Evidenzbasierte Pflege', person: 'nach Behrens & Langer', form: 'kreis', meta: meta(Q.behrensLanger),
    kern: 'Evidence-based Nursing verbindet die beste verfügbare wissenschaftliche Erkenntnis mit der Erfahrung der Pflegenden, den Wünschen der pflegebedürftigen Person und den Rahmenbedingungen.',
    elemente: [
      { label: 'Auftrag klären', text: 'Was ist das Anliegen der Person?' },
      { label: 'Frage formulieren', text: 'beantwortbar, z. B. nach PICO' },
      { label: 'Literatur recherchieren', text: 'Datenbanken, Leitlinien, Expertenstandards' },
      { label: 'Kritisch beurteilen', text: 'Glaubwürdigkeit und Übertragbarkeit der Studien' },
      { label: 'Umsetzen', text: 'gemeinsam mit der Person entscheiden und anwenden' },
      { label: 'Evaluieren', text: 'Wirkung und Prozess überprüfen' }
    ],
    pflege: 'Evidenz ersetzt nicht die Entscheidung im Einzelfall: Die beste Studie hilft nicht, wenn die Maßnahme nicht zur Person passt.',
    check: { frage: 'Welche vier Elemente fließen in eine evidenzbasierte Entscheidung ein?', optionen: ['Nur Studienergebnisse', 'Forschungsergebnisse, Erfahrung der Pflegenden, Wünsche der Person, Rahmenbedingungen', 'Tradition, Gewohnheit, Hierarchie, Kosten', 'Ärztliche Anordnung und Pflegestandard'], richtig: 1,
      erklaerung: 'Evidenzbasierung ist mehr als „Studie lesen“ – die Präferenzen der Person und die Expertise der Pflegenden sind gleichberechtigte Bausteine.' }
  },
  {
    id: 'dokumentation', gruppe: 'methode', titel: 'Pflegedokumentation', form: 'kategorien', meta: meta(Q.bgb630f, Q.einstep, Q.icare),
    kern: 'Die Dokumentation sichert Informationsfluss, Kontinuität und Qualität – und ist rechtlich gefordert. Was nicht dokumentiert ist, gilt im Streitfall häufig als nicht durchgeführt.',
    elemente: [
      { label: 'Zeitnah', text: 'unmittelbar nach der Maßnahme' },
      { label: 'Wahr und sachlich', text: 'beobachtbar statt wertend: „lehnt Essen ab, sagt: ‚Ich habe keinen Hunger‘“ statt „ist schwierig“' },
      { label: 'Nachvollziehbar', text: 'Datum, Uhrzeit, Handzeichen; Korrekturen so, dass der ursprüngliche Inhalt lesbar bleibt' },
      { label: 'Vollständig, aber knapp', text: 'pflegerelevant, Abweichungen und Besonderheiten' }
    ],
    pflege: 'Nach § 630f BGB müssen Änderungen erkennbar bleiben – kein Tipp-Ex, kein Überschreiben. Elektronische Systeme protokollieren Änderungen.',
    check: { frage: 'Welcher Berichteintrag ist fachlich korrekt?', optionen: ['„Patientin heute wieder schwierig.“', '„14:20 Uhr: Frau M. lehnt das Mittagessen ab, sagt: ‚Mir ist übel.‘ RR 128/76, Puls 84. Ärztin informiert.“', '„Alles wie immer.“', '„Patientin hat bestimmt wieder nicht getrunken.“'], richtig: 1,
      erklaerung: 'Zeitpunkt, Beobachtung, Aussage im O-Ton, Messwerte, Konsequenz – sachlich und nachvollziehbar.' }
  },

  /* ---------------- Haltung, Ethik, Beruf ---------------- */
  {
    id: 'ethik', gruppe: 'haltung', titel: 'Prinzipien der Ethik', person: 'Beauchamp & Childress', form: 'raster', meta: meta(Q.beauchamp, Q.steinkamp),
    kern: 'Vier Prinzipien mittlerer Reichweite helfen, ethische Konflikte in der Versorgung zu strukturieren. Sie stehen gleichrangig nebeneinander und müssen im Einzelfall gegeneinander abgewogen werden.',
    elemente: [
      { label: 'Autonomie', text: 'Selbstbestimmung respektieren, informierte Entscheidungen ermöglichen' },
      { label: 'Nichtschaden', text: 'Schaden vermeiden oder so gering wie möglich halten' },
      { label: 'Fürsorge (Wohltun)', text: 'zum Wohl der Person handeln' },
      { label: 'Gerechtigkeit', text: 'faire Verteilung von Zeit, Mitteln und Leistungen' }
    ],
    pflege: 'Für ethische Fallbesprechungen gibt es strukturierte Verfahren, z. B. die Nimwegener Methode (Problem benennen, Fakten sammeln, Bewertung anhand von Werten und Prinzipien, Beschluss). Konflikt-Beispiel: Ein einwilligungsfähiger Patient lehnt eine Maßnahme ab (Autonomie) – Pflegende möchten ihn schützen (Fürsorge).',
    check: { frage: 'Eine einwilligungsfähige Bewohnerin lehnt nach Aufklärung das Duschen ab. Welches Prinzip steht im Vordergrund, wenn ihre Entscheidung respektiert wird?', optionen: ['Gerechtigkeit', 'Autonomie', 'Nichtschaden', 'Fürsorge'], richtig: 1,
      erklaerung: 'Selbstbestimmung gilt auch, wenn Pflegende anders entscheiden würden. Fürsorge zeigt sich darin, Alternativen anzubieten und nachzufragen.' }
  },
  {
    id: 'icn', gruppe: 'haltung', titel: 'ICN-Ethikkodex', person: 'International Council of Nurses, rev. 2021', form: 'kategorien', meta: meta(Q.icn),
    kern: 'Der Ethikkodex des Weltbunds der Pflegefachpersonen beschreibt die Verantwortung der Pflege: Gesundheit fördern, Krankheit verhüten, Gesundheit wiederherstellen, Leiden lindern und ein würdevolles Sterben unterstützen.',
    elemente: [
      { label: 'Pflegefachpersonen und Menschen mit Pflegebedarf', text: 'Achtung der Menschenrechte, Würde, Vertraulichkeit' },
      { label: 'Pflegefachpersonen und Praxis', text: 'Kompetenz, Verantwortung, Selbstfürsorge' },
      { label: 'Pflegefachpersonen und Profession', text: 'Standards, Forschung, faire Arbeitsbedingungen' },
      { label: 'Pflegefachpersonen und globale Gesundheit', text: 'Gerechtigkeit, Nachhaltigkeit, Zugang zu Versorgung' }
    ],
    pflege: 'Der Kodex ist kein Gesetz, sondern eine berufsethische Orientierung. Er wurde 2021 überarbeitet; eine deutschsprachige Übersetzung liegt von den Berufsverbänden in Deutschland, Österreich und der Schweiz vor.',
    check: { frage: 'Welche Aussage zum ICN-Ethikkodex trifft zu?', optionen: ['Er ist ein Bundesgesetz', 'Er ist eine berufsethische Orientierung mit vier Elementen', 'Er gilt nur für Pflegende in der Schweiz', 'Er regelt die Vergütung von Pflegenden'], richtig: 1,
      erklaerung: 'Der Kodex beschreibt Werte und Verantwortlichkeiten; rechtlich verbindlich sind Gesetze wie PflBG, BGB oder StGB.' }
  },
  {
    id: 'selbstverstaendnis', gruppe: 'haltung', titel: 'Berufliches Selbstverständnis', form: 'kategorien', meta: meta(Q.pflbg4, Q.icn, Q.icare),
    kern: 'Pflege ist eine eigenständige Profession mit eigenem Wissen, eigenen Aufgaben und eigener Verantwortung – nicht „Assistenz der Medizin“.',
    elemente: [
      { label: 'Eigenständiger Auftrag', text: 'Pflegeprozess steuern, Pflegebedarf feststellen, Qualität sichern – vorbehalten nach § 4 PflBG' },
      { label: 'Wissenschaftliche Fundierung', text: 'Pflegewissenschaft, Expertenstandards, Evidenz' },
      { label: 'Ethische Grundlage', text: 'ICN-Ethikkodex, Würde und Selbstbestimmung' },
      { label: 'Lebenslanges Lernen', text: 'Reflexion, Fortbildung, Vertretung der eigenen Profession' }
    ],
    pflege: 'Seit dem 01.01.2026 regelt § 4a PflBG zusätzlich die eigenverantwortliche Ausübung von Heilkunde durch Pflegefachpersonen im Rahmen ihrer erworbenen Kompetenzen. Selbstverständnis zeigt sich im Alltag: fachlich begründen, Grenzen benennen, Verantwortung übernehmen.',
    check: { frage: 'Welche Aufgabe ist nach § 4 PflBG Pflegefachpersonen vorbehalten?', optionen: ['Medikamente verordnen', 'Pflegebedarf erheben und die Pflege planen', 'Diagnosen stellen', 'Operationen assistieren'], richtig: 1,
      erklaerung: 'Vorbehalten sind Erhebung und Feststellung des Pflegebedarfs, Organisation, Gestaltung und Steuerung des Pflegeprozesses sowie Analyse, Evaluation, Sicherung und Entwicklung der Pflegequalität.' }
  }
]

export const GRUPPEN: { id: Gruppe; label: string; text: string }[] = [
  { id: 'modell', label: 'Modelle und Theorien', text: 'Wie Pflege den Menschen sieht' },
  { id: 'methode', label: 'Methoden', text: 'Wie Pflege plant, dokumentiert und begründet' },
  { id: 'haltung', label: 'Ethik und Beruf', text: 'Wofür Pflege steht' }
]
