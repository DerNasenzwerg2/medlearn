// Mündliche Prüfung (§ 15 PflAPrV: Kompetenzbereiche III–V, komplexe Fallsituation).
// Fiktive Fälle mit Leitfragen und Erwartungshorizont zur Selbstbewertung.
import { k } from './aufgaben'
import { KO, MN, PW, Q, meta } from './quellen'
import type { MuendlicherFall } from './typen'

export const MUENDLICHE_FAELLE: MuendlicherFall[] = [
  {
    id: 'm-spaetdienst', titel: 'Unterbesetzter Spätdienst', setting: 'Stationäre Langzeitpflege · hochaltrige Bewohnerin', vorbereitung: 20, dauer: 30,
    meta: meta(Q.p15, PW.pflbg4, PW.arbschg, PW.icn, PW.icare),
    fall: [
      'Sie sind im Spätdienst eines Wohnbereichs mit 28 Bewohnerinnen und Bewohnern die einzige Pflegefachperson. Mit Ihnen arbeiten eine Pflegehilfskraft mit einjähriger Ausbildung und ein Auszubildender im ersten Ausbildungsdrittel. Eine Kollegin hat sich kurzfristig krankgemeldet, Ersatz ist nicht zu bekommen.',
      'Frau Engel, 91 Jahre, hat seit einem Schlaganfall eine Schluckstörung und erhält angedickte Getränke. Ihre Tochter beschwert sich, dass ihre Mutter beim letzten Besuch allein und ohne Hilfe vor dem Abendessen saß.',
      'Bei der Übergabe erfahren Sie außerdem, dass Herr Kraus nach einem Sturz heute Vormittag beobachtet werden soll.'
    ],
    leitfragen: [
      { id: 'm1-1', operator: 'erlaeutern', kb: [3], frage: 'Erläutern Sie, wie Sie die Aufgaben im Team verteilen und welche Aufgaben Sie selbst übernehmen.',
        erwartung: [
          k('prio', 'Priorisierung nach Gefährdung (Schluckstörung, Sturzbeobachtung)', ['prioris*', 'dringlich*', 'gefährd*', 'aspiration*']),
          k('vorbehalt', 'Vorbehaltene Aufgaben und Einschätzung bleiben bei der Pflegefachperson', ['vorbehalt*', 'selbst*', 'einschätz*']),
          k('qualifikation', 'Aufgaben nach Qualifikation delegieren, Azubi nicht überfordern', ['qualifikation*', 'kompetenz*', 'ausbildungsstand*', 'überfordern*']),
          k('essen', 'Essensbegleitung von Frau Engel durch geschulte Person', ['essensbegleit*', 'anreich*', 'begleit*', 'schluck*'])
        ],
        muster: 'Ich priorisiere nach Gefährdung: Die Essensbegleitung von Frau Engel (Aspirationsgefahr) und die Beobachtung von Herrn Kraus nach dem Sturz haben Vorrang. Einschätzungen, Steuerung des Pflegeprozesses und die Sturzbeobachtung übernehme ich selbst. Die Pflegehilfskraft unterstützt Bewohnerinnen ohne besondere Risiken beim Abendessen, der Auszubildende arbeitet entsprechend seinem Ausbildungsstand unter Anleitung, etwa gemeinsam mit mir. Alle erhalten klare Aufträge und melden Auffälligkeiten.' },
      { id: 'm1-2', operator: 'begruenden', kb: [4], frage: 'Begründen Sie, welche rechtlichen Möglichkeiten und Pflichten Sie in dieser Personalsituation haben.',
        erwartung: [
          k('anzeige', 'Überlastungs- bzw. Gefährdungsanzeige an die Leitung', ['überlastungsanzeige*', 'gefährdungsanzeige*', 'leitung*', 'anzeige*']),
          k('arbschg', 'Arbeitsschutzgesetz: Pflicht, Gefahren zu melden', ['arbeitsschutz*', 'arbschg', 'meldepflicht*', 'melden']),
          k('haftung', 'Haftung/Sorgfaltspflicht: Dokumentation, was nicht geleistet werden konnte', ['haft*', 'sorgfalt*', 'dokument*']),
          k('pflbg', 'Verantwortung der Pflegefachperson (§ 4 PflBG)', ['pflbg', '§ 4', 'verantwortung*'])
        ],
        muster: 'Ich informiere die Leitung bzw. den Hintergrunddienst und stelle eine Überlastungs- bzw. Gefährdungsanzeige. Beschäftigte sind nach dem Arbeitsschutzgesetz verpflichtet, erkannte Gefahren zu melden; die Anzeige dokumentiert, dass die sichere Versorgung gefährdet ist, und verlagert die Organisationsverantwortung zur Leitung. Meine Sorgfaltspflicht bleibt bestehen: Ich priorisiere nachvollziehbar und dokumentiere, was nicht oder später erledigt wurde. Als Pflegefachperson trage ich die Verantwortung für die Steuerung des Pflegeprozesses (§ 4 PflBG).' },
      { id: 'm1-3', operator: 'reflektieren', kb: [5, 2], frage: 'Reflektieren Sie Ihr berufliches Selbstverständnis in dieser Situation und Ihr Gespräch mit der Tochter.',
        erwartung: [
          k('werte', 'Berufsethische Werte (ICN-Ethikkodex), Würde, Sicherheit', ['ethikkodex*', 'icn', 'würde*', 'berufsethi*', 'wert*']),
          k('belastung', 'Eigene Belastung und moralischen Stress wahrnehmen', ['moralisch* stress*', 'belastung*', 'stress*', 'gewissen*', 'überforder*']),
          k('tochter', 'Tochter ernst nehmen, transparent informieren', ['tochter', 'ernst nehm*', 'transparent*', 'informier*', 'verständnis*']),
          k('selbstsorge', 'Selbstsorge und Unterstützung (Team, Supervision)', ['selbstsorge*', 'selbstpflege*', 'supervision*', 'team*', 'unterstütz*'])
        ],
        muster: 'In dieser Situation gerate ich in einen Konflikt zwischen meinem Anspruch an gute Pflege (Würde, Sicherheit, wie im ICN-Ethikkodex beschrieben) und den verfügbaren Ressourcen – das kann moralischen Stress auslösen. Professionell ist es, Prioritäten offen zu begründen, Missstände zu melden und nicht stillschweigend zu kompensieren. Die Beschwerde der Tochter nehme ich ernst, erkläre ihr ohne Schuldzuweisung die Situation und die Maßnahmen für ihre Mutter. Für mich selbst nutze ich Unterstützung im Team und Angebote wie Supervision.' }
    ]
  },
  {
    id: 'm-patientenverfuegung', titel: 'Patientenverfügung und Sondenernährung', setting: 'Akutkrankenhaus, Stroke Unit · älterer Mann', vorbereitung: 20, dauer: 30,
    meta: meta(Q.p15, PW.bgb1827, PW.beauchamp, PW.icn, PW.icare),
    fall: [
      'Herr Gruber, 74 Jahre, wurde vor fünf Tagen mit einem schweren Schlaganfall aufgenommen. Er ist wach, kann aber nicht sprechen und nicht schlucken; seine Einwilligungsfähigkeit ist derzeit nicht gegeben. Das Behandlungsteam erwägt die Anlage einer Ernährungssonde.',
      'In einer vor drei Jahren verfassten Patientenverfügung hat Herr Gruber festgelegt, dass er bei dauerhaftem Verlust der Fähigkeit zur Kommunikation keine künstliche Ernährung wünscht. Sein Sohn ist als Bevollmächtigter eingesetzt und sagt: „Wir müssen alles tun, was möglich ist.“',
      'Eine Kollegin fragt Sie im Dienstzimmer, was die Pflege in dieser Situation tun kann.'
    ],
    leitfragen: [
      { id: 'm2-1', operator: 'erlaeutern', kb: [4], frage: 'Erläutern Sie die rechtliche Bedeutung der Patientenverfügung in dieser Situation.',
        erwartung: [
          k('1827', 'Patientenverfügung ist verbindlich (§ 1827 BGB), wenn sie auf die Situation zutrifft', ['1827', 'verbindlich*', 'bindend*', 'zutreff*', 'lebens und behandlungssituation*']),
          k('bevollmaechtigt', 'Bevollmächtigter prüft und verschafft dem Willen Geltung', ['bevollmächtig*', 'vertreter*', 'geltung*', 'durchsetz*']),
          k('mutmasslich', 'Trifft sie nicht zu: mutmaßlicher Wille entscheidend', ['mutmaßlich*', 'behandlungswünsch*']),
          k('arzt', 'Indikation und Gespräch zwischen Arzt und Bevollmächtigtem', ['indikation*', 'arzt', 'ärzt*', 'gespräch*'])
        ],
        muster: 'Nach § 1827 BGB ist eine schriftliche Patientenverfügung verbindlich, wenn ihre Festlegungen auf die aktuelle Lebens- und Behandlungssituation zutreffen. Der Bevollmächtigte – hier der Sohn – muss prüfen, ob das der Fall ist, und dem Willen seines Vaters Geltung verschaffen, nicht seinen eigenen Wünschen. Trifft die Verfügung nicht genau zu (z. B. weil die Prognose noch unklar ist), ist der mutmaßliche Wille anhand früherer Äußerungen und Werte zu ermitteln. Die ärztliche Seite prüft die Indikation und erörtert die Maßnahme mit dem Bevollmächtigten.' },
      { id: 'm2-2', operator: 'analysieren', kb: [3, 5], frage: 'Analysieren Sie die ethische Konfliktsituation und die Rolle der Pflege im interprofessionellen Team.',
        erwartung: [
          k('prinzipien', 'Prinzipien Autonomie, Fürsorge, Nichtschaden, Gerechtigkeit', ['autonom*', 'fürsorge*', 'nichtschaden*', 'nicht schaden*', 'gerechtigkeit*', 'wohltun*']),
          k('fallbesprechung', 'Ethische Fallbesprechung bzw. Ethikkomitee anregen', ['fallbesprech*', 'ethikkomitee*', 'ethikberat*', 'ethische besprechung*']),
          k('beobachtung', 'Pflegerische Beobachtungen einbringen (Äußerungen, Verhalten, Abwehr)', ['beobacht*', 'äußerung*', 'verhalten*', 'abwehr*', 'nonverbal*']),
          k('sohn', 'Sohn begleiten und entlasten', ['sohn', 'begleit*', 'entlast*', 'angehörig*'])
        ],
        muster: 'Es kollidieren der in der Verfügung geäußerte Wille (Autonomie) und der Wunsch des Sohnes, alles medizinisch Mögliche zu tun (verstandene Fürsorge); dazu kommen Fragen von Nutzen und Belastung der Sonde (Nichtschaden). Die Pflege ist am nächsten am Patienten und bringt ihre Beobachtungen ein, etwa nonverbale Signale von Zustimmung oder Abwehr. Sie kann eine ethische Fallbesprechung anregen, an der alle Berufsgruppen und der Sohn beteiligt sind, und begleitet den Sohn in seiner schwierigen Rolle.' },
      { id: 'm2-3', operator: 'reflektieren', kb: [5], frage: 'Reflektieren Sie, wie Ihre eigenen Werte Ihre Haltung in dieser Situation beeinflussen.',
        erwartung: [
          k('eigene', 'Eigene Werte und Erfahrungen benennen', ['meine werte', 'eigene wert*', 'persönlich*', 'erfahrung*', 'haltung*']),
          k('trennen', 'Eigene Werte vom Willen des Patienten trennen', ['trennen*', 'unterscheid*', 'nicht meine entscheidung', 'wille des patient*', 'respekt*']),
          k('gefuehle', 'Gefühle wie Ohnmacht oder Unsicherheit zulassen und besprechen', ['ohnmacht*', 'unsicher*', 'gefühl*', 'belast*']),
          k('lernen', 'Konsequenz für die eigene Professionalität', ['künftig*', 'professionell*', 'lernen*', 'weiterbild*'])
        ],
        muster: 'Ich mache mir bewusst, dass meine eigene Einstellung zu Leben, Sterben und Ernährung – etwa geprägt durch Erfahrungen in der Familie – meine Wahrnehmung beeinflusst. Professionell ist es, diese Werte zu erkennen und vom Willen des Patienten zu trennen, auch wenn mir die Entscheidung schwerfällt. Gefühle wie Ohnmacht oder Unsicherheit spreche ich im Team an. Für meine berufliche Entwicklung nehme ich mit, mich zu Patientenverfügungen und ethischer Fallbesprechung weiterzubilden.' }
    ]
  },
  {
    id: 'm-schmerz-kind', titel: 'Schmerzmanagement bei einem Kind', setting: 'Kinderchirurgie · Schulkind und Eltern', vorbereitung: 20, dauer: 30,
    meta: meta(Q.p15, MN.dnqpSchmerz, KO.who2007, PW.behrensLanger, PW.icare),
    fall: [
      'Lea, 9 Jahre, liegt am ersten Tag nach einer Blinddarmoperation auf der kinderchirurgischen Station. Sie liegt zusammengekrümmt im Bett, möchte nicht aufstehen und weint, wenn sie husten muss. Ihre Mutter ist bei ihr und fragt, ob Lea „das aushalten muss“.',
      'Eine erfahrene Kollegin sagt bei der Übergabe: „Kinder übertreiben gern, die Schmerzmedikation reicht.“ Eine Schmerzeinschätzung ist seit der Rückkehr aus dem Aufwachraum nicht dokumentiert.'
    ],
    leitfragen: [
      { id: 'm3-1', operator: 'begruenden', kb: [5], frage: 'Begründen Sie eine systematische, altersgerechte Schmerzeinschätzung bei Lea mit wissenschaftlichen Erkenntnissen.',
        erwartung: [
          k('selbst', 'Selbsteinschätzung hat Vorrang, auch bei Kindern', ['selbsteinschätz*', 'selbstauskunft*', 'vorrang*']),
          k('skala', 'Altersgerechte Skala, z. B. Gesichterskala', ['gesichterskala*', 'faces*', 'smiley*', 'skala*', 'nrs']),
          k('standard', 'Expertenstandard Schmerzmanagement als Stand des Wissens', ['expertenstandard*', 'dnqp', 'stand des wissens', 'evidenz*']),
          k('folgen', 'Unbehandelte Schmerzen: Folgen (Mobilität, Atmung, Angst)', ['folge*', 'mobilisation*', 'pneumonie*', 'atmung*', 'angst*', 'chronifiz*'])
        ],
        muster: 'Schmerz ist das, was die betroffene Person als Schmerz angibt – deshalb hat die Selbsteinschätzung Vorrang, auch bei Kindern. Für ein neunjähriges Kind eignen sich altersgerechte Instrumente wie eine Gesichterskala oder eine numerische Skala, wenn Lea sie versteht. Der Expertenstandard Schmerzmanagement fordert eine systematische Einschätzung, Verlaufskontrolle und Dokumentation. Unbehandelte Schmerzen erschweren Husten, Atmen und Mobilisation und erhöhen Komplikationsrisiken und Angst.' },
      { id: 'm3-2', operator: 'analysieren', kb: [3], frage: 'Analysieren Sie die Zusammenarbeit im Team und schlagen Sie ein Vorgehen gegenüber der Kollegin und dem ärztlichen Dienst vor.',
        erwartung: [
          k('haltung', 'Aussage der Kollegin als nicht evidenzbasierte Annahme erkennen', ['annahme*', 'vorurteil*', 'nicht evidenz*', 'subjektiv*', 'übertreiben']),
          k('gespraech', 'Sachliches Gespräch mit der Kollegin, Bezug auf Standard', ['gespräch*', 'sachlich*', 'ansprech*', 'kollegin']),
          k('arzt', 'Ärztlichen Dienst strukturiert informieren (z. B. ISBAR) mit Schmerzwert', ['isbar', 'sbar', 'arzt', 'ärzt*', 'informier*', 'schmerzwert*']),
          k('doku', 'Einschätzung und Verlauf dokumentieren', ['dokument*', 'verlauf*'])
        ],
        muster: 'Die Aussage der Kollegin beruht auf einer Annahme, nicht auf einer Einschätzung – die fehlende Dokumentation zeigt eine Lücke im Prozess. Ich erhebe den Schmerz mit Lea selbst, spreche die Kollegin sachlich und ohne Vorwurf an und verweise auf den Expertenstandard. Den ärztlichen Dienst informiere ich strukturiert nach ISBAR mit dem gemessenen Schmerzwert und den Beobachtungen und bitte um Überprüfung der Schmerztherapie. Einschätzung, Maßnahmen und Wirkung werden dokumentiert.' },
      { id: 'm3-3', operator: 'beurteilen', kb: [4, 2], frage: 'Beurteilen Sie, wie die Mutter in das Schmerzmanagement einbezogen werden soll.',
        erwartung: [
          k('beteiligen', 'Eltern als Expertinnen für ihr Kind einbeziehen', ['einbezieh*', 'beteilig*', 'expert*', 'kennt ihr kind']),
          k('information', 'Information und Beratung zu Schmerz und Maßnahmen', ['information*', 'berat*', 'aufklär*', 'erklär*']),
          k('nichtmed', 'Nichtmedikamentöse Maßnahmen gemeinsam anwenden (Ablenkung, Lagerung, Nähe)', ['ablenk*', 'lagerung*', 'nähe*', 'kuscheltier*', 'nichtmedikamentös*', 'atemübung*']),
          k('urteil', 'Urteil: Einbeziehung ist fachlich geboten', ['geboten*', 'sinnvoll*', 'notwendig*', 'urteil*', 'wichtig'])
        ],
        muster: 'Die Mutter kennt Lea am besten und erkennt Veränderungen im Verhalten früh – sie sollte daher aktiv einbezogen werden. Die Pflege informiert sie, dass Schmerzen nach einer Operation behandelt werden können und sollen, und berät zu nichtmedikamentösen Maßnahmen wie Ablenkung, entlastender Lagerung beim Husten und Nähe. Beobachtungen der Mutter fließen in die Einschätzung ein. Urteil: Die Einbeziehung ist fachlich geboten und entspricht einer familienorientierten Pflege.' }
    ]
  }
]
