import type { Structure } from './types'
import { meta } from './sources'
import { AX, LUMBAR, RIBS_L, RIBS_R, THORACIC } from './axial'

// Atmung, Herz-Kreislauf, Bauchorgane, lange Röhrenknochen (BodyParts3D, FMA-IDs)
export const OR = {
  lungORe: 'FMA7333', lungMRe: 'FMA7383', lungURe: 'FMA7337', lungOLi: 'FMA7370', lungULi: 'FMA7371',
  trachea: 'FMA7394', bronchus: 'FMA7409', diaphragma: 'FMA13295',
  herz: 'FMA7274', trikuspidal: 'FMA7234', mitral: 'FMA7235', pulmonal: 'FMA7246',
  aortaAsc: 'FMA3736', aortenbogen: 'FMA3768', aortaDesc: 'FMA3784', vcs: 'FMA4720', vci: 'FMA10951',
  leber: 'FMA7197', magen: 'FMA7148', niereR: 'FMA7204', niereL: 'FMA7205', milz: 'FMA7196', galle: 'FMA7202', oesophagus: 'FMA7131', blase: 'FMA15900',
  humerusR: 'FMA23130', humerusL: 'FMA23131', femurR: 'FMA24474', femurL: 'FMA24475', tibiaR: 'FMA24477', tibiaL: 'FMA24478'
}

const lungPflege = 'Atmung beobachten (Frequenz, Tiefe, Geräusche, Sauerstoffsättigung), Pneumonieprophylaxe durch Mobilisation, Atemübungen und atemunterstützende Positionierung.'
const lung = (p: Pick<Structure, 'id' | 'de' | 'la' | 'en' | 'side' | 'lage' | 'nachbarn'> & Partial<Structure>): Structure => ({
  sets: ['thorax'], layer: 'lunge', system: 'atmung', region: 'thorax',
  synonyms: { de: [], la: [] },
  funktion: 'Gasaustausch: In den Lungenbläschen (Alveolen) wird Sauerstoff ins Blut aufgenommen und Kohlendioxid abgegeben.',
  klinik: 'Lungenlappen können einzeln von Entzündungen (Lobärpneumonie) oder Tumoren betroffen sein; operativ kann ein einzelner Lappen entfernt werden (Lobektomie).',
  pflege: lungPflege,
  krankheitsbilder: ['Pneumonie', 'Bronchialkarzinom', 'Atelektase'],
  herkunft: 'lat. pulmo ‚Lunge‘, lobus ‚Lappen‘',
  meta: meta(),
  ...p
})

