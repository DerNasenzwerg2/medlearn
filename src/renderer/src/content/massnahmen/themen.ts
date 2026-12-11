// Themen „Pflegerische Maßnahmen“: eigene, knappe Lernzusammenfassungen.
// Keine patientenbezogenen Therapie- oder Dosierungsempfehlungen.
import type { ContentMeta } from '../../../../shared/content'
import { Q, meta } from './quellen'

export type ThemenGruppe = 'prophylaxe' | 'bewegung' | 'pflege' | 'management' | 'hygiene' | 'versorgung'

export interface Check { frage: string; optionen: string[]; richtig: number; erklaerung: string }

export interface Thema {
  id: string
  gruppe: ThemenGruppe
  titel: string
  kern: string
  punkte: { label: string; text: string }[]
  /** typische Fehler bzw. überholte Maßnahmen */
  fehler?: string[]
  /** IDs der zugeordneten Expertenstandards */
  standards?: string[]
  /** IDs der Reihenfolge-Abläufe */
  ablaeufe?: string[]
  check: Check
  meta: ContentMeta
}

export const GRUPPEN: { id: ThemenGruppe; label: string }[] = [
  { id: 'prophylaxe', label: 'Prophylaxen' },
  { id: 'bewegung', label: 'Bewegung und Lagerung' },
  { id: 'pflege', label: 'Körper- und Mundpflege' },
  { id: 'management', label: 'Pflegerisches Management' },
  { id: 'hygiene', label: 'Hygiene und Medizinprodukte' },
  { id: 'versorgung', label: 'Übergänge und Lebensende' }
]

