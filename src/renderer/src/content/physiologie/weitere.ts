// Kompakte Einheiten: Blutgerinnung, Verdauung, Immunabwehr.
import type { Einheit } from './typen'
import { Q, meta } from './quellen'

export const GERINNUNG: Einheit = {
  id: 'gerinnung', nr: '10', titel: 'Blutgerinnung', gruppe: 'Regulation und Abwehr', tiefe: 'kompakt',
  kurz: 'Primäre und sekundäre Hämostase vereinfacht – vom Plättchenpfropf zum Fibrinnetz.',
  phasen: [
    { id: 'verletzung', titel: 'Gefäßverletzung', dauer: 1.4, text: 'Die Gefäßwand reißt ein; Kollagen unter dem Endothel liegt frei. Blut tritt aus.' },
    { id: 'vasokonstriktion', titel: 'Gefäßverengung', dauer: 1.4, text: 'Das Gefäß verengt sich reflektorisch – der Blutverlust sinkt sofort.' },
    { id: 'adhaesion', titel: 'Thrombozyten haften an', dauer: 1.8, text: 'Thrombozyten heften sich über den Von-Willebrand-Faktor an das freiliegende Kollagen, werden aktiviert und setzen Botenstoffe frei.' },
    { id: 'aggregation', titel: 'Plättchenpfropf', dauer: 1.8, text: 'Weitere Thrombozyten lagern sich an und vernetzen sich (Aggregation). Der lockere Plättchenpfropf (weißer Thrombus) schließt die Lücke vorläufig – Ende der primären Hämostase.' },
    { id: 'kaskade', titel: 'Gerinnungskaskade', dauer: 2, text: 'Sekundäre Hämostase: Gerinnungsfaktoren aktivieren sich nacheinander wie in einer Kaskade. Am Ende entsteht Thrombin. Dafür sind u. a. Calcium und Vitamin-K-abhängige Faktoren (II, VII, IX, X) nötig.' },
    { id: 'fibrin', titel: 'Fibrinnetz', dauer: 2, text: 'Thrombin wandelt gelöstes Fibrinogen in Fibrin um. Fibrinfäden vernetzen sich und fangen Erythrozyten ein – ein fester (roter) Thrombus entsteht.' },
    { id: 'fibrinolyse', titel: 'Fibrinolyse', dauer: 1.8, text: 'Ist die Wunde verheilt, löst Plasmin das Fibrinnetz wieder auf.' }
  ],
  karte: {
    kern: [
      'Primäre Hämostase: Gefäßverengung + Plättchenpfropf (Thrombozyten).',
      'Sekundäre Hämostase: Gerinnungskaskade → Thrombin → Fibrinogen wird zu Fibrin.',
      'Vitamin K wird für die Bildung der Faktoren II, VII, IX und X benötigt.',
      'Fibrinolyse (Plasmin) löst Gerinnsel wieder auf.'
    ],
    praxis: 'Thrombozytenaggregationshemmer (z. B. ASS) wirken auf die primäre, Antikoagulanzien auf die sekundäre Hämostase. Unter beiden auf Blutungszeichen achten.'
  },
  fragen: [
    { id: 'primaer', typ: 'mc', frage: 'Welche Zellen bilden den Pfropf der primären Hämostase?',
      optionen: ['Erythrozyten', 'Thrombozyten', 'Lymphozyten', 'Makrophagen'], richtig: 1,
      erklaerung: 'Thrombozyten haften an, werden aktiviert und aggregieren. Erythrozyten werden erst im Fibrinnetz eingefangen.' },
    { id: 'reihenfolge', typ: 'reihenfolge', frage: 'Ordne die Schritte der Blutstillung.',
      schritte: ['Gefäßverengung', 'Thrombozyten haften an Kollagen', 'Plättchenpfropf', 'Thrombin bildet Fibrin', 'Fibrinolyse'],
      erklaerung: 'Erst primäre Hämostase (Gefäß, Thrombozyten), dann sekundäre (Fibrin), später die Auflösung.' },
    { id: 'vitamin-k', typ: 'mc', frage: 'Welche Gerinnungsfaktoren sind Vitamin-K-abhängig?',
      optionen: ['I, V, VIII, XIII', 'II, VII, IX, X', 'III, IV, XI, XII', 'Nur Faktor VIII'], richtig: 1,
      erklaerung: 'Vitamin-K-Antagonisten (z. B. Phenprocoumon) hemmen die Bildung dieser Faktoren.' }
  ],
  meta: meta(Q.schmidt, Q.silbernagl, Q.huch, Q.menche)
}

