import { useEffect } from 'react'
import { motion } from 'motion/react'
import { Logo } from './Logo'

/** Animierter Splashscreen mit Logo, dezentem anatomischem Hintergrund (Schädelsilhouette) und Ladeanimation. */
export function Splash({ onDone }: { onDone: () => void }) {
  useEffect(() => { const t = setTimeout(onDone, 2200); return () => clearTimeout(t) }, [onDone])
  return (
    <motion.div className="drag fixed inset-0 z-50 grid place-items-center overflow-hidden bg-black"
      initial={{ opacity: 1 }} exit={{ opacity: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }}>
      <motion.img src="./splash-skull.png" alt="" draggable={false}
        className="pointer-events-none absolute h-[78vh] max-h-[860px] object-contain opacity-0"
        initial={{ opacity: 0, scale: 1.04 }} animate={{ opacity: 0.16, scale: 1 }} transition={{ duration: 2.2, ease: [0.22, 1, 0.36, 1] }}
        onError={(e) => { (e.target as HTMLImageElement).style.display = 'none' }} />
      <div className="pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(ellipse at center, transparent 0%, #000 70%)' }} />
      <div className="relative flex flex-col items-center">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
          <Logo size={64} animate />
        </motion.div>
        <motion.div className="mt-6 text-center" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, duration: 0.8 }}>
          <div className="font-serif text-[46px] leading-none text-white">MedLearn</div>
          <div className="mt-2 text-[11px] uppercase tracking-[0.32em] text-[#8b8b92]">Anatomy &amp; Nursing Academy</div>
        </motion.div>
        <div className="mt-10 h-[2px] w-40 overflow-hidden rounded-full bg-white/10">
          <motion.div className="h-full w-1/3 rounded-full bg-[#5eead4]" initial={{ x: '-100%' }} animate={{ x: '300%' }} transition={{ duration: 1.1, repeat: Infinity, ease: 'easeInOut' }} />
        </div>
      </div>
    </motion.div>
  )
}
