import { describe, expect, it } from 'vitest'
import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { CATALOG, SET_INFO, structureById, acceptedTerms, type SetId } from '../src/renderer/src/content/anatomie'
import { matchTerm } from '../src/renderer/src/lib/text'

const MODELS = join(__dirname, '../src/renderer/public/models')

/** Knotennamen aus dem JSON-Chunk einer GLB-Datei lesen */
function glbNodeNames(file: string): string[] {
  const buf = readFileSync(file)
  expect(buf.readUInt32LE(0)).toBe(0x46546c67) // 'glTF'
  const len = buf.readUInt32LE(12)
  expect(buf.readUInt32LE(16)).toBe(0x4e4f534a) // 'JSON'
  const json = JSON.parse(buf.subarray(20, 20 + len).toString('utf8')) as { nodes?: { name?: string; mesh?: number }[] }
  return (json.nodes ?? []).filter((n) => n.mesh !== undefined).map((n) => n.name ?? '')
}

const glbs = readdirSync(MODELS).filter((f) => f.endsWith('.glb'))
const setOf = (f: string): SetId => f.replace('.lod.glb', '').replace('.glb', '') as SetId

describe('Anatomie-Modelle', () => {
  it('es gibt GLB-Dateien und ein Manifest', () => {
    expect(glbs.length).toBeGreaterThan(0)
    const manifest = JSON.parse(readFileSync(join(MODELS, 'manifest.json'), 'utf8'))
    for (const f of glbs) expect(manifest.sets[setOf(f)]).toBeDefined()
  })

  it('Gesamtgröße der Modelle bleibt unter 25 MB', () => {
    const total = glbs.reduce((a, f) => a + readFileSync(join(MODELS, f)).length, 0)
    expect(total).toBeLessThan(25 * 1024 * 1024)
  })

  for (const f of glbs) {
    const set = setOf(f)
    it(`${f}: jede Struktur hat einen Katalogeintrag mit passendem Set und Ebene`, () => {
      const names = glbNodeNames(join(MODELS, f))
      expect(names.length).toBeGreaterThan(0)
      for (const id of names) {
        const s = structureById(id)
        expect(s, `Katalogeintrag fehlt für ${id} (${f})`).toBeDefined()
        expect(s!.sets).toContain(set)
        expect(SET_INFO[set].layers.map((l) => l.id)).toContain(s!.layer)
      }
      // umgekehrt: jede Katalogstruktur dieses Sets ist im Modell
      for (const s of CATALOG.filter((c) => c.sets.includes(set))) expect(names, `${s.id} fehlt in ${f}`).toContain(s.id)
    })
  }
})

describe('Anatomie-Katalog', () => {
  it('IDs sind eindeutige FMA-IDs', () => {
    const ids = CATALOG.map((s) => s.id)
    expect(new Set(ids).size).toBe(ids.length)
    for (const id of ids) expect(id).toMatch(/^FMA\d+$/)
  })

  it('jede Struktur hat Quellen, Stand und Status', () => {
    for (const s of CATALOG) {
      expect(s.meta.sources.length, s.id).toBeGreaterThan(0)
      for (const src of s.meta.sources) expect(src.title.trim().length).toBeGreaterThan(5)
      expect(s.meta.stand).toMatch(/^\d{4}-\d{2}$/)
      expect(['entwurf', 'geprueft']).toContain(s.meta.status)
      if (s.meta.status === 'geprueft') expect(s.meta.reviewedBy).toBeTruthy()
    }
  })

  it('Pflichtfelder und Synonyme sind gefüllt', () => {
    for (const s of CATALOG) {
      for (const k of ['de', 'la', 'en', 'lage', 'funktion'] as const) expect(s[k].trim(), `${s.id}.${k}`).not.toBe('')
      const all = [...acceptedTerms(s, 'de'), ...acceptedTerms(s, 'la')]
      expect(all.length, s.id).toBeGreaterThanOrEqual(2)
      for (const t of all) expect(t.trim(), s.id).not.toBe('')
      for (const t of [...s.synonyms.de, ...s.synonyms.la]) expect(t.trim(), s.id).not.toBe('')
    }
  })

  it('Nachbarstrukturen verweisen auf vorhandene Einträge', () => {
    for (const s of CATALOG) for (const n of s.nachbarn) {
      expect(structureById(n), `${s.id} → ${n}`).toBeDefined()
      expect(n).not.toBe(s.id)
    }
  })

  it('Schädel vollständig: 20 Knochen mit Wortherkunft', () => {
    const skull = CATALOG.filter((s) => s.sets.includes('skull'))
    expect(skull.length).toBe(20)
    for (const s of skull) expect(s.herkunft, s.id).toBeTruthy()
  })

  it('Lernbegriffe werden von matchTerm exakt erkannt', () => {
    for (const s of CATALOG) for (const lang of ['de', 'la'] as const) {
      const acc = acceptedTerms(s, lang)
      expect(matchTerm(acc[0], acc, 0).ok, `${s.id} ${lang}`).toBe(true)
    }
    const parietale = structureById('FMA52788')!
    expect(matchTerm('Scheitelbein', acceptedTerms(parietale, 'de'), 0).ok).toBe(true)
    expect(matchTerm('Parietale', acceptedTerms(parietale, 'la'), 0).ok).toBe(true)
    expect(matchTerm('Scheitlbein', acceptedTerms(parietale, 'de'), 1).ok).toBe(true)
    expect(matchTerm('Scheitlbein', acceptedTerms(parietale, 'de'), 0).ok).toBe(false)
  })
})
