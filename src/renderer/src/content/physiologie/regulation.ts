// Regulation: Hormonregelkreise und Säure-Basen-Haushalt.
import type { Einheit, Phase } from './typen'
import { Q, meta } from './quellen'

export const SCHILDDRUESE_PHASEN: Phase[] = [
  { id: 'trh', titel: 'Hypothalamus · TRH', dauer: 1.8, text: 'Der Hypothalamus misst den Hormonspiegel im Blut. Ist er niedrig, gibt er TRH (Thyreotropin-Releasing-Hormon) ab.' },
  { id: 'tsh', titel: 'Hypophyse · TSH', dauer: 1.8, text: 'TRH regt den Hypophysenvorderlappen an, TSH (Thyreoidea-stimulierendes Hormon) ins Blut abzugeben.' },
  { id: 't3t4', titel: 'Schilddrüse · T₃/T₄', dauer: 1.8, text: 'TSH regt die Schilddrüse zur Bildung und Abgabe von Thyroxin (T₄) und Trijodthyronin (T₃) an. Dafür braucht sie Jod.' },
  { id: 'wirkung', titel: 'Wirkung', dauer: 1.6, text: 'T₃/T₄ steigern in fast allen Geweben Grundumsatz und Wärmebildung und sind für Wachstum und Entwicklung nötig.' },
  { id: 'rueckkopplung', titel: 'Negative Rückkopplung', dauer: 2.2, text: 'Steigt der T₃/T₄-Spiegel, hemmt er Hypothalamus und Hypophyse: TRH und TSH sinken, die Schilddrüse wird weniger angeregt. So pendelt sich der Spiegel ein.' }
]

export const BLUTZUCKER_PHASEN: Phase[] = [
  { id: 'mahlzeit', titel: 'Nach einer Mahlzeit', dauer: 1.6, text: 'Glukose aus der Nahrung wird im Darm resorbiert, der Blutzucker steigt.' },
  { id: 'insulin', titel: 'Insulin', dauer: 2, text: 'Die B-Zellen der Langerhans-Inseln im Pankreas schütten Insulin aus. Muskel- und Fettzellen nehmen Glukose auf; Leber und Muskeln speichern sie als Glykogen. Der Blutzucker sinkt.' },
  { id: 'fasten', titel: 'Zwischen den Mahlzeiten', dauer: 1.6, text: 'Ohne Nahrungszufuhr wird weiter Glukose verbraucht – vor allem vom Gehirn. Der Blutzucker fällt.' },
  { id: 'glukagon', titel: 'Glukagon', dauer: 2, text: 'Die A-Zellen schütten Glukagon aus. Die Leber baut Glykogen ab und bildet neue Glukose (Glukoneogenese). Der Blutzucker steigt wieder in den Normbereich.' }
]

