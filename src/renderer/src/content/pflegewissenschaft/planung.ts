// Pflegeplanungs-Trainer: fiktive Anamnesen mit Bausteinen, Schlüsselbegriffen und Musterlösung.
// Alle Personen und Verläufe sind frei erfunden. Keine Therapie- oder Dosierungsempfehlungen.
import type { ContentMeta } from '../../../../shared/content'
import { Q, meta } from './quellen'

export interface Baustein { text: string; richtig: boolean; warum?: string }
/** Schlüsselbegriff mit Wortstämmen/Synonymen für den groben Freitextabgleich */
export interface Schluessel { label: string; stamm: string[] }

export interface PlanungsFall {
  id: string
  name: string
  alter: number
  setting: string
  kurz: string
  anamnese: string[]
  fakten: { label: string; wert: string }[]
  /** Schritt 1: Welche Pflegeprobleme lassen sich aus der Anamnese ableiten? */
  probleme: { id: string; text: string; relevant: boolean; warum: string }[]
  /** Schritt 2: Hauptproblem nach PESR */
  hauptproblem: string
  pesr: { P: Baustein[]; E: Baustein[]; S: Baustein[]; R: Baustein[] }
  pesrSchluessel: Schluessel[]
  pesrMuster: string
  /** Schritt 3: Ressourcen erkennen */
  ressourcen: { text: string; ist: boolean; warum: string }[]
  /** Schritt 4: Ziel */
  ziele: { text: string; smart: boolean; warum: string }[]
  zielSchluessel: Schluessel[]
  zielMuster: string
  /** Schritt 5: Maßnahmen */
  massnahmen: { text: string; geeignet: boolean; warum: string }[]
  erwartung: string[]
  meta: ContentMeta
}

const basis = [Q.fiechterMeier, Q.gordon, Q.doran, Q.icare]

