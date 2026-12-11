// Quellen des Moduls „Pharmakologie“. Nur reale, überprüfbare Werke; Texte sind eigene,
// vereinfachte Formulierungen für Pflege-Auszubildende (kein Ersatz für die Fachinformation).
import type { ContentMeta, SourceRef } from '../../../../shared/content'

export const STAND = '2026-12'

export const Q = {
  luellmann: { title: 'Lüllmann H., Mohr K., Hein L.: Pharmakologie und Toxikologie. Arzneimittelwirkungen verstehen – Medikamente gezielt einsetzen. Georg Thieme Verlag, Stuttgart' },
  aktories: { title: 'Aktories K., Flockerzi V., Förstermann U., Hofmann F. (Hrsg.): Allgemeine und spezielle Pharmakologie und Toxikologie. Elsevier (Urban & Fischer), München' },
  icare: { title: 'I care Pharmakologie. Georg Thieme Verlag, Stuttgart (Lehrbuch für Pflegeberufe)' },
  fachinfo: { title: 'Fachinformationen der jeweiligen Arzneimittel (Zusammenfassung der Merkmale des Arzneimittels), Rote Liste Service GmbH', url: 'https://www.fachinfo.de' },
  bfarmRhb: { title: 'Bundesinstitut für Arzneimittel und Medizinprodukte (BfArM): Rote-Hand-Briefe und Risikoinformationen', url: 'https://www.bfarm.de/DE/Arzneimittel/Pharmakovigilanz/Risikoinformationen/_node.html' },
  priscus: { title: 'Mann N.-K., Mathes T., Sönnichsen A. et al. (2023) Potentially inadequate medications in the elderly: PRISCUS 2.0 – first update of the PRISCUS list. Deutsches Ärzteblatt International', url: 'https://doi.org/10.3238/arztebl.m2022.0377' },
  ercAls2025: { title: 'Soar J., Böttiger B. W., Carli P. et al. (2025) European Resuscitation Council Guidelines 2025 Adult Advanced Life Support. Resuscitation 215 (Suppl 1): 110769', url: 'https://doi.org/10.1016/j.resuscitation.2025.110769' },
  nvlDiabetes: { title: 'Bundesärztekammer, KBV, AWMF: Nationale VersorgungsLeitlinie Typ-2-Diabetes', url: 'https://www.leitlinien.de/themen/diabetes' },
  nvlAsthma: { title: 'Bundesärztekammer, KBV, AWMF: Nationale VersorgungsLeitlinie Asthma', url: 'https://www.leitlinien.de/themen/asthma' },
  nvlCopd: { title: 'Bundesärztekammer, KBV, AWMF: Nationale VersorgungsLeitlinie COPD', url: 'https://www.leitlinien.de/themen/copd' },
  btmvv: { title: 'Betäubungsmittel-Verschreibungsverordnung (BtMVV), Bundesministerium der Justiz', url: 'https://www.gesetze-im-internet.de/btmvv_1998/' },
  apsAmts: { title: 'Aktionsbündnis Patientensicherheit e. V. (2022) Handlungsempfehlung: Arzneimitteltherapiesicherheit im Krankenhaus. Aktualisierte Fassung 2022', url: 'https://www.aps-ev.de' },
  tallMan: { title: 'Heck J., Groh A., Stichtenoth D. O., Krause O. (2021) Proposal of a Tall Man letter list for German-speaking countries. European Journal of Clinical Pharmacology 77: 1247–1249', url: 'https://pubmed.ncbi.nlm.nih.gov/33501509/' },
  doccheck10R: { title: 'DocCheck Flexikon: 10-R-Regel und 6-R-Regel (Zusammenstellung der Varianten)', url: 'https://flexikon.doccheck.com/de/10-R-Regel' },
  isoTropfen: { title: 'DIN EN ISO 8536-4: Infusionsgeräte zur medizinischen Verwendung – Teil 4: Infusionsgeräte zur einmaligen Verwendung mit Schwerkraftförderung (Tropfenkalibrierung: 20 Tropfen destilliertes Wasser ≙ 1 ml)' }
} satisfies Record<string, SourceRef>

export const meta = (...s: SourceRef[]): ContentMeta => ({ sources: s, stand: STAND, status: 'entwurf' })

/** Standard-Quellen eines Wirkstoffeintrags, ergänzt um spezifische */
export const wMeta = (...extra: SourceRef[]): ContentMeta => meta(Q.luellmann, Q.aktories, Q.fachinfo, ...extra)

export const HINWEIS = 'Lernsoftware – kein Ersatz für Fachinformation, ärztliche Anordnung oder hausinterne Standards. Es werden bewusst keine Dosierungen genannt.'
