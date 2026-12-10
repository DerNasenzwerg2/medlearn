import type { Structure } from './types'
import { meta } from './sources'

// Schädelknochen (BodyParts3D). IDs = FMA-IDs.
export const ID = {
  frontale: 'FMA52734', parietaleL: 'FMA52789', parietaleR: 'FMA52788', occipitale: 'FMA52735',
  temporaleL: 'FMA52739', temporaleR: 'FMA52738', sphenoidale: 'FMA52736', ethmoidale: 'FMA52740',
  zygomaticumL: 'FMA52893', zygomaticumR: 'FMA52892', maxillaL: 'FMA53650', maxillaR: 'FMA53649',
  nasaleL: 'FMA53648', nasaleR: 'FMA53647', lacrimaleL: 'FMA53646', lacrimaleR: 'FMA53645',
  palatinumL: 'FMA53656', palatinumR: 'FMA53655', vomer: 'FMA9710', mandibula: 'FMA52748',
  atlas: 'FMA12519'
} as const

const base = { sets: ['skull'] as Structure['sets'], system: 'skelett' as const, region: 'kopf' as const }
const hirn = { ...base, layer: 'hirnschaedel' }
const gesicht = { ...base, layer: 'gesichtsschaedel' }

type Pair = Omit<Structure, 'id' | 'side' | 'en' | 'nachbarn' | 'meta'> & {
  en: (side: 'right' | 'left') => string
  nachbarn: (s: 'R' | 'L') => string[]
  meta: Structure['meta']
}
/** paarige Knochen: ein Eintrag je Seite, gleiche Lerninhalte */
function pair(idR: string, idL: string, p: Pair): Structure[] {
  return [
    { ...p, id: idR, side: 'rechts', en: p.en('right'), nachbarn: p.nachbarn('R') },
    { ...p, id: idL, side: 'links', en: p.en('left'), nachbarn: p.nachbarn('L') }
  ]
}
const s = (side: 'R' | 'L', r: string, l: string): string => (side === 'R' ? r : l)
const o = (side: 'R' | 'L', r: string, l: string): string => (side === 'R' ? l : r)

