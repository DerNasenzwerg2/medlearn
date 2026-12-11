// Einheit „Verdauung“ (kompakt): Speisebrei auf dem Weg durch den Verdauungstrakt.
import { VERDAUUNG } from '../../../content/physiologie'
import type { Wiedergabe } from '../player'
import { AnimEinheit, Feld } from './rahmen'
import { d, pfad, punktBei, type P } from './geo'

const AKZ = 'var(--color-accent)'
const ABSCHNITT: P[][] = [
  [[250, 26], [252, 56]],                                                                       // Mund
  [[252, 56], [260, 130], [300, 135], [342, 165], [348, 205], [320, 230], [276, 236], [240, 226]], // Speiseröhre, Magen
  [[240, 226], [212, 236], [200, 262], [214, 290], [248, 300]],                                  // Zwölffingerdarm
  [[248, 300], [312, 314], [212, 330], [314, 348], [212, 366], [314, 384], [240, 404], [150, 410]], // Dünndarm
  [[150, 410], [150, 270], [392, 270], [392, 420], [352, 448], [300, 452]]                       // Dickdarm
]
const PFADE = ABSCHNITT.map((a) => pfad(a))
const ORGAN = ['Mund', 'Magen', 'Zwölffingerdarm', 'Dünndarm', 'Dickdarm']
const STOFFE: string[][] = [['Amylase (Speichel)'], ['HCl', 'Pepsin'], ['Bikarbonat', 'Amylase, Lipase, Trypsin', 'Galle'], ['Resorption über Zotten'], ['Wasser, Elektrolyte', 'Darmbakterien']]

function Szene({ w }: { w: Wiedergabe }) {
  const { i, u } = w
  const [x, y] = punktBei(PFADE[i], u)
  return (
    <svg viewBox="0 0 520 470" className="mx-auto block w-full max-w-[560px]" role="img" aria-label="Verdauungstrakt schematisch">
      {/* Magen als Fläche, Pankreas, Gallenblase */}
      <path d="M 262 128 C 300 118, 352 150, 356 200 C 358 236, 300 246, 262 238 C 246 234, 238 228, 240 222 C 270 222, 300 210, 300 180 C 296 150, 264 150, 262 128 Z" fill="rgba(255,255,255,0.05)" stroke={i === 1 ? AKZ : 'rgba(255,255,255,0.18)'} />
      <path d="M 222 262 C 260 252, 300 250, 336 248" stroke={i === 2 ? AKZ : 'rgba(255,255,255,0.3)'} strokeWidth={10} strokeLinecap="round" fill="none" opacity={0.6} />
      <text x={344} y={252} fontSize={10} fill="var(--color-muted)">Pankreas</text>
      <ellipse cx={182} cy={214} rx={13} ry={8} fill="rgba(255,255,255,0.12)" stroke={i === 2 ? AKZ : 'rgba(255,255,255,0.3)'} />
      <path d="M 192 220 L 206 242" stroke="rgba(255,255,255,0.3)" strokeWidth={2} />
      <text x={166} y={202} fontSize={10} fill="var(--color-muted)" textAnchor="middle">Galle</text>
      {[4, 0, 1, 2, 3].map((k) => (
        <path key={k} d={d(ABSCHNITT[k])} fill="none" stroke={k === i ? AKZ : 'rgba(255,255,255,0.22)'} strokeWidth={k === 1 ? 6 : k === 4 ? 16 : 10} strokeLinejoin="round" strokeLinecap="round" opacity={k === i ? 0.55 : 1} />
      ))}
      <circle cx={x} cy={y} r={8} fill="#ededee" />
      <g fontSize={11} fill="var(--color-fg)">
        <text x={266} y={40}>Mund</text>
        <text x={244} y={100} textAnchor="end">Speiseröhre</text>
        <text x={362} y={180}>Magen</text>
        <text x={196} y={240} textAnchor="end">Duodenum</text>
        <text x={330} y={360}>Dünndarm</text>
        <text x={404} y={330}>Dickdarm</text>
      </g>
      <g>
        {STOFFE[i].map((s, k) => (
          <text key={s} x={20} y={80 + k * 20} fontSize={11.5} fill={AKZ}>{s}</text>
        ))}
        <text x={20} y={60} fontSize={10.5} fill="var(--color-muted)">{ORGAN[i]}</text>
      </g>
    </svg>
  )
}

export default function Verdauung() {
  return (
    <AnimEinheit einheit={VERDAUUNG} titel="Weg der Nahrung"
      szene={(w) => <Szene w={w} />}
      seite={() => (
        <Feld titel="Was wird wo gespalten?">
          {[['Kohlenhydrate', 'Mund (Speichel), Dünndarm (Pankreas)'], ['Eiweiße', 'Magen (Pepsin), Dünndarm (Trypsin u. a.)'], ['Fette', 'Dünndarm (Lipase, nach Emulgierung durch Galle)']].map(([a, b]) => (
            <div key={a} className="border-b border-line py-2 last:border-0">
              <div className="text-[12.5px] text-fg">{a}</div>
              <div className="text-[11.5px] text-muted">{b}</div>
            </div>
          ))}
        </Feld>
      )} />
  )
}
