// Eigene Freitext- und Fallaufgaben der Prüfungssimulation mit Erwartungshorizont und Musterlösung.
// Alle Fälle sind fiktiv. Eigene Formulierungen, keine Dosierungen, keine Therapieempfehlungen.
import type { Kb } from './kompetenz'
import type { OperatorId } from './operatoren'
import { KO, MN, NF, PH, PW, meta } from './quellen'
import type { FreitextAufgabe, Kernaspekt, Schwierigkeit } from './typen'

/** Kernaspekt kurz anlegen */
export const k = (id: string, label: string, begriffe: string[], punkte = 1, tipp?: string): Kernaspekt => ({ id, label, begriffe, punkte, tipp })

type Roh = Omit<FreitextAufgabe, 'typ' | 'herkunft'>
const f = (a: Roh): FreitextAufgabe => ({ ...a, typ: 'freitext', herkunft: 'pruefung' })
const kb = (...x: Kb[]): Kb[] => x
const op = (o: OperatorId): OperatorId => o
const s = (x: Schwierigkeit): Schwierigkeit => x

export const FREITEXT_AUFGABEN: FreitextAufgabe[] = [
  /* ---------------- Kompetenzbereich I ---------------- */
  f({
    id: 'f-dekubitus-risiko', kb: kb(1), operator: op('nennen'), schwierigkeit: s(1), minuten: 4, deckel: 4,
    titel: 'Dekubitus – Risikofaktoren', meta: meta(MN.dnqpDekubitus, MN.icare),
    frage: 'Nennen Sie vier Faktoren, die das Risiko für die Entstehung eines Dekubitus erhöhen.',
    kernaspekte: [
      k('mob', 'Eingeschränkte Mobilität / Aktivität', ['immobil*', 'bettlägerig*', 'mobilität*', 'bewegungseinschränk*', 'bewegungsmangel', 'eigenbeweg*', 'aktivität*']),
      k('feucht', 'Feuchtigkeit der Haut (z. B. Inkontinenz, Schwitzen)', ['inkontinen*', 'feucht*', 'schwitz*', 'nässe']),
      k('ernaehrung', 'Mangelernährung / Flüssigkeitsmangel', ['mangelernähr*', 'ernährung*', 'kachex*', 'untergewicht*', 'eiweißmangel', 'flüssigkeitsmangel', 'exsikk*']),
      k('perfusion', 'Durchblutungsstörungen (z. B. pAVK, Diabetes)', ['durchblut*', 'perfusion*', 'pavk', 'diabet*', 'zentralisation']),
      k('sensibilitaet', 'Eingeschränkte Wahrnehmung (Sensibilität, Bewusstsein, Sedierung)', ['sensib*', 'wahrnehm*', 'lähmung*', 'sedier*', 'bewusstsein*', 'querschnitt*']),
      k('scher', 'Reibe- und Scherkräfte', ['scher*', 'reibung*', 'reibe*'])
    ],
    muster: 'Das Dekubitusrisiko steigt bei eingeschränkter Mobilität bzw. Aktivität, bei Feuchtigkeit der Haut (z. B. durch Inkontinenz oder Schwitzen), bei Mangelernährung und Flüssigkeitsmangel, bei Durchblutungsstörungen, bei eingeschränkter Wahrnehmung von Druck (Sensibilitätsstörungen, Sedierung) sowie durch Reibe- und Scherkräfte, z. B. beim Hochrutschen im Bett.'
  }),
  f({
    id: 'f-sturz-massnahmen', kb: kb(1), operator: op('beschreiben'), schwierigkeit: s(1), minuten: 8, deckel: 5,
    titel: 'Sturzprophylaxe im Krankenhaus', meta: meta(MN.dnqpSturz, MN.icare),
    fall: 'Frau Lindner, 83 Jahre, wurde wegen einer Pneumonie aufgenommen. Sie geht mit Rollator, trägt eine Brille und muss nachts zweimal zur Toilette. Vor zwei Monaten ist sie zu Hause gestürzt.',
    frage: 'Beschreiben Sie geeignete Maßnahmen zur Sturzprophylaxe bei Frau Lindner.',
    kernaspekte: [
      k('risiko', 'Sturzrisikofaktoren erfassen und regelmäßig neu einschätzen', ['sturzrisiko*', 'risikofaktor*', 'einschätz*', 'assessment', 'sturzanamnese', 'sturzereignis*'], 1, 'Am Anfang steht die Einschätzung der individuellen Risikofaktoren.'),
      k('umgebung', 'Umgebung sicher gestalten (Licht, Stolperfallen, Bett, Klingel)', ['stolper*', 'beleucht*', 'nachtlicht*', 'klingel*', 'bett niedrig', 'bremse*', 'umgebung*']),
      k('hilfsmittel', 'Hilfsmittel in Reichweite und funktionsfähig (Rollator, Brille)', ['rollator*', 'brille*', 'gehhilfe*', 'hilfsmittel*', 'hörgerät*', 'reichweite']),
      k('schuhe', 'Festes, geschlossenes, rutschfestes Schuhwerk', ['schuh*', 'rutschfest*', 'antirutsch*', 'hausschuh*']),
      k('toilette', 'Ausscheidung planen: Toilettengänge begleiten oder anbieten', ['toilette*', 'toilettengang*', 'toilettenstuhl*', 'nachtstuhl*', 'ausscheidung*', 'urinflasche*']),
      k('mobilitaet', 'Mobilität, Kraft und Balance fördern', ['balance*', 'kraft*', 'mobilisier*', 'mobilisation*', 'gleichgewicht*', 'bewegungsförder*']),
      k('beratung', 'Frau Lindner (und Angehörige) informieren und beraten', ['berat*', 'informier*', 'aufklär*', 'schul*', 'angehörig*'])
    ],
    muster: 'Zunächst werden die individuellen Sturzrisikofaktoren erfasst (früherer Sturz, Gangunsicherheit, nächtlicher Harndrang, Sehminderung, akute Erkrankung) und bei Veränderungen neu eingeschätzt. Die Umgebung wird sicher gestaltet: Nachtlicht, freie Wege ohne Stolperfallen, Bett in niedriger Position und gebremst, Klingel in Reichweite. Rollator und Brille stehen griffbereit am Bett, Frau Lindner trägt feste, rutschfeste Schuhe. Nächtliche Toilettengänge werden angeboten oder begleitet. Mobilität, Kraft und Balance werden gefördert, statt Bewegung einzuschränken. Frau Lindner und ihre Angehörigen werden über das Risiko und die Maßnahmen informiert.'
  }),
  f({
    id: 'f-pflegeprozess', kb: kb(1, 5), operator: op('erlaeutern'), schwierigkeit: s(1), minuten: 10, deckel: 6,
    titel: 'Pflegeprozess nach Fiechter und Meier', meta: meta(PW.fiechterMeier, PW.pflbg4, PW.icare),
    frage: 'Erläutern Sie die sechs Schritte des Pflegeprozesses nach Fiechter und Meier.',
    kernaspekte: [
      k('info', 'Informationssammlung', ['informationssammlung', 'information* samm*', 'anamnese', 'assessment', 'datenerheb*']),
      k('probleme', 'Probleme und Ressourcen erkennen', ['pflegeproblem*', 'probleme', 'ressourc*', 'pflegediagnos*']),
      k('ziele', 'Pflegeziele festlegen', ['pflegeziel*', 'ziel*']),
      k('massnahmen', 'Maßnahmen planen', ['maßnahmen plan*', 'maßnahmenplan*', 'planung', 'planen']),
      k('durchfuehrung', 'Maßnahmen durchführen', ['durchführ*', 'umsetz*']),
      k('evaluation', 'Wirkung beurteilen (Evaluation) – Regelkreis', ['evaluat*', 'wirkung beurteil*', 'überprüf*', 'regelkreis*', 'kreislauf'], 1, 'Die Evaluation schließt den Regelkreis – ohne sie ist der Prozess unvollständig.'),
      k('gemeinsam', 'Erläuterung: gemeinsam mit der pflegebedürftigen Person, vorbehaltene Aufgabe', ['gemeinsam*', 'vorbehalt*', 'beteilig*', 'partizip*'])
    ],
    muster: 'Der Pflegeprozess ist ein Regelkreis aus sechs Schritten: (1) Informationssammlung durch Gespräch, Beobachtung und Assessments; (2) Erkennen von Pflegeproblemen und Ressourcen; (3) Festlegen überprüfbarer Pflegeziele – wenn möglich gemeinsam mit der Person; (4) Planung der Maßnahmen (wer, was, wann, wie); (5) Durchführung nach Plan, Abweichungen werden begründet dokumentiert; (6) Beurteilung der Wirkung (Evaluation). Die Ergebnisse fließen in eine neue Informationssammlung ein. Die Steuerung des Pflegeprozesses ist nach § 4 PflBG Pflegefachpersonen vorbehalten.'
  }),
  f({
    id: 'f-smart-ziel', kb: kb(1), operator: op('begruenden'), schwierigkeit: s(2), minuten: 10,
    titel: 'Pflegeziel nach SMART', meta: meta(PW.doran, PW.icare),
    fall: 'Herr Brandt, 78 Jahre, lebt seit einem Schlaganfall im Pflegeheim. Laut Ein- und Ausfuhrprotokoll trinkt er seit Tagen deutlich weniger als vereinbart. Er sagt, er vergesse das Trinken, Kaffee und Apfelschorle möge er aber gern.',
    frage: 'Formulieren Sie für Herrn Brandt ein Pflegeziel und begründen Sie, warum es die SMART-Kriterien erfüllt.',
    kernaspekte: [
      k('spezifisch', 'Spezifisch: konkret auf die Trinkmenge bezogen', ['spezifisch*', 'konkret*', 'eindeutig*']),
      k('messbar', 'Messbar: Menge, Protokoll', ['messbar*', 'ml', 'milliliter', 'liter', 'trinkprotokoll*', 'bilanz*', 'menge']),
      k('akzeptiert', 'Attraktiv/akzeptiert: mit Herrn Brandt vereinbart, Vorlieben berücksichtigt', ['attraktiv*', 'akzeptiert*', 'vereinbart*', 'gemeinsam*', 'vorlieb*', 'kaffee', 'apfelschorle', 'abgestimmt*']),
      k('realistisch', 'Realistisch: erreichbar für ihn', ['realistisch*', 'erreichbar*']),
      k('terminiert', 'Terminiert: Zeitpunkt der Überprüfung', ['terminiert*', 'bis zum', 'bis', 'datum', 'zeitpunkt*', 'innerhalb'], 1, 'Ohne Termin lässt sich das Ziel nicht evaluieren.')
    ],
    muster: 'Beispielziel: „Herr Brandt trinkt ab morgen täglich die mit ihm und der Ärztin vereinbarte Trinkmenge, bevorzugt Kaffee und Apfelschorle; Überprüfung anhand des Trinkprotokolls in einer Woche.“ Begründung: spezifisch, weil es sich eindeutig auf die Trinkmenge bezieht; messbar über das Trinkprotokoll; akzeptiert, weil es mit Herrn Brandt vereinbart ist und seine Vorlieben nutzt; realistisch, weil die Menge mit ihm abgestimmt ist und Erinnerungshilfen das Vergessen ausgleichen; terminiert durch den festen Überprüfungszeitpunkt.'
  }),
  f({
    id: 'f-schmerz-demenz', kb: kb(1), operator: op('beschreiben'), schwierigkeit: s(2), minuten: 10, deckel: 5,
    titel: 'Schmerzeinschätzung bei Demenz', meta: meta(MN.dnqpSchmerz, MN.icare),
    fall: 'Frau Thiel, 84 Jahre, mit fortgeschrittener Demenz, kann auf Fragen kaum noch verbal antworten. Beim Lagern verzieht sie das Gesicht und stöhnt, sie wehrt die Körperpflege zunehmend ab.',
    frage: 'Beschreiben Sie, wie Sie bei Frau Thiel Schmerzen systematisch einschätzen.',
    kernaspekte: [
      k('selbst', 'Selbstauskunft so weit wie möglich versuchen (einfache Fragen, Skala)', ['selbstauskunft*', 'selbsteinschätz*', 'nachfrag*', 'skala*', 'fragen'], 1, 'Auch bei Demenz zuerst versuchen, ob eine einfache Selbstauskunft möglich ist.'),
      k('instrument', 'Fremdeinschätzung mit Beobachtungsinstrument (z. B. BESD/PAINAD)', ['besd', 'painad', 'bisad', 'fremdeinschätz*', 'beobachtungsinstrument*', 'assessmentinstrument*', 'instrument*']),
      k('verhalten', 'Schmerzhinweise im Verhalten beobachten (Mimik, Laute, Abwehr, Körperhaltung)', ['mimik*', 'gesichtsausdruck*', 'stöhn*', 'abwehr*', 'unruh*', 'körperhaltung*', 'verhalten*']),
      k('angehoerige', 'Angehörige und Bezugspersonen einbeziehen', ['angehörig*', 'bezugsperson*', 'familie*', 'tochter', 'sohn']),
      k('situationen', 'In Ruhe und bei Bewegung/Pflege einschätzen, im Verlauf wiederholen', ['ruhe', 'bewegung*', 'verlauf*', 'regelmäßig*', 'wiederhol*']),
      k('doku', 'Dokumentieren und ärztlich informieren', ['dokument*', 'arzt', 'ärzt*'])
    ],
    muster: 'Zuerst wird geprüft, ob Frau Thiel mit einfachen Fragen oder einer vereinfachten Skala Auskunft geben kann. Gelingt das nicht, erfolgt eine strukturierte Fremdeinschätzung mit einem Beobachtungsinstrument für Menschen mit Demenz (z. B. BESD oder PAINAD). Beobachtet werden Mimik, Lautäußerungen, Körperhaltung, Abwehr und Unruhe – in Ruhe und bei Bewegung bzw. Pflege. Angehörige liefern Hinweise auf frühere Schmerzäußerungen. Die Einschätzung wird regelmäßig wiederholt, dokumentiert und an die Ärztin bzw. den Arzt weitergegeben, damit die Behandlung angepasst werden kann.'
  }),
  f({
    id: 'f-notfall-xabcde', kb: kb(1, 3), operator: op('analysieren'), schwierigkeit: s(3), minuten: 15, deckel: 6,
    titel: 'Akute Atemnot nach OP', meta: meta(NF.atls, NF.news2, NF.icare),
    fall: 'Herr Krüger, 62 Jahre, zweiter Tag nach einer Bauchoperation. Bei Ihrer Runde ist er plötzlich unruhig und kurzatmig. Sie messen: Atemfrequenz 28/min, SpO₂ 88 % unter Raumluft, Puls 118/min, Blutdruck 100/60 mmHg. Er ist wach, aber ängstlich.',
    frage: 'Analysieren Sie die Situation nach dem xABCDE-Schema und leiten Sie Ihre Sofortmaßnahmen ab.',
    kernaspekte: [
      k('b', 'B-Problem erkennen: Tachypnoe und Sauerstoffsättigung zu niedrig', ['tachypno*', 'atemnot', 'hypox*', 'sättigung*', 'spo2', 'atemfrequenz*', 'b problem'], 1, 'Atemfrequenz und SpO₂ zeigen ein lebensbedrohliches B-Problem.'),
      k('c', 'C-Problem: Tachykardie, niedriger Blutdruck – Schockgefahr', ['tachykard*', 'schock*', 'hypoton*', 'kreislauf*', 'c problem']),
      k('hilfe', 'Sofort Hilfe holen: Arzt bzw. Notfallteam nach Standard', ['notfallteam*', 'arzt', 'ärzt*', 'hilfe', 'alarm*', 'met', 'notruf*']),
      k('lagerung', 'Oberkörperhochlagerung', ['oberkörper*', 'hochlager*', 'sitzend*', 'aufsetzen']),
      k('o2', 'Sauerstoffgabe nach Standard bzw. Anordnung', ['sauerstoff*', 'o2']),
      k('monitor', 'Kontinuierlich überwachen, nicht allein lassen, Werte dokumentieren', ['monitor*', 'überwach*', 'nicht allein*', 'beobacht*', 'vitalzeichen*']),
      k('ursache', 'Mögliche Ursachen mitdenken (z. B. Lungenembolie, Pneumonie, Blutung)', ['lungenembolie', 'embolie*', 'pneumonie*', 'blutung*', 'ursache*']),
      k('news', 'Frühwarnscore (NEWS2) als Begründung der Dringlichkeit', ['news*', 'frühwarn*', 'score*'])
    ],
    muster: 'x: kein Hinweis auf eine starke äußere Blutung. A: Atemweg frei, er spricht. B: Atemfrequenz 28/min und SpO₂ 88 % zeigen eine akute respiratorische Störung. C: Puls 118/min und Blutdruck 100/60 mmHg weisen auf eine Kreislaufbelastung bis hin zu beginnendem Schock hin. D: wach, aber unruhig – Unruhe kann Folge von Sauerstoffmangel sein. E: Wunde, Drainagen und Beine kontrollieren. Der NEWS2-Wert liegt im hohen Bereich. Sofortmaßnahmen: Notfallteam bzw. Ärztin oder Arzt sofort rufen, bei Herrn Krüger bleiben, Oberkörper hochlagern, Sauerstoff nach Standard bzw. Anordnung geben, kontinuierlich überwachen und dokumentieren, Notfallausrüstung bereitstellen. Mögliche Ursachen wie Lungenembolie, Pneumonie oder Blutung werden ärztlich abgeklärt.'
  }),
  f({
    id: 'f-reanimation', kb: kb(1), operator: op('begruenden'), schwierigkeit: s(1), minuten: 5,
    titel: 'Unterbrechungsfreie Thoraxkompressionen', meta: meta(NF.ercBls2025, NF.ercAls2025),
    frage: 'Begründen Sie, warum bei der Reanimation Unterbrechungen der Thoraxkompressionen so kurz wie möglich gehalten werden sollen.',
    kernaspekte: [
      k('fluss', 'Kompressionen erzeugen den einzigen Blutfluss', ['blutfluss*', 'kreislauf*', 'durchblut*', 'perfusion*', 'pumpen*']),
      k('organe', 'Gehirn und Herz werden mit Sauerstoff versorgt', ['gehirn*', 'hirn*', 'herzmuskel*', 'koronar*', 'sauerstoff*']),
      k('druck', 'Nach jeder Pause baut sich der Perfusionsdruck erst langsam wieder auf', ['aufbau*', 'aufbauen', 'perfusionsdruck*', 'druck*', 'abfall*', 'fällt']),
      k('ueberleben', 'Mehr Kompressionszeit verbessert Überlebenschance und neurologisches Ergebnis', ['überleb*', 'prognose*', 'outcome*', 'hirnschad*', 'neurolog*'])
    ],
    muster: 'Beim Kreislaufstillstand erzeugen nur die Thoraxkompressionen einen Blutfluss, der Gehirn und Herzmuskel mit Sauerstoff versorgt. Bei jeder Unterbrechung fällt der Perfusionsdruck sofort ab und muss nach Wiederbeginn über mehrere Kompressionen erst wieder aufgebaut werden. Je mehr Zeit ohne Kompressionen vergeht, desto geringer sind die Überlebenschance und die Aussicht auf ein gutes neurologisches Ergebnis. Deshalb werden Pausen – etwa für Rhythmusanalyse oder Helferwechsel – so kurz wie möglich gehalten.'
  }),
  f({
    id: 'f-entlassung', kb: kb(1, 3), operator: op('erlaeutern'), schwierigkeit: s(2), minuten: 12, deckel: 5,
    titel: 'Entlassungsmanagement', meta: meta(MN.dnqpEntlassung, MN.icare),
    fall: 'Frau Martens, 81 Jahre, lebt allein in einer Wohnung im dritten Stock ohne Aufzug. Nach einer operativ versorgten Oberschenkelhalsfraktur soll sie in wenigen Tagen entlassen werden. Ihr Sohn wohnt 200 km entfernt.',
    frage: 'Erläutern Sie die Aufgaben der Pflege im Entlassungsmanagement am Beispiel von Frau Martens.',
    kernaspekte: [
      k('assessment', 'Frühzeitig den poststationären Unterstützungsbedarf einschätzen', ['frühzeitig*', 'assessment*', 'einschätz*', 'bedarf*', 'versorgungsbedarf*']),
      k('plan', 'Individuellen Entlassungsplan erstellen', ['entlassungsplan*', 'plan*']),
      k('beratung', 'Patientin und Angehörige informieren, beraten, schulen', ['berat*', 'schul*', 'anleit*', 'informier*', 'sohn', 'angehörig*']),
      k('abstimmung', 'Mit Sozialdienst, Ärzten, ambulanten Diensten abstimmen', ['sozialdienst*', 'pflegedienst*', 'ambulant*', 'hausarzt*', 'interdisziplin*', 'interprofession*', 'abstimm*', 'physiotherap*']),
      k('hilfsmittel', 'Hilfsmittel und Versorgung zu Hause organisieren', ['hilfsmittel*', 'rollator*', 'toilettensitz*', 'pflegebett*', 'treppe*', 'hausnotruf*']),
      k('evaluation', 'Entlassung überprüfen, z. B. Kontakt nach der Entlassung', ['evaluat*', 'nachfass*', 'anruf*', 'telefon*', 'überprüf*', 'nach der entlassung'])
    ],
    muster: 'Das Entlassungsmanagement beginnt bei der Aufnahme: Der voraussichtliche Unterstützungsbedarf nach dem Aufenthalt wird früh eingeschätzt – bei Frau Martens etwa Treppen, Alleinleben und eingeschränkte Mobilität. Daraus entsteht ein individueller Entlassungsplan. Die Pflege informiert, berät und schult Frau Martens und ihren Sohn (z. B. sicheres Gehen mit Hilfsmittel). Sie stimmt sich mit Ärztinnen, Physiotherapie, Sozialdienst und ggf. einem ambulanten Pflegedienst ab und organisiert Hilfsmittel rechtzeitig. Vor der Entlassung wird geprüft, ob alles umgesetzt ist; ein Kontakt nach der Entlassung zeigt, ob die Versorgung zu Hause gelingt.'
  }),

  /* ---------------- Kompetenzbereich II ---------------- */
  f({
    id: 'f-vier-seiten', kb: kb(2), operator: op('analysieren'), schwierigkeit: s(2), minuten: 10,
    titel: 'Kommunikationsquadrat', meta: meta(KO.schulzVonThun, KO.icare),
    fall: 'Herr Petersen, 70 Jahre, schiebt beim Mittagessen den Teller weg und sagt zur Pflegefachperson: „Das Essen ist ja schon wieder kalt.“',
    frage: 'Analysieren Sie die Aussage von Herrn Petersen mithilfe des Kommunikationsquadrats nach Schulz von Thun.',
    kernaspekte: [
      k('sach', 'Sachinhalt: Das Essen ist kalt', ['sachinhalt*', 'sachebene*', 'sachseite*', 'sach ohr', 'sachohr']),
      k('selbst', 'Selbstoffenbarung: z. B. Ärger, Enttäuschung', ['selbstoffenbar*', 'selbstkundgabe*', 'ärger*', 'enttäusch*', 'unzufried*']),
      k('beziehung', 'Beziehung: z. B. „Ihr kümmert euch nicht genug um mich“', ['beziehung*']),
      k('appell', 'Appell: z. B. „Wärmen Sie mir das Essen auf“', ['appell*', 'aufforder*', 'aufwärm*', 'warm machen', 'wärmen']),
      k('ohren', 'Empfangsseite: Mit welchem „Ohr“ gehört wird, prägt die Reaktion', ['ohr*', 'empfäng*', 'hören', 'gehört'], 1, 'Zur Analyse gehört auch die Empfangsseite (vier Ohren).')
    ],
    muster: 'Auf der Sachebene teilt Herr Petersen mit, dass das Essen kalt ist. In der Selbstoffenbarung zeigt er Ärger oder Enttäuschung, vielleicht auch Appetitlosigkeit. Auf der Beziehungsebene kann mitschwingen, dass er sich nicht ausreichend beachtet fühlt („schon wieder“). Der Appell lautet etwa: „Bringen Sie mir warmes Essen.“ Wie die Pflegefachperson reagiert, hängt davon ab, mit welchem Ohr sie hört: Mit dem Beziehungsohr fühlt sie sich angegriffen, mit dem Appellohr bietet sie an, das Essen aufzuwärmen, mit dem Selbstoffenbarungsohr fragt sie nach seinem Befinden.'
  }),
  f({
    id: 'f-aktives-zuhoeren', kb: kb(2), operator: op('beschreiben'), schwierigkeit: s(1), minuten: 6, deckel: 4,
    titel: 'Aktives Zuhören', meta: meta(KO.rogers1951, KO.rogersFarson, KO.icare),
    frage: 'Beschreiben Sie vier Merkmale des aktiven Zuhörens.',
    kernaspekte: [
      k('zuwendung', 'Zugewandte Körperhaltung, Blickkontakt, Nicken', ['blickkontakt*', 'zugewandt*', 'zuwendung*', 'körperhaltung*', 'nicken', 'nickt']),
      k('paraphrase', 'Paraphrasieren: Gehörtes mit eigenen Worten wiedergeben', ['paraphras*', 'eigenen worten', 'wiedergeb*', 'zusammenfass*', 'spiegeln']),
      k('verbalisieren', 'Gefühle verbalisieren', ['verbalis*', 'gefühl*', 'emotion*']),
      k('nachfragen', 'Nachfragen, offene Fragen', ['nachfrag*', 'offene frage*', 'rückfrag*']),
      k('ausreden', 'Ausreden lassen, Pausen zulassen', ['ausreden', 'unterbrech*', 'pause*', 'schweigen']),
      k('haltung', 'Empathische, wertschätzende Grundhaltung', ['empath*', 'einfühl*', 'wertschätz*', 'akzeptanz*', 'kongruen*'])
    ],
    muster: 'Beim aktiven Zuhören wendet sich die Pflegefachperson dem Gegenüber körperlich zu, hält Blickkontakt und signalisiert Aufmerksamkeit (Nicken, kurze Bestätigungen). Sie lässt ausreden und hält Pausen aus. Sie gibt Gehörtes mit eigenen Worten wieder (Paraphrasieren), um das Verständnis zu sichern, und spricht wahrgenommene Gefühle an (Verbalisieren). Offene Nachfragen helfen, das Anliegen zu klären. Grundlage ist eine empathische, wertschätzende Haltung.'
  }),
  f({
    id: 'f-beratung-fuss', kb: kb(2, 1), operator: op('erlaeutern'), schwierigkeit: s(2), minuten: 12, deckel: 6,
    titel: 'Beratung zur Fußbeobachtung', meta: meta(PH.nvlDiabetes, PW.icare),
    fall: 'Frau Schulte, 58 Jahre, hat seit Kurzem einen Diabetes mellitus Typ 2. Sie soll lernen, ihre Füße selbst zu beobachten, um Verletzungen früh zu erkennen. Sie wirkt aufgeschlossen, sagt aber: „Mit meinen Füßen war doch nie was.“',
    frage: 'Erläutern Sie, wie Sie das Beratungsgespräch mit Frau Schulte planen, durchführen und auswerten.',
    kernaspekte: [
      k('ausgangslage', 'Ausgangslage erfassen: Vorwissen, Einstellung, Bedürfnisse', ['vorwissen*', 'wissensstand*', 'ausgangs*', 'einstellung*', 'bedürfnis*', 'motivation*']),
      k('ziel', 'Beratungsziel gemeinsam vereinbaren', ['ziel*', 'vereinbar*']),
      k('rahmen', 'Ruhigen Rahmen und Zeit einplanen', ['ruhig*', 'ungestört*', 'zeit*', 'rahmen*', 'raum']),
      k('inhalt', 'Inhalte: tägliche Fußkontrolle, Spiegel, Verletzungen, passendes Schuhwerk', ['fußkontroll*', 'täglich*', 'spiegel*', 'verletz*', 'schuhwerk*', 'schuhe', 'druckstell*']),
      k('sprache', 'Verständliche Sprache, Materialien', ['verständlich*', 'laien*', 'fachbegriff*', 'broschür*', 'material*', 'flyer*']),
      k('ueben', 'Anleiten und selbst üben lassen', ['anleit*', 'üben', 'übt', 'demonstr*', 'vormach*', 'zeigen']),
      k('evaluation', 'Verständnis überprüfen und dokumentieren', ['überprüf*', 'evaluat*', 'rückfrag*', 'wiederholen lass*', 'teach back', 'dokument*'])
    ],
    muster: 'Planung: Vorwissen, Einstellung („war nie was“) und Fragen von Frau Schulte werden erfasst, ein ruhiger Rahmen ohne Störungen wird eingeplant. Durchführung: Gemeinsam wird ein Ziel vereinbart, etwa dass sie ihre Füße täglich selbst kontrolliert. Die Pflegefachperson erklärt in verständlicher Sprache, warum Diabetes das Empfinden und die Wundheilung an den Füßen beeinträchtigen kann, zeigt die Kontrolle (Fußsohle mit Spiegel, Zehenzwischenräume, Druckstellen, Verletzungen) und lässt Frau Schulte selbst üben. Auch passendes Schuhwerk wird besprochen; schriftliches Material unterstützt. Auswertung: Frau Schulte erklärt das Vorgehen mit eigenen Worten, offene Fragen werden geklärt, das Gespräch wird dokumentiert und ein Folgetermin vereinbart.'
  }),
  f({
    id: 'f-isbar', kb: kb(2, 3), operator: op('nennen'), schwierigkeit: s(1), minuten: 5, deckel: 5,
    titel: 'ISBAR', meta: meta(KO.who2007, KO.leonard),
    frage: 'Nennen Sie die Elemente des ISBAR-Schemas mit jeweils einem typischen Inhalt.',
    kernaspekte: [
      k('i', 'I – Identifikation (eigener Name, Patientin/Patient)', ['identifikation*', 'identität*', 'vorstell*']),
      k('s', 'S – Situation (aktuelles Problem)', ['situation*']),
      k('b', 'B – Background/Hintergrund (Vorgeschichte, Diagnosen)', ['background*', 'hintergrund*', 'vorgeschichte*']),
      k('a', 'A – Assessment/Einschätzung (Vitalzeichen, eigene Einschätzung)', ['assessment*', 'einschätz*', 'beurteil*']),
      k('r', 'R – Recommendation/Empfehlung (Bitte, nächster Schritt)', ['recommendation*', 'empfehl*', 'bitte*', 'anliegen*'])
    ],
    muster: 'I – Identifikation: eigener Name, Funktion, Station sowie Name und Alter der Patientin bzw. des Patienten. S – Situation: das aktuelle Problem in einem Satz. B – Background: relevante Vorgeschichte, Diagnosen, bisherige Behandlung. A – Assessment: aktuelle Messwerte und die eigene Einschätzung. R – Recommendation: konkrete Bitte bzw. Empfehlung, z. B. „Bitte kommen Sie in den nächsten zehn Minuten.“'
  }),
  f({
    id: 'f-ethik-duschen', kb: kb(2, 4), operator: op('beurteilen'), schwierigkeit: s(3), minuten: 15, deckel: 6,
    titel: 'Autonomie und Fürsorge', meta: meta(PW.beauchamp, PW.icn, PW.bgb630d),
    fall: 'Frau Wagner, 79 Jahre, lebt im Pflegeheim und ist einwilligungsfähig. Sie möchte nur zweimal pro Woche duschen und sich sonst am Waschbecken waschen. Ihre Tochter verlangt, dass die Mutter täglich geduscht wird – „sonst verwahrlost sie“.',
    frage: 'Beurteilen Sie die Situation unter Berücksichtigung ethischer Prinzipien und kommen Sie zu einer begründeten Entscheidung.',
    kernaspekte: [
      k('autonomie', 'Prinzip Autonomie / Selbstbestimmung', ['autonom*', 'selbstbestimm*', 'wille*', 'wunsch*']),
      k('einwilligung', 'Einwilligungsfähigkeit: ihre Entscheidung ist maßgeblich', ['einwilligungsfähig*', 'einwillig*', 'entscheidungsfähig*']),
      k('fuersorge', 'Fürsorge und Nichtschaden abwägen (Haut, Hygiene, Wohlbefinden)', ['fürsorge*', 'wohltun*', 'nichtschaden*', 'nicht schaden*', 'hautzustand*', 'hygiene*']),
      k('tochter', 'Gespräch mit der Tochter: Sorgen ernst nehmen, Situation erklären', ['tochter', 'angehörig*', 'gespräch*', 'sorge*']),
      k('alternativen', 'Kompromisse und Alternativen anbieten', ['kompromiss*', 'alternativ*', 'waschbecken*', 'teilwäsch*', 'angebot*']),
      k('urteil', 'Urteil: Der Wille von Frau Wagner hat Vorrang, Pflege wird angepasst und dokumentiert', ['vorrang*', 'respektier*', 'akzeptier*', 'urteil*', 'entscheid*'], 1, 'Beim Operator „Beurteilen“ muss am Ende ein klares, begründetes Urteil stehen.')
    ],
    muster: 'Im Mittelpunkt steht das Prinzip der Autonomie: Frau Wagner ist einwilligungsfähig, die Entscheidung über ihre Körperpflege liegt bei ihr. Das Prinzip der Fürsorge verlangt, auf Haut, Hygiene und Wohlbefinden zu achten – eine Waschung am Waschbecken erfüllt diese Anforderungen, ein Schaden ist nicht zu erwarten. Die Sorge der Tochter wird ernst genommen: In einem Gespräch (mit Einverständnis von Frau Wagner) erklärt die Pflegefachperson die Situation und bietet Kompromisse an, etwa feste Duschtage und Unterstützung am Waschbecken. Urteil: Der Wunsch von Frau Wagner hat Vorrang; die Pflegeplanung wird entsprechend angepasst, der Hautzustand beobachtet und das Vorgehen dokumentiert.'
  }),

  /* ---------------- Kompetenzbereich III ---------------- */
  f({
    id: 'f-delegation', kb: kb(3, 4), operator: op('erlaeutern'), schwierigkeit: s(2), minuten: 10, deckel: 5,
    titel: 'Delegation im qualifikationsgemischten Team', meta: meta(PW.pflbg4, PW.icare),
    frage: 'Erläutern Sie, was Sie beachten müssen, wenn Sie als Pflegefachperson Aufgaben an eine Pflegehilfskraft delegieren.',
    kernaspekte: [
      k('qualifikation', 'Qualifikation und Kompetenz der Person prüfen', ['qualifikation*', 'kompetenz*', 'fähigkeit*', 'können', 'ausbildung*']),
      k('vorbehalt', 'Vorbehaltene Aufgaben (§ 4 PflBG) sind nicht delegierbar', ['vorbehalt*', 'pflbg', '§ 4', 'nicht delegierbar'], 1, 'Erhebung des Pflegebedarfs, Steuerung des Pflegeprozesses und Evaluation bleiben bei der Pflegefachperson.'),
      k('anordnung', 'Anordnungsverantwortung bleibt bei der delegierenden Person', ['anordnungsverantwort*', 'auswahlverantwort*', 'verantwortung bleibt', 'verantwortung*']),
      k('durchfuehrung', 'Durchführungsverantwortung liegt bei der ausführenden Person', ['durchführungsverantwort*', 'übernahmeverantwort*']),
      k('anleitung', 'Klare Information und Anleitung', ['anleit*', 'information*', 'klar*', 'eindeutig*', 'absprach*']),
      k('kontrolle', 'Kontrolle und Rückmeldung', ['kontroll*', 'rückmeld*', 'überprüf*', 'überwach*'])
    ],
    muster: 'Vor der Delegation prüft die Pflegefachperson, ob die Aufgabe überhaupt delegiert werden darf – die vorbehaltenen Aufgaben nach § 4 PflBG (Erhebung und Feststellung des Pflegebedarfs, Organisation, Gestaltung und Steuerung des Pflegeprozesses, Analyse, Evaluation und Sicherung der Pflegequalität) bleiben bei ihr. Sie wählt eine Person aus, die über die nötige Qualifikation und Erfahrung verfügt (Auswahl- und Anordnungsverantwortung). Die Aufgabe wird klar und eindeutig übertragen, mit Hinweisen auf Besonderheiten und auf Situationen, in denen Rückmeldung nötig ist. Die ausführende Person trägt die Durchführungsverantwortung und darf ablehnen, wenn sie sich nicht kompetent fühlt. Abschließend kontrolliert die Pflegefachperson die Durchführung und holt Rückmeldung ein.'
  }),
  f({
    id: 'f-r-regeln', kb: kb(3), operator: op('nennen'), schwierigkeit: s(1), minuten: 5, deckel: 6,
    titel: 'Sichere Arzneimittelgabe (R-Regeln)', meta: meta(PH.apsAmts, PH.doccheck10R, PH.icare),
    frage: 'Nennen Sie sechs Regeln zur sicheren Verabreichung von Arzneimitteln.',
    kernaspekte: [
      k('patient', 'Richtige Patientin / richtiger Patient', ['richtiger patient*', 'richtige patient*', 'richtige person*', 'patient*', 'identität*']),
      k('arzneimittel', 'Richtiges Arzneimittel', ['richtiges arzneimittel*', 'richtiges medikament*', 'arzneimittel*', 'medikament*', 'wirkstoff*']),
      k('dosis', 'Richtige Dosierung', ['dosis*', 'dosier*', 'menge']),
      k('applikation', 'Richtige Applikationsart', ['applikation*', 'verabreichungsweg*', 'art der verabreichung', 'darreichung*', 'weg']),
      k('zeit', 'Richtiger Zeitpunkt', ['zeitpunkt*', 'uhrzeit*', 'zeit']),
      k('doku', 'Richtige Dokumentation', ['dokument*']),
      k('weitere', 'Weitere Regeln, z. B. richtige Aufbewahrung, Haltbarkeit, Information', ['aufbewahr*', 'haltbar*', 'verfall*', 'lagerung*', 'information*', 'aufklär*', 'beobacht*'])
    ],
    muster: 'Die klassischen R-Regeln lauten: richtige Patientin bzw. richtiger Patient, richtiges Arzneimittel, richtige Dosierung, richtige Applikationsart, richtiger Zeitpunkt und richtige Dokumentation. Je nach Lehrbuch und Einrichtung kommen weitere Regeln hinzu, etwa richtige Aufbewahrung und Haltbarkeit, Information der Patientin oder des Patienten und Beobachtung der Wirkung.'
  }),
  f({
    id: 'f-telefonische-anordnung', kb: kb(3, 4), operator: op('begruenden'), schwierigkeit: s(2), minuten: 10, deckel: 5,
    titel: 'Mündliche Anordnung in der Nacht', meta: meta(PW.bgb630f, PW.icare, PH.apsAmts),
    fall: 'Im Nachtdienst ruft eine Pflegefachperson wegen starker Schmerzen von Frau Klein den diensthabenden Arzt an. Er ordnet am Telefon ein Bedarfsmedikament an und sagt, er komme erst morgen früh auf die Station.',
    frage: 'Begründen Sie, wie Sie mit dieser telefonischen Anordnung umgehen.',
    kernaspekte: [
      k('wiederholen', 'Anordnung wiederholen und bestätigen lassen (Closed Loop / Read back)', ['wiederhol*', 'zurücklesen', 'read back', 'closed loop', 'bestätig*']),
      k('doku', 'Sofort dokumentieren: Inhalt, Uhrzeit, Name der anordnenden Person', ['dokument*', 'uhrzeit*', 'name*', 'notier*']),
      k('gegenzeichnung', 'Zeitnahe schriftliche Bestätigung durch den Arzt (Gegenzeichnung) nach Hausstandard', ['gegenzeichn*', 'abzeichn*', 'unterschr*', 'schriftlich*', 'nachträglich*', 'hausstandard*', 'standard*']),
      k('sicherheit', 'Begründung Patientensicherheit: Hör- und Verständnisfehler vermeiden', ['missverständ*', 'verwechsl*', 'hörfehler*', 'patientensicherheit*', 'sicherheit*', 'fehler*']),
      k('recht', 'Begründung rechtlich: Nachweis, Haftung, Dokumentationspflicht', ['haft*', 'recht*', 'beweis*', 'nachweis*', '630f', 'pflicht*']),
      k('beobachtung', 'Wirkung beobachten und bei Bedarf erneut informieren', ['wirkung*', 'beobacht*', 'erneut*', 'nochmal*', 'verlauf*'])
    ],
    muster: 'Telefonische Anordnungen sind fehleranfällig, deshalb wird die Anordnung (Präparat, Menge, Applikationsart, Zeitpunkt) laut wiederholt und vom Arzt bestätigt (Closed Loop). Sie wird sofort mit Uhrzeit und Namen des anordnenden Arztes dokumentiert und – nach Hausstandard – zeitnah vom Arzt gegengezeichnet. Das dient der Patientensicherheit (Hör- und Verwechslungsfehler werden vermieden) und der rechtlichen Absicherung: Die Dokumentation ist Pflicht und dient im Streitfall als Nachweis. Nach der Gabe beobachtet die Pflegefachperson die Wirkung und informiert erneut, wenn die Schmerzen nicht nachlassen.'
  }),
  f({
    id: 'f-uebergabe', kb: kb(3, 2), operator: op('analysieren'), schwierigkeit: s(2), minuten: 12, deckel: 5,
    titel: 'Übergabe an der Schnittstelle', meta: meta(KO.who2007, KO.leonard, PW.stgb203),
    fall: 'Bei der Schichtübergabe im Flur sagt eine Kollegin: „Frau Roth in Zimmer 4 ist heute irgendwie komisch, schaut mal nach.“ Weitere Informationen gibt es nicht. Zwei Stunden später finden Sie Frau Roth verwirrt und mit Fieber vor.',
    frage: 'Analysieren Sie die Übergabesituation und zeigen Sie Verbesserungsmöglichkeiten auf.',
    kernaspekte: [
      k('struktur', 'Fehlende Struktur – Schema wie ISBAR nutzen', ['struktur*', 'isbar', 'sbar', 'schema*']),
      k('unpraezise', 'Unpräzise, wertende Formulierung („komisch“)', ['unpräzis*', 'ungenau*', 'wertend*', 'subjektiv*', 'komisch', 'vage*']),
      k('fakten', 'Fehlende Fakten: Vitalzeichen, Beobachtungen, Veränderung', ['vitalzeichen*', 'fakten*', 'messwert*', 'temperatur*', 'beobachtung*', 'befund*']),
      k('auftrag', 'Kein konkreter Auftrag, keine Dringlichkeit', ['auftrag*', 'empfehl*', 'dringlich*', 'konkret*', 'zuständig*']),
      k('datenschutz', 'Datenschutz/Schweigepflicht im Flur gefährdet', ['datenschutz*', 'schweigepflicht*', 'flur*', 'vertraulich*', 'mithör*']),
      k('ort', 'Strukturierte Übergabe am Bett bzw. ungestört', ['bett*', 'bedside', 'patientennah*', 'ungestört*', 'dienstzimmer*'])
    ],
    muster: 'Die Übergabe ist unstrukturiert und unpräzise: „irgendwie komisch“ ist eine wertende Beschreibung ohne beobachtbare Fakten. Es fehlen Vitalzeichen, die konkrete Veränderung (z. B. neue Verwirrtheit), der Hintergrund und ein Auftrag mit Dringlichkeit. Dadurch wurde eine mögliche Infektion zu spät erkannt. Zudem fand die Übergabe im Flur statt, wo Dritte mithören können – das widerspricht der Schweigepflicht. Verbesserungen: Übergabe nach ISBAR, mit Messwerten und klarer Empfehlung („Bitte Temperatur und Bewusstsein in einer Stunde kontrollieren“), in einem geschützten Raum oder am Bett mit Einbezug der Patientin.'
  }),

  /* ---------------- Kompetenzbereich IV ---------------- */
  f({
    id: 'f-schweigepflicht', kb: kb(4), operator: op('erlaeutern'), schwierigkeit: s(1), minuten: 8, deckel: 4,
    titel: 'Auskunft am Telefon', meta: meta(PW.stgb203, PW.dsgvo, PW.icare),
    fall: 'Ein Mann ruft auf der Station an, stellt sich als Nachbar von Herrn Dietz vor und möchte wissen, wie es ihm nach der Operation geht.',
    frage: 'Erläutern Sie Ihr Vorgehen unter Bezug auf die rechtlichen Grundlagen.',
    kernaspekte: [
      k('203', 'Schweigepflicht (§ 203 StGB)', ['schweigepflicht*', '203', 'stgb', 'privatgeheimnis*']),
      k('keine', 'Keine Auskunft ohne Einwilligung des Patienten', ['keine auskunft*', 'keine information*', 'einwillig*', 'zustimm*', 'entbind*', 'einverständnis*']),
      k('identitaet', 'Identität am Telefon nicht überprüfbar', ['identität*', 'nicht überprüf*', 'nicht prüf*', 'unbekannt*']),
      k('datenschutz', 'Datenschutz: Gesundheitsdaten besonders geschützt (DSGVO)', ['datenschutz*', 'dsgvo', 'gesundheitsdaten*']),
      k('weg', 'Höflich ablehnen und Weg aufzeigen (Patient fragen, Rückruf)', ['höflich*', 'rückruf*', 'patient selbst', 'ausricht*', 'weiterleit*', 'nachricht*'])
    ],
    muster: 'Pflegefachpersonen unterliegen der Schweigepflicht nach § 203 StGB; Gesundheitsdaten sind zudem nach der DSGVO besonders geschützt. Ohne Einwilligung von Herrn Dietz dürfen keine Auskünfte gegeben werden – schon die Bestätigung, dass er auf der Station liegt, kann problematisch sein. Am Telefon lässt sich die Identität des Anrufers außerdem nicht prüfen. Daher lehnt die Pflegefachperson höflich ab, bietet an, Herrn Dietz eine Nachricht auszurichten, und klärt mit ihm, wer künftig Auskunft erhalten darf.'
  }),
  f({
    id: 'f-fem-bettgitter', kb: kb(4, 1), operator: op('beurteilen'), schwierigkeit: s(3), minuten: 15, deckel: 6,
    titel: 'Bettgitter in der Nacht', meta: meta(PW.stgb239, PW.bgb1831, MN.dnqpSturz),
    fall: 'Herr Hartmann, 84 Jahre, mit Demenz, lebt im Pflegeheim. Er steht nachts häufig auf und ist vor einer Woche gestürzt. Der Nachtdienst schlägt vor, ab sofort nachts beide Bettgitter hochzuziehen. Herr Hartmann kann dazu nicht wirksam einwilligen.',
    frage: 'Beurteilen Sie den Vorschlag aus rechtlicher und fachlicher Sicht.',
    kernaspekte: [
      k('fem', 'Bettgitter = freiheitsentziehende Maßnahme', ['freiheitsentzieh*', 'fem', 'freiheitsberaub*', '239'], 1, 'Zuerst die Maßnahme rechtlich einordnen.'),
      k('genehmigung', 'Ohne Einwilligung: Einwilligung des Betreuers/Bevollmächtigten und Genehmigung des Betreuungsgerichts nötig', ['betreuungsgericht*', 'gericht*', 'genehmig*', 'betreuer*', 'bevollmächtig*', '1831']),
      k('risiko', 'Fachlich: Übersteigen erhöht Verletzungsgefahr, Mobilität sinkt', ['übersteig*', 'überklett*', 'verletz*', 'sturzhöhe*', 'mobilität*', 'unruh*']),
      k('alternativen', 'Alternativen: Niedrigbett, Sensormatte, Hüftprotektoren, Begleitung', ['niedrigbett*', 'niederflurbett*', 'sensormatte*', 'matte*', 'hüftprotektor*', 'alternativ*', 'nachtlicht*', 'begleit*']),
      k('ursachen', 'Ursachen des nächtlichen Aufstehens klären (Toilette, Schmerz, Unruhe)', ['ursache*', 'toilette*', 'harndrang*', 'schmerz*', 'hunger*', 'warum']),
      k('team', 'Fallbesprechung im Team, Dokumentation', ['fallbesprech*', 'team*', 'dokument*']),
      k('urteil', 'Urteil: so nicht zulässig – mildere Mittel zuerst', ['nicht zulässig*', 'unzulässig*', 'milder*', 'verhältnismäßig*', 'ultima ratio', 'letztes mittel'])
    ],
    muster: 'Hochgezogene Bettgitter hindern Herrn Hartmann am Verlassen des Betts und sind damit eine freiheitsentziehende Maßnahme. Ohne seine wirksame Einwilligung wäre das eine Freiheitsberaubung (§ 239 StGB), sofern nicht der Betreuer bzw. Bevollmächtigte einwilligt und das Betreuungsgericht genehmigt (§ 1831 BGB) – Ausnahmen gelten nur in einer akuten Notlage. Fachlich ist der Nutzen zweifelhaft: Menschen mit Demenz versuchen oft, über das Gitter zu steigen, und stürzen dann aus größerer Höhe; zudem nimmt die Mobilität ab. Zunächst sind Ursachen des Aufstehens (Toilettengang, Schmerz, Unruhe) zu klären und mildere Mittel einzusetzen: Niedrigbett, Sensormatte, Nachtlicht, Hüftprotektoren, Toilettengänge anbieten. Urteil: Der Vorschlag ist so nicht zulässig; das Vorgehen wird im Team besprochen und dokumentiert.'
  }),
  f({
    id: 'f-dokumentation', kb: kb(4), operator: op('begruenden'), schwierigkeit: s(1), minuten: 8, deckel: 4,
    titel: 'Bedeutung der Pflegedokumentation', meta: meta(PW.bgb630f, PW.einstep, PW.icare),
    frage: 'Begründen Sie die Bedeutung einer vollständigen und zeitnahen Pflegedokumentation.',
    kernaspekte: [
      k('recht', 'Rechtliche Pflicht und Beweismittel (z. B. § 630f BGB, Haftung)', ['630f', 'pflicht*', 'beweis*', 'haft*', 'recht*']),
      k('kontinuitaet', 'Informationsweitergabe und Kontinuität der Versorgung', ['kontinuität*', 'information*', 'übergabe*', 'kommunikation*', 'weitergab*']),
      k('qualitaet', 'Qualitätssicherung und Nachvollziehbarkeit', ['qualität*', 'nachvollzieh*', 'transparen*']),
      k('prozess', 'Grundlage für Pflegeprozess und Evaluation', ['pflegeprozess*', 'evaluat*', 'verlauf*', 'planung*']),
      k('abrechnung', 'Leistungsnachweis / Abrechnung', ['abrechnung*', 'leistungsnachweis*', 'nachweis*'])
    ],
    muster: 'Die Dokumentation ist rechtlich vorgeschrieben (z. B. § 630f BGB) und dient im Haftungsfall als Beweismittel – was nicht dokumentiert ist, gilt im Zweifel als nicht erfolgt. Sie sichert die Weitergabe von Informationen zwischen Schichten und Berufsgruppen und damit die Kontinuität der Versorgung. Sie macht Pflege nachvollziehbar und ist Grundlage der Qualitätssicherung sowie der Evaluation im Pflegeprozess. Außerdem belegt sie erbrachte Leistungen für die Abrechnung.'
  }),
  f({
    id: 'f-haendedesinfektion', kb: kb(4, 1), operator: op('nennen'), schwierigkeit: s(1), minuten: 5, deckel: 5,
    titel: 'Fünf Momente der Händedesinfektion', meta: meta(MN.who2009, MN.krinkoHaende),
    frage: 'Nennen Sie die fünf Indikationen der hygienischen Händedesinfektion nach WHO.',
    kernaspekte: [
      k('vor-kontakt', 'Vor Patientenkontakt', ['vor patientenkontakt*', 'vor dem patientenkontakt*', 'vor kontakt*', 'vor dem kontakt*']),
      k('aseptisch', 'Vor aseptischen Tätigkeiten', ['aseptisch*']),
      k('infektioes', 'Nach Kontakt mit potenziell infektiösem Material', ['infektiös*', 'körperflüssigkeit*', 'ausscheidung*', 'kontaminiert*']),
      k('nach-kontakt', 'Nach Patientenkontakt', ['nach patientenkontakt*', 'nach dem patientenkontakt*', 'nach kontakt*', 'nach dem kontakt*']),
      k('umgebung', 'Nach Kontakt mit der unmittelbaren Patientenumgebung', ['umgebung*'])
    ],
    muster: '1. vor Patientenkontakt, 2. vor aseptischen Tätigkeiten, 3. nach Kontakt mit potenziell infektiösen Materialien (z. B. Körperflüssigkeiten), 4. nach Patientenkontakt, 5. nach Kontakt mit der unmittelbaren Patientenumgebung.'
  }),

  /* ---------------- Kompetenzbereich V ---------------- */
  f({
    id: 'f-ebn', kb: kb(5), operator: op('erlaeutern'), schwierigkeit: s(2), minuten: 12, deckel: 6,
    titel: 'Evidence-based Nursing', meta: meta(PW.behrensLanger, PW.icare),
    frage: 'Erläutern Sie die Schritte der Methode Evidence-based Nursing nach Behrens und Langer.',
    kernaspekte: [
      k('auftrag', 'Auftrag klären – in der Begegnung mit der pflegebedürftigen Person', ['auftrag*', 'begegnung*', 'aufgabenklär*']),
      k('frage', 'Fragestellung formulieren (z. B. PICO)', ['fragestellung*', 'frage formulier*', 'pico']),
      k('recherche', 'Literaturrecherche in Datenbanken', ['recherch*', 'literatur*', 'datenbank*', 'studien']),
      k('kritisch', 'Kritische Beurteilung der Studien', ['kritisch*', 'beurteil*', 'bewert*', 'güte*', 'evidenzstufe*']),
      k('umsetzung', 'Implementierung/Adaptation – mit der Person entscheiden', ['implement*', 'umsetz*', 'adapt*', 'anwend*']),
      k('evaluation', 'Evaluation', ['evaluat*', 'überprüf*'])
    ],
    muster: 'Evidence-based Nursing verbindet Forschungsergebnisse mit der Erfahrung der Pflegenden und den Wünschen der pflegebedürftigen Person. Nach Behrens und Langer folgen sechs Schritte: (1) Auftragsklärung in der Begegnung mit der Person, (2) Formulieren einer beantwortbaren Fragestellung (z. B. nach PICO), (3) Literaturrecherche in Fachdatenbanken, (4) kritische Beurteilung der gefundenen Studien, (5) Implementierung bzw. Adaptation – die Entscheidung wird gemeinsam mit der Person getroffen und umgesetzt, (6) Evaluation der Wirkung.'
  }),
  f({
    id: 'f-expertenstandard', kb: kb(5, 4), operator: op('beschreiben'), schwierigkeit: s(2), minuten: 10, deckel: 4,
    titel: 'Expertenstandards des DNQP', meta: meta(MN.dnqp, MN.icare),
    frage: 'Beschreiben Sie Aufbau und Bedeutung der Expertenstandards des DNQP.',
    kernaspekte: [
      k('kriterien', 'Struktur-, Prozess- und Ergebniskriterien', ['strukturkriteri*', 'prozesskriteri*', 'ergebniskriteri*', 'struktur prozess ergebnis']),
      k('ebenen', 'Ebenen: Pflegefachperson und Einrichtung', ['einrichtung*', 'ebene*', 'organisation*']),
      k('evidenz', 'Evidenzbasiert: Literaturanalyse und Expertenkonsens', ['evidenz*', 'wissenschaft*', 'literatur*', 'konsens*', 'expertenarbeitsgrupp*']),
      k('implementierung', 'Modellhafte Implementierung und Audit', ['implement*', 'audit*']),
      k('bedeutung', 'Bedeutung: Qualitätsinstrument, aktueller Stand des Wissens', ['qualität*', 'stand des wissens', 'stand der wissenschaft', 'maßstab*', 'professional*'])
    ],
    muster: 'Expertenstandards beschreiben das professionelle Leistungsniveau zu einem pflegerelevanten Thema, z. B. Dekubitusprophylaxe oder Schmerzmanagement. Sie bestehen aus einer Zielsetzung, einer Begründung und Struktur-, Prozess- und Ergebniskriterien: Strukturkriterien beschreiben die Voraussetzungen der Einrichtung und der Pflegefachpersonen, Prozesskriterien das Handeln, Ergebniskriterien die erwartete Wirkung. Grundlage sind eine systematische Literaturanalyse und der Konsens einer Expertenarbeitsgruppe; anschließend werden sie modellhaft implementiert und mit Audits überprüft. Sie gelten als Instrument der Qualitätsentwicklung und bilden den aktuellen Stand des Wissens ab.'
  }),
  f({
    id: 'f-reflexion-nuechtern', kb: kb(5, 4), operator: op('reflektieren'), schwierigkeit: s(3), minuten: 15, deckel: 6,
    titel: 'Fehler: Frühstück trotz Nüchternheit', meta: meta(PW.icare, PH.apsAmts),
    fall: 'Sie haben im Frühdienst Herrn Albrecht das Frühstück gebracht, obwohl er für eine Untersuchung nüchtern bleiben sollte. Im Stress der Morgenrunde haben Sie das Schild am Bett übersehen. Die Untersuchung muss verschoben werden; Herr Albrecht ist verärgert.',
    frage: 'Reflektieren Sie die Situation und Ihr eigenes Handeln.',
    kernaspekte: [
      k('beschreiben', 'Situation und eigene Rolle ehrlich beschreiben', ['ich habe', 'mein* fehler', 'eigen*', 'übersehen']),
      k('ursachen', 'Ursachen analysieren (Zeitdruck, Informationsfluss, Kennzeichnung)', ['ursache*', 'zeitdruck*', 'stress*', 'übergabe*', 'information*', 'kennzeichn*']),
      k('melden', 'Offen kommunizieren: Team und Arzt informieren', ['meld*', 'informier*', 'mitgeteilt', 'offen*', 'arzt', 'team*']),
      k('patient', 'Mit Herrn Albrecht sprechen, sich entschuldigen', ['entschuldig*', 'gespräch*', 'erklär*']),
      k('fehlerkultur', 'Fehlerkultur, Berichtssystem (z. B. CIRS)', ['fehlerkultur*', 'cirs', 'berichtssystem*', 'fehlermeld*', 'lernen aus fehlern']),
      k('konsequenz', 'Konsequenzen für künftiges Handeln', ['künftig*', 'zukünftig*', 'nächstes mal', 'konsequenz*', 'in zukunft', 'vornehm*', 'werde ich'], 1, 'Eine Reflexion endet mit konkreten Konsequenzen für das eigene Handeln.')
    ],
    muster: 'Ich habe Herrn Albrecht das Frühstück gebracht, ohne zu prüfen, ob er nüchtern bleiben muss – das Schild habe ich im Zeitdruck übersehen. Ursachen waren Stress, eine Routinehandlung ohne Kontrollblick und möglicherweise eine unklare Übergabe. Ich habe den Fehler sofort im Team und bei der Ärztin gemeldet und mich bei Herrn Albrecht entschuldigt und ihm die Verschiebung erklärt. Fehler offen anzusprechen schützt Patientinnen und Patienten; über ein Berichtssystem wie CIRS kann die Station aus dem Ereignis lernen. Künftig prüfe ich vor dem Verteilen der Mahlzeiten die Nüchternliste und schlage vor, nüchterne Personen in der Übergabe gezielt zu nennen.'
  }),
  f({
    id: 'f-salutogenese', kb: kb(5, 1), operator: op('erlaeutern'), schwierigkeit: s(2), minuten: 10, deckel: 5,
    titel: 'Salutogenese', meta: meta(PW.antonovsky, PW.icare),
    frage: 'Erläutern Sie das Modell der Salutogenese nach Antonovsky und seine Bedeutung für die Pflege an einem Beispiel.',
    kernaspekte: [
      k('kontinuum', 'Gesundheits-Krankheits-Kontinuum statt Entweder-oder', ['kontinuum*']),
      k('koherenz', 'Kohärenzgefühl (Sense of Coherence) als Kern', ['kohärenz*', 'sense of coherence', 'soc']),
      k('drei', 'Verstehbarkeit, Handhabbarkeit, Bedeutsamkeit', ['verstehbar*', 'handhabbar*', 'bedeutsam*', 'sinnhaft*']),
      k('ressourcen', 'Widerstandsressourcen stärken', ['ressourc*', 'widerstandsressourc*']),
      k('beispiel', 'Pflegebeispiel (z. B. Schulung, Ressourcenorientierung)', ['beispiel*', 'z b', 'zum beispiel', 'etwa'])
    ],
    muster: 'Antonovsky fragt nicht, was krank macht, sondern was Menschen gesund hält. Gesundheit und Krankheit sind Pole eines Kontinuums, auf dem sich jeder Mensch bewegt. Zentral ist das Kohärenzgefühl mit drei Komponenten: Verstehbarkeit (die Situation ist erklärbar), Handhabbarkeit (ich habe Mittel, sie zu bewältigen) und Bedeutsamkeit (es lohnt sich, sich zu engagieren). Widerstandsressourcen wie soziale Unterstützung oder Wissen helfen dabei. Beispiel: Bei einer Person mit neuer Stomaanlage stärkt die Pflege die Verstehbarkeit durch Information, die Handhabbarkeit durch Anleitung zur Versorgung und die Bedeutsamkeit, indem sie an persönliche Ziele wie Reisen anknüpft.'
  }),
  f({
    id: 'f-reflexion-angehoerige', kb: kb(2, 5), operator: op('reflektieren'), schwierigkeit: s(3), minuten: 15, deckel: 5,
    titel: 'Konfliktgespräch mit einem Angehörigen', meta: meta(KO.schulzVonThun, KO.glasl, KO.icare),
    fall: 'Der Sohn einer Patientin beschwert sich im Flur laut, seine Mutter liege „seit Stunden“ in einem nassen Bett. Sie sind gerade mit einem Notfall beschäftigt und antworten gereizt: „Wir sind hier nicht im Hotel.“ Er geht wütend weg.',
    frage: 'Reflektieren Sie das Gespräch und leiten Sie Konsequenzen für Ihr Handeln ab.',
    kernaspekte: [
      k('eigen', 'Eigene Gefühle und Reaktion wahrnehmen (Stress, Ärger)', ['gereizt*', 'stress*', 'ärger*', 'überfordert*', 'meine reaktion', 'gefühl*']),
      k('perspektive', 'Perspektive des Sohnes: Sorge, berechtigtes Anliegen', ['perspektive*', 'sorge*', 'angst*', 'berechtigt*', 'anliegen*', 'verständnis*']),
      k('modell', 'Kommunikationsmodell anwenden (z. B. Beziehungsohr, Watzlawick)', ['beziehungsohr*', 'beziehungsebene*', 'vier ohren', 'schulz von thun', 'watzlawick', 'appell*', 'eskalation*']),
      k('deeskalation', 'Deeskalierende Alternativen: Ich-Botschaft, ruhiger Ort, Zeitpunkt anbieten', ['ich botschaft*', 'deeskal*', 'ruhig*', 'zuhör*', 'später*', 'zeitnah*']),
      k('nachgespraech', 'Nachgespräch suchen, Anliegen klären und entschuldigen', ['nachgespräch*', 'entschuldig*', 'gespräch suchen', 'erneut*', 'nachhinein']),
      k('konsequenz', 'Konsequenzen und Unterstützung (Team, Supervision)', ['künftig*', 'zukünftig*', 'nächstes mal', 'supervision*', 'kollegiale beratung*', 'in zukunft'])
    ],
    muster: 'Unter Zeitdruck habe ich gereizt reagiert und mit meiner Antwort die Beziehungsebene verletzt – ich habe vor allem den Vorwurf gehört (Beziehungsohr), nicht die Sorge des Sohnes. Sein Anliegen war berechtigt: Er sorgt sich um seine Mutter. Statt einer abwertenden Bemerkung hätte ich kurz erklären können, dass ich gerade in einem Notfall gebunden bin, und einen konkreten Zeitpunkt anbieten oder eine Kollegin bitten können. Ich suche das Nachgespräch, entschuldige mich für den Ton und kläre die Versorgung seiner Mutter. Künftig nutze ich in Stresssituationen Ich-Botschaften und bespreche belastende Situationen im Team oder in der Supervision.'
  })
]
