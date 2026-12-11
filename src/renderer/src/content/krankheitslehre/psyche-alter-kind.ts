import type { Krankheit } from './types'
import { meta } from './quellen'
import { OR } from '../anatomie/organs'

const KEIN_GEHIRN = 'Das Gehirn ist im 3D-Atlas (BodyParts3D-Auswahl dieser App) nicht enthalten.'

export const PSYCHIATRIE: Krankheit[] = [
  {
    id: 'depression',
    name: 'Unipolare Depression',
    synonyme: ['Depression', 'depressive Episode', 'Major Depression', 'rezidivierende depressive Störung', 'Suizidalität'],
    fachbereich: 'psychiatrie',
    icd: 'F32, F33',
    kurz: 'Häufige psychische Erkrankung mit gedrückter Stimmung, Interessenverlust und Antriebsminderung über mindestens zwei Wochen.',
    definition: [
      'Affektive Störung mit über mindestens zwei Wochen anhaltender gedrückter Stimmung, Interessen- oder Freudverlust und Antriebsmangel (Hauptsymptome nach ICD-10) sowie weiteren Zusatzsymptomen.',
      'Schweregrad leicht, mittelgradig oder schwer – je nach Anzahl und Ausprägung der Symptome. Unipolar heißt: ohne manische Phasen.'
    ],
    aetiologie: [
      'Multifaktoriell: genetische Veranlagung, neurobiologische Veränderungen (u. a. Neurotransmitter, Stresshormonachse)',
      'Psychosoziale Belastungen: Verluste, Trennung, Arbeitslosigkeit, Einsamkeit, chronischer Stress, Traumata',
      'Körperliche Erkrankungen (z. B. Schlaganfall, Herzinfarkt, Hypothyreose, Krebs) und Medikamente'
    ],
    pathophysiologie: [
      'Nach dem Vulnerabilitäts-Stress-Modell trifft eine erhöhte Anfälligkeit auf Belastungen. Beteiligt sind Veränderungen der Botenstoffsysteme (Serotonin, Noradrenalin, Dopamin) und eine dauerhaft aktivierte Stresshormonachse.',
      'Typisch ist ein negatives Denkmuster über sich selbst, die Welt und die Zukunft, das sich selbst verstärkt.'
    ],
    risikofaktoren: [
      'Frühere depressive Episoden, familiäre Belastung',
      'Weibliches Geschlecht',
      'Chronische körperliche Erkrankungen, Schmerzen',
      'Soziale Isolation, belastende Lebensereignisse, Substanzkonsum'
    ],
    symptome: [
      'Hauptsymptome: gedrückte Stimmung, Interessen- und Freudverlust, Antriebsmangel und erhöhte Ermüdbarkeit',
      'Zusatzsymptome: verminderte Konzentration, vermindertes Selbstwertgefühl, Schuldgefühle, negative Zukunftsperspektive, Schlafstörungen, Appetitminderung, Suizidgedanken oder -handlungen',
      'Körperliche Beschwerden: Schmerzen, Druckgefühl, Verdauungsprobleme („larvierte Depression“)',
      'Bei älteren Menschen oft Rückzug, Klagen über Gedächtnis – Abgrenzung zur Demenz nötig'
    ],
    diagnostik: [
      'Klinisches Gespräch, Erfassung von Haupt- und Zusatzsymptomen',
      'Screening-Fragen (z. B. zwei Fragen nach Niedergeschlagenheit und Interessenverlust), Fragebögen (z. B. PHQ-9)',
      'Suizidalität immer aktiv und direkt erfragen',
      'Körperliche Ursachen ausschließen (z. B. Schilddrüse, Blutbild)'
    ],
    differenzialdiagnosen: [
      'Bipolare Störung (frühere manische Phasen erfragen)',
      'Anpassungsstörung, Trauerreaktion',
      'Demenz, Hypothyreose, Medikamentennebenwirkung',
      'Angststörung, Suchterkrankung'
    ],
    therapie: [
      'Psychotherapie (z. B. kognitive Verhaltenstherapie)',
      'Antidepressiva, besonders bei mittelgradiger und schwerer Depression – Auswahl und Anpassung ärztlich',
      'Weitere Verfahren: Bewegung, Lichttherapie (saisonal), Elektrokonvulsionstherapie bei schweren therapieresistenten Verläufen',
      'Psychoedukation, Einbeziehen von Angehörigen, Rückfallprophylaxe',
      'Bei akuter Suizidalität Schutz und ggf. stationäre Behandlung'
    ],
    pflege: [
      'Beziehung gestalten: Zeit, Verlässlichkeit, Empathie; Gefühle ernst nehmen, keine Durchhalteparolen („Reiß dich zusammen“)',
      'Suizidalität direkt ansprechen – das erhöht das Risiko nicht; Beobachtungen dokumentieren und weitergeben',
      'Tagesstruktur geben, kleine erreichbare Ziele, Aktivitäten fördern ohne zu überfordern',
      'Schlaf, Ernährung, Gewicht, Flüssigkeit, Ausscheidung beobachten',
      'Medikamenteneinnahme begleiten; Wirkungseintritt nach Wochen erklären',
      'Antriebssteigerung vor Stimmungsaufhellung beachten (Suizidrisiko zu Therapiebeginn)'
    ],
    komplikationen: [
      'Suizid',
      'Chronifizierung, Rückfälle',
      'Sozialer Rückzug, Arbeitsunfähigkeit',
      'Verschlechterung körperlicher Erkrankungen, Substanzmissbrauch'
    ],
    warnzeichen: [
      'Konkrete Suizidgedanken, Pläne, Abschiedsbriefe, Verschenken von Besitz – sofort handeln, nicht allein lassen, Arzt informieren',
      'Plötzliche Ruhe und Gelassenheit nach schwerer Krise („Ruhe vor dem Sturm“)',
      'Nahrungs- und Flüssigkeitsverweigerung, Stupor',
      'Wahnhafte Schuld- oder Verarmungsideen'
    ],
    pruefung: [
      'Drei Hauptsymptome und Zeitkriterium (mindestens zwei Wochen)',
      'Suizidalität aktiv ansprechen',
      'Antrieb steigt vor der Stimmung – erhöhtes Suizidrisiko zu Therapiebeginn',
      'Pseudodemenz bei älteren Menschen',
      'Keine Appelle wie „Reiß dich zusammen“'
    ],
    aktualitaet: 'Grundlage: NVL Unipolare Depression, 3. Auflage 2022; Diagnostik nach ICD-10-GM (ICD-11 tritt in Deutschland schrittweise in Kraft). Stand Dezember 2026.',
    atlas: [],
    atlasHinweis: KEIN_GEHIRN,
    fragen: [
      {
        frage: 'Welche drei Hauptsymptome kennzeichnen nach ICD-10 eine depressive Episode?',
        optionen: ['Wahn, Halluzinationen, Denkstörung', 'Gedrückte Stimmung, Interessenverlust, Antriebsmangel', 'Angst, Zwang, Panik', 'Euphorie, Ideenflucht, Schlaflosigkeit'],
        richtig: 1,
        erklaerung: 'Mindestens zwei dieser drei Hauptsymptome müssen über mindestens zwei Wochen bestehen.'
      },
      {
        frage: 'Wie gehen Pflegende mit möglicher Suizidalität um?',
        optionen: ['Das Thema meiden, um niemanden auf Ideen zu bringen', 'Suizidgedanken direkt und offen ansprechen', 'Nur dem Angehörigen davon erzählen', 'Abwarten, bis die Patientin es selbst anspricht'],
        richtig: 1,
        erklaerung: 'Offenes Nachfragen entlastet und erhöht das Risiko nicht. Hinweise müssen dokumentiert und weitergegeben werden.'
      },
      {
        frage: 'Warum ist zu Beginn einer antidepressiven Behandlung besondere Aufmerksamkeit nötig?',
        optionen: ['Weil der Blutdruck stark steigt', 'Weil der Antrieb oft vor der Stimmung zurückkehrt', 'Weil sofort eine Manie entsteht', 'Weil Antidepressiva abhängig machen'],
        richtig: 1,
        erklaerung: 'Wer noch hoffnungslos ist, aber wieder mehr Antrieb hat, kann Suizidgedanken eher umsetzen.'
      },
      {
        frage: 'Welche Aussage ist für Menschen mit Depression hilfreich?',
        optionen: ['„Reiß dich zusammen.“', '„Anderen geht es viel schlechter.“', '„Ich sehe, dass es Ihnen gerade sehr schwerfällt. Ich bin da.“', '„Fahren Sie doch einfach in den Urlaub.“'],
        richtig: 2,
        erklaerung: 'Empathie und Verlässlichkeit helfen. Appelle und Vergleiche verstärken Schuldgefühle.'
      }
    ],
    meta: meta('nvlDepression', 'psych', 'thiemesPflege')
  },
  {
    id: 'schizophrenie',
    name: 'Schizophrenie',
    synonyme: ['Psychose', 'schizophrene Psychose', 'paranoide Schizophrenie', 'Wahn', 'Halluzinationen'],
    fachbereich: 'psychiatrie',
    icd: 'F20',
    kurz: 'Psychische Erkrankung mit Störungen von Denken, Wahrnehmung, Ich-Erleben und Affekt – meist Beginn im jungen Erwachsenenalter.',
    definition: [
      'Schwere psychische Erkrankung mit charakteristischen Störungen des Denkens, der Wahrnehmung, des Ich-Erlebens, des Affekts und des Antriebs. Das Bewusstsein und die intellektuellen Fähigkeiten sind in der Regel nicht beeinträchtigt.',
      'Verlauf oft in akuten psychotischen Episoden; teils Rückbildung, teils bleibende Einschränkungen (Residuum).'
    ],
    aetiologie: [
      'Multifaktoriell nach dem Vulnerabilitäts-Stress-Modell',
      'Genetische Veranlagung, Störungen der Hirnentwicklung',
      'Auslöser: psychosozialer Stress, Cannabis und andere Drogen'
    ],
    pathophysiologie: [
      'Diskutiert wird eine Störung der Botenstoffsysteme: ein Überschuss an Dopaminwirkung im mesolimbischen System wird mit Positivsymptomen in Verbindung gebracht, ein Mangel im präfrontalen Kortex mit Negativsymptomen. Auch Glutamat ist beteiligt.'
    ],
    risikofaktoren: [
      'Familiäre Belastung',
      'Cannabiskonsum, besonders im Jugendalter',
      'Komplikationen in Schwangerschaft und Geburt',
      'Migration, Urbanität, soziale Belastungen'
    ],
    symptome: [
      'Positivsymptome: Wahn (z. B. Verfolgungswahn), Halluzinationen (v. a. kommentierende oder dialogische Stimmen), Ich-Störungen (Gedankeneingebung, -entzug, -ausbreitung), formale Denkstörungen',
      'Negativsymptome: Affektverflachung, Antriebsarmut, sozialer Rückzug, Sprachverarmung, Freudlosigkeit',
      'Kognitive Störungen: Aufmerksamkeit, Gedächtnis, Planung',
      'Katatone Symptome (selten): Haltungsstereotypien, Stupor, Erregung'
    ],
    diagnostik: [
      'Psychopathologischer Befund im Gespräch, Fremdanamnese',
      'Ausschluss organischer Ursachen: Labor, Drogenscreening, Bildgebung (MRT), ggf. EEG und Liquor',
      'Diagnose nach ICD-Kriterien (Symptome über mindestens einen Monat)'
    ],
    differenzialdiagnosen: [
      'Drogeninduzierte Psychose',
      'Organische Psychosen (z. B. Enzephalitis, Tumor, Delir)',
      'Bipolare Störung, schwere Depression mit psychotischen Symptomen',
      'Schizoaffektive Störung, wahnhafte Störung'
    ],
    therapie: [
      'Antipsychotika in der Akut- und Langzeitbehandlung (oral oder als Depotform) – Auswahl ärztlich, unter Beachtung der Nebenwirkungen',
      'Psychotherapie (kognitive Verhaltenstherapie), Psychoedukation, Familieninterventionen',
      'Soziotherapie, Ergotherapie, Arbeits- und Wohnunterstützung',
      'Krisenintervention, ggf. stationäre Behandlung'
    ],
    pflege: [
      'Ruhige, klare, reizarme Umgebung; einfache, eindeutige Sprache',
      'Wahninhalte weder bestätigen noch ausdiskutieren; Gefühle (z. B. Angst) aufgreifen',
      'Verlässlichkeit, Transparenz, Absprachen einhalten – Misstrauen nicht verstärken',
      'Medikamenteneinnahme begleiten, Nebenwirkungen beobachten (Bewegungsstörungen, Gewichtszunahme, Blutzucker)',
      'Suizidalität und Fremdgefährdung einschätzen, Deeskalation',
      'Alltagskompetenzen und soziale Kontakte fördern, Frühwarnzeichen eines Rückfalls gemeinsam erarbeiten'
    ],
    komplikationen: [
      'Suizid (deutlich erhöhtes Risiko)',
      'Rückfälle, Chronifizierung',
      'Nebenwirkungen der Antipsychotika: extrapyramidale Störungen (Frühdyskinesien, Parkinsonoid, Spätdyskinesien), metabolisches Syndrom, malignes neuroleptisches Syndrom (selten)',
      'Soziale Folgen, Stigmatisierung, Substanzmissbrauch'
    ],
    warnzeichen: [
      'Imperative Stimmen (Befehle zu Selbst- oder Fremdverletzung)',
      'Fieber, Muskelsteife, Bewusstseinsstörung unter Antipsychotika: malignes neuroleptisches Syndrom – Notfall',
      'Akute Zungen- und Schlundkrämpfe, Blickkrämpfe: Frühdyskinesie',
      'Zunehmende Unruhe, Schlaflosigkeit, Rückzug: Frühwarnzeichen eines Rückfalls'
    ],
    pruefung: [
      'Positiv- vs. Negativsymptomatik',
      'Ich-Störungen und Halluzinationen als typische Symptome',
      'Umgang mit Wahn: nicht bestätigen, nicht ausdiskutieren',
      'Nebenwirkungen der Antipsychotika (EPS, malignes neuroleptisches Syndrom)',
      'Vulnerabilitäts-Stress-Modell'
    ],
    aktualitaet: 'Grundlage: S3-Leitlinie Schizophrenie (DGPPN, AWMF 038-009, 2019); Aktualisierungsstand im AWMF-Register prüfen. Stand Dezember 2026.',
    atlas: [],
    atlasHinweis: KEIN_GEHIRN,
    fragen: [
      {
        frage: 'Welches Symptom gehört zur Negativsymptomatik?',
        optionen: ['Verfolgungswahn', 'Stimmenhören', 'Affektverflachung und sozialer Rückzug', 'Gedankeneingebung'],
        richtig: 2,
        erklaerung: 'Negativsymptome beschreiben etwas, das „fehlt“: Antrieb, Affekt, soziale Bezüge.'
      },
      {
        frage: 'Wie reagieren Pflegende angemessen auf Wahninhalte?',
        optionen: ['Den Wahn bestätigen, um Vertrauen zu gewinnen', 'Mit Argumenten widerlegen', 'Weder bestätigen noch ausdiskutieren, Gefühle wie Angst aufgreifen', 'Den Patienten auslachen, damit er es nicht ernst nimmt'],
        richtig: 2,
        erklaerung: 'Wahn ist für die Betroffenen unumstößliche Wirklichkeit. Hilfreich ist es, die Gefühle dahinter ernst zu nehmen.'
      },
      {
        frage: 'Ein Patient unter Antipsychotika hat hohes Fieber, starke Muskelsteife und ist bewusstseinsgetrübt. Woran denken Sie?',
        optionen: ['Grippe', 'Malignes neuroleptisches Syndrom', 'Normale Anpassungsreaktion', 'Hypoglykämie'],
        richtig: 1,
        erklaerung: 'Diese seltene Nebenwirkung ist lebensbedrohlich und erfordert sofortiges ärztliches Handeln.'
      }
    ],
    meta: meta('s3Schizo', 'psych', 'thiemesPflege')
  }
]

