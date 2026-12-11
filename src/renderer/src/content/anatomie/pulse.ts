import type { PulsInfo, RegionId, Side, Structure } from './types'
import { meta43 } from './sources'
import { AX } from './axial'
import { OR } from './organs'

// Set „Pulstaststellen“: Arterien mit Pulstaststelle (Lernziele), verbindende Arterien und Knochen zur Orientierung.
// Modelle: BodyParts3D/Anatomography 4.3 (OBJ). IDs = FMA-ID des jeweiligen Meshes (bei Arm/Bein teils „Trunk of …“,
// d. h. der Stamm der Arterie ohne Äste). Nur Lehrbuchwissen; Entwurf ohne Fachprüfung.

export const PU = {
  carotisR: 'FMA69325', temporalisR: 'FMA79429', facialisR: 'FMA66450',
  axillarisR: 'FMA22655', axillarisL: 'FMA22656', brachialisR: 'FMA22691', brachialisL: 'FMA22692',
  radialisR: 'FMA66625', radialisL: 'FMA66626', ulnarisR: 'FMA66623', ulnarisL: 'FMA66624',
  femoralisR: 'FMA20731', femoralisL: 'FMA20732', popliteaR: 'FMA77380', popliteaL: 'FMA77381',
  tibPostR: 'FMA66426', tibPostL: 'FMA66427', dorsPedisR: 'FMA43916', dorsPedisL: 'FMA43917',
  // verbindende Arterien
  brachiocephalicus: 'FMA69316', subclaviaR: 'FMA69318', subclaviaL: 'FMA69319', carotisExtR: 'FMA66531',
  iliacaComR: 'FMA69383', iliacaComL: 'FMA69384', iliacaExtR: 'FMA69390', iliacaExtL: 'FMA69391',
  tibAntR: 'FMA66424', tibAntL: 'FMA66425', arcusPalmR: 'FMA22835', arcusPalmL: 'FMA22837',
  // Knochen (nur in diesem Set)
  schaedel: 'FMA46565', wirbelsaeule: 'FMA13478',
  radiusR: 'FMA23464', radiusL: 'FMA23465', ulnaR: 'FMA23467', ulnaL: 'FMA23468',
  fibulaR: 'FMA24480', fibulaL: 'FMA24481', handR: 'FMA24167', handL: 'FMA24168', fussR: 'FMA24224', fussL: 'FMA24225'
}

const SIDES = ['rechts', 'links'] as const
const rl = (side: Side, r: string, l: string): string => (side === 'rechts' ? r : l)
const enSide = (side: Side): string => (side === 'rechts' ? 'right' : 'left')

/** Pflegerische Relevanz, gilt für jede Pulstaststelle */
const PULS_PFLEGE = 'Pulskontrolle nach Pulsqualitäten: Frequenz (Erwachsene in Ruhe etwa 60–100/min), Rhythmus (regelmäßig/unregelmäßig), Stärke bzw. Füllung (kräftig, schwach, fadenförmig) und Seitenvergleich. Dokumentiert werden Wert, Messstelle, Uhrzeit und Auffälligkeiten; Abweichungen werden weitergemeldet. Weicht die am Herzen bzw. im EKG gezählte Frequenz von der peripher getasteten ab, besteht ein Pulsdefizit (z. B. bei Vorhofflimmern) – dann zentral und peripher gleichzeitig zählen.'
const TECHNIK = 'Mit den Fingerkuppen von Zeige-, Mittel- und Ringfinger tasten, nie mit dem Daumen (sein eigener Puls kann mit dem des Gegenübers verwechselt werden).'
const PERIPHER = 'Periphere Pulse im Seitenvergleich geben Hinweise auf die Durchblutung der Extremität, z. B. bei pAVK, nach Gefäßeingriffen oder unter Gips- und Kompressionsverbänden.'

const base = (region: RegionId, layer: string): Pick<Structure, 'sets' | 'layer' | 'system' | 'region'> => ({ sets: ['pulse'], layer, system: 'herz-kreislauf', region })

interface ArteryDef {
  id: (s: Side) => string
  layer: string
  region: RegionId
  de: string
  la: string
  en: (s: Side) => string
  synonyms: { de: string[]; la: string[] }
  lage: string
  funktion: string
  nachbarn: (s: Side) => string[]
  puls: PulsInfo
  klinik: string
  krankheitsbilder?: string[]
  herkunft?: string
  sides?: readonly Side[]
}

function artery(d: ArteryDef, extraSources: Parameters<typeof meta43> = []): Structure[] {
  return (d.sides ?? SIDES).map((side) => ({
    id: d.id(side), ...base(d.region, d.layer), side,
    de: d.de, la: d.la, en: d.en(side), synonyms: d.synonyms,
    lage: d.lage, funktion: d.funktion, nachbarn: d.nachbarn(side),
    puls: d.puls, klinik: d.klinik, pflege: PULS_PFLEGE,
    krankheitsbilder: d.krankheitsbilder, herkunft: d.herkunft,
    meta: meta43('pflegeHeute', ...extraSources)
  }))
}

