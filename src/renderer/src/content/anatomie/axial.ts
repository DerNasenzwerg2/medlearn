import type { Structure } from './types'
import { meta } from './sources'

// Rumpfskelett: Rippen, Brustbein, Schultergürtel, Wirbel, Kreuzbein, Hüftbeine (BodyParts3D, FMA-IDs)

export const RIBS_R = ['FMA7857', 'FMA7882', 'FMA7909', 'FMA7957', 'FMA8066', 'FMA8175', 'FMA8229', 'FMA8283', 'FMA8364', 'FMA8445', 'FMA8531', 'FMA8533']
export const RIBS_L = ['FMA7987', 'FMA8012', 'FMA8039', 'FMA8148', 'FMA8093', 'FMA8202', 'FMA8256', 'FMA8310', 'FMA8391', 'FMA8472', 'FMA8532', 'FMA8534']
export const CERVICAL = ['FMA12519', 'FMA12520', 'FMA12521', 'FMA12522', 'FMA12523', 'FMA12524', 'FMA12525']
export const THORACIC = ['FMA9165', 'FMA9187', 'FMA9209', 'FMA9248', 'FMA9922', 'FMA9945', 'FMA9968', 'FMA9991', 'FMA10014', 'FMA10037', 'FMA10059', 'FMA10081']
export const LUMBAR = ['FMA13072', 'FMA13073', 'FMA13074', 'FMA13075', 'FMA13076']
export const AX = {
  sternum: 'FMA7487', claviculaR: 'FMA13322', claviculaL: 'FMA13323', scapulaR: 'FMA13395', scapulaL: 'FMA13396',
  sacrum: 'FMA16202', coxaeR: 'FMA16586', coxaeL: 'FMA16587', diaphragma: 'FMA13295', occipitale: 'FMA52735',
  humerusR: 'FMA23130', humerusL: 'FMA23131', femurR: 'FMA24474', femurL: 'FMA24475'
}

const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII']
const ORD_DE = ['erste', 'zweite', 'dritte', 'vierte', 'fünfte', 'sechste', 'siebte', 'achte', 'neunte', 'zehnte', 'elfte', 'zwölfte']
const ORD_EN = ['first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth', 'ninth', 'tenth', 'eleventh', 'twelfth']

/* ---------------- Rippen ---------------- */

function rib(n: number, side: 'rechts' | 'links'): Structure {
  const i = n - 1
  const ids = side === 'rechts' ? RIBS_R : RIBS_L
  const typ = n <= 7
    ? 'Echte Rippe (Costa vera): über einen eigenen Rippenknorpel direkt mit dem Brustbein verbunden.'
    : n <= 10
      ? 'Falsche Rippe (Costa spuria): Ihr Knorpel schließt sich dem Knorpel der darüberliegenden Rippe an und bildet mit ihnen den Rippenbogen (Arcus costalis).'
      : 'Freie Rippe (Costa fluctuans, zu den Costae spuriae gezählt): endet frei in der seitlichen Bauchwand ohne Verbindung zum Brustbein.'
  const extra = n === 1
    ? ' Kürzeste und am stärksten gekrümmte Rippe; über sie ziehen A. subclavia und Plexus brachialis.'
    : n === 2
      ? ' Setzt auf Höhe des Angulus sterni (Übergang von Handgriff zu Körper des Brustbeins) an – Orientierungspunkt zum Abzählen der Rippen.'
      : ''
  const nachbarn = [THORACIC[i]]
  if (n >= 2 && n <= 9) nachbarn.push(THORACIC[i - 1])
  if (n > 1) nachbarn.push(ids[i - 1])
  if (n < 12) nachbarn.push(ids[i + 1])
  if (n >= 2 && n <= 7) nachbarn.push(AX.sternum)
  if (n === 1) nachbarn.push(side === 'rechts' ? AX.claviculaR : AX.claviculaL)
  if (n >= 7) nachbarn.push(AX.diaphragma)
  return {
    id: ids[i], sets: ['thorax'], layer: 'rippen', system: 'skelett', region: 'thorax', side,
    de: `${n}. Rippe`, la: `Costa ${ROMAN[i]}`, en: `${side === 'rechts' ? 'right' : 'left'} ${ORD_EN[i]} rib`,
    synonyms: { de: [`Rippe ${n}`, `${ORD_DE[i]} Rippe`], la: n === 1 ? ['Costa prima'] : n === 2 ? ['Costa secunda'] : [] },
    lage: `${typ}${extra} Hinten gelenkig mit der Wirbelsäule verbunden (Rippenköpfchen am Wirbelkörper${n <= 10 ? ', Rippenhöckerchen am Querfortsatz' : ''}).`,
    funktion: 'Teil des knöchernen Brustkorbs: schützt Herz, Lunge und Oberbauchorgane; die Rippenbewegung erweitert und verengt den Brustkorb bei der Atmung.',
    nachbarn,
    klinik: 'Rippenfrakturen verursachen atemabhängige Schmerzen und eine Schonatmung (Pneumoniegefahr); Fragmente können die Pleura verletzen (Pneumothorax). Im Zwischenrippenraum verlaufen Vene, Arterie und Nerv am Unterrand der Rippe – Punktionen erfolgen daher am Oberrand der Rippe.',
    pflege: 'Nach Rippenverletzung Atmung beobachten, für ausreichende Schmerzlinderung sorgen (ärztliche Anordnung) und Atemübungen zur Pneumonieprophylaxe anleiten.',
    krankheitsbilder: ['Rippenfraktur', 'Pneumothorax'],
    herkunft: 'lat. costa ‚Rippe‘',
    meta: meta()
  }
}

