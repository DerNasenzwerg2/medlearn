import { describe, expect, it } from 'vitest'
import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { CATALOG, SET_INFO, structureById, acceptedTerms, structuresInSet, targetsInSet, isContext, type SetId } from '../src/renderer/src/content/anatomie'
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

describe('Pulstaststellen', () => {
  const manifest = JSON.parse(readFileSync(join(MODELS, 'manifest.json'), 'utf8')) as { sets: Record<string, { parts: { id: string; min: number[]; max: number[]; tast?: number[] }[] }> }
  const parts = manifest.sets.pulse?.parts ?? []
  const names = glbNodeNames(join(MODELS, 'pulse.glb'))

  it('Set ist gebaut und enthält Arterien beider Körperseiten', () => {
    expect(parts.length).toBeGreaterThan(20)
    const sides = new Set(targetsInSet('pulse').map((s) => s.side))
    expect(sides).toContain('rechts')
    expect(sides).toContain('links')
  })

  it('jede Arterie mit Pulstaststelle im GLB hat einen Katalogeintrag mit puls-Feld und einen Tastpunkt', () => {
    for (const id of names) {
      const s = structureById(id)!
      if (isContext('pulse', id)) continue
      expect(s.system, id).toBe('herz-kreislauf')
      expect(s.puls, `${id} puls`).toBeDefined()
      expect(s.puls!.stelle.trim().length, id).toBeGreaterThan(20)
      expect(s.puls!.technik).toMatch(/Daumen/)
      expect(s.pflege, id).toMatch(/Pulsdefizit/)
      const p = parts.find((x) => x.id === id)!
      expect(p.tast, `${id} Tastpunkt`).toBeDefined()
      // Tastpunkt liegt im Gefäß (Bounding-Box, 1 mm Toleranz)
      for (let k = 0; k < 3; k++) {
        expect(p.tast![k]).toBeGreaterThanOrEqual(p.min[k] - 0.001)
        expect(p.tast![k]).toBeLessThanOrEqual(p.max[k] + 0.001)
      }
    }
  })

  it('Lernziele sind nur Arterien mit Pulstaststelle – Knochen und verbindende Gefäße nie', () => {
    const targets = targetsInSet('pulse')
    expect(targets.length).toBeGreaterThanOrEqual(15)
    for (const s of targets) {
      expect(s.system, s.id).toBe('herz-kreislauf')
      expect(s.puls, s.id).toBeDefined()
    }
    const bones = structuresInSet('pulse').filter((s) => s.system === 'skelett')
    expect(bones.length).toBeGreaterThan(10)
    for (const b of bones) expect(isContext('pulse', b.id), b.id).toBe(true)
    // nur Pulstaststellen haben einen Tastpunkt
    for (const p of parts) expect(!!p.tast, p.id).toBe(!!structureById(p.id)?.puls)
  })

  it('Carotis-Hinweis folgt ERC 2025 und nennt die Quelle', () => {
    const carotis = CATALOG.find((s) => s.la === 'Arteria carotis communis')!
    expect(carotis.puls!.technik).toMatch(/nie beidseits/)
    expect(carotis.meta.sources.some((x) => x.title.includes('ERC') || x.title.includes('European Resuscitation Council Guidelines 2025'))).toBe(true)
  })

  it('A. radialis wird mit „Radialis“ und „A. radialis“ akzeptiert', () => {
    const r = CATALOG.find((s) => s.la === 'Arteria radialis')!
    for (const t of ['Arteria radialis', 'A. radialis', 'Radialis']) expect(acceptedTerms(r, 'la')).toContain(t)
    expect(acceptedTerms(r, 'de')).toContain('Speichenarterie')
  })
})
