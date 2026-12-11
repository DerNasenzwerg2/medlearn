// Quellen der Stationsfälle. Nur überprüfte Angaben (Websuche Dezember 2026).
import type { ContentMeta, SourceRef } from '../../../../shared/content'

export const STAND = '2026-12'

export const Q = {
  news2: { title: 'Royal College of Physicians (2017) National Early Warning Score (NEWS) 2: Standardising the assessment of acute-illness severity in the NHS. RCP, London (Schwellen und Reaktionen laut Executive Summary; nicht für Kinder unter 16 Jahren und Schwangere)', url: 'https://www.rcp.ac.uk/media/ctulqqbn/news2-executive-summary_0.pdf' },
  who2007: { title: 'WHO Collaborating Centre for Patient Safety Solutions (2007) Communication During Patient Hand-Overs. Patient Safety Solutions Vol. 1, Solution 3' },
  nvlHi: { title: 'Bundesärztekammer, KBV, AWMF: Nationale VersorgungsLeitlinie Chronische Herzinsuffizienz, Version 4.0 (2023), AWMF-Register-Nr. nvl-006 (u. a. Empfehlung 5-17: tägliche Gewichtskontrolle und Dokumentation)', url: 'https://www.leitlinien.de/themen/herzinsuffizienz' },
  nvlHiPatient: { title: 'NVL-Programm: Patientenblatt „Herzschwäche: Warum ist eine regelmäßige Gewichtskontrolle wichtig?“ (Gewichtszunahme > 1 kg über Nacht, > 2 kg in 3 Tagen, > 2,5 kg in einer Woche: ärztlichen Rat einholen)', url: 'https://leitlinien.de/themen/herzinsuffizienz/patientenblaetter/regelmaessige-gewichtskontrolle' },
  escAf: { title: 'Van Gelder I. C. et al. (2024) 2024 ESC Guidelines for the management of atrial fibrillation. European Heart Journal 45(36): 3314–3414' },
  krinkoVap: { title: 'KRINKO beim Robert Koch-Institut (2013) Prävention der nosokomialen beatmungsassoziierten Pneumonie. Bundesgesundheitsblatt 56(11): 1578–1590. doi:10.1007/s00103-013-1846-7', url: 'https://link.springer.com/content/pdf/10.1007/s00103-013-1846-7.pdf' },
  das: { title: 'DGAI, DIVI u. a.: S3-Leitlinie Analgesie, Sedierung und Delirmanagement in der Intensivmedizin (DAS-Leitlinie), AWMF-Register-Nr. 001-012' },
  dnqpSchmerz: { title: 'DNQP (2020) Expertenstandard Schmerzmanagement in der Pflege – Aktualisierung 2020. Hochschule Osnabrück' },
  dnqpSturz: { title: 'DNQP (2022) Expertenstandard Sturzprophylaxe in der Pflege – 2. Aktualisierung 2022. Hochschule Osnabrück (u. a. jeden Sturz dokumentieren und analysieren, Sturzrisiko nach einem Sturz erneut einschätzen)' },
  dnqpWunden: { title: 'DNQP (2025) Expertenstandard Pflege von Menschen mit chronischen Wunden – 2. Aktualisierung 2025. Hochschule Osnabrück' },
  vte: { title: 'AWMF S3-Leitlinie Prophylaxe der venösen Thromboembolie (VTE), AWMF-Register-Nr. 003-001' },
  iwgdf: { title: 'Schaper N. C. et al. (2024) Practical guidelines on the prevention and management of diabetes-related foot disease (IWGDF 2023 update). Diabetes/Metabolism Research and Reviews 40(3): e3657' },
  ng232: { title: 'NICE (2023) Head injury: assessment and early management. NICE guideline NG232 (Personen unter Antikoagulation: Bildgebung erwägen, zeitnah nach Bestätigung der Antikoagulation)', url: 'https://www.nice.org.uk/guidance/ng232' },
  bgb1831: { title: '§ 1831 BGB – Freiheitsentziehende Unterbringung und freiheitsentziehende Maßnahmen (Genehmigung des Betreuungsgerichts; ohne Genehmigung nur bei Gefahr im Aufschub, Genehmigung unverzüglich nachholen; Abs. 4: mechanische Vorrichtungen, Medikamente u. a. über längeren Zeitraum oder regelmäßig)', url: 'https://www.gesetze-im-internet.de/bgb/__1831.html' },
  bverfg2018: { title: 'BVerfG, Urteil vom 24. Juli 2018 – 2 BvR 309/15, 2 BvR 502/16 (5- und 7-Punkt-Fixierung von nicht nur kurzfristiger Dauer – absehbar über etwa eine halbe Stunde – braucht richterliche Entscheidung; Eins-zu-eins-Betreuung, Dokumentation, Hinweis auf gerichtliche Überprüfbarkeit)', url: 'https://www.bundesverfassungsgericht.de/SharedDocs/Pressemitteilungen/DE/2018/bvg18-062.html' },
  s3Zwang: { title: 'DGPPN: S3-Leitlinie Verhinderung von Zwang – Prävention und Therapie aggressiven Verhaltens bei Erwachsenen, AWMF-Register-Nr. 038-022 (Aktualisierung 2026)' },
  nvlDepression: { title: 'Bundesärztekammer, KBV, AWMF: Nationale VersorgungsLeitlinie Unipolare Depression, 3. Auflage, Version 3.2, AWMF-Register-Nr. nvl-005 (u. a. Empfehlung 2-11: Suizidalität regelmäßig und direkt ansprechen – aktives Fragen löst keine Suizidalität aus)', url: 'https://www.leitlinien.de/themen/depression' },
  ercPls: { title: 'Van de Voorde P. et al. (2021) Lebensrettende Maßnahmen bei Kindern (Paediatric Life Support, PLS). Leitlinien des European Resuscitation Council 2021. Notfall + Rettungsmedizin 24: 650–719. doi:10.1007/s10049-021-00887-9 (Tab. 1–2: altersspezifische Normwerte Atem- und Herzfrequenz)' },
  niceCg84: { title: 'NICE (2009, aktualisiert) Diarrhoea and vomiting caused by gastroenteritis in under 5s: diagnosis and management. Clinical guideline CG84 (Tabelle zur Einschätzung der Dehydratation)', url: 'https://www.nice.org.uk/guidance/cg84' }
} satisfies Record<string, SourceRef>

export const meta = (...sources: SourceRef[]): ContentMeta => ({ sources, stand: STAND, status: 'entwurf' })

export const FIKTIV_HINWEIS = 'Alle Personen, Namen, Orte und Verläufe sind frei erfunden. Ähnlichkeiten mit realen Personen sind nicht beabsichtigt.'
export const ROLLEN_HINWEIS = 'Diagnosestellung, Medikamentenanordnung und Dosierung liegen beim ärztlichen Dienst. Die Fälle zeigen ärztliche Schritte nur als Teamhandlung und enthalten bewusst keine Dosierungen. Einrichtungsinterne Standards gehen vor.'
