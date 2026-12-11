// Fiktiver Fall: Sepsis / septischer Schock bei Harnwegsinfekt, Sinustachykardie.
import { k, type Fall } from './typen'
import { Q, meta } from './quellen'

const R = (hr: number) => ({ id: 'sinustachykardie', hr, seed: 23 }) as const

export const SEPSIS: Fall = {
  id: 'sepsis',
  titel: 'Fieber und Verwirrtheit',
  kurz: 'Sepsis / septischer Schock',
  leitsymptom: 'Neu aufgetretene Verwirrtheit, Fieber, niedriger Blutdruck',
  rhythmus: 'sinustachykardie',
  uhrzeit: '15:18',
  patient: {
    name: 'Hildegard Sommer', alter: 78, geschlecht: 'w', gewichtKg: 64,
    vorerkrankungen: ['Diabetes mellitus Typ 2', 'Chronische Niereninsuffizienz', 'Wiederholte Harnwegsinfekte'],
    medikation: ['Metformin (orales Antidiabetikum)', 'Amlodipin (Kalziumantagonist)'],
    allergien: ['Penicillin (Hautausschlag, laut Allergiepass)']
  },
  uebergabe: {
    schema: 'ISBAR', von: 'Notfallsanitäter, RTW',
    teile: [
      { label: 'I', text: 'Frau Sommer, 78 Jahre, aus dem Pflegeheim.' },
      { label: 'S', text: 'Seit gestern zunehmend verwirrt, heute Fieber und sehr schläfrig. Laut Pflegeheim seit zwei Tagen trüber, übel riechender Urin.' },
      { label: 'B', text: 'Diabetes, Niereninsuffizienz, mehrere Harnwegsinfekte. Penicillin-Allergie.' },
      { label: 'A', text: 'AF 26, SpO₂ 91 % unter Raumluft, RR 86/50, HF 124, Temperatur 39,2 °C, BZ 182 mg/dl. Sie ist wach, aber zeitlich und örtlich nicht orientiert – das ist neu.' },
      { label: 'R', text: 'Wir machen uns Sorgen, bitte rasch ärztlich ansehen.' }
    ]
  },
  startVitals: { rhythm: R(124), hr: 124, spo2: 91, rr: 26, nibp: { sys: 86, dia: 50 }, temp: 39.2, etco2: null, pulse: true },
  start: 'ankunft',
  knoten: k([
    {
      id: 'ankunft', typ: 'entscheidung', phase: 'Ersteinschätzung',
      situation: ['Frau Sommer ist heiß, die Haut an den Knien marmoriert. Sie fragt immer wieder, wo sie ist.', 'Die Ärztin versorgt gerade einen anderen Patienten und kommt in wenigen Minuten.'],
      frage: 'Womit beginnen Sie?',
      optionen: [
        { id: 'a', text: 'Strukturiert nach ABCDE: Atemweg frei? AF 26 und SpO₂ 91 % – Sauerstoff nach hausinternem Standard bzw. Anordnung (Zielbereich beachten), Monitoring, Blutdruck, Rekapillarisierungszeit.', next: 'ekg', minuten: 3, einstufung: 'geeignet', s: [3, 3, 2, 3, 3],
          erklaerung: 'ABCDE sorgt dafür, dass die lebensbedrohlichen Probleme zuerst angegangen werden. Hier sind B (Tachypnoe, Hypoxie) und C (Hypotonie, Marmorierung) gestört.',
          vitals: { spo2: 94 } },
        { id: 'b', text: 'Monitoring anschließen und den NEWS2 berechnen, um die Dringlichkeit zu belegen.', next: 'ekg', minuten: 3, einstufung: 'vertretbar', s: [2, 2, 2, 2, 3],
          erklaerung: 'Ein Frühwarnscore hilft, die Bedrohung zu objektivieren (hier NEWS2 = 16, Schwelle für eine Notfallbewertung ist 7). Die Hypoxie sollte aber nicht auf die Rechnung warten.' },
        { id: 'c', text: 'Erst Fieber nachmessen und einen Urinstix machen, um die Ursache zu klären.', next: 'ekg', minuten: 7, einstufung: 'ungeeignet', s: [1, 2, 1, 0, 1],
          erklaerung: 'Die Ursachensuche ist ärztliche Aufgabe und kommt nach der Stabilisierung. Erst Atmung und Kreislauf sichern, dann suchen.',
          folge: 'Während Sie den Urin testen, fällt der Blutdruck.', vitals: { nibp: { sys: 82, dia: 46 } } }
      ]
    },
    {
      id: 'ekg', typ: 'ekg', phase: 'Rhythmusstreifen',
      situation: ['Der Monitor zeigt eine schnelle Herzfrequenz. Sie drucken einen Rhythmusstreifen aus.', 'Befunden Sie den Streifen, bevor Sie die Ärztin informieren.'],
      vitals: { rhythm: R(124), hr: 124 },
      ekg: {
        darstellung: 'streifen', rhythm: R(124), sekunden: 6,
        frequenz: { wert: 124, toleranz: 12 }, regelmaessig: 'regelmaessig', pWellen: 'normal', qrs: 'schmal',
        diagnose: 'sinustachykardie', optionen: ['sinus', 'sinustachykardie', 'vorhofflimmern', 'vorhofflattern', 'vt'],
        befund: 'Regelmäßig, jeder QRS-Komplex hat eine vorausgehende P-Welle, QRS schmal, Frequenz um 124/min: Sinustachykardie. Sie ist hier keine eigenständige Rhythmusstörung, sondern die Antwort des Körpers auf Fieber, Volumenmangel und Infektion.',
        folgeFalsch: 'Wird die Tachykardie als primäre Herzrhythmusstörung gedeutet, richtet sich die Aufmerksamkeit auf das Herz statt auf die Ursache. Bis das Team die Sepsis erkennt, vergehen wertvolle Minuten.',
        weiter: { richtig: 'melden', falsch: 'fehlfokus' }
      }
    },
    {
      id: 'fehlfokus', typ: 'entscheidung', phase: 'Folge der Fehlbefundung',
      vitals: { rhythm: R(132), hr: 132, nibp: { sys: 80, dia: 44 }, rr: 28 },
      situation: ['Sie melden der Ärztin eine „Herzrhythmusstörung“. Sie sieht sich den Streifen an: „P-Wellen vor jedem QRS – das ist eine Sinustachykardie. Die Frequenz ist hier die Antwort, nicht das Problem. Woran denken Sie?“'],
      frage: 'Ihre Antwort?',
      optionen: [
        { id: 'a', text: '„An eine Sepsis: Fieber, neue Verwirrtheit, Atemfrequenz 26, systolisch unter 90 und ein vermuteter Harnwegsinfekt.“', next: 'team', minuten: 1, einstufung: 'geeignet', s: [2, 3, 3, 2, 3],
          erklaerung: 'Richtig verknüpft: Mehrere Organsysteme reagieren (Gehirn, Atmung, Kreislauf) bei Infektverdacht. So hätte die erste Meldung lauten sollen.' },
        { id: 'b', text: '„Vielleicht ist sie einfach aufgeregt.“', next: 'team', minuten: 3, einstufung: 'ungeeignet', s: [0, 1, 1, 1, 0],
          erklaerung: 'Aufregung erklärt weder Fieber noch Hypotonie noch neue Verwirrtheit. Eine Tachykardie bei älteren Menschen mit Infekt ist ein Alarmzeichen.' }
      ]
    },
    {
      id: 'melden', typ: 'entscheidung', phase: 'Ärztin informieren',
      situation: ['Die Ärztin kommt in den Raum.'],
      frage: 'Wie informieren Sie sie?',
      optionen: [
        { id: 'a', text: 'Nach ISBAR: „Frau Sommer, 78, seit gestern neu verwirrt, Fieber 39,2. AF 26, SpO₂ 91 % ohne Sauerstoff, RR 86/50, Sinustachykardie 124. NEWS2 16. Vermutlich Harnwegsinfekt, Penicillin-Allergie. Ich habe Sorge, dass es eine Sepsis ist.“', next: 'team', minuten: 1, einstufung: 'geeignet', s: [3, 3, 3, 3, 3],
          erklaerung: 'Vollständig und priorisiert. Den Verdacht auszusprechen („Ich habe Sorge, dass …“) ist keine Diagnose, sondern eine klare Einschätzung, die das Team schneller handeln lässt.' },
        { id: 'b', text: '„Die Patientin hat Fieber und Puls 124. Ordnen Sie bitte etwas gegen das Fieber an?“', next: 'team', minuten: 4, einstufung: 'ungeeignet', s: [1, 1, 1, 1, 0],
          erklaerung: 'Das Fieber steht im Vordergrund, die gefährlichen Befunde (Hypotonie, Tachypnoe, Verwirrtheit) fehlen. Die Ärztin unterschätzt so die Lage.',
          vitals: { nibp: { sys: 82, dia: 46 } } },
        { id: 'c', text: '„Bitte sofort kommen: RR 86/50, HF 124, Fieber und neu verwirrt.“', next: 'team', minuten: 1, einstufung: 'vertretbar', s: [2, 2, 2, 3, 2],
          erklaerung: 'Dringlich und mit den wichtigsten Werten – gut. Allergie, Infektquelle und Atmung fehlen aber und müssen nachgereicht werden.' }
      ]
    },
    {
      id: 'team', typ: 'entscheidung', phase: 'Teamarbeit',
      team: 'Die Ärztin stellt den Verdacht auf einen septischen Schock bei Harnwegsinfekt. Sie ordnet Blutkulturen, Laktat und Labor, eine Infusionstherapie und eine Antibiotikatherapie an.',
      situation: ['Zwei Kolleginnen helfen. Sie koordinieren die pflegerischen Aufgaben.'],
      frage: 'Wie setzen Sie die Anordnungen um?',
      optionen: [
        { id: 'a', text: 'Zwei Zugänge legen bzw. assistieren, zuerst Blutkulturen (zwei Paare) und Laktat/BGA abnehmen, dann ohne Verzögerung Infusion und Antibiotikum vorbereiten.', next: 'allergie', minuten: 8, einstufung: 'geeignet', s: [3, 3, 2, 3, 3],
          erklaerung: 'Blutkulturen vor der ersten Antibiotikagabe, sofern das die Gabe nicht wesentlich verzögert – so empfiehlt es die Surviving Sepsis Campaign. Laktat hilft, den Schweregrad einzuschätzen.',
          vitals: { rhythm: R(118), hr: 118, nibp: { sys: 90, dia: 52 } } },
        { id: 'b', text: 'Das Antibiotikum zuerst geben, Blutkulturen danach, weil die Zeit drängt.', next: 'allergie', minuten: 6, einstufung: 'vertretbar', s: [2, 2, 2, 2, 1],
          erklaerung: 'Die Eile ist berechtigt, aber Blutkulturen nach Antibiotikagabe sind weniger aussagekräftig. Abnahme dauert nur wenige Minuten – erst abnehmen, dann geben.',
          vitals: { rhythm: R(118), hr: 118, nibp: { sys: 90, dia: 52 } } },
        { id: 'c', text: 'Zuerst einen Blasenkatheter legen und eine Urinprobe gewinnen, danach den Rest.', next: 'allergie', minuten: 15, einstufung: 'ungeeignet', s: [1, 2, 1, 0, 1],
          erklaerung: 'Urinprobe und Ausscheidungskontrolle sind wichtig, aber nicht vor Zugang, Blutkulturen und Infusion. Die Kreislaufstabilisierung hat Vorrang.',
          folge: 'Der Blutdruck sinkt weiter.', vitals: { rhythm: R(130), hr: 130, nibp: { sys: 78, dia: 42 } } }
      ]
    },
    {
      id: 'allergie', typ: 'entscheidung', phase: 'Arzneimittelsicherheit',
      situation: ['Eine Kollegin reicht Ihnen die angeordnete Antibiotika-Kurzinfusion. Auf dem Etikett steht ein Penicillin-Präparat.'],
      frage: 'Was tun Sie?',
      optionen: [
        { id: 'a', text: 'Stopp. Die Ärztin direkt ansprechen: „Frau Sommer hat laut Allergiepass eine Penicillin-Allergie. Bitte prüfen Sie die Anordnung.“', next: 'verlauf', minuten: 2, einstufung: 'geeignet', s: [3, 3, 3, 3, 3],
          erklaerung: 'Die Prüfung vor der Gabe (6-R-Regel) ist pflegerische Verantwortung. Die Ärztin ordnet daraufhin ein anderes Antibiotikum an – zwei Minuten Verzögerung statt einer allergischen Reaktion.',
          folge: 'Die Ärztin ändert die Anordnung. Das Antibiotikum läuft kurz darauf.' },
        { id: 'b', text: 'Die Patientin fragen, ob sie Penicillin verträgt.', next: 'verlauf', minuten: 2, einstufung: 'vertretbar', s: [1, 2, 2, 1, 2],
          erklaerung: 'Nachfragen ist gut – aber Frau Sommer ist verwirrt, ihre Antwort ist nicht verlässlich. Allergiepass und Akte sind hier die sichere Quelle, die Ärztin muss informiert werden.',
          folge: 'Frau Sommer antwortet unsicher. Sie informieren schließlich doch die Ärztin, die die Anordnung ändert.' },
        { id: 'c', text: 'Anhängen und die Patientin gut beobachten – die Ärztin wird es wissen.', next: 'verlauf', minuten: 10, einstufung: 'ungeeignet', s: [0, 0, 1, 1, 0],
          erklaerung: 'Jede Person in der Kette ist für die Prüfung verantwortlich. Eine bekannte Allergie zu übergehen, gefährdet die Patientin unmittelbar.',
          folge: 'Nach wenigen Minuten tritt ein Hautausschlag auf. Die Infusion wird gestoppt, die Ärztin ordnet ein anderes Antibiotikum an.', vitals: { rhythm: R(128), hr: 128, nibp: { sys: 84, dia: 46 } } }
      ]
    },
    {
      id: 'verlauf', typ: 'entscheidung', phase: 'Reevaluation',
      vitals: { rhythm: R(112), hr: 112, nibp: { sys: 96, dia: 56 }, rr: 22, spo2: 95, temp: 38.9 },
      situation: ['Nach der ersten Infusion: RR 96/56 (mittlerer arterieller Druck um 69 mmHg), HF 112. Frau Sommer ist etwas wacher.'],
      frage: 'Was überwachen und dokumentieren Sie jetzt?',
      optionen: [
        { id: 'a', text: 'Engmaschig Vitalwerte und Bewusstsein, Urinausscheidung (Bilanz), Laktatkontrolle nach Anordnung, NEWS2 wiederholen; einen Abfall des mittleren Drucks unter 65 mmHg sofort melden.', next: 'uebergabe', minuten: 5, einstufung: 'geeignet', s: [3, 3, 2, 3, 3],
          erklaerung: 'Die Leitlinie empfiehlt als Ziel einen mittleren arteriellen Druck von 65 mmHg. Reevaluation zeigt, ob die Maßnahmen wirken – und die Urinausscheidung ist ein guter Hinweis auf die Organdurchblutung.' },
        { id: 'b', text: 'Sie ist stabiler – Temperatur in vier Stunden kontrollieren und Ruhe gönnen.', next: 'uebergabe', minuten: 5, einstufung: 'ungeeignet', s: [0, 1, 1, 0, 0],
          erklaerung: 'Ein septischer Schock kann sich jederzeit wieder verschlechtern. Ein einzelner besserer Wert ist kein Grund, die Überwachung zu lockern.' }
      ]
    },
    {
      id: 'uebergabe', typ: 'entscheidung', phase: 'Übergabe Intensivstation',
      situation: ['Frau Sommer wird auf die Intensivstation verlegt. Sie übergeben an die dortige Pflegefachperson.'],
      frage: 'Wie übergeben Sie?',
      optionen: [
        { id: 'a', text: 'Nach ISBAR mit Zeitpunkten: Ankunft, Blutkulturen, Antibiotikastart, Infusionen, Laktat, aktuelle Werte, Penicillin-Allergie (Anordnung geändert), offene Aufgaben.', next: 'ende_gut', minuten: 4, einstufung: 'geeignet', s: [3, 3, 3, 3, 3],
          erklaerung: 'Eine strukturierte Übergabe mit Zeitpunkten verhindert Informationsverluste – etwa, wann die nächste Antibiotikagabe fällig ist oder dass die Allergie bereits einmal übersehen wurde.' },
        { id: 'b', text: '„Urosepsis, steht alles in der Kurve.“', next: 'ende_neutral', minuten: 1, einstufung: 'ungeeignet', s: [1, 1, 0, 1, 1],
          erklaerung: 'Die Kurve ersetzt keine Übergabe. Wichtige Punkte (Allergie, Zeitpunkte, Verlauf) gehen so leicht verloren.' }
      ]
    },
    {
      id: 'ende_gut', typ: 'ende', phase: 'Ende',
      situation: ['Frau Sommer wird stabilisiert auf die Intensivstation verlegt.'],
      ende: { titel: 'Stabilisiert und vollständig übergeben', text: 'Frau Sommer ist stabilisiert, die Allergie wurde vor der Gabe geprüft und die Übergabe ist vollständig. Entscheidend bei Sepsis: die Sinustachykardie als Begleitzeichen deuten, früh melden – jede Stunde bis zur Antibiotikagabe zählt.', ton: 'gut' }
    },
    {
      id: 'ende_neutral', typ: 'ende', phase: 'Ende',
      situation: ['Auf der Intensivstation muss die Kollegin vieles in der Akte nachsuchen.'],
      ende: { titel: 'Versorgt, aber lückenhaft übergeben', text: 'Die Akutversorgung war in Gang gekommen. Bei der Übergabe gingen jedoch Informationen verloren – ein häufiger Ausgangspunkt für spätere Fehler.', ton: 'neutral' }
    }
  ]),
  lernhinweise: [
    'Sinustachykardie ist meist eine Antwort auf etwas (Fieber, Volumenmangel, Schmerz, Hypoxie) – die Ursache wird behandelt, nicht die Frequenz.',
    'Warnzeichen bei Infektverdacht: neue Verwirrtheit, schnelle Atmung, niedriger Blutdruck, marmorierte Haut. Ein Frühwarnscore wie NEWS2 hilft beim Erkennen; qSOFA allein wird laut Surviving Sepsis Campaign 2021 nicht als Screening empfohlen.',
    'Blutkulturen vor der ersten Antibiotikagabe, wenn dadurch keine wesentliche Verzögerung entsteht.',
    'Allergien vor jeder Gabe prüfen – auch wenn die Anordnung „von oben“ kommt.'
  ],
  meta: meta(Q.ssc, Q.news2, Q.who2007)
}
