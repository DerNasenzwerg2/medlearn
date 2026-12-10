// Gesprächssimulator: verzweigte, fiktive Dialoge.
// Bewertung je Antwort in sechs Dimensionen (0–3). Mehrere Antworten können fachlich vertretbar sein.
// Rollentrennung: Pflege beobachtet, schätzt ein, informiert, fragt nach Anordnungen –
// Diagnosen stellen und Medikamente anordnen ist ärztliche Aufgabe.
import type { ContentMeta } from '../../../../shared/content'
import { Q, meta } from './quellen'

export const DIMENSIONEN = [
  { id: 'empathie', label: 'Empathie', kurz: 'Gefühle erkennen und ansprechen' },
  { id: 'professionalitaet', label: 'Professionalität', kurz: 'Rolle, Verantwortung, Sicherheit' },
  { id: 'zuhoeren', label: 'Aktives Zuhören', kurz: 'Aufgreifen, spiegeln, nachfragen' },
  { id: 'deeskalation', label: 'Deeskalation', kurz: 'Spannung senken statt verstärken' },
  { id: 'beziehung', label: 'Beziehungsgestaltung', kurz: 'Vertrauen und Augenhöhe' },
  { id: 'verstaendlichkeit', label: 'Verständlichkeit', kurz: 'Klar, konkret, strukturiert' }
] as const

export type DimId = (typeof DIMENSIONEN)[number]['id']
/** Punkte in der Reihenfolge von DIMENSIONEN, je 0–3 */
export type Scores = [number, number, number, number, number, number]

export type Einstufung = 'geeignet' | 'vertretbar' | 'ungeeignet'
export const EINSTUFUNG_LABEL: Record<Einstufung, string> = { geeignet: 'geeignet', vertretbar: 'vertretbar', ungeeignet: 'weniger geeignet' }

export interface Antwort {
  id: string
  /** Gesprochener Text der Pflegeperson */
  text: string
  /** Optionale Handlung, kursiv dargestellt */
  handlung?: string
  next: string
  /** Veränderung der Anspannung des Gegenübers (negativ = entspannter) */
  delta: number
  einstufung: Einstufung
  s: Scores
  erklaerung: string
}

export interface DialogKnoten {
  id: string
  /** Was das Gegenüber sagt (mehrere Sprechblasen möglich) */
  sagt: string[]
  /** Nonverbale Beobachtung */
  wirkt?: string
  antworten?: Antwort[]
  ende?: { titel: string; text: string; ton: 'gut' | 'neutral' | 'kritisch' }
}

export interface Szenario {
  id: string
  titel: string
  /** Kurzbezeichnung für Übersichten */
  kurz: string
  gegenueber: string
  rolleGegenueber: 'Patient/in' | 'Angehörige/r' | 'Bewohner/in' | 'Kollegin' | 'Arzt/Ärztin'
  setting: string
  ziel: string
  startAnspannung: number
  /** Beschriftung der Anspannungsachse (links → rechts) */
  achse?: [string, string]
  start: string
  knoten: Record<string, DialogKnoten>
  meta: ContentMeta
}

const k = (list: DialogKnoten[]): Record<string, DialogKnoten> => Object.fromEntries(list.map((n) => [n.id, n]))

