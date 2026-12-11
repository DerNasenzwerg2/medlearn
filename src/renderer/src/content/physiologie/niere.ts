// Niere und inneres Milieu: Nierenfunktion, Wasser- und Elektrolythaushalt.
import type { Einheit } from './typen'
import { Q, meta } from './quellen'

export const NIERE: Einheit = {
  id: 'niere', nr: '08', titel: 'Niere · glomeruläre Filtration', gruppe: 'Niere und Milieu', tiefe: 'voll',
  kurz: 'Filtration, Rückresorption und Sekretion entlang des Nephrons – vom Primär- zum Endharn.',
  phasen: [
    { id: 'filtration', titel: 'Filtration im Glomerulus', dauer: 2.2, text: 'Der Blutdruck in den Glomerulus-Kapillaren presst Wasser und kleine gelöste Teilchen (Na⁺, Glukose, Harnstoff …) in die Bowman-Kapsel. Blutzellen und große Eiweiße bleiben im Blut. Es entsteht der Primärharn – etwa 180 l pro Tag.' },
    { id: 'proximal', titel: 'Proximaler Tubulus', dauer: 2.2, text: 'Hier wird der größte Teil zurückgeholt: etwa zwei Drittel von Wasser und Na⁺, Glukose und Aminosäuren normalerweise vollständig. Übersteigt der Blutzucker die Nierenschwelle (ca. 160–180 mg/dl), erscheint Glukose im Urin.' },
    { id: 'henle', titel: 'Henle-Schleife', dauer: 2, text: 'Der absteigende Teil lässt Wasser heraus, der aufsteigende pumpt Salz ins Nierenmark, ist aber wasserundurchlässig. So entsteht im Mark eine hohe Salzkonzentration – Voraussetzung für die spätere Harnkonzentrierung (Gegenstromprinzip).' },
    { id: 'distal', titel: 'Distaler Tubulus', dauer: 2, text: 'Feinregulation: Aldosteron fördert die Rückresorption von Na⁺ (Wasser folgt) und die Ausscheidung von K⁺.' },
    { id: 'sekretion', titel: 'Sekretion', dauer: 1.8, text: 'Die Tubuluszellen geben Stoffe aktiv in den Harn ab, z. B. H⁺ (Säure-Basen-Haushalt), K⁺ und manche Arzneimittel. So werden Stoffe ausgeschieden, die nicht ausreichend filtriert werden.' },
    { id: 'sammelrohr', titel: 'Sammelrohr · ADH', dauer: 2.2, text: 'ADH (Adiuretin) baut Wasserkanäle in die Sammelrohrwand ein. Wasser folgt dem salzreichen Nierenmark – der Harn wird konzentriert. Am Ende bleibt der Endharn: etwa 1,5 l pro Tag, also rund 1 % des Primärharns.' }
  ],
  karte: {
    kern: [
      'Drei Grundprozesse: Filtration (Glomerulus), Rückresorption und Sekretion (Tubulus).',
      'Aus ca. 180 l Primärharn werden ca. 1,5 l Endharn – rund 99 % werden zurückgeholt.',
      'Aldosteron: Na⁺ zurück, K⁺ hinaus. ADH: Wasser zurück (konzentrierter Harn).',
      'Die GFR ist das wichtigste Maß der Nierenfunktion; sie wird meist aus dem Serum-Kreatinin geschätzt (eGFR).'
    ],
    werte: [
      { label: 'GFR', wert: '≈ 120', einheit: 'ml/min', hinweis: 'junge Erwachsene; sinkt mit dem Alter' },
      { label: 'Primärharn', wert: '≈ 180', einheit: 'l/Tag' },
      { label: 'Endharn', wert: '≈ 1,5', einheit: 'l/Tag' },
      { label: 'Nierenschwelle Glukose', wert: '≈ 160–180', einheit: 'mg/dl' }
    ],
    praxis: 'Die Urinausscheidung ist ein empfindliches Zeichen der Nierendurchblutung. Bilanzierung und stündliche Diurese (z. B. im Schock) gehören deshalb zur Beobachtung.'
  },
  fragen: [
    { id: 'primaerharn', typ: 'mc', frage: 'Wie viel Primärharn bilden die Nieren eines Erwachsenen etwa pro Tag?',
      optionen: ['ca. 1,5 l', 'ca. 18 l', 'ca. 180 l', 'ca. 1800 l'], richtig: 2,
      erklaerung: 'Bei einer GFR von ca. 120 ml/min entstehen rund 180 l pro Tag. Davon werden etwa 99 % zurückgeholt; übrig bleiben ca. 1,5 l Endharn.' },
    { id: 'filter', typ: 'mc', frage: 'Was wird im gesunden Glomerulus NICHT filtriert?',
      optionen: ['Glukose', 'Natrium', 'Große Plasmaeiweiße wie Albumin', 'Harnstoff'], richtig: 2,
      erklaerung: 'Die Filtermembran hält Blutzellen und große Eiweiße zurück. Eiweiß im Urin (Proteinurie) weist auf einen Schaden des Filters hin.' },
    { id: 'hormone', typ: 'zuordnung', frage: 'Ordne die Hormone ihrer Wirkung an der Niere zu.',
      paare: [
        { links: 'ADH (Adiuretin)', rechts: 'Wasserrückresorption im Sammelrohr' },
        { links: 'Aldosteron', rechts: 'Na⁺-Rückresorption, K⁺-Ausscheidung' }
      ],
      erklaerung: 'Fehlt ADH (Diabetes insipidus), werden große Mengen verdünnten Urins ausgeschieden.' },
    { id: 'glukose', typ: 'mc', frage: 'Warum findet sich bei gesunden Menschen keine Glukose im Urin?',
      optionen: ['Glukose wird nicht filtriert', 'Glukose wird im proximalen Tubulus vollständig zurückresorbiert', 'Glukose wird im Sammelrohr verbrannt', 'Glukose wird über die Galle ausgeschieden'], richtig: 1,
      erklaerung: 'Glukose wird frei filtriert und im proximalen Tubulus zurückgeholt – bis zur Nierenschwelle. Darüber (z. B. bei entgleistem Diabetes) tritt Glukosurie auf.' },
    { id: 'reihenfolge', typ: 'reihenfolge', frage: 'Ordne die Abschnitte des Nephrons in Flussrichtung.',
      schritte: ['Glomerulus mit Bowman-Kapsel', 'Proximaler Tubulus', 'Henle-Schleife', 'Distaler Tubulus', 'Sammelrohr'],
      erklaerung: 'Vom Sammelrohr fließt der Endharn über Nierenkelche und Nierenbecken in den Harnleiter.' },
    { id: 'sekretion', typ: 'mc', frage: 'Was versteht man unter tubulärer Sekretion?',
      optionen: ['Abpressen von Plasma in die Bowman-Kapsel', 'Aktive Abgabe von Stoffen (z. B. H⁺, K⁺, manche Arzneimittel) aus dem Blut in den Tubulus', 'Rückholung von Wasser ins Blut', 'Bildung von Renin'], richtig: 1,
      erklaerung: 'Sekretion ergänzt die Filtration: Stoffe gelangen zusätzlich aus den Kapillaren um den Tubulus in den Harn.' }
  ],
  meta: meta(Q.schmidt, Q.silbernagl, Q.huch, Q.menche)
}

