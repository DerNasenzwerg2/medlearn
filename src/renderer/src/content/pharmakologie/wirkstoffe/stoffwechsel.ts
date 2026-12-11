import type { Wirkstoff } from '../types'
import { Q, wMeta } from '../quellen'

const HYPO = 'Hypoglykämiezeichen: Schwitzen, Zittern, Herzrasen, Heißhunger, Unruhe, Verwirrtheit bis Bewusstlosigkeit'
const SPRITZSTELLEN = 'Spritzstellen auf Verhärtungen (Lipohypertrophie) prüfen und innerhalb der Region systematisch wechseln – in verhärtetes Gewebe gespritztes Insulin wirkt unzuverlässig'
const IE = 'Hochrisikoarzneimittel: Angaben immer in „Einheiten“/IE ausschreiben – Abkürzungen wie „E“ oder „U“ können als Ziffer verlesen werden'
const LAGERUNG = 'Vorrat im Kühlschrank (nicht einfrieren), angebrochenen Pen bei Raumtemperatur; Anbruchdatum notieren und Verwendbarkeitsdauer laut Fachinformation beachten'
const INSULIN_WW = ['Betablocker: Hypoglykämie-Warnzeichen können fehlen', 'Glukokortikoide, Thiaziddiuretika: Blutzuckeranstieg, höherer Bedarf', 'Alkohol: erhöhte Hypoglykämiegefahr']

