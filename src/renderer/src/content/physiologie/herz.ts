// Herz und Kreislauf: Herzzyklus, Erregungsleitung, Blutkreislauf.
import type { Einheit } from './typen'
import { Q, meta } from './quellen'

/** Phasen des Herzzyklus in zeitlicher Reihenfolge ab Beginn der P-Welle. Die Zeiten berechnet modules/physiologie/herz/modell.ts. */
export const HERZZYKLUS: Einheit = {
  id: 'herzzyklus', nr: '01', titel: 'Herzzyklus', gruppe: 'Herz und Kreislauf', tiefe: 'voll',
  kurz: 'Herz, EKG und Druckkurven in einem Takt: Systole, Diastole, Klappen und Herztöne.',
  phasen: [
    { id: 'vorhofsystole', titel: 'Vorhofkontraktion', dauer: 0,
      text: 'Die P-Welle zeigt die Erregung der Vorhöfe; kurz darauf ziehen sie sich zusammen. Mitral- und Trikuspidalklappe sind offen. Die Vorhöfe drücken die letzte Portion Blut in die Kammern – das Ende der Füllungsphase. Die Kammer erreicht ihr enddiastolisches Volumen.' },
    { id: 'anspannung', titel: 'Anspannungsphase', dauer: 0,
      text: 'Nach dem QRS-Komplex kontrahiert die Kammer. Ihr Druck übersteigt den Vorhofdruck: Die Segelklappen schließen (1. Herzton). Auch die Taschenklappen sind noch zu – alle Klappen geschlossen. Das Volumen bleibt gleich, nur der Druck steigt steil an (isovolumetrische Kontraktion).' },
    { id: 'austreibung', titel: 'Austreibungsphase', dauer: 0,
      text: 'Übersteigt der Kammerdruck den Druck in der Aorta (ca. 80 mmHg), öffnet die Aortenklappe. Blut strömt aus, der Druck erreicht etwa 120 mmHg. Das Kammervolumen sinkt um das Schlagvolumen; ein Rest (endsystolisches Volumen) bleibt. Die Ventilebene senkt sich Richtung Herzspitze und saugt Blut in die Vorhöfe. Die T-Welle zeigt die Erregungsrückbildung der Kammern.' },
    { id: 'entspannung', titel: 'Entspannungsphase', dauer: 0,
      text: 'Am Ende der T-Welle erschlafft die Kammer, ihr Druck fällt unter den Aortendruck: Die Aortenklappe schließt (2. Herzton, Inzisur in der Aortenkurve). Die Segelklappen sind noch zu – wieder alle Klappen geschlossen. Der Druck fällt steil, das Volumen bleibt gleich (isovolumetrische Relaxation).' },
    { id: 'schnelle-fuellung', titel: 'Füllungsphase · schnelle Füllung', dauer: 0,
      text: 'Sinkt der Kammerdruck unter den Vorhofdruck, öffnen die Segelklappen. Die Kammer füllt sich zunächst rasch und weitgehend passiv – der größte Teil der Füllung geschieht jetzt, nicht durch die Vorhofkontraktion. Die Ventilebene kehrt nach oben zurück.' },
    { id: 'diastase', titel: 'Füllungsphase · langsame Füllung', dauer: 0,
      text: 'Die Füllung verlangsamt sich, Vorhof- und Kammerdruck gleichen sich an. Diese Ruhephase wird bei hoher Herzfrequenz als Erstes kürzer – bei Tachykardie bleibt weniger Zeit zur Füllung (und zur Durchblutung der Herzkranzgefäße, die vor allem in der Diastole erfolgt).' }
  ],
  karte: {
    kern: [
      'Systole = Anspannungs- + Austreibungsphase, Diastole = Entspannungs- + Füllungsphase.',
      'Klappen folgen Druckunterschieden: Sie öffnen und schließen passiv.',
      '1. Herzton: Schluss der Segelklappen (Beginn Systole). 2. Herzton: Schluss der Taschenklappen (Beginn Diastole).',
      'Die Elektrik geht der Mechanik voraus: P → Vorhofkontraktion, QRS → Kammerkontraktion, Ende T → Aortenklappenschluss.',
      'Steigt die Herzfrequenz, verkürzt sich vor allem die Diastole.'
    ],
    werte: [
      { label: 'Linke Kammer', wert: '≈ 120 / 5–10', einheit: 'mmHg', hinweis: 'systolisch / enddiastolisch' },
      { label: 'Aorta', wert: '≈ 120 / 80', einheit: 'mmHg' },
      { label: 'Schlagvolumen', wert: '≈ 70', einheit: 'ml', hinweis: 'in Ruhe, Erwachsene' },
      { label: 'Ejektionsfraktion', wert: '> 50', einheit: '%', hinweis: 'Schlagvolumen / enddiastolisches Volumen' }
    ],
    praxis: 'Beim Abhören hilft der gleichzeitig getastete Karotispuls: Er folgt kurz auf den 1. Herzton. Bei Tachykardie sinkt die Füllungszeit – das erklärt, warum sehr hohe Frequenzen den Kreislauf belasten.'
  },
  fragen: [
    { id: 'reihenfolge', typ: 'reihenfolge', frage: 'Bringe die Phasen der Herzaktion ab dem Schluss der Segelklappen in die richtige Reihenfolge.',
      schritte: ['Anspannungsphase', 'Austreibungsphase', 'Entspannungsphase', 'Füllungsphase'],
      erklaerung: 'Systole: Anspannung (alle Klappen zu) → Austreibung (Taschenklappen offen). Diastole: Entspannung (alle Klappen zu) → Füllung (Segelklappen offen).' },
    { id: 'herzton1', typ: 'mc', frage: 'Wodurch entsteht der 1. Herzton?',
      optionen: ['Schluss der Segelklappen (Mitral- und Trikuspidalklappe) zu Beginn der Systole', 'Schluss der Aorten- und Pulmonalklappe', 'Öffnen der Aortenklappe', 'Kontraktion der Vorhöfe'], richtig: 0,
      erklaerung: 'Zu Beginn der Anspannungsphase übersteigt der Kammerdruck den Vorhofdruck; die Segelklappen schließen. Der 2. Herzton entsteht beim Schluss der Taschenklappen.' },
    { id: 'isovolumetrisch', typ: 'mc', frage: 'In welcher Phase sind alle vier Herzklappen geschlossen und der Druck steigt bei gleichem Volumen?',
      optionen: ['Austreibungsphase', 'Anspannungsphase', 'Füllungsphase', 'Vorhofkontraktion'], richtig: 1,
      erklaerung: 'In der Anspannungsphase (isovolumetrische Kontraktion) ist die Kammer ein geschlossener Raum. Auch in der Entspannungsphase sind alle Klappen zu – dort fällt der Druck.' },
    { id: 'ekg-kopplung', typ: 'zuordnung', frage: 'Ordne das EKG-Ereignis dem mechanischen Geschehen zu, das ihm folgt.',
      paare: [
        { links: 'P-Welle', rechts: 'Vorhofkontraktion' },
        { links: 'QRS-Komplex', rechts: 'Kammerkontraktion, Schluss der Segelklappen' },
        { links: 'Ende der T-Welle', rechts: 'Schluss der Aortenklappe' }
      ],
      erklaerung: 'Die elektrische Erregung geht der Kontraktion voraus. Die T-Welle ist die Erregungsrückbildung der Kammern; an ihrem Ende erschlafft die Kammer und die Aortenklappe schließt.' },
    { id: 'tachykardie', typ: 'mc', frage: 'Die Herzfrequenz steigt von 70 auf 120/min. Welche Phase wird am stärksten verkürzt?',
      optionen: ['Anspannungsphase', 'Austreibungsphase', 'Diastole (vor allem die Füllungsphase)', 'Alle Phasen gleichmäßig'], richtig: 2,
      erklaerung: 'Die Systolendauer ändert sich relativ wenig, die Diastole schrumpft deutlich. Probiere es am Frequenzregler aus: Die langsame Füllung verschwindet fast ganz.' },
    { id: 'aortendruck', typ: 'mc', frage: 'Wann öffnet die Aortenklappe?',
      optionen: ['Sobald die P-Welle beginnt', 'Wenn der Druck in der linken Kammer den Aortendruck (ca. 80 mmHg) übersteigt', 'Wenn der Vorhofdruck höher ist als der Kammerdruck', 'Am Ende der T-Welle'], richtig: 1,
      erklaerung: 'Klappen bewegen sich passiv nach dem Druckgefälle. Die Aortenklappe öffnet, sobald der Kammerdruck den diastolischen Aortendruck übersteigt – damit endet die Anspannungsphase.' }
  ],
  meta: meta(Q.schmidt, Q.silbernagl, Q.huch, Q.menche)
}

