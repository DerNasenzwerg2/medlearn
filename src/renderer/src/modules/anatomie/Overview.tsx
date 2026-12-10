import { useRef } from 'react'
import { motion } from 'motion/react'
import { useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import type * as THREE from 'three'
import { ArrowUpRight } from 'lucide-react'
import { Page, PageHeader, StatusBadge, cx } from '../../design/ui'
import { SET_INFO, SYSTEMS, MODEL_LICENSE, structuresInSet, type SetId } from '@/content/anatomie'
import { AVAILABLE_SETS, AnatomyModel, baseColor, useSetModel } from './three/model'
import { Stage } from './three/Stage'
import { MODES, type Go } from './lib'

export function Overview({ set, onSet, go }: { set: SetId; onSet: (s: SetId) => void; go: Go }) {
  const info = SET_INFO[set]
  return (
    <Page>
      <PageHeader eyebrow="Modul" title="Anatomie"
        subtitle="Strukturen am 3D-Modell entdecken, benennen, zeigen und beschriften. Alle Inhalte sind Entwürfe ohne Fachprüfung – Quellen stehen an jeder Struktur."
        right={<StatusBadge status="entwurf" />} />

      <div className="grid grid-cols-12 gap-10 max-xl:grid-cols-1">
        <div className="col-span-7 max-xl:col-span-1">
          <div className="relative overflow-hidden rounded-[var(--radius-card)] bg-black hairline">
            <Stage className="relative h-[440px]" controls={false} distance={5.4} shadowY={-1.12}>
              <Hero set={set} />
            </Stage>
            <div className="pointer-events-none absolute left-6 top-5 text-[10.5px] font-medium uppercase tracking-[0.18em] text-white/40">{SYSTEMS[info.system].label}</div>
            <div className="pointer-events-none absolute bottom-5 left-6">
              <div className="font-serif text-[30px] leading-none text-white">{info.title}</div>
              <div className="mt-1.5 text-[12.5px] text-white/45">{info.subtitle}</div>
            </div>
            <div className="pointer-events-none absolute bottom-5 right-6 max-w-[260px] text-right text-[10px] leading-snug text-white/25">{MODEL_LICENSE}</div>
          </div>

          <div className="mt-6">
            <div className="mb-3 text-[11px] font-medium uppercase tracking-[0.18em] text-muted">Systeme &amp; Regionen</div>
            <div className="grid grid-cols-3 gap-x-6 max-lg:grid-cols-2">
              {AVAILABLE_SETS.map((s) => (
                <button key={s} onClick={() => onSet(s)}
                  className={cx('group flex items-baseline justify-between border-t py-3 text-left transition-colors', s === set ? 'border-fg' : 'border-line hover:border-line-strong')}>
                  <span>
                    <span className={cx('block text-[14px] font-medium', s === set ? 'text-fg' : 'text-muted group-hover:text-fg')}>{SET_INFO[s].title}</span>
                    <span className="block text-[11.5px] text-faint">{SYSTEMS[SET_INFO[s].system].label}</span>
                  </span>
                  <span className="num text-[11px] text-faint">{structuresInSet(s).length}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="col-span-5 max-xl:col-span-1">
          <div className="mb-3 text-[11px] font-medium uppercase tracking-[0.18em] text-muted">Lernmodi · {info.title}</div>
          <div>
            {MODES.map((m, i) => (
              <motion.button key={m.id} onClick={() => go(m.id, set)}
                initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 * i, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="group flex w-full items-start gap-5 border-t border-line py-5 text-left last:border-b">
                <span className="num pt-1.5 text-[11px] text-faint">{String(i + 1).padStart(2, '0')}</span>
                <span className="flex-1">
                  <span className="block font-serif text-[26px] leading-tight text-fg">{m.title}</span>
                  <span className="mt-1 block text-[13px] leading-relaxed text-muted">{m.text}</span>
                </span>
                <ArrowUpRight size={18} className="mt-2 text-faint transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg" />
              </motion.button>
            ))}
          </div>
        </div>
      </div>
    </Page>
  )
}

function Hero({ set }: { set: SetId }) {
  const model = useSetModel(set)
  const ref = useRef<THREE.Group>(null)
  useFrame((_, dt) => { if (ref.current) ref.current.rotation.y += dt * 0.18 })
  return (
    <Float speed={1.2} rotationIntensity={0.1} floatIntensity={0.4} floatingRange={[-0.03, 0.03]}>
      <group ref={ref} rotation={[0, -0.6, 0]}>
        <AnatomyModel model={model} look={(id) => ({ color: baseColor(id) })} />
      </group>
    </Float>
  )
}