/* ---------------- Wirbel ---------------- */

const LEVEL_TEXT = {
  thoracic: 'Brustwirbel tragen seitliche Gelenkflächen für die Rippen; ihre langen Dornfortsätze sind dachziegelartig nach unten gerichtet.',
  cervical: 'Halswirbel sind klein und haben in den Querfortsätzen ein Loch (Foramen transversarium) für die A. vertebralis.',
  lumbar: 'Lendenwirbel haben die größten Wirbelkörper der Wirbelsäule, da sie das meiste Gewicht tragen.'
}

function vertebra(kind: 'thoracic' | 'cervical' | 'lumbar', n: number): Structure {
  const arr = kind === 'thoracic' ? THORACIC : kind === 'cervical' ? CERVICAL : LUMBAR
  const i = n - 1
  const prev = i > 0 ? arr[i - 1] : kind === 'thoracic' ? CERVICAL[6] : kind === 'lumbar' ? THORACIC[11] : AX.occipitale
  const next = i < arr.length - 1 ? arr[i + 1] : kind === 'cervical' ? THORACIC[0] : kind === 'thoracic' ? LUMBAR[0] : AX.sacrum
  const nachbarn = [prev, next]
  if (kind === 'thoracic') {
    nachbarn.push(RIBS_R[i], RIBS_L[i])
    if (n <= 8) nachbarn.push(RIBS_R[i + 1], RIBS_L[i + 1])
  }
  const letter = kind === 'thoracic' ? 'Th' : kind === 'cervical' ? 'C' : 'L'
  const short = kind === 'thoracic' ? 'BWK' : kind === 'cervical' ? 'HWK' : 'LWK'
  const deWord = kind === 'thoracic' ? 'Brustwirbel' : kind === 'cervical' ? 'Halswirbel' : 'Lendenwirbel'
  const laWord = kind === 'thoracic' ? 'Vertebra thoracica' : kind === 'cervical' ? 'Vertebra cervicalis' : 'Vertebra lumbalis'
  const enWord = kind === 'thoracic' ? 'thoracic vertebra' : kind === 'cervical' ? 'cervical vertebra' : 'lumbar vertebra'
  const layer = kind === 'thoracic' ? 'bws' : kind === 'cervical' ? 'hws' : 'lws'
  const sets: Structure['sets'] = kind === 'thoracic' ? ['thorax', 'spine'] : ['spine']
  const base: Structure = {
    id: arr[i], sets, layer, system: 'skelett', region: 'wirbelsaeule',
    de: `${n}. ${deWord}`, la: `${laWord} ${ROMAN[i]}`, en: `${ORD_EN[i]} ${enWord}`,
    synonyms: { de: [`${letter}${n}`, `${short} ${n}`, `${deWord} ${n}`], la: [] },
    lage: `${n}. Wirbel der ${kind === 'thoracic' ? 'Brust' : kind === 'cervical' ? 'Hals' : 'Lenden'}wirbelsäule. ${LEVEL_TEXT[kind]}`,
    funktion: 'Wirbelkörper tragen die Last des Rumpfes; der Wirbelbogen umschließt mit dem Wirbelloch den Wirbelkanal, der das Rückenmark schützt. Über Bandscheiben und kleine Wirbelgelenke ist der Wirbel beweglich mit seinen Nachbarn verbunden.',
    nachbarn,
    herkunft: 'lat. vertebra ‚Wirbel‘ (von vertere ‚drehen‘)',
    meta: meta()
  }
  if (kind === 'thoracic') {
    base.klinik = 'Osteoporotische Wirbelkörperfrakturen treten bevorzugt an der Brust- und Lendenwirbelsäule auf und können zu einer verstärkten Krümmung (Kyphose) führen.'
      + (n === 4 || n === 5 ? ' Etwa auf Höhe Th4/Th5 teilt sich die Luftröhre in die beiden Hauptbronchien.' : '')
    base.pflege = 'Die Dornfortsätze der Brustwirbelsäule sind in Rückenlage dekubitusgefährdet – Druckentlastung und Hautinspektion.'
    base.krankheitsbilder = ['Osteoporotische Wirbelkörperfraktur', 'Kyphose', 'Morbus Bechterew']
    base.meta = meta('dnqpDekubitus')
  }
  if (kind === 'cervical') {
    base.klinik = 'Verletzungen der Halswirbelsäule können das Halsmark schädigen (Gefahr der Querschnittlähmung bis hin zur Atemlähmung).'
    base.pflege = 'Bei Verdacht auf HWS-Verletzung Kopf und Rumpf achsengerecht bewegen (en bloc) und die Halswirbelsäule nach Anordnung immobilisieren.'
    base.krankheitsbilder = ['HWS-Distorsion', 'Bandscheibenvorfall (zervikal)']
  }
  if (kind === 'lumbar') {
    base.klinik = 'Das Rückenmark endet beim Erwachsenen etwa auf Höhe L1/L2; die Lumbalpunktion erfolgt daher unterhalb, meist zwischen L3/L4 oder L4/L5. Bandscheibenvorfälle betreffen am häufigsten die Segmente L4/L5 und L5/S1.'
    base.pflege = 'Rückenschonendes Arbeiten (z. B. Kinästhetik, Hilfsmittel) schützt die eigene Lendenwirbelsäule beim Bewegen von Patientinnen und Patienten.'
    base.krankheitsbilder = ['Lumbaler Bandscheibenvorfall', 'Lumbago', 'Spinalkanalstenose']
  }
  return base
}