export const EIGENFREQUENZEN = [
  { zentrum: 'Sinusknoten', rang: 'primäres Zentrum', frequenz: '60–80' },
  { zentrum: 'AV-Knoten (mit His-Bündel)', rang: 'sekundäres Zentrum', frequenz: '40–50' },
  { zentrum: 'Kammer-Erregungsleitung (Tawara, Purkinje)', rang: 'tertiäres Zentrum', frequenz: '20–40' }
] as const

export const ERREGUNGSLEITUNG: Einheit = {
  id: 'erregungsleitung', nr: '02', titel: 'Erregungsleitung', gruppe: 'Herz und Kreislauf', tiefe: 'voll',
  kurz: 'Vom Sinusknoten bis zu den Purkinje-Fasern – mit Eigenfrequenzen und EKG.',
  phasen: [
    { id: 'sinusknoten', titel: 'Sinusknoten', dauer: 1.4, text: 'Im Sinusknoten (rechter Vorhof, nahe der oberen Hohlvene) depolarisieren die Zellen von selbst langsam bis zur Schwelle. Er ist am schnellsten und gibt deshalb den Takt vor: Sinusrhythmus, in Ruhe etwa 60–80/min.' },
    { id: 'vorhoefe', titel: 'Vorhöfe', dauer: 1.6, text: 'Die Erregung breitet sich über die Vorhofmuskulatur aus. Im EKG entsteht die P-Welle. Vorhöfe und Kammern sind durch das Herzskelett elektrisch getrennt – einziger Weg ist der AV-Knoten.' },
    { id: 'av-knoten', titel: 'AV-Knoten · Verzögerung', dauer: 1.8, text: 'Der AV-Knoten leitet langsam. Diese Verzögerung (im EKG die PQ-Strecke) gibt den Vorhöfen Zeit, die Kammern zu füllen, bevor diese kontrahieren. Zugleich schützt sie die Kammern vor zu schnellen Vorhoferregungen.' },
    { id: 'his', titel: 'His-Bündel', dauer: 1, text: 'Das His-Bündel durchbricht das Herzskelett und leitet die Erregung in die Kammerscheidewand.' },
    { id: 'tawara', titel: 'Tawara-Schenkel', dauer: 1.2, text: 'In der Kammerscheidewand teilt sich die Leitung in den rechten und linken Tawara-Schenkel (Kammerschenkel). Die Erregung läuft Richtung Herzspitze.' },
    { id: 'purkinje', titel: 'Purkinje-Fasern', dauer: 1.6, text: 'Die Purkinje-Fasern verteilen die Erregung sehr schnell im Kammermyokard – von der Herzspitze zur Basis und von innen nach außen. Im EKG: QRS-Komplex. Die Kammern kontrahieren fast gleichzeitig und wirkungsvoll.' },
    { id: 'repolarisation', titel: 'Erregungsrückbildung', dauer: 1.6, text: 'Die Kammern repolarisieren (T-Welle) und sind danach wieder erregbar. Der Sinusknoten beginnt erneut mit der langsamen Depolarisation.' }
  ],
  karte: {
    kern: [
      'Reihenfolge: Sinusknoten → Vorhöfe → AV-Knoten → His-Bündel → Tawara-Schenkel → Purkinje-Fasern.',
      'Das schnellste Zentrum bestimmt den Takt; fällt es aus, übernimmt das nächste mit niedrigerer Eigenfrequenz.',
      'Der AV-Knoten verzögert die Überleitung (PQ-Zeit, normal 0,12–0,20 s).',
      'Purkinje-Fasern leiten am schnellsten – der QRS-Komplex ist deshalb schmal.'
    ],
    werte: [
      { label: 'Sinusknoten', wert: '60–80', einheit: '/min' },
      { label: 'AV-Knoten', wert: '40–50', einheit: '/min', hinweis: 'Ersatzrhythmus' },
      { label: 'Kammer', wert: '20–40', einheit: '/min', hinweis: 'Kammerersatzrhythmus' },
      { label: 'PQ-Zeit', wert: '0,12–0,20', einheit: 's' }
    ],
    praxis: 'Ein langsamer Puls mit breiten Kammerkomplexen kann ein Kammerersatzrhythmus sein, z. B. beim AV-Block III. Grades – die Kammern schlagen dann nur noch mit ihrer niedrigen Eigenfrequenz. Auffälligkeiten sofort melden.'
  },
  fragen: [
    { id: 'reihenfolge', typ: 'reihenfolge', frage: 'Ordne die Stationen der Erregungsleitung vom Ursprung bis zum Kammermyokard.',
      schritte: ['Sinusknoten', 'AV-Knoten', 'His-Bündel', 'Tawara-Schenkel', 'Purkinje-Fasern'],
      erklaerung: 'Die Erregung entsteht im Sinusknoten, läuft über die Vorhöfe zum AV-Knoten, durch das His-Bündel in die Tawara-Schenkel und über die Purkinje-Fasern ins Kammermyokard.' },
    { id: 'eigenfrequenz', typ: 'zuordnung', frage: 'Ordne jedem Zentrum seine Eigenfrequenz zu.',
      paare: [
        { links: 'Sinusknoten', rechts: '60–80/min' },
        { links: 'AV-Knoten', rechts: '40–50/min' },
        { links: 'Kammer-Erregungsleitung', rechts: '20–40/min' }
      ],
      erklaerung: 'Je weiter unten im Leitungssystem, desto langsamer die Eigenfrequenz. Lehrbücher nennen leicht unterschiedliche Spannen – entscheidend ist die Rangfolge.' },
    { id: 'av-sinn', typ: 'mc', frage: 'Welchen Sinn hat die Verzögerung im AV-Knoten?',
      optionen: ['Sie verlängert die Austreibungsphase', 'Die Vorhöfe können die Kammern füllen, bevor diese kontrahieren', 'Sie erzeugt den 2. Herzton', 'Sie beschleunigt die Herzfrequenz'], richtig: 1,
      erklaerung: 'Ohne Verzögerung würden Vorhöfe und Kammern fast gleichzeitig kontrahieren. Außerdem filtert der AV-Knoten zu schnelle Vorhoferregungen (z. B. bei Vorhofflimmern).' },
    { id: 'schrittmacher', typ: 'mc', frage: 'Warum ist normalerweise der Sinusknoten der Schrittmacher des Herzens?',
      optionen: ['Er liegt der Herzspitze am nächsten', 'Er hat die höchste Eigenfrequenz und erregt die anderen Zentren, bevor sie selbst die Schwelle erreichen', 'Er wird direkt vom Gehirn erregt', 'Er leitet am schnellsten'], richtig: 1,
      erklaerung: 'Das schnellste Zentrum „gewinnt“. Das vegetative Nervensystem verändert nur die Frequenz des Sinusknotens, es löst die Erregung nicht aus (Autorhythmie).' },
    { id: 'ekg', typ: 'zuordnung', frage: 'Was bildet das EKG an dieser Stelle ab?',
      paare: [
        { links: 'P-Welle', rechts: 'Erregungsausbreitung in den Vorhöfen' },
        { links: 'PQ-Strecke', rechts: 'Überleitung, v. a. Verzögerung im AV-Knoten' },
        { links: 'QRS-Komplex', rechts: 'Erregungsausbreitung in den Kammern' },
        { links: 'T-Welle', rechts: 'Erregungsrückbildung der Kammern' }
      ],
      erklaerung: 'Die Rückbildung der Vorhoferregung fällt in den QRS-Komplex und ist im Oberflächen-EKG nicht sichtbar.' }
  ],
  meta: meta(Q.schmidt, Q.silbernagl, Q.menche, Q.kenhubErregung)
}