const PULSE_ARTERIES: Structure[] = [
  /* ---------- Kopf & Hals (im Modell nur rechts vorhanden) ---------- */
  ...artery({
    id: () => PU.carotisR, sides: ['rechts'], layer: 'puls-kopf', region: 'hals',
    de: 'Gemeinsame Halsschlagader', la: 'Arteria carotis communis', en: () => 'trunk of right common carotid artery',
    synonyms: { de: ['Halsschlagader', 'Karotis', 'Carotis'], la: ['A. carotis communis', 'Carotis communis'] },
    lage: 'Steigt seitlich von Luftröhre und Kehlkopf am Hals auf, bedeckt vom Vorderrand des M. sternocleidomastoideus. Die rechte entspringt aus dem Truncus brachiocephalicus, die linke direkt aus dem Aortenbogen. Etwa auf Höhe des Oberrands des Schildknorpels teilt sie sich in A. carotis interna und externa.',
    funktion: 'Hauptversorgung von Kopf und Hals: Über die A. carotis interna werden Gehirn und Auge, über die A. carotis externa Hals, Gesicht und Kopfhaut versorgt. An der Teilungsstelle liegt der Karotissinus mit Pressorezeptoren für die Blutdruckregulation.',
    nachbarn: () => [PU.brachiocephalicus, PU.carotisExtR, PU.subclaviaR, PU.wirbelsaeule, PU.facialisR],
    puls: {
      stelle: 'Seitlich am Hals in der Rinne zwischen Kehlkopf (Schildknorpel) und Vorderrand des M. sternocleidomastoideus, unterhalb des Kieferwinkels.',
      technik: `${TECHNIK} Zeige- und Mittelfinger seitlich vom Kehlkopf flach in die Rinne legen und nur leicht nach hinten drücken – nie beidseits gleichzeitig tasten und nicht massieren.`,
      hinweis: 'Zentraler Puls: Bei Schock ist er oft noch tastbar, wenn periphere Pulse schon fehlen. Ein Kreislaufstillstand wird nach den ERC-Leitlinien 2025 an Bewusstlosigkeit und fehlender bzw. nicht normaler Atmung erkannt – Laien tasten keinen Puls. Nur erfahrene Anwenderinnen und Anwender prüfen gleichzeitig mit der Atmung den Karotispuls; die Pulskontrolle darf den Beginn der Herzdruckmassage nicht verzögern.'
    },
    klinik: 'Beidseitiger Druck kann die Hirndurchblutung mindern; Druck auf den Karotissinus kann reflektorisch Herzfrequenz und Blutdruck senken (Bradykardie, Synkope). Verengungen (Karotisstenose) sind eine wichtige Ursache von Schlaganfällen.',
    krankheitsbilder: ['Karotisstenose', 'Schlaganfall', 'Karotissinus-Syndrom'],
    herkunft: 'griech. karos ‚tiefer Schlaf, Betäubung‘ (Druck auf die Halsschlagader kann Bewusstlosigkeit auslösen)'
  }, ['ercBls2025', 'ercAls2025', 'rcukIhca2025']),
  ...artery({
    id: () => PU.temporalisR, sides: ['rechts'], layer: 'puls-kopf', region: 'kopf',
    de: 'Oberflächliche Schläfenarterie', la: 'Arteria temporalis superficialis', en: () => 'trunk of right superficial temporal artery',
    synonyms: { de: ['Schläfenarterie'], la: ['A. temporalis superficialis', 'Temporalis superficialis'] },
    lage: 'Endast der A. carotis externa; steigt aus der Ohrspeicheldrüse unmittelbar vor dem Ohr über die Jochbogenwurzel zur Schläfe auf und teilt sich dort in einen Stirn- und einen Scheitelast.',
    funktion: 'Versorgt Haut und Weichteile der Schläfen- und Scheitelregion sowie Teile von Ohrmuschel und Gesicht.',
    nachbarn: () => [PU.carotisExtR, PU.schaedel, PU.facialisR],
    puls: {
      stelle: 'Unmittelbar vor dem Ohr (vor dem Tragus), knapp oberhalb der Jochbogenwurzel.',
      technik: `${TECHNIK} Mit leichtem Druck gegen das Schläfenbein tasten.`,
      hinweis: 'Ausweichstelle, wenn andere Taststellen nicht zugänglich sind (z. B. bei Verbänden oder während einer Operation am Arm).'
    },
    klinik: 'Bei der Riesenzellarteriitis (Arteriitis temporalis) kann die Arterie verdickt, druckschmerzhaft und schwach pulsierend sein; unbehandelt droht eine Erblindung.',
    krankheitsbilder: ['Riesenzellarteriitis (Arteriitis temporalis)'],
    herkunft: 'lat. tempora ‚Schläfen‘, superficialis ‚oberflächlich‘'
  }),
  ...artery({
    id: () => PU.facialisR, sides: ['rechts'], layer: 'puls-kopf', region: 'kopf',
    de: 'Gesichtsarterie', la: 'Arteria facialis', en: () => 'trunk of right facial artery',
    synonyms: { de: ['Gesichtsschlagader'], la: ['A. facialis', 'Facialis'] },
    lage: 'Ast der A. carotis externa; zieht unter dem Unterkiefer nach vorn, schlingt sich vor dem M. masseter um den Unterrand des Unterkiefers und verläuft geschlängelt zum Mundwinkel und zur Nase bis zum inneren Augenwinkel.',
    funktion: 'Versorgt die Weichteile des Gesichts (u. a. Lippen, Nase) sowie Teile von Gaumen, Mandeln und Unterkieferspeicheldrüse.',
    nachbarn: () => [PU.carotisExtR, PU.schaedel, PU.temporalisR],
    puls: {
      stelle: 'Am Unterrand des Unterkiefers, etwa zwei Querfinger vor dem Kieferwinkel am Vorderrand des M. masseter.',
      technik: `${TECHNIK} Die Arterie mit leichtem Druck gegen den Unterkieferknochen tasten; das Anspannen der Kaumuskulatur (Zähne zusammenbeißen) macht den Masseter-Vorderrand fühlbar.`,
      hinweis: 'In der Pflege selten genutzt; die Taststelle zeigt, wo die Arterie dem Knochen direkt aufliegt (dort kann eine Blutung aus dem Gesichtsbereich abgedrückt werden).'
    },
    klinik: 'Wegen ihrer guten Durchblutung bluten Gesichts- und Lippenverletzungen stark, heilen aber meist rasch.',
    herkunft: 'lat. facies ‚Gesicht‘'
  }),

  /* ---------- Arm ---------- */
  ...artery({
    id: (s) => rl(s, PU.axillarisR, PU.axillarisL), layer: 'puls-arm', region: 'obere-extremitaet',
    de: 'Achselarterie', la: 'Arteria axillaris', en: (s) => `${enSide(s)} axillary artery`,
    synonyms: { de: ['Achselschlagader'], la: ['A. axillaris', 'Axillaris'] },
    lage: 'Fortsetzung der A. subclavia vom Außenrand der 1. Rippe bis zum Unterrand des M. teres major; verläuft in der Achselhöhle, umgeben von den Strängen des Armnervengeflechts (Plexus brachialis).',
    funktion: 'Versorgt Schulter, seitliche Brustwand (auch die Brustdrüse) und Schulterblattregion; setzt sich als A. brachialis in den Oberarm fort.',
    nachbarn: (s) => [rl(s, PU.subclaviaR, PU.subclaviaL), rl(s, PU.brachialisR, PU.brachialisL), rl(s, AX.humerusR, AX.humerusL), rl(s, AX.scapulaR, AX.scapulaL), rl(s, AX.claviculaR, AX.claviculaL)],
    puls: {
      stelle: 'Hoch in der Achselhöhle, am Übergang zum Oberarm gegen Kopf bzw. Hals des Oberarmknochens.',
      technik: `${TECHNIK} Den Arm leicht abspreizen und die Fingerkuppen in der Achselhöhle in Richtung Oberarmknochen drücken.`,
      hinweis: 'Hier kann die Arterie bei einer starken Blutung am Arm gegen den Oberarmknochen abgedrückt werden.'
    },
    klinik: 'Bei Schulterluxationen und Frakturen des Oberarmhalses können Arterie und Plexus brachialis verletzt werden – Durchblutung, Motorik und Sensibilität des Arms prüfen.',
    krankheitsbilder: ['Schulterluxation', 'Plexus-brachialis-Läsion'],
    herkunft: 'lat. axilla ‚Achsel‘'
  }),
  ...artery({
    id: (s) => rl(s, PU.brachialisR, PU.brachialisL), layer: 'puls-arm', region: 'obere-extremitaet',
    de: 'Oberarmarterie', la: 'Arteria brachialis', en: (s) => `${enSide(s)} brachial artery`,
    synonyms: { de: ['Armarterie', 'Oberarmschlagader'], la: ['A. brachialis', 'Brachialis'] },
    lage: 'Fortsetzung der A. axillaris; verläuft an der Innenseite des Oberarms in der Rinne neben dem M. biceps brachii (Sulcus bicipitalis medialis) zur Ellenbeuge und teilt sich dort in A. radialis und A. ulnaris.',
    funktion: 'Versorgt den Oberarm (u. a. über die A. profunda brachii) und das Ellenbogengelenk; Hauptzufluss für Unterarm und Hand.',
    nachbarn: (s) => [rl(s, PU.axillarisR, PU.axillarisL), rl(s, PU.radialisR, PU.radialisL), rl(s, PU.ulnarisR, PU.ulnarisL), rl(s, AX.humerusR, AX.humerusL)],
    puls: {
      stelle: 'In der Ellenbeuge innen (medial) neben der tastbaren Bizepssehne; am Oberarm auch innen in der Rinne neben dem Bizeps.',
      technik: `${TECHNIK} Den Arm gestreckt und entspannt lagern, Handfläche nach oben, und neben der Bizepssehne mit mäßigem Druck tasten.`,
      hinweis: 'Bei der Blutdruckmessung nach Riva-Rocci wird das Stethoskop über der A. brachialis in der Ellenbeuge aufgesetzt. Bei Säuglingen ist die A. brachialis eine typische Taststelle.'
    },
    klinik: 'Bei suprakondylären Oberarmfrakturen (besonders bei Kindern) kann die Arterie abgeklemmt oder verletzt werden.',
    krankheitsbilder: ['Suprakondyläre Humerusfraktur'],
    herkunft: 'lat. bracchium/brachium ‚Arm‘'
  }),
  ...artery({
    id: (s) => rl(s, PU.radialisR, PU.radialisL), layer: 'puls-arm', region: 'obere-extremitaet',
    de: 'Speichenarterie', la: 'Arteria radialis', en: (s) => `trunk of ${enSide(s)} radial artery`,
    synonyms: { de: ['Speichenschlagader', 'Radialisarterie'], la: ['A. radialis', 'Radialis'] },
    lage: 'Geht in der Ellenbeuge aus der A. brachialis hervor und zieht auf der Daumenseite (radial) des Unterarms zum Handgelenk; dort liegt sie oberflächlich auf dem unteren Ende der Speiche, bevor sie zum Handrücken und in die Hohlhand zieht.',
    funktion: 'Versorgt die Muskeln der Speichenseite des Unterarms und die Hand; bildet überwiegend den tiefen Hohlhandbogen.',
    nachbarn: (s) => [rl(s, PU.brachialisR, PU.brachialisL), rl(s, PU.ulnarisR, PU.ulnarisL), rl(s, PU.radiusR, PU.radiusL), rl(s, PU.arcusPalmR, PU.arcusPalmL), rl(s, PU.handR, PU.handL)],
    puls: {
      stelle: 'Beugeseite des Handgelenks auf der Daumenseite, etwa 1–2 cm oberhalb der Handgelenksfurche zwischen unterem Speichenende und der Sehne des M. flexor carpi radialis.',
      technik: `${TECHNIK} Die Finger flach auflegen und die Arterie mit mäßigem Druck gegen die Speiche drücken; bei regelmäßigem Puls 30 Sekunden zählen und verdoppeln, bei unregelmäßigem Puls eine volle Minute zählen.`,
      hinweis: 'Routinestelle für die Pulskontrolle in der Pflege. Häufiger Zugang für arterielle Kanülen (Blutdruckmessung, Blutgase) und Herzkatheter; vorher wird die Kollateralversorgung über die A. ulnaris geprüft (z. B. Allen-Test).'
    },
    klinik: 'Nach Punktion oder Katheter Druckverband, Nachblutung und Durchblutung der Hand kontrollieren.',
    herkunft: 'lat. radius ‚Speiche (des Rades), Strahl‘'
  }),
  ...artery({
    id: (s) => rl(s, PU.ulnarisR, PU.ulnarisL), layer: 'puls-arm', region: 'obere-extremitaet',
    de: 'Ellenarterie', la: 'Arteria ulnaris', en: (s) => `trunk of ${enSide(s)} ulnar artery`,
    synonyms: { de: ['Ellenschlagader'], la: ['A. ulnaris', 'Ulnaris'] },
    lage: 'Größerer Endast der A. brachialis; zieht tief unter den Beugemuskeln auf der Kleinfingerseite (ulnar) des Unterarms zum Handgelenk und verläuft dort neben dem Erbsenbein in die Hohlhand.',
    funktion: 'Versorgt die Muskeln der Ellenseite und über die A. interossea communis die tiefen Unterarmmuskeln; bildet überwiegend den oberflächlichen Hohlhandbogen.',
    nachbarn: (s) => [rl(s, PU.brachialisR, PU.brachialisL), rl(s, PU.radialisR, PU.radialisL), rl(s, PU.ulnaR, PU.ulnaL), rl(s, PU.arcusPalmR, PU.arcusPalmL), rl(s, PU.handR, PU.handL)],
    puls: {
      stelle: 'Beugeseite des Handgelenks auf der Kleinfingerseite, oberhalb des Erbsenbeins neben der Sehne des M. flexor carpi ulnaris.',
      technik: `${TECHNIK} Mit etwas mehr Druck tasten als an der A. radialis, da die Arterie tiefer liegt.`,
      hinweis: 'Meist schwächer tastbar als die A. radialis. Über die Hohlhandbögen sind beide Arterien verbunden; vor einer Radialispunktion wird geprüft, ob die A. ulnaris die Hand allein ausreichend versorgt.'
    },
    klinik: 'Verletzungen am ulnaren Handgelenk betreffen oft Arterie und N. ulnaris gemeinsam.',
    herkunft: 'lat. ulna ‚Elle‘'
  }),

  /* ---------- Bein ---------- */
  ...artery({
    id: (s) => rl(s, PU.femoralisR, PU.femoralisL), layer: 'puls-bein', region: 'untere-extremitaet',
    de: 'Oberschenkelarterie', la: 'Arteria femoralis', en: (s) => `trunk of ${enSide(s)} femoral artery`,
    synonyms: { de: ['Oberschenkelschlagader'], la: ['A. femoralis', 'Femoralis'] },
    lage: 'Fortsetzung der A. iliaca externa unterhalb des Leistenbandes; liegt in der Leiste oberflächlich zwischen Vene (innen) und Nerv (außen), zieht dann an der Innenseite des Oberschenkels durch den Adduktorenkanal und wird in der Kniekehle zur A. poplitea.',
    funktion: 'Hauptarterie des Beins; versorgt den Oberschenkel vor allem über ihren großen Ast, die A. profunda femoris.',
    nachbarn: (s) => [rl(s, PU.iliacaExtR, PU.iliacaExtL), rl(s, PU.popliteaR, PU.popliteaL), rl(s, AX.femurR, AX.femurL), rl(s, AX.coxaeR, AX.coxaeL)],
    puls: {
      stelle: 'In der Leiste direkt unterhalb des Leistenbandes, etwa in der Mitte zwischen vorderem oberem Darmbeinstachel und Schambeinfuge.',
      technik: `${TECHNIK} In Rückenlage mit leicht abgespreiztem, gestrecktem Bein mit mehreren Fingerkuppen kräftiger in die Tiefe tasten.`,
      hinweis: 'Zentraler Puls (wie die A. carotis), bei Schock oft länger tastbar als periphere Pulse. Häufiger Zugang für Herzkatheter und andere Gefäßeingriffe.'
    },
    klinik: 'Nach Leistenpunktion: Druckverband bzw. Verschlusssystem, Bettruhe nach Anordnung, Punktionsstelle (Nachblutung, Hämatom, Aneurysma spurium) und Fußpulse kontrollieren.',
    krankheitsbilder: ['Periphere arterielle Verschlusskrankheit (pAVK)', 'Aneurysma spurium'],
    herkunft: 'lat. femur ‚Oberschenkel‘'
  }),
  ...artery({
    id: (s) => rl(s, PU.popliteaR, PU.popliteaL), layer: 'puls-bein', region: 'untere-extremitaet',
    de: 'Kniekehlenarterie', la: 'Arteria poplitea', en: (s) => `${enSide(s)} popliteal artery`,
    synonyms: { de: ['Kniekehlenschlagader'], la: ['A. poplitea', 'Poplitea'] },
    lage: 'Fortsetzung der A. femoralis nach dem Adduktorenkanal; liegt tief in der Kniekehle direkt hinter Oberschenkelknochen und Kniegelenkkapsel und teilt sich unterhalb des Kniegelenks in A. tibialis anterior und A. tibialis posterior.',
    funktion: 'Versorgt das Kniegelenk und die umgebenden Muskeln; Hauptzufluss für Unterschenkel und Fuß.',
    nachbarn: (s) => [rl(s, PU.femoralisR, PU.femoralisL), rl(s, PU.tibPostR, PU.tibPostL), rl(s, PU.tibAntR, PU.tibAntL), rl(s, AX.femurR, AX.femurL), rl(s, OR.tibiaR, OR.tibiaL)],
    puls: {
      stelle: 'In der Mitte der Kniekehle, tief hinter dem Kniegelenk.',
      technik: `${TECHNIK} Das Knie leicht beugen, damit die Kniekehle entspannt ist, das Knie mit beiden Händen umfassen und mit den Fingerkuppen beider Hände in der Mitte der Kniekehle in die Tiefe drücken.`,
      hinweis: 'Oft schwer tastbar. Teil des Pulsstatus bei Verdacht auf Durchblutungsstörungen des Beins.'
    },
    klinik: 'Eine auffallend breite, kräftige Pulsation in der Kniekehle kann auf ein Poplitea-Aneurysma hinweisen. Bei Knieluxationen ist die Arterie gefährdet.',
    krankheitsbilder: ['pAVK', 'Poplitea-Aneurysma'],
    herkunft: 'lat. poples ‚Kniekehle‘'
  }),
  ...artery({
    id: (s) => rl(s, PU.tibPostR, PU.tibPostL), layer: 'puls-bein', region: 'untere-extremitaet',
    de: 'Hintere Schienbeinarterie', la: 'Arteria tibialis posterior', en: (s) => `trunk of ${enSide(s)} posterior tibial artery`,
    synonyms: { de: ['Hintere Schienbeinschlagader'], la: ['A. tibialis posterior', 'Tibialis posterior'] },
    lage: 'Ast der A. poplitea; verläuft zwischen oberflächlichen und tiefen Wadenmuskeln abwärts und zieht hinter dem Innenknöchel in die Fußsohle, wo sie sich in die Aa. plantares medialis und lateralis teilt.',
    funktion: 'Versorgt die hinteren Unterschenkelmuskeln (über die A. fibularis auch die seitlichen) und die Fußsohle.',
    nachbarn: (s) => [rl(s, PU.popliteaR, PU.popliteaL), rl(s, OR.tibiaR, OR.tibiaL), rl(s, PU.fibulaR, PU.fibulaL), rl(s, PU.fussR, PU.fussL)],
    puls: {
      stelle: 'Hinter und etwas unterhalb des Innenknöchels (Malleolus medialis), in der Mulde zwischen Knöchel und Achillessehne.',
      technik: `${TECHNIK} Den Fuß entspannt lagern und die Fingerkuppen hinter dem Innenknöchel mit leichtem bis mäßigem Druck auflegen.`,
      hinweis: `${PERIPHER} Beim Knöchel-Arm-Index wird der Blutdruck mit Doppler u. a. an dieser Arterie gemessen.`
    },
    klinik: 'Fehlende Fußpulse bei kühler, blasser Haut sind ein Hinweis auf eine arterielle Durchblutungsstörung; ein plötzlicher Pulsverlust mit Schmerz und Blässe kann einen akuten Gefäßverschluss anzeigen (Notfall).',
    krankheitsbilder: ['pAVK', 'Akuter arterieller Verschluss', 'Diabetisches Fußsyndrom'],
    herkunft: 'lat. tibia ‚Schienbein‘, posterior ‚hinten‘'
  }),
  ...artery({
    id: (s) => rl(s, PU.dorsPedisR, PU.dorsPedisL), layer: 'puls-bein', region: 'untere-extremitaet',
    de: 'Fußrückenarterie', la: 'Arteria dorsalis pedis', en: (s) => `${enSide(s)} dorsalis pedis artery`,
    synonyms: { de: ['Fußrückenschlagader'], la: ['A. dorsalis pedis', 'Dorsalis pedis'] },
    lage: 'Fortsetzung der A. tibialis anterior ab dem oberen Sprunggelenk; verläuft auf dem Fußrücken über den Fußwurzelknochen zum ersten Zwischenraum der Mittelfußknochen.',
    funktion: 'Versorgt Fußrücken und Zehen; ein tiefer Ast (A. plantaris profunda) verbindet sie mit den Arterien der Fußsohle.',
    nachbarn: (s) => [rl(s, PU.tibAntR, PU.tibAntL), rl(s, PU.fussR, PU.fussL), rl(s, OR.tibiaR, OR.tibiaL)],
    puls: {
      stelle: 'Auf dem Fußrücken über den Fußwurzelknochen, außen (lateral) neben der Sehne des langen Großzehenstreckers, in Verlängerung des Zwischenraums zwischen 1. und 2. Mittelfußknochen.',
      technik: `${TECHNIK} Nur leicht drücken – zu starker Druck drückt den Puls weg.`,
      hinweis: `${PERIPHER} Kann auch bei Gesunden aufgrund anatomischer Varianten fehlen oder schwer tastbar sein; daher immer mit der Gegenseite und der A. tibialis posterior vergleichen.`
    },
    klinik: 'Teil der regelmäßigen Fußinspektion bei Diabetes mellitus und pAVK.',
    krankheitsbilder: ['pAVK', 'Diabetisches Fußsyndrom'],
    herkunft: 'lat. dorsum pedis ‚Fußrücken‘'
  })
]

