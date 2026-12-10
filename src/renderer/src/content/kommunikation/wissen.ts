// Wissenskarten: kompakt, visuell, jeweils mit einer Check-Frage. Eigene Formulierungen.
import type { ContentMeta } from '../../../../shared/content'
import { Q, meta } from './quellen'

export type KartenForm = 'fluss' | 'eisberg' | 'zonen' | 'trias' | 'stufen' | 'raster'

export interface Wissenskarte {
  id: string
  titel: string
  /** Ein Satz – der Kern */
  kern: string
  form: KartenForm
  elemente: { label: string; text: string }[]
  merke?: string
  check: { frage: string; optionen: string[]; richtig: number; erklaerung: string }
  meta: ContentMeta
}

export const WISSENSKARTEN: Wissenskarte[] = [
  {
    id: 'sender-empfaenger', titel: 'Sender-Empfänger-Modell', form: 'fluss', meta: meta(Q.shannon, Q.schulzVonThun),
    kern: 'Eine Nachricht wird verschlüsselt, übertragen und entschlüsselt. Verständigung gelingt, wenn beide denselben Code teilen und Rückmeldung möglich ist.',
    elemente: [
      { label: 'Sender', text: 'verschlüsselt den Gedanken in Zeichen' },
      { label: 'Nachricht', text: 'Worte, Stimme, Körpersprache über einen Kanal' },
      { label: 'Empfänger', text: 'entschlüsselt und deutet' },
      { label: 'Rückmeldung', text: 'zeigt, was angekommen ist' }
    ],
    merke: 'Ursprünglich ein technisches Modell der Signalübertragung; in der Pflege dient es als Grundbild. Störungen (Lärm, Schwerhörigkeit, Fachsprache) können an jeder Stelle auftreten.',
    check: { frage: 'Eine schwerhörige Patientin versteht eine Erklärung nicht, weil im Flur laut geredet wird. Wo liegt die Störung im Modell?', optionen: ['Im Übertragungskanal', 'In der Rückmeldung', 'Im Code des Senders', 'Es gibt keine Störung'], richtig: 0,
      erklaerung: 'Lärm stört den Kanal. Abhilfe: Tür schließen, Blickkontakt, langsam und deutlich sprechen, nachfragen.' }
  },
  {
    id: 'eisberg', titel: 'Eisbergmodell', form: 'eisberg', meta: meta(Q.freud, Q.watzlawick),
    kern: 'Nur ein kleiner Teil einer Mitteilung ist sichtbar. Darunter liegen Gefühle, Bedürfnisse, Erfahrungen und Werte, die das Gespräch stark prägen.',
    elemente: [
      { label: 'Sichtbar', text: 'Worte, Fakten, Sachinhalte' },
      { label: 'Unter der Oberfläche', text: 'Gefühle, Bedürfnisse, Erfahrungen, Werte, Beziehung' }
    ],
    merke: 'Das Eisbergmodell ist ein Lehrbild. Häufig genannte Prozentangaben (etwa 20 : 80) sind nicht empirisch belegt.',
    check: { frage: 'Ein Bewohner sagt: „Das Essen hier schmeckt nicht.“ Was könnte unter der Oberfläche liegen?', optionen: ['Nur der Geschmack des Essens', 'Möglicherweise Heimweh, Kontrollverlust oder Traurigkeit', 'Eine Unverträglichkeit, die man sofort ärztlich abklären muss', 'Nichts – es ist eine reine Sachaussage'], richtig: 1,
      erklaerung: 'Die Sachaussage kann ernst gemeint sein, aber oft lohnt der Blick auf das, was darunter liegt – behutsam nachfragen.' }
  },
  {
    id: 'gfk', titel: 'Gewaltfreie Kommunikation', form: 'fluss', meta: meta(Q.rosenberg),
    kern: 'Marshall B. Rosenberg beschreibt vier Schritte, um Anliegen ohne Vorwurf auszudrücken und anderen empathisch zuzuhören.',
    elemente: [
      { label: 'Beobachtung', text: 'Was genau sehe oder höre ich – ohne Bewertung?' },
      { label: 'Gefühl', text: 'Wie geht es mir damit?' },
      { label: 'Bedürfnis', text: 'Was brauche ich, was ist mir wichtig?' },
      { label: 'Bitte', text: 'Konkret, erfüllbar, als Bitte statt Forderung' }
    ],
    merke: 'Beispiel: „Ich sehe, dass der Verbandwagen leer ist (B). Ich bin unruhig (G), weil mir ein sicherer Ablauf wichtig ist (Bd). Kannst du ihn bis zehn Uhr auffüllen? (Bi)“',
    check: { frage: 'Welche Aussage ist eine Beobachtung ohne Bewertung?', optionen: ['„Sie trinken nie genug.“', '„Bis jetzt sind heute 400 ml eingetragen.“', '„Sie sind unvernünftig.“', '„Sie könnten sich mehr Mühe geben.“'], richtig: 1,
      erklaerung: 'Eine Beobachtung beschreibt konkret und überprüfbar. „Nie“, „immer“ und Eigenschaftswörter sind Bewertungen.' }
  },
  {
    id: 'rogers', titel: 'Personenzentrierte Gesprächsführung', form: 'trias', meta: meta(Q.rogers1951, Q.rogers1957),
    kern: 'Carl R. Rogers beschreibt drei Grundhaltungen, die hilfreiche Beziehungen kennzeichnen.',
    elemente: [
      { label: 'Empathie', text: 'die Welt des anderen verstehen wollen und das Verstandene mitteilen' },
      { label: 'Kongruenz', text: 'echt sein: Inneres und Äußeres stimmen überein' },
      { label: 'Akzeptanz', text: 'bedingungslose Wertschätzung der Person' }
    ],
    merke: 'Akzeptanz gilt der Person, nicht jedem Verhalten.',
    check: { frage: 'Eine Pflegekraft ist sichtlich genervt, lächelt gezwungen und sagt „Alles gut“. Welche Grundhaltung fehlt?', optionen: ['Empathie', 'Kongruenz', 'Akzeptanz', 'Keine'], richtig: 1,
      erklaerung: 'Wort und Ausdruck widersprechen sich – das Gegenüber spürt die Unstimmigkeit.' }
  },
  {
    id: 'aktives-zuhoeren', titel: 'Aktives Zuhören', form: 'fluss', meta: meta(Q.rogersFarson, Q.rogers1951),
    kern: 'Zuhören ist eine Tätigkeit: Aufmerksamkeit zeigen, Gehörtes zurückmelden und Gefühle ansprechen.',
    elemente: [
      { label: 'Zuwenden', text: 'Blickkontakt, Körperhaltung, Pausen aushalten' },
      { label: 'Paraphrasieren', text: 'Inhalt mit eigenen Worten wiedergeben' },
      { label: 'Verbalisieren', text: 'vermutetes Gefühl benennen' },
      { label: 'Nachfragen', text: 'offene Fragen, zusammenfassen' }
    ],
    check: { frage: 'Patient: „Ich weiß nicht, ob ich das zu Hause schaffe.“ Welche Antwort verbalisiert ein Gefühl?', optionen: ['„Das wird schon.“', '„Sie sind unsicher, wie es zu Hause weitergeht.“', '„Warum denken Sie das?“', '„Der Sozialdienst kümmert sich darum.“'], richtig: 1,
      erklaerung: 'Das vermutete Gefühl (Unsicherheit) wird benannt. „Warum“-Fragen wirken oft rechtfertigend.' }
  },
  {
    id: 'kanaele', titel: 'Verbal · nonverbal · paraverbal', form: 'trias', meta: meta(Q.watzlawick, Q.icare),
    kern: 'Wir sprechen nie nur mit Worten. Stimme und Körper tragen mit, wie eine Botschaft ankommt.',
    elemente: [
      { label: 'Verbal', text: 'Worte, Inhalte, Satzbau' },
      { label: 'Paraverbal', text: 'Lautstärke, Tempo, Tonfall, Pausen' },
      { label: 'Nonverbal', text: 'Mimik, Gestik, Haltung, Blick, Berührung' }
    ],
    merke: 'Passen die Ebenen nicht zusammen, wirkt die Botschaft unstimmig (vgl. Watzlawick, digitale und analoge Kommunikation).',
    check: { frage: 'Lautstärke, Sprechtempo und Tonfall gehören zur …', optionen: ['verbalen Kommunikation', 'paraverbalen Kommunikation', 'nonverbalen Kommunikation', 'schriftlichen Kommunikation'], richtig: 1,
      erklaerung: 'Paraverbal ist alles, was die Stimme jenseits der Worte transportiert.' }
  },
  {
    id: 'naehe-distanz', titel: 'Nähe und Distanz', form: 'zonen', meta: meta(Q.hall, Q.peplau, Q.icare),
    kern: 'Menschen erleben Abstand in Zonen. Pflege berührt oft die intime Zone – das braucht Ankündigung, Erklärung und Einverständnis.',
    elemente: [
      { label: 'Intim', text: 'bis ca. 45 cm' },
      { label: 'Persönlich', text: 'ca. 45 cm – 1,2 m' },
      { label: 'Sozial', text: 'ca. 1,2 – 3,6 m' },
      { label: 'Öffentlich', text: 'darüber' }
    ],
    merke: 'Die Abstände nach E. T. Hall sind Richtwerte und kulturell wie individuell verschieden. Professionelle Nähe heißt: zugewandt, aber nicht vereinnahmend.',
    check: { frage: 'Was hilft, wenn eine Pflegehandlung die intime Zone berührt?', optionen: ['Zügig und ohne Worte arbeiten', 'Handlung ankündigen, erklären und Einverständnis einholen', 'Den Blickkontakt konsequent vermeiden', 'Angehörige bitten, das zu übernehmen'], richtig: 1,
      erklaerung: 'Ankündigen und Erklären gibt Kontrolle zurück und schützt die Würde.' }
  },
  {
    id: 'beziehung', titel: 'Professionelle Beziehungsgestaltung', form: 'stufen', meta: meta(Q.peplau, Q.dnqpDemenz),
    kern: 'Hildegard Peplau beschreibt die Pflegebeziehung als Prozess mit Phasen. Die Beziehung ist zielgerichtet, zeitlich begrenzt und an den Bedürfnissen der gepflegten Person orientiert.',
    elemente: [
      { label: 'Orientierung', text: 'kennenlernen, Problem und Erwartungen klären' },
      { label: 'Identifikation', text: 'Vertrauen; die Person erkennt, wer helfen kann' },
      { label: 'Nutzung', text: 'Angebote werden aktiv genutzt' },
      { label: 'Ablösung', text: 'Ziele erreicht, Beziehung wird beendet' }
    ],
    merke: 'Professionell heißt: Verantwortung für die Gestaltung der Beziehung liegt bei der Pflegefachperson.',
    check: { frage: 'In welcher Phase lernen sich Patientin und Pflegefachperson kennen und klären das Problem?', optionen: ['Orientierung', 'Identifikation', 'Nutzung', 'Ablösung'], richtig: 0,
      erklaerung: 'Die Orientierungsphase steht am Anfang jeder Pflegebeziehung.' }
  },
  {
    id: 'konflikt', titel: 'Konfliktmanagement', form: 'stufen', meta: meta(Q.glasl, Q.rosenberg),
    kern: 'Friedrich Glasl beschreibt neun Eskalationsstufen in drei Hauptphasen. Je früher ein Konflikt angesprochen wird, desto eher ist eine gemeinsame Lösung möglich.',
    elemente: [
      { label: 'Win-win (1–3)', text: 'Verhärtung, Debatte, Taten statt Worte' },
      { label: 'Win-lose (4–6)', text: 'Koalitionen, Gesichtsverlust, Drohstrategien' },
      { label: 'Lose-lose (7–9)', text: 'Schädigung des Gegners bis zur gemeinsamen Niederlage' }
    ],
    merke: 'Hilfreich: früh ansprechen, Sache und Person trennen, Ich-Botschaften, Interessen statt Positionen klären, bei Bedarf Moderation hinzuziehen.',
    check: { frage: 'Was kennzeichnet die erste Hauptphase (Stufen 1–3)?', optionen: ['Beide Seiten können noch gemeinsam eine Lösung finden', 'Es geht nur noch darum, dem anderen zu schaden', 'Die Beteiligten suchen Verbündete gegen die andere Seite', 'Drohungen bestimmen das Gespräch'], richtig: 0,
      erklaerung: 'In der Win-win-Phase ist eine Einigung aus eigener Kraft meist noch möglich.' }
  },
  {
    id: 'deeskalation', titel: 'Deeskalation', form: 'raster', meta: meta(Q.nice, Q.dgppn),
    kern: 'Verbale und nonverbale Deeskalation hat Vorrang vor Zwang. Ziel ist, Spannung zu senken und alle Beteiligten zu schützen.',
    elemente: [
      { label: 'Sicherheit', text: 'Abstand halten, Fluchtweg frei, Hilfe holen' },
      { label: 'Ruhe', text: 'ruhige, tiefe Stimme, langsames Tempo' },
      { label: 'Anerkennen', text: 'Anliegen und Gefühl ernst nehmen' },
      { label: 'Klarheit', text: 'kurze Sätze, eine Information pro Satz' },
      { label: 'Wahlmöglichkeit', text: 'Optionen anbieten statt Befehle' },
      { label: 'Nachbereitung', text: 'Nachbesprechung, Dokumentation' }
    ],
    check: { frage: 'Was gehört NICHT zur verbalen Deeskalation?', optionen: ['Wahlmöglichkeiten anbieten', 'Mit lauter Stimme drohen', 'Das Anliegen anerkennen', 'Kurze, klare Sätze verwenden'], richtig: 1,
      erklaerung: 'Drohungen erhöhen die Anspannung. Grenzen werden ruhig und klar benannt.' }
  },
  {
    id: 'angehoerige', titel: 'Gespräche mit Angehörigen', form: 'raster', meta: meta(Q.stgb203, Q.pflbg, Q.icare),
    kern: 'Angehörige sind Ressource und selbst Betroffene. Gute Gespräche verbinden Zuwendung mit klaren Rollen und Schweigepflicht.',
    elemente: [
      { label: 'Schweigepflicht', text: 'Auskunft nur mit Einwilligung der gepflegten Person' },
      { label: 'Rolle', text: 'Pflegerisches erklären, ärztliche Befunde vom ärztlichen Dienst' },
      { label: 'Zuwendung', text: 'Sorge und Ärger anerkennen' },
      { label: 'Einbeziehen', text: 'Wissen über die Person nutzen' },
      { label: 'Verbindlichkeit', text: 'konkrete Vereinbarungen, Rückmeldung' }
    ],
    check: { frage: 'Ein Nachbar fragt telefonisch nach dem Zustand einer Patientin. Was ist richtig?', optionen: ['Kurz Auskunft geben, er meint es gut', 'Ohne Einwilligung der Patientin keine Auskunft geben – freundlich erklären', 'Die Diagnose nennen, aber keine Details', 'Ihn an die Ärztin verweisen, die darf alles sagen'], richtig: 1,
      erklaerung: 'Die Schweigepflicht gilt für Pflegende wie für Ärztinnen. Auskunft setzt die Einwilligung der Patientin voraus.' }
  },
  {
    id: 'demenz', titel: 'Kommunikation bei Demenz', form: 'raster', meta: meta(Q.feil, Q.kitwood, Q.dnqpDemenz),
    kern: 'Die Erlebenswelt des Menschen mit Demenz ist für ihn gültig. Validation und person-zentrierte Pflege stellen Gefühle und Personsein in den Mittelpunkt.',
    elemente: [
      { label: 'Validieren', text: 'Gefühle ernst nehmen, nicht korrigieren' },
      { label: 'Ansprechen', text: 'von vorn, auf Augenhöhe, mit Namen' },
      { label: 'Einfach', text: 'kurze Sätze, eine Frage zur Zeit' },
      { label: 'Fragen', text: 'wer, was, wie, wo – „warum“ eher vermeiden' },
      { label: 'Biografie', text: 'Vertrautes als Brücke nutzen' },
      { label: 'Nonverbal', text: 'Stimme, Berührung, Mimik tragen die Beziehung' }
    ],
    check: { frage: 'Ein Bewohner sucht seine verstorbene Mutter. Welche Reaktion entspricht einer validierenden Haltung?', optionen: ['„Ihre Mutter ist doch schon lange tot.“', '„Sie vermissen Ihre Mutter. Wie war sie?“', '„Die kommt gleich.“', '„Jetzt ist erst einmal Essenszeit.“'], richtig: 1,
      erklaerung: 'Das Gefühl (Sehnsucht) wird anerkannt; die Erinnerung wird zur Brücke.' }
  },
  {
    id: 'psychiatrie', titel: 'Psychiatrische Situationen', form: 'raster', meta: meta(Q.dgppn, Q.nice, Q.dazzi, Q.peplau),
    kern: 'Beziehung, Klarheit und Verlässlichkeit stehen im Vordergrund. Belastende Themen werden offen, ruhig und ohne Bewertung angesprochen.',
    elemente: [
      { label: 'Wahninhalte', text: 'weder bestätigen noch ausreden; eigene Sicht benennen' },
      { label: 'Suizidalität', text: 'direkt und offen nachfragen und Team bzw. ärztlichen Dienst einbeziehen' },
      { label: 'Rahmen', text: 'reizarm, ruhig, transparent' },
      { label: 'Verlässlichkeit', text: 'Zusagen einhalten, Absprachen klar halten' },
      { label: 'Deeskalation', text: 'hat Vorrang vor Zwangsmaßnahmen' }
    ],
    merke: 'Nach heutigem Forschungsstand erhöht direktes Nachfragen nach Suizidgedanken das Risiko nicht.',
    check: { frage: 'Eine Patientin sagt, sie werde über den Fernseher überwacht. Was ist angemessen?', optionen: ['„Das ist Unsinn, Fernseher können das nicht.“', '„Ja, das kann gut sein.“', '„Ich merke, dass Sie das sehr beunruhigt. Ich selbst erlebe es anders – und ich bin für Sie da.“', 'Das Thema ignorieren'], richtig: 2,
      erklaerung: 'Gefühl anerkennen, eigene Wahrnehmung ehrlich benennen, Beziehung anbieten – ohne Diskussion über den Inhalt.' }
  },
  {
    id: 'interprofessionell', titel: 'Interprofessionelle Kommunikation', form: 'raster', meta: meta(Q.who2010, Q.who2007, Q.leonard, Q.pflbg),
    kern: 'Sichere Versorgung braucht klare Rollen und eine gemeinsame Struktur – besonders bei Übergaben und Anordnungen.',
    elemente: [
      { label: 'Struktur', text: 'ISBAR für Übergaben und Telefonate' },
      { label: 'Read-back', text: 'Anordnungen wiederholen und bestätigen lassen' },
      { label: 'Rollenklarheit', text: 'Pflegeprozess: Pflege; Diagnose und Anordnung: ärztlich' },
      { label: 'Speak up', text: 'Bedenken klar aussprechen – unabhängig von Hierarchie' },
      { label: 'Respekt', text: 'jede Profession bringt eigene Expertise ein' }
    ],
    check: { frage: 'Was versteht man unter Read-back?', optionen: ['Die Akte noch einmal lesen', 'Eine mündliche Anordnung wiederholen und vom Gegenüber bestätigen lassen', 'Die Übergabe vorlesen', 'Den Arztbrief zurückschicken'], richtig: 1,
      erklaerung: 'Read-back schließt den Kommunikationskreis und deckt Missverständnisse auf.' }
  }
]