export const KREISLAUF: Einheit = {
  id: 'kreislauf', nr: '03', titel: 'Blutkreislauf', gruppe: 'Herz und Kreislauf', tiefe: 'kompakt',
  kurz: 'Körper- und Lungenkreislauf hintereinander geschaltet – Sauerstoffsättigung farblich.',
  phasen: [
    { id: 'rechtes-herz', titel: 'Rechtes Herz', dauer: 2.2, text: 'Sauerstoffarmes Blut aus den Hohlvenen gelangt in den rechten Vorhof und die rechte Kammer. Die rechte Kammer pumpt es in den Truncus pulmonalis.' },
    { id: 'lunge', titel: 'Lungenkreislauf', dauer: 3, text: 'Die Lungenarterien führen sauerstoffarmes Blut – Arterien heißen so, weil sie vom Herzen wegführen. In den Lungenkapillaren nimmt das Blut O₂ auf und gibt CO₂ ab. Der Lungenkreislauf ist ein Niederdrucksystem.' },
    { id: 'linkes-herz', titel: 'Linkes Herz', dauer: 2.2, text: 'Sauerstoffreiches Blut fließt über die Lungenvenen in den linken Vorhof und die linke Kammer. Die linke Kammer pumpt es mit hohem Druck in die Aorta.' },
    { id: 'koerper', titel: 'Körperkreislauf', dauer: 3, text: 'Über Arterien und Arteriolen erreicht das Blut die Kapillaren der Organe. Dort geben die Erythrozyten Sauerstoff ab, das Blut nimmt CO₂ auf.' },
    { id: 'rueckfluss', titel: 'Venöser Rückfluss', dauer: 2.4, text: 'Venen sammeln das sauerstoffärmere Blut. Venenklappen, Muskelpumpe und Atmung unterstützen den Rückfluss über die obere und untere Hohlvene zum rechten Vorhof.' }
  ],
  karte: {
    kern: [
      'Lungen- und Körperkreislauf sind hintereinander geschaltet; beide Kammern fördern pro Minute gleich viel Blut.',
      'Arterien führen vom Herzen weg, Venen zum Herzen hin – unabhängig vom Sauerstoffgehalt.',
      'Körperkreislauf: Hochdrucksystem (Aorta ca. 120/80 mmHg). Lungenkreislauf: Niederdrucksystem.',
      'Gasaustausch findet nur in den Kapillaren statt.'
    ],
    werte: [
      { label: 'Herzzeitvolumen', wert: '≈ 5', einheit: 'l/min', hinweis: 'in Ruhe, Erwachsene' },
      { label: 'SaO₂ arteriell', wert: '≈ 96–98', einheit: '%', hinweis: 'gesunde Erwachsene' },
      { label: 'Gemischtvenös', wert: '≈ 70–75', einheit: '%', hinweis: 'Sättigung in der A. pulmonalis' }
    ],
    praxis: 'Die Pulsoxymetrie misst die Sättigung im arteriellen (sauerstoffreichen) Blut am Finger oder Ohr.'
  },
  fragen: [
    { id: 'lungenarterie', typ: 'mc', frage: 'Welches Gefäß führt sauerstoffarmes Blut?',
      optionen: ['Aorta', 'Lungenvene (V. pulmonalis)', 'Lungenarterie (A. pulmonalis)', 'Halsschlagader (A. carotis)'], richtig: 2,
      erklaerung: 'Die Lungenarterien bringen das sauerstoffarme Blut aus der rechten Kammer zur Lunge. Die Lungenvenen führen sauerstoffreiches Blut zum linken Vorhof.' },
    { id: 'weg', typ: 'reihenfolge', frage: 'Verfolge ein Erythrozyt ab dem rechten Vorhof.',
      schritte: ['Rechter Vorhof', 'Rechte Kammer', 'Lungenkapillaren', 'Linker Vorhof', 'Linke Kammer', 'Aorta'],
      erklaerung: 'Rechtes Herz → Lunge → linkes Herz → Körper. Die Lungenvenen münden in den linken Vorhof.' },
    { id: 'druck', typ: 'mc', frage: 'Welche Aussage zum Lungenkreislauf trifft zu?',
      optionen: ['Er hat einen höheren Druck als der Körperkreislauf', 'Er ist ein Niederdrucksystem', 'Er wird von der linken Kammer versorgt', 'Er führt nur sauerstoffreiches Blut'], richtig: 1,
      erklaerung: 'Die rechte Kammer muss das Blut nur durch die nahe Lunge pumpen; der Druck ist deutlich niedriger als im Körperkreislauf, ihre Wand entsprechend dünner.' }
  ],
  meta: meta(Q.schmidt, Q.silbernagl, Q.huch, Q.menche)
}
