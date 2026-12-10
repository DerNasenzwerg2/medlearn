import { describe, expect, it } from 'vitest'
import type { ContentMeta } from '../src/shared/content'
import {
  AUSSAGEN, AXIOME, AXIOM_BEISPIELE, DIMENSIONEN, ISBAR_FAELLE, ISBAR_TEILE, SEITEN, SZENARIEN, VIER_SEITEN_META,
  WATZLAWICK_META, WISSENSKARTEN, auswerten, type Szenario
} from '../src/renderer/src/content/kommunikation'

function pruefeMeta(m: ContentMeta, wo: string): void {
  expect(m.sources.length, `${wo}: Quellen`).toBeGreaterThan(0)
  m.sources.forEach((s) => {
    expect(s.title.trim().length, `${wo}: Quellentitel`).toBeGreaterThan(10)
    if (s.url) expect(s.url, `${wo}: URL`).toMatch(/^https:\/\//)
  })
  expect(m.stand, `${wo}: Stand`).toMatch(/^\d{4}-(0[1-9]|1[0-2])$/)
  expect(['entwurf', 'geprueft'], `${wo}: Status`).toContain(m.status)
  if (m.status === 'geprueft') expect(m.reviewedBy, `${wo}: reviewedBy`).toBeTruthy()
}

const eindeutig = (ids: string[]): boolean => new Set(ids).size === ids.length

describe('Kommunikation – Metadaten', () => {
  it('jeder Inhaltsblock hat Quellen, Stand und Status', () => {
    pruefeMeta(VIER_SEITEN_META, 'Vier-Seiten')
    pruefeMeta(WATZLAWICK_META, 'Watzlawick')
    SZENARIEN.forEach((s) => pruefeMeta(s.meta, `Szenario ${s.id}`))
    ISBAR_FAELLE.forEach((f) => pruefeMeta(f.meta, `ISBAR ${f.id}`))
    WISSENSKARTEN.forEach((k) => pruefeMeta(k.meta, `Karte ${k.id}`))
  })
  it('neue Inhalte sind als Entwurf markiert', () => {
    const alle = [VIER_SEITEN_META, WATZLAWICK_META, ...SZENARIEN.map((s) => s.meta), ...ISBAR_FAELLE.map((f) => f.meta), ...WISSENSKARTEN.map((k) => k.meta)]
    alle.forEach((m) => expect(m.status).toBe('entwurf'))
  })
})

describe('Vier-Seiten-Modell', () => {
  it('mindestens 10 Aussagen mit vollständigen Seiten und Ohren', () => {
    expect(AUSSAGEN.length).toBeGreaterThanOrEqual(10)
    expect(eindeutig(AUSSAGEN.map((a) => a.id))).toBe(true)
    for (const a of AUSSAGEN) {
      for (const s of SEITEN) {
        expect(a.seiten[s.id]?.trim(), `${a.id}.${s.id}`).toBeTruthy()
        expect(a.ohren[s.id]?.trim(), `${a.id}.ohr.${s.id}`).toBeTruthy()
      }
      // Teilbotschaften einer Aussage müssen unterscheidbar sein
      expect(new Set(Object.values(a.seiten)).size).toBe(4)
      expect(new Set(Object.values(a.ohren)).size).toBe(4)
    }
  })
})

describe('Watzlawick', () => {
  it('fünf Axiome und jedes kommt im Quiz vor', () => {
    expect(AXIOME.map((a) => a.nr)).toEqual([1, 2, 3, 4, 5])
    expect(eindeutig(AXIOM_BEISPIELE.map((b) => b.id))).toBe(true)
    for (const a of AXIOME) expect(AXIOM_BEISPIELE.some((b) => b.axiom === a.nr), `Axiom ${a.nr}`).toBe(true)
    AXIOM_BEISPIELE.forEach((b) => expect(b.erklaerung.length).toBeGreaterThan(10))
  })
})

describe('ISBAR', () => {
  it('jeder Fall deckt I, S, B, A, R ab, IDs eindeutig', () => {
    expect(ISBAR_FAELLE.length).toBeGreaterThanOrEqual(3)
    const teile = ISBAR_TEILE.map((t) => t.id)
    for (const f of ISBAR_FAELLE) {
      expect(eindeutig(f.infos.map((x) => x.id)), f.id).toBe(true)
      for (const t of ['I', 'S', 'B', 'A', 'R'] as const) expect(f.infos.some((x) => x.teil === t), `${f.id}: ${t}`).toBe(true)
      f.infos.forEach((x) => { expect(teile).toContain(x.teil); expect(x.warum.length).toBeGreaterThan(5) })
    }
  })
})

describe('Wissenskarten', () => {
  it('alle geforderten Themen mit gültiger Check-Frage', () => {
    const ids = WISSENSKARTEN.map((k) => k.id)
    expect(eindeutig(ids)).toBe(true)
    for (const t of ['sender-empfaenger', 'eisberg', 'gfk', 'rogers', 'aktives-zuhoeren', 'kanaele', 'naehe-distanz', 'beziehung', 'konflikt', 'deeskalation', 'angehoerige', 'demenz', 'psychiatrie', 'interprofessionell'])
      expect(ids).toContain(t)
    for (const k of WISSENSKARTEN) {
      expect(k.elemente.length, k.id).toBeGreaterThanOrEqual(2)
      expect(k.check.optionen.length, k.id).toBeGreaterThanOrEqual(3)
      expect(k.check.richtig, k.id).toBeGreaterThanOrEqual(0)
      expect(k.check.richtig, k.id).toBeLessThan(k.check.optionen.length)
      expect(new Set(k.check.optionen).size, k.id).toBe(k.check.optionen.length)
    }
    const gfk = WISSENSKARTEN.find((k) => k.id === 'gfk')!
    expect(gfk.elemente.map((e) => e.label)).toEqual(['Beobachtung', 'Gefühl', 'Bedürfnis', 'Bitte'])
    expect(WISSENSKARTEN.find((k) => k.id === 'rogers')!.elemente.map((e) => e.label)).toEqual(['Empathie', 'Kongruenz', 'Akzeptanz'])
  })
})

/* ---------------- Gesprächssimulator: Graphprüfung ---------------- */

function erreichbar(sz: Szenario): Set<string> {
  const seen = new Set<string>()
  const stack = [sz.start]
  while (stack.length) {
    const id = stack.pop()!
    if (seen.has(id)) continue
    seen.add(id)
    sz.knoten[id]?.antworten?.forEach((a) => stack.push(a.next))
  }
  return seen
}

/** Zählt alle Pfade vom Start bis zu einem Ende; wirft bei Zyklen oder Sackgassen. */
function pfade(sz: Szenario, id: string, weg: string[] = []): string[][] {
  if (weg.includes(id)) throw new Error(`${sz.id}: Zyklus über ${id}`)
  const n = sz.knoten[id]
  if (!n) throw new Error(`${sz.id}: Knoten ${id} fehlt`)
  if (n.ende) return [[...weg, id]]
  if (!n.antworten?.length) throw new Error(`${sz.id}: Sackgasse ${id}`)
  return n.antworten.flatMap((a) => pfade(sz, a.next, [...weg, id]))
}

describe('Gesprächssimulator', () => {
  it('mindestens fünf Szenarien inkl. der geforderten Typen', () => {
    expect(SZENARIEN.length).toBeGreaterThanOrEqual(5)
    expect(eindeutig(SZENARIEN.map((s) => s.id))).toBe(true)
    const rollen = new Set(SZENARIEN.map((s) => s.rolleGegenueber))
    for (const r of ['Patient/in', 'Angehörige/r', 'Bewohner/in', 'Kollegin', 'Arzt/Ärztin']) expect(rollen).toContain(r)
    expect(SZENARIEN.some((s) => s.knoten[s.start].sagt.join(' ').includes('Hier kümmert sich sowieso niemand um mich'))).toBe(true)
  })

  for (const sz of SZENARIEN) {
    describe(sz.id, () => {
      it('Knoten-IDs stimmen mit Schlüsseln überein, Start existiert', () => {
        expect(sz.knoten[sz.start]).toBeDefined()
        Object.entries(sz.knoten).forEach(([k, n]) => expect(n.id).toBe(k))
      })
      it('jeder Knoten ist erreichbar', () => {
        const r = erreichbar(sz)
        Object.keys(sz.knoten).forEach((k) => expect(r.has(k), `${sz.id}: ${k} unerreichbar`).toBe(true))
      })
      it('jeder Pfad endet (keine Zyklen, keine Sackgassen) und jedes Ende wird erreicht', () => {
        const ps = pfade(sz, sz.start)
        expect(ps.length).toBeGreaterThan(1)
        const enden = Object.values(sz.knoten).filter((n) => n.ende).map((n) => n.id)
        enden.forEach((e) => expect(ps.some((p) => p[p.length - 1] === e), `${sz.id}: Ende ${e}`).toBe(true))
        ps.forEach((p) => expect(p.length).toBeLessThanOrEqual(12))
      })
      it('Knoten sind entweder Entscheidung oder Ende', () => {
        Object.values(sz.knoten).forEach((n) => {
          expect(!!n.ende !== !!n.antworten?.length, `${sz.id}: ${n.id}`).toBe(true)
          expect(n.sagt.length > 0 || !!n.wirkt, `${sz.id}: ${n.id} ohne Inhalt`).toBe(true)
        })
      })
      it('Bewertungen vollständig: 6 Dimensionen (0–3), Einstufung, Erklärung', () => {
        Object.values(sz.knoten).forEach((n) => {
          const ids = n.antworten?.map((a) => a.id) ?? []
          expect(eindeutig(ids)).toBe(true)
          n.antworten?.forEach((a) => {
            const wo = `${sz.id}.${n.id}.${a.id}`
            expect(a.s.length, wo).toBe(DIMENSIONEN.length)
            a.s.forEach((v) => { expect(Number.isInteger(v), wo).toBe(true); expect(v, wo).toBeGreaterThanOrEqual(0); expect(v, wo).toBeLessThanOrEqual(3) })
            expect(['geeignet', 'vertretbar', 'ungeeignet'], wo).toContain(a.einstufung)
            expect(a.erklaerung.length, wo).toBeGreaterThan(30)
            expect(Math.abs(a.delta), wo).toBeLessThanOrEqual(30)
          })
          // Jede Entscheidung bietet mindestens eine geeignete Antwort
          if (n.antworten) expect(n.antworten.some((a) => a.einstufung === 'geeignet'), `${sz.id}.${n.id}`).toBe(true)
        })
      })
      it('Bewertung ist konsistent: geeignete Antworten erzielen im Mittel mehr als weniger geeignete', () => {
        const alle = Object.values(sz.knoten).flatMap((n) => n.antworten ?? [])
        const mittel = (e: string): number => { const xs = alle.filter((a) => a.einstufung === e); return xs.reduce((s, a) => s + a.s.reduce((x, y) => x + y, 0), 0) / Math.max(1, xs.length) }
        expect(mittel('geeignet')).toBeGreaterThan(mittel('ungeeignet'))
      })
    })
  }

  it('es gibt Situationen mit mehreren fachlich vertretbaren Antworten', () => {
    const mehrfach = SZENARIEN.flatMap((s) => Object.values(s.knoten)).filter((n) => (n.antworten?.filter((a) => a.einstufung !== 'ungeeignet').length ?? 0) >= 2)
    expect(mehrfach.length).toBeGreaterThanOrEqual(5)
    const zweiGeeignet = SZENARIEN.flatMap((s) => Object.values(s.knoten)).filter((n) => (n.antworten?.filter((a) => a.einstufung === 'geeignet').length ?? 0) >= 2)
    expect(zweiGeeignet.length).toBeGreaterThanOrEqual(3)
  })

  it('auswerten liefert 6 Werte im Bereich 0–1', () => {
    const a = SZENARIEN[0].knoten[SZENARIEN[0].start].antworten!
    const w = auswerten([a[0], a[a.length - 1]])
    expect(w).toHaveLength(6)
    w.forEach((x) => { expect(x).toBeGreaterThanOrEqual(0); expect(x).toBeLessThanOrEqual(1) })
    expect(auswerten([])).toEqual([0, 0, 0, 0, 0, 0])
  })
})
