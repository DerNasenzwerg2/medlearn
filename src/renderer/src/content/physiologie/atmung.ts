// Atmung: Atemmechanik und Gasaustausch.
import type { Einheit } from './typen'
import { Q, meta } from './quellen'

/** Druckwerte der Atemmechanik in cmH₂O (Lehrbuch-Größenordnung, ruhige Atmung) */
export const ATEMDRUCK = {
  pleuraRuhe: -5,
  pleuraInspiration: -8,
  alveolarInspiration: -1,
  alveolarExspiration: 1,
  zugvolumenMl: 500
} as const

export const ATEMMECHANIK: Einheit = {
  id: 'atemmechanik', nr: '04', titel: 'Atemmechanik', gruppe: 'Atmung', tiefe: 'voll',
  kurz: 'Zwerchfell, Zwischenrippenmuskeln und Druckverhältnisse bei Ein- und Ausatmung.',
  phasen: [
    { id: 'ruhe', titel: 'Atemruhelage', dauer: 0.6, text: 'Am Ende einer ruhigen Ausatmung halten sich zwei Kräfte die Waage: Die Lunge will sich zusammenziehen, der Brustkorb will sich ausdehnen. Im Pleuraspalt herrscht deshalb ein Unterdruck (ca. −5 cmH₂O). In den Alveolen herrscht Umgebungsdruck – es strömt keine Luft.' },
    { id: 'inspiration', titel: 'Inspiration (aktiv)', dauer: 1.6, text: 'Das Zwerchfell kontrahiert und flacht ab, die äußeren Zwischenrippenmuskeln heben die Rippen. Der Brustraum wird größer, der Pleuradruck sinkt (ca. −8 cmH₂O). Die Lunge folgt, der Alveolardruck wird leicht negativ – Luft strömt ein.' },
    { id: 'end-inspiration', titel: 'Ende der Inspiration', dauer: 0.3, text: 'Alveolardruck und Umgebungsdruck sind wieder gleich, der Luftstrom endet. Bei ruhiger Atmung wurden etwa 0,5 l eingeatmet (Atemzugvolumen).' },
    { id: 'exspiration', titel: 'Exspiration (passiv)', dauer: 2, text: 'Die Atemmuskeln erschlaffen. Die elastischen Rückstellkräfte von Lunge und Brustkorb verkleinern den Brustraum, der Alveolardruck wird leicht positiv – Luft strömt aus. In Ruhe braucht die Ausatmung keine Muskelarbeit. Bei forcierter Ausatmung helfen innere Zwischenrippenmuskeln und Bauchmuskeln.' }
  ],
  karte: {
    kern: [
      'Luft strömt immer vom höheren zum niedrigeren Druck.',
      'Inspiration ist aktiv (Zwerchfell als wichtigster Atemmuskel), ruhige Exspiration passiv.',
      'Der Unterdruck im Pleuraspalt hält die Lunge an der Brustwand – geht er verloren (Pneumothorax), fällt die Lunge zusammen.',
      'Atemhilfsmuskeln (z. B. M. sternocleidomastoideus, Mm. scaleni) unterstützen bei Atemnot.'
    ],
    werte: [
      { label: 'Pleuradruck', wert: '≈ −5 bis −8', einheit: 'cmH₂O', hinweis: 'Ruhe bis Ende Inspiration' },
      { label: 'Alveolardruck', wert: '≈ ±1', einheit: 'cmH₂O', hinweis: 'ruhige Atmung' },
      { label: 'Atemzugvolumen', wert: '≈ 0,5', einheit: 'l' },
      { label: 'Atemfrequenz', wert: '12–20', einheit: '/min', hinweis: 'Erwachsene in Ruhe' }
    ],
    praxis: 'Oberkörperhochlagerung entlastet das Zwerchfell; der Kutschersitz erleichtert den Einsatz der Atemhilfsmuskulatur.'
  },
  fragen: [
    { id: 'aktiv', typ: 'mc', frage: 'Welcher Muskel ist der wichtigste Einatemmuskel?',
      optionen: ['M. rectus abdominis', 'Zwerchfell (Diaphragma)', 'Innere Zwischenrippenmuskeln', 'M. trapezius'], richtig: 1,
      erklaerung: 'Das Zwerchfell kontrahiert, flacht ab und vergrößert so den Brustraum nach unten. Die äußeren Zwischenrippenmuskeln heben zusätzlich die Rippen.' },
    { id: 'passiv', typ: 'mc', frage: 'Wodurch kommt die ruhige Ausatmung zustande?',
      optionen: ['Durch Kontraktion des Zwerchfells', 'Durch die elastischen Rückstellkräfte von Lunge und Brustkorb', 'Durch die äußeren Zwischenrippenmuskeln', 'Durch Überdruck im Pleuraspalt'], richtig: 1,
      erklaerung: 'In Ruhe ist die Exspiration passiv. Erst bei forcierter Ausatmung arbeiten innere Zwischenrippenmuskeln und Bauchmuskeln mit.' },
    { id: 'pleura', typ: 'mc', frage: 'Was geschieht bei einem Pneumothorax?',
      optionen: ['Der Pleuraspalt füllt sich mit Luft, der Unterdruck geht verloren, die Lunge fällt zusammen', 'Der Alveolardruck steigt dauerhaft an', 'Das Zwerchfell kann nicht mehr kontrahieren', 'Die Lunge dehnt sich übermäßig aus'], richtig: 0,
      erklaerung: 'Nur der Unterdruck im Pleuraspalt hält die Lunge an der Brustwand. Dringt Luft ein, folgt die Lunge ihrer Eigenelastizität und kollabiert.' },
    { id: 'reihenfolge', typ: 'reihenfolge', frage: 'Ordne die Ereignisse bei der Einatmung.',
      schritte: ['Zwerchfell kontrahiert', 'Brustraum wird größer', 'Pleuradruck sinkt', 'Alveolardruck wird negativ', 'Luft strömt ein'],
      erklaerung: 'Muskelarbeit → Volumenzunahme → Druckabfall → Luftstrom entlang des Druckgefälles.' },
    { id: 'druck', typ: 'zuordnung', frage: 'Ordne den Alveolardruck der Atemphase zu.',
      paare: [
        { links: 'Inspiration', rechts: 'leicht unter Umgebungsdruck' },
        { links: 'Exspiration', rechts: 'leicht über Umgebungsdruck' },
        { links: 'Atemruhelage', rechts: 'gleich Umgebungsdruck' }
      ],
      erklaerung: 'Schon ein Unterschied von etwa 1 cmH₂O genügt bei ruhiger Atmung für den Luftstrom.' }
  ],
  meta: meta(Q.schmidt, Q.silbernagl, Q.huch, Q.menche)
}

