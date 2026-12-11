// Zusätzliche, real existierende Wirkstoffnamen für die Zuordnungsübung (nur Name → Gruppe).
// Sie sind nicht Teil der Bibliothek und dienen ausschließlich dem Erkennen typischer Namensendungen.
import type { GruppeId } from './types'

export interface Endungsbeispiel { name: string; gruppe: GruppeId }

export const ENDUNGS_BEISPIELE: Endungsbeispiel[] = [
  { name: 'Lisinopril', gruppe: 'ace-hemmer' }, { name: 'Captopril', gruppe: 'ace-hemmer' },
  { name: 'Losartan', gruppe: 'sartane' }, { name: 'Telmisartan', gruppe: 'sartane' }, { name: 'Irbesartan', gruppe: 'sartane' },
  { name: 'Atenolol', gruppe: 'betablocker' }, { name: 'Propranolol', gruppe: 'betablocker' }, { name: 'Nebivolol', gruppe: 'betablocker' },
  { name: 'Nifedipin', gruppe: 'calciumantagonisten' }, { name: 'Lercanidipin', gruppe: 'calciumantagonisten' },
  { name: 'Esomeprazol', gruppe: 'ppi' }, { name: 'Lansoprazol', gruppe: 'ppi' },
  { name: 'Edoxaban', gruppe: 'doak' },
  { name: 'Dalteparin', gruppe: 'heparine' },
  { name: 'Dapagliflozin', gruppe: 'antidiabetika' },
  { name: 'Levofloxacin', gruppe: 'antibiotika' }, { name: 'Flucloxacillin', gruppe: 'antibiotika' },
  { name: 'Oxazepam', gruppe: 'benzodiazepine' }, { name: 'Alprazolam', gruppe: 'benzodiazepine' },
  { name: 'Formoterol', gruppe: 'bronchodilatatoren' }, { name: 'Salmeterol', gruppe: 'bronchodilatatoren' }
]