/* ---------- verbindende Arterien (Orientierung, keine Lernziele im Set) ---------- */

const conn = (p: Omit<Structure, 'sets' | 'layer' | 'system' | 'meta' | 'synonyms'> & { synonyms?: Structure['synonyms'] }): Structure => ({
  ...base(p.region, 'gefaesse'), synonyms: p.synonyms ?? { de: [], la: [] }, meta: meta43(), ...p
})

const CONNECTING: Structure[] = [
  conn({
    id: PU.brachiocephalicus, region: 'thorax', de: 'Arm-Kopf-Schlagader', la: 'Truncus brachiocephalicus', en: 'trunk of brachiocephalic artery',
    synonyms: { de: ['Armkopfschlagader'], la: [] },
    lage: 'Erster und größter Ast des Aortenbogens; zieht hinter dem Brustbein nach rechts oben.',
    funktion: 'Teilt sich hinter dem rechten Brustbein-Schlüsselbein-Gelenk in rechte A. subclavia und rechte A. carotis communis.',
    nachbarn: [OR.aortenbogen, PU.subclaviaR, PU.carotisR]
  }),
  ...SIDES.map((side) => conn({
    id: rl(side, PU.subclaviaR, PU.subclaviaL), region: 'thorax', side, de: 'Schlüsselbeinarterie', la: 'Arteria subclavia', en: `trunk of ${enSide(side)} subclavian artery`,
    synonyms: { de: ['Unterschlüsselbeinarterie'], la: ['A. subclavia'] },
    lage: side === 'rechts' ? 'Entspringt aus dem Truncus brachiocephalicus und zieht bogenförmig über die 1. Rippe unter das Schlüsselbein.' : 'Entspringt direkt aus dem Aortenbogen und zieht bogenförmig über die 1. Rippe unter das Schlüsselbein.',
    funktion: 'Versorgt Arm, Teile von Hals und Brustwand sowie über die A. vertebralis Teile des Gehirns; wird ab dem Außenrand der 1. Rippe zur A. axillaris.',
    nachbarn: [rl(side, PU.brachiocephalicus, OR.aortenbogen), rl(side, PU.axillarisR, PU.axillarisL), rl(side, AX.claviculaR, AX.claviculaL)]
  })),
  conn({
    id: PU.carotisExtR, region: 'hals', side: 'rechts', de: 'Äußere Halsschlagader', la: 'Arteria carotis externa', en: 'trunk of right external carotid artery',
    synonyms: { de: [], la: ['A. carotis externa'] },
    lage: 'Vorderer Endast der A. carotis communis; steigt zum Kiefergelenk auf und endet in der Ohrspeicheldrüse.',
    funktion: 'Versorgt Hals, Gesicht, Kopfschwarte und Hirnhäute; Äste sind u. a. A. facialis und A. temporalis superficialis.',
    nachbarn: [PU.carotisR, PU.facialisR, PU.temporalisR]
  }),
  ...SIDES.map((side) => conn({
    id: rl(side, PU.iliacaComR, PU.iliacaComL), region: 'becken', side, de: 'Gemeinsame Beckenarterie', la: 'Arteria iliaca communis', en: `trunk of ${enSide(side)} common iliac artery`,
    synonyms: { de: [], la: ['A. iliaca communis'] },
    lage: 'Entsteht durch die Teilung der Bauchaorta etwa auf Höhe des 4. Lendenwirbels und zieht zum Iliosakralgelenk.',
    funktion: 'Teilt sich in A. iliaca interna (Beckenorgane, Gesäß) und A. iliaca externa (Bein).',
    nachbarn: [OR.aortaDesc, rl(side, PU.iliacaExtR, PU.iliacaExtL), PU.wirbelsaeule]
  })),
  ...SIDES.map((side) => conn({
    id: rl(side, PU.iliacaExtR, PU.iliacaExtL), region: 'becken', side, de: 'Äußere Beckenarterie', la: 'Arteria iliaca externa', en: `trunk proper of ${enSide(side)} external iliac artery`,
    synonyms: { de: [], la: ['A. iliaca externa'] },
    lage: 'Verläuft am Rand des kleinen Beckens entlang zum Leistenband.',
    funktion: 'Versorgt das Bein; wird unterhalb des Leistenbandes zur A. femoralis.',
    nachbarn: [rl(side, PU.iliacaComR, PU.iliacaComL), rl(side, PU.femoralisR, PU.femoralisL), rl(side, AX.coxaeR, AX.coxaeL)]
  })),
  ...SIDES.map((side) => conn({
    id: rl(side, PU.tibAntR, PU.tibAntL), region: 'untere-extremitaet', side, de: 'Vordere Schienbeinarterie', la: 'Arteria tibialis anterior', en: `trunk of ${enSide(side)} anterior tibial artery`,
    synonyms: { de: [], la: ['A. tibialis anterior'] },
    lage: 'Ast der A. poplitea; tritt durch die Membran zwischen Schien- und Wadenbein nach vorn und zieht auf ihr abwärts zum Sprunggelenk.',
    funktion: 'Versorgt die Streckmuskeln des Unterschenkels; setzt sich am Fußrücken als A. dorsalis pedis fort.',
    nachbarn: [rl(side, PU.popliteaR, PU.popliteaL), rl(side, PU.dorsPedisR, PU.dorsPedisL), rl(side, OR.tibiaR, OR.tibiaL), rl(side, PU.fibulaR, PU.fibulaL)]
  })),
  ...SIDES.map((side) => conn({
    id: rl(side, PU.arcusPalmR, PU.arcusPalmL), region: 'obere-extremitaet', side, de: 'Oberflächlicher Hohlhandbogen', la: 'Arcus palmaris superficialis', en: `${enSide(side)} superficial palmar arterial arch`,
    synonyms: { de: [], la: [] },
    lage: 'Gefäßbogen in der Hohlhand unter der Palmaraponeurose.',
    funktion: 'Verbindet überwiegend die A. ulnaris mit einem Ast der A. radialis und gibt die Fingerarterien ab – deshalb kann eine Arterie den Ausfall der anderen teilweise ausgleichen.',
    nachbarn: [rl(side, PU.ulnarisR, PU.ulnarisL), rl(side, PU.radialisR, PU.radialisL), rl(side, PU.handR, PU.handL)]
  }))
]

