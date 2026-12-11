// Vertrag zwischen EKG-/Monitor-Engine (ecg/*, monitor/*) und den Schockraum-Fällen (faelle/*).
// Beide Teile werden parallel entwickelt – diese Datei nur additiv ändern.

export type RhythmId =
  | 'sinus' | 'sinustachykardie' | 'sinusbradykardie'
  | 'vorhofflimmern' | 'vorhofflattern'
  | 'avb1' | 'avb2-wenckebach' | 'avb2-mobitz' | 'avb3'
  | 'vt' | 'kammerflimmern' | 'asystolie'
  /** Sinusrhythmus mit ST-Hebung (für Fälle mit akutem Koronarsyndrom; im 12-Kanal-EKG regional) */
  | 'stemi-inferior' | 'stemi-anterior'
  /** organisierter Rhythmus ohne Puls – im EKG wie der angegebene Grundrhythmus, Monitor zeigt keine Pulskurve */
  | 'pea'

export interface RhythmSpec {
  id: RhythmId
  /** Kammerfrequenz /min (bei VHF Mittelwert; bei Kammerflimmern/Asystolie ignoriert) */
  hr?: number
  /** Überleitungsverhältnis beim Vorhofflattern, z. B. 2 für 2:1 */
  conduction?: number
  /** Zufallssaat, damit eine Aufgabe reproduzierbar dieselbe Kurve zeigt */
  seed?: number
  /** (additiv) nur bei 'pea': Grundrhythmus im EKG, Standard 'sinus' */
  base?: RhythmId
}

/** (additiv) Ableitungen des 12-Kanal-EKG */
export type LeadId = 'I' | 'II' | 'III' | 'aVR' | 'aVL' | 'aVF' | 'V1' | 'V2' | 'V3' | 'V4' | 'V5' | 'V6'


export interface Vitals {
  rhythm: RhythmSpec
  /** Herzfrequenz-Anzeige; null = „---“ (z. B. Kammerflimmern) */
  hr: number | null
  spo2: number | null
  rr: number | null            // Atemfrequenz /min
  nibp: { sys: number; dia: number } | null
  temp: number | null          // °C
  etco2: number | null         // mmHg; null = nicht angeschlossen
  /** Pulskurve (Pleth) vorhanden */
  pulse: boolean
}

/*
  Öffentliche Komponenten (Default-Exporte bzw. benannte Exporte):

  import { EcgStrip } from '../ecg/EcgStrip'
    <EcgStrip rhythm={RhythmSpec} width={number} height={number} mode="live" | "static" seconds={number}
              grid={boolean} color?={string} />
    - "live": laufende Kurve wie am Monitor (requestAnimationFrame, Löschbalken)
    - "static": Papierstreifen 25 mm/s mit Raster zum Befunden

  import { PatientMonitor } from '../monitor/PatientMonitor'
    <PatientMonitor vitals={Vitals} alarms?={boolean} compact?={boolean} />
    - Werte ändern sich weich, Alarme (Grenzwerte) dezent blinkend, Ton nur wenn Einstellung „Ton“ an

  import { Ecg12 } from '../ecg/Ecg12'
    <Ecg12 rhythm={RhythmSpec} width={number} />   // 12-Kanal-Ansicht (normal, stemi-inferior, stemi-anterior)

  import { RHYTHMS } from '../ecg/rhythms'
    RHYTHMS: Record<RhythmId, { name: string; kurz: string; kriterien: string[]; bedeutung: string; meta: ContentMeta }>
*/