export const SKULL: Structure[] = [
  {
    ...hirn, id: ID.frontale, de: 'Stirnbein', la: 'Os frontale', en: 'frontal bone',
    synonyms: { de: [], la: ['Frontale'] },
    lage: 'Vorderer Teil des Hirnschädels; bildet die Stirn, das Dach der Augenhöhlen und den vorderen Teil der vorderen Schädelgrube.',
    funktion: 'Schützt das Stirnhirn, bildet das obere Orbitadach und enthält die Stirnhöhle (Sinus frontalis), eine Nasennebenhöhle.',
    nachbarn: [ID.parietaleR, ID.parietaleL, ID.sphenoidale, ID.ethmoidale, ID.nasaleR, ID.nasaleL, ID.maxillaR, ID.maxillaL, ID.lacrimaleR, ID.lacrimaleL, ID.zygomaticumR, ID.zygomaticumL],
    klinik: 'Über die Kranznaht (Sutura coronalis) mit den Scheitelbeinen verbunden. Beim Säugling liegt zwischen Stirn- und Scheitelbeinen die große (vordere) Fontanelle. Entzündung der Stirnhöhle: Sinusitis frontalis.',
    pflege: 'Beim Säugling die große Fontanelle beobachten: eingesunken als möglicher Hinweis auf Flüssigkeitsmangel, vorgewölbt als möglicher Hinweis auf erhöhten Hirndruck – Auffälligkeiten ärztlich abklären lassen.',
    krankheitsbilder: ['Sinusitis frontalis', 'Schädelfraktur'],
    herkunft: 'lat. frons ‚Stirn‘',
    meta: meta()
  },
  ...pair(ID.parietaleR, ID.parietaleL, {
    ...hirn, de: 'Scheitelbein', la: 'Os parietale', en: (x) => `${x} parietal bone`,
    synonyms: { de: ['Scheitelknochen'], la: ['Parietale'] },
    lage: 'Paariger, flacher Knochen; bildet Dach und Seitenwände des Hirnschädels zwischen Stirnbein, Hinterhauptbein und Schläfenbein.',
    funktion: 'Schützt das Gehirn von oben und seitlich (Schädeldach, Kalotte).',
    nachbarn: (x) => [o(x, ID.parietaleR, ID.parietaleL), ID.frontale, ID.occipitale, s(x, ID.temporaleR, ID.temporaleL), ID.sphenoidale],
    klinik: 'Verbunden über Pfeilnaht (Sutura sagittalis, mit dem Gegenseiten-Scheitelbein), Kranznaht (Stirnbein) und Lambdanaht (Hinterhauptbein). An der Innenseite verlaufen Äste der A. meningea media; Frakturen in diesem Bereich können ein epidurales Hämatom verursachen.',
    pflege: 'Nach Schädelverletzung Bewusstseinslage und Pupillen engmaschig beobachten (z. B. mit der Glasgow Coma Scale) und Veränderungen sofort melden.',
    krankheitsbilder: ['Schädelfraktur', 'Epidurales Hämatom'],
    herkunft: 'lat. paries ‚Wand‘ – bildet die Seitenwand des Schädels',
    meta: meta()
  }),
  {
    ...hirn, id: ID.occipitale, de: 'Hinterhauptbein', la: 'Os occipitale', en: 'occipital bone',
    synonyms: { de: ['Hinterhauptsbein'], la: ['Occipitale'] },
    lage: 'Hinterer und unterer Teil des Hirnschädels; umschließt das große Hinterhauptsloch (Foramen magnum).',
    funktion: 'Schützt Kleinhirn und Hirnstamm; durch das Foramen magnum tritt das verlängerte Mark (Medulla oblongata) in den Wirbelkanal über. Über die Hinterhauptkondylen gelenkig mit dem Atlas verbunden (oberes Kopfgelenk, Nickbewegung).',
    nachbarn: [ID.parietaleR, ID.parietaleL, ID.temporaleR, ID.temporaleL, ID.sphenoidale, ID.atlas],
    klinik: 'Bei erhöhtem Hirndruck können Anteile des Kleinhirns in das Foramen magnum gepresst werden (Einklemmung) – lebensbedrohlich.',
    pflege: 'Der Hinterkopf ist in Rückenlage eine Prädilektionsstelle für Dekubitus, besonders bei Säuglingen und immobilen Menschen; Druckentlastung und regelmäßige Hautinspektion.',
    krankheitsbilder: ['Dekubitus am Hinterkopf', 'Schädelbasisfraktur'],
    herkunft: 'lat. occiput ‚Hinterhaupt‘',
    meta: meta('dnqpDekubitus')
  },
  ...pair(ID.temporaleR, ID.temporaleL, {
    ...hirn, de: 'Schläfenbein', la: 'Os temporale', en: (x) => `${x} temporal bone`,
    synonyms: { de: [], la: ['Temporale'] },
    lage: 'Paarig, seitlich und an der Schädelbasis; Teile: Schuppe (Pars squamosa), Felsenbein (Pars petrosa) mit Warzenfortsatz (Processus mastoideus), Pars tympanica.',
    funktion: 'Beherbergt im Felsenbein Mittel- und Innenohr (Hör- und Gleichgewichtsorgan); bildet mit der Gelenkgrube (Fossa mandibularis) das Kiefergelenk mit dem Unterkiefer; trägt den Jochfortsatz für den Jochbogen.',
    nachbarn: (x) => [s(x, ID.parietaleR, ID.parietaleL), ID.occipitale, ID.sphenoidale, s(x, ID.zygomaticumR, ID.zygomaticumL), ID.mandibula],
    klinik: 'Entzündungen des Mittelohrs können auf die luftgefüllten Zellen des Warzenfortsatzes übergreifen (Mastoiditis). Bei Felsenbeinfraktur kann Blut oder Liquor aus dem Ohr austreten.',
    pflege: 'Nach Kopfverletzung auf Flüssigkeitsaustritt aus Ohr oder Nase achten und diesen ärztlich melden.',
    krankheitsbilder: ['Otitis media', 'Mastoiditis', 'Felsenbeinfraktur'],
    herkunft: 'lat. tempora ‚Schläfen‘',
    meta: meta()
  }),
  {
    ...hirn, id: ID.sphenoidale, de: 'Keilbein', la: 'Os sphenoidale', en: 'sphenoid bone',
    synonyms: { de: ['Wespenbein'], la: ['Sphenoidale', 'Os sphenoides'] },
    lage: 'Unpaarer Knochen in der Mitte der Schädelbasis, keilförmig zwischen Stirn-, Schläfen- und Hinterhauptbein; Teile: Körper, große und kleine Flügel, Flügelfortsätze.',
    funktion: 'Zentraler Baustein der Schädelbasis; der Keilbeinkörper trägt den Türkensattel (Sella turcica) mit der Hirnanhangsdrüse (Hypophyse) und enthält die Keilbeinhöhle (Sinus sphenoidalis). Zahlreiche Öffnungen für Hirnnerven und Gefäße (z. B. Canalis opticus).',
    nachbarn: [ID.frontale, ID.parietaleR, ID.parietaleL, ID.temporaleR, ID.temporaleL, ID.occipitale, ID.ethmoidale, ID.vomer, ID.palatinumR, ID.palatinumL, ID.zygomaticumR, ID.zygomaticumL],
    klinik: 'Hypophysentumoren werden häufig durch die Keilbeinhöhle (transsphenoidal) operiert. Beteiligung bei Schädelbasisfrakturen.',
    krankheitsbilder: ['Schädelbasisfraktur', 'Hypophysenadenom'],
    herkunft: 'griech. sphēn ‚Keil‘',
    meta: meta()
  },
  {
    ...hirn, id: ID.ethmoidale, de: 'Siebbein', la: 'Os ethmoidale', en: 'ethmoid',
    synonyms: { de: [], la: ['Ethmoidale', 'Os ethmoides'] },
    lage: 'Unpaar, zwischen den Augenhöhlen und oberhalb der Nasenhöhle; Teile: Siebplatte (Lamina cribrosa), senkrechte Platte, Siebbeinlabyrinth.',
    funktion: 'Bildet Teile der Nasenscheidewand, der seitlichen Nasenwand (obere und mittlere Nasenmuschel) und der inneren Orbitawand. Durch die Siebplatte ziehen die Riechfäden (Fila olfactoria). Die Siebbeinzellen gehören zu den Nasennebenhöhlen.',
    nachbarn: [ID.frontale, ID.sphenoidale, ID.nasaleR, ID.nasaleL, ID.maxillaR, ID.maxillaL, ID.lacrimaleR, ID.lacrimaleL, ID.palatinumR, ID.palatinumL, ID.vomer],
    klinik: 'Frakturen der Siebplatte (frontobasale Fraktur) können zu Liquorfluss aus der Nase (Rhinoliquorrhoe) und Riechstörungen führen.',
    pflege: 'Bei Verdacht auf Schädelbasisfraktur keine Sonden oder Absaugkatheter über die Nase einführen; Flüssigkeitsaustritt aus der Nase beobachten und melden.',
    krankheitsbilder: ['Sinusitis ethmoidalis', 'Frontobasale Fraktur'],
    herkunft: 'griech. ēthmos ‚Sieb‘',
    meta: meta()
  },
  ...pair(ID.zygomaticumR, ID.zygomaticumL, {
    ...gesicht, de: 'Jochbein', la: 'Os zygomaticum', en: (x) => `${x} zygomatic bone`,
    synonyms: { de: ['Wangenbein'], la: ['Zygomaticum'] },
    lage: 'Paarig, seitlich im Gesicht unterhalb und seitlich der Augenhöhle; bildet die Wangenprominenz.',
    funktion: 'Formt Wange und seitlichen/unteren Orbitarand; bildet mit dem Jochfortsatz des Schläfenbeins den Jochbogen (Arcus zygomaticus), Ursprung des Kaumuskels M. masseter.',
    nachbarn: (x) => [ID.frontale, s(x, ID.temporaleR, ID.temporaleL), s(x, ID.maxillaR, ID.maxillaL), ID.sphenoidale],
    klinik: 'Jochbein- und Jochbogenfrakturen entstehen typischerweise durch seitliche Gewalt (Schlag, Sturz).',
    krankheitsbilder: ['Jochbeinfraktur'],
    herkunft: 'griech. zygon ‚Joch‘',
    meta: meta()
  }),
  ...pair(ID.maxillaR, ID.maxillaL, {
    ...gesicht, de: 'Oberkiefer', la: 'Maxilla', en: (x) => `${x} maxilla`,
    synonyms: { de: ['Oberkieferknochen'], la: [] },
    lage: 'Paarig, Mittelgesicht; zwischen Augenhöhle, Nasenhöhle und Mundhöhle.',
    funktion: 'Trägt die Zähne des Oberkiefers (Processus alveolaris), bildet den größten Teil des harten Gaumens, den Boden der Augenhöhle und Teile der seitlichen Nasenwand; enthält die Kieferhöhle (Sinus maxillaris), die größte Nasennebenhöhle.',
    nachbarn: (x) => [o(x, ID.maxillaR, ID.maxillaL), ID.frontale, s(x, ID.nasaleR, ID.nasaleL), s(x, ID.lacrimaleR, ID.lacrimaleL), ID.ethmoidale, s(x, ID.zygomaticumR, ID.zygomaticumL), s(x, ID.palatinumR, ID.palatinumL), ID.vomer],
    klinik: 'Entzündung der Kieferhöhle (Sinusitis maxillaris); Mittelgesichtsfrakturen werden nach Le Fort eingeteilt. Unvollständige Verschmelzung in der Entwicklung führt zu Lippen-Kiefer-Gaumen-Spalten.',
    pflege: 'Regelmäßige Mund- und Zahnpflege sowie Kontrolle von Zahnprothesen (Sitz, Druckstellen).',
    krankheitsbilder: ['Sinusitis maxillaris', 'Mittelgesichtsfraktur (Le Fort)', 'Lippen-Kiefer-Gaumen-Spalte'],
    herkunft: 'lat. maxilla ‚Kinnbacke, Kiefer‘',
    meta: meta()
  }),
  ...pair(ID.nasaleR, ID.nasaleL, {
    ...gesicht, de: 'Nasenbein', la: 'Os nasale', en: (x) => `${x} nasal bone`,
    synonyms: { de: ['Nasenknochen'], la: ['Nasale'] },
    lage: 'Paarig, kleine längliche Knochen; bilden zusammen den knöchernen Nasenrücken unterhalb des Stirnbeins.',
    funktion: 'Knöcherne Stütze des oberen Nasenrückens; nach unten schließt der Nasenknorpel an.',
    nachbarn: (x) => [o(x, ID.nasaleR, ID.nasaleL), ID.frontale, s(x, ID.maxillaR, ID.maxillaL), ID.ethmoidale],
    klinik: 'Die Nasenbeinfraktur ist eine der häufigsten Gesichtsfrakturen; Begleitverletzungen (z. B. Septumhämatom) müssen ausgeschlossen werden.',
    krankheitsbilder: ['Nasenbeinfraktur'],
    herkunft: 'lat. nasus ‚Nase‘',
    meta: meta()
  }),
  ...pair(ID.lacrimaleR, ID.lacrimaleL, {
    ...gesicht, de: 'Tränenbein', la: 'Os lacrimale', en: (x) => `${x} lacrimal bone`,
    synonyms: { de: [], la: ['Lacrimale'] },
    lage: 'Paarig, kleinster Gesichtsknochen; vorne in der inneren (medialen) Wand der Augenhöhle.',
    funktion: 'Bildet mit dem Oberkiefer die Grube für den Tränensack (Fossa sacci lacrimalis), von der der Tränen-Nasen-Gang (Ductus nasolacrimalis) zur Nasenhöhle zieht.',
    nachbarn: (x) => [ID.frontale, s(x, ID.maxillaR, ID.maxillaL), ID.ethmoidale],
    klinik: 'Abflussstörungen der Tränenwege führen zu Tränenträufeln (Epiphora) und können eine Tränensackentzündung (Dakryozystitis) begünstigen.',
    krankheitsbilder: ['Dakryozystitis'],
    herkunft: 'lat. lacrima ‚Träne‘',
    meta: meta()
  }),
  ...pair(ID.palatinumR, ID.palatinumL, {
    ...gesicht, de: 'Gaumenbein', la: 'Os palatinum', en: (x) => `${x} palatine bone`,
    synonyms: { de: [], la: ['Palatinum'] },
    lage: 'Paarig, L-förmig; hinter dem Oberkiefer zwischen Mund- und Nasenhöhle.',
    funktion: 'Bildet mit seiner horizontalen Platte den hinteren Teil des harten Gaumens, mit der senkrechten Platte einen Teil der seitlichen Nasenwand; kleiner Anteil am Boden der Augenhöhle.',
    nachbarn: (x) => [o(x, ID.palatinumR, ID.palatinumL), s(x, ID.maxillaR, ID.maxillaL), ID.sphenoidale, ID.vomer, ID.ethmoidale],
    klinik: 'Bei Gaumenspalten ist der Verschluss des harten Gaumens zwischen Mund- und Nasenhöhle unvollständig.',
    pflege: 'Säuglinge mit Gaumenspalte benötigen besondere Unterstützung bei der Nahrungsaufnahme (Aspirationsgefahr, angepasste Trinkhilfen).',
    krankheitsbilder: ['Lippen-Kiefer-Gaumen-Spalte'],
    herkunft: 'lat. palatum ‚Gaumen‘',
    meta: meta()
  }),
  {
    ...gesicht, id: ID.vomer, de: 'Pflugscharbein', la: 'Vomer', en: 'vomer',
    synonyms: { de: [], la: [] },
    lage: 'Unpaarer, dünner Knochen in der Mittellinie der Nasenhöhle.',
    funktion: 'Bildet den hinteren und unteren Teil der knöchernen Nasenscheidewand (Septum nasi).',
    nachbarn: [ID.sphenoidale, ID.ethmoidale, ID.maxillaR, ID.maxillaL, ID.palatinumR, ID.palatinumL],
    klinik: 'Teil der Nasenscheidewand; Abweichungen der Scheidewand (Septumdeviation) können die Nasenatmung behindern.',
    krankheitsbilder: ['Septumdeviation'],
    herkunft: 'lat. vomer ‚Pflugschar‘',
    meta: meta()
  },
  {
    ...gesicht, id: ID.mandibula, de: 'Unterkiefer', la: 'Mandibula', en: 'mandible',
    synonyms: { de: ['Unterkieferknochen'], la: [] },
    lage: 'Unpaar, unterer Gesichtsschädel; Körper (Corpus) mit Zahnfächern und zwei aufsteigende Äste (Rami) mit Gelenkfortsatz und Muskelfortsatz.',
    funktion: 'Einziger frei beweglicher Schädelknochen; trägt die Zähne des Unterkiefers und bildet mit dem Schläfenbein das Kiefergelenk (Kauen, Sprechen).',
    nachbarn: [ID.temporaleR, ID.temporaleL],
    klinik: 'Unterkieferfrakturen (häufig im Bereich Kieferwinkel oder Gelenkfortsatz) und Kiefergelenkluxation (Mund lässt sich nicht mehr schließen).',
    pflege: 'Beim Esmarch-Handgriff wird der Unterkiefer nach vorn gezogen, damit der Zungengrund die Atemwege freigibt. Mund- und Zahnprothesenpflege gehören zur täglichen Körperpflege.',
    krankheitsbilder: ['Unterkieferfraktur', 'Kiefergelenkluxation'],
    herkunft: 'lat. mandere ‚kauen‘',
    meta: meta()
  }
]