const cervical = CERVICAL.map((_, i) => vertebra('cervical', i + 1))
// Atlas und Axis: eigene Namen
Object.assign(cervical[0], {
  de: 'Atlas', la: 'Atlas', en: 'atlas',
  synonyms: { de: ['1. Halswirbel', 'C1', 'HWK 1'], la: ['Vertebra cervicalis I'] },
  lage: 'Erster Halswirbel; ringförmig ohne Wirbelkörper, mit vorderem und hinterem Bogen und zwei seitlichen Massen.',
  funktion: 'Trägt den Kopf: Gelenk mit dem Hinterhauptbein (oberes Kopfgelenk, v. a. Nicken) und mit dem Axis (unteres Kopfgelenk, v. a. Drehen des Kopfes).',
  herkunft: 'nach Atlas, dem Titanen der griechischen Mythologie, der das Himmelsgewölbe trägt'
} satisfies Partial<Structure>)
Object.assign(cervical[1], {
  de: 'Axis', la: 'Axis', en: 'axis',
  synonyms: { de: ['2. Halswirbel', 'C2', 'HWK 2', 'Dreher'], la: ['Vertebra cervicalis II'] },
  lage: 'Zweiter Halswirbel; trägt nach oben den Zahn (Dens axis), der in den vorderen Atlasbogen ragt.',
  funktion: 'Der Dens bildet die Drehachse für den Atlas und damit den Kopf (unteres Kopfgelenk).',
  klinik: 'Densfrakturen kommen u. a. bei Stürzen älterer Menschen vor und können das Rückenmark gefährden.',
  krankheitsbilder: ['Densfraktur'],
  herkunft: 'lat. axis ‚Achse‘'
} satisfies Partial<Structure>)
Object.assign(cervical[6], {
  synonyms: { de: ['C7', 'HWK 7', 'Halswirbel 7'], la: ['Vertebra prominens'] },
  lage: 'Siebter und unterster Halswirbel; sein langer Dornfortsatz ist im Nacken deutlich tastbar (Vertebra prominens).',
  klinik: 'Der tastbare Dornfortsatz von C7 dient als Orientierungspunkt beim Abzählen der Wirbel. Verletzungen der Halswirbelsäule können das Halsmark schädigen.'
} satisfies Partial<Structure>)

