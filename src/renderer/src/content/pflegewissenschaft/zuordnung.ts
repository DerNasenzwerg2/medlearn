// Zuordnungsaufgaben: Aussage → Kategorie. Alle Aussagen sind erfunden und dienen der Übung.
import type { ContentMeta } from '../../../../shared/content'
import { Q, meta } from './quellen'

export interface ZuordnungsSet {
  id: string
  titel: string
  aufgabe: string
  kategorien: { id: string; label: string; kurz?: string }[]
  items: { id: string; text: string; kat: string; warum: string }[]
  meta: ContentMeta
}

export const ZUORDNUNGEN: ZuordnungsSet[] = [
  {
    id: 'theoretikerin', titel: 'Theorie → Theoretikerin', aufgabe: 'Welche Person hat das Modell oder die Theorie entwickelt?', meta: meta(Q.krohwinkel, Q.juchli, Q.orem, Q.henderson, Q.peplau, Q.antonovsky, Q.maslow),
    kategorien: [
      { id: 'krohwinkel', label: 'Monika Krohwinkel' }, { id: 'juchli', label: 'Liliane Juchli' }, { id: 'orem', label: 'Dorothea Orem' },
      { id: 'henderson', label: 'Virginia Henderson' }, { id: 'peplau', label: 'Hildegard Peplau' }, { id: 'antonovsky', label: 'Aaron Antonovsky' }, { id: 'maslow', label: 'Abraham Maslow' }
    ],
    items: [
      { id: 't1', text: 'Fördernde Prozesspflege mit 13 AEDL', kat: 'krohwinkel', warum: 'Krohwinkel entwickelte die AEDL und später die ABEDL.' },
      { id: 't2', text: 'Zwölf Aktivitäten des täglichen Lebens (ATL)', kat: 'juchli', warum: 'Die ATL gehen auf Liliane Juchli zurück, angelehnt an Roper, Logan und Tierney.' },
      { id: 't3', text: 'Selbstpflege, Selbstpflegedefizit und drei Pflegesysteme', kat: 'orem', warum: 'Die Selbstpflegedefizit-Theorie stammt von Dorothea E. Orem.' },
      { id: 't4', text: '14 Grundbedürfnisse; Pflegedefinition, 1960 vom ICN veröffentlicht', kat: 'henderson', warum: 'Virginia Henderson, Basic Principles of Nursing Care.' },
      { id: 't5', text: 'Phasen der Pflegebeziehung: Orientierung, Identifikation, Nutzung, Ablösung', kat: 'peplau', warum: 'Hildegard E. Peplau, Interpersonal Relations in Nursing (1952).' },
      { id: 't6', text: 'Kohärenzgefühl: Verstehbarkeit, Handhabbarkeit, Bedeutsamkeit', kat: 'antonovsky', warum: 'Aaron Antonovsky, Modell der Salutogenese.' },
      { id: 't7', text: 'Rangfolge von physiologischen Bedürfnissen bis zur Selbstverwirklichung', kat: 'maslow', warum: 'Abraham H. Maslow, A Theory of Human Motivation (1943).' },
      { id: 't8', text: 'Beziehungen als eigene Kategorie (ABEDL)', kat: 'krohwinkel', warum: 'Die ABEDL sind Krohwinkels Weiterentwicklung der AEDL.' },
      { id: 't9', text: 'Pflegende in Rollen wie Fremde, Ressourcenperson, Lehrende, Beratende', kat: 'peplau', warum: 'Die Rollen der Pflegenden beschreibt Peplau.' },
      { id: 't10', text: 'Generalisierte Widerstandsressourcen', kat: 'antonovsky', warum: 'Ein Kernbegriff der Salutogenese.' }
    ]
  },
  {
    id: 'aedl', titel: 'Aussage → AEDL', aufgabe: 'Welchem AEDL-Bereich nach Krohwinkel ordnen Sie die Beobachtung oder Aussage vorrangig zu?', meta: meta(Q.krohwinkel),
    kategorien: [
      { id: '1', label: 'Kommunizieren' }, { id: '2', label: 'Sich bewegen' }, { id: '3', label: 'Vitale Funktionen' }, { id: '4', label: 'Sich pflegen' },
      { id: '5', label: 'Essen und trinken' }, { id: '6', label: 'Ausscheiden' }, { id: '7', label: 'Sich kleiden' }, { id: '8', label: 'Ruhen und schlafen' },
      { id: '9', label: 'Sich beschäftigen' }, { id: '10', label: 'Sich als Mann/Frau fühlen' }, { id: '11', label: 'Sichere Umgebung' },
      { id: '12', label: 'Soziale Bereiche sichern' }, { id: '13', label: 'Existenzielle Erfahrungen' }
    ],
    items: [
      { id: 'a1', text: '„Ich höre auf dem linken Ohr fast nichts mehr, bitte sprechen Sie von rechts.“', kat: '1', warum: 'Hören und Verständigung gehören zum Kommunizieren.' },
      { id: 'a2', text: 'Herr P. kann nach der Hüft-OP nur mit Rollator und Begleitung gehen.', kat: '2', warum: 'Gehfähigkeit und Fortbewegung: Sich bewegen.' },
      { id: 'a3', text: 'Frau G. hat bei Belastung Atemnot und benötigt Sauerstoff.', kat: '3', warum: 'Atmung, Kreislauf, Temperatur: vitale Funktionen.' },
      { id: 'a4', text: 'Die Bewohnerin kann sich das Gesicht waschen, Rücken und Füße nicht.', kat: '4', warum: 'Körperpflege: Sich pflegen.' },
      { id: 'a5', text: 'Herr L. verschluckt sich häufig beim Trinken von Wasser.', kat: '5', warum: 'Schluckstörungen betreffen Essen und Trinken (mit Bezug zu vitalen Funktionen wegen Aspirationsgefahr).' },
      { id: 'a6', text: 'Frau T. schafft es nachts nicht rechtzeitig zur Toilette.', kat: '6', warum: 'Kontinenz und Toilettengang: Ausscheiden.' },
      { id: 'a7', text: 'Herr D. möchte morgens selbst entscheiden, welches Hemd er trägt, kann aber die Knöpfe nicht schließen.', kat: '7', warum: 'Kleidung wählen und anziehen: Sich kleiden.' },
      { id: 'a8', text: '„Ich liege nachts stundenlang wach und grüble.“', kat: '8', warum: 'Schlaf und Erholung: Ruhen und schlafen (Grübeln kann auf existenzielle Themen hinweisen).' },
      { id: 'a9', text: 'Die frühere Lehrerin langweilt sich und vermisst ihre Zeitung.', kat: '9', warum: 'Tagesgestaltung und Interessen: Sich beschäftigen.' },
      { id: 'a10', text: 'Einem Bewohner ist es unangenehm, von einer jungen Pflegerin gewaschen zu werden.', kat: '10', warum: 'Scham, Intimität, Geschlechtsrolle: Sich als Mann oder Frau fühlen und verhalten.' },
      { id: 'a11', text: 'Frau R. ist nachts desorientiert und versucht, über das Bettgitter zu steigen.', kat: '11', warum: 'Sturz- und Verletzungsgefahr: Für eine sichere Umgebung sorgen.' },
      { id: 'a12', text: 'Herr A. bekommt seit Monaten keinen Besuch mehr; seine Kinder leben im Ausland.', kat: '12', warum: 'Kontakte und Beziehungen: Soziale Bereiche des Lebens sichern.' },
      { id: 'a13', text: '„Seit der Diagnose habe ich solche Angst vor dem, was kommt.“', kat: '13', warum: 'Angst, Ungewissheit, Lebensbedrohung: existenzielle Erfahrungen.' }
    ]
  },
  {
    id: 'orem', titel: 'Situation → Pflegesystem (Orem)', aufgabe: 'Welches Pflegesystem nach Orem passt zur Situation?', meta: meta(Q.orem),
    kategorien: [
      { id: 'voll', label: 'Vollständig kompensatorisch', kurz: 'Pflege übernimmt' },
      { id: 'teil', label: 'Teilweise kompensatorisch', kurz: 'geteilte Aufgaben' },
      { id: 'erz', label: 'Unterstützend-erziehend', kurz: 'Beratung, Anleitung' }
    ],
    items: [
      { id: 'o1', text: 'Ein beatmeter, sedierter Patient auf der Intensivstation.', kat: 'voll', warum: 'Er kann keine Selbstpflege leisten – Pflege übernimmt vollständig.' },
      { id: 'o2', text: 'Eine Patientin wäscht nach Schulteroperation Gesicht und Oberkörper selbst, Rücken und Beine übernimmt die Pflegekraft.', kat: 'teil', warum: 'Aufgaben werden geteilt.' },
      { id: 'o3', text: 'Eine Mutter lernt, die Nabelpflege bei ihrem Neugeborenen durchzuführen.', kat: 'erz', warum: 'Sie kann es selbst und braucht Anleitung.' },
      { id: 'o4', text: 'Ein Mann mit neuem Stoma übt unter Anleitung den Beutelwechsel.', kat: 'erz', warum: 'Lernen und Anleitung stehen im Vordergrund.' },
      { id: 'o5', text: 'Nach einem Schlaganfall isst Herr K. mit Spezialbesteck selbst, das Essen wird ihm mundgerecht vorbereitet.', kat: 'teil', warum: 'Vorbereitung durch Pflege, Ausführung durch ihn selbst.' },
      { id: 'o6', text: 'Eine Bewohnerin im komatösen Zustand erhält Mundpflege, Lagerung und Körperpflege durch Pflegende.', kat: 'voll', warum: 'Keine eigene Selbstpflege möglich.' }
    ]
  },
  {
    id: 'peplau', titel: 'Situation → Phase (Peplau)', aufgabe: 'In welcher Phase der Pflegebeziehung nach Peplau befinden sich die Beteiligten?', meta: meta(Q.peplau),
    kategorien: [
      { id: 'or', label: 'Orientierung' }, { id: 'id', label: 'Identifikation' }, { id: 'nu', label: 'Nutzung' }, { id: 'ab', label: 'Ablösung' }
    ],
    items: [
      { id: 'p1', text: 'Am Aufnahmetag stellt sich die Pflegekraft vor und fragt, was den Patienten am meisten beschäftigt.', kat: 'or', warum: 'Kennenlernen und gemeinsames Verstehen des Problems.' },
      { id: 'p2', text: 'Die Patientin wendet sich mit ihren Sorgen gezielt an die Bezugspflegekraft, der sie vertraut.', kat: 'id', warum: 'Sie identifiziert sich mit einer helfenden Person.' },
      { id: 'p3', text: 'Der Patient fragt aktiv nach Informationen zur Wundversorgung und übt sie selbst.', kat: 'nu', warum: 'Angebote der Beziehung werden aktiv genutzt.' },
      { id: 'p4', text: 'Vor der Entlassung blicken beide auf die gemeinsame Zeit zurück; die Patientin plant den Alltag zu Hause.', kat: 'ab', warum: 'Die Beziehung wird bewusst beendet.' },
      { id: 'p5', text: 'Ein neuer Bewohner wirkt misstrauisch und stellt viele Fragen zum Ablauf im Haus.', kat: 'or', warum: 'Er orientiert sich in der neuen Situation.' }
    ]
  },
  {
    id: 'salutogenese', titel: 'Aussage → Kohärenzgefühl', aufgabe: 'Welche Komponente des Kohärenzgefühls nach Antonovsky spricht aus der Aussage?', meta: meta(Q.antonovsky),
    kategorien: [
      { id: 'v', label: 'Verstehbarkeit' }, { id: 'h', label: 'Handhabbarkeit' }, { id: 'b', label: 'Bedeutsamkeit' }
    ],
    items: [
      { id: 's1', text: '„Seit Sie mir das erklärt haben, weiß ich, warum meine Beine abends dick werden.“', kat: 'v', warum: 'Die Situation wird nachvollziehbar.' },
      { id: 's2', text: '„Mit dem Rollator und der Hilfe meiner Nachbarin schaffe ich den Einkauf wieder.“', kat: 'h', warum: 'Es stehen Mittel zur Bewältigung bereit.' },
      { id: 's3', text: '„Ich will wieder gesund werden – ich möchte bei der Hochzeit meiner Enkelin tanzen.“', kat: 'b', warum: 'Das Engagement lohnt sich, es hat Sinn.' },
      { id: 's4', text: '„Ich habe einen Plan für den Tag, an dem mir die Luft knapp wird – das gibt mir Sicherheit.“', kat: 'h', warum: 'Sie verfügt über Strategien, die Anforderung zu bewältigen.' },
      { id: 's5', text: '„Ich verstehe einfach nicht, was die Ärzte mir sagen wollen.“', kat: 'v', warum: 'Hier fehlt Verstehbarkeit – ein Ansatzpunkt für Pflege.' },
      { id: 's6', text: '„Für meinen Garten lohnt sich jede Übung.“', kat: 'b', warum: 'Sinnhaftigkeit motiviert.' }
    ]
  },
  {
    id: 'ethik', titel: 'Situation → Ethisches Prinzip', aufgabe: 'Welches Prinzip nach Beauchamp und Childress steht in der Situation im Vordergrund?', meta: meta(Q.beauchamp),
    kategorien: [
      { id: 'aut', label: 'Autonomie' }, { id: 'nis', label: 'Nichtschaden' }, { id: 'fue', label: 'Fürsorge' }, { id: 'ger', label: 'Gerechtigkeit' }
    ],
    items: [
      { id: 'e1', text: 'Ein Patient wird umfassend aufgeklärt und entscheidet sich gegen eine Magensonde.', kat: 'aut', warum: 'Informierte Selbstbestimmung.' },
      { id: 'e2', text: 'Vor der Mobilisation prüft die Pflegekraft Kreislauf und Schmerz, um einen Sturz zu vermeiden.', kat: 'nis', warum: 'Schaden wird aktiv vermieden.' },
      { id: 'e3', text: 'Die Pflegekraft bietet einer traurigen Bewohnerin ein Gespräch an und organisiert den Besuch der Seelsorge.', kat: 'fue', warum: 'Aktives Handeln zum Wohl der Person.' },
      { id: 'e4', text: 'Im Spätdienst werden knappe Zeitressourcen nach Dringlichkeit und nicht nach Sympathie verteilt.', kat: 'ger', warum: 'Faire Verteilung knapper Ressourcen.' },
      { id: 'e5', text: 'Eine Bewohnerin bestimmt selbst, wann sie zu Bett geht, obwohl der Dienstplan anderes vorsieht.', kat: 'aut', warum: 'Selbstbestimmung im Alltag.' },
      { id: 'e6', text: 'Ein Medikament mit starken Nebenwirkungen wird hinterfragt, weil der Nutzen fraglich erscheint.', kat: 'nis', warum: 'Abwägen von Schaden und Nutzen, Schadensvermeidung.' }
    ]
  },
  {
    id: 'maslow', titel: 'Bedürfnis → Stufe (Maslow)', aufgabe: 'Welcher Stufe der Bedürfnishierarchie entspricht das Bedürfnis vorrangig?', meta: meta(Q.maslow),
    kategorien: [
      { id: 'phy', label: 'Physiologisch' }, { id: 'sic', label: 'Sicherheit' }, { id: 'soz', label: 'Sozial' }, { id: 'wer', label: 'Wertschätzung' }, { id: 'sel', label: 'Selbstverwirklichung' }
    ],
    items: [
      { id: 'm1', text: 'Ein Patient hat seit dem Vorabend nichts getrunken und klagt über Durst.', kat: 'phy', warum: 'Flüssigkeit ist ein Grundbedürfnis.' },
      { id: 'm2', text: 'Eine Bewohnerin möchte wissen, ob sie ihr Zimmer behalten darf.', kat: 'sic', warum: 'Stabilität und Schutz.' },
      { id: 'm3', text: 'Ein Patient freut sich auf den Besuch seines Freundes.', kat: 'soz', warum: 'Zugehörigkeit und Beziehung.' },
      { id: 'm4', text: 'Ein Bewohner möchte als früherer Schreinermeister um Rat gefragt werden.', kat: 'wer', warum: 'Anerkennung und Selbstachtung.' },
      { id: 'm5', text: 'Eine Patientin möchte trotz Erkrankung ihr Buchprojekt beenden.', kat: 'sel', warum: 'Eigene Potenziale entfalten.' }
    ]
  }
]