/** Verteilung des Körperwassers (Anteil am Körpergewicht, Erwachsene, vereinfacht) */
export const WASSER = { gesamt: 0.6, intrazellulaer: 0.4, interstitiell: 0.15, intravasal: 0.05 } as const

export const ELEKTROLYTE = [
  { name: 'Natrium', zeichen: 'Na⁺', bereich: '135–145', einheit: 'mmol/l', ort: 'wichtigstes Kation außerhalb der Zellen; bestimmt die Wasserverteilung', },
  { name: 'Kalium', zeichen: 'K⁺', bereich: '3,5–5,0', einheit: 'mmol/l', ort: 'wichtigstes Kation in den Zellen; nur ca. 2 % liegen im Extrazellulärraum' },
  { name: 'Calcium (gesamt)', zeichen: 'Ca²⁺', bereich: '2,2–2,6', einheit: 'mmol/l', ort: 'Knochen, Muskelkontraktion, Gerinnung, Erregbarkeit' },
  { name: 'Chlorid', zeichen: 'Cl⁻', bereich: '≈ 100', einheit: 'mmol/l', ort: 'wichtigstes Anion außerhalb der Zellen' },
  { name: 'Magnesium', zeichen: 'Mg²⁺', bereich: '≈ 0,7–1,0', einheit: 'mmol/l', ort: 'vor allem in Zellen und Knochen; Enzyme, Erregbarkeit' }
] as const

export const BILANZ = {
  zufuhr: [{ k: 'Getränke', l: 1.5 }, { k: 'feste Nahrung', l: 0.7 }, { k: 'Oxidationswasser', l: 0.3 }],
  abgabe: [{ k: 'Urin', l: 1.5 }, { k: 'Haut', l: 0.5 }, { k: 'Lunge', l: 0.4 }, { k: 'Stuhl', l: 0.1 }]
} as const