export const AXIAL: Structure[] = [
  ...RIBS_R.map((_, i) => rib(i + 1, 'rechts')),
  ...RIBS_L.map((_, i) => rib(i + 1, 'links')),
  {
    id: AX.sternum, sets: ['thorax'], layer: 'schultergürtel', system: 'skelett', region: 'thorax',
    de: 'Brustbeinkörper', la: 'Corpus sterni', en: 'body of sternum',
    synonyms: { de: ['Brustbein', 'Körper des Brustbeins'], la: ['Sternum'] },
    lage: 'Mittlerer und größter Teil des Brustbeins vorn in der Mitte des Brustkorbs, zwischen Handgriff (Manubrium) und Schwertfortsatz (Processus xiphoideus). Im Modell ist nur der Brustbeinkörper enthalten.',
    funktion: 'Vorderer Abschluss des Brustkorbs; Ansatz der Rippenknorpel der 2. bis 7. Rippe; schützt Herz und große Gefäße.',
    nachbarn: [RIBS_R[1], RIBS_L[1], RIBS_R[2], RIBS_L[2], RIBS_R[3], RIBS_L[3], RIBS_R[4], RIBS_L[4], RIBS_R[5], RIBS_L[5], RIBS_R[6], RIBS_L[6]],
    klinik: 'Bei der Herzdruckmassage wird auf die untere Hälfte des Brustbeins gedrückt. Herzoperationen erfolgen häufig über eine Längsdurchtrennung des Brustbeins (Sternotomie).',
    pflege: 'Nach Sternotomie die ärztlich bzw. hausintern festgelegten Verhaltensregeln zum Schutz des Brustbeins anleiten (z. B. beim Aufstehen nicht mit den Armen abstützen).',
    krankheitsbilder: ['Sternumfraktur', 'Sternuminstabilität nach Sternotomie'],
    herkunft: 'griech. sternon ‚Brust‘',
    meta: meta('erc')
  },
  ...(['rechts', 'links'] as const).map((side): Structure => ({
    id: side === 'rechts' ? AX.claviculaR : AX.claviculaL, sets: ['thorax', 'pulse'], layer: 'schultergürtel', system: 'skelett', region: 'obere-extremitaet', side,
    de: 'Schlüsselbein', la: 'Clavicula', en: `${side === 'rechts' ? 'right' : 'left'} clavicle`,
    synonyms: { de: [], la: ['Klavikula'] },
    lage: 'S-förmig gebogener Knochen zwischen Brustbein (Handgriff) und Schulterhöhe (Akromion des Schulterblatts); gut unter der Haut tastbar.',
    funktion: 'Einzige knöcherne Verbindung zwischen Arm und Rumpf; hält die Schulter seitlich auf Abstand zum Brustkorb.',
    nachbarn: [side === 'rechts' ? AX.scapulaR : AX.scapulaL, side === 'rechts' ? RIBS_R[0] : RIBS_L[0]],
    klinik: 'Häufige Fraktur, typischerweise durch Sturz auf die Schulter oder den ausgestreckten Arm. Unterhalb liegt die V. subclavia, ein Zugangsweg für zentrale Venenkatheter.',
    krankheitsbilder: ['Klavikulafraktur'],
    herkunft: 'lat. clavicula ‚kleiner Schlüssel‘',
    meta: meta()
  })),
  ...(['rechts', 'links'] as const).map((side): Structure => ({
    id: side === 'rechts' ? AX.scapulaR : AX.scapulaL, sets: ['thorax', 'pulse'], layer: 'schultergürtel', system: 'skelett', region: 'obere-extremitaet', side,
    de: 'Schulterblatt', la: 'Scapula', en: `${side === 'rechts' ? 'right' : 'left'} scapula`,
    synonyms: { de: [], la: ['Skapula'] },
    lage: 'Flacher, dreieckiger Knochen auf der Rückseite des Brustkorbs (etwa Höhe 2. bis 7. Rippe); mit Schultergräte (Spina scapulae), Schulterhöhe (Akromion) und Gelenkpfanne (Cavitas glenoidalis).',
    funktion: 'Bildet mit dem Oberarmkopf das Schultergelenk und mit dem Schlüsselbein das Schultereckgelenk; großflächiger Ursprung der Schultermuskulatur.',
    nachbarn: [side === 'rechts' ? AX.claviculaR : AX.claviculaL, side === 'rechts' ? AX.humerusR : AX.humerusL],
    klinik: 'Die frei auf dem Brustkorb verschiebliche Lage ermöglicht die große Beweglichkeit des Arms.',
    pflege: 'Das Schulterblatt ist in Rückenlage eine Prädilektionsstelle für Dekubitus.',
    krankheitsbilder: ['Skapulafraktur', 'Dekubitus'],
    herkunft: 'lat. scapula ‚Schulterblatt‘',
    meta: meta('dnqpDekubitus')
  })),
  ...cervical,
  ...THORACIC.map((_, i) => vertebra('thoracic', i + 1)),
  ...LUMBAR.map((_, i) => vertebra('lumbar', i + 1)),
  {
    id: AX.sacrum, sets: ['spine'], layer: 'becken', system: 'skelett', region: 'becken',
    de: 'Kreuzbein', la: 'Os sacrum', en: 'sacrum',
    synonyms: { de: [], la: ['Sacrum', 'Sakrum'] },
    lage: 'Keilförmiger Knochen aus fünf miteinander verschmolzenen Kreuzbeinwirbeln; zwischen den beiden Hüftbeinen als hinterer Teil des Beckenrings.',
    funktion: 'Überträgt die Last der Wirbelsäule über die Iliosakralgelenke auf das Becken; enthält den Kreuzbeinkanal mit den Nervenwurzeln der Cauda equina.',
    nachbarn: [LUMBAR[4], AX.coxaeR, AX.coxaeL],
    klinik: 'Die Kreuzbeinregion ist eine der häufigsten Dekubituslokalisationen.',
    pflege: 'Bei immobilen Menschen Kreuzbeinregion regelmäßig inspizieren und durch Bewegungsförderung, Positionswechsel und Hilfsmittel entlasten; Haut trocken halten (z. B. bei Inkontinenz).',
    krankheitsbilder: ['Dekubitus', 'Iliosakralgelenk-Syndrom'],
    herkunft: 'lat. os sacrum ‚heiliger Knochen‘',
    meta: meta('dnqpDekubitus')
  },
  ...(['rechts', 'links'] as const).map((side): Structure => ({
    id: side === 'rechts' ? AX.coxaeR : AX.coxaeL, sets: ['spine', 'pulse'], layer: 'becken', system: 'skelett', region: 'becken', side,
    de: 'Hüftbein', la: 'Os coxae', en: `${side === 'rechts' ? 'right' : 'left'} hip bone`,
    synonyms: { de: ['Hüftknochen'], la: [] },
    lage: 'Paariger Beckenknochen aus drei verschmolzenen Anteilen: Darmbein (Os ilium), Sitzbein (Os ischii) und Schambein (Os pubis); diese treffen sich in der Hüftpfanne (Acetabulum).',
    funktion: 'Bildet mit dem Kreuzbein den Beckenring, trägt die Last des Rumpfes und bildet mit dem Oberschenkelkopf das Hüftgelenk.',
    nachbarn: [AX.sacrum, side === 'rechts' ? AX.coxaeL : AX.coxaeR, side === 'rechts' ? AX.femurR : AX.femurL],
    klinik: 'Am hinteren Beckenkamm wird Knochenmark punktiert. Beckenfrakturen können mit erheblichem Blutverlust einhergehen.',
    pflege: 'Die ventrogluteale Injektion (nach Hochstetter bzw. Sachtleben) orientiert sich an tastbaren Punkten des Hüftbeins (vorderer oberer Darmbeinstachel, Darmbeinkamm). Sitzbeinhöcker sind im Sitzen dekubitusgefährdet.',
    krankheitsbilder: ['Beckenfraktur', 'Dekubitus'],
    herkunft: 'lat. coxa ‚Hüfte‘',
    meta: meta('dnqpDekubitus')
  }))
]