export const GERIATRIE: Krankheit[] = [
  {
    id: 'delir',
    name: 'Delir',
    synonyme: ['akuter Verwirrtheitszustand', 'Durchgangssyndrom', 'postoperatives Delir', 'hypoaktives Delir'],
    fachbereich: 'geriatrie',
    icd: 'F05',
    kurz: 'Akute, fluktuierende Störung von Aufmerksamkeit und Bewusstsein – häufig, gefährlich und oft vermeidbar.',
    definition: [
      'Akut (innerhalb von Stunden bis Tagen) auftretende Störung von Aufmerksamkeit, Bewusstsein und Kognition mit schwankendem Verlauf, verursacht durch eine körperliche Erkrankung, Medikamente oder Entzug.',
      'Formen: hyperaktiv (Unruhe, Agitation), hypoaktiv (still, verlangsamt – wird oft übersehen) und gemischt.'
    ],
    aetiologie: [
      'Fast immer mehrere Ursachen gleichzeitig: Infektionen (Harnweg, Lunge), Operation und Narkose, Schmerzen, Flüssigkeitsmangel, Elektrolytstörungen, Hypoxie',
      'Medikamente (z. B. anticholinerg wirksame Substanzen, Benzodiazepine, Opioide), Alkohol- oder Medikamentenentzug',
      'Harnverhalt, Obstipation, Schlafentzug, fremde Umgebung, Fixierung, Katheter'
    ],
    pathophysiologie: [
      'Ein vorgeschädigtes oder älteres Gehirn reagiert auf Belastungen mit einem akuten Funktionsversagen. Diskutiert werden ein Ungleichgewicht von Botenstoffen (Acetylcholinmangel, Dopaminüberschuss) und Entzündungsprozesse.',
      'Je anfälliger (vulnerabler) ein Mensch ist, desto geringere Auslöser genügen.'
    ],
    risikofaktoren: [
      'Höheres Alter, vorbestehende Demenz oder kognitive Einschränkung',
      'Seh- und Hörminderung, Gebrechlichkeit, Mangelernährung',
      'Multimedikation, Alkoholkonsum',
      'Schwere Erkrankung, Operation (v. a. Hüftfraktur, Herzchirurgie), Intensivstation'
    ],
    symptome: [
      'Plötzlich gestörte Aufmerksamkeit und Konzentration',
      'Desorientierung, Denkstörungen, Gedächtnisstörungen',
      'Wahrnehmungsstörungen (Halluzinationen, Verkennungen)',
      'Gestörter Schlaf-Wach-Rhythmus, Schwankungen im Tagesverlauf (oft nachts schlechter)',
      'Hyperaktiv: Unruhe, Nesteln, Aggressivität; hypoaktiv: Teilnahmslosigkeit, Schläfrigkeit'
    ],
    diagnostik: [
      'Strukturierte Screeninginstrumente, z. B. 4AT oder CAM (Confusion Assessment Method), auf Intensivstationen CAM-ICU',
      'Wiederholte Einschätzung (Fluktuation!) und Vergleich mit dem Ausgangszustand (Angehörige fragen)',
      'Ursachensuche: Vitalzeichen, Labor, Urin, Medikamentenliste, Blasen- und Stuhlkontrolle, Schmerz'
    ],
    differenzialdiagnosen: [
      'Demenz (schleichender Beginn, Aufmerksamkeit lange erhalten) – beides kann gleichzeitig vorliegen',
      'Depression',
      'Akute Psychose',
      'Nichtkonvulsiver Status epilepticus, Schlaganfall'
    ],
    therapie: [
      'Ursachen suchen und behandeln (Infekt, Schmerz, Flüssigkeit, Elektrolyte, Medikamente)',
      'Nicht-medikamentöse Maßnahmen haben Vorrang',
      'Medikamente nur zeitlich begrenzt bei starker Belastung oder Gefährdung – ärztliche Entscheidung',
      'Prävention ist am wirksamsten: Mehrkomponenten-Programme senken die Delirhäufigkeit'
    ],
    pflege: [
      'Delirscreening regelmäßig durchführen und dokumentieren',
      'Orientierung geben: Uhr, Kalender, vertraute Gegenstände, Name und Rolle nennen, Angehörige einbeziehen',
      'Brille und Hörgerät nutzen lassen',
      'Tag-Nacht-Rhythmus: tagsüber Licht und Aktivität, nachts Ruhe und Dunkelheit',
      'Frühmobilisation, Flüssigkeit und Ernährung, Ausscheidung (Harnverhalt, Obstipation), Schmerzeinschätzung',
      'Freiheitsentziehende Maßnahmen und unnötige Katheter vermeiden',
      'Ruhige, wertschätzende Kommunikation, kurze klare Sätze'
    ],
    komplikationen: [
      'Stürze und Verletzungen',
      'Längerer Krankenhausaufenthalt, höhere Sterblichkeit',
      'Bleibende kognitive Einschränkungen, Pflegebedürftigkeit',
      'Aspiration, Dekubitus, Mangelernährung'
    ],
    warnzeichen: [
      'Akute Veränderung von Verhalten, Wachheit oder Aufmerksamkeit – immer ärztlich abklären lassen',
      'Ein „ruhiger, schläfriger“ Patient kann ein hypoaktives Delir haben',
      'Fieber, Atemnot, Schmerzen, Harnverhalt als behandelbare Auslöser'
    ],
    pruefung: [
      'Akuter Beginn, Aufmerksamkeitsstörung, fluktuierender Verlauf',
      'Hypoaktives Delir wird oft übersehen',
      'Abgrenzung zur Demenz',
      'Screening mit 4AT oder CAM',
      'Nicht-medikamentöse Prävention: Orientierung, Brille/Hörgerät, Schlaf, Mobilisation, Flüssigkeit'
    ],
    aktualitaet: 'Grundlage: S3-Leitlinie Delir im höheren Lebensalter (AWMF 109-001, 2025). Stand Dezember 2026.',
    atlas: [
      { id: OR.blase, rolle: 'Harnblase – Harnverhalt und Harnwegsinfekt sind häufige, behandelbare Delirauslöser' }
    ],
    atlasHinweis: KEIN_GEHIRN,
    fragen: [
      {
        frage: 'Welches Merkmal unterscheidet ein Delir typischerweise von einer Demenz?',
        optionen: ['Schleichender Beginn über Jahre', 'Akuter Beginn mit Aufmerksamkeitsstörung und schwankendem Verlauf', 'Nur bei jungen Menschen', 'Immer mit Fieber'],
        richtig: 1,
        erklaerung: 'Das Delir beginnt plötzlich, die Aufmerksamkeit ist früh gestört, die Symptome schwanken im Tagesverlauf.'
      },
      {
        frage: 'Welche Delirform wird am häufigsten übersehen?',
        optionen: ['Hyperaktives Delir', 'Hypoaktives Delir', 'Alkoholentzugsdelir', 'Postoperatives hyperaktives Delir'],
        richtig: 1,
        erklaerung: 'Stille, schläfrige Patienten fallen nicht auf – ihr Delir wird oft als Müdigkeit oder Depression verkannt.'
      },
      {
        frage: 'Welche Maßnahme gehört zur nicht-medikamentösen Delirprävention?',
        optionen: ['Brille und Hörgerät bereitstellen, Orientierung geben', 'Dauerlicht im Zimmer', 'Fixierung bei Unruhe', 'Bettruhe für mehrere Tage'],
        richtig: 0,
        erklaerung: 'Gute Sinneswahrnehmung, Orientierung, Schlafrhythmus und Mobilisation senken das Delirrisiko.'
      },
      {
        frage: 'Ein älterer Patient ist am zweiten Tag nach Hüftoperation plötzlich unruhig und desorientiert. Was prüfen Sie u. a.?',
        optionen: ['Nur die Wunde', 'Schmerzen, Blase (Harnverhalt), Flüssigkeit, Vitalzeichen und Medikamente', 'Nichts – das ist im Alter normal', 'Nur den Blutzucker'],
        richtig: 1,
        erklaerung: 'Ein Delir hat meist mehrere behandelbare Ursachen. Verwirrtheit ist nie „normal“.'
      }
    ],
    meta: meta('s3Delir', 'thiemesPflege')
  },
  {
    id: 'demenz',
    name: 'Demenz',
    synonyme: ['Alzheimer-Krankheit', 'Alzheimer-Demenz', 'vaskuläre Demenz', 'kognitive Störung', 'Morbus Alzheimer'],
    fachbereich: 'geriatrie',
    icd: 'F00–F03, G30',
    kurz: 'Erworbener, fortschreitender Verlust kognitiver Fähigkeiten, der die Alltagsbewältigung beeinträchtigt.',
    definition: [
      'Syndrom mit erworbener Störung mehrerer höherer Hirnfunktionen (Gedächtnis, Denken, Orientierung, Sprache, Urteilsvermögen), die über mindestens sechs Monate besteht und die Alltagsfähigkeiten beeinträchtigt. Das Bewusstsein ist nicht getrübt.',
      'Häufigste Formen: Alzheimer-Krankheit, vaskuläre Demenz, Mischformen; seltener Lewy-Körperchen- und frontotemporale Demenz.'
    ],
    aetiologie: [
      'Alzheimer: Ablagerungen von Beta-Amyloid (Plaques) und Tau-Protein (Fibrillen), Untergang von Nervenzellen',
      'Vaskulär: Durchblutungsstörungen, multiple kleine Infarkte, Mikroangiopathie',
      'Behandelbare (sekundäre) Ursachen ausschließen: Hypothyreose, Vitamin-B12-Mangel, Normaldruckhydrozephalus, Depression, Medikamente'
    ],
    pathophysiologie: [
      'Bei der Alzheimer-Krankheit beginnt der Nervenzellverlust meist im Hippocampus (Gedächtnis) und breitet sich auf die Hirnrinde aus. Der Mangel an Acetylcholin trägt zu den Gedächtnisstörungen bei.',
      'Das Kurzzeitgedächtnis ist früh betroffen, alte Erinnerungen bleiben lange erhalten.'
    ],
    risikofaktoren: [
      'Höheres Lebensalter (wichtigster Faktor)',
      'Beeinflussbar: Hypertonie, Diabetes, Übergewicht, Bewegungsmangel, Rauchen, Hörminderung, soziale Isolation, Depression, Alkohol',
      'Genetische Faktoren (z. B. ApoE4)'
    ],
    symptome: [
      'Frühe Phase: Vergesslichkeit für neue Informationen, Wortfindungsstörungen, Orientierungsprobleme in neuer Umgebung',
      'Mittlere Phase: zunehmende Desorientierung zu Zeit, Ort und Situation, Hilfebedarf im Alltag, Verkennungen',
      'Späte Phase: Verlust der Sprache, Inkontinenz, Schluckstörungen, Bettlägerigkeit',
      'Verhaltensänderungen: Unruhe, Hinlauftendenz, Apathie, Aggression, Schlafstörungen, Depression'
    ],
    diagnostik: [
      'Anamnese und Fremdanamnese',
      'Kognitive Tests (z. B. MMST, MoCA, DemTect, Uhrentest)',
      'Labor zum Ausschluss behandelbarer Ursachen, Bildgebung (MRT oder CT)',
      'Ggf. Liquor- oder Blutbiomarker in spezialisierten Zentren'
    ],
    differenzialdiagnosen: [
      'Delir (akut, Aufmerksamkeit gestört)',
      'Depression („Pseudodemenz“)',
      'Leichte kognitive Störung ohne Alltagseinschränkung',
      'Medikamentennebenwirkung, Hypothyreose, Vitaminmangel'
    ],
    therapie: [
      'Medikamentös (z. B. Acetylcholinesterasehemmer, Memantin; bei früher Alzheimer-Krankheit teils neue Antikörpertherapien unter strengen Voraussetzungen) – ärztliche Entscheidung',
      'Nicht-medikamentös: kognitive Stimulation, Bewegung, Ergotherapie, Musik, Biografiearbeit',
      'Behandlung von Risikofaktoren und Begleiterkrankungen',
      'Unterstützung und Schulung Angehöriger, rechtliche Vorsorge (Vollmacht), Pflegeplanung'
    ],
    pflege: [
      'Person-zentrierte Haltung und Beziehungsgestaltung (DNQP-Expertenstandard)',
      'Biografieorientiertes Arbeiten, Validation: Gefühle anerkennen statt korrigieren',
      'Kommunikation: Blickkontakt, kurze Sätze, eine Information nach der anderen, Zeit geben, nicht „prüfen“',
      'Feste Tagesstruktur, vertraute Umgebung, Orientierungshilfen',
      'Ursachen für herausforderndes Verhalten suchen (Schmerz, Hunger, Harndrang, Überforderung)',
      'Ernährung und Flüssigkeit sichern (Fingerfood, Begleitung), Sturz- und Dekubitusprophylaxe',
      'Angehörige entlasten und beraten'
    ],
    komplikationen: [
      'Delir (erhöhtes Risiko)',
      'Stürze, Mangelernährung, Exsikkose',
      'Aspirationspneumonie bei Schluckstörungen',
      'Weglaufgefährdung, Unfälle',
      'Überlastung pflegender Angehöriger'
    ],
    warnzeichen: [
      'Plötzliche Verschlechterung innerhalb von Stunden oder Tagen: an Delir denken (Infekt, Schmerz, Exsikkose)',
      'Gewichtsverlust, Trinkverweigerung',
      'Unruhe oder Abwehr als möglicher Ausdruck von Schmerz'
    ],
    pruefung: [
      'Abgrenzung Demenz – Delir – Depression',
      'Alzheimer: Kurzzeitgedächtnis früh, Langzeitgedächtnis lange erhalten',
      'Validation und Biografiearbeit',
      'Schmerzerfassung bei kognitiver Einschränkung (Fremdeinschätzung, z. B. BESD)',
      'Expertenstandard Beziehungsgestaltung'
    ],
    aktualitaet: 'Grundlage: S3-Leitlinie Demenzen (AWMF 038-013, 2023, Aktualisierung 2025) und DNQP-Expertenstandard Beziehungsgestaltung in der Pflege von Menschen mit Demenz. Neue Antikörpertherapien: Zulassungsstand prüfen. Stand Dezember 2026.',
    atlas: [],
    atlasHinweis: KEIN_GEHIRN,
    fragen: [
      {
        frage: 'Welche Demenzform ist am häufigsten?',
        optionen: ['Frontotemporale Demenz', 'Alzheimer-Krankheit', 'Lewy-Körperchen-Demenz', 'Demenz bei Parkinson'],
        richtig: 1,
        erklaerung: 'Die Alzheimer-Krankheit ist die häufigste Ursache, gefolgt von vaskulären Formen und Mischformen.'
      },
      {
        frage: 'Eine Bewohnerin mit Demenz möchte „nach Hause zu ihren Kindern“, die längst erwachsen sind. Welche Reaktion entspricht der Validation?',
        optionen: ['„Ihre Kinder sind doch längst erwachsen.“', '„Sie vermissen Ihre Kinder. Erzählen Sie mir von ihnen.“', '„Das geht jetzt nicht, gehen Sie ins Bett.“', 'Das Thema ignorieren'],
        richtig: 1,
        erklaerung: 'Validation nimmt das Gefühl hinter der Aussage ernst, statt die Realität zu korrigieren.'
      },
      {
        frage: 'Was ist bei Menschen mit Demenz eine häufige Ursache für Unruhe oder Abwehrverhalten?',
        optionen: ['Böswilligkeit', 'Nicht erkannte Schmerzen oder unerfüllte Bedürfnisse', 'Zu viel Schlaf', 'Zu wenig Medikamente'],
        richtig: 1,
        erklaerung: 'Herausforderndes Verhalten ist oft Ausdruck von Schmerz, Hunger, Harndrang oder Überforderung, die nicht in Worte gefasst werden können.'
      }
    ],
    meta: meta('s3Demenz', 'dnqpDemenz', 'thiemesPflege')
  }
]

