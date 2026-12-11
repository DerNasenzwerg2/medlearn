import type { ContentMeta, SourceRef } from '@shared/content'

// Nur reale, überprüfbare Quellen. Lehrbücher ohne Auflage/Seite (nicht einzeln abgeglichen).
// Leitlinienfassungen im Dezember 2026 per Websuche im AWMF-Register bzw. bei den Herausgebern geprüft (siehe `aktualitaet` je Krankheitsbild).
const awmf = (nr: string): string => `https://register.awmf.org/de/leitlinien/detail/${nr}`

export const Q = {
  /* Lehrbücher */
  herold: { title: 'Herold G. und Mitarbeiter: Innere Medizin. Köln: Herold (jährlich aktualisierte Ausgabe)' },
  icare: { title: 'I care Krankheitslehre. Georg Thieme Verlag, Stuttgart (Lehrbuch für Pflegeberufe)' },
  thiemesPflege: { title: 'Thiemes Pflege. Das Lehrbuch für Pflegende in der Ausbildung. Georg Thieme Verlag, Stuttgart' },
  chirurgie: { title: 'Henne-Bruns D. (Hrsg.): Duale Reihe Chirurgie. Georg Thieme Verlag, Stuttgart' },
  psych: { title: 'Möller H.-J., Laux G., Deister A.: Duale Reihe Psychiatrie, Psychosomatik und Psychotherapie. Georg Thieme Verlag, Stuttgart' },
  paed: { title: 'Speer C. P., Gahr M., Dötsch J. (Hrsg.): Pädiatrie. Springer, Berlin/Heidelberg' },

  /* Kardiologie */
  escAcs: { title: 'Byrne R. A. et al. (2023) 2023 ESC Guidelines for the management of acute coronary syndromes. European Heart Journal 44(38): 3720–3826', url: 'https://doi.org/10.1093/eurheartj/ehad191' },
  nvlHi: { title: 'Bundesärztekammer, KBV, AWMF: Nationale VersorgungsLeitlinie Chronische Herzinsuffizienz, 4. Auflage 2023', url: 'https://www.leitlinien.de/themen/herzinsuffizienz' },
  escHf: { title: 'McDonagh T. A. et al. (2021) 2021 ESC Guidelines for the diagnosis and treatment of acute and chronic heart failure. European Heart Journal 42(36): 3599–3726 (Focused Update 2023)', url: 'https://doi.org/10.1093/eurheartj/ehab368' },
  escHtn: { title: 'McEvoy J. W. et al. (2024) 2024 ESC Guidelines for the management of elevated blood pressure and hypertension. European Heart Journal 45(38): 3912–4018', url: 'https://doi.org/10.1093/eurheartj/ehae178' },
  escAf: { title: 'Van Gelder I. C. et al. (2024) 2024 ESC Guidelines for the management of atrial fibrillation. European Heart Journal 45(36): 3314–3414', url: 'https://doi.org/10.1093/eurheartj/ehae176' },

  /* Pneumologie */
  nvlCopd: { title: 'Bundesärztekammer, KBV, AWMF: Nationale VersorgungsLeitlinie COPD, 2. Auflage 2021', url: 'https://www.leitlinien.de/themen/copd' },
  gold: { title: 'Global Initiative for Chronic Obstructive Lung Disease (GOLD): Global Strategy for the Diagnosis, Management, and Prevention of COPD – Report 2025', url: 'https://goldcopd.org/' },
  nvlAsthma: { title: 'Bundesärztekammer, KBV, AWMF: Nationale VersorgungsLeitlinie Asthma, 5. Auflage 2024', url: 'https://www.leitlinien.de/themen/asthma' },
  s3Cap: { title: 'DGP, PEG u. a.: S3-Leitlinie Behandlung von erwachsenen Patienten mit ambulant erworbener Pneumonie, AWMF-Register 020-020, Update 2021', url: awmf('020-020') },
  s3O2: { title: 'DGP u. a.: S3-Leitlinie Sauerstoff in der Akuttherapie beim Erwachsenen, AWMF-Register 020-021, 2021', url: awmf('020-021') },

  /* Neurologie */
  s2eStroke: { title: 'DGN: S2e-Leitlinie Akuttherapie des ischämischen Schlaganfalls, AWMF-Register 030-046, Fassung 2022 (Gültigkeit verlängert)', url: awmf('030-046') },
  s2kParkinson: { title: 'DGN: S2k-Leitlinie Parkinson-Krankheit, AWMF-Register 030-010, 2023', url: awmf('030-010') },
  s2kEpilepsie: { title: 'DGN: S2k-Leitlinie Erster epileptischer Anfall und Epilepsien im Erwachsenenalter, AWMF-Register 030-041, 2023', url: awmf('030-041') },

  /* Gastroenterologie */
  s2kHp: { title: 'DGVS: S2k-Leitlinie Helicobacter pylori und gastroduodenale Ulkuskrankheit, AWMF-Register 021-001', url: awmf('021-001') },
  s2kZirrhose: { title: 'Gerbes A. L. et al. (2019) S2k-Leitlinie Komplikationen der Leberzirrhose, AWMF-Register 021-017. Z Gastroenterol 57: 611–680', url: awmf('021-017') },
  s3Crohn: { title: 'DGVS: S3-Leitlinie Morbus Crohn – Diagnostik und Therapie, AWMF-Register 021-004, 2024', url: awmf('021-004') },
  s3Cu: { title: 'DGVS: S3-Leitlinie Colitis ulcerosa, AWMF-Register 021-009', url: awmf('021-009') },

  /* Nephrologie */
  kdigoAki: { title: 'KDIGO (2012) Clinical Practice Guideline for Acute Kidney Injury. Kidney International Supplements 2(1): 1–138', url: 'https://kdigo.org/guidelines/acute-kidney-injury/' },
  kdigoCkd: { title: 'KDIGO (2024) Clinical Practice Guideline for the Evaluation and Management of Chronic Kidney Disease. Kidney International 105(4S): S117–S314', url: 'https://kdigo.org/guidelines/ckd-evaluation-and-management/' },

  /* Endokrinologie */
  s3Dm1: { title: 'DDG: S3-Leitlinie Therapie des Typ-1-Diabetes, AWMF-Register 057-013', url: awmf('057-013') },
  nvlDm2: { title: 'Bundesärztekammer, KBV, AWMF: Nationale VersorgungsLeitlinie Typ-2-Diabetes, 3. Auflage 2023', url: 'https://www.leitlinien.de/themen/diabetes' },
  etaGraves: { title: 'Kahaly G. J. et al. (2018) European Thyroid Association Guideline for the Management of Graves’ Hyperthyroidism. European Thyroid Journal 7: 167–186', url: 'https://pubmed.ncbi.nlm.nih.gov/30283735/' },
  ataHypo: { title: 'Jonklaas J. et al. (2014) Guidelines for the Treatment of Hypothyroidism (American Thyroid Association). Thyroid 24(12): 1670–1751', url: 'https://doi.org/10.1089/thy.2014.0028' },

  /* Chirurgie / Orthopädie */
  wses: { title: 'Di Saverio S. et al. (2020) Diagnosis and treatment of acute appendicitis: 2020 update of the WSES Jerusalem guidelines. World Journal of Emergency Surgery 15: 27', url: 'https://doi.org/10.1186/s13017-020-00306-3' },
  s3Huefte: { title: 'DGOU: S3-Leitlinie Therapie hüftgelenknaher pertrochantärer Oberschenkelfrakturen (EvidenT-HiP), AWMF-Register 187-009, 2026', url: awmf('187-009') },
  qsffx: { title: 'Gemeinsamer Bundesausschuss: Richtlinie zur Versorgung der hüftgelenknahen Femurfraktur (QSFFx-RL)', url: 'https://www.g-ba.de/richtlinien/' },
  s3Gonarthrose: { title: 'DGOU: S3-Leitlinie Gonarthrose, AWMF-Register 187-050, 2025', url: awmf('187-050') },
  dvo: { title: 'Dachverband Osteologie (DVO): Leitlinie Prophylaxe, Diagnostik und Therapie der Osteoporose bei postmenopausalen Frauen und bei Männern ab dem 50. Lebensjahr, AWMF-Register 183-001, 2023', url: awmf('183-001') },

  /* Psychiatrie / Geriatrie */
  nvlDepression: { title: 'Bundesärztekammer, KBV, AWMF: Nationale VersorgungsLeitlinie Unipolare Depression, 3. Auflage 2022', url: 'https://www.leitlinien.de/themen/depression' },
  s3Schizo: { title: 'DGPPN: S3-Leitlinie Schizophrenie, AWMF-Register 038-009, 2019', url: awmf('038-009') },
  s3Delir: { title: 'DGG, DGPPN u. a.: S3-Leitlinie Delir im höheren Lebensalter, AWMF-Register 109-001, 2025', url: awmf('109-001') },
  s3Demenz: { title: 'DGPPN, DGN: S3-Leitlinie Demenzen, AWMF-Register 038-013, 2023 (Aktualisierung 2025)', url: awmf('038-013') },
  dnqpDemenz: { title: 'DNQP (2018) Expertenstandard Beziehungsgestaltung in der Pflege von Menschen mit Demenz. Hochschule Osnabrück', url: 'https://www.dnqp.de/expertenstandards-und-auditinstrumente/' },

  /* Pädiatrie */
  aapBronchiolitis: { title: 'Ralston S. L. et al. (2014) Clinical Practice Guideline: The Diagnosis, Management, and Prevention of Bronchiolitis. Pediatrics 134(5): e1474–e1502', url: 'https://doi.org/10.1542/peds.2014-2742' },
  niceBronchiolitis: { title: 'NICE (2015, aktualisiert 2021) Bronchiolitis in children: diagnosis and management. NICE guideline NG9', url: 'https://www.nice.org.uk/guidance/ng9' },
  aapFieberkrampf: { title: 'American Academy of Pediatrics, Subcommittee on Febrile Seizures (2011) Febrile Seizures: Guideline for the Neurodiagnostic Evaluation of the Child With a Simple Febrile Seizure. Pediatrics 127(2): 389–394', url: 'https://doi.org/10.1542/peds.2010-3318' },

  /* Onkologie */
  s3Mamma: { title: 'Leitlinienprogramm Onkologie (DKG, DKH, AWMF): S3-Leitlinie Früherkennung, Diagnostik, Therapie und Nachsorge des Mammakarzinoms, AWMF-Register 032-045OL, Aktualisierung 2025', url: 'https://www.leitlinienprogramm-onkologie.de/leitlinien/mammakarzinom' },
  s3Krk: { title: 'Leitlinienprogramm Onkologie (DKG, DKH, AWMF): S3-Leitlinie Kolorektales Karzinom, AWMF-Register 021-007OL, Version 2.1 (2019)', url: 'https://www.leitlinienprogramm-onkologie.de/leitlinien/kolorektales-karzinom' },

  /* Infektiologie / Intensivmedizin */
  s3Sepsis: { title: 'DSG, DIVI u. a.: S3-Leitlinie Sepsis – Prävention, Diagnose, Therapie und Nachsorge, AWMF-Register 079-001, Update 2025', url: awmf('079-001') },
  sepsis3: { title: 'Singer M. et al. (2016) The Third International Consensus Definitions for Sepsis and Septic Shock (Sepsis-3). JAMA 315(8): 801–810', url: 'https://doi.org/10.1001/jama.2016.0287' },
  krinkoMrsa: { title: 'KRINKO (2014) Empfehlungen zur Prävention und Kontrolle von Methicillin-resistenten Staphylococcus aureus-Stämmen (MRSA) in medizinischen und pflegerischen Einrichtungen. Bundesgesundheitsblatt 57: 696–732', url: 'https://www.rki.de/DE/Themen/Infektionskrankheiten/Krankenhaushygiene/KRINKO/Empfehlungen-der-KRINKO/Antibiotikaresistente-und-weitere-Erreger/Tabelle_MRSA.html' },
  rkiTb: { title: 'Robert Koch-Institut: RKI-Ratgeber Tuberkulose (aktualisierte Fassung, Epidemiologisches Bulletin 11/2024)', url: 'https://www.rki.de/DE/Aktuelles/Publikationen/RKI-Ratgeber/Ratgeber/Ratgeber_Tuberkulose.html' },
  s2kTb: { title: 'DZK, DGP: S2k-Leitlinie Tuberkulose im Erwachsenenalter, AWMF-Register 020-019, 2022', url: awmf('020-019') },
  ardsGlobal: { title: 'Matthay M. A. et al. (2024) A New Global Definition of Acute Respiratory Distress Syndrome. American Journal of Respiratory and Critical Care Medicine 209(1): 37–47', url: 'https://doi.org/10.1164/rccm.202303-0558WS' },
  ardsBerlin: { title: 'ARDS Definition Task Force (2012) Acute Respiratory Distress Syndrome: The Berlin Definition. JAMA 307(23): 2526–2533', url: 'https://doi.org/10.1001/jama.2012.5669' },
  schock: { title: 'Standl T. et al. (2018) Nomenklatur, Definition und Differenzierung der Schockformen. Deutsches Ärzteblatt International 115: 757–768', url: 'https://pubmed.ncbi.nlm.nih.gov/30573009/' }
} satisfies Record<string, SourceRef>

export type QKey = keyof typeof Q

export const STAND = '2026-12'

/** Metadaten eines Krankheitsbildes: genannte Quellen + Lehrbücher Herold und I care. Alles Entwurf. */
export function meta(...keys: QKey[]): ContentMeta {
  const all: QKey[] = [...keys, 'herold', 'icare']
  return { sources: [...new Set(all)].map((k) => Q[k]), stand: STAND, status: 'entwurf' }
}

export const HINWEIS = 'Lernsoftware – kein Ersatz für ärztliche Diagnose, Leitlinie oder hausinterne Standards. Keine Dosierungen, keine patientenbezogenen Therapieempfehlungen.'
