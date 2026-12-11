import { useState } from 'react'
import { Segmented } from '../../../design/ui'
import { vereine, Kopf, Quellen } from './parts'
import { RHYTHMEN } from '../../../content/notfall'
import type { RhythmId } from '../ecg/types'
import Atlas from './Atlas'
import Befunden from './Befunden'
import MonitorQuiz from './MonitorQuiz'

export type TrainerTab = 'atlas' | 'befunden' | 'monitor'

export default function Trainer({ tab: start = 'befunden', rhythmus }: { tab?: TrainerTab; rhythmus?: RhythmId }) {
  const [tab, setTab] = useState<TrainerTab>(start)
  return (
    <>
      <Kopf eyebrow="Notfallmedizin · EKG" titel="EKG-Trainer"
        text="Rhythmen sicher erkennen: Schritt für Schritt befunden wie in der Ausbildung – Frequenz, Regelmäßigkeit, P-Wellen, PQ, QRS – und daraus die richtige erste Handlung ableiten."
        rechts={<Segmented value={tab} onChange={setTab} options={[{ value: 'atlas', label: 'Rhythmus-Atlas' }, { value: 'befunden', label: 'Streifen befunden' }, { value: 'monitor', label: 'Am Monitor erkennen' }]} />} />
      {tab === 'atlas' && <Atlas start={rhythmus} />}
      {tab === 'befunden' && <Befunden />}
      {tab === 'monitor' && <MonitorQuiz />}
      <Quellen meta={vereine(...Object.values(RHYTHMEN).map((r) => r.meta))} simuliert />
    </>
  )
}
