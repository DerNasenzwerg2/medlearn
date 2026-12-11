import type { Wirkstoff } from '../types'
import { Q, wMeta } from '../quellen'

const ALLERGIE = 'Vor der ersten Gabe nach Allergien fragen und die Antwort dokumentieren'
const ABSTAND = 'Gleichmäßige Zeitabstände einhalten, damit der Wirkspiegel nicht abfällt; Therapiedauer wie angeordnet'

export const ANTIBIOTIKA: Wirkstoff[] = [
  {
    id: 'amoxicillin', name: 'Amoxicillin', gruppe: 'antibiotika', untergruppe: 'Aminopenicillin (β-Laktam-Antibiotikum)',
    mechanismus: 'Hemmt den Aufbau der bakteriellen Zellwand (Hemmung der Transpeptidasen); wirkt bakterizid auf sich teilende Bakterien. Wird durch β-Laktamasen abgebaut, daher oft kombiniert mit Clavulansäure.',
    indikationen: ['Infektionen der Atemwege und im HNO-Bereich', 'Harnwegsinfektionen', 'Teil der Eradikationstherapie von Helicobacter pylori'],
    kontraindikationen: ['Penicillinallergie (Kreuzallergie mit anderen β-Laktamen möglich)', 'Infektiöse Mononukleose (häufig Hautausschlag)'],
    nebenwirkungen: ['Durchfall, Übelkeit', 'Hautausschlag, allergische Reaktionen bis zur Anaphylaxie', 'Clostridioides-difficile-assoziierte Kolitis'],
    wechselwirkungen: ['Methotrexat: verminderte Ausscheidung, erhöhte Toxizität', 'Allopurinol: häufiger Hautausschläge', 'Vitamin-K-Antagonisten: INR-Schwankungen möglich'],
    applikation: ['p.o.', 'i.v.'],
    beobachtung: ['Allergiezeichen: Hautausschlag, Juckreiz, Atemnot, Kreislaufreaktion', 'Stuhlgang: anhaltender, wässriger Durchfall kann auf eine C.-difficile-Infektion hinweisen', 'Infektzeichen im Verlauf (Temperatur, Entzündungswerte nach Anordnung)'],
    verabreichung: [ALLERGIE, ABSTAND],
    meta: wMeta()
  },
  {
    id: 'piperacillin-tazobactam', name: 'Piperacillin/Tazobactam', gruppe: 'antibiotika', untergruppe: 'Acylaminopenicillin mit β-Laktamase-Hemmer',
    mechanismus: 'Piperacillin hemmt die Zellwandsynthese; Tazobactam schützt es vor dem Abbau durch viele β-Laktamasen. Breites Wirkspektrum einschließlich Pseudomonas aeruginosa.',
    indikationen: ['Schwere, oft im Krankenhaus erworbene Infektionen (z. B. Pneumonie)', 'Komplizierte Infektionen im Bauchraum, der Harnwege und der Haut', 'Infektionen bei neutropenischen Patienten (nach Anordnung)'],
    kontraindikationen: ['Allergie gegen Penicilline oder andere β-Laktam-Antibiotika'],
    nebenwirkungen: ['Durchfall, C.-difficile-Kolitis', 'Allergische Reaktionen', 'Hypokaliämie', 'Blutbildveränderungen (z. B. Thrombozytopenie)'],
    wechselwirkungen: ['Vancomycin: erhöhtes Risiko für Nierenschädigung beschrieben', 'Methotrexat: verminderte Ausscheidung', 'Aminoglykoside nicht in derselben Lösung mischen (gegenseitige Inaktivierung)'],
    applikation: ['i.v.'],
    beobachtung: ['Allergiezeichen, besonders bei der ersten Gabe', 'Stuhlgang, Elektrolyte und Nierenwerte nach Anordnung', 'Venenzugang (Phlebitiszeichen)'],
    verabreichung: [ALLERGIE, 'Zubereitung und Haltbarkeit der Lösung nach Fachinformation; nicht mit Aminoglykosiden mischen', ABSTAND],
    meta: wMeta()
  },
  {
    id: 'cefuroxim', name: 'Cefuroxim', gruppe: 'antibiotika', untergruppe: 'Cephalosporin der 2. Generation',
    mechanismus: 'β-Laktam-Antibiotikum; hemmt die Zellwandsynthese und wirkt bakterizid.',
    indikationen: ['Infektionen der Atemwege, der Harnwege, der Haut und Weichteile', 'Perioperative Infektionsprophylaxe'],
    kontraindikationen: ['Allergie gegen Cephalosporine', 'Schwere Sofortreaktion (z. B. Anaphylaxie) auf andere β-Laktam-Antibiotika'],
    nebenwirkungen: ['Durchfall, C.-difficile-Kolitis', 'Allergische Reaktionen', 'Anstieg der Leberwerte', 'Pilzinfektionen (z. B. Soor)'],
    wechselwirkungen: ['Vitamin-K-Antagonisten: INR-Anstieg möglich', 'Mittel, die die Magensäure senken, können die Aufnahme der Tablettenform verringern'],
    applikation: ['p.o.', 'i.v.', 'i.m.'],
    beobachtung: ['Allergiezeichen', 'Stuhlgang', 'Infektzeichen im Verlauf'],
    verabreichung: [ALLERGIE, 'Tabletten (Cefuroximaxetil) werden mit einer Mahlzeit besser aufgenommen', ABSTAND],
    meta: wMeta()
  },
  {
    id: 'ceftriaxon', name: 'Ceftriaxon', gruppe: 'antibiotika', untergruppe: 'Cephalosporin der 3. Generation',
    mechanismus: 'β-Laktam-Antibiotikum mit breitem Spektrum im gramnegativen Bereich; hemmt die Zellwandsynthese. Lange Halbwertszeit, gute Liquorgängigkeit bei entzündeten Hirnhäuten.',
    indikationen: ['Pneumonie, Sepsis', 'Bakterielle Meningitis', 'Neuroborreliose', 'Gonorrhö'],
    kontraindikationen: ['Allergie gegen Cephalosporine bzw. schwere Sofortreaktion auf β-Laktame', 'Frühgeborene und Neugeborene mit Hyperbilirubinämie', 'Neugeborene, die calciumhaltige Infusionen erhalten (Gefahr von Ablagerungen)'],
    nebenwirkungen: ['Durchfall, C.-difficile-Kolitis', 'Allergische Reaktionen', 'Ablagerungen in der Gallenblase (Gallenblasen-„Sludge“), meist reversibel', 'Blutbildveränderungen'],
    wechselwirkungen: ['Calciumhaltige Lösungen: Ausfällung von Ceftriaxon-Calcium – nicht mischen und nicht gleichzeitig über denselben Zugang geben'],
    applikation: ['i.v.', 'i.m.'],
    beobachtung: ['Allergiezeichen', 'Oberbauchbeschwerden', 'Stuhlgang', 'Infektzeichen im Verlauf'],
    verabreichung: [ALLERGIE, 'Nicht mit calciumhaltigen Lösungen (z. B. Ringer-Lösung) mischen; Leitung vorher und nachher spülen', 'Lösung für i.m.-Gabe enthält teils Lidocain – niemals i.v. geben'],
    meta: wMeta()
  },
  {
    id: 'ciprofloxacin', name: 'Ciprofloxacin', gruppe: 'antibiotika', untergruppe: 'Fluorchinolon (Gyrasehemmer)',
    mechanismus: 'Hemmt bakterielle Topoisomerasen (DNA-Gyrase, Topoisomerase IV) und damit die DNA-Replikation; bakterizid.',
    indikationen: ['Schwere Infektionen durch gramnegative Erreger (z. B. Pseudomonas), komplizierte Harnwegsinfektionen', 'Wegen möglicher schwerer Nebenwirkungen nur, wenn andere Antibiotika nicht geeignet sind'],
    kontraindikationen: ['Überempfindlichkeit gegen Chinolone', 'Gleichzeitige Gabe von Tizanidin', 'Kinder, Jugendliche, Schwangere und Stillende nur nach strenger Abwägung'],
    nebenwirkungen: ['Sehnenentzündung und Sehnenriss (v. a. Achillessehne), auch Wochen nach Ende der Einnahme', 'Periphere Neuropathie, Verwirrtheit, Krampfanfälle', 'QT-Verlängerung', 'Aortenaneurysma und -dissektion (selten)', 'Lichtempfindlichkeit, Durchfall'],
    wechselwirkungen: ['Mehrwertige Kationen (Calcium, Magnesium, Eisen, Aluminium, Milchprodukte): verminderte Aufnahme', 'Theophyllin: Spiegelanstieg', 'Glukokortikoide: erhöhtes Risiko für Sehnenschäden', 'Andere QT-verlängernde Arzneimittel'],
    applikation: ['p.o.', 'i.v.'],
    beobachtung: ['Sehnenschmerzen und Schwellungen – Belastung vermeiden und sofort melden', 'Verwirrtheit, Unruhe (besonders bei älteren Menschen)', 'Kribbeln, Taubheitsgefühl', 'Haut bei Sonnenexposition'],
    verabreichung: ['Zeitlichen Abstand zu Milchprodukten, Calcium-, Magnesium- und Eisenpräparaten einhalten (Fachinformation)', ALLERGIE],
    meta: wMeta(Q.bfarmRhb)
  },
  {
    id: 'clarithromycin', name: 'Clarithromycin', gruppe: 'antibiotika', untergruppe: 'Makrolid',
    mechanismus: 'Hemmt die bakterielle Proteinbiosynthese an der 50S-Untereinheit der Ribosomen; überwiegend bakteriostatisch. Wirkt auch gegen „atypische“ Erreger (z. B. Mykoplasmen).',
    indikationen: ['Atemwegsinfektionen, besonders bei atypischen Erregern', 'Haut- und Weichteilinfektionen', 'Teil der Eradikationstherapie von Helicobacter pylori'],
    kontraindikationen: ['QT-Verlängerung oder ventrikuläre Herzrhythmusstörungen', 'Hypokaliämie', 'Gleichzeitige Gabe bestimmter Statine (Simvastatin, Lovastatin), Ergotamin u. a. (siehe Fachinformation)'],
    nebenwirkungen: ['Übelkeit, Durchfall, Bauchschmerzen', 'Geschmacksstörungen', 'QT-Verlängerung', 'Leberwerterhöhung'],
    wechselwirkungen: ['Starker Hemmstoff von CYP3A4: Spiegelanstieg vieler Arzneimittel (z. B. Statine → Muskelschäden, Fentanyl, Midazolam, Immunsuppressiva)', 'Digoxin: Spiegelanstieg', 'QT-verlängernde Arzneimittel'],
    applikation: ['p.o.', 'i.v.'],
    beobachtung: ['Magen-Darm-Beschwerden', 'Herzrhythmus bei Risikopatienten', 'Muskelschmerzen bei gleichzeitiger Statineinnahme'],
    verabreichung: [ALLERGIE, 'Medikationsplan auf Wechselwirkungen prüfen lassen (viele relevante Kombinationen)', ABSTAND],
    meta: wMeta()
  },
  {
    id: 'vancomycin', name: 'Vancomycin', gruppe: 'antibiotika', untergruppe: 'Glykopeptid-Antibiotikum',
    mechanismus: 'Hemmt die Zellwandsynthese grampositiver Bakterien. Wird bei oraler Gabe praktisch nicht aufgenommen und wirkt dann nur im Darm.',
    indikationen: ['Schwere Infektionen durch grampositive Erreger, z. B. MRSA (i.v.)', 'Clostridioides-difficile-Infektion (oral)'],
    kontraindikationen: ['Überempfindlichkeit gegen Vancomycin'],
    nebenwirkungen: ['Nierenschädigung', 'Hörschädigung (Ototoxizität)', '„Red-Man-Syndrom“ bei zu schneller Infusion: Hautrötung an Oberkörper und Hals, Juckreiz, Blutdruckabfall', 'Venenreizung (Thrombophlebitis)'],
    wechselwirkungen: ['Andere nieren- oder ohrschädigende Arzneimittel (z. B. Aminoglykoside, Schleifendiuretika): Risiko steigt', 'Piperacillin/Tazobactam: erhöhtes Risiko einer Nierenschädigung beschrieben'],
    applikation: ['i.v.', 'p.o.'],
    beobachtung: ['Hautrötung, Juckreiz und Blutdruck während der Infusion', 'Ausscheidung und Nierenwerte', 'Hörvermögen, Ohrgeräusche', 'Punktionsstelle des Venenzugangs'],
    verabreichung: ['Langsam als Infusion – nie als Bolus', 'Blutspiegel (meist Talspiegel) werden nach Anordnung bestimmt: Blutentnahme zeitgerecht vor der nächsten Gabe und Uhrzeit dokumentieren'],
    meta: wMeta()
  }
]

