import { describe, expect, it } from 'vitest'
import {
  FACHBEREICH, FACHBEREICHE, KRANKHEITEN, KRANKHEIT_FRAGEN, PUNKTE, fragenZu, krankheitById, sucheKrankheiten, topicFor, type TextPunkt
} from '../src/renderer/src/content/krankheitslehre'
import { structureById } from '../src/renderer/src/content/anatomie'
import manifest from '../src/renderer/src/content/anatomie/modelManifest.json'

const eindeutig = (a: string[]): boolean => new Set(a).size === a.length

/**
 * Muster, die auf Dosierungsangaben hindeuten. Laborwerte (mg/dl, mmol/l) und Gewichtsangaben in kg
 * (z. B. Gewichtskontrolle bei Herzinsuffizienz) sind keine Dosierungen und daher ausgenommen.
 */
const DOSIS = [
  /\d\s*(mg|µg|mcg|ug|ng|g|IE|I\.E\.|ml)\b(?!\s*\/\s*dl)/i,
  /\d\s*mmol\b(?!\s*\/\s*l)/i,
  /\/\s*kg/i, /pro\s+kg/i, /kg\s*KG/i,
  /\d+\s*(x|×|mal)\s*(tägl|pro\s+tag|am\s+tag)/i,
  /(ein|zwei|drei|vier)mal\s+(tägl|pro\s+tag)/i,
  /maximal(e)?\s+(tages)?dosis/i,
  /\bdosis\s+(von|beträgt)/i
]

const TEXT_PUNKTE = PUNKTE.filter((p) => p.key !== 'quellen').map((p) => p.key as TextPunkt)
const MODELL_IDS = new Set(Object.values((manifest as unknown as { sets: Record<string, { parts: { id: string }[] }> }).sets).flatMap((s) => s.parts.map((p) => p.id)))

function alleTexte(k: (typeof KRANKHEITEN)[number]): string[] {
  return [
    k.name, k.kurz, k.aktualitaet, ...k.synonyme, ...TEXT_PUNKTE.flatMap((p) => k[p]), ...k.atlas.map((a) => a.rolle), k.atlasHinweis ?? '',
    ...k.fragen.flatMap((f) => [f.frage, f.erklaerung, ...f.optionen])
  ]
}