/* ---------- Knochen zur Orientierung (nur in diesem Set) ---------- */

const bone = (p: Omit<Structure, 'sets' | 'system' | 'meta'>): Structure => ({ sets: ['pulse'], system: 'skelett', meta: meta43(), ...p })

const BONES: Structure[] = [
  bone({
    id: PU.schaedel, layer: 'kopf', region: 'kopf', de: 'Schädel', la: 'Cranium', en: 'skull',
    synonyms: { de: [], la: ['Skelett des Kopfes'] },
    lage: 'Knöchernes Gerüst des Kopfes aus Hirn- und Gesichtsschädel einschließlich Unterkiefer (hier als ein Modell zusammengefasst).',
    funktion: 'Schützt Gehirn und Sinnesorgane und bildet das Gerüst des Gesichts; Orientierung für die Taststellen an Schläfe und Unterkiefer.',
    nachbarn: [PU.wirbelsaeule, PU.temporalisR, PU.facialisR],
    herkunft: 'griech. kranion ‚Schädel‘'
  }),
  bone({
    id: PU.wirbelsaeule, layer: 'wirbelsaeule', region: 'wirbelsaeule', de: 'Wirbelsäule', la: 'Columna vertebralis', en: 'vertebral column',
    synonyms: { de: [], la: [] },
    lage: 'Achse des Rumpfskeletts aus 7 Hals-, 12 Brust- und 5 Lendenwirbeln sowie Kreuzbein (im Modell ohne Bandscheiben und Steißbein).',
    funktion: 'Trägt Kopf und Rumpf, schützt das Rückenmark; vor ihr verläuft die absteigende Aorta.',
    nachbarn: [PU.schaedel, OR.aortaDesc, AX.coxaeR, AX.coxaeL]
  }),
  ...SIDES.map((side) => bone({
    id: rl(side, PU.radiusR, PU.radiusL), layer: 'arm', region: 'obere-extremitaet', side, de: 'Speiche', la: 'Radius', en: `${enSide(side)} radius`,
    synonyms: { de: [], la: [] },
    lage: 'Daumenseitiger Unterarmknochen; das verbreiterte untere Ende bildet mit den Handwurzelknochen das proximale Handgelenk.',
    funktion: 'Ermöglicht zusammen mit der Elle die Drehbewegung des Unterarms (Pronation/Supination); trägt die Hand.',
    nachbarn: [rl(side, AX.humerusR, AX.humerusL), rl(side, PU.ulnaR, PU.ulnaL), rl(side, PU.handR, PU.handL), rl(side, PU.radialisR, PU.radialisL)],
    klinik: 'Die distale Radiusfraktur ist der häufigste Knochenbruch des Menschen (typisch: Sturz auf die ausgestreckte Hand).',
    herkunft: 'lat. radius ‚Speiche‘'
  })),
  ...SIDES.map((side) => bone({
    id: rl(side, PU.ulnaR, PU.ulnaL), layer: 'arm', region: 'obere-extremitaet', side, de: 'Elle', la: 'Ulna', en: `${enSide(side)} ulna`,
    synonyms: { de: [], la: [] },
    lage: 'Kleinfingerseitiger Unterarmknochen; das obere Ende (Olecranon) bildet die Spitze des Ellenbogens.',
    funktion: 'Bildet mit dem Oberarmknochen das Ellenbogen-Scharniergelenk; Achse für die Drehung der Speiche.',
    nachbarn: [rl(side, AX.humerusR, AX.humerusL), rl(side, PU.radiusR, PU.radiusL), rl(side, PU.ulnarisR, PU.ulnarisL)],
    herkunft: 'lat. ulna ‚Elle, Unterarm‘'
  })),
  ...SIDES.map((side) => bone({
    id: rl(side, PU.handR, PU.handL), layer: 'arm', region: 'obere-extremitaet', side, de: 'Handskelett', la: 'Ossa manus', en: `skeleton of ${enSide(side)} hand`,
    synonyms: { de: ['Knochen der Hand'], la: [] },
    lage: '8 Handwurzelknochen, 5 Mittelhandknochen und 14 Fingerglieder (hier als ein Modell zusammengefasst).',
    funktion: 'Gerüst der Hand für Greifen und Feinmotorik; Orientierung für die Taststellen am Handgelenk.',
    nachbarn: [rl(side, PU.radiusR, PU.radiusL), rl(side, PU.arcusPalmR, PU.arcusPalmL)]
  })),
  ...SIDES.map((side) => bone({
    id: rl(side, PU.fibulaR, PU.fibulaL), layer: 'bein', region: 'untere-extremitaet', side, de: 'Wadenbein', la: 'Fibula', en: `${enSide(side)} fibula`,
    synonyms: { de: [], la: [] },
    lage: 'Schlanker, außen (lateral) gelegener Unterschenkelknochen; das untere Ende bildet den Außenknöchel (Malleolus lateralis).',
    funktion: 'Muskelursprung und seitliche Führung des oberen Sprunggelenks; trägt kaum Körpergewicht.',
    nachbarn: [rl(side, OR.tibiaR, OR.tibiaL), rl(side, PU.fussR, PU.fussL), rl(side, PU.tibAntR, PU.tibAntL)],
    klinik: 'Am Wadenbeinköpfchen liegt der N. fibularis oberflächlich – Druck (z. B. durch Lagerung) kann zur Fußheberschwäche führen.',
    herkunft: 'lat. fibula ‚Spange, Nadel‘'
  })),
  ...SIDES.map((side) => bone({
    id: rl(side, PU.fussR, PU.fussL), layer: 'bein', region: 'untere-extremitaet', side, de: 'Fußskelett', la: 'Ossa pedis', en: `skeleton of ${enSide(side)} foot`,
    synonyms: { de: ['Knochen des Fußes'], la: [] },
    lage: '7 Fußwurzelknochen, 5 Mittelfußknochen und 14 Zehenglieder (hier als ein Modell zusammengefasst).',
    funktion: 'Trägt das Körpergewicht im Stand und beim Gehen; Orientierung für die Fußpulse.',
    nachbarn: [rl(side, OR.tibiaR, OR.tibiaL), rl(side, PU.fibulaR, PU.fibulaL), rl(side, PU.dorsPedisR, PU.dorsPedisL)]
  }))
]

export const PULSE: Structure[] = [...PULSE_ARTERIES, ...CONNECTING, ...BONES]
