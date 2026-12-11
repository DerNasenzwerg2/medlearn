import type { Krankheit } from './types'
import { meta } from './quellen'
import { OR } from '../anatomie/organs'
import { PU } from '../anatomie/pulse'

export const KARDIOLOGIE: Krankheit[] = [
  {
    id: 'akutes-koronarsyndrom',
    name: 'Akutes Koronarsyndrom und Myokardinfarkt',
    synonyme: ['ACS', 'Herzinfarkt', 'STEMI', 'NSTEMI', 'instabile Angina pectoris', 'Myokardinfarkt'],
    fachbereich: 'kardiologie',
    icd: 'I20.0, I21',
    kurz: 'Akute Durchblutungsstörung des Herzmuskels durch Verschluss oder Einengung einer Koronararterie – lebensbedrohlicher Notfall.',
    definition: [
      'Das akute Koronarsyndrom (ACS) fasst die akut lebensbedrohlichen Phasen der koronaren Herzkrankheit zusammen: instabile Angina pectoris, Nicht-ST-Hebungsinfarkt (NSTEMI) und ST-Hebungsinfarkt (STEMI).',
      'Ein Myokardinfarkt liegt vor, wenn Herzmuskelzellen durch Sauerstoffmangel absterben. Nachweis: Anstieg und/oder Abfall des kardialen Troponins zusammen mit Zeichen einer Ischämie (Beschwerden, EKG-Veränderungen, Bildgebung).'
    ],
    aetiologie: [
      'Meist Aufbrechen (Ruptur) oder Erosion einer arteriosklerotischen Plaque in einer Koronararterie mit Bildung eines Thrombus.',
      'Seltener: Koronarspasmus, Koronardissektion, Embolie oder ein Missverhältnis zwischen Sauerstoffangebot und -bedarf (z. B. bei schwerer Anämie, Tachykardie, Hypotonie – sogenannter Typ-2-Infarkt).'
    ],
    pathophysiologie: [
      'Der Thrombus verengt oder verschließt die Koronararterie. Das nachgeschaltete Versorgungsgebiet erhält zu wenig Sauerstoff. Nach kurzer Zeit wird die Ischämie irreversibel, und der Infarkt breitet sich von innen (Endokard) nach außen (Epikard) aus.',
      'Je länger der Verschluss besteht, desto größer die Nekrose – daher der Leitsatz „Zeit ist Muskel“. Abgestorbenes Gewebe wird durch Narbengewebe ersetzt, das nicht kontrahiert.',
      'Welche Wand betroffen ist, hängt vom verschlossenen Gefäß ab: RIVA/LAD versorgt überwiegend die Vorderwand und den vorderen Teil der Scheidewand, RCX die Seiten- und Hinterwand, die RCA meist die Hinterwand (inferior) und den rechten Ventrikel (abhängig vom Versorgungstyp).'
    ],
    risikofaktoren: [
      'Rauchen, arterielle Hypertonie, Diabetes mellitus, Fettstoffwechselstörung (erhöhtes LDL-Cholesterin)',
      'Übergewicht, Bewegungsmangel, chronischer Stress',
      'Höheres Lebensalter, männliches Geschlecht, familiäre Belastung (frühe KHK bei Verwandten ersten Grades)',
      'Chronische Nierenerkrankung'
    ],
    symptome: [
      'Leitsymptom: anhaltender Brustschmerz oder Druck- bzw. Engegefühl hinter dem Brustbein, oft länger als 20 Minuten, nicht durch Ruhe zu bessern',
      'Ausstrahlung in linken (auch rechten) Arm, Hals, Unterkiefer, Rücken oder Oberbauch',
      'Vegetative Zeichen: Kaltschweißigkeit, Blässe, Übelkeit, Erbrechen, Angst bis Todesangst',
      'Atemnot, Schwäche, Herzrhythmusstörungen',
      'Atypische oder „stumme“ Verläufe besonders bei Frauen, älteren Menschen und Menschen mit Diabetes (z. B. nur Oberbauchbeschwerden, Atemnot oder Müdigkeit)'
    ],
    diagnostik: [
      '12-Kanal-EKG so früh wie möglich (Ziel: innerhalb von 10 Minuten nach Erstkontakt); bei STEMI ST-Hebungen in zusammenhängenden Ableitungen',
      'Kardiales Troponin (hochsensitiv) mit Verlaufskontrolle',
      'Vitalzeichen, Monitoring, körperliche Untersuchung',
      'Echokardiografie: Wandbewegungsstörungen, Pumpfunktion, Komplikationen',
      'Koronarangiografie (Herzkatheter): Darstellung und meist gleichzeitige Behandlung der Engstelle'
    ],
    differenzialdiagnosen: [
      'Lungenembolie',
      'Aortendissektion',
      'Spannungspneumothorax',
      'Perikarditis/Myokarditis',
      'Refluxkrankheit, Ösophagusspasmus, Ulkus, Gallenkolik, Pankreatitis',
      'Muskuloskelettale Thoraxschmerzen'
    ],
    therapie: [
      'Notfall: Notruf, Monitoring, Defibrillationsbereitschaft, venöser Zugang',
      'STEMI: schnellstmögliche Wiedereröffnung des Gefäßes (Reperfusion), bevorzugt durch primäre perkutane Koronarintervention (PCI) mit Stent; wenn diese nicht rechtzeitig möglich ist, Fibrinolyse',
      'NSTEMI/instabile AP: Risikoeinschätzung, Koronarangiografie je nach Risiko sofort, früh oder geplant',
      'Medikamentöse Prinzipien nach ärztlicher Anordnung: Thrombozytenaggregationshemmung (meist zwei Wirkstoffe), Antikoagulation, Schmerztherapie, ggf. Nitrate',
      'Sauerstoff nur bei erniedrigter Sauerstoffsättigung (nicht routinemäßig)',
      'Sekundärprävention: Lebensstiländerung, Rauchstopp, Statin, Betablocker/ACE-Hemmer je nach Situation, kardiologische Rehabilitation'
    ],
    pflege: [
      'Ruhe vermitteln, nicht allein lassen, Oberkörper hoch lagern (bei ausreichendem Blutdruck), körperliche Anstrengung vermeiden',
      'Kontinuierliches Monitoring: EKG-Rhythmus, Blutdruck, Puls, Atmung, Sauerstoffsättigung, Bewusstsein; Schmerzintensität erfragen',
      'Notfallausrüstung und Defibrillator bereithalten',
      'Keine intramuskulären Injektionen (Blutungsrisiko unter Antikoagulation/Lyse)',
      'Nach Herzkatheter über die Leiste oder das Handgelenk: Punktionsstelle, Druckverband, Durchblutung, Sensibilität und Puls der Extremität kontrollieren',
      'Frühmobilisation nach ärztlicher Freigabe, Obstipationsprophylaxe (starkes Pressen vermeiden)',
      'Beratung zu Risikofaktoren, Medikamenteneinnahme, Warnzeichen und Rehabilitation; Angst und Unsicherheit ansprechen'
    ],
    komplikationen: [
      'Herzrhythmusstörungen bis Kammerflimmern (häufigste Todesursache in der Frühphase)',
      'Akute Herzinsuffizienz, kardiogener Schock',
      'Mechanische Komplikationen: Ventrikelseptumdefekt, Papillarmuskelabriss mit Mitralinsuffizienz, Ruptur der freien Wand mit Herzbeuteltamponade',
      'Herzwandaneurysma, Thrombenbildung im Ventrikel mit Embolie',
      'Perikarditis (früh oder als Spätreaktion)'
    ],
    warnzeichen: [
      'Brustschmerz in Ruhe, der nicht nachlässt – sofort ärztlich abklären lassen, Notruf 112',
      'Bewusstseinsstörung, Pulslosigkeit: sofort Reanimation beginnen',
      'Blutdruckabfall, kalte marmorierte Haut, Unruhe: Verdacht auf kardiogenen Schock',
      'Zunehmende Atemnot, feuchte Rasselgeräusche: Lungenödem',
      'Neue Rhythmusstörungen am Monitor'
    ],
    pruefung: [
      'Einteilung ACS: instabile AP – NSTEMI – STEMI; Unterscheidung über EKG und Troponin',
      'EKG-Lokalisation: Vorderwand V1–V4 (meist RIVA), Seitenwand I, aVL, V5–V6 (RCX), Hinterwand inferior II, III, aVF (meist RCA)',
      '„Time is muscle“: Reperfusion so früh wie möglich',
      'Atypische Beschwerden bei Frauen, Älteren und Menschen mit Diabetes',
      'Keine i. m. Injektionen, Monitoring, Ruhe, Beobachtung der Punktionsstelle nach Herzkatheter'
    ],
    aktualitaet: 'Grundlage: ESC-Leitlinie Akutes Koronarsyndrom 2023 (fasst NSTE-ACS und STEMI erstmals zusammen). Stand der Inhalte Dezember 2026; neuere ESC-Fassungen und hausinterne Standards haben Vorrang.',
    atlas: [
      { id: OR.herz, rolle: 'Herzwand – hier liegt das Infarktgebiet (Herzmuskel, Myokard)' },
      { id: OR.aortaAsc, rolle: 'Aufsteigende Aorta – an ihrer Wurzel entspringen die Koronararterien (diese sind im Modell nicht enthalten)' }
    ],
    atlasHinweis: 'Die Koronararterien selbst sind im 3D-Modell nicht enthalten. Die Versorgungsgebiete zeigt das Schema daneben.',
    schema: 'koronar',
    fragen: [
      {
        frage: 'Ein EKG zeigt ST-Hebungen in II, III und aVF. Welche Region des Herzens ist am wahrscheinlichsten betroffen?',
        optionen: ['Vorderwand', 'Hinterwand (inferior)', 'Seitenwand', 'Herzspitze isoliert'],
        richtig: 1,
        erklaerung: 'II, III und aVF blicken auf die untere (inferiore) Herzwand, die meist von der rechten Koronararterie versorgt wird.'
      },
      {
        frage: 'Warum sollen bei Verdacht auf einen Herzinfarkt keine intramuskulären Injektionen gegeben werden?',
        optionen: ['Sie wirken zu langsam', 'Wegen Blutungsgefahr unter Antikoagulation bzw. Lyse', 'Sie lösen Kammerflimmern aus', 'Sie verfälschen das EKG'],
        richtig: 1,
        erklaerung: 'Unter Gerinnungshemmung oder Fibrinolyse können i. m. Injektionen zu Muskelhämatomen führen. Zudem können sie Laborwerte aus dem Muskel beeinflussen.'
      },
      {
        frage: 'Welche Aussage zu Infarktbeschwerden trifft zu?',
        optionen: ['Ohne Brustschmerz ist ein Infarkt ausgeschlossen', 'Frauen, Ältere und Menschen mit Diabetes haben häufiger untypische Beschwerden', 'Die Beschwerden bessern sich typischerweise in Ruhe', 'Kaltschweißigkeit spricht gegen einen Infarkt'],
        richtig: 1,
        erklaerung: 'Bei diesen Gruppen äußert sich ein Infarkt oft nur durch Atemnot, Oberbauchbeschwerden, Übelkeit oder Schwäche – deshalb großzügig ein EKG schreiben lassen.'
      },
      {
        frage: 'Welche Laboruntersuchung ist für die Diagnose eines Myokardinfarkts entscheidend?',
        optionen: ['CRP', 'Kardiales Troponin', 'Kreatinin', 'TSH'],
        richtig: 1,
        erklaerung: 'Troponin ist ein herzmuskelspezifisches Eiweiß. Ein Anstieg und/oder Abfall zusammen mit Ischämiezeichen beweist den Infarkt.'
      },
      {
        frage: 'Was ist die häufigste Todesursache in der Frühphase eines Herzinfarkts?',
        optionen: ['Lungenembolie', 'Kammerflimmern', 'Herzwandaneurysma', 'Perikarditis'],
        richtig: 1,
        erklaerung: 'Ischämisches Myokard ist elektrisch instabil. Kammerflimmern tritt besonders in den ersten Stunden auf – daher Monitoring und Defibrillationsbereitschaft.'
      }
    ],
    meta: meta('escAcs', 'thiemesPflege')
  },
  {
    id: 'herzinsuffizienz',
    name: 'Herzinsuffizienz',
    synonyme: ['Herzschwäche', 'Linksherzinsuffizienz', 'Rechtsherzinsuffizienz', 'HFrEF', 'HFpEF', 'kardiale Dekompensation'],
    fachbereich: 'kardiologie',
    icd: 'I50',
    kurz: 'Das Herz kann den Körper nicht mehr ausreichend mit Blut versorgen oder nur bei erhöhten Füllungsdrücken.',
    definition: [
      'Klinisches Syndrom, bei dem eine strukturelle oder funktionelle Herzerkrankung zu typischen Beschwerden (Atemnot, Leistungsminderung, Ödeme) führt, weil das Herz zu wenig Blut auswirft oder nur mit erhöhten Füllungsdrücken arbeiten kann.',
      'Einteilung nach der linksventrikulären Ejektionsfraktion (LVEF): reduziert (HFrEF, ≤ 40 %), leicht reduziert (HFmrEF, 41–49 %), erhalten (HFpEF, ≥ 50 %). Nach Verlauf: chronisch oder akut (akute Dekompensation).'
    ],
    aetiologie: [
      'Häufigste Ursachen: koronare Herzkrankheit/Zustand nach Infarkt und arterielle Hypertonie',
      'Herzklappenerkrankungen, Kardiomyopathien, Myokarditis',
      'Herzrhythmusstörungen (z. B. dauerhaft schnelles Vorhofflimmern)',
      'Toxisch: Alkohol, bestimmte Chemotherapeutika'
    ],
    pathophysiologie: [
      'Sinkt die Pumpleistung, aktiviert der Körper Gegenregulationen: Sympathikus (schnellerer Puls, Gefäßverengung) und Renin-Angiotensin-Aldosteron-System (Salz- und Wasserrückhalt). Kurzfristig stabilisiert das den Blutdruck, langfristig belastet es das Herz zusätzlich und fördert den Umbau des Herzmuskels (Remodeling).',
      'Linksherzinsuffizienz: Rückstau in den Lungenkreislauf → Atemnot, Lungenstauung bis Lungenödem. Rechtsherzinsuffizienz: Rückstau in den Körperkreislauf → Beinödeme, gestaute Halsvenen, Stauungsleber, Gewichtszunahme.'
    ],
    risikofaktoren: [
      'Hypertonie, KHK, Diabetes mellitus, Übergewicht',
      'Höheres Lebensalter',
      'Herzklappenfehler, Vorhofflimmern',
      'Alkohol, Rauchen'
    ],
    symptome: [
      'Atemnot bei Belastung, später in Ruhe; Orthopnoe (Atemnot im Liegen, Patient schläft mit mehreren Kissen)',
      'Nächtlicher Husten, nächtliche Atemnotanfälle',
      'Leistungsminderung, Müdigkeit',
      'Ödeme an Knöcheln und Unterschenkeln (bei Bettlägerigen am Kreuzbein), Gewichtszunahme durch Wassereinlagerung',
      'Nykturie (nächtliches Wasserlassen)',
      'Einteilung der Beschwerden nach NYHA I–IV (I keine Beschwerden bei Alltagsbelastung … IV Beschwerden in Ruhe)'
    ],
    diagnostik: [
      'Anamnese, körperliche Untersuchung (Ödeme, Halsvenenstauung, Rasselgeräusche)',
      'Natriuretische Peptide (BNP oder NT-proBNP) – normale Werte machen eine Herzinsuffizienz unwahrscheinlich',
      'Echokardiografie: LVEF, Klappen, Wanddicke – zentrale Untersuchung',
      'EKG, Röntgen-Thorax (Herzgröße, Stauung, Erguss), Labor (Elektrolyte, Nierenwerte)'
    ],
    differenzialdiagnosen: [
      'COPD, Asthma und andere Lungenerkrankungen als Ursache der Atemnot',
      'Ödeme anderer Ursache: Nierenerkrankung, Leberzirrhose, venöse Insuffizienz, Eiweißmangel, Medikamente',
      'Anämie, Schilddrüsenfunktionsstörung'
    ],
    therapie: [
      'Behandlung der Ursache (z. B. KHK, Hypertonie, Klappenfehler, Rhythmusstörung)',
      'HFrEF: prognoseverbessernde Basistherapie aus mehreren Wirkstoffgruppen (ACE-Hemmer bzw. ARNI, Betablocker, Mineralokortikoid-Rezeptor-Antagonist, SGLT2-Hemmer) nach ärztlicher Anordnung',
      'Diuretika zur Ausschwemmung bei Stauung',
      'Geräte: implantierbarer Defibrillator (ICD), kardiale Resynchronisation (CRT) bei bestimmten Befunden',
      'Körperliches Training angepasst an die Belastbarkeit, Schulung zum Selbstmanagement',
      'Akute Dekompensation: Oberkörperhochlage, Sauerstoff bei Bedarf, Diuretika, ggf. Intensivbehandlung'
    ],
    pflege: [
      'Tägliches Wiegen: morgens, nüchtern, nach dem Toilettengang, gleiche Waage, gleiche Kleidung',
      'Arzt informieren bei Gewichtszunahme von mehr als 1 kg in einem Tag oder mehr als 2 kg in drei Tagen (Richtwert der NVL)',
      'Flüssigkeitsbilanz und Trinkmenge nach ärztlicher Anordnung; eine starre Trinkmengenbeschränkung ist nicht für alle Betroffenen angezeigt',
      'Herzbettlage / Oberkörperhochlage bei Atemnot, Beine tief bei Lungenstauung',
      'Vitalzeichen, Atmung, Ödeme und Hautzustand beobachten; Dekubitus- und Thromboseprophylaxe',
      'Kochsalzarme Ernährung beraten, Belastung dosiert steigern',
      'Schulung: Symptomtagebuch, Medikamente, Warnzeichen, wann Hilfe rufen'
    ],
    komplikationen: [
      'Akute Dekompensation mit Lungenödem',
      'Herzrhythmusstörungen, plötzlicher Herztod',
      'Kardiogener Schock',
      'Thromboembolien, Niereninsuffizienz (kardiorenales Syndrom), Elektrolytstörungen unter Diuretika'
    ],
    warnzeichen: [
      'Rasche Gewichtszunahme, zunehmende Ödeme',
      'Ruhedyspnoe, Orthopnoe, schaumig-rötlicher Auswurf, brodelnde Atemgeräusche: Lungenödem – Notfall',
      'Blutdruckabfall, kalte Extremitäten, Verwirrtheit: kardiogener Schock',
      'Synkope, Herzrasen'
    ],
    pruefung: [
      'Links- vs. Rechtsherzinsuffizienz: Rückstau in die Lunge vs. in den Körperkreislauf',
      'NYHA-Klassifikation I–IV',
      'Einteilung nach LVEF: HFrEF, HFmrEF, HFpEF',
      'Tägliche Gewichtskontrolle als wichtigste Selbstbeobachtung',
      'Lagerung bei Atemnot: Oberkörper hoch, Beine tief'
    ],
    aktualitaet: 'Grundlage: NVL Chronische Herzinsuffizienz, 4. Auflage 2023, und ESC-Leitlinie Herzinsuffizienz 2021 mit Focused Update 2023. Stand Dezember 2026.',
    atlas: [
      { id: OR.herz, rolle: 'Herzwand – geschwächter oder versteifter Herzmuskel' },
      { id: OR.mitral, rolle: 'Mitralklappe – Klappenfehler als Ursache bzw. Folge der Herzvergrößerung' },
      { id: OR.vci, rolle: 'Untere Hohlvene – Rückstau bei Rechtsherzinsuffizienz' }
    ],
    fragen: [
      {
        frage: 'Welches Symptom passt am ehesten zu einer Linksherzinsuffizienz?',
        optionen: ['Gestaute Halsvenen', 'Orthopnoe und nächtliche Atemnot', 'Aszites', 'Stauungsleber'],
        richtig: 1,
        erklaerung: 'Bei Linksherzinsuffizienz staut sich das Blut in die Lunge zurück. Im Liegen verstärkt sich die Stauung – die Betroffenen schlafen mit erhöhtem Oberkörper.'
      },
      {
        frage: 'Wann soll eine Patientin mit Herzinsuffizienz laut NVL ärztlichen Rat einholen?',
        optionen: ['Bei Gewichtszunahme von mehr als 1 kg in einem Tag oder mehr als 2 kg in drei Tagen', 'Erst ab 5 kg pro Woche', 'Nur bei Brustschmerz', 'Bei jeder Gewichtsschwankung über 200 Gramm'],
        richtig: 0,
        erklaerung: 'Eine schnelle Gewichtszunahme zeigt Wassereinlagerung an und ist oft das früheste Zeichen einer Dekompensation.'
      },
      {
        frage: 'Was beschreibt NYHA-Stadium III?',
        optionen: ['Keine Beschwerden', 'Beschwerden bei stärkerer Belastung', 'Beschwerden schon bei leichter Belastung, in Ruhe beschwerdefrei', 'Beschwerden in Ruhe'],
        richtig: 2,
        erklaerung: 'NYHA III: deutliche Einschränkung – Beschwerden bereits bei geringer Alltagsbelastung, in Ruhe keine.'
      },
      {
        frage: 'Welche Lagerung ist bei akuter Atemnot durch Lungenstauung sinnvoll?',
        optionen: ['Flachlagerung mit erhöhten Beinen', 'Oberkörper hoch, Beine tief', 'Kopftieflage', 'Bauchlage'],
        richtig: 1,
        erklaerung: 'Die Herzbettlage verringert den venösen Rückstrom zum Herzen und entlastet die Lunge.'
      }
    ],
    meta: meta('nvlHi', 'escHf')
  },
  {
    id: 'arterielle-hypertonie',
    name: 'Arterielle Hypertonie',
    synonyme: ['Bluthochdruck', 'Hypertonus', 'hypertensive Krise', 'hypertensiver Notfall'],
    fachbereich: 'kardiologie',
    icd: 'I10–I15',
    kurz: 'Dauerhaft erhöhter Blutdruck – häufigster Risikofaktor für Herzinfarkt, Schlaganfall und Nierenschäden.',
    definition: [
      'Dauerhaft erhöhter Blutdruck in den Arterien. Nach ESC-Leitlinie 2024 liegt eine Hypertonie bei Praxiswerten ab 140/90 mmHg vor (bestätigt durch Wiederholungsmessungen bzw. Langzeit- oder Selbstmessung). Werte von 120–139/70–89 mmHg gelten als „erhöhter Blutdruck“.',
      'Primäre (essenzielle) Hypertonie ohne fassbare Einzelursache – etwa 90 % – und sekundäre Hypertonie als Folge einer anderen Erkrankung.'
    ],
    aetiologie: [
      'Primär: Zusammenspiel aus erblicher Veranlagung und Lebensstil (Salz, Übergewicht, Bewegungsmangel, Alkohol)',
      'Sekundär: Nierenerkrankungen, Nierenarterienstenose, hormonelle Ursachen (z. B. primärer Hyperaldosteronismus, Phäochromozytom, Cushing-Syndrom, Hyperthyreose), Schlafapnoe, Medikamente (z. B. NSAR, Kortikosteroide)'
    ],
    pathophysiologie: [
      'Der Blutdruck ergibt sich aus Herzzeitvolumen und Gefäßwiderstand. Bei der Hypertonie ist vor allem der periphere Widerstand dauerhaft erhöht.',
      'Der Druck schädigt auf Dauer die Gefäßwände (Arteriosklerose) und belastet das Herz: Die linke Kammer verdickt sich (Hypertrophie). Betroffene Organe sind Herz, Gehirn, Nieren, Augen und Gefäße („Endorganschäden“).'
    ],
    risikofaktoren: [
      'Familiäre Belastung, höheres Alter',
      'Hoher Salzkonsum, Übergewicht, Bewegungsmangel, Alkohol, Rauchen',
      'Diabetes mellitus, Schlafapnoe, chronische Nierenerkrankung'
    ],
    symptome: [
      'Lange beschwerdefrei – deshalb oft spät erkannt („stiller Killer“)',
      'Möglich: morgendliche Kopfschmerzen (Hinterkopf), Schwindel, Ohrensausen, Nasenbluten, Herzklopfen',
      'Hypertensiver Notfall: stark erhöhter Blutdruck mit akuten Organschäden, z. B. Brustschmerz, Atemnot, neurologische Ausfälle, Sehstörungen, Verwirrtheit'
    ],
    diagnostik: [
      'Korrekte Messung: nach einigen Minuten Ruhe im Sitzen, passende Manschettengröße, Arm auf Herzhöhe, bei Erstmessung an beiden Armen',
      'Bestätigung durch 24-Stunden-Langzeitmessung oder strukturierte Selbstmessung zu Hause',
      'Suche nach Endorganschäden: EKG, Echokardiografie, Nierenwerte, Urin auf Eiweiß (Albumin), Augenhintergrund',
      'Abklärung sekundärer Ursachen bei jungen Menschen, schwer einstellbarem Blutdruck oder Hinweisen in Anamnese und Labor'
    ],
    differenzialdiagnosen: [
      'Praxishypertonie („Weißkittelhypertonie“): erhöhte Werte nur bei Messung in der Praxis',
      'Falsch hohe Werte durch zu kleine Manschette oder Messung nach Belastung',
      'Schmerz, Angst, Harnverhalt als Ursache vorübergehend erhöhter Werte'
    ],
    therapie: [
      'Lebensstil: Salz reduzieren, Gewicht normalisieren, regelmäßige Bewegung, Alkohol einschränken, Rauchstopp',
      'Medikamente nach ärztlicher Anordnung, meist als Kombination: ACE-Hemmer oder Sartan, Kalziumkanalblocker, Thiaziddiuretikum; Betablocker bei bestimmten Begleiterkrankungen',
      'Ziel nach ESC 2024: bei guter Verträglichkeit systolisch 120–129 mmHg; Zielwerte werden ärztlich individuell festgelegt',
      'Hypertensiver Notfall: kontrollierte, nicht zu schnelle Blutdrucksenkung unter Überwachung'
    ],
    pflege: [
      'Blutdruck korrekt messen und dokumentieren (Uhrzeit, Arm, Position, Manschettengröße)',
      'Anleitung zur Selbstmessung und zum Führen eines Blutdruckprotokolls',
      'Beratung zu Ernährung, Bewegung, Rauchstopp, Stress',
      'Medikamente regelmäßig einnehmen – Bedeutung erklären, Nebenwirkungen beobachten (z. B. Schwindel beim Aufstehen → Sturzgefahr)',
      'Bei sehr hohen Werten: Beschwerden erfragen, Arzt informieren, Patienten nicht allein lassen'
    ],
    komplikationen: [
      'Herz: Linksherzhypertrophie, Herzinsuffizienz, KHK, Herzinfarkt, Vorhofflimmern',
      'Gehirn: Schlaganfall, Hirnblutung, vaskuläre Demenz',
      'Niere: hypertensive Nephropathie bis zur Niereninsuffizienz',
      'Gefäße und Auge: Aortenaneurysma, Aortendissektion, pAVK, Netzhautschäden'
    ],
    warnzeichen: [
      'Stark erhöhter Blutdruck mit Brustschmerz, Atemnot, Lähmungen, Sprach- oder Sehstörungen, Verwirrtheit: hypertensiver Notfall – sofort ärztlich abklären',
      'Plötzlicher, reißender Brust- oder Rückenschmerz: Verdacht auf Aortendissektion',
      'Neu aufgetretener heftiger Kopfschmerz mit Erbrechen'
    ],
    pruefung: [
      'Grenzwert Hypertonie in der Praxis: ab 140/90 mmHg; Selbstmessung zu Hause ab 135/85 mmHg',
      'Primäre (essenzielle) vs. sekundäre Hypertonie',
      'Korrekte Blutdruckmessung (Ruhe, Manschettengröße, Herzhöhe, beide Arme)',
      'Endorganschäden: Herz, Gehirn, Niere, Auge, Gefäße',
      'Hypertensiver Notfall = hoher Blutdruck plus akute Organschädigung'
    ],
    aktualitaet: 'Grundlage: ESC-Leitlinie 2024 zu erhöhtem Blutdruck und Hypertonie (neue Kategorie „erhöhter Blutdruck“ 120–139/70–89 mmHg). Stand Dezember 2026.',
    atlas: [
      { id: OR.herz, rolle: 'Herzwand – verdickt sich bei Dauerbelastung (Linksherzhypertrophie)' },
      { id: OR.aortenbogen, rolle: 'Aortenbogen – Druckbelastung, Risiko für Aneurysma und Dissektion' },
      { id: OR.niereR, rolle: 'Niere – Ursache (sekundäre Hypertonie) und Folgeorgan (Nephropathie)' },
      { id: OR.niereL, rolle: 'Niere – Ursache und Folgeorgan' },
      { id: PU.carotisR, rolle: 'Halsschlagader – Arteriosklerose als Schlaganfallquelle' }
    ],
    fragen: [
      {
        frage: 'Ab welchem in der Praxis gemessenen Wert spricht man nach ESC 2024 von Hypertonie?',
        optionen: ['Ab 120/70 mmHg', 'Ab 130/80 mmHg', 'Ab 140/90 mmHg', 'Ab 160/100 mmHg'],
        richtig: 2,
        erklaerung: 'Hypertonie liegt ab 140/90 mmHg vor (bestätigt durch Wiederholungs-, Langzeit- oder Selbstmessung). 120–139/70–89 mmHg gelten als erhöhter Blutdruck.'
      },
      {
        frage: 'Was unterscheidet den hypertensiven Notfall von einer bloßen Blutdruckentgleisung?',
        optionen: ['Der Blutdruck liegt über 200 mmHg', 'Es bestehen akute Organschäden (z. B. Brustschmerz, neurologische Ausfälle)', 'Der Patient ist jünger als 40 Jahre', 'Es bestehen Kopfschmerzen'],
        richtig: 1,
        erklaerung: 'Entscheidend ist nicht ein bestimmter Zahlenwert, sondern eine akute Schädigung von Herz, Gehirn, Niere oder Gefäßen.'
      },
      {
        frage: 'Welcher Messfehler führt zu falsch hohen Blutdruckwerten?',
        optionen: ['Zu große Manschette', 'Zu kleine Manschette', 'Messung nach fünf Minuten Ruhe', 'Arm auf Herzhöhe'],
        richtig: 1,
        erklaerung: 'Eine zu schmale Manschette braucht mehr Druck, um die Arterie zu verschließen – der Wert wird zu hoch gemessen.'
      }
    ],
    meta: meta('escHtn', 'thiemesPflege')
  },
  {
    id: 'vorhofflimmern',
    name: 'Vorhofflimmern',
    synonyme: ['VHF', 'absolute Arrhythmie', 'Arrhythmia absoluta', 'AF'],
    fachbereich: 'kardiologie',
    icd: 'I48',
    kurz: 'Häufigste anhaltende Herzrhythmusstörung: unkoordinierte Vorhoferregung, unregelmäßiger Puls, erhöhtes Schlaganfallrisiko.',
    definition: [
      'Supraventrikuläre Herzrhythmusstörung, bei der die Vorhöfe ungeordnet und sehr schnell erregt werden und sich nicht mehr wirksam zusammenziehen. Die Kammern schlagen unregelmäßig (absolute Arrhythmie).',
      'Einteilung nach Verlauf: erstmals diagnostiziert, paroxysmal (endet spontan oder durch Behandlung innerhalb von sieben Tagen), persistierend, permanent.'
    ],
    aetiologie: [
      'Hypertonie, Herzinsuffizienz, KHK, Herzklappenerkrankungen (besonders Mitralklappe)',
      'Hyperthyreose, Alkohol („Holiday-Heart“), Schlafapnoe, Übergewicht',
      'Akute Auslöser: Infektion, Operation, Elektrolytstörung',
      'Teilweise ohne erkennbare Ursache'
    ],
    pathophysiologie: [
      'Kreisende Erregungen in den Vorhöfen (oft ausgehend von den Lungenvenenmündungen) führen zu ungeordneter Vorhofaktivität. Der AV-Knoten leitet nur einen Teil davon unregelmäßig an die Kammern weiter.',
      'Da die Vorhofkontraktion fehlt, sinkt die Herzleistung (besonders bei schneller Kammerfrequenz). Im linken Vorhofohr fließt das Blut langsam – dort können sich Thromben bilden, die als Embolie einen Schlaganfall auslösen.'
    ],
    risikofaktoren: [
      'Höheres Lebensalter (stärkster Faktor)',
      'Hypertonie, Herzinsuffizienz, Diabetes mellitus, KHK',
      'Übergewicht, Alkohol, Schlafapnoe, Bewegungsmangel, aber auch exzessiver Ausdauersport',
      'Schilddrüsenüberfunktion'
    ],
    symptome: [
      'Unregelmäßiger, oft schneller Herzschlag, Herzstolpern, Herzrasen',
      'Leistungsschwäche, Atemnot, Schwindel, Angst, Brustdruck',
      'Pulsdefizit: Die am Handgelenk getastete Frequenz ist niedriger als die am Herzen gezählte',
      'Häufig auch völlig beschwerdefrei (Zufallsbefund)'
    ],
    diagnostik: [
      'Pulstasten: unregelmäßig unregelmäßig; Herzfrequenz zentral und peripher gleichzeitig zählen (Pulsdefizit)',
      'EKG: keine P-Wellen, unregelmäßige RR-Abstände (absolute Arrhythmie), flimmernde Grundlinie',
      'Langzeit-EKG bei anfallsartigem Auftreten',
      'Echokardiografie, TSH, Elektrolyte, Nierenwerte',
      'Schlaganfallrisiko-Abschätzung mit dem CHA₂DS₂-VA-Score (ESC 2024)'
    ],
    differenzialdiagnosen: [
      'Vorhofflattern',
      'Häufige Extrasystolen',
      'Andere supraventrikuläre Tachykardien',
      'Sinustachykardie bei Fieber, Volumenmangel oder Schmerz'
    ],
    therapie: [
      'Behandlungsrahmen nach ESC 2024 (AF-CARE): Begleiterkrankungen und Risikofaktoren behandeln, Schlaganfall vermeiden, Frequenz- und Rhythmuskontrolle, Verlauf regelmäßig neu bewerten',
      'Schlaganfallprophylaxe durch orale Antikoagulation je nach Risiko (bevorzugt direkte orale Antikoagulanzien), ärztlich festgelegt',
      'Frequenzkontrolle (z. B. Betablocker) und/oder Rhythmuskontrolle (Kardioversion, Antiarrhythmika, Katheterablation)',
      'Instabile Patienten (Schock, Lungenödem): notfallmäßige elektrische Kardioversion'
    ],
    pflege: [
      'Puls immer eine volle Minute zählen; bei Unregelmäßigkeit Pulsdefizit prüfen (zwei Pflegende oder Stethoskop + Puls)',
      'Monitoring, Blutdruck, Bewusstsein, Atmung beobachten',
      'Unter Antikoagulation: Blutungszeichen beobachten (Zahnfleisch, Urin, Stuhl, Hämatome), Sturzprophylaxe',
      'Schlaganfallzeichen kennen und sofort melden',
      'Beratung: regelmäßige Medikamenteneinnahme, Pulsselbstkontrolle, Alkoholreduktion, Gewicht'
    ],
    komplikationen: [
      'Ischämischer Schlaganfall und andere arterielle Embolien',
      'Tachykardiebedingte Herzinsuffizienz (Tachymyopathie)',
      'Blutungen unter Antikoagulation',
      'Kognitive Einschränkungen'
    ],
    warnzeichen: [
      'Plötzliche Lähmung, Sprachstörung, hängender Mundwinkel: Schlaganfall – Notruf, Zeitpunkt notieren',
      'Sehr schnelle Herzfrequenz mit Blutdruckabfall, Brustschmerz, Atemnot oder Bewusstseinsstörung: instabil – sofort Arzt',
      'Akut kalte, blasse, schmerzhafte Extremität ohne Puls: arterielle Embolie',
      'Blutungszeichen unter Antikoagulation (Teerstuhl, Bluterbrechen, Hämaturie)'
    ],
    pruefung: [
      'EKG: fehlende P-Wellen und absolute Arrhythmie',
      'Pulsdefizit erklären und messen können',
      'Hauptgefahr: Thrombus im linken Vorhofohr → Schlaganfall',
      'CHA₂DS₂-VA-Score zur Entscheidung über Antikoagulation (ESC 2024: Geschlecht nicht mehr Teil des Scores)',
      'Beobachtung auf Blutungen unter Antikoagulation'
    ],
    aktualitaet: 'Grundlage: ESC-Leitlinie Vorhofflimmern 2024 (AF-CARE-Konzept, CHA₂DS₂-VA statt CHA₂DS₂-VASc). Stand Dezember 2026.',
    atlas: [
      { id: OR.herz, rolle: 'Herzwand mit Vorhöfen – Ort der Rhythmusstörung; im linken Vorhofohr bilden sich Thromben' },
      { id: OR.mitral, rolle: 'Mitralklappe – Mitralklappenfehler begünstigen Vorhofflimmern' },
      { id: PU.radialisL, rolle: 'Speichenarterie – hier wird der unregelmäßige Puls getastet (Pulsdefizit)' }
    ],
    fragen: [
      {
        frage: 'Was versteht man unter einem Pulsdefizit?',
        optionen: ['Puls unter 60/min', 'Differenz zwischen zentral gezählter Herzfrequenz und peripher getastetem Puls', 'Fehlender Puls an einem Bein', 'Puls, der beim Einatmen schwächer wird'],
        richtig: 1,
        erklaerung: 'Bei Vorhofflimmern werfen manche Kammerschläge so wenig Blut aus, dass sie peripher nicht tastbar sind. Daher zentral und peripher gleichzeitig zählen.'
      },
      {
        frage: 'Welcher EKG-Befund ist typisch für Vorhofflimmern?',
        optionen: ['Regelmäßige Sägezahnwellen', 'Fehlende P-Wellen und unregelmäßige RR-Abstände', 'Verlängerte PQ-Zeit bei regelmäßigem Rhythmus', 'ST-Hebungen in II, III, aVF'],
        richtig: 1,
        erklaerung: 'Die geordnete Vorhoferregung (P-Welle) fehlt, die Kammern schlagen unregelmäßig. Sägezahnwellen sprechen für Vorhofflattern.'
      },
      {
        frage: 'Warum erhalten viele Menschen mit Vorhofflimmern eine Antikoagulation?',
        optionen: ['Zur Senkung der Herzfrequenz', 'Zur Vorbeugung von Schlaganfällen durch Vorhofthromben', 'Zur Blutdrucksenkung', 'Zur Wiederherstellung des Sinusrhythmus'],
        richtig: 1,
        erklaerung: 'Im flimmernden Vorhof (v. a. Vorhofohr) fließt Blut langsam, Thromben können entstehen und ins Gehirn embolisieren.'
      },
      {
        frage: 'Welchen Score empfiehlt die ESC-Leitlinie 2024 zur Abschätzung des Schlaganfallrisikos bei Vorhofflimmern?',
        optionen: ['CRB-65', 'CHA₂DS₂-VA', 'Glasgow Coma Scale', 'Braden-Skala'],
        richtig: 1,
        erklaerung: 'Seit 2024 nutzt die ESC den CHA₂DS₂-VA-Score – das weibliche Geschlecht wird nicht mehr als eigener Punkt gezählt.'
      }
    ],
    meta: meta('escAf', 'thiemesPflege')
  }
]