export const WASSER_ELEKTROLYTE: Einheit = {
  id: 'wasser-elektrolyte', nr: '12', titel: 'Wasser- und Elektrolythaushalt', gruppe: 'Niere und Milieu', tiefe: 'kompakt',
  kurz: 'Flüssigkeitsräume, Tagesbilanz und die wichtigsten Elektrolyte mit Normbereichen.',
  phasen: [
    { id: 'aufnahme', titel: 'Aufnahme', dauer: 1.8, text: 'Wasser wird über Getränke und Nahrung aufgenommen und im Darm resorbiert; etwas entsteht im Stoffwechsel (Oxidationswasser).' },
    { id: 'plasma', titel: 'Intravasalraum', dauer: 1.8, text: 'Im Blutplasma verteilt es sich zuerst. Das Plasma ist der kleinste Raum – aber der, den wir mit Infusionen direkt erreichen.' },
    { id: 'interstitium', titel: 'Interstitium', dauer: 1.8, text: 'Über die Kapillarwand tauscht das Plasma Wasser und Elektrolyte frei mit dem Zwischenzellraum aus. Eiweiße bleiben weitgehend im Gefäß und halten Wasser dort (kolloidosmotischer Druck).' },
    { id: 'zelle', titel: 'Intrazellulärraum', dauer: 1.8, text: 'Zwischen Interstitium und Zellen bewegt sich Wasser durch Osmose: Es folgt der höheren Teilchenkonzentration. Na⁺ (außen) und K⁺ (innen) bestimmen diese Verteilung maßgeblich.' },
    { id: 'abgabe', titel: 'Abgabe', dauer: 1.8, text: 'Wasser verlässt den Körper über Niere (Urin), Haut, Lunge und Stuhl. Die Niere passt die Ausscheidung an – gesteuert u. a. durch ADH und Aldosteron.' }
  ],
  karte: {
    kern: [
      'Erwachsene bestehen zu ca. 60 % aus Wasser (Säuglinge mehr, ältere Menschen weniger).',
      'Etwa zwei Drittel liegen in den Zellen, ein Drittel außerhalb (Interstitium und Plasma).',
      'Natrium dominiert außerhalb, Kalium innerhalb der Zellen.',
      'Wasser folgt dem Natrium (Osmose).'
    ],
    werte: [
      { label: 'Natrium', wert: '135–145', einheit: 'mmol/l' },
      { label: 'Kalium', wert: '3,5–5,0', einheit: 'mmol/l' },
      { label: 'Calcium gesamt', wert: '2,2–2,6', einheit: 'mmol/l' },
      { label: 'Tagesumsatz Wasser', wert: '≈ 2,5', einheit: 'l', hinweis: 'Erwachsene, ohne Fieber/Schwitzen' }
    ],
    praxis: 'Referenzbereiche unterscheiden sich je nach Labor geringfügig – maßgeblich ist der Befund des eigenen Labors. Ältere Menschen haben weniger Körperwasser und ein schwächeres Durstgefühl: Exsikkosegefahr.'
  },
  fragen: [
    { id: 'kalium', typ: 'mc', frage: 'Welches Kation liegt überwiegend in den Zellen?',
      optionen: ['Natrium', 'Kalium', 'Calcium', 'Chlorid'], richtig: 1,
      erklaerung: 'Kalium ist das wichtigste intrazelluläre Kation; der Serumspiegel (3,5–5,0 mmol/l) zeigt nur einen kleinen Ausschnitt.' },
    { id: 'raeume', typ: 'mc', frage: 'Wie verteilt sich das Körperwasser beim Erwachsenen ungefähr?',
      optionen: ['Zwei Drittel intrazellulär, ein Drittel extrazellulär', 'Die Hälfte im Blutplasma', 'Zwei Drittel im Interstitium', 'Gleich viel in allen drei Räumen'], richtig: 0,
      erklaerung: 'Vom Extrazellulärraum entfällt der größere Teil auf das Interstitium, der kleinere auf das Plasma.' },
    { id: 'normwerte', typ: 'zuordnung', frage: 'Ordne die Referenzbereiche (Serum, Erwachsene) zu.',
      paare: [
        { links: 'Natrium', rechts: '135–145 mmol/l' },
        { links: 'Kalium', rechts: '3,5–5,0 mmol/l' },
        { links: 'Calcium gesamt', rechts: '2,2–2,6 mmol/l' }
      ],
      erklaerung: 'Laborabhängig können die Grenzen leicht abweichen.' }
  ],
  meta: meta(Q.schmidt, Q.silbernagl, Q.huch, Q.menche)
}