export const VERDAUUNG: Einheit = {
  id: 'verdauung', nr: '13', titel: 'Verdauung', gruppe: 'Regulation und Abwehr', tiefe: 'kompakt',
  kurz: 'Der Weg der Nahrung: Zerkleinerung, Enzyme, Resorption, Eindickung.',
  phasen: [
    { id: 'mund', titel: 'Mund', dauer: 1.8, text: 'Kauen zerkleinert die Nahrung, Speichel macht sie gleitfähig. Speichel-Amylase beginnt mit der Spaltung von Stärke.' },
    { id: 'magen', titel: 'Magen', dauer: 2, text: 'Der Magen durchmischt und speichert. Salzsäure tötet viele Keime ab und aktiviert Pepsin, das Eiweiße spaltet. Portionsweise gelangt der Speisebrei in den Zwölffingerdarm.' },
    { id: 'duodenum', titel: 'Zwölffingerdarm', dauer: 2, text: 'Bikarbonat aus dem Pankreas neutralisiert die Magensäure. Pankreasenzyme spalten Kohlenhydrate (Amylase), Eiweiße (z. B. Trypsin) und Fette (Lipase). Galle emulgiert Fette, damit die Lipase angreifen kann.' },
    { id: 'duenndarm', titel: 'Dünndarm', dauer: 2, text: 'Falten, Zotten und Mikrovilli vergrößern die Oberfläche enorm. Die Bausteine (Monosaccharide, Aminosäuren, Fettsäuren) werden resorbiert – die meisten ins Pfortaderblut zur Leber, Fette überwiegend in die Lymphe.' },
    { id: 'dickdarm', titel: 'Dickdarm', dauer: 1.8, text: 'Der Dickdarm entzieht dem Inhalt Wasser und Elektrolyte. Darmbakterien bauen unverdauliche Reste teilweise ab. Der Stuhl wird eingedickt und gespeichert.' }
  ],
  karte: {
    kern: [
      'Verdauung = Zerlegung in resorbierbare Bausteine; Resorption = Aufnahme ins Blut bzw. in die Lymphe.',
      'Hauptort der Verdauung und Resorption ist der Dünndarm.',
      'Galle emulgiert Fette, sie spaltet sie nicht.',
      'Der Dickdarm dickt ein (Wasser- und Elektrolytrückresorption).'
    ],
    praxis: 'Bei Durchfall gehen Wasser und Elektrolyte verloren – auf Flüssigkeitsbilanz und Zeichen der Exsikkose achten.'
  },
  fragen: [
    { id: 'ort', typ: 'mc', frage: 'Wo findet der größte Teil der Nährstoffresorption statt?',
      optionen: ['Magen', 'Dünndarm', 'Dickdarm', 'Mundhöhle'], richtig: 1,
      erklaerung: 'Falten, Zotten und Mikrovilli schaffen im Dünndarm eine riesige Oberfläche.' },
    { id: 'galle', typ: 'mc', frage: 'Welche Aufgabe hat die Galle bei der Fettverdauung?',
      optionen: ['Sie spaltet Fette in Fettsäuren', 'Sie emulgiert Fette, damit die Lipase angreifen kann', 'Sie neutralisiert die Magensäure vollständig', 'Sie resorbiert Fette'], richtig: 1,
      erklaerung: 'Gallensäuren zerteilen Fett in feine Tröpfchen. Die Spaltung übernimmt die Pankreaslipase.' },
    { id: 'enzyme', typ: 'zuordnung', frage: 'Ordne das Enzym seinem Substrat zu.',
      paare: [
        { links: 'Amylase', rechts: 'Stärke (Kohlenhydrate)' },
        { links: 'Pepsin, Trypsin', rechts: 'Eiweiße' },
        { links: 'Lipase', rechts: 'Fette' }
      ],
      erklaerung: 'Amylase kommt aus Speichel und Pankreas, Pepsin aus dem Magen, Trypsin und Lipase aus dem Pankreas.' }
  ],
  meta: meta(Q.schmidt, Q.silbernagl, Q.huch, Q.menche)
}

