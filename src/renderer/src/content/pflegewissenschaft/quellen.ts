// Quellen des Moduls „Pflegewissenschaft“ – nur reale, überprüfbare Werke.
// Alle Lerntexte sind eigene Formulierungen (keine Übernahme geschützter Texte).
import type { ContentMeta, SourceRef } from '../../../../shared/content'

export const STAND = '2026-12'
/** Datum, an dem die Rechtsnormen auf gesetze-im-internet.de geprüft wurden */
export const RECHTSSTAND = '2026-12-11'

export const Q = {
  fiechterMeier: { title: 'Fiechter V., Meier M. (1981) Pflegeplanung. Eine Anleitung für die Praxis. Recom, Basel' },
  krohwinkel: { title: 'Krohwinkel M. (2013) Fördernde Prozesspflege mit integrierten ABEDLs. Forschung, Theorie und Praxis. Huber, Bern' },
  krohwinkel1993: { title: 'Krohwinkel M. (1993) Der pflegerische Pflegeprozess am Beispiel von Apoplexiekranken. Schriftenreihe des Bundesministeriums für Gesundheit Bd. 16. Nomos, Baden-Baden' },
  juchli: { title: 'Juchli L. Pflege. Praxis und Theorie der Gesundheits- und Krankenpflege. Thieme, Stuttgart (ATL-Konzept, in Anlehnung an Roper, Logan & Tierney)' },
  roper: { title: 'Roper N., Logan W. W., Tierney A. J. (1980) The Elements of Nursing. Churchill Livingstone, Edinburgh' },
  orem: { title: 'Orem D. E. Nursing: Concepts of Practice. Mosby, St. Louis (6. Aufl. 2001)' },
  henderson: { title: 'Henderson V. (1960) Basic Principles of Nursing Care. International Council of Nurses (ICN), Genf' },
  peplau: { title: 'Peplau H. E. (1952) Interpersonal Relations in Nursing. Putnam, New York' },
  antonovsky: { title: 'Antonovsky A. (1997) Salutogenese. Zur Entmystifizierung der Gesundheit. Dt. erweiterte Hrsg. von A. Franke. dgvt, Tübingen' },
  maslow: { title: 'Maslow A. H. (1943) A Theory of Human Motivation. Psychological Review 50(4): 370–396' },
  maslow1954: { title: 'Maslow A. H. (1954) Motivation and Personality. Harper & Row, New York' },
  behrensLanger: { title: 'Behrens J., Langer G. Evidence-based Nursing and Caring. Methoden und Ethik der Pflegepraxis und Versorgungsforschung. Hogrefe, Bern' },
  gordon: { title: 'Gordon M. Nursing Diagnosis: Process and Application. McGraw-Hill, New York (PES-Format)' },
  doran: { title: 'Doran G. T. (1981) There’s a S.M.A.R.T. way to write management’s goals and objectives. Management Review 70(11): 35–36' },
  einstep: { title: 'Projektbüro Ein-STEP: Strukturmodell zur Entbürokratisierung der Pflegedokumentation – Informations- und Schulungsunterlagen', url: 'https://www.ein-step.de' },
  bmgEntbuerokratisierung: { title: 'Bundesministerium für Gesundheit: Entbürokratisierung der Pflegedokumentation (Begriffe A–Z)', url: 'https://www.bundesgesundheitsministerium.de/service/begriffe-von-a-z/e/entbuerokratisierung-der-pflegedokumentation' },
  beauchamp: { title: 'Beauchamp T. L., Childress J. F. Principles of Biomedical Ethics. Oxford University Press, New York (8. Aufl. 2019)' },
  icn: { title: 'International Council of Nurses (2021) The ICN Code of Ethics for Nurses, revidiert 2021 (dt. Übersetzung: ICN-Ethikkodex für Pflegefachpersonen, DBfK/ÖGKV/SBK)', url: 'https://www.icn.ch/resources/publications-and-reports/icn-code-ethics-nurses' },
  steinkamp: { title: 'Steinkamp N., Gordijn B. Ethik in Klinik und Pflegeeinrichtung. Ein Arbeitsbuch. Luchterhand, Köln (Nimwegener Methode)' },
  barthel: { title: 'Mahoney F. I., Barthel D. W. (1965) Functional evaluation: the Barthel Index. Maryland State Medical Journal 14: 61–65' },
  icare: { title: 'I care – Pflege. Georg Thieme Verlag, Stuttgart (Kapitel Pflegeprozess, Pflegetheorien, Recht)' },
  thiemesPflege: { title: 'Thiemes Pflege. Das Lehrbuch für Pflegende in der Ausbildung. Georg Thieme Verlag, Stuttgart' },
  // Recht
  pflbg: { title: 'Pflegeberufegesetz (PflBG) vom 17.07.2017', url: 'https://www.gesetze-im-internet.de/pflbg/' },
  pflbg4: { title: 'PflBG § 4 Vorbehaltene Aufgaben, Pflegeprozessverantwortung', url: 'https://www.gesetze-im-internet.de/pflbg/__4.html' },
  pflbg4a: { title: 'PflBG § 4a Eigenverantwortliche Heilkundeausübung (eingefügt durch Gesetz zur Befugniserweiterung und Entbürokratisierung in der Pflege vom 22.12.2025, in Kraft seit 01.01.2026)', url: 'https://www.gesetze-im-internet.de/pflbg/__4a.html' },
  stgb203: { title: 'Strafgesetzbuch (StGB) § 203 Verletzung von Privatgeheimnissen', url: 'https://www.gesetze-im-internet.de/stgb/__203.html' },
  stgb239: { title: 'StGB § 239 Freiheitsberaubung', url: 'https://www.gesetze-im-internet.de/stgb/__239.html' },
  stgb229: { title: 'StGB § 229 Fahrlässige Körperverletzung', url: 'https://www.gesetze-im-internet.de/stgb/__229.html' },
  stgb323c: { title: 'StGB § 323c Unterlassene Hilfeleistung', url: 'https://www.gesetze-im-internet.de/stgb/__323c.html' },
  dsgvo: { title: 'Verordnung (EU) 2016/679 (Datenschutz-Grundverordnung, DSGVO), Art. 9 Verarbeitung besonderer Kategorien personenbezogener Daten', url: 'https://eur-lex.europa.eu/eli/reg/2016/679/oj' },
  bdsg22: { title: 'Bundesdatenschutzgesetz (BDSG) § 22 Verarbeitung besonderer Kategorien personenbezogener Daten', url: 'https://www.gesetze-im-internet.de/bdsg_2018/__22.html' },
  bgb630a: { title: 'Bürgerliches Gesetzbuch (BGB) §§ 630a–630h Behandlungsvertrag', url: 'https://www.gesetze-im-internet.de/bgb/__630a.html' },
  bgb630d: { title: 'BGB § 630d Einwilligung', url: 'https://www.gesetze-im-internet.de/bgb/__630d.html' },
  bgb630e: { title: 'BGB § 630e Aufklärungspflichten', url: 'https://www.gesetze-im-internet.de/bgb/__630e.html' },
  bgb630f: { title: 'BGB § 630f Dokumentation der Behandlung', url: 'https://www.gesetze-im-internet.de/bgb/__630f.html' },
  bgb630g: { title: 'BGB § 630g Einsichtnahme in die Patientenakte', url: 'https://www.gesetze-im-internet.de/bgb/__630g.html' },
  bgb823: { title: 'BGB § 823 Schadensersatzpflicht', url: 'https://www.gesetze-im-internet.de/bgb/__823.html' },
  bgb831: { title: 'BGB § 831 Haftung für den Verrichtungsgehilfen', url: 'https://www.gesetze-im-internet.de/bgb/__831.html' },
  bgb832: { title: 'BGB § 832 Haftung des Aufsichtspflichtigen', url: 'https://www.gesetze-im-internet.de/bgb/__832.html' },
  bgb1831: { title: 'BGB § 1831 Freiheitsentziehende Unterbringung und freiheitsentziehende Maßnahmen (seit 01.01.2023; zuvor § 1906 BGB)', url: 'https://www.gesetze-im-internet.de/bgb/__1831.html' },
  bgb1827: { title: 'BGB § 1827 Patientenverfügung', url: 'https://www.gesetze-im-internet.de/bgb/__1827.html' },
  arbschg: { title: 'Arbeitsschutzgesetz (ArbSchG), insbes. § 5 Beurteilung der Arbeitsbedingungen, § 15 Pflichten der Beschäftigten', url: 'https://www.gesetze-im-internet.de/arbschg/' },
  biostoffv: { title: 'Biostoffverordnung (BioStoffV)', url: 'https://www.gesetze-im-internet.de/biostoffv_2013/' },
  arbzg: { title: 'Arbeitszeitgesetz (ArbZG)', url: 'https://www.gesetze-im-internet.de/arbzg/' },
  jarbschg: { title: 'Jugendarbeitsschutzgesetz (JArbSchG)', url: 'https://www.gesetze-im-internet.de/jarbschg/' },
  muschg: { title: 'Mutterschutzgesetz (MuSchG)', url: 'https://www.gesetze-im-internet.de/muschg_2018/' }
} satisfies Record<string, SourceRef>

export const meta = (...sources: SourceRef[]): ContentMeta => ({ sources, stand: STAND, status: 'entwurf' })

export const FIKTIV_HINWEIS = 'Alle Personen, Namen und Anamnesen sind frei erfunden. Ähnlichkeiten mit realen Personen sind nicht beabsichtigt.'
export const RECHT_HINWEIS = 'Lerninhalt, keine Rechtsberatung. Gesetze ändern sich – maßgeblich ist der aktuelle Wortlaut auf gesetze-im-internet.de sowie die Regelungen Ihrer Einrichtung.'