export const SZENARIEN: Szenario[] = [
  /* ------------------------------------------------------------------ */
  {
    id: 'niemand', kurz: 'Patient: „Niemand kümmert sich“', titel: '„Hier kümmert sich sowieso niemand um mich.“',
    gegenueber: 'Herr Walter Krüger, 78', rolleGegenueber: 'Patient/in',
    setting: 'Innere Station, dritter Tag nach Aufnahme wegen einer Lungenentzündung. Spätdienst – Sie betreten das Zimmer, um die Vitalzeichen zu kontrollieren.',
    ziel: 'Den Vorwurf nicht persönlich nehmen, das Anliegen dahinter verstehen und eine tragfähige Beziehung aufbauen.',
    startAnspannung: 55, start: 'start', meta: meta(Q.rogers1957, Q.schulzVonThun, Q.rogersFarson, Q.icare),
    knoten: k([
      {
        id: 'start', sagt: ['Hier kümmert sich sowieso niemand um mich.'], wirkt: 'Er schaut aus dem Fenster, die Arme vor der Brust verschränkt.',
        antworten: [
          { id: 'a', text: 'Ich höre, Sie fühlen sich hier ziemlich allein gelassen. Was ist passiert?', next: 'oeffnet', delta: -15, einstufung: 'geeignet', s: [3, 3, 3, 3, 3, 3],
            erklaerung: 'Sie hören mit dem Selbstoffenbarungs-Ohr, benennen das vermutete Gefühl und laden mit einer offenen Frage zum Erzählen ein. Der Vorwurf wird nicht zurückgewiesen, sondern verstanden.' },
          { id: 'b', text: 'Das tut mir leid. Ich bin jetzt da – was kann ich für Sie tun?', next: 'praktisch', delta: -5, einstufung: 'vertretbar', s: [2, 3, 1, 2, 2, 3],
            erklaerung: 'Zugewandt und lösungsorientiert. Sie springen aber direkt zum Appell-Ohr; das Gefühl hinter dem Satz bleibt unerkundet.' },
          { id: 'c', text: 'Das stimmt doch nicht. Wir waren heute schon fünfmal bei Ihnen.', next: 'verhaertet', delta: 20, einstufung: 'ungeeignet', s: [0, 1, 0, 0, 1, 2],
            erklaerung: 'Vielleicht sachlich richtig, aber Sie reagieren nur mit dem Sach-Ohr und rechtfertigen sich. Das Erleben des Patienten wird damit abgewertet.' },
          { id: 'd', text: 'Wir sind heute leider total unterbesetzt, ich kann da auch nichts dafür.', next: 'verhaertet', delta: 10, einstufung: 'ungeeignet', s: [1, 0, 0, 1, 1, 2],
            erklaerung: 'Ehrlich, aber die eigene Belastung rückt in den Mittelpunkt. Organisationsprobleme gehören nicht in die Verantwortung des Patienten.' }
        ]
      },
      {
        id: 'oeffnet', sagt: ['Ich habe vorhin geklingelt, weil ich zur Toilette musste. Das hat ewig gedauert.', 'Und meine Frau kann nicht kommen. Die liegt selbst im Krankenhaus.'], wirkt: 'Seine Stimme wird leiser.',
        antworten: [
          { id: 'a', text: 'Das war bestimmt unangenehm, so lange warten zu müssen. Und dazu sorgen Sie sich um Ihre Frau.', next: 'sorge', delta: -15, einstufung: 'geeignet', s: [3, 3, 3, 3, 3, 3],
            erklaerung: 'Aktives Zuhören: Sie greifen beide Inhalte auf – das Warten und die Sorge – und spiegeln die Gefühle, ohne zu bewerten.' },
          { id: 'b', text: 'Wie lange mussten Sie denn warten? Ich gebe das an die Stationsleitung weiter.', next: 'praktisch', delta: -5, einstufung: 'vertretbar', s: [1, 3, 2, 2, 2, 3],
            erklaerung: 'Die Beschwerde wird ernst genommen und weitergegeben – das ist professionell. Das emotional wichtigere Thema (seine Frau) überhören Sie jedoch.' },
          { id: 'c', text: 'Ihre Frau ist im Krankenhaus? In welchem denn? Was hat sie?', next: 'sorge', delta: 0, einstufung: 'vertretbar', s: [2, 1, 1, 2, 2, 2],
            erklaerung: 'Das Interesse ist echt, aber die Fragekette wirkt ausforschend und richtet sich auf Fakten statt auf sein Erleben.' }
        ]
      },
      {
        id: 'verhaertet', sagt: ['Ja, und jedes Mal rennen Sie gleich wieder raus. Lassen Sie mich in Ruhe.'], wirkt: 'Er dreht den Kopf weg.',
        antworten: [
          { id: 'a', text: 'Sie haben recht, wir waren oft nur kurz da. Ich setze mich jetzt einen Moment zu Ihnen, wenn Sie mögen.', handlung: 'Sie ziehen einen Stuhl heran und setzen sich auf Augenhöhe.', next: 'oeffnet', delta: -20, einstufung: 'geeignet', s: [3, 3, 2, 3, 3, 3],
            erklaerung: 'Sie erkennen den berechtigten Kern an, statt zu streiten, und machen ein Beziehungsangebot. Sitzen auf Augenhöhe unterstreicht nonverbal, dass Sie Zeit haben.' },
          { id: 'b', text: 'In Ordnung. Ich komme in einer Viertelstunde wieder und schaue nach Ihnen.', next: 'ende_rueckzug', delta: -5, einstufung: 'vertretbar', s: [1, 3, 1, 2, 2, 3],
            erklaerung: 'Den Wunsch nach Ruhe zu respektieren kann deeskalieren, und die konkrete Zeitangabe ist verlässlich. Das Gesprächsangebot muss dann aber tatsächlich eingelöst werden.' },
          { id: 'c', text: 'So können Sie aber nicht mit mir reden.', next: 'ende_eskaliert', delta: 15, einstufung: 'ungeeignet', s: [0, 1, 0, 0, 0, 2],
            erklaerung: 'Grenzen zu setzen ist bei Beleidigungen legitim. Hier liegt aber keine vor; der Satz wird zur Machtprobe und verstärkt die symmetrische Eskalation.' }
        ]
      },
      {
        id: 'praktisch', sagt: ['Ja … stellen Sie mir das Wasser näher hin. Und die Klingel ist immer so weit weg.'], wirkt: 'Seine Schultern entspannen sich etwas.',
        antworten: [
          { id: 'a', text: 'Ist es so gut erreichbar? Und darf ich noch fragen – vorhin klang es, als ginge es nicht nur um die Klingel?', handlung: 'Sie stellen Glas und Klingel in Reichweite.', next: 'sorge', delta: -10, einstufung: 'geeignet', s: [3, 3, 3, 3, 3, 3],
            erklaerung: 'Erst das konkrete Bedürfnis erfüllen, dann behutsam das Thema dahinter öffnen – eine gelungene Verbindung von Sach- und Beziehungsebene.' },
          { id: 'b', text: 'So, alles in Reichweite. Ich muss dann weiter.', handlung: 'Sie stellen Glas und Klingel in Reichweite.', next: 'ende_sachlich', delta: -5, einstufung: 'vertretbar', s: [1, 2, 1, 2, 1, 3],
            erklaerung: 'Das praktische Anliegen ist gelöst. Das Gesprächsangebot fehlt jedoch – die eigentliche Not bleibt verborgen.' }
        ]
      },
      {
        id: 'sorge', sagt: ['Wir sind seit 52 Jahren verheiratet. Jetzt liegen wir beide im Krankenhaus und können nicht einmal telefonieren. Mit dem Handy komme ich nicht zurecht.'], wirkt: 'Er sieht Sie zum ersten Mal direkt an.',
        antworten: [
          { id: 'a', text: 'Möchten Sie, dass wir es gleich zusammen versuchen? Sonst frage ich, ob der Sozialdienst helfen kann, den Kontakt herzustellen.', next: 'ende_gut', delta: -15, einstufung: 'geeignet', s: [3, 3, 2, 3, 3, 3],
            erklaerung: 'Konkrete Unterstützung, die an seinem eigentlichen Bedürfnis ansetzt, und eine Alternative im multiprofessionellen Team.' },
          { id: 'b', text: 'Sie vermissen sie sehr.', handlung: 'Sie bleiben einen Moment ruhig sitzen.', next: 'ende_gut', delta: -10, einstufung: 'geeignet', s: [3, 3, 3, 3, 3, 2],
            erklaerung: 'Ebenfalls fachlich gut: Spiegeln des Gefühls und ausgehaltenes Schweigen geben Raum. Ein konkretes Hilfsangebot kann danach folgen.' },
          { id: 'c', text: 'Machen Sie sich keine Sorgen, Ihrer Frau geht es bestimmt gut.', next: 'ende_sachlich', delta: 0, einstufung: 'ungeeignet', s: [1, 0, 0, 2, 1, 3],
            erklaerung: 'Vorschnelle Beruhigung: Sie können das nicht wissen, und das Gefühl wird überspielt statt anerkannt.' }
        ]
      },
      { id: 'ende_gut', sagt: ['Danke. Das ist das erste Mal heute, dass ich mich nicht wie eine Nummer fühle.'],
        ende: { ton: 'gut', titel: 'Beziehung aufgebaut', text: 'Hinter dem Vorwurf standen Einsamkeit und Sorge um seine Frau. Herr Krüger fühlt sich wahrgenommen. Die lange Wartezeit auf die Klingel bleibt ein Thema für das Team.' } },
      { id: 'ende_sachlich', sagt: ['Ja. Danke.'], wirkt: 'Er schaut wieder aus dem Fenster.',
        ende: { ton: 'neutral', titel: 'Sachlich erledigt', text: 'Das praktische Anliegen ist gelöst. Einsamkeit und Sorge bleiben unausgesprochen – beim nächsten Kontakt lohnt ein neues Gesprächsangebot.' } },
      { id: 'ende_rueckzug', sagt: [], wirkt: 'Er nickt knapp.',
        ende: { ton: 'neutral', titel: 'Raum gelassen', text: 'Der Rückzug entspannt die Lage kurzfristig. Entscheidend ist, verlässlich zur angekündigten Zeit zurückzukommen und das Gespräch dann neu anzubieten.' } },
      { id: 'ende_eskaliert', sagt: ['Dann gehen Sie doch!'],
        ende: { ton: 'kritisch', titel: 'Gespräch abgebrochen', text: 'Das Gespräch ist in eine Machtprobe gekippt. Hilfreich wäre gewesen, den Vorwurf nicht persönlich zu nehmen und das Gefühl dahinter anzusprechen. Ein neuer Versuch – ggf. durch eine Kollegin – ist möglich.' } }
    ])
  },
  /* ------------------------------------------------------------------ */
  {
    id: 'sohn', kurz: 'Verärgerter Sohn', titel: 'Verärgerter Angehöriger',
    gegenueber: 'Herr Markus Engel, 52, Sohn einer Patientin', rolleGegenueber: 'Angehörige/r',
    setting: 'Unfallchirurgie. Seine Mutter (81) ist nach einer Hüftoperation auf Hilfe angewiesen. Herr Engel spricht Sie im Flur an.',
    ziel: 'Ärger ernst nehmen, deeskalieren, ohne Kolleginnen bloßzustellen, und eine konkrete Lösung vereinbaren.',
    startAnspannung: 80, start: 'start', meta: meta(Q.nice, Q.schulzVonThun, Q.rogersFarson, Q.icare),
    knoten: k([
      {
        id: 'start', sagt: ['Meine Mutter lag heute Mittag im nassen Bett, und das Essen stand kalt und unberührt da! Was ist das hier für ein Laden?'], wirkt: 'Er steht dicht vor Ihnen und spricht laut.',
        antworten: [
          { id: 'a', text: 'Ich verstehe, dass Sie das aufbringt. Das möchte ich mit Ihnen klären. Wollen wir ins Besprechungszimmer gehen, dann können wir in Ruhe reden?', next: 'klaeren', delta: -20, einstufung: 'geeignet', s: [3, 3, 2, 3, 3, 3],
            erklaerung: 'Gefühl anerkennen, Bereitschaft zur Klärung signalisieren, Ortswechsel anbieten: Das senkt die Spannung und schützt die Privatsphäre der Patientin.' },
          { id: 'b', text: 'Das klingt wirklich ärgerlich. Erzählen Sie mir genau, was Sie vorgefunden haben.', next: 'klaeren', delta: -15, einstufung: 'geeignet', s: [3, 3, 3, 3, 3, 3],
            erklaerung: 'Ebenfalls gut: Sie würdigen den Ärger und lassen ihn schildern. Wer sich gehört fühlt, wird meist ruhiger.' },
          { id: 'c', text: 'Bitte beruhigen Sie sich erst einmal.', next: 'lauter', delta: 15, einstufung: 'ungeeignet', s: [0, 1, 0, 0, 1, 2],
            erklaerung: 'Die Aufforderung, sich zu beruhigen, wird häufig als Abwertung erlebt und verstärkt den Ärger.' },
          { id: 'd', text: 'Das kann nicht sein, sie wurde um elf frisch gemacht.', next: 'lauter', delta: 10, einstufung: 'ungeeignet', s: [0, 1, 0, 0, 1, 2],
            erklaerung: 'Rechtfertigung statt Zuhören: Seine Wahrnehmung wird bestritten, bevor sie überhaupt geklärt ist.' }
        ]
      },
      {
        id: 'lauter', sagt: ['Ich soll mich beruhigen? Meine Mutter kann sich nicht selbst helfen!'], wirkt: 'Er wird lauter, andere Besucher drehen sich um.',
        antworten: [
          { id: 'a', text: 'Sie haben recht, Ihre Mutter ist auf Hilfe angewiesen, und das muss funktionieren. Ich nehme Ihre Beschwerde ernst. Lassen Sie uns das im Besprechungsraum klären.', next: 'klaeren', delta: -20, einstufung: 'geeignet', s: [3, 3, 2, 3, 3, 3],
            erklaerung: 'Sie greifen den berechtigten Kern auf und bieten einen ruhigeren Rahmen an – klassische verbale Deeskalation.' },
          { id: 'b', text: 'Ich hole die Stationsleitung dazu, damit wir das gemeinsam klären können.', next: 'klaeren', delta: -5, einstufung: 'vertretbar', s: [1, 3, 1, 2, 2, 3],
            erklaerung: 'Die Leitung hinzuzuziehen ist legitim und zeigt, dass die Beschwerde ernst genommen wird. Ohne vorherige Würdigung kann es aber wie Abschieben wirken.' },
          { id: 'c', text: 'Wenn Sie hier so herumschreien, hole ich die Stationsleitung.', next: 'ende_eskaliert', delta: 15, einstufung: 'ungeeignet', s: [0, 1, 0, 0, 0, 2],
            erklaerung: 'Als Drohung formuliert eskaliert der Satz. Bei echter Bedrohung ist es richtig, Hilfe zu holen – dann aber als Schutzmaßnahme, nicht als Machtmittel.' }
        ]
      },
      {
        id: 'klaeren', sagt: ['Ich war um zwölf da. Das Bett war nass, das Essen kalt. Sie hat nichts gegessen, weil ihr niemand das Fleisch geschnitten hat.'], wirkt: 'Er atmet hörbar aus, bleibt aber angespannt.',
        antworten: [
          { id: 'a', text: 'Danke, dass Sie mir das so genau schildern. Ihre Mutter lag also nass und konnte nicht essen, weil sie Hilfe beim Schneiden braucht. Das darf so nicht sein.', next: 'loesung', delta: -15, einstufung: 'geeignet', s: [3, 3, 3, 3, 3, 3],
            erklaerung: 'Paraphrasieren zeigt, dass Sie zugehört haben. Sie erkennen das Problem an, ohne einzelne Kolleginnen zu beschuldigen.' },
          { id: 'b', text: 'Ich prüfe das sofort: Ich frage nach, wer heute Mittag zuständig war, und lese den Pflegebericht.', next: 'loesung', delta: -5, einstufung: 'vertretbar', s: [1, 2, 1, 2, 2, 3],
            erklaerung: 'Handlungsorientiert und nachvollziehbar. „Wer war zuständig“ klingt allerdings nach Schuldsuche, und sein Ärger wird nicht gewürdigt.' },
          { id: 'c', text: 'Heute Mittag kamen zwei Notfälle gleichzeitig, da war einfach zu viel los.', next: 'loesung', delta: 10, einstufung: 'ungeeignet', s: [1, 1, 0, 1, 1, 2],
            erklaerung: 'Als Erklärung gemeint, kommt es als Ausrede an. Für den Sohn zählt zunächst, dass das Problem anerkannt wird.' }
        ]
      },
      {
        id: 'loesung', sagt: ['Und was passiert jetzt? Ich kann ja nicht jeden Mittag hier sein.'],
        antworten: [
          { id: 'a', text: 'Mein Vorschlag: Ich trage in die Pflegeplanung ein, dass Ihre Mutter beim Essen Unterstützung braucht, und spreche es in der Übergabe an. Und ich gehe jetzt gleich mit Ihnen zu ihr. Passt das für Sie?', next: 'ende_gut', delta: -20, einstufung: 'geeignet', s: [3, 3, 2, 3, 3, 3],
            erklaerung: 'Konkrete, überprüfbare Maßnahmen im pflegerischen Verantwortungsbereich und eine Rückfrage, ob das für ihn passt – das schafft Verbindlichkeit.' },
          { id: 'b', text: 'Sie können sich auch an das Beschwerdemanagement wenden. Ich gebe Ihnen die Kontaktdaten.', next: 'ende_offen', delta: 0, einstufung: 'vertretbar', s: [1, 2, 1, 1, 1, 3],
            erklaerung: 'Der Hinweis auf das Beschwerdemanagement ist sein gutes Recht und korrekt. Allein wirkt er aber wie Weiterreichen – besser zusätzlich konkrete Maßnahmen.' },
          { id: 'c', text: 'Wir geben unser Bestes, aber versprechen kann ich Ihnen nichts.', next: 'ende_offen', delta: 10, einstufung: 'ungeeignet', s: [1, 1, 0, 1, 1, 2],
            erklaerung: 'Ehrlich gemeint, aber unkonkret. Der Sohn bleibt ohne Perspektive zurück.' }
        ]
      },
      { id: 'ende_gut', sagt: ['Okay. Danke, dass Sie sich das angehört haben.'],
        ende: { ton: 'gut', titel: 'Geklärt und vereinbart', text: 'Der Ärger wurde ernst genommen, das Problem anerkannt und eine konkrete Maßnahme vereinbart. Die Beschwerde ist zugleich ein Hinweis für das Team.' } },
      { id: 'ende_offen', sagt: ['Na, mal sehen.'], wirkt: 'Er geht kopfschüttelnd zu seiner Mutter.',
        ende: { ton: 'neutral', titel: 'Ohne Vereinbarung', text: 'Die Situation ist entschärft, aber nicht gelöst. Ohne konkrete Zusage bleibt das Misstrauen bestehen.' } },
      { id: 'ende_eskaliert', sagt: ['Ich gehe jetzt direkt zur Pflegedirektion.'],
        ende: { ton: 'kritisch', titel: 'Eskaliert', text: 'Der Konflikt hat sich verschärft. Sich zu beschweren ist sein Recht – dass es so weit kam, lag auch an der Gesprächsführung. Nachbesprechung im Team ist sinnvoll.' } }
    ])
  },
  /* ------------------------------------------------------------------ */
  {
    id: 'tochter', kurz: 'Besorgte Tochter', titel: 'Besorgte Tochter: „Ist es Krebs?“',
    gegenueber: 'Frau Sabine Roth, 46, Tochter eines Patienten', rolleGegenueber: 'Angehörige/r',
    setting: 'Innere Medizin. Ihr Vater (74) wurde heute zur Abklärung untersucht. Er hat der Station mitgeteilt, dass seine Tochter Auskunft erhalten darf. Die Befunde sind noch nicht ärztlich besprochen.',
    ziel: 'Angst auffangen, ehrlich bleiben und die Rollen klar halten: Befunde erklärt die Ärztin bzw. der Arzt.',
    startAnspannung: 65, start: 'start', meta: meta(Q.pflbg, Q.rogers1957, Q.who2010, Q.icare),
    knoten: k([
      {
        id: 'start', sagt: ['Sie waren doch heute bei der Untersuchung dabei. Ist es Krebs? Bitte sagen Sie es mir ehrlich.'], wirkt: 'Sie hält ihre Handtasche fest umklammert.',
        antworten: [
          { id: 'a', text: 'Ich merke, wie sehr Sie die Ungewissheit belastet. Die Ergebnisse bespricht die Ärztin mit Ihrem Vater und, wenn er möchte, mit Ihnen. Ich kläre jetzt, wann das möglich ist.', next: 'warten', delta: -15, einstufung: 'geeignet', s: [3, 3, 2, 3, 3, 3],
            erklaerung: 'Gefühl anerkennen, Rolle transparent machen und konkret handeln. Sie weichen nicht aus, sondern sorgen dafür, dass die richtige Person informiert.' },
          { id: 'b', text: 'Dazu darf ich Ihnen keine Auskunft geben. Das ist Aufgabe der Ärztin.', next: 'draengt', delta: 5, einstufung: 'vertretbar', s: [0, 2, 0, 1, 1, 3],
            erklaerung: 'Inhaltlich korrekt – die Befundmitteilung ist ärztliche Aufgabe. Ohne Zuwendung wirkt der Satz aber abweisend.' },
          { id: 'c', text: 'Ich weiß es wirklich nicht, ich bin ja nur die Pflege.', next: 'draengt', delta: 10, einstufung: 'ungeeignet', s: [1, 0, 0, 1, 1, 2],
            erklaerung: '„Nur die Pflege“ entwertet die eigene Profession, und die Tochter bleibt ohne Perspektive.' },
          { id: 'd', text: 'Es sieht nicht so gut aus, aber das darf ich Ihnen eigentlich nicht sagen.', next: 'panik', delta: 20, einstufung: 'ungeeignet', s: [1, 0, 0, 0, 1, 1],
            erklaerung: 'Eine Andeutung ist eine indirekte Befundmitteilung ohne ärztliche Einordnung – sie überschreitet die Rolle und schürt Angst.' }
        ]
      },
      {
        id: 'draengt', sagt: ['Aber Sie müssen doch etwas wissen! Ich halte es nicht aus, bis morgen zu warten.'], wirkt: 'Ihr stehen Tränen in den Augen.',
        antworten: [
          { id: 'a', text: 'Das Warten ist wirklich schwer. Ich gebe Ihre Frage gleich an die Ärztin weiter und frage, ob sie heute noch Zeit für ein Gespräch hat.', next: 'warten', delta: -20, einstufung: 'geeignet', s: [3, 3, 2, 3, 3, 3],
            erklaerung: 'Anerkennen, was schwer ist, und eine konkrete nächste Handlung anbieten – ohne die Rolle zu verlassen.' },
          { id: 'b', text: 'Ich kann Ihnen leider wirklich nichts sagen.', next: 'ende_offen', delta: 5, einstufung: 'ungeeignet', s: [1, 2, 0, 1, 1, 2],
            erklaerung: 'Die Rolle bleibt gewahrt, aber die Tochter wird mit ihrer Angst allein gelassen.' }
        ]
      },
      {
        id: 'panik', sagt: ['Was heißt nicht gut? Oh Gott …'], wirkt: 'Sie setzt sich und hält die Hand vor den Mund.',
        antworten: [
          { id: 'a', text: 'Entschuldigung, das hätte ich so nicht sagen dürfen. Die Befunde kann nur die Ärztin richtig einordnen, und ich möchte Ihnen nichts Falsches sagen. Ich bleibe kurz bei Ihnen und kläre dann, wann sie mit Ihnen spricht.', next: 'warten', delta: -20, einstufung: 'geeignet', s: [3, 3, 2, 3, 3, 3],
            erklaerung: 'Fehler offen korrigieren, Rolle klären, Präsenz zeigen – so lässt sich die Situation auffangen.' },
          { id: 'b', text: 'Na ja, so schlimm wird es schon nicht sein.', next: 'ende_offen', delta: 5, einstufung: 'ungeeignet', s: [1, 0, 0, 1, 1, 1],
            erklaerung: 'Widersprüchliche Signale und Beschwichtigung verunsichern zusätzlich.' }
        ]
      },
      {
        id: 'warten', sagt: ['Und was mache ich so lange? Ich sitze hier nur herum.'],
        antworten: [
          { id: 'a', text: 'Möchten Sie zu Ihrem Vater gehen? Vielleicht tut es Ihnen beiden gut, jetzt zusammen zu sein. Ich sage Ihnen Bescheid, sobald ich von der Ärztin höre.', next: 'ende_gut', delta: -15, einstufung: 'geeignet', s: [3, 3, 2, 3, 3, 3],
            erklaerung: 'Sie stärken die Ressource Familie und geben eine verlässliche Zusage.' },
          { id: 'b', text: 'Was beschäftigt Sie am meisten, wenn Sie an die nächsten Tage denken?', next: 'ende_gut', delta: -10, einstufung: 'geeignet', s: [3, 3, 3, 2, 3, 2],
            erklaerung: 'Ebenfalls geeignet: Eine offene Frage lädt ein, die Sorge auszusprechen, ohne medizinische Spekulation.' },
          { id: 'c', text: 'Sie können unten in der Cafeteria warten, ich rufe Sie an.', next: 'ende_ok', delta: -5, einstufung: 'vertretbar', s: [1, 3, 1, 2, 2, 3],
            erklaerung: 'Praktisch und verlässlich, aber eher organisatorisch als zugewandt.' }
        ]
      },
      { id: 'ende_gut', sagt: ['Danke. Ich gehe jetzt zu ihm.'],
        ende: { ton: 'gut', titel: 'Aufgefangen, Rolle gewahrt', text: 'Die Angst wurde ernst genommen, ohne Befunde vorwegzunehmen. Das ärztliche Gespräch ist angestoßen.' } },
      { id: 'ende_ok', sagt: ['Gut, ich warte unten.'],
        ende: { ton: 'neutral', titel: 'Organisiert', text: 'Die Rolle ist gewahrt und der nächste Schritt geklärt. Etwas mehr emotionale Begleitung wäre möglich gewesen.' } },
      { id: 'ende_offen', sagt: [], wirkt: 'Sie wendet sich ab und telefoniert aufgewühlt.',
        ende: { ton: 'kritisch', titel: 'Allein gelassen', text: 'Die Tochter geht ohne Perspektive aus dem Gespräch. Hilfreich ist, das Gefühl anzuerkennen und das ärztliche Gespräch aktiv zu organisieren.' } }
    ])
  },
  /* ------------------------------------------------------------------ */
  {
    id: 'demenz', kurz: 'Mensch mit Demenz', titel: 'Frau Hoffmann will nach Hause',
    gegenueber: 'Frau Margarete Hoffmann, 86', rolleGegenueber: 'Bewohner/in',
    setting: 'Wohnbereich eines Pflegeheims, später Nachmittag. Frau Hoffmann lebt mit einer fortgeschrittenen Demenz. Sie steht mit Mantel und Handtasche an der Ausgangstür.',
    ziel: 'Validierende Haltung: das Gefühl und den Antrieb hinter dem Wunsch ernst nehmen, statt die Realität zu korrigieren.',
    startAnspannung: 60, start: 'start', meta: meta(Q.feil, Q.kitwood, Q.dnqpDemenz),
    knoten: k([
      {
        id: 'start', sagt: ['Ich muss jetzt nach Hause. Die Kinder kommen gleich aus der Schule, und es ist noch nichts gekocht.'], wirkt: 'Sie drückt mehrmals auf die Türklinke.',
        antworten: [
          { id: 'a', text: 'Sie möchten nach Hause, weil Ihre Kinder gleich kommen. Sie sind immer für Ihre Kinder da gewesen.', handlung: 'Sie stellen sich seitlich neben sie und sprechen ruhig.', next: 'erzaehlt', delta: -15, einstufung: 'geeignet', s: [3, 3, 3, 3, 3, 3],
            erklaerung: 'Validieren: Sie nehmen ihr Erleben und das Gefühl der Verantwortung ernst, statt zu widersprechen. Seitliche Position wirkt weniger konfrontativ.' },
          { id: 'b', text: 'Kommen Sie, wir trinken erst einmal einen Kaffee zusammen.', next: 'kaffee', delta: -5, einstufung: 'vertretbar', s: [1, 2, 1, 2, 2, 3],
            erklaerung: 'Ablenkung kann kurzfristig helfen, übergeht aber ihr Anliegen. Wirkungsvoller ist es, erst auf das Gefühl einzugehen.' },
          { id: 'c', text: 'Frau Hoffmann, Ihre Kinder sind doch längst erwachsen. Sie wohnen jetzt hier.', next: 'aufgeregt', delta: 20, einstufung: 'ungeeignet', s: [0, 1, 0, 0, 1, 2],
            erklaerung: 'Konfrontierende Realitätsorientierung: Für Frau Hoffmann ist ihre Wirklichkeit gültig. Korrekturen erzeugen meist Angst und Widerstand.' },
          { id: 'd', text: 'Ja, gleich holt Sie Ihr Mann ab.', next: 'wartet', delta: 5, einstufung: 'ungeeignet', s: [1, 0, 0, 2, 0, 2],
            erklaerung: 'Eine solche Notlüge ist fachlich umstritten: Sie weckt eine Erwartung, die enttäuscht wird, und widerspricht einer wahrhaftigen Beziehung.' }
        ]
      },
      {
        id: 'aufgeregt', sagt: ['Das ist nicht wahr! Lassen Sie mich durch, ich muss nach Hause!'], wirkt: 'Sie rüttelt an der Tür, ihre Stimme wird schrill.',
        antworten: [
          { id: 'a', text: 'Sie machen sich Sorgen um Ihre Kinder. Erzählen Sie mir von ihnen?', handlung: 'Sie gehen auf Augenhöhe, halten Abstand und sprechen leise.', next: 'erzaehlt', delta: -20, einstufung: 'geeignet', s: [3, 3, 3, 3, 3, 3],
            erklaerung: 'Sie benennen das Gefühl und laden zum Erzählen ein. Ruhige Stimme und Abstand wirken deeskalierend.' },
          { id: 'b', text: 'Frau Hoffmann, ich bin da.', handlung: 'Sie treten einen Schritt zurück und warten einen Moment.', next: 'erzaehlt', delta: -10, einstufung: 'vertretbar', s: [2, 3, 1, 3, 2, 2],
            erklaerung: 'Raum geben und Präsenz zeigen beruhigt. Ihr Anliegen wird aber noch nicht aufgegriffen.' },
          { id: 'c', text: 'Die Tür ist abgeschlossen, Sie können hier nicht raus.', next: 'ende_eskaliert', delta: 15, einstufung: 'ungeeignet', s: [0, 1, 0, 0, 0, 2],
            erklaerung: 'Der Hinweis auf Einschränkung verstärkt das Gefühl, festgehalten zu werden, und damit Angst und Abwehr.' }
        ]
      },
      {
        id: 'wartet', sagt: ['Wann kommt er denn? Er ist schon so lange weg.'], wirkt: 'Sie schaut unruhig den Flur entlang.',
        antworten: [
          { id: 'a', text: 'Sie vermissen Ihren Mann. Wie war er denn so?', next: 'erzaehlt', delta: -15, einstufung: 'geeignet', s: [3, 3, 3, 3, 3, 3],
            erklaerung: 'Sie greifen das Gefühl der Sehnsucht auf und nutzen Biografie als Brücke.' },
          { id: 'b', text: 'Bestimmt gleich. Warten Sie hier.', next: 'aufgeregt', delta: 10, einstufung: 'ungeeignet', s: [0, 0, 0, 1, 0, 2],
            erklaerung: 'Die Notlüge wird fortgesetzt; die Unruhe wächst, weil niemand kommt.' }
        ]
      },
      {
        id: 'kaffee', sagt: ['Kaffee? Ich habe doch keine Zeit, die Kinder!'],
        antworten: [
          { id: 'a', text: 'Die Kinder sind Ihnen sehr wichtig. Was kochen Sie ihnen denn heute?', next: 'erzaehlt', delta: -15, einstufung: 'geeignet', s: [3, 3, 3, 3, 3, 3],
            erklaerung: 'Sie wechseln von Ablenkung zu Validierung und knüpfen an ihre Lebenswelt an.' },
          { id: 'b', text: 'Doch, doch, kommen Sie.', handlung: 'Sie nehmen ihren Arm und führen sie zum Tisch.', next: 'aufgeregt', delta: 15, einstufung: 'ungeeignet', s: [0, 0, 0, 0, 0, 2],
            erklaerung: 'Gegen ihren Willen geführt zu werden, wird als Übergriff erlebt und verstärkt die Abwehr.' }
        ]
      },
      {
        id: 'erzaehlt', sagt: ['Kartoffelpuffer mögen sie am liebsten. Mit Apfelmus. Der Kleine isst immer drei Stück.'], wirkt: 'Sie lächelt kurz.',
        antworten: [
          { id: 'a', text: 'Kartoffelpuffer mit Apfelmus – da haben Sie sicher oft in der Küche gestanden. Helfen Sie mir, in der Wohnküche den Tisch zu decken?', next: 'ende_gut', delta: -15, einstufung: 'geeignet', s: [3, 3, 3, 3, 3, 3],
            erklaerung: 'Biografiebezogen und sinnstiftend: Die Aufgabe greift ihren Antrieb (für andere sorgen) auf und gibt ihm einen Ort.' },
          { id: 'b', text: 'Drei Stück! Erzählen Sie – wie war das, wenn alle am Tisch saßen?', next: 'ende_gut', delta: -10, einstufung: 'geeignet', s: [3, 3, 3, 3, 3, 3],
            erklaerung: 'Ebenfalls geeignet: Eine offene „Wie“-Frage lädt zum Erinnern ein, ohne Gedächtnisleistung abzuprüfen.' },
          { id: 'c', text: 'Hm. Na gut, dann gehen wir jetzt zurück in Ihr Zimmer.', next: 'ende_ok', delta: 5, einstufung: 'ungeeignet', s: [1, 1, 0, 2, 1, 2],
            erklaerung: 'Die gerade entstandene Verbindung wird abrupt beendet; das Anliegen bleibt unverstanden.' }
        ]
      },
      { id: 'ende_gut', sagt: ['Ja, das kann ich.'], wirkt: 'Sie stellt die Handtasche ab und geht mit Ihnen in die Wohnküche.',
        ende: { ton: 'gut', titel: 'Verbindung hergestellt', text: 'Hinter dem Wunsch „nach Hause“ stand das Bedürfnis, gebraucht zu werden und für andere zu sorgen. Die validierende Haltung hat dieses Bedürfnis ernst genommen.' } },
      { id: 'ende_ok', sagt: [], wirkt: 'Sie lässt sich begleiten, bleibt aber unruhig.',
        ende: { ton: 'neutral', titel: 'Kurzfristig beruhigt', text: 'Die akute Situation ist vorbei, das Bedürfnis dahinter aber nicht erfüllt. Die Unruhe kann zurückkehren.' } },
      { id: 'ende_eskaliert', sagt: ['Hilfe! Lassen Sie mich raus!'],
        ende: { ton: 'kritisch', titel: 'Angst verstärkt', text: 'Die Situation ist eskaliert. Jetzt hilft: Abstand, Ruhe, keine Diskussion, ggf. eine vertraute Kollegin hinzuziehen. Freiheitsentziehende Maßnahmen sind keine Kommunikationsstrategie.' } }
    ])
  },
  /* ------------------------------------------------------------------ */
  {
    id: 'uebergabe', kurz: 'Konflikt bei der Übergabe', titel: 'Hastige Übergabe – Konflikt mit einer Kollegin',
    gegenueber: 'Jana, Pflegefachkraft im Frühdienst', rolleGegenueber: 'Kollegin',
    setting: 'Chirurgische Station, Übergabe vom Früh- an den Spätdienst. Sie übernehmen die Zimmer 1 bis 6.',
    ziel: 'Eine sichere Übergabe einfordern, ohne die Kollegin anzugreifen; Konflikt sachlich klären.',
    startAnspannung: 60, achse: ['entspannt', 'gereizt'], start: 'start', meta: meta(Q.who2007, Q.rosenberg, Q.glasl, Q.watzlawick),
    knoten: k([
      {
        id: 'start', sagt: ['Zimmer 1 bis 6, alles ruhig, nichts Besonderes. Ich muss los, mein Kind wartet in der Kita.'], wirkt: 'Sie hat die Jacke schon in der Hand.',
        antworten: [
          { id: 'a', text: 'Ich sehe, du hast es eilig. Zu zwei Patienten brauche ich trotzdem kurz Infos, damit ich sicher übernehmen kann – drei Minuten. Fangen wir mit Zimmer 3 an?', next: 'zimmer3', delta: -10, einstufung: 'geeignet', s: [3, 3, 2, 3, 3, 3],
            erklaerung: 'Sie würdigen ihre Lage, begründen Ihr Anliegen mit Patientensicherheit und machen es konkret und zeitlich begrenzt.' },
          { id: 'b', text: 'Schon wieder? Immer muss ich mir alles selbst zusammensuchen.', next: 'gereizt', delta: 20, einstufung: 'ungeeignet', s: [0, 1, 0, 0, 0, 2],
            erklaerung: 'Verallgemeinerungen wie „immer“ werden als Angriff gehört und lösen Verteidigung aus.' },
          { id: 'c', text: 'Okay, dann lese ich alles in der Dokumentation nach.', next: 'ende_luecke', delta: -5, einstufung: 'ungeeignet', s: [2, 0, 0, 2, 2, 1],
            erklaerung: 'Freundlich, aber eine unvollständige Übergabe ist ein bekanntes Sicherheitsrisiko. Nicht Dokumentiertes geht so verloren.' }
        ]
      },
      {
        id: 'gereizt', sagt: ['Na toll. Ich renne hier den ganzen Tag, und du kommst mit Vorwürfen.'], wirkt: 'Sie verschränkt die Arme.',
        antworten: [
          { id: 'a', text: 'Das war unfair formuliert, entschuldige. Mir geht es um die Sicherheit der Patienten: Ich brauche zwei Infos, dann kannst du los.', next: 'zimmer3', delta: -20, einstufung: 'geeignet', s: [3, 3, 2, 3, 3, 3],
            erklaerung: 'Eigenen Anteil anerkennen und das Anliegen auf die Sache zurückführen – das unterbricht die Eskalation.' },
          { id: 'b', text: 'Ich formuliere es anders: Ich mache mir Sorgen, weil ich Zimmer 3 nicht einschätzen kann. Hast du drei Minuten?', next: 'zimmer3', delta: -15, einstufung: 'geeignet', s: [3, 3, 2, 3, 3, 3],
            erklaerung: 'Ebenfalls geeignet: eine Ich-Botschaft im Sinne der Gewaltfreien Kommunikation – Gefühl, Anlass und konkrete Bitte.' },
          { id: 'c', text: 'Du bist aber auch immer so empfindlich.', next: 'ende_konflikt', delta: 15, einstufung: 'ungeeignet', s: [0, 0, 0, 0, 0, 2],
            erklaerung: 'Eine Du-Botschaft mit Etikett: Der Konflikt verlagert sich von der Sache auf die Person.' }
        ]
      },
      {
        id: 'zimmer3', sagt: ['Zimmer 3, Herr Yilmaz … stimmt, der hatte mittags 38,9 °C. Der Arzt weiß Bescheid, Blutkulturen sind abgenommen. Habe ich noch nicht dokumentiert.'],
        antworten: [
          { id: 'a', text: 'Danke, das ist wichtig. Gibt es Anordnungen, auf die ich achten muss? Und die Dokumentation brauchen wir noch – schaffst du das in zwei Minuten?', next: 'abschluss', delta: -10, einstufung: 'geeignet', s: [3, 3, 3, 3, 3, 3],
            erklaerung: 'Wertschätzend, sicherheitsorientiert und konkret: Sie klären ärztliche Anordnungen und bitten um die Dokumentation durch die Person, die gehandelt hat.' },
          { id: 'b', text: 'Das hättest du aber dokumentieren müssen.', next: 'abschluss', delta: 5, einstufung: 'vertretbar', s: [1, 2, 1, 1, 1, 3],
            erklaerung: 'Inhaltlich zutreffend – Dokumentation ist Pflicht. Als Vorwurf belastet es jedoch die Beziehung; eine konkrete Bitte wirkt besser.' },
          { id: 'c', text: 'Okay, ich schreibe das dann irgendwie mit rein.', next: 'abschluss', delta: -5, einstufung: 'ungeeignet', s: [2, 0, 1, 2, 2, 1],
            erklaerung: 'Gut gemeint, aber Beobachtungen und Maßnahmen dokumentiert, wer sie selbst erhoben bzw. durchgeführt hat. Übernommene Informationen nur als Übergabeinformation kennzeichnen.' }
        ]
      },
      {
        id: 'abschluss', sagt: ['Ja, mache ich schnell. Sorry, war echt ein chaotischer Tag.'],
        antworten: [
          { id: 'a', text: 'Kein Problem. Lass uns in der nächsten Teambesprechung ansprechen, dass Übergaben bei Zeitdruck zu knapp werden – vielleicht finden wir gemeinsam eine Lösung.', next: 'ende_gut', delta: -10, einstufung: 'geeignet', s: [3, 3, 2, 3, 3, 3],
            erklaerung: 'Sie verlagern das Thema von der Person auf die Struktur – konstruktives Konfliktmanagement.' },
          { id: 'b', text: 'Schon gut. Komm gut heim.', next: 'ende_ok', delta: -5, einstufung: 'vertretbar', s: [2, 2, 1, 2, 3, 3],
            erklaerung: 'Freundlicher Abschluss, der die Beziehung pflegt. Das strukturelle Problem bleibt aber unbearbeitet.' }
        ]
      },
      { id: 'ende_gut', sagt: ['Gute Idee. Danke dir.'],
        ende: { ton: 'gut', titel: 'Sicher übernommen', text: 'Die wichtige Information wurde übergeben, die Dokumentation ergänzt und das strukturelle Problem für das Team vorgemerkt.' } },
      { id: 'ende_ok', sagt: ['Danke, bis morgen.'],
        ende: { ton: 'neutral', titel: 'Übergabe ergänzt', text: 'Die Patientensicherheit ist gewahrt. Wiederkehrende Probleme bei Übergaben sollten trotzdem im Team besprochen werden.' } },
      { id: 'ende_luecke', sagt: ['Super, danke!'], wirkt: 'Sie ist schon zur Tür hinaus.',
        ende: { ton: 'kritisch', titel: 'Lücke in der Übergabe', text: 'Das Fieber von Herrn Yilmaz und die Blutkulturen sind nicht übergeben und nicht dokumentiert. Unvollständige Übergaben gelten als bekannte Fehlerquelle.' } },
      { id: 'ende_konflikt', sagt: ['Weißt du was? Lies es halt selbst nach.'], wirkt: 'Sie geht.',
        ende: { ton: 'kritisch', titel: 'Konflikt verhärtet', text: 'Der Konflikt hat sich auf die persönliche Ebene verschoben, wichtige Informationen fehlen. Ein klärendes Gespräch zu einem ruhigeren Zeitpunkt ist sinnvoll.' } }
    ])
  },
  /* ------------------------------------------------------------------ */
  {
    id: 'isbar-telefonat', kurz: 'ISBAR-Telefonat', titel: 'Nachts: ISBAR-Telefonat an den Bereitschaftsarzt',
    gegenueber: 'Dr. Neumann, Bereitschaftsdienst', rolleGegenueber: 'Arzt/Ärztin',
    setting: 'Viszeralchirurgie, 2:40 Uhr. Herr Peter Wagner (69) ist am ersten Tag nach einer Darmoperation. Sie haben ihn gerade eingeschätzt: Blutdruck 95/60 mmHg (um Mitternacht 130/80), Puls 118/min, Atemfrequenz 24/min, Temperatur 38,4 °C, neu zeitlich desorientiert. Sie rufen an.',
    ziel: 'Strukturiert nach ISBAR berichten, die eigene pflegerische Einschätzung klar benennen und ärztliche Anordnungen sicher übernehmen.',
    startAnspannung: 50, achse: ['geduldig', 'ungeduldig'], start: 'start', meta: meta(Q.who2007, Q.leonard, Q.pflbg),
    knoten: k([
      {
        id: 'start', sagt: ['Neumann, Bereitschaft. Was gibt’s?'], wirkt: 'Die Stimme klingt müde.',
        antworten: [
          { id: 'a', text: 'Hier ist Berger, Pflegefachkraft Station 3A. Ich rufe an wegen Herrn Wagner, 69 Jahre, Zimmer 8, erster Tag nach Darmoperation. Sein Zustand hat sich in der letzten Stunde verschlechtert.', next: 'situation', delta: -10, einstufung: 'geeignet', s: [2, 3, 2, 3, 3, 3],
            erklaerung: 'Identifikation von Person, Station und Patient, dazu der Anlass in einem Satz – genau so beginnt ISBAR.' },
          { id: 'b', text: 'Ja, hallo, also dem Herrn Wagner geht’s irgendwie nicht so gut, glaube ich.', next: 'unklar', delta: 15, einstufung: 'ungeeignet', s: [1, 1, 1, 1, 1, 0],
            erklaerung: 'Ohne Identifikation und mit vagen Worten kann das Gegenüber die Dringlichkeit nicht einschätzen.' },
          { id: 'c', text: 'Ich glaube, Herr Wagner hat eine Sepsis. Er braucht sofort Antibiotika.', next: 'unklar', delta: 10, einstufung: 'ungeeignet', s: [1, 0, 1, 1, 1, 1],
            erklaerung: 'Eine Sorge zu äußern ist richtig – aber Diagnose und Antibiotikagabe sind ärztliche Entscheidungen. Ohne Identifikation und Messwerte bleibt der Anruf zudem unklar. Besser: Beobachtungen nennen und die Sorge als Einschätzung formulieren.' }
        ]
      },
      {
        id: 'unklar', sagt: ['Moment. Wer ist da? Welcher Patient? Was genau ist los?'], wirkt: 'Hörbar gereizt.',
        antworten: [
          { id: 'a', text: 'Entschuldigung, noch einmal strukturiert: Berger, Pflegefachkraft Station 3A. Es geht um Herrn Wagner, 69, Zimmer 8, erster Tag nach Darmoperation.', next: 'situation', delta: -15, einstufung: 'geeignet', s: [2, 3, 2, 3, 3, 3],
            erklaerung: 'Neu ansetzen ist professionell. Die Struktur gibt Ihnen auch unter Druck Sicherheit.' },
          { id: 'b', text: 'Wagner. Zimmer 8. Dem geht’s schlecht.', next: 'situation', delta: 5, einstufung: 'vertretbar', s: [1, 2, 1, 1, 1, 2],
            erklaerung: 'Immerhin wird der Patient genannt; die eigene Identifikation und der Kontext (OP, Station) fehlen aber.' }
        ]
      },
      {
        id: 'situation', sagt: ['Okay. Was ist los?'],
        antworten: [
          { id: 'a', text: 'Seit etwa einer Stunde: Blutdruck von 130/80 auf 95/60 gefallen, Puls 118, Atemfrequenz 24, Temperatur 38,4 Grad. Er ist neu zeitlich desorientiert.', next: 'hintergrund', delta: -5, einstufung: 'geeignet', s: [2, 3, 2, 3, 2, 3],
            erklaerung: 'Situation mit konkreten Messwerten und Verlauf – präzise und schnell erfassbar.' },
          { id: 'b', text: 'Er hat einen niedrigen Blutdruck und ist irgendwie komisch.', next: 'nachfrage', delta: 10, einstufung: 'ungeeignet', s: [1, 1, 1, 1, 1, 0],
            erklaerung: '„Niedrig“ und „komisch“ lassen offen, wie ernst die Lage ist. Messwerte und konkrete Beobachtungen sind nötig.' }
        ]
      },
      {
        id: 'nachfrage', sagt: ['Wie niedrig? Und was heißt komisch?'],
        antworten: [
          { id: 'a', text: '95 zu 60, um Mitternacht waren es 130 zu 80. Puls 118, Atemfrequenz 24, Temperatur 38,4. Er weiß nicht mehr, welcher Tag ist – das ist neu.', next: 'hintergrund', delta: -10, einstufung: 'geeignet', s: [2, 3, 2, 3, 2, 3],
            erklaerung: 'Jetzt präzise: Werte mit Vergleich und eine konkret beschriebene Veränderung statt einer Bewertung wie „komisch“.' }
        ]
      },
      {
        id: 'hintergrund', sagt: ['Hm. Und sonst?'],
        antworten: [
          { id: 'a', text: 'Hintergrund: Operation gestern, bekannt sind Diabetes Typ 2 und Bluthochdruck. Bis 1 Uhr waren die Werte stabil. Die letzte Schmerzmedikation laut Anordnung um 22 Uhr.', next: 'einschaetzung', delta: -5, einstufung: 'geeignet', s: [2, 3, 2, 3, 2, 3],
            erklaerung: 'Relevante Vorgeschichte, Verlauf und Medikation – kurz und auf das Problem bezogen.' },
          { id: 'b', text: 'Steht alles in der Akte.', next: 'einschaetzung', delta: 15, einstufung: 'ungeeignet', s: [0, 1, 0, 0, 1, 0],
            erklaerung: 'Nachts am Telefon hat das Gegenüber die Akte oft nicht vor sich. Hintergrund aktiv zu nennen gehört zur Übergabe.' }
        ]
      },
      {
        id: 'einschaetzung', sagt: ['Und wie schätzen Sie ihn ein?'],
        antworten: [
          { id: 'a', text: 'Ich mache mir ernsthafte Sorgen. Er hat sich in kurzer Zeit deutlich verschlechtert – ich halte ihn für instabil.', next: 'anforderung', delta: -10, einstufung: 'geeignet', s: [3, 3, 2, 3, 3, 3],
            erklaerung: 'Klare pflegerische Einschätzung ohne Diagnose. Genau diese Bewertung braucht die Ärztin oder der Arzt, um die Dringlichkeit einzuordnen.' },
          { id: 'b', text: 'Ich mache mir Sorgen, dass sich eine Infektion entwickelt. Er wirkt deutlich kränker als vor zwei Stunden.', next: 'anforderung', delta: -5, einstufung: 'geeignet', s: [3, 3, 2, 3, 3, 3],
            erklaerung: 'Ebenfalls geeignet: Ein Verdacht darf als Sorge geäußert werden, wenn er auf Beobachtungen beruht. Die Diagnose stellt der Arzt.' },
          { id: 'c', text: 'Das kann ich nicht beurteilen, ich bin ja kein Arzt.', next: 'anforderung', delta: 5, einstufung: 'ungeeignet', s: [1, 1, 1, 1, 1, 1],
            erklaerung: 'Die pflegerische Einschätzung ist keine Diagnose, sondern eine Kernkompetenz der Pflege. Sie zurückzuhalten, nimmt dem Gegenüber eine wichtige Information.' }
        ]
      },
      {
        id: 'anforderung', sagt: ['Was brauchen Sie von mir?'],
        antworten: [
          { id: 'a', text: 'Bitte kommen Sie in den nächsten 15 Minuten und sehen ihn sich an. Gibt es bis dahin Anordnungen von Ihnen?', next: 'rueckmeldung', delta: -10, einstufung: 'geeignet', s: [2, 3, 2, 3, 3, 3],
            erklaerung: 'Konkrete Bitte mit Zeitrahmen und die Frage nach Anordnungen – Verantwortung bleibt klar verteilt.' },
          { id: 'b', text: 'Sollen wir bis zu Ihrem Eintreffen schon etwas vorbereiten oder geben?', next: 'rueckmeldung', delta: -5, einstufung: 'vertretbar', s: [2, 3, 2, 2, 2, 2],
            erklaerung: 'Nach Anordnungen zu fragen ist korrekt. Es fehlt aber die ausdrückliche Bitte, den Patienten zeitnah selbst zu sehen.' },
          { id: 'c', text: 'Vielleicht können Sie ihn sich morgen bei der Visite mal anschauen.', next: 'ende_risiko', delta: -5, einstufung: 'ungeeignet', s: [1, 0, 1, 2, 1, 1],
            erklaerung: 'Die Bitte widerspricht Ihrer eigenen Einschätzung. Bei einer akuten Verschlechterung gehört eine klare, dringliche Anforderung dazu.' }
        ]
      },
      {
        id: 'rueckmeldung', sagt: ['Ich komme in zehn Minuten. Bis dahin Vitalzeichen alle 15 Minuten, Blutzucker jetzt messen, und schließen Sie 500 ml Vollelektrolytlösung intravenös an.'],
        antworten: [
          { id: 'a', text: 'Ich wiederhole: Sie kommen in zehn Minuten. Vitalzeichen alle 15 Minuten, Blutzucker jetzt, 500 ml Vollelektrolytlösung i. v. Ich dokumentiere die Anordnung mit Uhrzeit und Ihrem Namen.', next: 'ende_gut', delta: -10, einstufung: 'geeignet', s: [2, 3, 3, 3, 3, 3],
            erklaerung: 'Read-back: Mündliche Anordnungen werden wiederholt, bestätigt und dokumentiert. Das beugt Hör- und Übertragungsfehlern vor.' },
          { id: 'b', text: 'Okay, bis gleich.', next: 'ende_ok', delta: 0, einstufung: 'ungeeignet', s: [1, 1, 1, 2, 2, 1],
            erklaerung: 'Ohne Wiederholung der Anordnung bleiben Missverständnisse unentdeckt – gerade bei Medikamenten und Mengen ein Risiko.' }
        ]
      },
      { id: 'ende_gut', sagt: ['Richtig so. Bis gleich.'],
        ende: { ton: 'gut', titel: 'Sicher kommuniziert', text: 'Strukturierter Bericht, klare Einschätzung, konkrete Anforderung und Read-back: Der Arzt kann die Dringlichkeit richtig einordnen, die Anordnungen sind gesichert.' } },
      { id: 'ende_ok', sagt: ['Bis gleich.'],
        ende: { ton: 'neutral', titel: 'Hilfe kommt – Anordnung ungesichert', text: 'Der Arzt kommt, aber die mündliche Anordnung wurde nicht wiederholt. Bei Medikamenten und Mengen sollte immer ein Read-back erfolgen.' } },
      { id: 'ende_risiko', sagt: ['Gut, dann morgen bei der Visite.'],
        ende: { ton: 'kritisch', titel: 'Verschlechterung nicht vermittelt', text: 'Trotz deutlicher Warnzeichen wurde keine dringliche Beurteilung angefordert. Wenn Sie in Sorge sind, sagen Sie es klar – und eskalieren Sie bei Bedarf nach den Regeln Ihrer Einrichtung.' } }
    ])
  }
]

/** Ergebnis eines Durchlaufs: Mittelwert je Dimension (0–1) */
export function auswerten(gewaehlt: Antwort[]): number[] {
  if (!gewaehlt.length) return DIMENSIONEN.map(() => 0)
  return DIMENSIONEN.map((_, i) => gewaehlt.reduce((a, x) => a + x.s[i], 0) / (3 * gewaehlt.length))
}