export const IMMUNABWEHR: Einheit = {
  id: 'immunabwehr', nr: '14', titel: 'Immunreaktion', gruppe: 'Regulation und Abwehr', tiefe: 'kompakt',
  kurz: 'Angeborene und erworbene Abwehr: Fresszellen, T- und B-Zellen, Antikörper, Gedächtnis.',
  phasen: [
    { id: 'eindringen', titel: 'Erreger dringt ein', dauer: 1.6, text: 'Haut und Schleimhäute sind die erste Barriere. Durch eine Wunde gelangen Bakterien ins Gewebe.' },
    { id: 'angeboren', titel: 'Angeborene Abwehr', dauer: 2, text: 'Fresszellen (Granulozyten, Makrophagen) erkennen typische Erregermerkmale und nehmen die Bakterien auf (Phagozytose). Botenstoffe lösen eine Entzündung aus: Rötung, Schwellung, Wärme, Schmerz.' },
    { id: 'praesentation', titel: 'Antigenpräsentation', dauer: 2, text: 'Dendritische Zellen tragen Bruchstücke des Erregers (Antigene) in den Lymphknoten und präsentieren sie T-Helferzellen.' },
    { id: 'aktivierung', titel: 'Spezifische Abwehr', dauer: 2, text: 'Aktivierte T-Helferzellen helfen B-Zellen, die das passende Antigen erkannt haben. Diese vermehren sich und werden zu Plasmazellen. Zytotoxische T-Zellen töten virusinfizierte Körperzellen.' },
    { id: 'antikoerper', titel: 'Antikörper', dauer: 2, text: 'Plasmazellen bilden Antikörper, die genau zu diesem Antigen passen. Sie markieren Erreger für die Fresszellen und können Gifte neutralisieren.' },
    { id: 'gedaechtnis', titel: 'Gedächtnis', dauer: 1.8, text: 'Gedächtniszellen bleiben zurück. Bei erneutem Kontakt reagiert das Immunsystem schneller und stärker – das Prinzip der Impfung.' }
  ],
  karte: {
    kern: [
      'Angeborene Abwehr: sofort, unspezifisch (Barrieren, Fresszellen, Komplement, Entzündung).',
      'Erworbene Abwehr: braucht Tage, ist spezifisch (T- und B-Lymphozyten) und bildet ein Gedächtnis.',
      'B-Zellen → Plasmazellen → Antikörper (humorale Abwehr). T-Zellen: zelluläre Abwehr.',
      'Bei Zweitkontakt schnellere und stärkere Antwort – Grundlage der Impfung.'
    ],
    praxis: 'Die klassischen Entzündungszeichen (Rötung, Schwellung, Überwärmung, Schmerz, eingeschränkte Funktion) bei der Wundbeobachtung dokumentieren.'
  },
  fragen: [
    { id: 'antikoerper', typ: 'mc', frage: 'Welche Zellen bilden Antikörper?',
      optionen: ['T-Helferzellen', 'Plasmazellen (aus B-Zellen)', 'Makrophagen', 'Thrombozyten'], richtig: 1,
      erklaerung: 'Aktivierte B-Lymphozyten differenzieren zu Plasmazellen, die große Mengen Antikörper bilden.' },
    { id: 'zuordnung', typ: 'zuordnung', frage: 'Angeborene oder erworbene Abwehr?',
      paare: [
        { links: 'Phagozytose durch Granulozyten', rechts: 'angeboren, unspezifisch' },
        { links: 'Antikörper gegen ein bestimmtes Antigen', rechts: 'erworben, spezifisch' },
        { links: 'Gedächtniszellen', rechts: 'Grundlage der Impfwirkung' }
      ],
      erklaerung: 'Beide Systeme arbeiten eng zusammen, z. B. präsentieren Zellen der angeborenen Abwehr Antigene für die T-Zellen.' },
    { id: 'impfung', typ: 'mc', frage: 'Warum schützt eine Impfung?',
      optionen: ['Sie tötet Erreger direkt ab', 'Sie bildet Gedächtniszellen, sodass beim echten Kontakt schneller und stärker reagiert wird', 'Sie ersetzt die angeborene Abwehr', 'Sie verhindert jede Entzündung'], richtig: 1,
      erklaerung: 'Bei der aktiven Impfung lernt das Immunsystem das Antigen kennen, ohne die Krankheit durchzumachen.' }
  ],
  meta: meta(Q.schmidt, Q.silbernagl, Q.huch, Q.menche)
}