export const PAEDIATRIE: Krankheit[] = [
  {
    id: 'bronchiolitis',
    name: 'Akute Bronchiolitis',
    synonyme: ['RSV-Infektion', 'RSV-Bronchiolitis', 'Bronchiolitis im Säuglingsalter', 'Respiratorisches Synzytialvirus'],
    fachbereich: 'paediatrie',
    icd: 'J21',
    kurz: 'Virale Entzündung der kleinsten Atemwege bei Säuglingen und Kleinkindern, meist durch RSV – häufigster Grund für Klinikaufnahmen im ersten Lebensjahr in der Wintersaison.',
    definition: [
      'Akute, meist virale Infektion der unteren Atemwege bei Kindern unter zwei Jahren (besonders im ersten Lebensjahr) mit Entzündung der Bronchiolen.',
      'Klinisch: nach einem Schnupfen Husten, erhöhte Atemarbeit, feinblasige Rasselgeräusche und/oder Giemen.'
    ],
    aetiologie: [
      'Häufigster Erreger: Respiratorisches Synzytialvirus (RSV), saisonal gehäuft in den Wintermonaten',
      'Weitere: Rhino-, Metapneumo-, Parainfluenza-, Adeno- und Coronaviren',
      'Übertragung durch Tröpfchen und Kontakt (Hände, Oberflächen)'
    ],
    pathophysiologie: [
      'Die Viren schädigen das Flimmerepithel der kleinen Atemwege. Schleimhautschwellung, Schleim und abgestoßene Zellen verlegen die sehr engen Bronchiolen von Säuglingen.',
      'Es kommt zu Überblähung und kleinen Atelektasen; der Sauerstoffgehalt im Blut kann sinken. Junge Säuglinge reagieren teils mit Atempausen (Apnoen).'
    ],
    risikofaktoren: [
      'Frühgeburt, Alter unter drei Monaten',
      'Angeborene Herzfehler, chronische Lungenerkrankungen (z. B. bronchopulmonale Dysplasie), Immunschwäche, neuromuskuläre Erkrankungen',
      'Tabakrauchexposition, Geschwister in Kita/Schule'
    ],
    symptome: [
      'Beginn mit Schnupfen, dann Husten',
      'Erhöhte Atemfrequenz, Einziehungen (zwischen den Rippen, unter dem Brustbein), Nasenflügeln, Stöhnen',
      'Trinkschwäche – oft das erste Zeichen, dass ein Säugling überfordert ist',
      'Bei jungen Säuglingen: Apnoen, Blässe oder Zyanose',
      'Meist Höhepunkt um den dritten bis fünften Krankheitstag'
    ],
    diagnostik: [
      'Klinische Diagnose (Anamnese, Untersuchung, Atemfrequenz, Einziehungen)',
      'Pulsoxymetrie',
      'Virusnachweis aus dem Nasen-Rachen-Sekret zur Kohortierung im Krankenhaus',
      'Röntgen und Labor nicht routinemäßig, nur bei untypischem oder schwerem Verlauf'
    ],
    differenzialdiagnosen: [
      'Pneumonie',
      'Obstruktive Bronchitis/frühkindliches Asthma (eher ältere Kinder, wiederholt)',
      'Fremdkörperaspiration',
      'Herzfehler mit Herzinsuffizienz, Keuchhusten (Pertussis)'
    ],
    therapie: [
      'Unterstützend: Sauerstoff bei erniedrigter Sättigung, Sicherstellung von Flüssigkeit und Ernährung (ggf. über Magensonde oder Infusion), Freihalten der Nase',
      'Atemunterstützung bei Erschöpfung (z. B. High-Flow, CPAP)',
      'Bronchodilatatoren, Kortikosteroide und Antibiotika werden nicht routinemäßig empfohlen',
      'Prävention: Händehygiene; RSV-Prophylaxe mit monoklonalen Antikörpern nach aktueller STIKO-Empfehlung'
    ],
    pflege: [
      'Atmung beobachten: Frequenz (eine volle Minute zählen), Einziehungen, Nasenflügeln, Hautfarbe, Sauerstoffsättigung, Apnoen (Monitoring)',
      'Nase vor den Mahlzeiten freimachen (z. B. Kochsalz, sanftes Absaugen nach Anordnung)',
      'Häufige kleine Mahlzeiten, Trinkmenge und nasse Windeln dokumentieren',
      'Oberkörper leicht erhöht positionieren, Ruhe, Pflegemaßnahmen bündeln',
      'Hygiene: Kontakt- und Tröpfchenschutz, Händedesinfektion, Kohortierung',
      'Eltern anleiten und einbeziehen'
    ],
    komplikationen: [
      'Respiratorische Erschöpfung, Apnoen',
      'Dehydratation durch Trinkschwäche',
      'Bakterielle Superinfektion (selten)',
      'Später gehäuft wiederkehrendes Giemen'
    ],
    warnzeichen: [
      'Atempausen, Zyanose, fallende Sauerstoffsättigung',
      'Zunehmende Einziehungen, Stöhnen, sehr hohe oder abfallende Atemfrequenz bei Erschöpfung',
      'Trinkmenge deutlich vermindert, weniger nasse Windeln',
      'Apathie, schlaffer Muskeltonus'
    ],
    pruefung: [
      'Häufigster Erreger: RSV; Wintersaison',
      'Therapie überwiegend unterstützend (Sauerstoff, Flüssigkeit, Nase frei)',
      'Keine Routinegabe von Bronchodilatatoren, Kortison oder Antibiotika',
      'Trinkschwäche und Apnoen als Warnzeichen',
      'Hygiene: Übertragung über Hände und Oberflächen'
    ],
    aktualitaet: 'Grundlage: AAP-Leitlinie Bronchiolitis (2014), NICE NG9 (aktualisiert 2021) und pädiatrisches Lehrbuchwissen. Zur RSV-Prophylaxe gilt die jeweils aktuelle STIKO-Empfehlung. Stand Dezember 2026.',
    atlas: [
      { id: OR.bronchus, rolle: 'Bronchien – die Entzündung betrifft die kleinsten Verzweigungen (Bronchiolen)' },
      { id: OR.lungURe, rolle: 'Lunge – Überblähung und kleine Atelektasen (Modell eines Erwachsenen)' },
      { id: OR.lungULi, rolle: 'Lunge – Überblähung und kleine Atelektasen (Modell eines Erwachsenen)' }
    ],
    fragen: [
      {
        frage: 'Welcher Erreger verursacht die akute Bronchiolitis am häufigsten?',
        optionen: ['Pneumokokken', 'Respiratorisches Synzytialvirus (RSV)', 'Influenza B', 'Staphylococcus aureus'],
        richtig: 1,
        erklaerung: 'RSV ist der wichtigste Erreger; in der Wintersaison sind viele Säuglinge betroffen.'
      },
      {
        frage: 'Was ist Grundlage der Behandlung einer Bronchiolitis?',
        optionen: ['Antibiotika', 'Unterstützende Maßnahmen wie Sauerstoff bei Bedarf, Flüssigkeit und freie Nasenatmung', 'Routinemäßig Kortison', 'Bettruhe ohne Monitoring'],
        richtig: 1,
        erklaerung: 'Gegen das Virus gibt es keine Routinetherapie; Atmung und Ernährung werden unterstützt.'
      },
      {
        frage: 'Welche Beobachtung ist bei einem jungen Säugling mit Bronchiolitis besonders alarmierend?',
        optionen: ['Leichter Schnupfen', 'Atempausen (Apnoen)', 'Husten', 'Niesen'],
        richtig: 1,
        erklaerung: 'Gerade junge Säuglinge und Frühgeborene reagieren mit Apnoen – daher Monitoring.'
      }
    ],
    meta: meta('aapBronchiolitis', 'niceBronchiolitis', 'paed')
  },
  {
    id: 'fieberkrampf',
    name: 'Fieberkrampf',
    synonyme: ['Fieberkrämpfe', 'Infektkrampf', 'febriler Anfall', 'komplizierter Fieberkrampf'],
    fachbereich: 'paediatrie',
    icd: 'R56.0',
    kurz: 'Epileptischer Anfall bei Fieber im Kleinkindalter ohne Infektion des Gehirns – meist harmlos, für Eltern aber sehr beängstigend.',
    definition: [
      'Anfall im Zusammenhang mit Fieber bei Kindern etwa zwischen 6 Monaten und 5 Jahren, ohne Infektion des Zentralnervensystems und ohne vorangegangene afebrile Anfälle.',
      'Einfacher Fieberkrampf: generalisiert, kürzer als 15 Minuten, nur einmal innerhalb von 24 Stunden. Komplizierter (komplexer) Fieberkrampf: fokal, länger als 15 Minuten oder wiederholt innerhalb von 24 Stunden.'
    ],
    aetiologie: [
      'Fieber bei meist viralen Infekten (z. B. Atemwegsinfekte, Drei-Tage-Fieber)',
      'Altersabhängige Krampfbereitschaft des sich entwickelnden Gehirns, familiäre Veranlagung'
    ],
    pathophysiologie: [
      'Das unreife Gehirn reagiert auf Fieber und Entzündungsbotenstoffe mit erhöhter Erregbarkeit. Der Anfall tritt oft bei raschem Fieberanstieg auf, teils bevor das Fieber bemerkt wurde.'
    ],
    risikofaktoren: [
      'Fieberkrämpfe bei Eltern oder Geschwistern',
      'Erster Fieberkrampf in jungem Alter (Rückfallrisiko höher)',
      'Entwicklungsverzögerung'
    ],
    symptome: [
      'Plötzliche Bewusstlosigkeit, Steifwerden, rhythmische Zuckungen von Armen und Beinen',
      'Verdrehte Augen, Blässe oder bläuliche Lippen',
      'Meist nach wenigen Minuten beendet; danach Müdigkeit, Schlaf'
    ],
    diagnostik: [
      'Genaue Anfallsbeschreibung (Dauer, Ablauf, Seitenbetonung)',
      'Suche nach der Fieberursache',
      'Ausschluss einer Meningitis/Enzephalitis: Nackensteife, Bewusstseinslage nach dem Anfall, Alter; bei Verdacht Lumbalpunktion',
      'Beim einfachen Fieberkrampf sind EEG, Bildgebung und Labor nicht routinemäßig nötig (AAP 2011)'
    ],
    differenzialdiagnosen: [
      'Meningitis, Enzephalitis',
      'Fieberdelir, Schüttelfrost',
      'Epilepsie (Anfälle auch ohne Fieber)',
      'Elektrolytstörung, Hypoglykämie'
    ],
    therapie: [
      'Die meisten Anfälle enden von selbst',
      'Anfall über 5 Minuten: Unterbrechung mit Notfallmedikament nach ärztlicher Verordnung bzw. Notarzt',
      'Behandlung der Fieberursache; fiebersenkende Mittel verbessern das Wohlbefinden, verhindern aber nachweislich keine weiteren Fieberkrämpfe',
      'Eltern beraten und bei Bedarf Notfallplan mitgeben'
    ],
    pflege: [
      'Im Anfall: Ruhe bewahren, Kind vor Verletzungen schützen, nicht festhalten, nichts in den Mund, Uhrzeit notieren',
      'Danach: stabile Seitenlage, Atemwege freihalten, Vitalzeichen und Bewusstsein kontrollieren',
      'Fieber messen, Kind nicht zu warm einpacken, Flüssigkeit anbieten',
      'Eltern beruhigen und aufklären: gute Prognose, Verhalten bei erneutem Anfall, wann Notruf',
      'Beobachtung auf Zeichen einer Meningitis'
    ],
    komplikationen: [
      'Erneuter Fieberkrampf bei späteren Infekten (bei etwa einem Drittel)',
      'Selten: Status febrilis (sehr langer Anfall)',
      'Leicht erhöhtes Epilepsierisiko, besonders nach komplizierten Fieberkrämpfen'
    ],
    warnzeichen: [
      'Anfall länger als 5 Minuten oder Wiederholung – Notruf',
      'Fehlendes Aufwachen, Atemstörung, Zyanose nach dem Anfall',
      'Nackensteife, Hautblutungen (Petechien), stark beeinträchtigter Allgemeinzustand: Meningitis/Sepsis',
      'Fokale Zeichen oder Lähmung nach dem Anfall'
    ],
    pruefung: [
      'Altersbereich etwa 6 Monate bis 5 Jahre',
      'Einfach vs. kompliziert (15 Minuten, fokal, Wiederholung in 24 Stunden)',
      'Fiebersenkung verhindert keine Rezidive',
      'Erste Hilfe: schützen, Zeit, Seitenlage; ab 5 Minuten Notfallbehandlung',
      'Meningitis ausschließen'
    ],
    aktualitaet: 'Grundlage: AAP-Leitlinie Febrile Seizures (2011) und pädiatrisches Lehrbuchwissen (Speer/Gahr). Stand Dezember 2026.',
    atlas: [],
    atlasHinweis: KEIN_GEHIRN,
    fragen: [
      {
        frage: 'Was kennzeichnet einen einfachen Fieberkrampf?',
        optionen: ['Fokaler Anfall über 20 Minuten', 'Generalisierter Anfall unter 15 Minuten, einmal in 24 Stunden', 'Mehrere Anfälle an einem Tag', 'Anfall ohne Fieber'],
        richtig: 1,
        erklaerung: 'Fokaler Beginn, lange Dauer oder Wiederholung innerhalb von 24 Stunden machen einen Fieberkrampf „kompliziert“.'
      },
      {
        frage: 'Was können Eltern erwarten, wenn sie konsequent fiebersenkende Mittel geben?',
        optionen: ['Weitere Fieberkrämpfe werden sicher verhindert', 'Das Kind fühlt sich besser, Fieberkrämpfe werden aber nicht sicher verhindert', 'Das Epilepsierisiko sinkt auf null', 'Das Fieber steigt schneller'],
        richtig: 1,
        erklaerung: 'Studien zeigen keine Verhinderung von Rezidiven durch Antipyretika; sie dienen dem Wohlbefinden.'
      },
      {
        frage: 'Ab welcher Anfallsdauer ist eine medikamentöse Unterbrechung bzw. der Notruf angezeigt?',
        optionen: ['Nach 30 Sekunden', 'Nach 5 Minuten', 'Erst nach 30 Minuten', 'Nie, Fieberkrämpfe enden immer von selbst'],
        richtig: 1,
        erklaerung: 'Hält ein Anfall länger als 5 Minuten an, endet er unwahrscheinlich von selbst – Behandlung nach Notfallplan.'
      }
    ],
    meta: meta('aapFieberkrampf', 'paed')
  }
]
