// Quellen des Moduls „Notfallmedizin“ (EKG, Monitor, Schemata).
// Nur reale, überprüfbare Werke. Eigene, vereinfachte Formulierungen für Pflege-Auszubildende.
import type { ContentMeta, SourceRef } from '../../../../shared/content'

export const STAND = '2026-12'

export const Q = {
  ercBls2025: {
    title: 'Smyth M. A., van Goor S., Hansen C. M. et al. (2025) European Resuscitation Council Guidelines 2025 Adult Basic Life Support. Resuscitation 215 (Suppl 1): 110771',
    url: 'https://doi.org/10.1016/j.resuscitation.2025.110771'
  },
  ercAls2025: {
    title: 'Soar J., Böttiger B. W., Carli P. et al. (2025) European Resuscitation Council Guidelines 2025 Adult Advanced Life Support. Resuscitation 215 (Suppl 1): 110769',
    url: 'https://doi.org/10.1016/j.resuscitation.2025.110769'
  },
  ercSummary2025: {
    title: 'European Resuscitation Council (2025) European Resuscitation Council Guidelines 2025 Executive Summary. Resuscitation 215 (Suppl 1): 110770',
    url: 'https://doi.org/10.1016/j.resuscitation.2025.110770'
  },
  ercBls2021: {
    title: 'Olasveengen T. M., Semeraro F., Ristagno G. et al. (2021) European Resuscitation Council Guidelines 2021: Basic Life Support. Resuscitation 161: 98–114',
    url: 'https://doi.org/10.1016/j.resuscitation.2021.02.009'
  },
  rcukBls2025: {
    title: 'Resuscitation Council UK (2025) Adult basic life support guidelines (auf Grundlage der ERC-Leitlinien 2025)',
    url: 'https://www.resus.org.uk/professional-library/2025-resuscitation-guidelines/adult-basic-life-support-guidelines'
  },
  news2: {
    title: 'Royal College of Physicians (2017) National Early Warning Score (NEWS) 2: Standardising the assessment of acute-illness severity in the NHS. Updated report of a working party. RCP, London',
    url: 'https://www.rcp.ac.uk/resources/national-early-warning-score-news-2/'
  },
  gcs1974: { title: 'Teasdale G., Jennett B. (1974) Assessment of coma and impaired consciousness. A practical scale. Lancet 2 (7872): 81–84' },
  gcs2014: { title: 'Teasdale G., Maas A., Lecky F., Manley G., Stocchetti N., Murray G. (2014) The Glasgow Coma Scale at 40 years: standing the test of time. Lancet Neurology 13 (8): 844–854' },
  gcsWeb: { title: 'Glasgow Coma Scale – offizielle Informationsseite (Institute of Neurological Sciences, Glasgow)', url: 'https://www.glasgowcomascale.org/' },
  thim: { title: 'Thim T., Krarup N. H. V., Grove E. L., Rohde C. V., Løfgren B. (2012) Initial assessment and treatment with the Airway, Breathing, Circulation, Disability, Exposure (ABCDE) approach. International Journal of General Medicine 5: 117–121' },
  atls: { title: 'American College of Surgeons, Committee on Trauma (2018) ATLS – Advanced Trauma Life Support. Student Course Manual. 10. Aufl., Chicago' },
  phtls: { title: 'NAEMT (Hrsg.) PHTLS – Prehospital Trauma Life Support. 9. Aufl. (2019), Jones & Bartlett Learning, Burlington (xABCDE, SAMPLE, OPQRST)' },
  escAf2024: { title: 'Van Gelder I. C., Rienstra M., Bunting K. V. et al. (2024) 2024 ESC Guidelines for the management of atrial fibrillation. European Heart Journal 45 (36): 3314–3414' },
  escPacing2021: { title: 'Glikson M., Nielsen J. C., Kronborg M. B. et al. (2021) 2021 ESC Guidelines on cardiac pacing and cardiac resynchronization therapy. European Heart Journal 42 (35): 3427–3520' },
  escVa2022: { title: 'Zeppenfeld K., Tfelt-Hansen J., de Riva M. et al. (2022) 2022 ESC Guidelines for the management of patients with ventricular arrhythmias and the prevention of sudden cardiac death. European Heart Journal 43 (40): 3997–4126' },
  escAcs2023: { title: 'Byrne R. A., Rossello X., Coughlan J. J. et al. (2023) 2023 ESC Guidelines for the management of acute coronary syndromes. European Heart Journal 44 (38): 3720–3826' },
  udmi4: { title: 'Thygesen K., Alpert J. S., Jaffe A. S. et al. (2019) Fourth universal definition of myocardial infarction (2018). European Heart Journal 40 (3): 237–269' },
  ekgIsabel: { title: 'Schuster H.-P., Trappe H.-J. EKG-Kurs für Isabel. Georg Thieme Verlag, Stuttgart' },
  icare: { title: 'I care – Pflege. Georg Thieme Verlag, Stuttgart (Kapitel Notfallsituationen und Herz-Kreislauf-System)' }
} satisfies Record<string, SourceRef>

export const meta = (...sources: SourceRef[]): ContentMeta => ({ sources, stand: STAND, status: 'entwurf' })

export const SIMULIERT_HINWEIS = 'Alle Kurven sind synthetisch erzeugt (simuliert) und vereinfacht. Lernsoftware – kein Medizinprodukt, nicht zur Befundung realer Patientinnen und Patienten.'