export const ORGANS: Structure[] = [
  /* ---------- Lunge & Atemwege ---------- */
  lung({
    id: OR.lungORe, side: 'rechts', de: 'Oberlappen der rechten Lunge', la: 'Lobus superior pulmonis dextri', en: 'upper lobe of right lung',
    synonyms: { de: ['rechter Oberlappen', 'Oberlappen rechts'], la: [] },
    lage: 'Oberer der drei Lappen der rechten Lunge; reicht mit der Lungenspitze bis über das Schlüsselbein; durch die horizontale Fissur vom Mittellappen getrennt.',
    nachbarn: [OR.lungMRe, OR.lungURe, OR.trachea, OR.bronchus, OR.vcs]
  }),
  lung({
    id: OR.lungMRe, side: 'rechts', de: 'Mittellappen', la: 'Lobus medius pulmonis dextri', en: 'middle lobe of right lung',
    synonyms: { de: ['Mittellappen der rechten Lunge', 'rechter Mittellappen'], la: ['Lobus medius'] },
    lage: 'Nur in der rechten Lunge vorhanden; vorn zwischen Ober- und Unterlappen, liegt dem Herzen seitlich an.',
    nachbarn: [OR.lungORe, OR.lungURe, OR.herz, OR.bronchus]
  }),
  lung({
    id: OR.lungURe, side: 'rechts', de: 'Unterlappen der rechten Lunge', la: 'Lobus inferior pulmonis dextri', en: 'lower lobe of right lung',
    synonyms: { de: ['rechter Unterlappen', 'Unterlappen rechts'], la: [] },
    lage: 'Unterer, hinterer Lappen der rechten Lunge; liegt mit seiner Basis dem Zwerchfell auf.',
    nachbarn: [OR.lungORe, OR.lungMRe, OR.diaphragma, OR.bronchus],
    klinik: 'Da der rechte Hauptbronchus steiler verläuft, gelangen aspirierte Fremdkörper und Mageninhalt häufiger in die rechte Lunge; in Rückenlage sind besonders die hinteren Abschnitte der Unterlappen betroffen (Aspirationspneumonie).'
  }),
  lung({
    id: OR.lungOLi, side: 'links', de: 'Oberlappen der linken Lunge', la: 'Lobus superior pulmonis sinistri', en: 'upper lobe of left lung',
    synonyms: { de: ['linker Oberlappen', 'Oberlappen links'], la: [] },
    lage: 'Oberer der beiden Lappen der linken Lunge; besitzt vorn unten einen zungenförmigen Fortsatz (Lingula) anstelle eines Mittellappens; durch die schräge Fissur vom Unterlappen getrennt.',
    nachbarn: [OR.lungULi, OR.herz, OR.aortenbogen, OR.bronchus]
  }),
  lung({
    id: OR.lungULi, side: 'links', de: 'Unterlappen der linken Lunge', la: 'Lobus inferior pulmonis sinistri', en: 'lower lobe of left lung',
    synonyms: { de: ['linker Unterlappen', 'Unterlappen links'], la: [] },
    lage: 'Unterer, hinterer Lappen der linken Lunge; liegt dem Zwerchfell auf.',
    nachbarn: [OR.lungOLi, OR.diaphragma, OR.aortaDesc, OR.bronchus]
  }),
  {
    id: OR.trachea, sets: ['thorax'], layer: 'atemwege', system: 'atmung', region: 'thorax',
    de: 'Luftröhre', la: 'Trachea', en: 'trachea',
    synonyms: { de: [], la: [] },
    lage: 'Vom Kehlkopf (Ringknorpel) abwärts vor der Speiseröhre in den Brustraum; teilt sich etwa auf Höhe des 4./5. Brustwirbels (Bifurcatio tracheae) in die beiden Hauptbronchien.',
    funktion: 'Leitet die Atemluft; hufeisenförmige Knorpelspangen halten sie offen. Das Flimmerepithel transportiert Schleim und Partikel rachenwärts (mukoziliäre Clearance).',
    nachbarn: [OR.bronchus, OR.oesophagus, OR.aortenbogen, THORACIC[3], THORACIC[4]],
    klinik: 'Zugangsweg für Intubation und Tracheotomie.',
    pflege: 'Pflege bei Trachealkanüle (Kanülenwechsel nach Standard, Stomapflege, Befeuchtung der Atemluft) und endotracheales Absaugen unter aseptischen Bedingungen.',
    krankheitsbilder: ['Tracheitis', 'Trachealstenose'],
    herkunft: 'griech. tracheia (artēria) ‚raue (Luftröhre)‘',
    meta: meta()
  },
  {
    id: OR.bronchus, sets: ['thorax'], layer: 'atemwege', system: 'atmung', region: 'thorax',
    de: 'Bronchien', la: 'Bronchi', en: 'bronchus',
    synonyms: { de: ['Bronchialbaum', 'Bronchus'], la: ['Arbor bronchialis', 'Bronchus'] },
    lage: 'Verzweigen sich von der Luftröhrengabelung in rechten und linken Hauptbronchus, dann in Lappen- und Segmentbronchien bis zu den Bronchiolen.',
    funktion: 'Verteilen die Atemluft auf Lungenlappen und -segmente; reinigen und befeuchten die Luft.',
    nachbarn: [OR.trachea, OR.lungORe, OR.lungMRe, OR.lungURe, OR.lungOLi, OR.lungULi],
    klinik: 'Der rechte Hauptbronchus ist kürzer, weiter und steiler als der linke: Fremdkörper werden häufiger rechts aspiriert, ein zu tief eingeführter Tubus liegt meist im rechten Hauptbronchus (einseitige Beatmung).',
    pflege: 'Sekretmobilisation (z. B. ausreichende Flüssigkeit nach Anordnung, Inhalation, Atemtechniken, Abhusten unterstützen) bei Bronchitis, Asthma oder COPD.',
    krankheitsbilder: ['Asthma bronchiale', 'COPD', 'Akute Bronchitis', 'Bronchialkarzinom'],
    herkunft: 'griech. bronchos ‚Luftröhre, Kehle‘',
    meta: meta()
  },
  {
    id: OR.diaphragma, sets: ['thorax'], layer: 'zwerchfell', system: 'atmung', region: 'thorax',
    de: 'Zwerchfell', la: 'Diaphragma', en: 'diaphragm',
    synonyms: { de: [], la: [] },
    lage: 'Kuppelförmige Muskel-Sehnen-Platte zwischen Brust- und Bauchhöhle; rechte Kuppel steht wegen der Leber meist etwas höher.',
    funktion: 'Wichtigster Einatemmuskel: Bei Kontraktion flacht es ab, der Brustraum vergrößert sich. Innerviert vom N. phrenicus (Segmente C3–C5). Durchtrittsstellen u. a. für V. cava inferior, Speiseröhre und Aorta.',
    nachbarn: [OR.lungURe, OR.lungULi, OR.herz, OR.leber, OR.magen, OR.milz, OR.oesophagus, OR.aortaDesc, OR.vci],
    klinik: 'Bei einer Hiatushernie verlagern sich Magenanteile durch die Speiseröhrenöffnung in den Brustraum. Hohe Querschnittlähmungen oberhalb von C3–C5 können zur Atemlähmung führen.',
    pflege: 'Oberkörperhochlagerung entlastet das Zwerchfell von Druck der Bauchorgane und erleichtert die Atmung.',
    krankheitsbilder: ['Hiatushernie', 'Zwerchfellparese', 'Singultus'],
    herkunft: 'griech. diaphragma ‚Scheidewand‘',
    meta: meta()
  },

  /* ---------- Herz & große Gefäße ---------- */
  {
    id: OR.herz, sets: ['heart'], layer: 'herzwand', system: 'herz-kreislauf', region: 'thorax',
    de: 'Herzwand', la: 'Cor', en: 'wall of heart',
    synonyms: { de: ['Herz'], la: [] },
    lage: 'Das Herz liegt im Mittelfellraum (Mediastinum) hinter dem Brustbein, zu etwa zwei Dritteln links der Mittellinie; die Herzspitze zeigt nach links unten vorn.',
    funktion: 'Die Herzwand besteht aus Endokard, Myokard (Herzmuskel) und Epikard. Das Myokard pumpt das Blut durch Körper- und Lungenkreislauf.',
    nachbarn: [OR.trikuspidal, OR.mitral, OR.pulmonal, OR.aortaAsc, OR.vcs, OR.vci, OR.diaphragma, OR.lungMRe, OR.lungOLi],
    klinik: 'Bei einem Myokardinfarkt stirbt Herzmuskelgewebe durch Verschluss einer Koronararterie ab. Eine geschwächte Pumpfunktion führt zur Herzinsuffizienz.',
    pflege: 'Vitalzeichen (Puls, Blutdruck, Atmung) beobachten; bei Herzinsuffizienz tägliche Gewichtskontrolle und Flüssigkeitsbilanz nach Anordnung, Ödeme und Atemnot beobachten.',
    krankheitsbilder: ['Myokardinfarkt', 'Herzinsuffizienz', 'Myokarditis', 'Endokarditis'],
    herkunft: 'lat. cor ‚Herz‘; griech. kardia ‚Herz‘',
    meta: meta()
  },
  {
    id: OR.trikuspidal, sets: ['heart'], layer: 'klappen', system: 'herz-kreislauf', region: 'thorax',
    de: 'Trikuspidalklappe', la: 'Valva tricuspidalis', en: 'tricuspid valve',
    synonyms: { de: ['rechte Atrioventrikularklappe', 'Dreizipfelklappe'], la: ['Valva atrioventricularis dextra'] },
    lage: 'Zwischen rechtem Vorhof und rechter Kammer.',
    funktion: 'Segelklappe mit drei Segeln; verhindert während der Kammerkontraktion (Systole) den Rückfluss von Blut in den rechten Vorhof.',
    nachbarn: [OR.herz, OR.vcs, OR.vci, OR.pulmonal],
    klinik: 'Eine Trikuspidalinsuffizienz führt zu Rückstau in die Körpervenen (z. B. gestaute Halsvenen, Ödeme).',
    krankheitsbilder: ['Trikuspidalinsuffizienz', 'Endokarditis'],
    herkunft: 'lat. tres ‚drei‘ + cuspis ‚Spitze, Zipfel‘',
    meta: meta()
  },
  {
    id: OR.mitral, sets: ['heart'], layer: 'klappen', system: 'herz-kreislauf', region: 'thorax',
    de: 'Mitralklappe', la: 'Valva mitralis', en: 'mitral valve',
    synonyms: { de: ['linke Atrioventrikularklappe', 'Zweizipfelklappe', 'Bikuspidalklappe'], la: ['Valva atrioventricularis sinistra', 'Valva bicuspidalis'] },
    lage: 'Zwischen linkem Vorhof und linker Kammer.',
    funktion: 'Segelklappe mit zwei Segeln; verhindert während der Systole den Rückfluss von Blut aus der linken Kammer in den linken Vorhof.',
    nachbarn: [OR.herz, OR.aortaAsc],
    klinik: 'Mitralstenose und Mitralinsuffizienz führen zu einem Rückstau in den Lungenkreislauf (Atemnot, Lungenödem); Vorhofflimmern ist eine häufige Folge.',
    krankheitsbilder: ['Mitralinsuffizienz', 'Mitralstenose', 'Endokarditis'],
    herkunft: 'lat. mitra ‚Bischofsmütze‘ – nach der Form der zwei Segel',
    meta: meta()
  },
  {
    id: OR.pulmonal, sets: ['heart'], layer: 'klappen', system: 'herz-kreislauf', region: 'thorax',
    de: 'Pulmonalklappe', la: 'Valva trunci pulmonalis', en: 'pulmonary valve',
    synonyms: { de: ['Pulmonalisklappe'], la: ['Valva pulmonalis'] },
    lage: 'Am Ausgang der rechten Kammer in den Lungenarterienstamm (Truncus pulmonalis).',
    funktion: 'Taschenklappe mit drei Taschen; verhindert in der Diastole den Rückfluss aus dem Lungenarterienstamm in die rechte Kammer.',
    nachbarn: [OR.herz, OR.aortaAsc, OR.trikuspidal],
    klinik: 'Eine Pulmonalstenose ist meist angeboren und belastet die rechte Kammer.',
    krankheitsbilder: ['Pulmonalstenose'],
    herkunft: 'lat. pulmo ‚Lunge‘',
    meta: meta()
  },
  {
    id: OR.aortaAsc, sets: ['heart', 'pulse'], layer: 'gefaesse', system: 'herz-kreislauf', region: 'thorax',
    de: 'Aufsteigende Aorta', la: 'Aorta ascendens', en: 'ascending aorta',
    synonyms: { de: ['Aorta ascendens', 'aufsteigende Hauptschlagader'], la: ['Pars ascendens aortae'] },
    lage: 'Erster Abschnitt der Aorta; entspringt aus der linken Kammer (hinter der Aortenklappe) und steigt im Herzbeutel nach oben.',
    funktion: 'Leitet sauerstoffreiches Blut aus der linken Kammer in den Körperkreislauf; an ihrem Ursprung gehen die Herzkranzarterien (Koronararterien) ab.',
    nachbarn: [OR.herz, OR.aortenbogen, OR.pulmonal, OR.vcs],
    klinik: 'Eine Aortendissektion mit Beteiligung der Aorta ascendens (Stanford Typ A) ist ein lebensbedrohlicher Notfall.',
    krankheitsbilder: ['Aortendissektion', 'Aortenaneurysma'],
    herkunft: 'griech. aortē (von aeirein ‚heben, aufhängen‘)',
    meta: meta()
  },
  {
    id: OR.aortenbogen, sets: ['heart', 'pulse'], layer: 'gefaesse', system: 'herz-kreislauf', region: 'thorax',
    de: 'Aortenbogen', la: 'Arcus aortae', en: 'arch of aorta',
    synonyms: { de: [], la: [] },
    lage: 'Bogen der Aorta über dem linken Hauptbronchus, nach hinten links zur Wirbelsäule.',
    funktion: 'Gibt die großen Arterien für Kopf und Arme ab: Truncus brachiocephalicus, A. carotis communis sinistra und A. subclavia sinistra. In seiner Wand liegen Pressorezeptoren für die Blutdruckregulation.',
    nachbarn: [OR.aortaAsc, OR.aortaDesc, OR.trachea, OR.oesophagus, OR.lungOLi],
    klinik: 'Am Übergang zur absteigenden Aorta kann eine angeborene Engstelle liegen (Aortenisthmusstenose).',
    krankheitsbilder: ['Aortenisthmusstenose', 'Aortenaneurysma'],
    herkunft: 'lat. arcus ‚Bogen‘',
    meta: meta()
  },
  {
    id: OR.aortaDesc, sets: ['heart', 'pulse'], layer: 'gefaesse', system: 'herz-kreislauf', region: 'thorax',
    de: 'Absteigende Aorta', la: 'Aorta descendens', en: 'descending aorta',
    synonyms: { de: ['Aorta descendens', 'absteigende Hauptschlagader'], la: ['Pars descendens aortae'] },
    lage: 'Verläuft links neben der Wirbelsäule abwärts: als Brustaorta im hinteren Mediastinum, nach Durchtritt durch das Zwerchfell als Bauchaorta.',
    funktion: 'Versorgt Brustwand, Bauchorgane, Becken und Beine mit sauerstoffreichem Blut.',
    nachbarn: [OR.aortenbogen, OR.oesophagus, OR.diaphragma, OR.lungULi],
    klinik: 'Das Bauchaortenaneurysma bleibt oft lange unbemerkt; eine Ruptur ist lebensbedrohlich.',
    krankheitsbilder: ['Bauchaortenaneurysma', 'Aortendissektion'],
    meta: meta()
  },
  {
    id: OR.vcs, sets: ['heart'], layer: 'gefaesse', system: 'herz-kreislauf', region: 'thorax',
    de: 'Obere Hohlvene', la: 'Vena cava superior', en: 'superior vena cava',
    synonyms: { de: ['Vena cava superior', 'obere Hohlvene'], la: [] },
    lage: 'Rechts neben der aufsteigenden Aorta; mündet in den rechten Vorhof.',
    funktion: 'Führt sauerstoffarmes Blut aus Kopf, Hals, Armen und Brustwand zum Herzen.',
    nachbarn: [OR.herz, OR.aortaAsc, OR.lungORe, OR.trikuspidal],
    klinik: 'Die Spitze eines zentralen Venenkatheters liegt korrekt in der oberen Hohlvene vor dem rechten Vorhof. Eine Einengung (z. B. durch Tumoren) führt zur oberen Einflussstauung.',
    pflege: 'ZVK: Lagekontrolle nach Anlage gemäß ärztlicher Anordnung, aseptischer Umgang mit Zugang und Verband.',
    krankheitsbilder: ['Obere Einflussstauung'],
    herkunft: 'lat. vena cava ‚hohle Vene‘',
    meta: meta()
  },
  {
    id: OR.vci, sets: ['heart'], layer: 'gefaesse', system: 'herz-kreislauf', region: 'abdomen',
    de: 'Untere Hohlvene', la: 'Vena cava inferior', en: 'inferior vena cava',
    synonyms: { de: ['Vena cava inferior', 'untere Hohlvene'], la: [] },
    lage: 'Rechts neben der Wirbelsäule und der Bauchaorta im Retroperitoneum; tritt durch das Zwerchfell und mündet in den rechten Vorhof.',
    funktion: 'Führt sauerstoffarmes Blut aus Beinen, Becken und Bauchraum zum Herzen.',
    nachbarn: [OR.herz, OR.leber, OR.diaphragma, OR.niereR, OR.trikuspidal],
    klinik: 'In später Schwangerschaft kann die Gebärmutter in Rückenlage die untere Hohlvene komprimieren (Vena-cava-Kompressionssyndrom: Blutdruckabfall, Schwindel).',
    pflege: 'Schwangere bei Kreislaufbeschwerden in Rückenlage in die Linksseitenlage bringen.',
    krankheitsbilder: ['Vena-cava-Kompressionssyndrom', 'Thrombose'],
    herkunft: 'lat. vena cava ‚hohle Vene‘',
    meta: meta()
  },

  /* ---------- Bauchorgane ---------- */
  {
    id: OR.leber, sets: ['abdomen'], layer: 'organe', system: 'verdauung', region: 'abdomen',
    de: 'Leber', la: 'Hepar', en: 'liver',
    synonyms: { de: [], la: [] },
    lage: 'Rechter Oberbauch unter dem Zwerchfell, größtenteils vom Rippenbogen geschützt; an der Unterseite liegt die Gallenblase.',
    funktion: 'Zentrales Stoffwechselorgan: bildet Galle und Plasmaproteine (z. B. Albumin, Gerinnungsfaktoren), speichert Glykogen, baut Medikamente, Alkohol und Bilirubin ab bzw. um (Entgiftung).',
    nachbarn: [OR.diaphragma, OR.galle, OR.magen, OR.niereR, OR.vci],
    klinik: 'Leberzirrhose führt u. a. zu Gerinnungsstörungen, Aszites und Ösophagusvarizen; Gelbsucht (Ikterus) zeigt eine Störung des Bilirubinabbaus bzw. -abflusses an.',
    pflege: 'Haut und Skleren auf Gelbfärbung beobachten; bei Leberzirrhose auf Blutungszeichen achten, Bauchumfang und Körpergewicht nach Anordnung kontrollieren.',
    krankheitsbilder: ['Hepatitis', 'Leberzirrhose', 'Fettleber', 'Leberkarzinom'],
    herkunft: 'griech. hēpar ‚Leber‘',
    meta: meta()
  },
  {
    id: OR.magen, sets: ['abdomen'], layer: 'organe', system: 'verdauung', region: 'abdomen',
    de: 'Magen', la: 'Gaster', en: 'stomach',
    synonyms: { de: [], la: ['Ventriculus'] },
    lage: 'Linker Oberbauch unter dem Zwerchfell; Abschnitte: Mageneingang (Kardia), Magengrund (Fundus), Magenkörper (Corpus), Antrum und Magenpförtner (Pylorus).',
    funktion: 'Speichert und durchmischt die Nahrung; bildet Salzsäure, Pepsinogen (Eiweißverdauung), Schleim und den Intrinsic Factor für die Aufnahme von Vitamin B12.',
    nachbarn: [OR.oesophagus, OR.leber, OR.milz, OR.diaphragma, OR.niereL],
    klinik: 'Gastritis und Magengeschwür (Ulcus ventriculi), häufig im Zusammenhang mit Helicobacter pylori oder NSAR; Magenkarzinom.',
    pflege: 'Lage einer Magensonde vor jeder Nutzung nach Hausstandard kontrollieren; präoperative Nüchternheit nach Anordnung einhalten.',
    krankheitsbilder: ['Gastritis', 'Ulcus ventriculi', 'Magenkarzinom'],
    herkunft: 'griech. gastēr ‚Magen, Bauch‘',
    meta: meta()
  },
  ...(['rechts', 'links'] as const).map((side): Structure => ({
    id: side === 'rechts' ? OR.niereR : OR.niereL, sets: ['abdomen'], layer: 'organe', system: 'harnsystem', region: 'abdomen', side,
    de: 'Niere', la: 'Ren', en: `${side === 'rechts' ? 'right' : 'left'} kidney`,
    synonyms: { de: [], la: ['Nephros'] },
    lage: side === 'rechts'
      ? 'Hinter dem Bauchfell (retroperitoneal) neben der Wirbelsäule, etwa Höhe Th12–L3; die rechte Niere steht wegen der Leber meist etwas tiefer als die linke.'
      : 'Hinter dem Bauchfell (retroperitoneal) neben der Wirbelsäule, etwa Höhe Th12–L3; liegt in Nachbarschaft zu Milz und Magen.',
    funktion: 'Bildet Harn und scheidet harnpflichtige Substanzen aus; reguliert Wasser-, Elektrolyt- und Säure-Basen-Haushalt sowie den Blutdruck (Renin); bildet Erythropoetin und aktiviert Vitamin D.',
    nachbarn: side === 'rechts' ? [OR.leber, OR.vci, LUMBAR[0], RIBS_R[11]] : [OR.milz, OR.magen, LUMBAR[0], RIBS_L[11]],
    klinik: 'Akutes und chronisches Nierenversagen, Pyelonephritis und Nierensteine (Nephrolithiasis). Viele Medikamente werden über die Niere ausgeschieden und müssen bei eingeschränkter Nierenfunktion angepasst werden.',
    pflege: 'Ausscheidung beobachten (Menge, Farbe, Geruch), Flüssigkeitsbilanz und Körpergewicht nach Anordnung; auf Ödeme achten.',
    krankheitsbilder: ['Niereninsuffizienz', 'Pyelonephritis', 'Nephrolithiasis'],
    herkunft: 'lat. ren ‚Niere‘; griech. nephros ‚Niere‘',
    meta: meta()
  })),
  {
    id: OR.milz, sets: ['abdomen'], layer: 'organe', system: 'lymphsystem', region: 'abdomen',
    de: 'Milz', la: 'Splen', en: 'spleen',
    synonyms: { de: [], la: ['Lien'] },
    lage: 'Linker Oberbauch unter dem Zwerchfell, etwa auf Höhe der 9. bis 11. Rippe; normal nicht tastbar.',
    funktion: 'Lymphatisches Organ: baut überalterte rote Blutkörperchen ab und ist an der Immunabwehr beteiligt (u. a. gegen bekapselte Bakterien).',
    nachbarn: [OR.magen, OR.niereL, OR.diaphragma],
    klinik: 'Bei stumpfem Bauchtrauma kann die Milz reißen (Milzruptur) – auch zeitverzögert (zweizeitig). Nach Entfernung der Milz besteht ein erhöhtes Risiko schwerer Infektionen; Impfungen werden empfohlen.',
    pflege: 'Nach Bauchtrauma Kreislauf (Puls, Blutdruck) und Schmerzen engmaschig beobachten – Zeichen einer inneren Blutung sofort melden.',
    krankheitsbilder: ['Milzruptur', 'Splenomegalie'],
    herkunft: 'griech. splēn ‚Milz‘; lat. lien ‚Milz‘',
    meta: meta()
  },
  {
    id: OR.galle, sets: ['abdomen'], layer: 'organe', system: 'verdauung', region: 'abdomen',
    de: 'Gallenblase', la: 'Vesica biliaris', en: 'gallbladder',
    synonyms: { de: [], la: ['Vesica fellea'] },
    lage: 'Birnenförmiges Hohlorgan an der Unterseite der Leber im rechten Oberbauch.',
    funktion: 'Speichert und dickt die in der Leber gebildete Galle ein und gibt sie nach fettreichen Mahlzeiten in den Zwölffingerdarm ab (Fettverdauung).',
    nachbarn: [OR.leber, OR.magen],
    klinik: 'Gallensteine (Cholezystolithiasis) können Koliken, eine Gallenblasenentzündung (Cholezystitis) oder einen Gallestau mit Ikterus verursachen.',
    pflege: 'Schmerzen im rechten Oberbauch, Fieber und Gelbfärbung von Haut oder Skleren beobachten und melden.',
    krankheitsbilder: ['Cholezystolithiasis', 'Cholezystitis'],
    herkunft: 'lat. vesica ‚Blase‘, bilis ‚Galle‘',
    meta: meta()
  },
  {
    id: OR.oesophagus, sets: ['abdomen'], layer: 'organe', system: 'verdauung', region: 'thorax',
    de: 'Speiseröhre', la: 'Oesophagus', en: 'esophagus',
    synonyms: { de: ['Ösophagus'], la: ['Esophagus'] },
    lage: 'Muskulöser Schlauch vom Rachen hinter der Luftröhre durch den Brustraum und durch das Zwerchfell zum Mageneingang. Im Modell ist ein Abschnitt enthalten.',
    funktion: 'Transportiert Nahrung durch wellenförmige Muskelbewegungen (Peristaltik) in den Magen; ein unterer Verschlussmechanismus verhindert den Rückfluss von Mageninhalt.',
    nachbarn: [OR.trachea, OR.aortenbogen, OR.aortaDesc, OR.diaphragma, OR.magen],
    klinik: 'Refluxkrankheit (Sodbrennen, Refluxösophagitis); bei Leberzirrhose können sich Krampfadern (Ösophagusvarizen) bilden, die lebensbedrohlich bluten können.',
    pflege: 'Bei Reflux Oberkörperhochlagerung, besonders nach Mahlzeiten; beim Legen einer Magensonde passiert diese die Speiseröhre.',
    krankheitsbilder: ['Refluxkrankheit', 'Ösophagusvarizen', 'Ösophaguskarzinom'],
    herkunft: 'griech. oisophagos ‚Speiseröhre‘',
    meta: meta()
  },
  {
    id: OR.blase, sets: ['abdomen'], layer: 'organe', system: 'harnsystem', region: 'becken',
    de: 'Harnblase', la: 'Vesica urinaria', en: 'urinary bladder',
    synonyms: { de: ['Blase'], la: [] },
    lage: 'Im kleinen Becken hinter der Schambeinfuge; gefüllt steigt sie über den Schambeinrand auf.',
    funktion: 'Sammelt den aus den Harnleitern kommenden Harn und entleert ihn willkürlich gesteuert über die Harnröhre (Miktion).',
    nachbarn: [AX.coxaeR, AX.coxaeL],
    klinik: 'Harnwegsinfekte, Harnverhalt und Harninkontinenz sind häufige Probleme, besonders bei älteren Menschen.',
    pflege: 'Transurethrale Katheter nur bei Indikation und unter aseptischen Bedingungen legen; Kontinenz fördern (z. B. Toilettentraining, Beckenbodentraining).',
    krankheitsbilder: ['Harnwegsinfekt', 'Harnverhalt', 'Harninkontinenz'],
    herkunft: 'lat. vesica ‚Blase‘, urina ‚Harn‘',
    meta: meta('dnqpKontinenz')
  },

  /* ---------- lange Röhrenknochen ---------- */
  ...(['rechts', 'links'] as const).map((side): Structure => ({
    id: side === 'rechts' ? OR.humerusR : OR.humerusL, sets: ['limbs', 'pulse'], layer: 'arm', system: 'skelett', region: 'obere-extremitaet', side,
    de: 'Oberarmknochen', la: 'Humerus', en: `${side === 'rechts' ? 'right' : 'left'} humerus`,
    synonyms: { de: [], la: [] },
    lage: 'Röhrenknochen des Oberarms zwischen Schultergelenk und Ellenbogengelenk.',
    funktion: 'Der Oberarmkopf bildet mit der Pfanne des Schulterblatts das Schultergelenk, das untere Ende mit Elle und Speiche das Ellenbogengelenk; Ansatz und Ursprung vieler Arm- und Schultermuskeln.',
    nachbarn: [side === 'rechts' ? AX.scapulaR : AX.scapulaL],
    klinik: 'Die subkapitale Humerusfraktur ist bei älteren Menschen mit Osteoporose häufig (Sturz auf den Arm). Bei Schaftfrakturen ist der dem Knochen anliegende N. radialis gefährdet (Fallhand).',
    pflege: 'Bei Frakturen Durchblutung, Motorik und Sensibilität der Hand kontrollieren; Sturzrisiko einschätzen und Sturzprophylaxe umsetzen.',
    krankheitsbilder: ['Proximale Humerusfraktur', 'Humerusschaftfraktur', 'Radialisparese'],
    herkunft: 'lat. umerus/humerus ‚Schulter, Oberarm‘',
    meta: meta('dnqpSturz')
  })),
  ...(['rechts', 'links'] as const).map((side): Structure => ({
    id: side === 'rechts' ? OR.femurR : OR.femurL, sets: ['limbs', 'pulse'], layer: 'bein', system: 'skelett', region: 'untere-extremitaet', side,
    de: 'Oberschenkelknochen', la: 'Femur', en: `${side === 'rechts' ? 'right' : 'left'} femur`,
    synonyms: { de: [], la: ['Os femoris'] },
    lage: 'Längster und kräftigster Knochen des Körpers zwischen Hüftgelenk und Kniegelenk; Kopf, Hals, großer und kleiner Rollhügel (Trochanter major/minor), Schaft und Kondylen.',
    funktion: 'Trägt das Körpergewicht; bildet mit dem Hüftbein das Hüftgelenk und mit dem Schienbein das Kniegelenk.',
    nachbarn: [side === 'rechts' ? AX.coxaeR : AX.coxaeL, side === 'rechts' ? OR.tibiaR : OR.tibiaL],
    klinik: 'Die Schenkelhalsfraktur ist eine typische Verletzung älterer Menschen nach Sturz, begünstigt durch Osteoporose.',
    pflege: 'Sturzprophylaxe; nach Versorgung einer hüftgelenknahen Fraktur Frühmobilisation nach Anordnung. Der große Rollhügel ist in Seitenlage eine Prädilektionsstelle für Dekubitus.',
    krankheitsbilder: ['Schenkelhalsfraktur', 'Coxarthrose', 'Dekubitus'],
    herkunft: 'lat. femur ‚Oberschenkel‘',
    meta: meta('dnqpSturz', 'dnqpDekubitus')
  })),
  ...(['rechts', 'links'] as const).map((side): Structure => ({
    id: side === 'rechts' ? OR.tibiaR : OR.tibiaL, sets: ['limbs', 'pulse'], layer: 'bein', system: 'skelett', region: 'untere-extremitaet', side,
    de: 'Schienbein', la: 'Tibia', en: `${side === 'rechts' ? 'right' : 'left'} tibia`,
    synonyms: { de: ['Schienbeinknochen'], la: [] },
    lage: 'Kräftiger, innen (medial) gelegener Knochen des Unterschenkels; die Vorderkante liegt direkt unter der Haut. Am unteren Ende bildet der Innenknöchel (Malleolus medialis) einen Teil des oberen Sprunggelenks.',
    funktion: 'Hauptlastträger des Unterschenkels; Teil von Kniegelenk und oberem Sprunggelenk.',
    nachbarn: [side === 'rechts' ? OR.femurR : OR.femurL],
    klinik: 'Wegen der dünnen Weichteildeckung sind Unterschenkelfrakturen häufig offen. Nach Frakturen oder Operationen kann ein Kompartmentsyndrom entstehen.',
    pflege: 'Nach Unterschenkelverletzung Schmerzen, Durchblutung, Motorik und Sensibilität des Fußes engmaschig kontrollieren (Hinweise auf Kompartmentsyndrom sofort melden).',
    krankheitsbilder: ['Tibiafraktur', 'Kompartmentsyndrom'],
    herkunft: 'lat. tibia ‚Schienbein, Flöte‘',
    meta: meta()
  }))
]