export const PLANUNGSFAELLE: PlanungsFall[] = [
  {
    id: 'sommer', name: 'Frau Hildegard Sommer', alter: 84, setting: 'Unfallchirurgie, 3. postoperativer Tag', meta: meta(...basis, Q.krohwinkel),
    kurz: 'Hüftprothese nach Sturz – Mobilität und Sicherheit',
    anamnese: [
      'Frau Sommer ist zu Hause im Bad gestürzt und hat sich eine Schenkelhalsfraktur rechts zugezogen. Sie wurde mit einer Hüftprothese versorgt; laut ärztlicher Anordnung darf sie das Bein voll belasten.',
      'Beim ersten Aufstehen mit der Physiotherapie war ihr schwindelig, sie hielt sich verkrampft am Gehwagen fest. Sie sagt: „Ich trau mich nicht, ich falle bestimmt wieder.“ Bei Bewegung gibt sie Schmerzen von 6 auf der Skala von 0 bis 10 an, in Ruhe 2.',
      'Sie lebt allein in einer Wohnung im 1. Stock, ihre Tochter wohnt im selben Ort und besucht sie täglich. Sie trägt eine Brille, die zu Hause liegt. Nachts ist sie gelegentlich verwirrt und muss zweimal zur Toilette.',
      'Frau Sommer ist geistig rege, löst gern Kreuzworträtsel und möchte unbedingt wieder nach Hause: „Mein Kater wartet doch.“'
    ],
    fakten: [{ label: 'RR', wert: '112/68 mmHg im Liegen' }, { label: 'Puls', wert: '82/min' }, { label: 'Schmerz', wert: 'NRS 6 bei Bewegung, 2 in Ruhe' }, { label: 'Belastung', wert: 'Vollbelastung erlaubt (Anordnung)' }],
    probleme: [
      { id: 'mob', text: 'Beeinträchtigte Gehfähigkeit', relevant: true, warum: 'Unsicheres Gehen mit Gehwagen, Angst und Schmerz nach Hüftoperation.' },
      { id: 'sturz', text: 'Erhöhtes Sturzrisiko', relevant: true, warum: 'Sturz in der Vorgeschichte, Schwindel, Sehhilfe fehlt, nächtliche Toilettengänge und zeitweilige Verwirrtheit.' },
      { id: 'schmerz', text: 'Akute Schmerzen bei Bewegung', relevant: true, warum: 'NRS 6 bei Bewegung – schränkt die Mobilisation ein.' },
      { id: 'angst', text: 'Angst vor einem erneuten Sturz', relevant: true, warum: 'Wörtliche Aussage, verkrampfte Haltung.' },
      { id: 'ernaehrung', text: 'Mangelernährung', relevant: false, warum: 'Die Anamnese enthält keine Hinweise auf Gewichtsverlust oder geringe Nahrungsaufnahme – nicht ohne Assessment annehmen.' },
      { id: 'kommunikation', text: 'Beeinträchtigte verbale Kommunikation', relevant: false, warum: 'Frau Sommer äußert sich klar und ist geistig rege.' }
    ],
    hauptproblem: 'Beeinträchtigte Gehfähigkeit',
    pesr: {
      P: [
        { text: 'Beeinträchtigte Gehfähigkeit', richtig: true },
        { text: 'Bettlägerigkeit', richtig: false, warum: 'Sie kann mit Unterstützung aufstehen und gehen.' },
        { text: 'Pflegeaufwand hoch', richtig: false, warum: 'Beschreibt die Pflegenden, nicht das Problem der Person.' }
      ],
      E: [
        { text: 'Schmerzen im rechten Hüftbereich nach Operation', richtig: true },
        { text: 'Angst vor erneutem Sturz', richtig: true },
        { text: 'Schwindel beim Aufstehen', richtig: true },
        { text: 'Patientin ist unmotiviert', richtig: false, warum: 'Wertung ohne Beleg – sie möchte nach Hause, ist also motiviert.' }
      ],
      S: [
        { text: 'Unsicheres Gangbild, hält sich verkrampft am Gehwagen fest', richtig: true },
        { text: 'Äußert: „Ich trau mich nicht, ich falle bestimmt wieder.“', richtig: true },
        { text: 'NRS 6 bei Bewegung', richtig: true },
        { text: 'Hat einen Kater', richtig: false, warum: 'Kein Symptom, aber ein Motiv – also eher eine Ressource.' }
      ],
      R: [
        { text: 'Darf voll belasten, kann mit Gehwagen und Begleitung stehen und gehen', richtig: true },
        { text: 'Möchte unbedingt nach Hause (hohe Motivation)', richtig: true },
        { text: 'Tochter besucht täglich', richtig: true },
        { text: 'Hat keine Probleme', richtig: false, warum: 'Keine Ressource, sondern eine unzutreffende Aussage.' }
      ]
    },
    pesrSchluessel: [
      { label: 'Gehfähigkeit/Mobilität', stamm: ['gehfaehig', 'gehen', 'mobilitaet', 'mobil', 'fortbeweg', 'gang'] },
      { label: 'Schmerz als Ursache', stamm: ['schmerz'] },
      { label: 'Angst / Sturzangst', stamm: ['angst', 'trau', 'unsicher'] },
      { label: 'Hüft-OP / Prothese', stamm: ['huefte', 'hueft', 'prothese', 'tep', 'operation', 'op ', 'fraktur'] },
      { label: 'Ressource (Motivation, Gehwagen, Tochter)', stamm: ['motiv', 'nach hause', 'gehwagen', 'rollator', 'tochter', 'vollbelast'] }
    ],
    pesrMuster: 'Beeinträchtigte Gehfähigkeit (P) aufgrund von Bewegungsschmerzen im rechten Hüftbereich nach Prothesenversorgung, Schwindel beim Aufstehen und Angst vor einem erneuten Sturz (E), erkennbar an unsicherem Gangbild, verkrampftem Festhalten am Gehwagen, NRS 6 bei Bewegung und der Aussage „Ich trau mich nicht“ (S). Ressourcen: darf voll belasten, kann mit Gehwagen und Begleitung gehen, ist hoch motiviert, nach Hause zurückzukehren; Tochter unterstützt täglich (R).',
    ressourcen: [
      { text: 'Ist geistig rege und kann Anleitungen umsetzen', ist: true, warum: 'Innere Ressource für Anleitung und Training.' },
      { text: 'Tochter wohnt im Ort und kommt täglich', ist: true, warum: 'Äußere, soziale Ressource – auch für die Entlassungsplanung.' },
      { text: 'Möchte wegen ihres Katers schnell nach Hause', ist: true, warum: 'Motivation (Bedeutsamkeit) als Ressource.' },
      { text: 'Lebt allein im 1. Stock', ist: false, warum: 'Eher ein Risikofaktor für die Entlassung (Treppen, keine ständige Hilfe).' },
      { text: 'Nachts zeitweise verwirrt', ist: false, warum: 'Risikofaktor, keine Ressource.' }
    ],
    ziele: [
      { text: 'Frau Sommer geht bis zum 6. postoperativen Tag mit Gehwagen und Begleitung dreimal täglich sicher bis zum Stationsbad (ca. 15 m) und gibt dabei Schmerzen von höchstens 3 an.', smart: true, warum: 'Personbezogen, messbar (Strecke, Häufigkeit, NRS), realistisch nach Anordnung, terminiert.' },
      { text: 'Mobilisation der Patientin fördern.', smart: false, warum: 'Eine Maßnahme aus Sicht der Pflegenden, nicht messbar, nicht terminiert.' },
      { text: 'Frau Sommer läuft bis morgen wieder ohne Hilfsmittel Treppen.', smart: false, warum: 'Nicht realistisch drei Tage nach Hüftprothese.' },
      { text: 'Frau Sommer hat keine Angst mehr.', smart: false, warum: 'Nicht messbar und nicht terminiert.' }
    ],
    zielSchluessel: [
      { label: 'Person als Subjekt', stamm: ['frau sommer', 'sie ', 'patientin'] },
      { label: 'messbare Größe (Strecke, Häufigkeit, Skala)', stamm: [' m ', 'meter', 'mal', 'nrs', 'schritte'] },
      { label: 'Zeitpunkt/Termin', stamm: ['bis', 'tag', 'datum', 'woche'] },
      { label: 'Hilfsmittel/Begleitung', stamm: ['gehwagen', 'rollator', 'begleit', 'unterstuetz'] }
    ],
    zielMuster: 'Frau Sommer geht bis zum 6. postoperativen Tag mit Gehwagen und einer Begleitperson dreimal täglich sicher bis zum Stationsbad (ca. 15 m) und gibt dabei Schmerzen von höchstens NRS 3 an.',
    massnahmen: [
      { text: 'Schmerz vor jeder Mobilisation erfragen (NRS) und Bedarfsmedikation nach ärztlicher Anordnung rechtzeitig vorher anbieten', geeignet: true, warum: 'Schmerzarme Mobilisation ist Voraussetzung für Übung und Vertrauen.' },
      { text: 'Vor dem Aufstehen Kreislauf prüfen, langsam über die Seite an die Bettkante, kurz sitzen lassen', geeignet: true, warum: 'Beugt Schwindel und Sturz vor.' },
      { text: 'Tochter bitten, die Brille mitzubringen; feste, geschlossene Schuhe', geeignet: true, warum: 'Sehen und sicherer Stand reduzieren das Sturzrisiko.' },
      { text: 'Nachtlicht, Klingel und Gehwagen in Reichweite; Toilettengang nachts anbieten', geeignet: true, warum: 'Umgebungsbezogene Sturzprophylaxe bei nächtlichen Toilettengängen.' },
      { text: 'Zur Sicherheit nachts beide Bettgitter hochziehen', geeignet: false, warum: 'Bettgitter sind eine freiheitsentziehende Maßnahme, brauchen Einwilligung oder Genehmigung und können das Sturzrisiko (Übersteigen) erhöhen.' },
      { text: 'Gehen nur mit der Physiotherapie, sonst Bettruhe', geeignet: false, warum: 'Unnötige Immobilität verschlechtert Kraft und Kreislauf; die Pflege mobilisiert im Alltag mit.' },
      { text: 'Erfolge sichtbar machen (z. B. Gehstrecke notieren) und Ängste im Gespräch aufgreifen', geeignet: true, warum: 'Stärkt Selbstvertrauen und Handhabbarkeit.' }
    ],
    erwartung: [
      'Mehrere Probleme erkannt, insbesondere Gehfähigkeit, Sturzrisiko, Schmerz und Angst – und ihr Zusammenhang.',
      'PESR vollständig: Ursachen (Schmerz, Schwindel, Angst), Symptome (Gangbild, Aussage, NRS) und Ressourcen benannt.',
      'Ziel aus Sicht von Frau Sommer, messbar und mit Termin; realistisch zur Anordnung (Vollbelastung).',
      'Maßnahmen konkret, sturzpräventiv und schmerzorientiert; keine freiheitsentziehenden Maßnahmen ohne Rechtsgrundlage.',
      'Entlassungsplanung früh mitdenken (Wohnung im 1. Stock, Tochter, Hilfsmittel).'
    ]
  },
  {
    id: 'kaiser', name: 'Herr Werner Kaiser', alter: 79, setting: 'Stationäre Langzeitpflege', meta: meta(...basis, Q.einstep),
    kurz: 'Nach Schlaganfall – Haut, Bewegung, Teilhabe',
    anamnese: [
      'Herr Kaiser ist vor sechs Wochen nach einem Schlaganfall mit Halbseitenlähmung links in die Einrichtung eingezogen. Er sitzt tagsüber im Rollstuhl, kann sich im Bett aber nur mit Hilfe drehen.',
      'Beim Hautcheck am Morgen zeigt sich über dem Kreuzbein eine Rötung, die auf Fingerdruck nicht verschwindet. Er schwitzt stark und ist zeitweise urininkontinent. Er isst etwa die Hälfte der angebotenen Mahlzeiten.',
      'Seine Sprache ist verständlich, aber verlangsamt. Er sagt: „Ich liege hier wie ein Brett.“ Früher war er Gärtner und hat Rosen gezüchtet.',
      'Seine Frau besucht ihn jeden Nachmittag und möchte gern bei der Pflege mithelfen.'
    ],
    fakten: [{ label: 'Haut', wert: 'nicht wegdrückbare Rötung Sakrum, ca. 3 × 2 cm' }, { label: 'Mobilität', wert: 'Lagewechsel nur mit Hilfe' }, { label: 'Kontinenz', wert: 'zeitweise Urininkontinenz' }, { label: 'Essen', wert: 'ca. 50 % der Mahlzeiten' }],
    probleme: [
      { id: 'dekubitus', text: 'Dekubitus Kategorie 1 am Kreuzbein mit hohem Risiko für Fortschreiten', relevant: true, warum: 'Nicht wegdrückbare Rötung bei intakter Haut entspricht Kategorie 1; Risikofaktoren bestehen fort.' },
      { id: 'mob', text: 'Beeinträchtigte Mobilität im Bett', relevant: true, warum: 'Lagewechsel nur mit Hilfe nach Schlaganfall.' },
      { id: 'inkontinenz', text: 'Zeitweise Urininkontinenz', relevant: true, warum: 'Feuchtigkeit belastet die Haut zusätzlich.' },
      { id: 'ernaehrung', text: 'Risiko einer Mangelernährung', relevant: true, warum: 'Isst nur etwa die Hälfte – ein Screening ist angezeigt.' },
      { id: 'atemnot', text: 'Atemnot', relevant: false, warum: 'Keine Hinweise in der Anamnese.' },
      { id: 'orientierung', text: 'Desorientierung', relevant: false, warum: 'Keine Hinweise; er äußert sich verständlich und situationsgerecht.' }
    ],
    hauptproblem: 'Dekubitus Kategorie 1 am Kreuzbein',
    pesr: {
      P: [
        { text: 'Dekubitus Kategorie 1 am Kreuzbein (nicht wegdrückbare Rötung)', richtig: true },
        { text: 'Dekubitus Kategorie 3', richtig: false, warum: 'Die Haut ist intakt; Kategorie 3 bedeutet vollständigen Hautverlust.' },
        { text: 'Hautrötung durch Waschen', richtig: false, warum: 'Der Fingertest weist auf eine Druckschädigung hin.' }
      ],
      E: [
        { text: 'Eingeschränkte Eigenbewegung nach Schlaganfall mit Halbseitenlähmung links', richtig: true },
        { text: 'Feuchtigkeit durch Schwitzen und Urininkontinenz', richtig: true },
        { text: 'Geringe Nahrungsaufnahme', richtig: true },
        { text: 'Herr Kaiser will sich nicht bewegen', richtig: false, warum: 'Unterstellung; er kann sich nur mit Hilfe bewegen.' }
      ],
      S: [
        { text: 'Rötung ca. 3 × 2 cm über dem Kreuzbein, auf Fingerdruck nicht abblassend', richtig: true },
        { text: 'Aussage: „Ich liege hier wie ein Brett.“', richtig: true },
        { text: 'Früher Gärtner', richtig: false, warum: 'Biografisches Detail, kein Symptom.' }
      ],
      R: [
        { text: 'Kann mit dem rechten Arm am Bettbügel bzw. der Bettkante mithelfen', richtig: true, warum: 'Die nicht betroffene Seite kann beim Lagewechsel aktiv eingesetzt werden.' },
        { text: 'Ehefrau besucht täglich und möchte sich einbringen', richtig: true },
        { text: 'Kann Druck oder Schmerz verbal äußern', richtig: true },
        { text: 'Sitzt viele Stunden am Stück im Rollstuhl', richtig: false, warum: 'Langes Sitzen ohne Entlastung ist ein Risiko.' }
      ]
    },
    pesrSchluessel: [
      { label: 'Dekubitus / Druckschädigung', stamm: ['dekubitus', 'druckgeschwuer', 'druckschad', 'kategorie 1', 'rötung', 'roetung'] },
      { label: 'Kreuzbein / Sakrum', stamm: ['kreuzbein', 'sakral', 'sakrum', 'steiss'] },
      { label: 'Ursache Immobilität', stamm: ['mobil', 'bewegung', 'laehmung', 'schlaganfall', 'hemipleg', 'apoplex'] },
      { label: 'Ursache Feuchtigkeit', stamm: ['feucht', 'inkontinen', 'schwitz'] },
      { label: 'Ressource (Ehefrau, Mithilfe)', stamm: ['ehefrau', 'frau ', 'mithilf', 'rechte', 'aeussern'] }
    ],
    pesrMuster: 'Dekubitus Kategorie 1 am Kreuzbein (P) aufgrund eingeschränkter Eigenbewegung nach Schlaganfall mit Halbseitenlähmung links, Feuchtigkeit durch Schwitzen und zeitweise Urininkontinenz sowie verminderter Nahrungsaufnahme (E), erkennbar an einer nicht wegdrückbaren Rötung von ca. 3 × 2 cm über dem Kreuzbein (S). Ressourcen: kann mit dem rechten Arm beim Lagewechsel mithelfen, äußert Beschwerden verbal, Ehefrau möchte sich einbringen (R).',
    ressourcen: [
      { text: 'Kann Druckgefühl und Schmerzen mitteilen', ist: true, warum: 'Wichtig für die Hautbeobachtung und Bewegungsplanung.' },
      { text: 'Liebt Rosen und Gartenarbeit', ist: true, warum: 'Biografischer Anknüpfungspunkt für Beschäftigung und Motivation.' },
      { text: 'Ehefrau kommt täglich', ist: true, warum: 'Kann nach Anleitung Bewegungen und Positionswechsel unterstützen.' },
      { text: 'Halbseitenlähmung links', ist: false, warum: 'Ursache, keine Ressource.' },
      { text: 'Starkes Schwitzen', ist: false, warum: 'Risikofaktor.' }
    ],
    ziele: [
      { text: 'Die Rötung am Kreuzbein ist bis zum 12.06. abgeblasst; es entstehen keine weiteren Hautschäden (tägliche Hautinspektion).', smart: true, warum: 'Beobachtbar, terminiert, realistisch bei konsequenter Druckentlastung.' },
      { text: 'Herr Kaiser wird zweistündlich gelagert.', smart: false, warum: 'Eine Maßnahme, kein Ziel; zudem sollten Intervalle individuell festgelegt werden.' },
      { text: 'Die Haut heilt.', smart: false, warum: 'Unscharf, nicht terminiert.' },
      { text: 'Herr Kaiser kann bis nächste Woche wieder allein gehen.', smart: false, warum: 'Nicht realistisch und nicht auf das Problem bezogen.' }
    ],
    zielSchluessel: [
      { label: 'Hautzustand beobachtbar', stamm: ['roetung', 'rötung', 'haut', 'intakt', 'abgeblasst', 'abblass'] },
      { label: 'Ort', stamm: ['kreuzbein', 'sakral', 'sakrum'] },
      { label: 'Zeitpunkt/Termin', stamm: ['bis', 'tag', 'woche', 'datum'] },
      { label: 'keine neuen Schäden', stamm: ['keine', 'weitere', 'neue'] }
    ],
    zielMuster: 'Die Rötung über dem Kreuzbein ist bis zum vereinbarten Evaluationsdatum (z. B. in 7 Tagen) abgeblasst; bei der täglichen Hautinspektion zeigen sich keine neuen Hautschäden.',
    massnahmen: [
      { text: 'Druckentlastung des Kreuzbeins sofort und konsequent; individuellen Bewegungsplan mit Zeiten erstellen und abstimmen', geeignet: true, warum: 'Kern der Dekubitusprophylaxe nach DNQP: Bewegungsförderung und Druckentlastung, Intervalle individuell.' },
      { text: '30°-Schräglagerung im Wechsel, Kreuzbein frei; im Rollstuhl Sitzzeit begrenzen und Entlastung ermöglichen', geeignet: true, warum: 'Verteilt den Druck und entlastet gefährdete Stellen.' },
      { text: 'Hautinspektion bei jedem Positionswechsel, mindestens täglich dokumentieren (Fingertest)', geeignet: true, warum: 'Verlaufsbeobachtung zeigt, ob die Maßnahmen wirken.' },
      { text: 'Rötung täglich kräftig massieren und mit Föhn trocknen', geeignet: false, warum: 'Massage geschädigter Haut schadet zusätzlich; kein „Eisen und Föhnen“.' },
      { text: 'Haut nach Ausscheidungen schonend reinigen, pH-hautneutral pflegen, Inkontinenzmaterial passend wählen', geeignet: true, warum: 'Reduziert Feuchtigkeitsbelastung.' },
      { text: 'Ernährungsscreening durchführen und Wunschkost/Zwischenmahlzeiten mit Ehefrau abstimmen', geeignet: true, warum: 'Ernährung ist ein Einflussfaktor für Hautintegrität.' },
      { text: 'Gummiring (Sitzring) unter das Gesäß legen', geeignet: false, warum: 'Ringe erzeugen Druck am Rand und behindern die Durchblutung – nicht geeignet.' }
    ],
    erwartung: [
      'Fingertest korrekt gedeutet: nicht wegdrückbare Rötung = Kategorie 1, kein „Risiko“, sondern bereits eine Schädigung.',
      'Einflussfaktoren vollständig: Immobilität, Feuchtigkeit, Ernährung.',
      'Ziel beobachtbar und terminiert; keine Maßnahme als Ziel formuliert.',
      'Maßnahmen: Druckentlastung, individueller Bewegungsplan, Hautbeobachtung, Hautpflege, Ernährung; obsolete Maßnahmen (Massage, Föhnen, Ringe) erkannt.',
      'Ehefrau und Biografie (Garten) als Ressourcen einbezogen.'
    ]
  },
  {
    id: 'demir', name: 'Frau Aylin Demir', alter: 58, setting: 'Innere Medizin, Diabetes-Schwerpunkt', meta: meta(...basis, Q.orem, Q.antonovsky),
    kurz: 'Neu insulinpflichtig – Wissen und Selbstmanagement',
    anamnese: [
      'Frau Demir hat seit acht Jahren einen Diabetes mellitus Typ 2. Wegen dauerhaft erhöhter Werte wurde ärztlich eine Insulintherapie mit einem Pen angeordnet. Sie soll in drei Tagen entlassen werden.',
      'Beim ersten Versuch zitterten ihre Hände, sie brach die Injektion ab: „Ich habe Angst vor Nadeln. Und was ist, wenn ich zu viel spritze?“ Sie kann die Blutzuckerwerte im Messgerät ablesen, weiß aber nicht, was sie bedeuten.',
      'Sie arbeitet als Schneiderin, ist feinmotorisch geschickt und spricht gut Deutsch. Ihr Sohn ist Krankenpfleger und möchte bei der nächsten Schulung dabei sein.',
      'Sie sagt: „Ich will nicht, dass meine Enkel mich krank erleben – ich will das selbst schaffen.“'
    ],
    fakten: [{ label: 'Entlassung', wert: 'in 3 Tagen geplant' }, { label: 'Hilfsmittel', wert: 'Insulinpen, Blutzuckermessgerät' }, { label: 'Feinmotorik', wert: 'unauffällig' }],
    probleme: [
      { id: 'wissen', text: 'Wissensdefizit zur Insulintherapie und zu Blutzuckerwerten', relevant: true, warum: 'Sie kann Werte ablesen, aber nicht deuten; Unsicherheit bei der Dosis.' },
      { id: 'angst', text: 'Angst vor der Injektion', relevant: true, warum: 'Wörtliche Aussage, abgebrochener Versuch.' },
      { id: 'hypo', text: 'Risiko einer Unterzuckerung durch fehlerhafte Anwendung', relevant: true, warum: 'Unsicherheit bei der Dosis birgt das Risiko einer Hypoglykämie.' },
      { id: 'mobil', text: 'Beeinträchtigte Mobilität', relevant: false, warum: 'Keine Hinweise.' },
      { id: 'sprache', text: 'Sprachbarriere', relevant: false, warum: 'Sie spricht gut Deutsch – nicht aufgrund des Namens annehmen.' }
    ],
    hauptproblem: 'Unsicherheit im Umgang mit der Insulintherapie',
    pesr: {
      P: [
        { text: 'Unsicherheit bzw. Wissensdefizit im Umgang mit der Insulintherapie', richtig: true },
        { text: 'Diabetes mellitus Typ 2', richtig: false, warum: 'Eine medizinische Diagnose, kein Pflegeproblem.' },
        { text: 'Non-Compliance', richtig: false, warum: 'Sie ist motiviert; Wertung ohne Beleg.' }
      ],
      E: [
        { text: 'Neue, noch ungewohnte Therapie', richtig: true },
        { text: 'Angst vor Nadeln und vor Fehldosierung', richtig: true },
        { text: 'Fehlendes Wissen zur Bedeutung der Blutzuckerwerte', richtig: true },
        { text: 'Kulturelle Gründe', richtig: false, warum: 'Unbelegte Zuschreibung.' }
      ],
      S: [
        { text: 'Zitternde Hände, Abbruch der ersten Injektion', richtig: true },
        { text: 'Aussage: „Was ist, wenn ich zu viel spritze?“', richtig: true },
        { text: 'Arbeitet als Schneiderin', richtig: false, warum: 'Ressource (Feinmotorik), kein Symptom.' }
      ],
      R: [
        { text: 'Feinmotorisch geschickt', richtig: true },
        { text: 'Hohe Motivation („Ich will das selbst schaffen“)', richtig: true },
        { text: 'Sohn ist Pflegefachperson und möchte unterstützen', richtig: true },
        { text: 'Kann Werte im Messgerät ablesen', richtig: true }
      ]
    },
    pesrSchluessel: [
      { label: 'Wissen/Unsicherheit', stamm: ['wissen', 'unsicher', 'kenntnis', 'informations'] },
      { label: 'Insulin / Injektion', stamm: ['insulin', 'injektion', 'spritz', 'pen'] },
      { label: 'Angst', stamm: ['angst', 'furcht', 'nadel'] },
      { label: 'Symptom (Zittern, Abbruch, Aussage)', stamm: ['zitter', 'abbr', 'zu viel', 'aussage', 'aeussert'] },
      { label: 'Ressource (Motivation, Feinmotorik, Sohn)', stamm: ['motiv', 'feinmotor', 'geschickt', 'sohn', 'selbst schaffen'] }
    ],
    pesrMuster: 'Unsicherheit im Umgang mit der neuen Insulintherapie (P) aufgrund fehlender Erfahrung, fehlenden Wissens zur Bedeutung der Blutzuckerwerte und Angst vor Nadeln und Fehldosierung (E), erkennbar an zitternden Händen, dem Abbruch der ersten Injektion und der Aussage „Was ist, wenn ich zu viel spritze?“ (S). Ressourcen: feinmotorisch geschickt, hoch motiviert, kann Werte ablesen, Sohn unterstützt (R).',
    ressourcen: [
      { text: 'Feinmotorik als Schneiderin', ist: true, warum: 'Erleichtert die Handhabung des Pens.' },
      { text: 'Möchte für die Enkel gesund bleiben', ist: true, warum: 'Bedeutsamkeit – starke Motivation.' },
      { text: 'Sohn ist Pflegefachperson', ist: true, warum: 'Soziale Ressource, kann in Schulung einbezogen werden.' },
      { text: 'Angst vor Nadeln', ist: false, warum: 'Einflussfaktor des Problems.' }
    ],
    ziele: [
      { text: 'Frau Demir führt bis zum Entlassungstag die Insulininjektion mit dem Pen unter Aufsicht dreimal fehlerfrei selbst durch und erklärt, wie sie Unterzuckerungszeichen erkennt und was sie dann tut.', smart: true, warum: 'Personbezogen, messbar (dreimal fehlerfrei, kann erklären), realistisch, terminiert.' },
      { text: 'Patientin wird über Diabetes aufgeklärt.', smart: false, warum: 'Maßnahme, nicht messbar.' },
      { text: 'Frau Demir hat nie wieder Angst vor Spritzen.', smart: false, warum: 'Nicht messbar, nicht realistisch, nicht terminiert.' },
      { text: 'Frau Demir kennt alle Insulinarten.', smart: false, warum: 'Nicht auf ihr Ziel bezogen, nicht terminiert.' }
    ],
    zielSchluessel: [
      { label: 'Person als Subjekt', stamm: ['frau demir', 'sie ', 'patientin'] },
      { label: 'beobachtbares Verhalten', stamm: ['fuehrt', 'injiz', 'spritzt', 'erklaert', 'benennt', 'selbst'] },
      { label: 'Messgröße', stamm: ['mal', 'fehlerfrei', 'korrekt', 'richtig'] },
      { label: 'Termin', stamm: ['bis', 'entlass', 'tag', 'datum'] }
    ],
    zielMuster: 'Frau Demir führt bis zum Entlassungstag die Insulininjektion mit dem Pen unter Aufsicht dreimal fehlerfrei selbst durch und kann Zeichen einer Unterzuckerung sowie ihr Vorgehen dabei benennen.',
    massnahmen: [
      { text: 'Schulung in kleinen Schritten: zeigen, gemeinsam üben, selbst durchführen lassen (unterstützend-erziehend nach Orem)', geeignet: true, warum: 'Passt zu ihrer Fähigkeit und dem Lernbedarf.' },
      { text: 'Ängste offen ansprechen, an einem Übungskissen beginnen, Erfolge benennen', geeignet: true, warum: 'Stärkt Handhabbarkeit und Selbstvertrauen.' },
      { text: 'Sohn auf Wunsch von Frau Demir zur nächsten Schulung einladen', geeignet: true, warum: 'Einbezug der sozialen Ressource mit ihrem Einverständnis.' },
      { text: 'Die Injektion bis zur Entlassung immer von Pflegenden durchführen lassen, damit nichts schiefgeht', geeignet: false, warum: 'Verhindert das Lernen – sie wäre zu Hause unvorbereitet.' },
      { text: 'Schriftliche, verständliche Unterlagen und Kontakt zur Diabetesberatung organisieren', geeignet: true, warum: 'Sichert Wissen über die Entlassung hinaus.' },
      { text: 'Die Dosis selbstständig nach eigener Einschätzung der Pflegekraft anpassen', geeignet: false, warum: 'Dosisanpassung erfolgt nach ärztlicher Anordnung bzw. vereinbartem Schema, nicht nach Gutdünken.' }
    ],
    erwartung: [
      'Pflegeproblem statt medizinischer Diagnose formuliert.',
      'Angst und Wissensdefizit als Einflussfaktoren erkannt; keine unbelegten Zuschreibungen.',
      'Ziel als beobachtbares Verhalten bis zur Entlassung formuliert.',
      'Schulung schrittweise, mit Einbezug der Ressourcen (Feinmotorik, Motivation, Sohn).',
      'Grenzen der eigenen Kompetenz: keine eigenmächtige Dosisänderung.'
    ]
  },
  {
    id: 'petersen', name: 'Herr Jonas Petersen', alter: 34, setting: 'Allgemeinchirurgie, 1. Tag nach Bauchoperation', meta: meta(...basis),
    kurz: 'Postoperative Schmerzen – Atmung und Bewegung',
    anamnese: [
      'Herr Petersen wurde gestern am Bauch operiert (Längsschnitt). Er liegt flach, atmet oberflächlich und hält sich beim Husten den Bauch. Bewegungen vermeidet er: „Jedes Mal, wenn ich mich bewege, zieht es furchtbar.“',
      'Er gibt Schmerzen von 7 (NRS) bei Bewegung und 4 in Ruhe an. Eine Schmerzmedikation ist ärztlich angeordnet, auch als Bedarfsmedikation. Er hat bisher nicht nach Bedarfsmedikation gefragt, „um niemandem zur Last zu fallen“.',
      'Er ist sportlich, nicht raucher und arbeitet als Erzieher. Er möchte möglichst schnell wieder fit sein.'
    ],
    fakten: [{ label: 'Schmerz', wert: 'NRS 7 bei Bewegung, 4 in Ruhe' }, { label: 'Atmung', wert: 'oberflächlich, AF 20/min' }, { label: 'Temperatur', wert: '37,4 °C' }, { label: 'Wunde', wert: 'Verband trocken' }],
    probleme: [
      { id: 'schmerz', text: 'Akute postoperative Schmerzen', relevant: true, warum: 'NRS 7 bei Bewegung, Schonhaltung.' },
      { id: 'pneumonie', text: 'Pneumoniegefahr', relevant: true, warum: 'Oberflächliche Atmung und schmerzbedingt eingeschränktes Abhusten.' },
      { id: 'thrombose', text: 'Thrombosegefahr', relevant: true, warum: 'Postoperativ und Bewegungsvermeidung.' },
      { id: 'info', text: 'Wissensdefizit zur Bedarfsmedikation', relevant: true, warum: 'Er fragt nicht, weil er niemandem zur Last fallen will.' },
      { id: 'ernaehrung', text: 'Mangelernährung', relevant: false, warum: 'Am 1. postoperativen Tag ohne weitere Hinweise nicht ableitbar.' },
      { id: 'demenz', text: 'Kognitive Beeinträchtigung', relevant: false, warum: 'Keine Hinweise.' }
    ],
    hauptproblem: 'Akute Schmerzen bei Bewegung und Husten',
    pesr: {
      P: [
        { text: 'Akute Schmerzen bei Bewegung und Husten nach Bauchoperation', richtig: true },
        { text: 'Chronische Schmerzen', richtig: false, warum: 'Postoperativ, erst seit gestern: akut.' },
        { text: 'Wehleidigkeit', richtig: false, warum: 'Abwertend und fachlich falsch – Schmerz ist, was die Person angibt.' }
      ],
      E: [
        { text: 'Operationswunde am Bauch', richtig: true },
        { text: 'Bedarfsmedikation wird nicht in Anspruch genommen', richtig: true },
        { text: 'Er ist Erzieher', richtig: false, warum: 'Ohne Bezug zum Problem.' }
      ],
      S: [
        { text: 'NRS 7 bei Bewegung, 4 in Ruhe', richtig: true },
        { text: 'Schonhaltung, hält sich beim Husten den Bauch', richtig: true },
        { text: 'Oberflächliche Atmung', richtig: true },
        { text: 'Temperatur 37,4 °C', richtig: false, warum: 'Leicht erhöht, aber kein Schmerzsymptom; wird beobachtet.' }
      ],
      R: [
        { text: 'Sportlich, gute körperliche Verfassung', richtig: true },
        { text: 'Möchte schnell wieder fit sein', richtig: true },
        { text: 'Kann Schmerzen präzise einschätzen und mitteilen', richtig: true },
        { text: 'Vermeidet Bewegung', richtig: false, warum: 'Folge des Problems, keine Ressource.' }
      ]
    },
    pesrSchluessel: [
      { label: 'Schmerz akut', stamm: ['schmerz'] },
      { label: 'Ursache OP/Wunde', stamm: ['operation', 'op', 'wunde', 'schnitt', 'postoperativ'] },
      { label: 'Symptom NRS/Schonhaltung', stamm: ['nrs', '7', 'schonhaltung', 'haelt', 'oberflaech'] },
      { label: 'Bedarfsmedikation nicht genutzt', stamm: ['bedarf', 'zur last', 'fragt nicht'] },
      { label: 'Ressource', stamm: ['sportlich', 'motiv', 'fit', 'mitteil'] }
    ],
    pesrMuster: 'Akute Schmerzen bei Bewegung und Husten (P) aufgrund der Bauchoperation und nicht genutzter Bedarfsmedikation (E), erkennbar an NRS 7 bei Bewegung und 4 in Ruhe, Schonhaltung und oberflächlicher Atmung (S). Ressourcen: sportlich, motiviert, kann Schmerzen gut einschätzen und mitteilen (R).',
    ressourcen: [
      { text: 'Kann Schmerzstärke klar angeben', ist: true, warum: 'Grundlage für ein gezieltes Schmerzmanagement.' },
      { text: 'Guter Trainingszustand', ist: true, warum: 'Erleichtert Frühmobilisation.' },
      { text: 'Möchte niemandem zur Last fallen', ist: false, warum: 'Hindert ihn, Hilfe anzufordern – ein Einflussfaktor.' }
    ],
    ziele: [
      { text: 'Herr Petersen gibt ab heute bei Bewegung Schmerzen von höchstens NRS 3 an und geht bis morgen Abend zweimal mit Begleitung über den Flur.', smart: true, warum: 'Messbar (NRS, Häufigkeit), realistisch, terminiert, personbezogen.' },
      { text: 'Schmerzfreiheit.', smart: false, warum: 'Unrealistisch und nicht terminiert; Ziel sollte ein akzeptables Schmerzniveau sein.' },
      { text: 'Analgetika nach Plan geben.', smart: false, warum: 'Eine Maßnahme.' }
    ],
    zielSchluessel: [
      { label: 'Person als Subjekt', stamm: ['herr petersen', 'er ', 'patient'] },
      { label: 'Schmerzwert', stamm: ['nrs', 'schmerz', 'hoechstens', 'unter'] },
      { label: 'Termin', stamm: ['bis', 'ab heute', 'tag', 'morgen', 'datum'] },
      { label: 'Aktivität', stamm: ['geht', 'mobil', 'husten', 'atmet', 'flur'] }
    ],
    zielMuster: 'Herr Petersen gibt ab heute bei Bewegung Schmerzen von höchstens NRS 3 an (individuell mit ihm vereinbart), kann wirksam abhusten und geht bis morgen Abend zweimal mit Begleitung über den Flur.',
    massnahmen: [
      { text: 'Schmerz regelmäßig in Ruhe und bei Bewegung erfassen und dokumentieren', geeignet: true, warum: 'Grundlage für Wirksamkeitskontrolle.' },
      { text: 'Informieren, dass Bedarfsmedikation sein Recht ist und rechtzeitig vor Mobilisation sinnvoll sein kann; nach ärztlicher Anordnung verabreichen', geeignet: true, warum: 'Baut die Hemmschwelle ab und ermöglicht schmerzarme Bewegung.' },
      { text: 'Husten mit Gegendruck auf die Wunde (Hände oder Kissen) anleiten, Atemübungen', geeignet: true, warum: 'Erleichtert das Abhusten und beugt Pneumonie vor.' },
      { text: 'Frühmobilisation nach Anordnung, Bewegungsübungen im Bett', geeignet: true, warum: 'Thrombose- und Pneumonieprophylaxe.' },
      { text: 'Bis zum Abklingen der Schmerzen strikte Bettruhe', geeignet: false, warum: 'Erhöht Thrombose- und Pneumoniegefahr.' },
      { text: 'Schmerzangaben anzweifeln, wenn er entspannt wirkt', geeignet: false, warum: 'Die Selbstauskunft ist der Maßstab für Schmerz.' }
    ],
    erwartung: [
      'Schmerz als Hauptproblem mit den Folgen für Atmung und Bewegung verknüpft.',
      'Nicht genutzte Bedarfsmedikation als beeinflussbarer Faktor erkannt.',
      'Ziel mit vereinbartem, akzeptablem Schmerzniveau statt „Schmerzfreiheit“.',
      'Maßnahmen: Erfassung, Information, Prophylaxen, Frühmobilisation; Selbstauskunft respektiert.'
    ]
  },
  {
    id: 'wenzel', name: 'Frau Gertrud Wenzel', alter: 88, setting: 'Ambulante Pflege, Hausbesuch', meta: meta(...basis, Q.einstep),
    kurz: 'Demenz zu Hause – Trinken und Tagesstruktur',
    anamnese: [
      'Frau Wenzel lebt allein in ihrer Wohnung und hat eine mittelgradige Demenz. Der Pflegedienst kommt morgens und abends. Bei den letzten Besuchen standen die vorbereiteten Getränke fast unberührt da.',
      'Ihre Zunge wirkt trocken, sie war heute schläfriger und verwirrter als sonst. Sie sagt: „Ich hab doch eben erst getrunken.“ Durst spüre sie kaum. Der Urin in der Toilette war dunkel.',
      'Frau Wenzel hat früher jahrzehntelang in einem Café gearbeitet und trinkt gern Kaffee „mit einem Schluck Milch“. Ihre Nachbarin schaut mittags vorbei. Sie singt gern Volkslieder.'
    ],
    fakten: [{ label: 'Trinkmenge', wert: 'geschätzt deutlich zu gering' }, { label: 'Bewusstsein', wert: 'schläfriger als sonst' }, { label: 'Urin', wert: 'dunkel konzentriert' }, { label: 'Versorgung', wert: 'Pflegedienst 2×/Tag, Nachbarin mittags' }],
    probleme: [
      { id: 'fluessigkeit', text: 'Flüssigkeitsdefizit bzw. hohe Gefahr eines Flüssigkeitsdefizits', relevant: true, warum: 'Geringe Trinkmenge, trockene Zunge, dunkler Urin, zunehmende Verwirrtheit – Hinweise auf Flüssigkeitsmangel, die ärztlich abgeklärt werden sollten.' },
      { id: 'durst', text: 'Vermindertes Durstempfinden', relevant: true, warum: 'Eigene Aussage, typisch im hohen Alter.' },
      { id: 'kognition', text: 'Eingeschränkte Fähigkeit, die eigene Versorgung zu steuern (Demenz)', relevant: true, warum: 'Sie erinnert sich nicht, ob sie getrunken hat.' },
      { id: 'sturz', text: 'Sturzgefahr', relevant: true, warum: 'Schläfrigkeit und Verwirrtheit erhöhen das Risiko; vertiefte Einschätzung nötig.' },
      { id: 'schmerz', text: 'Akute Schmerzen', relevant: false, warum: 'Keine Hinweise in der Anamnese – aber bei Demenz gezielt beobachten.' }
    ],
    hauptproblem: 'Flüssigkeitsdefizit',
    pesr: {
      P: [
        { text: 'Flüssigkeitsdefizit (Verdacht) bzw. unzureichende Flüssigkeitsaufnahme', richtig: true },
        { text: 'Demenz', richtig: false, warum: 'Medizinische Diagnose und Einflussfaktor, nicht das Pflegeproblem.' },
        { text: 'Verweigert das Trinken', richtig: false, warum: 'Sie vergisst und spürt keinen Durst – das ist keine Verweigerung.' }
      ],
      E: [
        { text: 'Vermindertes Durstempfinden', richtig: true },
        { text: 'Gedächtnisstörung durch Demenz', richtig: true },
        { text: 'Lebt tagsüber überwiegend allein', richtig: true },
        { text: 'Mag keinen Kaffee', richtig: false, warum: 'Stimmt nicht – Kaffee trinkt sie gern.' }
      ],
      S: [
        { text: 'Getränke bleiben stehen, trockene Zunge, dunkler Urin', richtig: true },
        { text: 'Zunehmende Schläfrigkeit und Verwirrtheit', richtig: true },
        { text: 'Singt Volkslieder', richtig: false, warum: 'Ressource, kein Symptom.' }
      ],
      R: [
        { text: 'Trinkt gern Kaffee mit Milch (Biografie: Café)', richtig: true },
        { text: 'Nachbarin kommt mittags', richtig: true },
        { text: 'Kann eine Tasse selbst halten und trinken', richtig: true },
        { text: 'Kein Durstgefühl', richtig: false, warum: 'Einflussfaktor.' }
      ]
    },
    pesrSchluessel: [
      { label: 'Flüssigkeit/Trinken', stamm: ['fluessigkeit', 'trink', 'exsikk', 'dehydr'] },
      { label: 'Durstempfinden', stamm: ['durst'] },
      { label: 'Demenz/Gedächtnis', stamm: ['demenz', 'gedaechtnis', 'vergiss', 'kognit'] },
      { label: 'Symptome', stamm: ['zunge', 'urin', 'verwirrt', 'schlaefrig'] },
      { label: 'Ressource (Kaffee, Nachbarin)', stamm: ['kaffee', 'nachbarin', 'cafe', 'singt', 'halten'] }
    ],
    pesrMuster: 'Flüssigkeitsdefizit (Verdacht) (P) aufgrund verminderten Durstempfindens, Gedächtnisstörung bei Demenz und fehlender Erinnerung tagsüber (E), erkennbar an kaum berührten Getränken, trockener Zunge, dunklem Urin sowie zunehmender Schläfrigkeit und Verwirrtheit (S). Ressourcen: trinkt gern Kaffee mit Milch, kann die Tasse selbst halten, Nachbarin kommt mittags (R). Die Zeichen werden ärztlich abgeklärt.',
    ressourcen: [
      { text: 'Kaffee-Ritual aus ihrer Zeit im Café', ist: true, warum: 'Biografischer Anknüpfungspunkt für Trinkanreize.' },
      { text: 'Nachbarin kommt mittags', ist: true, warum: 'Kann nach Absprache Getränke anbieten.' },
      { text: 'Singt gern', ist: true, warum: 'Gemeinsames Singen kann Kontakt und Wohlbefinden fördern.' },
      { text: 'Lebt allein', ist: false, warum: 'Einflussfaktor.' }
    ],
    ziele: [
      { text: 'Frau Wenzel trinkt ab sofort täglich die mit Ärztin oder Arzt vereinbarte Mindestmenge (z. B. 1300 ml), erfasst über ein Trinkprotokoll von Pflegedienst und Nachbarin; Überprüfung in 7 Tagen.', smart: true, warum: 'Messbar, terminiert, mit ärztlich vereinbarter Menge (Begleiterkrankungen beachten).' },
      { text: 'Frau Wenzel trinkt mehr.', smart: false, warum: 'Nicht messbar, nicht terminiert.' },
      { text: 'Trinkprotokoll führen.', smart: false, warum: 'Maßnahme.' }
    ],
    zielSchluessel: [
      { label: 'Person als Subjekt', stamm: ['frau wenzel', 'sie '] },
      { label: 'Menge', stamm: ['ml', 'liter', 'tassen', 'glaeser', 'menge'] },
      { label: 'Zeitraum/Termin', stamm: ['taeglich', 'tag', 'bis', 'woche'] },
      { label: 'Überprüfung', stamm: ['protokoll', 'ueberpr', 'evaluat'] }
    ],
    zielMuster: 'Frau Wenzel nimmt ab sofort täglich die ärztlich vereinbarte Mindesttrinkmenge zu sich (erfasst im gemeinsamen Trinkprotokoll von Pflegedienst und Nachbarin); Überprüfung in 7 Tagen.',
    massnahmen: [
      { text: 'Beobachtungen (Zunge, Urin, Bewusstseinslage) sofort an die Hausärztin weitergeben', geeignet: true, warum: 'Verwirrtheit und Schläfrigkeit können auf eine behandlungsbedürftige Dehydratation hinweisen.' },
      { text: 'Bei jedem Besuch gemeinsam eine Tasse Kaffee mit Milch trinken, Lieblingsgetränke sichtbar und greifbar hinstellen', geeignet: true, warum: 'Biografieorientiert, nutzt Rituale.' },
      { text: 'Mit Einverständnis von Frau Wenzel die Nachbarin einbinden: mittags ein Getränk anbieten und im Protokoll vermerken', geeignet: true, warum: 'Schließt die Versorgungslücke am Tag.' },
      { text: 'Frau Wenzel streng ermahnen, mehr zu trinken', geeignet: false, warum: 'Bei Demenz wirkungslos und kränkend.' },
      { text: 'Wasserreiche Speisen anbieten (z. B. Suppe, Obst)', geeignet: true, warum: 'Erhöht die Flüssigkeitsaufnahme ohne zusätzlichen Trinkdruck.' },
      { text: 'Getränke nur zu festen Mahlzeiten anbieten', geeignet: false, warum: 'Über den Tag verteilte, wiederholte Angebote sind wirksamer.' }
    ],
    erwartung: [
      'Warnzeichen erkannt und ärztliche Abklärung veranlasst (Grenze der Pflegeplanung).',
      'Kein „Verweigern“ unterstellt: Ursachen sind Durstempfinden und Demenz.',
      'Trinkmenge ärztlich abstimmen (z. B. bei Herz- oder Nierenerkrankung).',
      'Biografie (Café) und Nachbarin als Ressourcen genutzt, mit Einverständnis.',
      'Ziel messbar mit Protokoll und Evaluationstermin.'
    ]
  }
]

export const PLANUNG_HINWEIS = 'Freitexte werden nur grob automatisch ausgewertet: Die Software sucht nach Schlüsselbegriffen. Eine gute Formulierung kann andere Wörter verwenden – vergleichen Sie selbst mit Musterlösung und Erwartungshorizont, idealerweise gemeinsam mit Ihrer Praxisanleitung.'
