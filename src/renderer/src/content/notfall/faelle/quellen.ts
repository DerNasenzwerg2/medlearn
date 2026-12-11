// Quellen der Schockraum-Fälle. Nur überprüfte Angaben (Websuche Dezember 2026, siehe Rückmeldung).
import type { ContentMeta, SourceRef } from '../../../../../shared/content'

export const STAND = '2026-12'

export const Q = {
  ercAls: { title: 'Soar J. et al. (2025) European Resuscitation Council Guidelines 2025 Adult Advanced Life Support. Resuscitation 215 Suppl 1: 110769. doi:10.1016/j.resuscitation.2025.110769', url: 'https://pubmed.ncbi.nlm.nih.gov/41117572/' },
  ercExec: { title: 'European Resuscitation Council Guidelines 2025 Executive Summary. Resuscitation 215 Suppl 1: 110770. doi:10.1016/j.resuscitation.2025.110770', url: 'https://pubmed.ncbi.nlm.nih.gov/41117573/' },
  escAcs: { title: 'Byrne R. A. et al. (2023) 2023 ESC Guidelines for the management of acute coronary syndromes. European Heart Journal 44(38): 3720–3826. doi:10.1093/eurheartj/ehad191' },
  escAf: { title: 'Van Gelder I. C. et al. (2024) 2024 ESC Guidelines for the management of atrial fibrillation developed in collaboration with the European Association for Cardio-Thoracic Surgery (EACTS). European Heart Journal 45(36): 3314–3414.' },
  escPacing: { title: 'Glikson M. et al. (2021) 2021 ESC Guidelines on cardiac pacing and cardiac resynchronization therapy. European Heart Journal 42(35): 3427–3520. doi:10.1093/eurheartj/ehab364' },
  ssc: { title: 'Evans L. et al. (2021) Surviving Sepsis Campaign: International Guidelines for Management of Sepsis and Septic Shock 2021. Critical Care Medicine 49(11): e1063–e1143. doi:10.1097/CCM.0000000000005337', url: 'https://pubmed.ncbi.nlm.nih.gov/34605781/' },
  news2: { title: 'Royal College of Physicians (2017) National Early Warning Score (NEWS) 2: Standardising the assessment of acute-illness severity in the NHS. RCP, London' },
  s3Polytrauma: { title: 'Deutsche Gesellschaft für Unfallchirurgie (federführend): S3-Leitlinie Polytrauma/Schwerverletzten-Behandlung. AWMF-Register-Nr. 187-023, Version 5.0 (Überarbeitung 11/2025)' },
  atls: { title: 'American College of Surgeons, Committee on Trauma (2018) ATLS – Advanced Trauma Life Support. Student Course Manual, 10. Auflage. Chicago' },
  who2007: { title: 'WHO Collaborating Centre for Patient Safety Solutions (2007) Communication During Patient Hand-Overs. Patient Safety Solutions Vol. 1, Solution 3' }
} satisfies Record<string, SourceRef>

export const meta = (...sources: SourceRef[]): ContentMeta => ({ sources, stand: STAND, status: 'entwurf' })

export const FIKTIV_HINWEIS = 'Alle Personen, Namen und Verläufe sind frei erfunden. Ähnlichkeiten mit realen Personen sind nicht beabsichtigt.'
export const ROLLEN_HINWEIS = 'Diagnosestellung, Medikamentenanordnung und die Entscheidung zur Defibrillation liegen beim ärztlichen Team-Leader. Die Fälle zeigen ärztliche Schritte nur als Teamhandlung und enthalten bewusst keine Dosierungen.'
