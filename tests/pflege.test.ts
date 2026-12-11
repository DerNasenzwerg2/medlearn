import { describe, expect, it } from 'vitest'
import type { ContentMeta } from '../src/shared/content'
import {
  EINHEITEN, PLANUNGSFAELLE, RECHT, ZUORDNUNGEN, abgleich, smartHinweise
} from '../src/renderer/src/content/pflegewissenschaft'
import {
  ABLAEUFE, BRADEN, BRADEN_MAX, BRADEN_META, BRADEN_MIN, EXPERTENSTANDARDS, MOMENTE, MOMENTE_META, MOMENT_SITUATIONEN, THEMEN
} from '../src/renderer/src/content/massnahmen'

function pruefeMeta(m: ContentMeta, wo: string): void {
  expect(m.sources.length, `${wo}: Quellen`).toBeGreaterThan(0)
  m.sources.forEach((s) => {
    expect(s.title.trim().length, `${wo}: Quellentitel`).toBeGreaterThan(10)
    if (s.url) expect(s.url, `${wo}: URL`).toMatch(/^https:\/\//)
  })
  expect(m.stand, `${wo}: Stand`).toBe('2026-12')
  expect(m.status, `${wo}: Status`).toBe('entwurf')
}
const eindeutig = (ids: string[]): boolean => new Set(ids).size === ids.length
const check = (c: { optionen: string[]; richtig: number; erklaerung: string }, wo: string): void => {
  expect(c.optionen.length, wo).toBeGreaterThanOrEqual(2)
  expect(c.richtig, wo).toBeGreaterThanOrEqual(0)
  expect(c.richtig, wo).toBeLessThan(c.optionen.length)
  expect(new Set(c.optionen).size, `${wo}: Optionen eindeutig`).toBe(c.optionen.length)
  expect(c.erklaerung.length, wo).toBeGreaterThan(10)
}

describe('Pflegewissenschaft – Wissenseinheiten', () => {
  it('Meta vollständig, IDs eindeutig, Checks gültig', () => {
    expect(eindeutig(EINHEITEN.map((e) => e.id))).toBe(true)
    EINHEITEN.forEach((e) => { pruefeMeta(e.meta, e.id); check(e.check, e.id); expect(e.elemente.length, e.id).toBeGreaterThan(1) })
  })
  it('Kernmodelle mit korrekter Anzahl an Elementen', () => {
    const n = (id: string): number => EINHEITEN.find((e) => e.id === id)!.elemente.length
    expect(n('pflegeprozess')).toBe(6)
    expect(n('aedl')).toBe(13)
    expect(n('atl')).toBe(12)
    expect(n('henderson')).toBe(14)
    expect(n('peplau')).toBe(4)
    expect(n('salutogenese')).toBe(3)
    expect(n('orem')).toBe(3)
    expect(n('maslow')).toBe(5)
    expect(n('ethik')).toBe(4)
  })
})

describe('Pflegewissenschaft – Zuordnungen', () => {
  it('jede Aussage verweist auf eine vorhandene Kategorie, IDs eindeutig', () => {
    expect(eindeutig(ZUORDNUNGEN.map((z) => z.id))).toBe(true)
    for (const z of ZUORDNUNGEN) {
      pruefeMeta(z.meta, z.id)
      expect(eindeutig(z.kategorien.map((k) => k.id)), z.id).toBe(true)
      expect(eindeutig(z.items.map((i) => i.id)), z.id).toBe(true)
      const kats = new Set(z.kategorien.map((k) => k.id))
      z.items.forEach((i) => { expect(kats.has(i.kat), `${z.id}.${i.id}`).toBe(true); expect(i.warum.length).toBeGreaterThan(5) })
    }
  })
  it('jede AEDL kommt im AEDL-Set vor', () => {
    const z = ZUORDNUNGEN.find((x) => x.id === 'aedl')!
    z.kategorien.forEach((k) => expect(z.items.some((i) => i.kat === k.id), k.label).toBe(true))
  })
})

describe('Pflegeplanungs-Trainer', () => {
  it('mindestens 4 vollständige Fälle', () => {
    expect(PLANUNGSFAELLE.length).toBeGreaterThanOrEqual(4)
    expect(eindeutig(PLANUNGSFAELLE.map((f) => f.id))).toBe(true)
    for (const f of PLANUNGSFAELLE) {
      pruefeMeta(f.meta, f.id)
      expect(f.anamnese.length, f.id).toBeGreaterThanOrEqual(3)
      expect(eindeutig(f.probleme.map((p) => p.id)), f.id).toBe(true)
      expect(f.probleme.filter((p) => p.relevant).length, `${f.id}: relevante Probleme`).toBeGreaterThanOrEqual(2)
      expect(f.probleme.some((p) => !p.relevant), `${f.id}: Distraktor`).toBe(true)
      for (const k of ['P', 'E', 'S', 'R'] as const) {
        expect(f.pesr[k].some((b) => b.richtig), `${f.id}.${k}`).toBe(true)
        expect(eindeutig(f.pesr[k].map((b) => b.text)), `${f.id}.${k} eindeutig`).toBe(true)
      }
      expect(f.pesrSchluessel.length).toBeGreaterThanOrEqual(3)
      expect(f.zielSchluessel.length).toBeGreaterThanOrEqual(3)
      expect(f.ziele.filter((z) => z.smart).length, `${f.id}: genau ein SMART-Ziel`).toBe(1)
      expect(f.ressourcen.some((r) => r.ist) && f.ressourcen.some((r) => !r.ist), `${f.id}: Ressourcen`).toBe(true)
      expect(f.massnahmen.filter((m) => m.geeignet).length).toBeGreaterThanOrEqual(3)
      expect(f.massnahmen.some((m) => !m.geeignet)).toBe(true)
      expect(f.pesrMuster.length).toBeGreaterThan(80)
      expect(f.erwartung.length).toBeGreaterThanOrEqual(3)
    }
  })
  it('die Musterlösung erfüllt den eigenen Schlüsselbegriff-Abgleich weitgehend', () => {
    for (const f of PLANUNGSFAELLE) {
      const p = abgleich(f.pesrMuster, f.pesrSchluessel)
      expect(p.filter((x) => x.treffer).length / p.length, `${f.id}: PESR-Muster`).toBeGreaterThanOrEqual(0.8)
      const z = abgleich(f.zielMuster, f.zielSchluessel)
      expect(z.filter((x) => x.treffer).length / z.length, `${f.id}: Ziel-Muster`).toBeGreaterThanOrEqual(0.75)
    }
  })
  it('Abgleich toleriert Umlaute und Umschreibungen', () => {
    const k = [{ label: 'Hüfte', stamm: ['huefte'] }]
    expect(abgleich('Schmerzen in der Hüfte', k)[0].treffer).toBe(true)
    expect(abgleich('Schmerzen in der Huefte', k)[0].treffer).toBe(true)
    expect(abgleich('Schmerzen im Knie', k)[0].treffer).toBe(false)
  })
  it('SMART-Heuristik erkennt Maßnahmen und fehlende Messgrößen', () => {
    const gut = smartHinweise('Frau B. geht bis zum 14.03. dreimal täglich 20 m mit Rollator.')
    expect(gut.every((h) => h.ok)).toBe(true)
    const schlecht = smartHinweise('Mobilisation fördern')
    expect(schlecht.find((h) => h.label.startsWith('Aus Sicht'))!.ok).toBe(false)
    expect(schlecht.find((h) => h.label.startsWith('Messgröße'))!.ok).toBe(false)
  })
})

describe('Recht & Berufskunde', () => {
  it('Rechtsstand, Normen mit Link und Meta', () => {
    expect(eindeutig(RECHT.map((r) => r.id))).toBe(true)
    for (const r of RECHT) {
      pruefeMeta(r.meta, r.id)
      check(r.check, r.id)
      expect(r.rechtsstand, `${r.id}: Rechtsstand`).toMatch(/^\d{4}-\d{2}-\d{2}$/)
      expect(r.normen.length, r.id).toBeGreaterThan(0)
      r.normen.forEach((n) => expect(n.url, `${r.id}: ${n.bez}`).toMatch(/^https:\/\/(www\.gesetze-im-internet\.de|eur-lex\.europa\.eu)\//))
    }
  })
  it('freiheitsentziehende Maßnahmen verweisen auf § 1831 BGB (nicht mehr § 1906)', () => {
    const fem = RECHT.find((r) => r.id === 'fem')!
    expect(fem.normen.some((n) => n.bez === '§ 1831 BGB' && n.url.endsWith('bgb/__1831.html'))).toBe(true)
    expect(fem.normen.some((n) => n.bez.includes('1906'))).toBe(false)
  })
  it('Pflichtthemen der Spezifikation vorhanden', () => {
    const ids = RECHT.map((r) => r.id)
    for (const id of ['pflbg', 'vorbehalt', 'schweigepflicht', 'datenschutz', 'dokumentationspflicht', 'aufsicht', 'delegation', 'patientenrechte', 'einwilligung', 'haftung', 'fem', 'ethisch-entscheiden', 'arbeitsschutz']) expect(ids).toContain(id)
  })
})

describe('Pflegerische Maßnahmen', () => {
  it('Themen vollständig, Verweise gültig', () => {
    expect(THEMEN.length).toBeGreaterThanOrEqual(20)
    expect(eindeutig(THEMEN.map((t) => t.id))).toBe(true)
    const std = new Set(EXPERTENSTANDARDS.map((s) => s.id))
    const abl = new Set(ABLAEUFE.map((a) => a.id))
    for (const t of THEMEN) {
      pruefeMeta(t.meta, t.id); check(t.check, t.id)
      t.standards?.forEach((s) => expect(std.has(s), `${t.id} → ${s}`).toBe(true))
      t.ablaeufe?.forEach((a) => expect(abl.has(a), `${t.id} → ${a}`).toBe(true))
    }
  })
  it('Expertenstandards mit Jahr und gültigen Themenverweisen', () => {
    const themen = new Set(THEMEN.map((t) => t.id))
    expect(eindeutig(EXPERTENSTANDARDS.map((s) => s.id))).toBe(true)
    for (const s of EXPERTENSTANDARDS) {
      pruefeMeta(s.meta, s.id)
      expect(s.jahr).toBeGreaterThanOrEqual(2014)
      expect(s.jahr).toBeLessThanOrEqual(2026)
      s.themen.forEach((t) => expect(themen.has(t), `${s.id} → ${t}`).toBe(true))
    }
    const jahr = (id: string): number => EXPERTENSTANDARDS.find((s) => s.id === id)!.jahr
    expect(jahr('dekubitus')).toBe(2017)
    expect(jahr('sturz')).toBe(2022)
    expect(jahr('schmerz')).toBe(2020)
    expect(jahr('entlassung')).toBe(2019)
  })
  it('mindestens 8 Abläufe mit eindeutiger Reihenfolge', () => {
    expect(ABLAEUFE.length).toBeGreaterThanOrEqual(8)
    expect(eindeutig(ABLAEUFE.map((a) => a.id))).toBe(true)
    const alleSchritte = ABLAEUFE.flatMap((a) => a.schritte.map((s) => s.id))
    expect(eindeutig(alleSchritte), 'Schritt-IDs global eindeutig').toBe(true)
    const themen = new Set(THEMEN.map((t) => t.id))
    for (const a of ABLAEUFE) {
      pruefeMeta(a.meta, a.id)
      expect(themen.has(a.thema), a.id).toBe(true)
      expect(a.schritte.length, a.id).toBeGreaterThanOrEqual(5)
      expect(eindeutig(a.schritte.map((s) => s.text)), `${a.id}: Texte eindeutig`).toBe(true)
      a.schritte.forEach((s) => expect(s.warum.length, s.id).toBeGreaterThan(5))
    }
  })
  it('Braden-Skala: 6 Kategorien, Spanne 6–23', () => {
    expect(BRADEN.length).toBe(6)
    expect(BRADEN_MIN).toBe(6)
    expect(BRADEN_MAX).toBe(23)
    pruefeMeta(BRADEN_META, 'braden')
  })
  it('5 Momente: jede Situation verweist auf einen Moment, jeder Moment kommt vor', () => {
    expect(MOMENTE.map((m) => m.nr)).toEqual([1, 2, 3, 4, 5])
    MOMENTE.forEach((m) => expect(MOMENT_SITUATIONEN.some((s) => s.nr === m.nr), `Moment ${m.nr}`).toBe(true))
    expect(eindeutig(MOMENT_SITUATIONEN.map((s) => s.id))).toBe(true)
    pruefeMeta(MOMENTE_META, 'momente')
  })
})