export const HORMONE: Einheit = {
  id: 'hormone', nr: '09', titel: 'Hormonregulation', gruppe: 'Regulation und Abwehr', tiefe: 'kompakt',
  kurz: 'Regelkreis Hypothalamus–Hypophyse–Schilddrüse und Blutzucker mit Insulin und Glukagon.',
  phasen: [...SCHILDDRUESE_PHASEN, ...BLUTZUCKER_PHASEN],
  karte: {
    kern: [
      'Hormone wirken über das Blut an Zielzellen mit passenden Rezeptoren.',
      'Negative Rückkopplung: Das Endhormon hemmt seine eigene Ausschüttung – der Spiegel bleibt stabil.',
      'Insulin senkt, Glukagon erhöht den Blutzucker (Gegenspieler).',
      'Insulin ist das einzige Hormon, das den Blutzucker senkt.'
    ],
    werte: [
      { label: 'Nüchternblutzucker', wert: '70–99', einheit: 'mg/dl', hinweis: '≈ 3,9–5,5 mmol/l' }
    ],
    praxis: 'Bei Unterzuckerung (Zittern, Schwitzen, Unruhe, Bewusstseinsstörung) ist rasches Handeln nötig – Blutzucker messen und nach Standard handeln.'
  },
  fragen: [
    { id: 'rueckkopplung', typ: 'mc', frage: 'Was passiert bei einem hohen T₃/T₄-Spiegel im Blut?',
      optionen: ['TRH und TSH steigen', 'TRH und TSH sinken (negative Rückkopplung)', 'Die Schilddrüse wächst', 'Insulin wird ausgeschüttet'], richtig: 1,
      erklaerung: 'Das Endhormon hemmt Hypothalamus und Hypophyse. Deshalb ist bei einer Schilddrüsenüberfunktion durch die Schilddrüse selbst das TSH meist niedrig.' },
    { id: 'achse', typ: 'reihenfolge', frage: 'Ordne die Stationen des Schilddrüsen-Regelkreises.',
      schritte: ['Hypothalamus gibt TRH ab', 'Hypophyse gibt TSH ab', 'Schilddrüse gibt T₃/T₄ ab', 'T₃/T₄ hemmen Hypothalamus und Hypophyse'],
      erklaerung: 'Releasing-Hormon → Steuerhormon → Endhormon → Rückkopplung.' },
    { id: 'gegenspieler', typ: 'zuordnung', frage: 'Ordne die Hormone zu.',
      paare: [
        { links: 'Insulin', rechts: 'B-Zellen, senkt den Blutzucker' },
        { links: 'Glukagon', rechts: 'A-Zellen, erhöht den Blutzucker' }
      ],
      erklaerung: 'Beide stammen aus den Langerhans-Inseln des Pankreas. Auch Adrenalin und Cortisol erhöhen den Blutzucker.' },
    { id: 'insulin', typ: 'mc', frage: 'Welche Wirkung hat Insulin?',
      optionen: ['Abbau von Glykogen in der Leber', 'Aufnahme von Glukose in Muskel- und Fettzellen und Glykogenaufbau', 'Neubildung von Glukose in der Leber', 'Ausscheidung von Glukose über die Niere'], richtig: 1,
      erklaerung: 'Insulin ist ein „Speicherhormon“. Glykogenabbau und Glukoneogenese fördert sein Gegenspieler Glukagon.' }
  ],
  meta: meta(Q.schmidt, Q.silbernagl, Q.huch, Q.menche)
}

