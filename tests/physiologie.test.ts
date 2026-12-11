import { describe, expect, it } from 'vitest'
import {
  AP_WERTE, ATEMDRUCK, BLUTZUCKER_PHASEN, EINHEIT, EINHEITEN, HERZZYKLUS, PARTIALDRUCK, SB_BEISPIELE, SCHILDDRUESE_PHASEN,
  einordnen, ph, type Frage
} from '../src/renderer/src/content/physiologie'
import {
  HF_MAX, HF_MIN, PHASEN_REIHENFOLGE, druckAorta, druckLA, druckLV, volumen, zyklus
} from '../src/renderer/src/modules/physiologie/herz/modell'
import {
  AP_ENDE, AP_ZEIT, T_ATEM, T_EXSP0, T_INSP1, alveolardruck, atemVolumen, kontaktzeit, partialdruecke, pleuradruck, potenzial
} from '../src/renderer/src/modules/physiologie/modelle'

const FREQUENZEN = [HF_MIN, 50, 60, 72, 85, 100, 110, HF_MAX]
const proben = (a: number, b: number, n = 60): number[] => Array.from({ length: n }, (_, k) => a + ((k + 0.5) / n) * (b - a))

describe('Physiologie – Inhalte und Metadaten', () => {
  it('14 Einheiten mit eindeutigen IDs und Nummern', () => {
    expect(EINHEITEN).toHaveLength(14)
    expect(new Set(EINHEITEN.map((e) => e.id)).size).toBe(14)
    expect(new Set(EINHEITEN.map((e) => e.nr)).size).toBe(14)
    for (const e of EINHEITEN) expect(EINHEIT[e.id]).toBe(e)
  })
  it.each(EINHEITEN.map((e) => [e.id, e] as const))('%s: Meta vollständig (Quellen, Stand, Status Entwurf)', (_, e) => {
    expect(e.meta.sources.length).toBeGreaterThanOrEqual(2)
    for (const s of e.meta.sources) { expect(s.title.length).toBeGreaterThan(10); if (s.url) expect(s.url).toMatch(/^https:\/\//) }
    expect(e.meta.stand).toBe('2026-12')
    expect(e.meta.status).toBe('entwurf')
    expect(e.meta.reviewedBy).toBeUndefined()
  })
  it.each(EINHEITEN.map((e) => [e.id, e] as const))('%s: Lernkarte, Phasen und 3–6 Fragen', (_, e) => {
    expect(e.karte.kern.length).toBeGreaterThanOrEqual(3)
    expect(e.karte.kern.length).toBeLessThanOrEqual(5)
    expect(e.phasen.length).toBeGreaterThanOrEqual(4)
    expect(new Set(e.phasen.map((p) => p.id)).size).toBe(e.phasen.length)
    for (const p of e.phasen) { expect(p.titel).toBeTruthy(); expect(p.text.length).toBeGreaterThan(40) }
    if (e.id !== 'herzzyklus') for (const p of e.phasen) expect(p.dauer).toBeGreaterThan(0)
    expect(e.fragen.length).toBeGreaterThanOrEqual(3)
    expect(e.fragen.length).toBeLessThanOrEqual(6)
    expect(new Set(e.fragen.map((f) => f.id)).size).toBe(e.fragen.length)
  })
  it('Fragen sind eindeutig lösbar (MC: genau eine richtige Antwort)', () => {
    const alle: Frage[] = EINHEITEN.flatMap((e) => e.fragen)
    for (const f of alle) {
      expect(f.erklaerung.length).toBeGreaterThan(20)
      if (f.typ === 'mc') {
        expect(f.optionen.length).toBeGreaterThanOrEqual(3)
        expect(Number.isInteger(f.richtig)).toBe(true)
        expect(f.richtig).toBeGreaterThanOrEqual(0)
        expect(f.richtig).toBeLessThan(f.optionen.length)
        // keine doppelten Optionen → genau eine richtige
        expect(new Set(f.optionen).size).toBe(f.optionen.length)
      } else if (f.typ === 'zuordnung') {
        expect(f.paare.length).toBeGreaterThanOrEqual(2)
        expect(new Set(f.paare.map((p) => p.links)).size).toBe(f.paare.length)
        expect(new Set(f.paare.map((p) => p.rechts)).size).toBe(f.paare.length)
      } else {
        expect(f.schritte.length).toBeGreaterThanOrEqual(3)
        expect(new Set(f.schritte).size).toBe(f.schritte.length)
      }
    }
  })
  it('Hormon-Einheit enthält beide Teilanimationen vollständig', () => {
    expect(EINHEIT.hormone.phasen).toEqual([...SCHILDDRUESE_PHASEN, ...BLUTZUCKER_PHASEN])
  })
})

describe('Herzzyklus – Phasen', () => {
  it('Texte und Modell haben dieselben Phasen in derselben Reihenfolge', () => {
    expect(HERZZYKLUS.phasen.map((p) => p.id)).toEqual(PHASEN_REIHENFOLGE)
  })
  it.each(FREQUENZEN)('HF %i: Phasen lückenlos, positiv und in richtiger Reihenfolge', (hf) => {
    const z = zyklus(hf)
    expect(z.rr).toBeCloseTo(60 / hf, 6)
    expect(z.phasen.map((p) => p.id)).toEqual(PHASEN_REIHENFOLGE)
    expect(z.phasen[0].start).toBe(0)
    expect(z.phasen[z.phasen.length - 1].ende).toBeCloseTo(z.rr, 9)
    z.phasen.forEach((p, i) => {
      expect(p.ende).toBeGreaterThan(p.start)
      if (i > 0) expect(p.start).toBe(z.phasen[i - 1].ende)
    })
    expect(z.systole + z.diastole).toBeCloseTo(z.rr, 9)
  })
  it('Rhythmusbezeichnung passt zur Frequenz', () => {
    expect(zyklus(50).rhythmus).toBe('sinusbradykardie')
    expect(zyklus(72).rhythmus).toBe('sinus')
    expect(zyklus(110).rhythmus).toBe('sinustachykardie')
  })
})

describe('Herzzyklus – Zeitkopplung an das EKG', () => {
  it.each(FREQUENZEN)('HF %i: P → QRS → Mitralschluss → Aortenöffnung → T-Gipfel → Aortenschluss → Mitralöffnung', (hf) => {
    const z = zyklus(hf)
    expect(z.pOn).toBe(0)
    expect(z.qrsOn).toBeGreaterThan(0.1)
    expect(z.qrsOn).toBeLessThanOrEqual(0.2)       // PQ 0,12–0,20 s
    expect(z.mitralSchluss).toBeGreaterThan(z.qrsOn) // Mitralschluss nach QRS-Beginn
    expect(z.mitralSchluss).toBeLessThan(z.qrsOn + z.qrsDauer + 0.02)
    expect(z.aortenOeffnung).toBeGreaterThan(z.mitralSchluss)
    expect(z.tGipfel).toBeGreaterThan(z.qrsOn + z.qrsDauer)
    expect(z.aortenSchluss).toBeGreaterThan(z.tGipfel) // Aortenklappenschluss nach T-Wellen-Gipfel (am Ende von T)
    expect(z.aortenSchluss).toBeCloseTo(z.tEnde, 6)
    expect(z.mitralOeffnung).toBeGreaterThan(z.aortenSchluss)
    expect(z.mitralOeffnung).toBeLessThan(z.rr)
  })
  it('EKG-Fenster stammt aus der Engine: R-Zacke ist das Maximum, P-Welle vor dem QRS', () => {
    const z = zyklus(72)
    let iMax = 0
    for (let i = 0; i < z.ekg.length; i++) if (z.ekg[i] > z.ekg[iMax]) iMax = i
    expect(Math.abs(iMax / z.fs - z.rZacke)).toBeLessThan(0.01)
    const pGipfel = Math.max(...Array.from(z.ekg.slice(0, Math.round(z.qrsOn * z.fs))))
    expect(pGipfel).toBeGreaterThan(0.08)
  })
  it('Tachykardie verkürzt vor allem die Diastole', () => {
    const a = zyklus(72), b = zyklus(120), c = zyklus(50)
    const dSys = a.systole - b.systole, dDia = a.diastole - b.diastole
    expect(dDia).toBeGreaterThan(2 * dSys)
    expect(b.diastole / b.rr).toBeLessThan(a.diastole / a.rr)
    expect(c.diastole).toBeGreaterThan(a.diastole)
    const diastase = (z: ReturnType<typeof zyklus>): number => { const p = z.phasen.find((x) => x.id === 'diastase')!; return p.ende - p.start }
    expect(diastase(b)).toBeLessThan(diastase(a) / 3)
  })
})

describe('Herzzyklus – Druck- und Volumenkurven', () => {
  it.each(FREQUENZEN)('HF %i: LV-Druck > Aortendruck während der Austreibung', (hf) => {
    const z = zyklus(hf)
    for (const t of proben(z.aortenOeffnung, z.aortenSchluss).slice(1, -1)) expect(druckLV(z, t)).toBeGreaterThan(druckAorta(z, t))
  })
  it.each(FREQUENZEN)('HF %i: Aortendruck > LV-Druck außerhalb der Austreibung (Klappe zu)', (hf) => {
    const z = zyklus(hf)
    for (const t of [...proben(z.aortenSchluss + 0.002, z.rr), ...proben(0, z.aortenOeffnung - 0.002)]) expect(druckAorta(z, t)).toBeGreaterThan(druckLV(z, t))
  })
  it.each(FREQUENZEN)('HF %i: Vorhofdruck ≥ Kammerdruck bei offener, < bei geschlossener Mitralklappe (Systole)', (hf) => {
    const z = zyklus(hf)
    for (const t of [...proben(z.mitralOeffnung + 0.001, z.rr), ...proben(0, z.mitralSchluss - 0.001)]) expect(druckLA(z, t)).toBeGreaterThanOrEqual(druckLV(z, t) - 1e-9)
    for (const t of proben(z.mitralSchluss + 0.01, z.aortenSchluss)) expect(druckLV(z, t)).toBeGreaterThan(druckLA(z, t))
  })
  it.each(FREQUENZEN)('HF %i: Lehrbuch-Größenordnungen (LV ~120/5–10, Aorta ~120/80)', (hf) => {
    const z = zyklus(hf)
    const ts = proben(0, z.rr, 800)
    const lv = ts.map((t) => druckLV(z, t)), ao = ts.map((t) => druckAorta(z, t))
    expect(Math.max(...lv)).toBeGreaterThan(115); expect(Math.max(...lv)).toBeLessThan(130)
    expect(Math.min(...lv)).toBeGreaterThanOrEqual(0); expect(Math.min(...lv)).toBeLessThan(5)
    const edp = druckLV(z, z.mitralSchluss - 1e-4)
    expect(edp).toBeGreaterThanOrEqual(5); expect(edp).toBeLessThanOrEqual(10)
    expect(Math.max(...ao)).toBeGreaterThan(115); expect(Math.max(...ao)).toBeLessThan(126)
    expect(Math.min(...ao)).toBeGreaterThan(76); expect(Math.min(...ao)).toBeLessThan(84)
    const la = ts.map((t) => druckLA(z, t))
    expect(Math.max(...la)).toBeLessThan(15); expect(Math.min(...la)).toBeGreaterThan(0)
  })
  it.each(FREQUENZEN)('HF %i: Volumen konstant in den isovolumetrischen Phasen, periodisch und plausibel', (hf) => {
    const z = zyklus(hf)
    for (const t of proben(z.mitralSchluss, z.aortenOeffnung)) expect(volumen(z, t)).toBeCloseTo(z.edv, 6)
    for (const t of proben(z.aortenSchluss, z.mitralOeffnung)) expect(volumen(z, t)).toBeCloseTo(z.esv, 6)
    expect(volumen(z, z.rr - 1e-6)).toBeCloseTo(volumen(z, 0), 2)
    expect(druckLV(z, z.rr - 1e-6)).toBeCloseTo(druckLV(z, 0), 1)
    expect(druckAorta(z, z.rr - 1e-6)).toBeCloseTo(druckAorta(z, 0), 1)
    expect(z.edv - z.esv).toBeGreaterThan(40)
    expect(z.edv).toBeLessThanOrEqual(121)
    expect((z.edv - z.esv) / z.edv).toBeGreaterThan(0.5)
  })
  it('Kurven sind stetig (keine Sprünge > 6 mmHg pro ms)', () => {
    const z = zyklus(72)
    for (const f of [druckLV, druckAorta, druckLA]) {
      for (let t = 0.0005; t < z.rr; t += 0.0005) expect(Math.abs(f(z, t) - f(z, t - 0.0005))).toBeLessThan(3)
    }
  })
})

describe('Atemmechanik, Gasaustausch, Aktionspotenzial – Modelle', () => {
  it('Pleuradruck immer negativ, −5 in Ruhelage, ≈ −8 am Ende der Inspiration', () => {
    for (let t = 0; t < T_ATEM; t += 0.02) expect(pleuradruck(t)).toBeLessThan(0)
    expect(pleuradruck(0.1)).toBeCloseTo(ATEMDRUCK.pleuraRuhe, 5)
    expect(pleuradruck((T_INSP1 + T_EXSP0) / 2)).toBeCloseTo(ATEMDRUCK.pleuraInspiration, 5)
    expect(atemVolumen((T_INSP1 + T_EXSP0) / 2)).toBeCloseTo(0.5, 5)
  })
  it('Alveolardruck negativ bei Inspiration, positiv bei Exspiration, Betrag ≤ 1 cmH₂O', () => {
    expect(alveolardruck((T_INSP1 + 0.6) / 2)).toBeLessThan(-0.5)
    expect(alveolardruck(T_EXSP0 + 0.3)).toBeGreaterThan(0.3)
    for (let t = 0; t < T_ATEM; t += 0.02) expect(Math.abs(alveolardruck(t))).toBeLessThanOrEqual(1.0001)
  })
  it('Gasaustausch: Ausgangswerte venös, Ausgleich nach ≈ 0,25 s, Diffusionsstörung zeigt sich unter Belastung', () => {
    const g = { membranDick: false, belastung: false }
    expect(partialdruecke(0, g)).toEqual({ o2: PARTIALDRUCK.venoesO2, co2: PARTIALDRUCK.venoesCO2 })
    expect(partialdruecke(PARTIALDRUCK.ausgleich, g).o2).toBeGreaterThan(98)
    expect(partialdruecke(kontaktzeit({ membranDick: false, belastung: true }), g).o2).toBeGreaterThan(98)
    const krank = { membranDick: true, belastung: true }
    expect(partialdruecke(kontaktzeit(krank), krank).o2).toBeLessThan(85)
  })
  it('Aktionspotenzial: Ruhe −70, Schwelle bei Beginn der Depolarisation, Spitze +30, Nachhyperpolarisation ≈ −80', () => {
    expect(potenzial(0.5)).toBe(AP_WERTE.ruhe)
    expect(potenzial(AP_ZEIT[2][0])).toBeCloseTo(AP_WERTE.schwelle, 5)
    const werte = proben(0, AP_ENDE, 3000).map(potenzial)
    expect(Math.max(...werte)).toBeCloseTo(AP_WERTE.overshoot, 0)
    expect(Math.min(...werte)).toBeGreaterThan(AP_WERTE.hyperpolarisation - 1)
    expect(Math.min(...werte)).toBeLessThan(AP_WERTE.hyperpolarisation + 1)
    expect(potenzial(AP_ENDE - 0.01)).toBeCloseTo(AP_WERTE.ruhe, 1)
    AP_ZEIT.forEach((z, i) => { if (i) expect(z[0]).toBe(AP_ZEIT[i - 1][1]) })
  })
})

describe('Säure-Basen-Haushalt', () => {
  it('Henderson-Hasselbalch: pCO₂ 40, HCO₃⁻ 24 → pH 7,40', () => {
    expect(ph(40, 24)).toBeCloseTo(7.4, 2)
  })
  it('Einordnung der Lernbeispiele', () => {
    const erwartet: Record<string, string> = {
      normal: 'Normalbefund',
      'resp-azidose': 'Respiratorische Azidose, nicht kompensiert',
      'resp-azidose-komp': 'Respiratorische Azidose, teilweise metabolisch kompensiert',
      'resp-alkalose': 'Respiratorische Alkalose, nicht kompensiert',
      'met-azidose': 'Metabolische Azidose, teilweise respiratorisch kompensiert',
      'met-alkalose': 'Metabolische Alkalose, teilweise respiratorisch kompensiert'
    }
    for (const b of SB_BEISPIELE) expect(einordnen(b.pco2, b.hco3).text).toBe(erwartet[b.id])
  })
  it('Werte in den MC-Fragen passen zur Gleichung', () => {
    expect(einordnen(60, 29).ph).toBeCloseTo(7.31, 2)
    expect(einordnen(60, 29).text).toBe('Respiratorische Azidose, teilweise metabolisch kompensiert')
    expect(einordnen(25, 10).ph).toBeCloseTo(7.22, 2)
    expect(einordnen(25, 10).ursache).toBe('metabolisch')
  })
  it('vollständige Kompensation und kombinierte Störung', () => {
    const v = einordnen(30, 18.5) // pH ≈ 7,41
    expect(v.text).toMatch(/vollständig kompensiert/)
    expect(einordnen(60, 18).ursache).toBe('gemischt')
  })
})