export const STOFFWECHSEL: Wirkstoff[] = [
  /* ---------- Orale Antidiabetika ---------- */
  {
    id: 'metformin', name: 'Metformin', gruppe: 'antidiabetika', untergruppe: 'Biguanid',
    mechanismus: 'Hemmt vor allem die Glukoseneubildung in der Leber und verbessert die Insulinempfindlichkeit. Regt die Insulinausschüttung nicht an – allein gegeben daher kein relevantes Hypoglykämierisiko.',
    indikationen: ['Typ-2-Diabetes (häufig Mittel der ersten Wahl)'],
    kontraindikationen: ['Stark eingeschränkte Nierenfunktion', 'Zustände mit Sauerstoffmangel im Gewebe: Sepsis, Schock, dekompensierte Herzinsuffizienz, respiratorische Insuffizienz', 'Diabetische Ketoazidose', 'Leberinsuffizienz, Alkoholabhängigkeit'],
    nebenwirkungen: ['Übelkeit, Durchfall, Bauchschmerzen, Metallgeschmack (v. a. zu Beginn)', 'Laktatazidose (selten, aber lebensbedrohlich)', 'Vitamin-B₁₂-Mangel bei Langzeittherapie'],
    wechselwirkungen: ['Jodhaltige Kontrastmittel: Risiko einer Laktatazidose bei Nierenfunktionsverschlechterung – Pausieren nach ärztlicher Anordnung', 'Alkohol: erhöhtes Laktatazidoserisiko', 'Diuretika und NSAR können die Nierenfunktion verschlechtern'],
    applikation: ['p.o.'],
    beobachtung: ['Blutzucker nach Anordnung', 'Magen-Darm-Beschwerden', 'Laktatazidose-Warnzeichen: Muskelkrämpfe, Bauchschmerzen, schnelle tiefe Atmung, Schwäche', 'Nierenwerte nach Anordnung'],
    verabreichung: ['Zu oder nach den Mahlzeiten einnehmen', 'Vor Eingriffen und Kontrastmitteluntersuchungen Vorgehen ärztlich klären'],
    meta: wMeta(Q.nvlDiabetes)
  },
  {
    id: 'empagliflozin', name: 'Empagliflozin', gruppe: 'antidiabetika', untergruppe: 'SGLT2-Hemmer (Gliflozin)',
    mechanismus: 'Hemmt den Natrium-Glukose-Cotransporter 2 im proximalen Tubulus der Niere: Glukose wird vermehrt mit dem Urin ausgeschieden. Leicht harntreibend.',
    indikationen: ['Typ-2-Diabetes', 'Herzinsuffizienz', 'Chronische Nierenkrankheit'],
    kontraindikationen: ['Überempfindlichkeit gegen Empagliflozin', 'Nicht zur Behandlung des Typ-1-Diabetes'],
    nebenwirkungen: ['Genitale Pilzinfektionen, Harnwegsinfektionen', 'Volumenmangel, Blutdruckabfall', 'Diabetische Ketoazidose – auch bei normalen oder nur leicht erhöhten Blutzuckerwerten (euglykämisch)', 'Sehr selten Fournier-Gangrän'],
    wechselwirkungen: ['Diuretika: verstärkter Flüssigkeitsverlust', 'Insulin und Sulfonylharnstoffe: erhöhtes Hypoglykämierisiko'],
    applikation: ['p.o.'],
    beobachtung: ['Trinkmenge, Exsikkosezeichen, Blutdruck', 'Brennen beim Wasserlassen, Juckreiz im Genitalbereich', 'Übelkeit, Erbrechen, Bauchschmerzen, Atemveränderung als Ketoazidosezeichen'],
    verabreichung: ['Intimhygiene unterstützen und beraten', 'Bei Operationen, akuter Erkrankung oder Nahrungskarenz Pausieren nach ärztlicher Anordnung'],
    meta: wMeta(Q.nvlDiabetes)
  },

  /* ---------- Insuline ---------- */
  {
    id: 'normalinsulin', name: 'Normalinsulin (Humaninsulin)', gruppe: 'insuline', untergruppe: 'Kurz wirksames Humaninsulin (Bolusinsulin)',
    mechanismus: 'Fördert die Aufnahme von Glukose in Muskel- und Fettzellen, die Glykogenbildung und hemmt Glukoseneubildung und Fettabbau. Verschiebt Kalium in die Zellen. Klare Lösung; Wirkbeginn langsamer als bei schnell wirksamen Analoga.',
    indikationen: ['Diabetes mellitus mit Insulinbedarf (Mahlzeiten- und Korrekturinsulin)', 'Intravenöse Insulintherapie, z. B. bei diabetischer Ketoazidose', 'Behandlung einer Hyperkaliämie zusammen mit Glukose (nach Anordnung)'],
    kontraindikationen: ['Hypoglykämie', 'Überempfindlichkeit gegen Bestandteile'],
    nebenwirkungen: ['Hypoglykämie', 'Hypokaliämie, besonders bei i.v.-Gabe', 'Lipohypertrophie an den Spritzstellen', 'Gewichtszunahme'],
    wechselwirkungen: INSULIN_WW,
    applikation: ['s.c.', 'i.v.'],
    beobachtung: ['Blutzucker vor der Gabe und nach Anordnung', HYPO, SPRITZSTELLEN, 'Bei i.v.-Therapie: engmaschig Blutzucker und Kalium'],
    verabreichung: [IE, 'Spritz-Ess-Abstand nach ärztlicher Anordnung bzw. Schulung', 'Nur mit Insulinspritzen bzw. Pens der passenden Konzentration aufziehen', LAGERUNG],
    hochrisiko: true,
    meta: wMeta(Q.nvlDiabetes, Q.apsAmts)
  },
  {
    id: 'insulin-aspart', name: 'Insulin aspart', gruppe: 'insuline', untergruppe: 'Schnell wirksames Insulinanalogon (Bolusinsulin)',
    mechanismus: 'Gentechnisch verändertes Insulin, das sich nach der Injektion schneller verteilt: rascher Wirkbeginn und kürzere Wirkdauer als Normalinsulin.',
    indikationen: ['Diabetes mellitus: Mahlzeiten- und Korrekturinsulin, auch in Insulinpumpen'],
    kontraindikationen: ['Hypoglykämie', 'Überempfindlichkeit gegen Bestandteile'],
    nebenwirkungen: ['Hypoglykämie', 'Lipohypertrophie', 'Reaktionen an der Injektionsstelle'],
    wechselwirkungen: INSULIN_WW,
    applikation: ['s.c.', 'i.v.'],
    beobachtung: ['Blutzucker vor der Mahlzeit', HYPO, SPRITZSTELLEN, 'Tatsächlich gegessene Menge: Wurde die Mahlzeit verzehrt?'],
    verabreichung: [IE, 'Unmittelbar vor der Mahlzeit (oder nach Anordnung kurz danach) – kein längerer Spritz-Ess-Abstand nötig', LAGERUNG],
    hochrisiko: true,
    meta: wMeta(Q.nvlDiabetes, Q.apsAmts)
  },
  {
    id: 'insulin-glargin', name: 'Insulin glargin', gruppe: 'insuline', untergruppe: 'Lang wirksames Insulinanalogon (Basalinsulin)',
    mechanismus: 'Bildet nach der s.c.-Injektion feine Ablagerungen, aus denen Insulin langsam und gleichmäßig freigesetzt wird; deckt den Grundbedarf über den Tag.',
    indikationen: ['Diabetes mellitus: Basalinsulin bei Typ-1- und Typ-2-Diabetes'],
    kontraindikationen: ['Hypoglykämie', 'Überempfindlichkeit gegen Bestandteile'],
    nebenwirkungen: ['Hypoglykämie (auch nachts)', 'Lipohypertrophie', 'Reaktionen an der Injektionsstelle'],
    wechselwirkungen: INSULIN_WW,
    applikation: ['s.c.'],
    beobachtung: ['Nüchternblutzucker', HYPO + ' – auch nachts', SPRITZSTELLEN],
    verabreichung: [IE, 'Nur s.c., nicht i.v.; nicht mit anderen Insulinen mischen', 'Präparate gibt es in unterschiedlichen Konzentrationen – nicht untereinander austauschen; aus Pens kein Insulin mit einer Spritze entnehmen', 'Jeden Tag zur gleichen Uhrzeit', LAGERUNG],
    hochrisiko: true,
    meta: wMeta(Q.nvlDiabetes, Q.apsAmts)
  },

  /* ---------- PPI ---------- */
  {
    id: 'pantoprazol', name: 'Pantoprazol', gruppe: 'ppi', untergruppe: 'Protonenpumpenhemmer (PPI)',
    mechanismus: 'Wird in den sauren Belegzellen des Magens aktiviert und hemmt die H⁺/K⁺-ATPase (Protonenpumpe) irreversibel – die Säureproduktion sinkt stark.',
    indikationen: ['Refluxkrankheit', 'Magen- und Zwölffingerdarmgeschwüre', 'Ulkusprophylaxe bei Risikopatienten unter NSAR', 'Teil der Eradikationstherapie von Helicobacter pylori'],
    kontraindikationen: ['Überempfindlichkeit gegen Pantoprazol oder andere PPI', 'Gleichzeitige Gabe von Atazanavir (HIV-Therapie)'],
    nebenwirkungen: ['Kopfschmerzen, Durchfall, Bauchschmerzen', 'Bei Langzeitanwendung: Magnesiummangel, Vitamin-B₁₂-Mangel, erhöhtes Frakturrisiko', 'Erhöhtes Risiko für Clostridioides-difficile-Infektionen'],
    wechselwirkungen: ['Arzneimittel, deren Aufnahme Magensäure benötigt (z. B. bestimmte Azol-Antimykotika, HIV-Mittel): verminderte Wirkung', 'Methotrexat (hochdosiert): Spiegelanstieg möglich'],
    applikation: ['p.o.', 'i.v.'],
    beobachtung: ['Wirkung auf Sodbrennen und Oberbauchbeschwerden', 'Stuhlgang', 'Bei Langzeiteinnahme: Notwendigkeit regelmäßig ärztlich überprüfen lassen'],
    verabreichung: ['Magensaftresistente Tablette im Ganzen schlucken, nicht zerkauen oder zerkleinern', 'Etwa eine Stunde vor einer Mahlzeit einnehmen'],
    meta: wMeta()
  },
  {
    id: 'omeprazol', name: 'Omeprazol', gruppe: 'ppi', untergruppe: 'Protonenpumpenhemmer (PPI)',
    mechanismus: 'Hemmt in den Belegzellen die H⁺/K⁺-ATPase irreversibel und senkt so die Magensäureproduktion.',
    indikationen: ['Refluxkrankheit', 'Magen- und Zwölffingerdarmgeschwüre', 'Ulkusprophylaxe unter NSAR', 'Helicobacter-pylori-Eradikation'],
    kontraindikationen: ['Überempfindlichkeit gegen PPI', 'Gleichzeitige Gabe von Nelfinavir'],
    nebenwirkungen: ['Kopfschmerzen, Durchfall, Blähungen', 'Bei Langzeitanwendung: Magnesium- und Vitamin-B₁₂-Mangel, Frakturrisiko', 'Erhöhtes Risiko für C.-difficile-Infektionen'],
    wechselwirkungen: ['Clopidogrel: abgeschwächte Thrombozytenhemmung (Omeprazol hemmt CYP2C19) – Kombination vermeiden', 'Arzneimittel mit säureabhängiger Aufnahme: verminderte Wirkung'],
    applikation: ['p.o.', 'i.v.'],
    beobachtung: ['Wirkung auf Beschwerden', 'Medikationsplan auf Clopidogrel prüfen'],
    verabreichung: ['Kapseln/Tabletten nicht zerkauen; bei Schluckstörungen nur nach Fachinformation öffnen (Pellets nicht zerkleinern)', 'Vor einer Mahlzeit einnehmen'],
    meta: wMeta()
  }
]