export const SAEURE_BASEN: Einheit = {
  id: 'saeure-basen', nr: '11', titel: 'Säure-Basen-Haushalt', gruppe: 'Niere und Milieu', tiefe: 'voll',
  kurz: 'pH, Bikarbonatpuffer, Lunge und Niere – Störungen einordnen und Kompensation verstehen.',
  phasen: [
    { id: 'saeure', titel: 'Säure fällt an', dauer: 1.6, text: 'Im Stoffwechsel entstehen laufend Säuren (H⁺) – vor allem CO₂ aus der Zellatmung, daneben z. B. Milchsäure. Der pH-Wert im Blut muss trotzdem eng zwischen 7,35 und 7,45 bleiben.' },
    { id: 'puffer', titel: 'Puffer fängt ab', dauer: 2, text: 'Bikarbonat (HCO₃⁻) bindet H⁺ zu Kohlensäure, die in CO₂ und Wasser zerfällt. Der pH ändert sich dadurch nur wenig. Weitere Puffer: Hämoglobin, Plasmaeiweiße, Phosphat.' },
    { id: 'lunge', titel: 'Lunge · schnell', dauer: 2, text: 'Das entstandene CO₂ wird abgeatmet. Über Atemtiefe und -frequenz kann die Lunge den pCO₂ innerhalb von Minuten verändern – das ist die respiratorische Kompensation.' },
    { id: 'niere', titel: 'Niere · langsam', dauer: 2.2, text: 'Die Niere scheidet H⁺ aus und bildet bzw. spart Bikarbonat. Das dauert Stunden bis Tage, gleicht aber dauerhaft aus – die metabolische (renale) Kompensation.' }
  ],
  karte: {
    kern: [
      'pH 7,35–7,45. Darunter Azidose, darüber Alkalose.',
      'Respiratorisch: Ursache ist der pCO₂ (Lunge). Metabolisch: Ursache ist das Bikarbonat (Stoffwechsel, Niere, Darm).',
      'Kompensation über das jeweils andere System: Lunge schnell, Niere langsam.',
      'Ist der pH trotz veränderter Werte normal, ist die Störung vollständig kompensiert.'
    ],
    werte: [
      { label: 'pH', wert: '7,35–7,45' },
      { label: 'pCO₂', wert: '35–45', einheit: 'mmHg' },
      { label: 'HCO₃⁻', wert: '22–26', einheit: 'mmol/l' },
      { label: 'Base Excess', wert: '−2 bis +2', einheit: 'mmol/l' }
    ],
    praxis: 'Tiefe, regelmäßige Atmung (Kußmaul-Atmung) kann ein Zeichen einer metabolischen Azidose sein, z. B. bei diabetischer Ketoazidose – die Lunge versucht, CO₂ abzuatmen.'
  },
  fragen: [
    { id: 'norm', typ: 'mc', frage: 'Welcher pH-Bereich gilt im arteriellen Blut als normal?',
      optionen: ['7,00–7,20', '7,35–7,45', '7,50–7,60', '6,8–7,8'], richtig: 1,
      erklaerung: 'Werte außerhalb von 6,8–7,8 gelten als kaum mit dem Leben vereinbar – der Körper hält den pH deshalb eng konstant.' },
    { id: 'copd', typ: 'mc', frage: 'pH 7,31, pCO₂ 60 mmHg, HCO₃⁻ 29 mmol/l (fiktiver Befund). Einordnung?',
      optionen: ['Metabolische Azidose', 'Respiratorische Azidose, teilweise metabolisch kompensiert', 'Respiratorische Alkalose', 'Metabolische Alkalose, respiratorisch kompensiert'], richtig: 1,
      erklaerung: 'pH erniedrigt → Azidose. pCO₂ erhöht → respiratorische Ursache. HCO₃⁻ erhöht → die Niere kompensiert, der pH ist aber noch nicht normal.' },
    { id: 'ketoazidose', typ: 'mc', frage: 'pH 7,22, pCO₂ 25 mmHg, HCO₃⁻ 10 mmol/l (fiktiver Befund). Einordnung?',
      optionen: ['Metabolische Azidose mit respiratorischer Kompensation', 'Respiratorische Alkalose', 'Respiratorische Azidose', 'Normalbefund'], richtig: 0,
      erklaerung: 'pH erniedrigt, HCO₃⁻ stark erniedrigt → metabolische Azidose. Der niedrige pCO₂ zeigt die Kompensation durch vertiefte Atmung.' },
    { id: 'hyperventilation', typ: 'mc', frage: 'Eine Person hyperventiliert in einer Panikattacke. Welche Störung entsteht?',
      optionen: ['Respiratorische Azidose', 'Respiratorische Alkalose', 'Metabolische Azidose', 'Metabolische Alkalose'], richtig: 1,
      erklaerung: 'Durch vermehrtes Abatmen sinkt der pCO₂, der pH steigt. Typisch sind Kribbeln und Verkrampfungen der Hände (Pfötchenstellung).' },
    { id: 'kompensation', typ: 'zuordnung', frage: 'Ordne zu: Wer gleicht aus – und wie schnell?',
      paare: [
        { links: 'Lunge', rechts: 'pCO₂ verändern, innerhalb von Minuten' },
        { links: 'Niere', rechts: 'H⁺ ausscheiden, HCO₃⁻ bilden, über Stunden bis Tage' },
        { links: 'Bikarbonatpuffer', rechts: 'fängt H⁺ sofort ab' }
      ],
      erklaerung: 'Puffer wirken sofort, aber begrenzt. Lunge und Niere stellen das Gleichgewicht dauerhaft wieder her.' },
    { id: 'erbrechen', typ: 'mc', frage: 'Häufiges Erbrechen von Magensaft führt typischerweise zu …',
      optionen: ['metabolischer Alkalose', 'metabolischer Azidose', 'respiratorischer Azidose', 'keiner Störung'], richtig: 0,
      erklaerung: 'Mit dem Magensaft geht Salzsäure (H⁺) verloren; das Bikarbonat im Blut steigt.' }
  ],
  meta: meta(Q.schmidt, Q.silbernagl, Q.huch, Q.menche)
}