export const THEMEN: Thema[] = [
  /* ---------- Prophylaxen ---------- */
  {
    id: 'dekubitus', gruppe: 'prophylaxe', titel: 'Dekubitusprophylaxe', standards: ['dekubitus', 'haut'], ablaeufe: ['lagerung30'], meta: meta(Q.dnqpDekubitus, Q.epuap, Q.icare),
    kern: 'Ein Dekubitus entsteht durch anhaltenden Druck – oft in Kombination mit Scherkräften – meist über Knochenvorsprüngen. Entscheidend sind frühe Einschätzung, Bewegungsförderung und Druckentlastung.',
    punkte: [
      { label: 'Einschätzen', text: 'Bei Pflegebeginn systematisch, dann bei Veränderungen; Haut inspizieren, Fingertest bei Rötung' },
      { label: 'Bewegen', text: 'Eigenbewegung fördern, Positionswechsel nach individuellem Bewegungsplan' },
      { label: 'Entlasten', text: 'Druckverteilende Auflagen und Matratzen nach Bedarf, Fersen frei lagern' },
      { label: 'Haut schützen', text: 'Feuchtigkeit reduzieren, schonend reinigen, Scherkräfte beim Bewegen vermeiden' },
      { label: 'Kategorien', text: 'Nach EPUAP/NPIAP: Kategorie 1 (nicht wegdrückbare Rötung) bis 4, dazu „nicht klassifizierbar“ und „vermutete tiefe Gewebeschädigung“' }
    ],
    fehler: ['Gefährdete Haut massieren', '„Eisen und Föhnen“', 'Sitzringe (Gummiringe)', 'Starres Zwei-Stunden-Schema ohne Bezug zur Person'],
    check: { frage: 'Eine Rötung am Kreuzbein bleibt beim Fingertest bestehen. Was bedeutet das?', optionen: ['Normaler Befund nach dem Liegen', 'Hinweis auf einen Dekubitus der Kategorie 1 – sofort entlasten', 'Kategorie 3', 'Eine Pilzinfektion'], richtig: 1,
      erklaerung: 'Nicht wegdrückbare Rötung bei intakter Haut entspricht Kategorie 1. Die Stelle muss konsequent entlastet und beobachtet werden.' }
  },
  {
    id: 'sturz', gruppe: 'prophylaxe', titel: 'Sturzprophylaxe', standards: ['sturz'], ablaeufe: ['sturzrisiko'], meta: meta(Q.dnqpSturz, Q.icare),
    kern: 'Stürze haben oft mehrere Ursachen. Ziel ist nicht, Bewegung zu verhindern, sondern Stürze und Sturzfolgen zu reduzieren – bei größtmöglicher Selbstständigkeit.',
    punkte: [
      { label: 'Person', text: 'z. B. eingeschränkte Mobilität, Gleichgewicht, Sehen, Kognition, Inkontinenz, Sturzangst, frühere Stürze' },
      { label: 'Medikamente', text: 'z. B. sedierende, blutdrucksenkende Mittel; Polymedikation – ärztlich überprüfen lassen' },
      { label: 'Umgebung', text: 'Beleuchtung, Stolperfallen, Bettenhöhe, Schuhe, Hilfsmittel in Reichweite' },
      { label: 'Maßnahmen', text: 'Kraft- und Balancetraining, Hilfsmittel, Toilettenrhythmus, ggf. Hüftprotektoren, Information' }
    ],
    fehler: ['Bettgitter als Sturzschutz ohne Rechtsgrundlage (freiheitsentziehend, erhöht ggf. das Risiko)', 'Bewegung einschränken statt fördern'],
    check: { frage: 'Welche Maßnahme fördert Sicherheit, ohne die Freiheit einzuschränken?', optionen: ['Fixiergurt nachts', 'Niedrig eingestelltes Bett, Nachtlicht und Klingel in Reichweite', 'Beide Bettgitter hoch', 'Sedierung vor dem Schlafen'], richtig: 1,
      erklaerung: 'Umgebungsanpassungen senken das Risiko, ohne Freiheit zu entziehen.' }
  },
  {
    id: 'thrombose', gruppe: 'prophylaxe', titel: 'Thromboseprophylaxe', ablaeufe: ['mts'], meta: meta(Q.awmfVte, Q.icare),
    kern: 'Venöse Thrombosen entstehen durch verlangsamten Blutfluss, Gefäßwandschäden und gesteigerte Gerinnung (Virchow-Trias). Basismaßnahmen sind Bewegung und ausreichende Flüssigkeit; medikamentöse und physikalische Maßnahmen erfolgen nach ärztlicher Anordnung.',
    punkte: [
      { label: 'Basismaßnahmen', text: 'Frühmobilisation, Bewegungsübungen (z. B. Fußwippen), Anleitung zu Eigenübungen, ausreichende Flüssigkeit' },
      { label: 'Physikalisch', text: 'Intermittierende pneumatische Kompression oder medizinische Thromboseprophylaxestrümpfe (MTS) nur nach Anordnung' },
      { label: 'Leitlinie 2026', text: 'Die aktualisierte S3-Leitlinie (Jan. 2026) bevorzugt bei Bedarf physikalischer Maßnahmen die IPK; für MTS bei niedrigem Risiko gibt sie keine explizite Empfehlung' },
      { label: 'Beobachten', text: 'Schwellung, Schmerz, Überwärmung, Rötung eines Beins sofort melden' }
    ],
    fehler: ['MTS ohne Anordnung, ohne Messen oder bei Kontraindikation', 'Bettruhe ohne Notwendigkeit'],
    check: { frage: 'Welche Maßnahme ist Basis der Thromboseprophylaxe für fast alle Patientinnen und Patienten?', optionen: ['MTS für alle', 'Frühmobilisation und Bewegungsübungen', 'Strikte Bettruhe', 'Beine dauerhaft tief lagern'], richtig: 1,
      erklaerung: 'Bewegung fördert den venösen Rückstrom. Weitere Maßnahmen richten sich nach dem individuellen Risiko und der ärztlichen Anordnung.' }
  },
  {
    id: 'pneumonie', gruppe: 'prophylaxe', titel: 'Pneumonieprophylaxe', standards: ['mund'], meta: meta(Q.krinkoInfektion, Q.dnqpMund, Q.icare),
    kern: 'Risiken sind flache Atmung, Immobilität, Sekretstau, Schluckstörungen und schlechte Mundhygiene. Prophylaxe heißt: belüften, Sekret mobilisieren, Aspiration verhindern, Mundgesundheit fördern.',
    punkte: [
      { label: 'Atmung vertiefen', text: 'Mobilisation, atemerleichternde Positionen, Atemübungen und -trainer nach Anleitung' },
      { label: 'Sekret lösen', text: 'Ausreichend Flüssigkeit (sofern erlaubt), Abhusten mit Unterstützung' },
      { label: 'Aspiration vermeiden', text: 'Oberkörper hoch beim Essen, Schluckstörungen erkennen' },
      { label: 'Mundpflege', text: 'Bakterienlast im Mund senken – besonders bei Pflegebedürftigkeit' }
    ],
    check: { frage: 'Warum ist Mundpflege Teil der Pneumonieprophylaxe?', optionen: ['Sie ist es nicht', 'Keime aus dem Mund können in die Atemwege gelangen', 'Wegen des Mundgeruchs', 'Weil sie den Hustenreiz unterdrückt'], richtig: 1,
      erklaerung: 'Bei Aspiration gelangen Keime aus Mund und Rachen in die Lunge. Gute Mundhygiene reduziert die Keimlast.' }
  },
  {
    id: 'kontrakturen', gruppe: 'prophylaxe', titel: 'Kontrakturenprophylaxe', standards: ['mobilitaet'], meta: meta(Q.esMobilitaet, Q.icare),
    kern: 'Kontrakturen sind Bewegungseinschränkungen von Gelenken durch Verkürzung von Muskeln, Sehnen oder Kapseln. Sie entstehen bei Immobilität, Schonhaltung, Lähmung oder Schmerz.',
    punkte: [
      { label: 'Bewegen', text: 'Aktive, assistive oder passive Bewegungsübungen in den physiologischen Grenzen' },
      { label: 'Positionieren', text: 'Gelenke in Funktionsstellung, Wechsel der Positionen' },
      { label: 'Schmerz', text: 'Schmerz vorbeugen und behandeln – Schmerz fördert Schonhaltung' },
      { label: 'Integrieren', text: 'Bewegung in Alltagshandlungen einbauen (z. B. beim Waschen, Anziehen)' }
    ],
    fehler: ['Übungen über die Schmerzgrenze', 'Spitzfuß fördern durch schwere Bettdecken ohne Gegenmaßnahme'],
    check: { frage: 'Wie lassen sich Bewegungsübungen am besten verankern?', optionen: ['Nur einmal wöchentlich durch die Physiotherapie', 'In Alltagshandlungen wie Waschen und Anziehen integrieren', 'Nur bei Schmerzen', 'Gar nicht, Ruhe schützt die Gelenke'], richtig: 1,
      erklaerung: 'Alltagsbewegungen wiederholen sich häufig – so wird Prophylaxe Teil jeder Pflegehandlung.' }
  },
  {
    id: 'aspiration', gruppe: 'prophylaxe', titel: 'Aspirationsprophylaxe', meta: meta(Q.icare, Q.thiemesPflege),
    kern: 'Aspiration bedeutet, dass Speichel, Nahrung oder Flüssigkeit in die Atemwege gelangen. Gefährdet sind besonders Menschen mit Schluckstörungen, z. B. nach Schlaganfall oder bei Demenz.',
    punkte: [
      { label: 'Erkennen', text: 'Husten oder Räuspern beim Essen, gurgelnde Stimme, Essensreste im Mund, wiederkehrendes Fieber' },
      { label: 'Positionieren', text: 'Aufrechter Sitz, Kopf leicht nach vorn, auch nach dem Essen noch aufrecht bleiben' },
      { label: 'Anreichen', text: 'Ruhig, kleine Portionen, Zeit lassen, auf Schlucken achten' },
      { label: 'Abklären', text: 'Schluckdiagnostik und Kostform durch Logopädie und ärztlich festlegen lassen' }
    ],
    fehler: ['Anreichen im Liegen oder unter Zeitdruck', 'Kopf nach hinten neigen beim Trinken'],
    check: { frage: 'Welche Kopfhaltung erleichtert sicheres Schlucken meist?', optionen: ['Kopf weit nach hinten', 'Kopf leicht nach vorn geneigt', 'Kopf zur Seite gedreht, liegend', 'Egal'], richtig: 1,
      erklaerung: 'Eine leichte Neigung nach vorn schützt die Atemwege. Abweichende Techniken legt die Logopädie individuell fest.' }
  },

  /* ---------- Bewegung ---------- */
  {
    id: 'mobilisation', gruppe: 'bewegung', titel: 'Mobilisation', standards: ['mobilitaet', 'sturz'], ablaeufe: ['bettkante'], meta: meta(Q.esMobilitaet, Q.icare),
    kern: 'Mobilisation erhält und fördert Selbstständigkeit, beugt Komplikationen vor und stärkt das Selbstvertrauen. Grundsatz: so viel Unterstützung wie nötig, so wenig wie möglich.',
    punkte: [
      { label: 'Vorbereiten', text: 'Anordnungen (z. B. Belastung), Kreislauf, Schmerz, Hilfsmittel, Schuhe' },
      { label: 'Ressourcen nutzen', text: 'Bewegungen der Person anleiten statt übernehmen' },
      { label: 'Rücken schonen', text: 'Arbeitshöhe, Hilfsmittel (Rutschbrett, Lifter), Hilfe holen' },
      { label: 'Beobachten', text: 'Schwindel, Blässe, Atemnot, Schmerz – dann abbrechen und sichern' }
    ],
    check: { frage: 'Was ist bei der Mobilisation an die Bettkante wichtig?', optionen: ['Schnell aufsetzen, damit es nicht anstrengt', 'Langsam über die Seite, kurz sitzen lassen und Kreislauf beobachten', 'Immer zu zweit hochziehen', 'Nur mit Lifter'], richtig: 1,
      erklaerung: 'Langsames Aufrichten gibt dem Kreislauf Zeit; die Seitenlage nutzt die Eigenbewegung.' }
  },
  {
    id: 'lagerung', gruppe: 'bewegung', titel: 'Lagerungstechniken', standards: ['dekubitus'], ablaeufe: ['lagerung30'], meta: meta(Q.dnqpDekubitus, Q.icare),
    kern: 'Positionen werden gewählt, um Druck zu verteilen, Atmung zu erleichtern, Kontrakturen vorzubeugen und Wohlbefinden zu fördern. Jede Position hat ein Ziel.',
    punkte: [
      { label: '30°-Schräglage', text: 'Entlastet Kreuzbein und Trochanter; Kissen längs unter Rücken und Gesäß' },
      { label: 'Oberkörperhochlage', text: 'Erleichtert Atmung, Essen und schützt vor Aspiration – fördert aber Scherkräfte am Steiß' },
      { label: 'Mikrolagerung', text: 'Kleine Positionsänderungen (z. B. Handtuch umlegen) – bei Schmerz oder zur Nacht' },
      { label: 'Fersen frei', text: 'Unterschenkel unterstützen, Fersen hohl lagern' }
    ],
    fehler: ['90°-Seitenlage (Druck auf den Trochanter)', 'Zu weiche, „versinkende“ Lagerung, die Eigenbewegung verhindert'],
    check: { frage: 'Welche Seitenlage gilt zur Druckentlastung als günstig?', optionen: ['90°-Seitenlage', '30°-Schräglage', 'Bauchlage für alle', 'Keine'], richtig: 1,
      erklaerung: 'Bei 30° liegen Kreuzbein und großer Rollhügel frei; der Druck verteilt sich auf Gesäßmuskulatur.' }
  },

  /* ---------- Körper- und Mundpflege ---------- */
  {
    id: 'koerperpflege', gruppe: 'pflege', titel: 'Körperpflege', standards: ['haut'], meta: meta(Q.dnqpHaut, Q.icare),
    kern: 'Körperpflege dient Hygiene und Hautgesundheit, ist aber auch Begegnung, Wahrnehmung und Beobachtung. Gewohnheiten und Intimsphäre werden respektiert.',
    punkte: [
      { label: 'Vorbereiten', text: 'Gewohnheiten erfragen, Raum warm, Sichtschutz, Material bereit' },
      { label: 'Selbstständigkeit', text: 'Was die Person kann, macht sie selbst; Pflege ergänzt' },
      { label: 'Haut', text: 'pH-hautneutral reinigen, gut abtrocknen (Hautfalten), rückfettend pflegen' },
      { label: 'Beobachten', text: 'Haut, Beweglichkeit, Schmerz, Stimmung, Atmung' }
    ],
    check: { frage: 'Was gehört zu einer würdevollen Körperpflege?', optionen: ['Möglichst schnell, ohne Gespräch', 'Intimsphäre schützen und Gewohnheiten respektieren', 'Immer täglich duschen', 'Alles übernehmen, um Zeit zu sparen'], richtig: 1,
      erklaerung: 'Respekt vor Scham und Gewohnheiten sowie Förderung der Selbstständigkeit sind Kern der Körperpflege.' }
  },
  {
    id: 'mundpflege', gruppe: 'pflege', titel: 'Mundpflege', standards: ['mund'], ablaeufe: ['mundpflege'], meta: meta(Q.dnqpMund, Q.icare),
    kern: 'Mundgesundheit beeinflusst Essen, Sprechen, Wohlbefinden und das Pneumonierisiko. Mundpflege umfasst Zähne, Prothesen, Zunge, Schleimhaut und Lippen.',
    punkte: [
      { label: 'Inspektion', text: 'Beläge, Rötungen, Wunden, Soor, Zahnstatus, Prothesensitz' },
      { label: 'Zähne', text: 'Weiche Zahnbürste, fluoridhaltige Zahnpasta nach Hausstandard' },
      { label: 'Prothesen', text: 'Herausnehmen, außerhalb des Mundes reinigen, Mund separat pflegen' },
      { label: 'Aspirationsschutz', text: 'Oberkörper hoch bzw. Seitenlage bei Bewusstseinsstörung, wenig Flüssigkeit' }
    ],
    fehler: ['Zitronenstäbchen (trocknen die Schleimhaut aus)', 'Prothese im Mund „mitputzen“'],
    check: { frage: 'Wie wird eine Zahnprothese gereinigt?', optionen: ['Im Mund mit der Zahnbürste', 'Herausnehmen und außerhalb des Mundes reinigen', 'Nur einweichen, nie bürsten', 'Gar nicht'], richtig: 1,
      erklaerung: 'Außerhalb des Mundes lässt sie sich gründlich reinigen, und Mundschleimhaut sowie Kiefer können inspiziert werden.' }
  },

  /* ---------- Management ---------- */
  {
    id: 'wunde', gruppe: 'management', titel: 'Wundversorgung', standards: ['wunden'], ablaeufe: ['verbandwechsel'], meta: meta(Q.dnqpWunden, Q.krinkoInfektion, Q.icare),
    kern: 'Wundversorgung folgt hygienischen Grundsätzen und einer ärztlichen bzw. interprofessionell abgestimmten Therapie. Bei chronischen Wunden stehen Lebensqualität und Selbstmanagement im Mittelpunkt.',
    punkte: [
      { label: 'Asepsis', text: 'Aseptischer Verbandwechsel, Non-Touch-Technik, sterile Materialien' },
      { label: 'Dokumentation', text: 'Lage, Größe, Wundgrund, Exsudat, Wundrand, Geruch, Schmerz; ggf. Foto nach Hausstandard' },
      { label: 'Infektzeichen', text: 'Rötung, Schwellung, Überwärmung, Schmerz, Funktionseinschränkung, Eiter – melden' },
      { label: 'Betroffene', text: 'Schmerz beim Verbandwechsel erfragen, Alltag und Selbstmanagement einbeziehen' }
    ],
    check: { frage: 'Welche Reihenfolge gilt bei mehreren Wunden?', optionen: ['Zuerst septische, dann aseptische Wunden', 'Zuerst aseptische, dann kontaminierte bzw. septische Wunden', 'Egal', 'Alle gleichzeitig'], richtig: 1,
      erklaerung: 'Von „sauber“ nach „unsauber“ arbeiten, um keine Keime zu verschleppen.' }
  },
  {
    id: 'schmerz', gruppe: 'management', titel: 'Schmerzmanagement', standards: ['schmerz'], meta: meta(Q.dnqpSchmerz, Q.icare),
    kern: 'Schmerz ist, was die betroffene Person als Schmerz angibt. Pflege erfasst Schmerz systematisch, wirkt bei Behandlung und Beratung mit und überprüft die Wirkung.',
    punkte: [
      { label: 'Selbstauskunft', text: 'Numerische Rangskala (NRS 0–10), visuelle oder verbale Skalen' },
      { label: 'Fremdeinschätzung', text: 'Bei eingeschränkter Auskunft (z. B. Demenz) mit validierten Beobachtungsinstrumenten' },
      { label: 'Nicht medikamentös', text: 'Positionierung, Wärme/Kälte nach Anordnung, Ablenkung, Entspannung, Information' },
      { label: 'Wirkung prüfen', text: 'Nach Medikamentengabe zeitgerecht nachfragen und dokumentieren' }
    ],
    check: { frage: 'Ein Patient wirkt entspannt, gibt aber NRS 7 an. Was gilt?', optionen: ['Der Wert wird angezweifelt', 'Die Selbstauskunft ist maßgeblich – handeln und dokumentieren', 'Erst bei Weinen reagieren', 'Nur ärztlich erfragen lassen'], richtig: 1,
      erklaerung: 'Selbstauskunft geht vor Fremdeinschätzung. Schmerz kann man nicht sicher „sehen“.' }
  },
  {
    id: 'ernaehrung', gruppe: 'management', titel: 'Ernährungsmanagement', standards: ['ernaehrung'], meta: meta(Q.dnqpErnaehrung, Q.icare),
    kern: 'Mangelernährung ist häufig und wird oft übersehen. Pflege erkennt Risiken früh, unterstützt beim Essen und Trinken und gestaltet die Mahlzeit als angenehme Situation.',
    punkte: [
      { label: 'Screening', text: 'Gewichtsverlauf, Appetit, Essmenge, Kau- und Schluckfähigkeit; validierte Instrumente nach Hausstandard' },
      { label: 'Unterstützen', text: 'Hilfsmittel, mundgerechte Vorbereitung, Zeit, Wunschkost, Zwischenmahlzeiten' },
      { label: 'Umgebung', text: 'Ruhige Atmosphäre, aufrechte Position, Gesellschaft beim Essen' },
      { label: 'Zusammenarbeit', text: 'Ärztlicher Dienst, Diätassistenz, Logopädie, Zahnmedizin' }
    ],
    check: { frage: 'Was ist ein frühes Warnzeichen für Mangelernährung?', optionen: ['Ungewollter Gewichtsverlust', 'Ein guter Appetit', 'Gewichtszunahme durch Ödeme ist immer harmlos', 'Häufige Zwischenmahlzeiten'], richtig: 0,
      erklaerung: 'Ungewollter Gewichtsverlust ist ein zentrales Screeningkriterium. Ödeme können einen Gewichtsverlust verdecken.' }
  },
  {
    id: 'kontinenz', gruppe: 'management', titel: 'Ausscheidung und Kontinenz', standards: ['kontinenz', 'haut'], meta: meta(Q.dnqpKontinenz, Q.dnqpHaut, Q.icare),
    kern: 'Inkontinenz belastet stark und ist oft behandelbar. Pflege fördert Kontinenz, kompensiert sie mit passenden Hilfsmitteln und schützt die Haut.',
    punkte: [
      { label: 'Einschätzen', text: 'Anzeichen und Risiken erkennen, Ausscheidungsprotokoll über einige Tage' },
      { label: 'Fördern', text: 'Toilettentraining, angebotene Toilettengänge, Beckenbodentraining, gut erreichbare Toilette' },
      { label: 'Kompensieren', text: 'Hilfsmittel individuell auswählen, Haut schützen' },
      { label: 'Kontinenzprofile', text: 'Der frühere DNQP-Standard zur Harnkontinenz beschrieb Profile von „kontinent“ über „abhängig kompensiert“ bis „nicht kompensierte Inkontinenz“ – sie helfen, Ziele realistisch zu setzen; maßgeblich ist die aktuelle Fassung 2024' }
    ],
    fehler: ['Inkontinenzmaterial „vorsorglich“ ohne Einschätzung', 'Trinkmenge reduzieren, um Inkontinenz zu vermeiden'],
    check: { frage: 'Warum sollte die Trinkmenge bei Inkontinenz nicht eigenmächtig reduziert werden?', optionen: ['Weil Trinken immer hilft', 'Konzentrierter Urin reizt die Blase und Flüssigkeitsmangel bringt weitere Risiken', 'Es ist gesetzlich verboten', 'Es macht keinen Unterschied'], richtig: 1,
      erklaerung: 'Zu wenig Trinken kann Harnwegsinfekte, Verstopfung und Verwirrtheit fördern und die Blase reizen.' }
  },
  {
    id: 'vitalzeichen', gruppe: 'management', titel: 'Vitalzeichenkontrolle', ablaeufe: ['blutdruck'], meta: meta(Q.icare, Q.thiemesPflege),
    kern: 'Puls, Blutdruck, Atmung, Temperatur und Bewusstsein geben Hinweise auf den Zustand eines Menschen. Werte sind immer im Zusammenhang mit dem Gesamteindruck und dem Verlauf zu deuten.',
    punkte: [
      { label: 'Puls', text: 'Frequenz, Rhythmus, Qualität; meist an der A. radialis, eine volle Minute bei Unregelmäßigkeit' },
      { label: 'Blutdruck', text: 'Ruhe vor der Messung, passende Manschette, Arm auf Herzhöhe' },
      { label: 'Atmung', text: 'Frequenz unauffällig zählen, Tiefe, Geräusche, Hautfarbe' },
      { label: 'Temperatur', text: 'Messort dokumentieren – Werte unterscheiden sich je nach Messort' }
    ],
    check: { frage: 'Warum wird die Atemfrequenz möglichst unauffällig gezählt?', optionen: ['Aus Zeitgründen', 'Weil sich die Atmung verändert, wenn die Person darauf achtet', 'Weil es verboten ist zu fragen', 'Ohne Grund'], richtig: 1,
      erklaerung: 'Atmung ist willkürlich beeinflussbar. Viele zählen sie unauffällig im Anschluss an die Pulsmessung.' }
  },

  /* ---------- Hygiene ---------- */
  {
    id: 'haendehygiene', gruppe: 'hygiene', titel: 'Händehygiene', ablaeufe: ['haendedesinfektion'], meta: meta(Q.krinkoHaende, Q.who2009),
    kern: 'Die hygienische Händedesinfektion ist die wichtigste Einzelmaßnahme gegen die Übertragung von Erregern. Die WHO beschreibt fünf Momente, in denen sie nötig ist.',
    punkte: [
      { label: '1 Vor Patientenkontakt', text: 'Schützt die Person vor Keimen von den Händen' },
      { label: '2 Vor aseptischen Tätigkeiten', text: 'z. B. vor Verbandwechsel, Injektion, Umgang mit Kathetern' },
      { label: '3 Nach Kontakt mit potenziell infektiösem Material', text: 'z. B. Körperflüssigkeiten, nach Ausziehen der Handschuhe' },
      { label: '4 Nach Patientenkontakt', text: 'Schützt die Pflegeperson und die Umgebung' },
      { label: '5 Nach Kontakt mit der unmittelbaren Patientenumgebung', text: 'z. B. Bett, Nachttisch, Monitor – auch ohne Berührung der Person' }
    ],
    fehler: ['Handschuhe statt Händedesinfektion', 'Ringe, Uhren, künstliche oder lange Nägel', 'Zu wenig Mittel oder zu kurze Einwirkzeit'],
    check: { frage: 'Ersetzen Handschuhe die Händedesinfektion?', optionen: ['Ja', 'Nein – nach dem Ausziehen der Handschuhe werden die Hände desinfiziert', 'Nur bei sterilen Handschuhen', 'Nur in der Altenpflege'], richtig: 1,
      erklaerung: 'Handschuhe haben oft unbemerkte Perforationen, und beim Ausziehen können Hände kontaminiert werden.' }
  },
  {
    id: 'infektion', gruppe: 'hygiene', titel: 'Infektionsprävention', meta: meta(Q.krinkoInfektion, Q.krinkoFlaechen, Q.krinkoHaende),
    kern: 'Die Basishygiene gilt bei allen Menschen, unabhängig von bekannten Erregern. Bei bestimmten übertragbaren Erkrankungen kommen erregerspezifische Maßnahmen hinzu.',
    punkte: [
      { label: 'Basishygiene', text: 'Händehygiene, Schutzausrüstung nach Tätigkeit, Flächendesinfektion, Aufbereitung, Abfall, Wäsche' },
      { label: 'Übertragungswege', text: 'Kontakt, Tröpfchen, Aerosole – Maßnahmen richten sich danach' },
      { label: 'KRINKO', text: 'Die Kommission für Krankenhaushygiene und Infektionsprävention am RKI gibt Empfehlungen; Einrichtungen setzen sie im Hygieneplan um' },
      { label: 'Hygieneplan', text: 'Verbindlich in der Einrichtung – im Zweifel nachlesen oder Hygienefachpersonal fragen' }
    ],
    check: { frage: 'Wann gilt die Basishygiene?', optionen: ['Nur bei bekannten multiresistenten Erregern', 'Immer, bei allen Patientinnen und Patienten', 'Nur auf der Intensivstation', 'Nur bei Fieber'], richtig: 1,
      erklaerung: 'Viele Erreger sind unbekannt. Deshalb gelten die Basismaßnahmen bei allen.' }
  },
  {
    id: 'medizinprodukte', gruppe: 'hygiene', titel: 'Umgang mit Medizinprodukten', meta: meta(Q.mpbetreibv, Q.icare),
    kern: 'Medizinprodukte (z. B. Infusionspumpen, Blutdruckmessgeräte, Lifter) dürfen nur zweckbestimmt und von Personen mit entsprechender Ausbildung, Kenntnis und Erfahrung angewendet werden. Seit 20.02.2025 gilt eine neu gefasste MPBetreiberverordnung.',
    punkte: [
      { label: 'Einweisung', text: 'Vor der Anwendung in die sachgerechte Handhabung eingewiesen sein; bei bestimmten Produkten dokumentiert' },
      { label: 'Vor jeder Anwendung', text: 'Funktionsfähigkeit und ordnungsgemäßen Zustand prüfen, Gebrauchsanweisung beachten' },
      { label: 'Gebrauchsanweisung', text: 'Muss jederzeit zugänglich sein' },
      { label: 'Mängel', text: 'Defektes Gerät nicht verwenden, kennzeichnen, nach Hausregel melden' }
    ],
    check: { frage: 'Sie sollen eine Infusionspumpe bedienen, in die Sie nicht eingewiesen wurden. Was tun Sie?', optionen: ['Ausprobieren', 'Nicht anwenden und um Einweisung bitten', 'Eine Kollegin fragen, wie man sie einschaltet, und loslegen', 'Die Gebrauchsanweisung ignorieren'], richtig: 1,
      erklaerung: 'Nach § 4 MPBetreibV darf nur anwenden, wer die nötige Ausbildung, Kenntnis und Erfahrung hat und eingewiesen ist.' }
  },

  /* ---------- Übergänge und Lebensende ---------- */
  {
    id: 'entlassung', gruppe: 'versorgung', titel: 'Entlassungsmanagement', standards: ['entlassung'], ablaeufe: ['entlassung'], meta: meta(Q.dnqpEntlassung),
    kern: 'Versorgungsbrüche nach der Entlassung führen zu Komplikationen und Wiederaufnahmen. Gutes Entlassungsmanagement beginnt bei der Aufnahme.',
    punkte: [
      { label: 'Früh einschätzen', text: 'Erste Einschätzung des poststationären Unterstützungsbedarfs innerhalb von 24 Stunden' },
      { label: 'Gemeinsam planen', text: 'Mit Patientin, Angehörigen und Berufsgruppen; Hilfsmittel, Dienste, Termine' },
      { label: 'Befähigen', text: 'Information, Beratung, Schulung – Wissen überprüfen' },
      { label: 'Nachfassen', text: 'Kontakt 48–72 Stunden nach Entlassung' }
    ],
    check: { frage: 'Wann beginnt das Entlassungsmanagement?', optionen: ['Am Entlassungstag', 'Kurz nach der Aufnahme', 'Wenn der Sozialdienst Zeit hat', 'Nach der Entlassung'], richtig: 1,
      erklaerung: 'Der Expertenstandard sieht eine erste Einschätzung innerhalb von 24 Stunden nach Übernahme der Pflege vor.' }
  },
  {
    id: 'palliativ', gruppe: 'versorgung', titel: 'Palliative Pflege', standards: ['schmerz', 'mund'], meta: meta(Q.whoPalliativ, Q.palliativS3, Q.icare),
    kern: 'Palliative Care verbessert die Lebensqualität von Menschen mit lebensbedrohlichen Erkrankungen und ihren Angehörigen – durch Vorbeugen und Lindern von Leiden, körperlich, psychisch, sozial und spirituell.',
    punkte: [
      { label: 'Symptome lindern', text: 'Schmerz, Atemnot, Übelkeit, Unruhe, Mundtrockenheit – in Zusammenarbeit mit dem ärztlichen Team' },
      { label: 'Mundpflege', text: 'Mund befeuchten nach Vorlieben (z. B. Lieblingsgetränk getupft), Lippen pflegen' },
      { label: 'Wille', text: 'Wünsche und Patientenverfügung kennen und respektieren' },
      { label: 'Angehörige', text: 'Einbeziehen, informieren, Abschied ermöglichen; auch an Trauer denken' }
    ],
    check: { frage: 'Was steht in der palliativen Pflege im Vordergrund?', optionen: ['Heilung um jeden Preis', 'Lebensqualität und Linderung von Belastungen', 'Möglichst viele Untersuchungen', 'Vermeidung aller Medikamente'], richtig: 1,
      erklaerung: 'Ziel ist Lebensqualität – nicht Lebensverlängerung um jeden Preis.' }
  }
]
