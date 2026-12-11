// Handlungsabläufe zum Sortieren. Jede Reihenfolge ist für die Übung eindeutig festgelegt;
// Abweichungen nach Hausstandard sind möglich und werden im Hinweis genannt.
import type { ContentMeta } from '../../../../shared/content'
import { Q, meta } from './quellen'

export interface Schritt { id: string; text: string; warum: string }

export interface Ablauf {
  id: string
  titel: string
  kurz: string
  /** Rahmen der Übung, z. B. Voraussetzungen */
  kontext: string
  schritte: Schritt[]
  hinweis?: string
  /** zugehöriges Thema */
  thema: string
  meta: ContentMeta
}

export const ABLAEUFE: Ablauf[] = [
  {
    id: 'haendedesinfektion', titel: 'Hygienische Händedesinfektion', kurz: 'Einreibemethode', thema: 'haendehygiene', meta: meta(Q.krinkoHaende, Q.who2009),
    kontext: 'Vor einem Patientenkontakt. Unterarme sind frei, kein Schmuck, Nägel kurz und unlackiert.',
    schritte: [
      { id: 'h1', text: 'Prüfen: Hände trocken, sichtbar sauber, keine Ringe oder Uhr', warum: 'Schmuck verhindert die vollständige Benetzung; nasse Hände verdünnen das Mittel.' },
      { id: 'h2', text: 'Ausreichend Mittel (ca. 3–5 ml, eine hohle Hand voll) mit dem Ellenbogen entnehmen', warum: 'Zu wenig Mittel benetzt nicht alle Areale. Ellenbogenbedienung vermeidet Kontakt mit dem Spender.' },
      { id: 'h3', text: 'Mittel auf alle Hautareale verteilen – Handflächen, Handrücken, Fingerzwischenräume', warum: 'Erst muss die gesamte Hand benetzt sein.' },
      { id: 'h4', text: 'Besonders Fingerkuppen, Nagelfalze und Daumen einreiben', warum: 'Diese Stellen werden am häufigsten vergessen und haben viel Patientenkontakt.' },
      { id: 'h5', text: 'Hände über die gesamte Einwirkzeit feucht halten (meist 30 Sekunden, Herstellerangabe)', warum: 'Erst nach der Einwirkzeit ist die Wirkung erreicht; bei Bedarf nachdosieren.' },
      { id: 'h6', text: 'Mittel vollständig antrocknen lassen, dann mit der Tätigkeit beginnen', warum: 'Handschuhe auf feuchte Hände oder sofortiges Anfassen mindern Wirkung und Hautverträglichkeit.' }
    ],
    hinweis: 'Die KRINKO-Empfehlung 2016 sieht keinen Vorteil einer starren Schrittfolge nach EN 1500 gegenüber einer eigenverantwortlichen Einreibung – entscheidend ist die lückenlose Benetzung. Zum Lernen hilft eine feste Reihenfolge.'
  },
  {
    id: 'blutdruck', titel: 'Blutdruckmessung nach Riva-Rocci', kurz: 'auskultatorisch, Oberarm', thema: 'vitalzeichen', meta: meta(Q.icare, Q.thiemesPflege),
    kontext: 'Manuelle Messung mit Manschette und Stethoskop bei einer sitzenden Person.',
    schritte: [
      { id: 'b1', text: 'Person informieren und einige Minuten in Ruhe sitzen lassen', warum: 'Bewegung und Aufregung erhöhen den Blutdruck.' },
      { id: 'b2', text: 'Passende Manschettengröße wählen, Oberarm frei machen', warum: 'Eine zu kleine Manschette ergibt falsch hohe, eine zu große falsch niedrige Werte; Kleidung kann abschnüren.' },
      { id: 'b3', text: 'Manschette etwa 2–3 cm oberhalb der Ellenbeuge anlegen, Arm auf Herzhöhe lagern', warum: 'Die Höhe des Arms beeinflusst den Messwert.' },
      { id: 'b4', text: 'Radialispuls tasten und Manschette aufpumpen, bis der Puls nicht mehr tastbar ist, dann noch etwa 30 mmHg weiter', warum: 'So wird sicher über dem systolischen Druck begonnen.' },
      { id: 'b5', text: 'Stethoskop über der A. brachialis in der Ellenbeuge aufsetzen', warum: 'Dort sind die Korotkow-Geräusche hörbar.' },
      { id: 'b6', text: 'Druck langsam ablassen (ca. 2–3 mmHg pro Sekunde): erstes Geräusch = systolisch, Verschwinden = diastolisch', warum: 'Zu schnelles Ablassen führt zu Ungenauigkeit.' },
      { id: 'b7', text: 'Manschette vollständig entlüften und abnehmen', warum: 'Verhindert Stauung.' },
      { id: 'b8', text: 'Wert mit Uhrzeit, Messarm und Position dokumentieren, Auffälligkeiten melden', warum: 'Nur dokumentierte Werte sind vergleichbar.' }
    ]
  },
  {
    id: 'puls', titel: 'Pulsmessung an der A. radialis', kurz: 'Frequenz, Rhythmus, Qualität', thema: 'vitalzeichen', meta: meta(Q.icare, Q.thiemesPflege),
    kontext: 'Bei einer wachen, sitzenden oder liegenden Person.',
    schritte: [
      { id: 'p1', text: 'Person informieren, Hände desinfizieren', warum: 'Einverständnis und Basishygiene.' },
      { id: 'p2', text: 'Unterarm entspannt lagern, Handfläche nach oben', warum: 'Angespannte Muskeln erschweren das Tasten.' },
      { id: 'p3', text: 'Mit Zeige-, Mittel- und Ringfinger auf der Daumenseite des Handgelenks tasten – nicht mit dem Daumen', warum: 'Der Daumen hat einen eigenen tastbaren Puls und kann die Messung verfälschen.' },
      { id: 'p4', text: 'Schläge zählen: 30 Sekunden × 2 bei regelmäßigem, eine volle Minute bei unregelmäßigem Puls', warum: 'Bei Unregelmäßigkeit wäre eine Hochrechnung ungenau.' },
      { id: 'p5', text: 'Rhythmus und Qualität (kräftig, schwach) beurteilen', warum: 'Die Frequenz allein sagt wenig über Herz und Kreislauf aus.' },
      { id: 'p6', text: 'Wert dokumentieren und Auffälligkeiten melden', warum: 'Verlauf und Weitergabe sichern.' }
    ]
  },
  {
    id: 'bettkante', titel: 'Mobilisation an die Bettkante', kurz: 'über die Seitenlage', thema: 'mobilisation', meta: meta(Q.esMobilitaet, Q.icare),
    kontext: 'Erste Mobilisation einer Person, die mit Unterstützung sitzen darf.',
    schritte: [
      { id: 'm1', text: 'Anordnung (z. B. Belastung), Schmerz und Kreislauf prüfen; Person informieren', warum: 'Voraussetzung für sichere Mobilisation; Schmerz rechtzeitig behandeln.' },
      { id: 'm2', text: 'Umgebung vorbereiten: Bremsen fest, Bett auf Arbeitshöhe, Schuhe und Hilfsmittel bereit', warum: 'Rückenschonendes Arbeiten und Sturzschutz.' },
      { id: 'm3', text: 'Person zur Seite drehen, Gesicht zur Bettkante, Beine anwinkeln', warum: 'Die Seitenlage nutzt die Eigenbewegung und schont Bauch und Rücken.' },
      { id: 'm4', text: 'Beine über die Bettkante führen und gleichzeitig den Oberkörper aufrichten – Person stützt sich mit dem Arm ab', warum: 'Das Gewicht der Beine hilft beim Aufrichten.' },
      { id: 'm5', text: 'Bett absenken, bis die Füße flach auf dem Boden stehen', warum: 'Stabiler Sitz mit Bodenkontakt.' },
      { id: 'm6', text: 'Einige Zeit sitzen lassen, auf Schwindel, Blässe, Atemnot achten', warum: 'Der Kreislauf braucht Zeit zur Anpassung.' },
      { id: 'm7', text: 'Belastbarkeit und Befinden dokumentieren', warum: 'Grundlage für die nächste Mobilisation und die Evaluation.' }
    ],
    hinweis: 'Kinästhetische Konzepte können die Abfolge variieren; das Prinzip – vorbereiten, Eigenbewegung nutzen, Kreislauf beobachten – bleibt.'
  },
  {
    id: 'lagerung30', titel: '30°-Schräglagerung', kurz: 'Druckentlastung Kreuzbein', thema: 'lagerung', meta: meta(Q.dnqpDekubitus, Q.icare),
    kontext: 'Bei einer Person mit Dekubitusrisiko, die sich im Bett nicht selbst drehen kann.',
    schritte: [
      { id: 'l1', text: 'Person informieren, Bett flach und auf Arbeitshöhe stellen', warum: 'Einverständnis und rückenschonendes Arbeiten.' },
      { id: 'l2', text: 'Person zur Bettseite bewegen, die der späteren Liegeseite gegenüberliegt', warum: 'Nach dem Drehen liegt sie sonst am Bettrand.' },
      { id: 'l3', text: 'Kissen längs unter Rücken und Gesäß der zu entlastenden Seite schieben', warum: 'Das Kissen hebt die Seite um etwa 30° an.' },
      { id: 'l4', text: 'Person leicht auf das Kissen zurückdrehen, Kreuzbein frei', warum: 'Druck verlagert sich auf die Gesäßmuskulatur.' },
      { id: 'l5', text: 'Beine und Arme bequem positionieren, Fersen frei lagern', warum: 'Fersen sind eine häufige Dekubitusstelle.' },
      { id: 'l6', text: 'Kontrollieren, ob das Kreuzbein frei liegt; Bett tief, Klingel in Reichweite', warum: 'Wirksamkeit prüfen und Sicherheit herstellen.' },
      { id: 'l7', text: 'Position und Hautbefund im Bewegungsplan dokumentieren', warum: 'Sichert die Kontinuität des individuellen Bewegungsplans.' }
    ]
  },
  {
    id: 'mundpflege', titel: 'Mundpflege bei einer pflegebedürftigen Person', kurz: 'mit Zahnprothese', thema: 'mundpflege', meta: meta(Q.dnqpMund, Q.icare),
    kontext: 'Wache Person mit Oberkieferprothese, die die Mundpflege nicht selbst durchführen kann.',
    schritte: [
      { id: 'u1', text: 'Person informieren, Hände desinfizieren, Handschuhe anziehen, Material richten', warum: 'Einverständnis, Hygiene, Vorbereitung.' },
      { id: 'u2', text: 'Oberkörper hochstellen, Handtuch als Schutz', warum: 'Schützt vor Aspiration.' },
      { id: 'u3', text: 'Prothese herausnehmen', warum: 'Erst dann sind Kiefer und Schleimhaut zugänglich.' },
      { id: 'u4', text: 'Mundhöhle mit Licht inspizieren (Beläge, Rötungen, Druckstellen)', warum: 'Befunde vor der Reinigung erkennen und dokumentieren.' },
      { id: 'u5', text: 'Restzähne mit weicher Zahnbürste putzen, Schleimhaut und Zunge schonend reinigen', warum: 'Senkt die Keimlast.' },
      { id: 'u6', text: 'Prothese außerhalb des Mundes reinigen und wieder einsetzen', warum: 'Gründliche Reinigung über dem Waschbecken; danach Sitz prüfen.' },
      { id: 'u7', text: 'Lippen pflegen, Befund und Durchführung dokumentieren', warum: 'Schützt vor Rissen; Dokumentation für Verlauf.' }
    ],
    hinweis: 'Die Prothese kann auch während der Mundpflege gereinigt werden; in dieser Übung wird sie nach der Mundhöhle eingesetzt.'
  },
  {
    id: 'verbandwechsel', titel: 'Aseptischer Verbandwechsel', kurz: 'primär heilende Wunde', thema: 'wunde', meta: meta(Q.krinkoInfektion, Q.icare),
    kontext: 'Verbandwechsel bei einer aseptischen Operationswunde nach ärztlicher Anordnung. Zweite Person ist nicht verfügbar; Non-Touch-Technik mit sterilen Instrumenten.',
    schritte: [
      { id: 'v1', text: 'Anordnung prüfen, Person informieren, ggf. Schmerzmittel vorab nach Anordnung', warum: 'Rechtliche Grundlage und schmerzarmer Ablauf.' },
      { id: 'v2', text: 'Hände desinfizieren, Arbeitsfläche desinfizieren, Material richten', warum: 'Saubere Arbeitsfläche für sterile Materialien.' },
      { id: 'v3', text: 'Hände desinfizieren, unsterile Handschuhe anziehen, alten Verband entfernen', warum: 'Eigenschutz beim Kontakt mit dem kontaminierten Verband.' },
      { id: 'v4', text: 'Verband und Handschuhe entsorgen, Hände desinfizieren', warum: 'Trennung zwischen unsauberem und aseptischem Arbeitsschritt.' },
      { id: 'v5', text: 'Wunde inspizieren (Rötung, Schwellung, Sekret, Nahtverhältnisse)', warum: 'Befund vor der Versorgung erheben.' },
      { id: 'v6', text: 'Wunde mit sterilen Instrumenten bzw. sterilen Handschuhen nach Anordnung reinigen bzw. desinfizieren', warum: 'Aseptische Technik – von innen nach außen.' },
      { id: 'v7', text: 'Sterile Wundauflage auflegen und fixieren', warum: 'Schutz der Wunde vor Kontamination.' },
      { id: 'v8', text: 'Material entsorgen, Hände desinfizieren, Wundbefund dokumentieren', warum: 'Abschluss mit Hygiene und Verlaufsdokumentation.' }
    ]
  },
  {
    id: 'mts', titel: 'Thromboseprophylaxestrümpfe: Vorbereitung', kurz: 'nur Vorbereitung und Kontraindikationen', thema: 'thrombose', meta: meta(Q.awmfVte, Q.icare),
    kontext: 'Es geht nur um die Vorbereitung vor dem Anziehen medizinischer Thromboseprophylaxestrümpfe (MTS). Die Indikation stellt der ärztliche Dienst.',
    schritte: [
      { id: 't1', text: 'Ärztliche Anordnung prüfen', warum: 'MTS sind keine Routinemaßnahme; die aktuelle S3-Leitlinie (2026) empfiehlt sie nicht pauschal.' },
      { id: 't2', text: 'Kontraindikationen erfragen bzw. aus der Akte prüfen, z. B. schwere pAVK, Wunden oder Hautschäden an den Beinen', warum: 'Kompression kann bei arterieller Durchblutungsstörung oder Hautschäden schaden – im Zweifel ärztlich klären.' },
      { id: 't3', text: 'Beine inspizieren: Haut, Ödeme, Durchblutung, Sensibilität', warum: 'Ausgangsbefund und Erkennen von Kontraindikationen.' },
      { id: 't4', text: 'Beinumfang und -länge nach Herstellerangabe messen (möglichst ohne Ödem, z. B. morgens bzw. nach dem Liegen)', warum: 'Nur passende Strümpfe wirken und schaden nicht.' },
      { id: 't5', text: 'Größe nach Herstellertabelle auswählen', warum: 'Größe richtet sich nach den gemessenen Werten, nicht nach Augenmaß.' },
      { id: 't6', text: 'Person informieren und die Vorbereitung dokumentieren', warum: 'Nachvollziehbarkeit; Anziehen erfolgt danach im Liegen.' }
    ],
    hinweis: 'Ob und wann MTS eingesetzt werden, hat sich mit der S3-Leitlinie 2026 verändert – folgen Sie der Anordnung und dem Hausstandard.'
  },
  {
    id: 'sturzrisiko', titel: 'Sturzrisiko einschätzen', kurz: 'nach DNQP-Expertenstandard 2022', thema: 'sturz', meta: meta(Q.dnqpSturz),
    kontext: 'Bei Aufnahme einer neuen Bewohnerin in die Langzeitpflege.',
    schritte: [
      { id: 's1', text: 'Bei Beginn der Pflege ein kurzes Screening auf Sturzrisikofaktoren durchführen', warum: 'Das Screening erfolgt bei allen Menschen mit Pflegebedarf.' },
      { id: 's2', text: 'Wenn ein Risiko nicht ausgeschlossen werden kann: vertiefte Einschätzung (Person, Medikamente, Umgebung)', warum: 'Erst die vertiefte Einschätzung zeigt, wo Maßnahmen ansetzen.' },
      { id: 's3', text: 'Mit der Bewohnerin und ggf. Angehörigen individuelle Maßnahmen planen', warum: 'Maßnahmen wirken nur, wenn sie akzeptiert werden.' },
      { id: 's4', text: 'Über Risiken und Maßnahmen informieren und beraten', warum: 'Wissen ermöglicht selbstbestimmte Entscheidungen.' },
      { id: 's5', text: 'Maßnahmen umsetzen und Umgebung anpassen', warum: 'Planung allein senkt kein Risiko.' },
      { id: 's6', text: 'Stürze dokumentieren und analysieren; Einschätzung bei Veränderungen und nach einem Sturz wiederholen', warum: 'Lernen aus Ereignissen und Anpassung an die aktuelle Situation.' }
    ]
  },
  {
    id: 'entlassung', titel: 'Entlassungsmanagement', kurz: 'nach DNQP-Expertenstandard 2019', thema: 'entlassung', meta: meta(Q.dnqpEntlassung),
    kontext: 'Aufnahme eines Patienten im Krankenhaus mit absehbarem Unterstützungsbedarf nach der Entlassung.',
    schritte: [
      { id: 'e1', text: 'Innerhalb von 24 Stunden nach Übernahme: erste Einschätzung möglicher Versorgungsrisiken', warum: 'Frühe Einschätzung verhindert Versorgungslücken.' },
      { id: 'e2', text: 'Bei Unterstützungsbedarf: differenzierte Einschätzung', warum: 'Klärt, was genau gebraucht wird.' },
      { id: 'e3', text: 'Gemeinsam mit Patient, Angehörigen und Berufsgruppen einen Entlassungsplan erstellen', warum: 'Abgestimmte Planung statt Einzelaktionen.' },
      { id: 'e4', text: 'Informieren, beraten und schulen', warum: 'Befähigt zur Versorgung zu Hause.' },
      { id: 'e5', text: 'Entlassungstermin und Maßnahmen mit allen Beteiligten abstimmen', warum: 'Dienste, Hilfsmittel und Termine müssen rechtzeitig bereitstehen.' },
      { id: 'e6', text: 'Spätestens 24 Stunden vor Entlassung prüfen, ob der Plan dem Bedarf entspricht', warum: 'Letzte Gelegenheit für Anpassungen.' },
      { id: 'e7', text: '48–72 Stunden nach Entlassung Kontakt aufnehmen', warum: 'Prüft, ob der Plan umgesetzt werden konnte.' }
    ]
  }
]