/** Partialdrücke in mmHg (Lehrbuchwerte, Meereshöhe, Ruhe) */
export const PARTIALDRUCK = {
  alveolarO2: 100, alveolarCO2: 40,
  venoesO2: 40, venoesCO2: 46,
  arteriellO2: 95, arteriellCO2: 40,
  /** Kontaktzeit eines Erythrozyten in der Lungenkapillare in Ruhe (s) */
  kontaktzeit: 0.75,
  /** Zeit bis zum Druckausgleich für O₂ bei gesunder Lunge (s) */
  ausgleich: 0.25
} as const

export const GASAUSTAUSCH: Einheit = {
  id: 'gasaustausch', nr: '05', titel: 'Gasaustausch', gruppe: 'Atmung', tiefe: 'voll',
  kurz: 'Diffusion von O₂ und CO₂ an der Alveole – mit Partialdrücken und Kontaktzeit.',
  phasen: [
    { id: 'ankunft', titel: 'Venöses Blut kommt an', dauer: 1.4, text: 'Aus der Lungenarterie erreicht sauerstoffarmes Blut die Kapillare: pO₂ ca. 40 mmHg, pCO₂ ca. 46 mmHg. In der Alveole: pO₂ ca. 100 mmHg, pCO₂ ca. 40 mmHg.' },
    { id: 'o2', titel: 'O₂ diffundiert ins Blut', dauer: 2, text: 'O₂ wandert entlang seines Partialdruckgefälles (100 → 40 mmHg) durch die sehr dünne Blut-Luft-Schranke ins Plasma und wird im Erythrozyten an Hämoglobin gebunden.' },
    { id: 'co2', titel: 'CO₂ diffundiert in die Alveole', dauer: 1.6, text: 'CO₂ wandert in die Gegenrichtung (46 → 40 mmHg). Das Gefälle ist klein, aber CO₂ diffundiert etwa 20-mal leichter als O₂ – der Austausch gelingt trotzdem.' },
    { id: 'ausgleich', titel: 'Druckausgleich', dauer: 1.6, text: 'Bei gesunder Lunge sind die Partialdrücke schon nach etwa einem Drittel der Kontaktzeit (ca. 0,25 von 0,75 s) ausgeglichen. Diese Reserve wird bei Belastung genutzt, wenn das Blut schneller fließt.' },
    { id: 'abtransport', titel: 'Arterielles Blut', dauer: 1.4, text: 'Sauerstoffreiches Blut verlässt die Kapillare über die Lungenvenen zum linken Herzen. Durch geringe Beimischung venösen Blutes liegt der arterielle pO₂ etwas unter dem alveolären (ca. 95 mmHg).' }
  ],
  karte: {
    kern: [
      'Gase diffundieren vom Ort höheren zum Ort niedrigeren Partialdrucks.',
      'Die Diffusion ist umso besser, je größer Fläche und Druckdifferenz und je dünner die Membran (Fick’sches Gesetz).',
      'CO₂ diffundiert etwa 20-mal leichter als O₂ – Diffusionsstörungen betreffen zuerst die Sauerstoffaufnahme.',
      'In Ruhe ist der Ausgleich nach etwa einem Drittel der Kontaktzeit erreicht.'
    ],
    werte: [
      { label: 'Alveole pO₂ / pCO₂', wert: '100 / 40', einheit: 'mmHg' },
      { label: 'Venös pO₂ / pCO₂', wert: '40 / 46', einheit: 'mmHg' },
      { label: 'Arteriell pO₂ / pCO₂', wert: '≈ 95 / 40', einheit: 'mmHg' },
      { label: 'Kontaktzeit', wert: '≈ 0,75', einheit: 's', hinweis: 'in Ruhe' }
    ],
    praxis: 'Bei verdickter Membran (z. B. Lungenödem, Lungenfibrose) oder verkleinerter Fläche (z. B. Emphysem) fällt die Sauerstoffsättigung oft zuerst unter Belastung ab.'
  },
  fragen: [
    { id: 'richtung', typ: 'mc', frage: 'In welche Richtung diffundiert CO₂ an der Alveole?',
      optionen: ['Von der Alveole ins Blut', 'Vom Blut in die Alveole', 'Gar nicht – CO₂ wird nur über die Niere ausgeschieden', 'Vom Blut ins Interstitium der Brustwand'], richtig: 1,
      erklaerung: 'Im venösen Blut ist der pCO₂ (ca. 46 mmHg) höher als in der Alveole (ca. 40 mmHg). CO₂ diffundiert in die Alveole und wird abgeatmet.' },
    { id: 'werte', typ: 'zuordnung', frage: 'Ordne die Partialdrücke (Lehrbuchwerte) zu.',
      paare: [
        { links: 'pO₂ in der Alveole', rechts: 'ca. 100 mmHg' },
        { links: 'pO₂ im venösen Mischblut', rechts: 'ca. 40 mmHg' },
        { links: 'pCO₂ im venösen Mischblut', rechts: 'ca. 46 mmHg' }
      ],
      erklaerung: 'Der alveoläre pCO₂ liegt bei ca. 40 mmHg – genau so hoch wie danach im arteriellen Blut.' },
    { id: 'fick', typ: 'mc', frage: 'Was verschlechtert die Diffusion?',
      optionen: ['Größere Austauschfläche', 'Höhere Partialdruckdifferenz', 'Verdickte Alveolarwand (z. B. Lungenödem)', 'Mehr Kapillaren in der Lunge'], richtig: 2,
      erklaerung: 'Nach dem Fick’schen Gesetz sinkt die Diffusion mit zunehmender Strecke. Mehr Fläche oder höhere Druckdifferenz verbessern sie.' },
    { id: 'co2-leicht', typ: 'mc', frage: 'Warum reicht für CO₂ ein kleines Druckgefälle (ca. 6 mmHg)?',
      optionen: ['CO₂ wird aktiv transportiert', 'CO₂ diffundiert wegen seiner guten Löslichkeit etwa 20-mal leichter als O₂', 'CO₂ wird an Hämoglobin gepumpt', 'Die Kontaktzeit ist für CO₂ länger'], richtig: 1,
      erklaerung: 'Die Diffusion ist ein passiver Vorgang. CO₂ löst sich viel besser im Gewebe, deshalb genügt das kleine Gefälle.' },
    { id: 'reserve', typ: 'mc', frage: 'Was passiert bei körperlicher Belastung in der gesunden Lunge?',
      optionen: ['Die Kontaktzeit wird kürzer, reicht aber meist noch für den vollständigen Ausgleich', 'Die Kontaktzeit wird länger', 'Die Diffusion stoppt', 'Der alveoläre pO₂ fällt auf 40 mmHg'], richtig: 0,
      erklaerung: 'Das Blut fließt schneller; weil der Ausgleich normalerweise schon nach etwa einem Drittel der Strecke erreicht ist, bleibt eine Reserve. Bei Diffusionsstörungen fehlt diese Reserve.' }
  ],
  meta: meta(Q.schmidt, Q.silbernagl, Q.huch, Q.loyolaGas)
}
