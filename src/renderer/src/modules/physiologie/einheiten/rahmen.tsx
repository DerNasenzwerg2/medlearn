// Standardaufbau einer animierten Einheit: Bühne (+ optionale Seitenleiste), Steuerleiste, Phasenerklärung.
import type { ReactNode } from 'react'
import { cx } from '../../../design/ui'
import type { Einheit, Phase } from '../../../content/physiologie'
import { Buehne, Einheitsrahmen, SchematischMarke } from '../parts'
import { PhasenText, Steuerleiste, spannenAus, usePhasen, type Wiedergabe } from '../player'

export function AnimationsBlock({ phasen, titel, szene, seite, tempoHinweis = '1× = Lerntempo (zeitlich gedehnt)', tasten, className, buehneKlasse }: {
  phasen: Phase[]
  titel: string
  szene: (w: Wiedergabe) => ReactNode
  seite?: (w: Wiedergabe) => ReactNode
  tempoHinweis?: string
  tasten?: boolean
  className?: string
  buehneKlasse?: string
}) {
  const w = usePhasen(phasen.map((p) => p.dauer), { tasten })
  const spannen = spannenAus(phasen.map((p) => p.dauer))
  return (
    <div className={className}>
      <div className="grid grid-cols-12 gap-5">
        <Buehne className={cx(seite ? 'col-span-8 max-xl:col-span-12' : 'col-span-12', buehneKlasse)}>
          <div className="flex items-center justify-between px-5 pt-4">
            <span className="text-[12px] text-muted">{titel}</span>
            <SchematischMarke />
          </div>
          <div className="px-4 pb-4">{szene(w)}</div>
        </Buehne>
        {seite && <div className="col-span-4 flex flex-col gap-5 max-xl:col-span-12">{seite(w)}</div>}
      </div>
      <Steuerleiste w={w} phasen={phasen} spannen={spannen} tempoHinweis={tempoHinweis} className="mt-5" />
      <PhasenText phasen={phasen} i={w.i} className="mt-5" />
    </div>
  )
}

/** Einheit mit genau einer Animation */
export function AnimEinheit({ einheit, titel, szene, seite, unten, tempoHinweis }: {
  einheit: Einheit
  titel: string
  szene: (w: Wiedergabe) => ReactNode
  seite?: (w: Wiedergabe) => ReactNode
  unten?: ReactNode
  tempoHinweis?: string
}) {
  return (
    <Einheitsrahmen einheit={einheit}>
      <AnimationsBlock phasen={einheit.phasen} titel={titel} szene={szene} seite={seite} tempoHinweis={tempoHinweis} />
      {unten}
    </Einheitsrahmen>
  )
}

/** kleine Infofläche in der Seitenleiste */
export function Feld({ titel, children, className }: { titel?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section className={cx('rounded-[var(--radius-card)] bg-surface p-5 hairline', className)}>
      {titel && <div className="mb-3 text-[11px] font-medium uppercase tracking-[0.18em] text-muted">{titel}</div>}
      {children}
    </section>
  )
}
