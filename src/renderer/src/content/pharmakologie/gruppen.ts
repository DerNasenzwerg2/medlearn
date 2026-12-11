import type { Gruppe, GruppeId } from './types'
import { Q, meta } from './quellen'

const m = meta(Q.luellmann, Q.aktories, Q.icare)

export const GRUPPEN: Gruppe[] = [
  { id: 'nichtopioide', klasse: 'Analgetika', name: 'Nicht-Opioid-Analgetika', kurz: 'Hemmen die Prostaglandinbildung; wirken schmerzlindernd und fiebersenkend, NSAR zusätzlich entzündungshemmend.', meta: m },
  { id: 'opioide', klasse: 'Analgetika', name: 'Opioid-Analgetika', kurz: 'Wirken über Opioidrezeptoren im zentralen Nervensystem; stark schmerzstillend, aber atemdepressiv und obstipierend.', meta: meta(Q.luellmann, Q.aktories, Q.icare, Q.btmvv) },
  { id: 'antibiotika', klasse: 'Antiinfektiva', name: 'Antibiotika', kurz: 'Hemmen das Wachstum von Bakterien oder töten sie ab – über Zellwand, Proteinbiosynthese oder DNA-Replikation.',
    endung: { muster: '-cillin · -floxacin', hinweis: '-cillin: Penicilline (z. B. Amoxicillin), -floxacin: Fluorchinolone (z. B. Ciprofloxacin). Cephalosporine beginnen meist mit „Cef-“.' }, meta: m },
  { id: 'ace-hemmer', klasse: 'Antihypertensiva', name: 'ACE-Hemmer', kurz: 'Hemmen das Angiotensin-Konversionsenzym und senken so Angiotensin II und Aldosteron.',
    endung: { muster: '-pril', hinweis: 'Ramipril, Enalapril, Lisinopril, Captopril …' }, meta: m },
  { id: 'sartane', klasse: 'Antihypertensiva', name: 'Sartane (AT₁-Antagonisten)', kurz: 'Blockieren den Angiotensin-II-Rezeptor Typ 1.',
    endung: { muster: '-sartan', hinweis: 'Candesartan, Valsartan, Losartan …' }, meta: m },
  { id: 'betablocker', klasse: 'Antihypertensiva', name: 'Betablocker', kurz: 'Blockieren β-Adrenozeptoren; senken Herzfrequenz, Kontraktionskraft und Reninfreisetzung.',
    endung: { muster: '-olol', hinweis: 'Metoprolol, Bisoprolol, Atenolol … (Carvedilol endet auf -ilol).' }, meta: m },
  { id: 'calciumantagonisten', klasse: 'Antihypertensiva', name: 'Calciumantagonisten', kurz: 'Hemmen spannungsabhängige Calciumkanäle in Gefäßmuskulatur und/oder Herz.',
    endung: { muster: '-dipin', hinweis: 'Dihydropyridine wie Amlodipin, Nifedipin. Verapamil (und Diltiazem) haben keine gemeinsame Endung.' }, meta: m },
  { id: 'heparine', klasse: 'Antikoagulanzien', name: 'Heparine', kurz: 'Verstärken die Wirkung von Antithrombin und hemmen so Gerinnungsfaktoren (Thrombin, Faktor Xa).',
    endung: { muster: '-parin', hinweis: 'Niedermolekulare Heparine: Enoxaparin, Dalteparin, Certoparin …' }, meta: m },
  { id: 'doak', klasse: 'Antikoagulanzien', name: 'Direkte orale Antikoagulanzien (DOAK)', kurz: 'Hemmen direkt Faktor Xa (-xaban) oder Thrombin (-gatran).',
    endung: { muster: '-xaban · -gatran', hinweis: 'Apixaban, Rivaroxaban, Edoxaban (Faktor Xa); Dabigatran (Thrombin).' }, meta: m },
  { id: 'vka', klasse: 'Antikoagulanzien', name: 'Vitamin-K-Antagonisten', kurz: 'Hemmen die Vitamin-K-abhängige Bildung von Gerinnungsfaktoren in der Leber; Steuerung über den INR.', meta: m },
  { id: 'diuretika', klasse: 'Diuretika', name: 'Diuretika', kurz: 'Steigern die Ausscheidung von Natrium und Wasser über die Niere.', meta: m },
  { id: 'antidepressiva', klasse: 'Psychopharmaka', name: 'Antidepressiva', kurz: 'Beeinflussen Serotonin- und/oder Noradrenalin-Übertragung; Wirkung auf die Stimmung erst nach Wochen.', meta: m },
  { id: 'antipsychotika', klasse: 'Psychopharmaka', name: 'Antipsychotika (Neuroleptika)', kurz: 'Blockieren v. a. Dopamin-D₂-Rezeptoren; gegen Wahn, Halluzinationen und Erregung.', meta: meta(Q.luellmann, Q.aktories, Q.icare, Q.priscus) },
  { id: 'antidiabetika', klasse: 'Antidiabetika', name: 'Orale Antidiabetika', kurz: 'Senken den Blutzucker bei Typ-2-Diabetes über unterschiedliche Mechanismen.',
    endung: { muster: '-gliflozin', hinweis: 'SGLT2-Hemmer: Empagliflozin, Dapagliflozin …' }, meta: meta(Q.luellmann, Q.aktories, Q.nvlDiabetes) },
  { id: 'insuline', klasse: 'Antidiabetika', name: 'Insuline', kurz: 'Ersetzen oder ergänzen körpereigenes Insulin; Einteilung nach Wirkeintritt und Wirkdauer.', meta: meta(Q.luellmann, Q.aktories, Q.nvlDiabetes, Q.apsAmts) },
  { id: 'ppi', klasse: 'Magen-Darm-Mittel', name: 'Protonenpumpenhemmer', kurz: 'Hemmen die Protonenpumpe der Belegzellen und senken so die Magensäure.',
    endung: { muster: '-prazol', hinweis: 'Pantoprazol, Omeprazol, Esomeprazol …' }, meta: m },
  { id: 'notfall', klasse: 'Notfallmedikamente', name: 'Notfallmedikamente', kurz: 'Arzneimittel, die in Notfallsituationen schnell verfügbar sein müssen (Notfallwagen, Reanimation).', meta: meta(Q.luellmann, Q.aktories, Q.ercAls2025) },
  { id: 'benzodiazepine', klasse: 'Sedativa', name: 'Benzodiazepine', kurz: 'Verstärken die hemmende Wirkung von GABA; angstlösend, sedierend, krampflösend, muskelentspannend.',
    endung: { muster: '-azepam · -zolam', hinweis: 'Lorazepam, Diazepam, Oxazepam; Midazolam, Alprazolam.' }, meta: meta(Q.luellmann, Q.aktories, Q.priscus) },
  { id: 'bronchodilatatoren', klasse: 'Atemwegstherapeutika', name: 'Bronchodilatatoren', kurz: 'Erweitern die Bronchien über β₂-Rezeptoren (Sympathomimetika) oder Muskarinrezeptoren (Anticholinergika).',
    endung: { muster: '-terol · -tropium', hinweis: 'β₂-Sympathomimetika: Formoterol, Salmeterol, Fenoterol (Ausnahme: Salbutamol); Anticholinergika: Ipratropium, Tiotropium.' }, meta: meta(Q.luellmann, Q.aktories, Q.nvlAsthma, Q.nvlCopd) }
]

export const GRUPPE: Record<GruppeId, Gruppe> = Object.fromEntries(GRUPPEN.map((g) => [g.id, g])) as Record<GruppeId, Gruppe>

/** Klassen in Anzeigereihenfolge */
export const KLASSEN = [...new Set(GRUPPEN.map((g) => g.klasse))]
