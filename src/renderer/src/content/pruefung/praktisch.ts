// Simulierte praktische Prüfung (§ 16 PflAPrV), textbasiert: Planung, Durchführung, Reflexion.
// Fiktive Pflegesituationen mit zwei zu pflegenden Menschen, einer davon mit erhöhtem Pflegebedarf.
import { k } from './aufgaben'
import { KO, MN, NF, Q, meta } from './quellen'
import type { FreitextAufgabe, PraktischeSimulation } from './typen'

type Roh = Omit<FreitextAufgabe, 'typ' | 'herkunft' | 'meta'>

function aufgaben(m: FreitextAufgabe['meta'], liste: Roh[]): FreitextAufgabe[] {
  return liste.map((a) => ({ ...a, typ: 'freitext', herkunft: 'pruefung', meta: m }))
}

const M1 = meta(Q.p16, MN.dnqpSchmerz, MN.dnqpSturz, MN.awmfVte, NF.news2, MN.icare)
const M2 = meta(Q.p16, KO.dnqpDemenz, MN.dnqpErnaehrung, MN.dnqpDekubitus, KO.kitwood, MN.icare)

export const PRAKTISCHE_SIMULATIONEN: PraktischeSimulation[] = [
  {
    id: 'p-chirurgie', titel: 'Frühdienst in der Unfallchirurgie', setting: 'Akutkrankenhaus · Erwachsene', meta: M1,
    personen: [
      { name: 'Herr Albers', alter: 72, erhoeht: true, kurz: '1. Tag nach Hüftgelenkersatz (Hüft-TEP) rechts',
        details: ['Diabetes mellitus Typ 2, Übergewicht', 'Schmerzen bei Bewegung, laut Selbsteinschätzung mittelstark', 'Erstmobilisation heute geplant, Belastung laut ärztlicher Anordnung', 'Blasenkatheter, Wunddrainage', 'Sorge, „nie wieder richtig laufen“ zu können'] },
      { name: 'Frau Yilmaz', alter: 45, erhoeht: false, kurz: '2. Tag nach laparoskopischer Gallenblasenentfernung',
        details: ['weitgehend selbstständig', 'Entlassung morgen geplant', 'wünscht Informationen zu Wundversorgung und Alltag zu Hause'] }
    ],
    ereignis: 'Beim ersten Aufstehen an die Bettkante sagt Herr Albers: „Mir wird schwarz vor Augen.“ Er ist blass und schwitzig, der Puls ist schnell.',
    phasen: {
      planung: aufgaben(M1, [
        { id: 'p1-prio', kb: [1, 3], operator: 'begruenden', schwierigkeit: 2, minuten: 8, deckel: 4, titel: 'Priorisierung im Frühdienst',
          frage: 'Begründen Sie, in welcher Reihenfolge Sie die beiden Personen versorgen und welche Aufgaben Sie vorbereiten.',
          kernaspekte: [
            k('albers', 'Herr Albers zuerst: höherer Pflegebedarf und Risiken', ['albers zuerst', 'herr albers', 'erhöht*', 'risik*', 'vorrang*']),
            k('vital', 'Vor der Mobilisation Vitalzeichen und Schmerz einschätzen', ['vitalzeichen*', 'blutdruck*', 'puls*', 'schmerzeinschätz*', 'schmerz*']),
            k('schmerz', 'Schmerzmedikation rechtzeitig vor Mobilisation nach Anordnung', ['analget*', 'schmerzmedikation*', 'schmerzmittel*', 'bedarfsmedikation*']),
            k('material', 'Hilfsmittel und zweite Person für die Mobilisation organisieren', ['gehhilfe*', 'rollator*', 'unterarmgehstütz*', 'zweite person*', 'physiotherap*', 'hilfsmittel*']),
            k('yilmaz', 'Beratung von Frau Yilmaz zeitlich einplanen', ['frau yilmaz', 'beratung*', 'einplan*', 'später*'])
          ],
          muster: 'Herr Albers hat den höheren Pflegebedarf und die größeren Risiken (Kreislauf bei Erstmobilisation, Schmerzen, Sturz, Thrombose, Diabetes) und wird zuerst versorgt. Vor der Mobilisation schätze ich Schmerz und Vitalzeichen ein und sorge dafür, dass eine angeordnete Schmerzmedikation rechtzeitig vorher gegeben wird. Gehhilfen, rutschfeste Schuhe und eine zweite Person bzw. die Physiotherapie werden organisiert. Die Beratung von Frau Yilmaz plane ich zu einem ruhigen Zeitpunkt danach ein; sie ist stabil und selbstständig.' },
        { id: 'p1-plan', kb: [1], operator: 'analysieren', schwierigkeit: 3, minuten: 12, deckel: 5, titel: 'Pflegeplan Herr Albers',
          frage: 'Analysieren Sie die Situation von Herrn Albers und formulieren Sie ein Hauptpflegeproblem mit Ressource, Ziel und Maßnahmen.',
          kernaspekte: [
            k('problem', 'Problem: eingeschränkte Mobilität durch Schmerz/OP mit Sturz- und Thromboserisiko', ['mobilität*', 'bewegung*', 'sturzrisiko*', 'thrombose*', 'pneumonie*', 'dekubitus*']),
            k('ressource', 'Ressource: motiviert, will wieder laufen', ['ressourc*', 'motiviert*', 'möchte wieder', 'will wieder', 'kooperativ*']),
            k('ziel', 'Überprüfbares Ziel (z. B. Bettkante/Stand mit Hilfe am heutigen Tag)', ['ziel*', 'bis', 'heute*', 'terminiert*']),
            k('massnahmen', 'Maßnahmen: schrittweise Mobilisation, Thromboseprophylaxe, Schmerzmanagement', ['schrittweis*', 'mobilisation*', 'thromboseprophylax*', 'kompression*', 'schmerzmanagement*', 'bewegungsübung*']),
            k('sorge', 'Sorge/Angst aufgreifen', ['sorge*', 'angst*', 'ermutig*', 'zuversicht*'])
          ],
          muster: 'Hauptproblem: Herr Albers ist durch Schmerzen und die frische Hüftoperation in seiner Mobilität eingeschränkt; es bestehen Sturz-, Thrombose- und Pneumonierisiko. Ressource: Er möchte wieder selbstständig gehen und ist kooperativ. Ziel: Herr Albers sitzt heute mit Unterstützung an der Bettkante und steht mit Gehhilfe kurz vor dem Bett, ohne dass Kreislaufprobleme auftreten. Maßnahmen: Schmerzeinschätzung und Schmerzmanagement nach Anordnung, schrittweise Mobilisation nach Belastungsvorgabe, Thromboseprophylaxe (Bewegungsübungen, ggf. angeordnete Maßnahmen), Atemübungen, Sturzprophylaxe; seine Sorgen werden aufgegriffen und Fortschritte sichtbar gemacht.' }
      ]),
      durchfuehrung: aufgaben(M1, [
        { id: 'p1-ereignis', kb: [1, 3], operator: 'beschreiben', schwierigkeit: 2, minuten: 8, deckel: 5, titel: 'Kreislaufreaktion bei Mobilisation',
          frage: 'Beschreiben Sie Ihr Vorgehen, als Herr Albers beim Aufstehen über Schwindel klagt.',
          kernaspekte: [
            k('hinlegen', 'Sofort zurück ins Bett legen, Beine hoch bzw. flach lagern', ['hinleg*', 'zurück ins bett', 'flach*', 'beine hoch*', 'hochlager* der beine', 'zurücklegen']),
            k('nicht-allein', 'Nicht allein lassen, Sturz verhindern', ['nicht allein*', 'festhalt*', 'sichern*', 'sturz*']),
            k('vitals', 'Vitalzeichen und Blutzucker messen', ['vitalzeichen*', 'blutdruck*', 'puls*', 'blutzucker*', 'bz']),
            k('ursachen', 'Ursachen bedenken (Kreislauf, Blutverlust, Hypoglykämie)', ['orthostat*', 'blutverlust*', 'blutung*', 'hypoglyk*', 'unterzucker*', 'kreislauf*']),
            k('arzt', 'Ärztin/Arzt informieren und dokumentieren', ['arzt', 'ärzt*', 'informier*', 'dokument*']),
            k('wunde', 'Wunde und Drainage kontrollieren', ['wunde*', 'drainage*', 'verband*'])
          ],
          muster: 'Ich bringe Herrn Albers sofort sicher zurück ins Bett, lagere ihn flach und hebe – soweit erlaubt – die Beine an; ich bleibe bei ihm und verhindere einen Sturz. Ich messe Blutdruck, Puls, Sauerstoffsättigung und wegen des Diabetes den Blutzucker. Mögliche Ursachen sind eine orthostatische Reaktion, Blutverlust oder eine Unterzuckerung; deshalb kontrolliere ich auch Wunde und Drainage. Ich informiere die Ärztin bzw. den Arzt, dokumentiere den Vorfall und versuche die Mobilisation erst nach Stabilisierung und Rücksprache erneut.' },
        { id: 'p1-beratung', kb: [2], operator: 'erlaeutern', schwierigkeit: 2, minuten: 8, deckel: 4, titel: 'Entlassungsberatung Frau Yilmaz',
          frage: 'Erläutern Sie, welche Inhalte Sie im Gespräch mit Frau Yilmaz vor ihrer Entlassung ansprechen und wie Sie das Gespräch gestalten.',
          kernaspekte: [
            k('wunde', 'Wundbeobachtung und Infektionszeichen', ['wunde*', 'rötung*', 'infektion*', 'entzündung*', 'schwellung*']),
            k('warnzeichen', 'Warnzeichen, bei denen sie ärztliche Hilfe holen soll (Fieber, Schmerzen, Gelbfärbung)', ['fieber*', 'warnzeichen*', 'gelb*', 'starke schmerz*', 'hausarzt*', 'arzt']),
            k('alltag', 'Belastung im Alltag, Duschen, Ernährung nach Rücksprache', ['heben*', 'belastung*', 'duschen*', 'ernährung*', 'alltag*']),
            k('gespraech', 'Gesprächsgestaltung: Fragen zulassen, verständlich, Verständnis prüfen', ['fragen*', 'verständlich*', 'rückfrag*', 'überprüf*', 'schriftlich*'])
          ],
          muster: 'Ich frage zunächst, was Frau Yilmaz schon weiß und was ihr wichtig ist. Inhalte: Beobachtung der kleinen Wunden auf Rötung, Schwellung oder Sekret; Warnzeichen wie Fieber, zunehmende Bauchschmerzen oder Gelbfärbung von Haut und Augen, bei denen sie ärztliche Hilfe holen soll; körperliche Belastung, Duschen und Ernährung nach den Vorgaben des ärztlichen Entlassungsgesprächs. Ich spreche verständlich, gebe ihr schriftliche Informationen mit und lasse sie die wichtigsten Punkte mit eigenen Worten wiederholen.' }
      ]),
      reflexion: aufgaben(M1, [
        { id: 'p1-reflexion', kb: [5, 1], operator: 'reflektieren', schwierigkeit: 3, minuten: 10, deckel: 5, titel: 'Reflexionsgespräch Frühdienst',
          frage: 'Reflektieren Sie Ihr Handeln während der Mobilisation und die Evaluation Ihrer Pflegeziele.',
          kernaspekte: [
            k('verlauf', 'Verlauf beschreiben: was gelang, was nicht', ['gelungen*', 'gut lief*', 'nicht gelungen*', 'verlauf*', 'situation*']),
            k('ziel', 'Zielerreichung evaluieren und Plan anpassen', ['ziel*', 'evaluat*', 'angepasst*', 'anpass*', 'erreicht*']),
            k('begruendung', 'Handeln fachlich begründen', ['weil*', 'begründ*', 'fachlich*', 'standard*']),
            k('alternativ', 'Was würde ich anders machen?', ['anders*', 'nächstes mal', 'künftig*', 'zukünftig*', 'verbesser*']),
            k('team', 'Zusammenarbeit und Übergabe reflektieren', ['übergabe*', 'team*', 'physiotherap*', 'zusammenarbeit*'])
          ],
          muster: 'Die Vorbereitung der Mobilisation (Schmerzmittel rechtzeitig, Hilfsmittel, zweite Person) war sinnvoll. Als Herr Albers Schwindel bekam, habe ich ihn sicher hingelegt und Ursachen abgeklärt – damit habe ich einen Sturz verhindert. Das Tagesziel wurde nicht vollständig erreicht; ich passe es an (Mobilisation in kleineren Schritten, vorher Kreislauf stabilisieren, z. B. Beinübungen im Bett) und gebe das in der Übergabe weiter. Künftig messe ich den Blutdruck auch im Sitzen, bevor er aufsteht, und plane bei Diabetes eine Blutzuckerkontrolle vor der Belastung ein.' }
      ])
    }
  },
  {
    id: 'p-langzeit', titel: 'Vormittag im Wohnbereich', setting: 'Stationäre Langzeitpflege · hochaltrige Menschen', meta: M2,
    personen: [
      { name: 'Frau Becker', alter: 88, erhoeht: true, kurz: 'Demenz im mittleren Stadium, Bettlägerigkeit zunehmend',
        details: ['trinkt seit einer Woche weniger, Lippen trocken', 'Haut am Steiß gerötet, Rötung lässt sich wegdrücken', 'reagiert positiv auf alte Schlager und ruhige Ansprache', 'Tochter besucht täglich nachmittags'] },
      { name: 'Herr Ochs', alter: 76, erhoeht: false, kurz: 'Zustand nach Schlaganfall, Halbseitenlähmung links',
        details: ['übt das selbstständige Ankleiden', 'nutzt den rechten Arm geschickt', 'wird ungeduldig, wenn es nicht klappt'] }
    ],
    ereignis: 'Als Sie Frau Becker ein Getränk anbieten, schiebt sie den Becher weg, wird unruhig und ruft nach ihrer Mutter.',
    phasen: {
      planung: aufgaben(M2, [
        { id: 'p2-probleme', kb: [1], operator: 'analysieren', schwierigkeit: 3, minuten: 12, deckel: 5, titel: 'Pflegebedarf Frau Becker',
          frage: 'Analysieren Sie den Pflegebedarf von Frau Becker und begründen Sie, welches Problem Sie vorrangig angehen.',
          kernaspekte: [
            k('fluessigkeit', 'Flüssigkeitsdefizit / Exsikkosegefahr', ['flüssigkeit*', 'exsikk*', 'dehydr*', 'trinkmenge*', 'trinkt weniger']),
            k('dekubitus', 'Dekubitus Kategorie 1 bzw. Risiko (wegdrückbare Rötung = noch kein Dekubitus)', ['dekubitus*', 'rötung*', 'fingertest*', 'druckentlast*']),
            k('demenz', 'Kommunikation und Wohlbefinden bei Demenz', ['demenz*', 'kommunikation*', 'wohlbefinden*', 'person zentriert*', 'personzentriert*']),
            k('zusammenhang', 'Zusammenhänge: Flüssigkeitsmangel verstärkt Verwirrtheit und Hautgefährdung', ['zusammenhang*', 'verstärk*', 'verwirrt*', 'delir*', 'wechselwirk*']),
            k('prio', 'Begründete Priorität', ['vorrangig*', 'priorit*', 'zuerst*', 'weil*'])
          ],
          muster: 'Frau Becker hat mehrere zusammenhängende Probleme: Sie trinkt zu wenig (Gefahr der Exsikkose), die Haut am Steiß ist gerötet – da die Rötung wegdrückbar ist, liegt noch kein Dekubitus vor, aber ein erhöhtes Risiko –, und wegen der Demenz kann sie Bedürfnisse nur eingeschränkt äußern. Flüssigkeitsmangel kann Verwirrtheit verstärken und die Haut zusätzlich gefährden. Vorrangig gehe ich die Flüssigkeitsversorgung an, verbunden mit Druckentlastung und einer personzentrierten Ansprache, die ihre Vorlieben (Musik, ruhige Stimme) nutzt.' }
      ]),
      durchfuehrung: aufgaben(M2, [
        { id: 'p2-ereignis', kb: [1, 2], operator: 'beschreiben', schwierigkeit: 2, minuten: 8, deckel: 5, titel: 'Unruhe beim Trinkangebot',
          frage: 'Beschreiben Sie, wie Sie reagieren, als Frau Becker das Getränk wegschiebt und nach ihrer Mutter ruft.',
          kernaspekte: [
            k('ruhe', 'Ruhig bleiben, kein Druck, Ablehnung respektieren', ['ruhig*', 'kein druck', 'nicht drängen*', 'respektier*', 'akzeptier*']),
            k('validation', 'Gefühle aufgreifen (Validation), nicht korrigieren', ['validation*', 'validier*', 'gefühl*', 'nicht korrigier*', 'mutter']),
            k('vorlieben', 'Vorlieben nutzen: Musik, Lieblingsgetränk, Becher', ['musik*', 'schlager*', 'lieblingsgetränk*', 'vorlieb*', 'becher*', 'saft*']),
            k('spaeter', 'Später erneut anbieten, Tochter einbeziehen', ['später*', 'erneut*', 'tochter', 'wiederhol*']),
            k('ursachen', 'Ursachen der Ablehnung prüfen (Schmerzen, Mundtrockenheit, Schluckprobleme)', ['ursache*', 'schmerz*', 'mund*', 'schluck*']),
            k('doku', 'Trinkmenge dokumentieren', ['dokument*', 'trinkprotokoll*', 'bilanz*'])
          ],
          muster: 'Ich stelle den Becher ab und übe keinen Druck aus. Ich greife ihr Gefühl auf, ohne sie zu korrigieren („Sie denken gerade an Ihre Mutter. Sie vermissen sie.“) und gebe ihr Sicherheit durch ruhige Stimme und Berührung, sofern sie das zulässt. Wenn sie ruhiger ist, biete ich erneut an – mit ihrem Lieblingsgetränk, einem vertrauten Becher oder begleitet von einem Schlager, den sie mag. Ich prüfe mögliche Ursachen der Ablehnung (Mundtrockenheit, Schmerzen, Schluckprobleme), beziehe die Tochter bei ihrem Besuch ein und dokumentiere Trinkmenge und Verhalten.' },
        { id: 'p2-ankleiden', kb: [1, 3], operator: 'erlaeutern', schwierigkeit: 2, minuten: 8, deckel: 4, titel: 'Anleitung beim Ankleiden',
          frage: 'Erläutern Sie, wie Sie Herrn Ochs beim selbstständigen Ankleiden unterstützen.',
          kernaspekte: [
            k('betroffen', 'Beim Anziehen mit der betroffenen (linken) Seite beginnen, beim Ausziehen mit der gesunden', ['betroffene seite*', 'gelähmte seite*', 'linke seite*', 'zuerst links', 'zuerst den linken']),
            k('selbst', 'So viel wie möglich selbst machen lassen (Ressourcenorientierung)', ['selbst*', 'ressourc*', 'nur so viel wie nötig', 'selbständig*', 'selbstständig*']),
            k('zeit', 'Zeit lassen, Geduld, loben', ['zeit*', 'geduld*', 'lob*', 'ermutig*', 'motivier*']),
            k('vorbereiten', 'Kleidung bereitlegen, sicher sitzen', ['bereitleg*', 'reihenfolge*', 'sitz*', 'stuhl*', 'sicher*']),
            k('team', 'Abstimmung mit Ergo-/Physiotherapie und einheitliches Vorgehen', ['ergotherap*', 'physiotherap*', 'einheitlich*', 'team*', 'konzept*'])
          ],
          muster: 'Ich lege die Kleidung in der richtigen Reihenfolge bereit und achte darauf, dass Herr Ochs stabil sitzt. Er zieht die Kleidung zuerst über den betroffenen linken Arm bzw. das linke Bein an und beim Ausziehen zuerst die gesunde Seite aus. Ich unterstütze nur so viel wie nötig, lasse ihm Zeit und erkenne Fortschritte an, damit seine Ungeduld nicht in Frust umschlägt. Das Vorgehen stimme ich mit der Ergo- und Physiotherapie ab, damit alle im Team gleich anleiten.' }
      ]),
      reflexion: aufgaben(M2, [
        { id: 'p2-reflexion', kb: [5, 2], operator: 'reflektieren', schwierigkeit: 3, minuten: 10, deckel: 4, titel: 'Reflexion Wohnbereich',
          frage: 'Reflektieren Sie die Begegnung mit Frau Becker und leiten Sie Konsequenzen für die Pflegeplanung ab.',
          kernaspekte: [
            k('gefuehl', 'Eigene Reaktion und Gefühle wahrnehmen', ['ich habe*', 'mein* gefühl*', 'unsicher*', 'eigen*']),
            k('haltung', 'Personzentrierte Haltung (z. B. Kitwood) als Bezug', ['personzentriert*', 'person zentriert*', 'kitwood', 'haltung*']),
            k('planung', 'Pflegeplanung anpassen (Trinkangebote, Zeiten, Vorlieben)', ['pflegeplan*', 'anpass*', 'trinkangebot*', 'biograf*']),
            k('konsequenz', 'Konsequenz für künftiges Handeln', ['künftig*', 'zukünftig*', 'nächstes mal', 'werde ich'])
          ],
          muster: 'Als Frau Becker das Getränk wegschob, war ich zunächst unsicher, weil ich die Trinkmenge im Blick hatte. Personzentriert betrachtet (Kitwood) war ihr Bedürfnis nach Sicherheit in diesem Moment vorrangig – erst als sie sich beruhigt hatte, gelang das Trinken. Ich passe die Pflegeplanung an: häufigere, kleine Trinkangebote mit ihren Lieblingsgetränken, kombiniert mit Musik und biografischen Anknüpfungspunkten, und ich bespreche mit der Tochter, wie sie unterstützen kann. Künftig plane ich mehr Zeit für Beziehung ein, bevor ich eine Maßnahme anbiete.' }
      ])
    }
  }
]

export const PRAKTISCH_HINWEIS = 'Die echte praktische Prüfung findet in einer realen Pflegesituation statt. Diese Simulation übt das Denken und Begründen in den Phasen Planung, Durchführung und Reflexion – sie ersetzt keine Praxisanleitung.'