describe('Krankheitslehre – Katalog', () => {
  it('14 Fachbereiche mit je mindestens zwei Krankheitsbildern, insgesamt 30–45', () => {
    expect(FACHBEREICHE).toHaveLength(14)
    expect(eindeutig(FACHBEREICHE.map((f) => f.id))).toBe(true)
    for (const f of FACHBEREICHE) expect(KRANKHEITEN.filter((k) => k.fachbereich === f.id).length, f.id).toBeGreaterThanOrEqual(2)
    expect(KRANKHEITEN.length).toBeGreaterThanOrEqual(30)
    expect(KRANKHEITEN.length).toBeLessThanOrEqual(45)
  })

  it('eindeutige IDs und Namen, URL-taugliche IDs', () => {
    expect(eindeutig(KRANKHEITEN.map((k) => k.id))).toBe(true)
    expect(eindeutig(KRANKHEITEN.map((k) => k.name))).toBe(true)
    KRANKHEITEN.forEach((k) => expect(k.id).toMatch(/^[a-z0-9-]+$/))
  })

  it('jedes Krankheitsbild hat alle 13 Punkte nicht leer', () => {
    expect(PUNKTE).toHaveLength(13)
    for (const k of KRANKHEITEN) {
      expect(FACHBEREICH[k.fachbereich], `${k.id}: Fachbereich`).toBeDefined()
      expect(k.kurz.trim().length, `${k.id}.kurz`).toBeGreaterThan(20)
      for (const p of TEXT_PUNKTE) {
        expect(k[p].length, `${k.id}.${p}`).toBeGreaterThan(0)
        k[p].forEach((t) => expect(t.trim().length, `${k.id}.${p}`).toBeGreaterThan(2))
      }
      // Punkt 13: Quellen + Aktualitätsstand
      expect(k.aktualitaet.trim().length, `${k.id}.aktualitaet`).toBeGreaterThan(30)
      expect(k.aktualitaet, `${k.id}.aktualitaet nennt den Stand`).toMatch(/Stand/)
    }
  })

  it('jedes Krankheitsbild hat Meta (Quellen, Stand 2026-12, Entwurf)', () => {
    for (const k of KRANKHEITEN) {
      expect(k.meta.sources.length, `${k.id}: Quellen`).toBeGreaterThanOrEqual(2)
      k.meta.sources.forEach((s) => {
        expect(s.title.trim().length, `${k.id}: Quellentitel`).toBeGreaterThan(20)
        if (s.url) expect(s.url, `${k.id}: URL`).toMatch(/^https:\/\//)
      })
      expect(k.meta.stand).toBe('2026-12')
      expect(k.meta.status).toBe('entwurf')
    }
    // fast alle mit Leitlinie bzw. Fachquelle mit Link (Ausnahme: Themen ohne Leitlinie, z. B. Ileus)
    expect(KRANKHEITEN.filter((k) => k.meta.sources.some((s) => !!s.url)).length).toBeGreaterThanOrEqual(KRANKHEITEN.length - 2)
  })

  it('Atlas-Verknüpfungen verweisen auf vorhandene Strukturen und Modellknoten', () => {
    for (const k of KRANKHEITEN) {
      expect(eindeutig(k.atlas.map((a) => a.id)), `${k.id}: doppelte Atlas-ID`).toBe(true)
      for (const a of k.atlas) {
        expect(structureById(a.id), `${k.id}: ${a.id} fehlt im Anatomie-Katalog`).toBeDefined()
        expect(MODELL_IDS.has(a.id), `${k.id}: ${a.id} fehlt im 3D-Modell`).toBe(true)
        expect(a.rolle.trim().length, `${k.id}: Rolle`).toBeGreaterThan(10)
      }
      if (k.atlas.length === 0) expect(k.atlasHinweis, `${k.id}: Hinweis, warum keine Struktur`).toBeTruthy()
    }
    expect(KRANKHEITEN.filter((k) => k.atlas.length > 0).length).toBeGreaterThanOrEqual(20)
  })

  it('Myokardinfarkt: Herzwand verknüpft, Schema ehrlich gekennzeichnet', () => {
    const acs = krankheitById('akutes-koronarsyndrom')!
    expect(acs.schema).toBe('koronar')
    expect(acs.atlas.some((a) => a.id === 'FMA7274')).toBe(true)
    expect(acs.atlasHinweis).toMatch(/nicht enthalten/)
  })

  it('keine Dosierungsangaben', () => {
    for (const k of KRANKHEITEN) {
      for (const t of alleTexte(k)) {
        for (const re of DOSIS) expect(re.test(t), `${k.id}: „${t}“ (${re})`).toBe(false)
      }
    }
  })
})

describe('Krankheitslehre – Prüfungsfragen', () => {
  it('3–5 Fragen je Krankheitsbild', () => {
    for (const k of KRANKHEITEN) {
      expect(fragenZu(k.id).length, k.id).toBeGreaterThanOrEqual(3)
      expect(fragenZu(k.id).length, k.id).toBeLessThanOrEqual(5)
    }
    expect(KRANKHEIT_FRAGEN.length).toBe(KRANKHEITEN.reduce((n, k) => n + k.fragen.length, 0))
  })

  it('eindeutige IDs im Format <krankheitId>.f<n>, Fachbereich und Meta', () => {
    expect(eindeutig(KRANKHEIT_FRAGEN.map((f) => f.id))).toBe(true)
    for (const f of KRANKHEIT_FRAGEN) {
      expect(f.id).toMatch(new RegExp(`^${f.krankheitId}\\.f\\d+$`))
      expect(krankheitById(f.krankheitId)?.fachbereich).toBe(f.fachbereich)
      expect(topicFor(f)).toBe(`krankheitslehre.${f.fachbereich}`)
      expect(f.meta.sources.length).toBeGreaterThan(0)
    }
  })

  it('genau eine richtige Antwort, eindeutige Optionen, Erklärung vorhanden', () => {
    for (const f of KRANKHEIT_FRAGEN) {
      expect(f.optionen.length, f.id).toBeGreaterThanOrEqual(3)
      expect(f.optionen.length, f.id).toBeLessThanOrEqual(5)
      expect(eindeutig(f.optionen), `${f.id}: doppelte Option`).toBe(true)
      expect(Number.isInteger(f.richtig), f.id).toBe(true)
      expect(f.richtig, f.id).toBeGreaterThanOrEqual(0)
      expect(f.richtig, f.id).toBeLessThan(f.optionen.length)
      expect(f.frage.trim().length, f.id).toBeGreaterThan(15)
      expect(f.erklaerung.trim().length, f.id).toBeGreaterThan(30)
    }
  })

  it('richtige Antwort nicht immer an derselben Position', () => {
    const pos = new Set(KRANKHEIT_FRAGEN.map((f) => f.richtig))
    expect(pos.size).toBeGreaterThanOrEqual(3)
  })
})

describe('Krankheitslehre – Suche', () => {
  it('findet über Name, Synonym und ICD', () => {
    expect(sucheKrankheiten('Herzinfarkt')[0].id).toBe('akutes-koronarsyndrom')
    expect(sucheKrankheiten('stemi').map((k) => k.id)).toContain('akutes-koronarsyndrom')
    expect(sucheKrankheiten('Blinddarm')[0].id).toBe('appendizitis')
    expect(sucheKrankheiten('J44').map((k) => k.id)).toContain('copd')
    expect(sucheKrankheiten('xyz-gibt-es-nicht')).toHaveLength(0)
    expect(sucheKrankheiten('')).toHaveLength(KRANKHEITEN.length)
  })
})
