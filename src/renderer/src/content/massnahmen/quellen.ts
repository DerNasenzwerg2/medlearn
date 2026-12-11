// Quellen des Moduls „Pflegerische Maßnahmen“. Nur reale, überprüfbare Quellen.
// DNQP-Expertenstandards: nur Themenzuordnung und eigene, knappe Lernzusammenfassung – keine Übernahme geschützter Texte.
import type { ContentMeta, SourceRef } from '../../../../shared/content'

export const STAND = '2026-12'
/** Datum der Recherche zum Aktualisierungsstand der Expertenstandards */
export const RECHERCHE = '2026-12-11'

export const Q = {
  dnqp: { title: 'Deutsches Netzwerk für Qualitätsentwicklung in der Pflege (DNQP), Hochschule Osnabrück: Expertenstandards und Auditinstrumente', url: 'https://www.dnqp.de/expertenstandards-und-auditinstrumente/' },
  dnqpDekubitus: { title: 'DNQP (2017) Expertenstandard Dekubitusprophylaxe in der Pflege, 2. Aktualisierung', url: 'https://www.dnqp.de/expertenstandards-und-auditinstrumente/' },
  dnqpSturz: { title: 'DNQP (2022) Expertenstandard Sturzprophylaxe in der Pflege, 2. Aktualisierung', url: 'https://www.dnqp.de/expertenstandards-und-auditinstrumente/' },
  dnqpSchmerz: { title: 'DNQP (2020) Expertenstandard Schmerzmanagement in der Pflege, Aktualisierung 2020', url: 'https://www.dnqp.de/expertenstandards-und-auditinstrumente/' },
  dnqpEntlassung: { title: 'DNQP (2019) Expertenstandard Entlassungsmanagement in der Pflege, 2. Aktualisierung', url: 'https://www.dnqp.de/expertenstandards-und-auditinstrumente/' },
  dnqpKontinenz: { title: 'DNQP (2024) Expertenstandard Kontinenzförderung in der Pflege, Aktualisierung 2024', url: 'https://www.dnqp.de/expertenstandards-und-auditinstrumente/' },
  dnqpErnaehrung: { title: 'DNQP (2017) Expertenstandard Ernährungsmanagement zur Sicherung und Förderung der oralen Ernährung in der Pflege, 1. Aktualisierung', url: 'https://www.dnqp.de/expertenstandards-und-auditinstrumente/' },
  dnqpWunden: { title: 'DNQP (2025) Expertenstandard Pflege von Menschen mit chronischen Wunden, 2. Aktualisierung', url: 'https://www.dnqp.de/expertenstandards-und-auditinstrumente/' },
  dnqpMund: { title: 'DNQP (2023) Expertenstandard Förderung der Mundgesundheit in der Pflege (Stand August 2021, abschließende Veröffentlichung 2023)', url: 'https://www.dnqp.de/expertenstandards-und-auditinstrumente/' },
  dnqpHaut: { title: 'DNQP (2024) Expertenstandard Erhaltung und Förderung der Hautintegrität in der Pflege', url: 'https://www.dnqp.de/expertenstandards-und-auditinstrumente/' },
  esMobilitaet: { title: 'Expertenstandard nach § 113a SGB XI „Erhaltung und Förderung der Mobilität in der Pflege“, entwickelt vom DNQP im Auftrag der Vertragsparteien (aktualisierte Fassung 2020)', url: 'https://www.gs-qsa-pflege.de' },
  krinkoHaende: { title: 'KRINKO (2016) Händehygiene in Einrichtungen des Gesundheitswesens. Bundesgesundheitsblatt 59: 1189–1220', url: 'https://www.rki.de/DE/Themen/Infektionskrankheiten/Krankenhaushygiene/KRINKO/Empfehlungen-der-KRINKO/Basishygiene/Tabelle_Haendehyg_Rili.html' },
  krinkoInfektion: { title: 'KRINKO (2015, ergänzt 2023) Infektionsprävention im Rahmen der Pflege und Behandlung von Patienten mit übertragbaren Krankheiten', url: 'https://www.rki.de/DE/Themen/Infektionskrankheiten/Krankenhaushygiene/KRINKO/Empfehlungen-der-KRINKO/Basishygiene/Tabelle_Infpraev_Pflege.html' },
  krinkoFlaechen: { title: 'KRINKO (2022) Anforderungen an die Hygiene bei der Reinigung und Desinfektion von Flächen', url: 'https://rki.de/DE/Themen/Infektionskrankheiten/Krankenhaushygiene/KRINKO/Empfehlungen-der-KRINKO/Basishygiene/Tabelle_Basishyg_Anforderungen.html' },
  who2009: { title: 'WHO (2009) WHO Guidelines on Hand Hygiene in Health Care. World Health Organization, Genf', url: 'https://www.who.int/publications/i/item/9789241597906' },
  mpbetreibv: { title: 'Medizinprodukte-Betreiberverordnung (MPBetreibV) vom 14.02.2025, in Kraft seit 20.02.2025 (ersetzt die MPBetreibV von 1998), § 4 Allgemeine Anforderungen', url: 'https://www.gesetze-im-internet.de/mpbetreibv_2025/__4.html' },
  awmfVte: { title: 'AWMF S3-Leitlinie Prophylaxe der venösen Thromboembolie (VTE), Register-Nr. 003-001, Version 4.0, Januar 2026', url: 'https://register.awmf.org/de/leitlinien/detail/003-001' },
  braden: { title: 'Bergstrom N., Braden B. J., Laguzza A., Holman V. (1987) The Braden Scale for Predicting Pressure Sore Risk. Nursing Research 36(4): 205–210' },
  sralabBraden: { title: 'Shirley Ryan AbilityLab: Rehabilitation Measures Database – Braden Scale (Übersicht zu Studien und Schwellenwerten)', url: 'https://www.sralab.org/rehabilitation-measures/braden-scale-pressure-ulcer' },
  epuap: { title: 'EPUAP, NPIAP, PPPIA (2019) Prevention and Treatment of Pressure Ulcers/Injuries: Clinical Practice Guideline. The International Guideline', url: 'https://internationalguideline.com' },
  palliativS3: { title: 'Leitlinienprogramm Onkologie (DKG, DKH, AWMF): S3-Leitlinie Palliativmedizin für Patienten mit einer nicht-heilbaren Krebserkrankung, AWMF-Register 128-001OL', url: 'https://www.leitlinienprogramm-onkologie.de/leitlinien/palliativmedizin' },
  whoPalliativ: { title: 'WHO (2002) Definition of Palliative Care. World Health Organization', url: 'https://www.who.int/health-topics/palliative-care' },
  icare: { title: 'I care – Pflege. Georg Thieme Verlag, Stuttgart (Kapitel Prophylaxen, Pflegetechniken, Hygiene)' },
  thiemesPflege: { title: 'Thiemes Pflege. Das Lehrbuch für Pflegende in der Ausbildung. Georg Thieme Verlag, Stuttgart' }
} satisfies Record<string, SourceRef>

export const meta = (...sources: SourceRef[]): ContentMeta => ({ sources, stand: STAND, status: 'entwurf' })

export const PRAXIS_HINWEIS = 'Lernsoftware – kein Ersatz für Praxisanleitung, ärztliche Anordnung oder die Standards Ihrer Einrichtung. Abläufe können sich je nach Haus unterscheiden.'
