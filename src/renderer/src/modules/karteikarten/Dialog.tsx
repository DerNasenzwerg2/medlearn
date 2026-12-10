import { useEffect, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'motion/react'
import { X } from 'lucide-react'
import { Button, cx } from '../../design/ui'

export function Modal({ open, onClose, title, children, footer, width = 560 }: {
  open: boolean; onClose: () => void; title: ReactNode; children: ReactNode; footer?: ReactNode; width?: number
}) {
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent): void => { if (e.key === 'Escape') { e.stopPropagation(); onClose() } }
    window.addEventListener('keydown', onKey, true)
    return () => window.removeEventListener('keydown', onKey, true)
  }, [open, onClose])
  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div className="no-drag fixed inset-0 z-50 grid place-items-center p-8" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }}>
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
          <motion.div role="dialog" aria-modal="true"
            initial={{ opacity: 0, y: 12, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex max-h-[88vh] w-full flex-col overflow-hidden rounded-[22px] bg-surface shadow-2xl hairline" style={{ maxWidth: width }}>
            <div className="flex items-center justify-between px-7 pb-2 pt-6">
              <h2 className="font-serif text-[28px] leading-tight text-fg">{title}</h2>
              <button onClick={onClose} aria-label="Schließen" className="grid h-8 w-8 place-items-center rounded-full text-muted hover:bg-raised hover:text-fg"><X size={16} /></button>
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto px-7 py-4">{children}</div>
            {footer && <div className="flex items-center justify-end gap-2 border-t border-line px-7 py-4">{footer}</div>}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  )
}

export function Confirm({ open, title, children, confirmLabel = 'Löschen', onConfirm, onClose }: {
  open: boolean; title: string; children: ReactNode; confirmLabel?: string; onConfirm: () => void; onClose: () => void
}) {
  return (
    <Modal open={open} onClose={onClose} title={title} width={460}
      footer={<><Button variant="ghost" onClick={onClose}>Abbrechen</Button><Button variant="danger" onClick={() => { onConfirm(); onClose() }} autoFocus>{confirmLabel}</Button></>}>
      <div className="text-[14px] leading-relaxed text-muted">{children}</div>
    </Modal>
  )
}

export function Field({ label, hint, children, className }: { label: string; hint?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <label className={cx('block', className)}>
      <span className="mb-1.5 block text-[12px] font-medium text-muted">{label}</span>
      {children}
      {hint && <span className="mt-1.5 block text-[11.5px] leading-relaxed text-faint">{hint}</span>}
    </label>
  )
}

export const inputCls = 'w-full rounded-xl bg-raised px-3.5 py-2.5 text-[14px] text-fg outline-none hairline placeholder:text-faint focus:border-accent/50'
export const selectCls = 'rounded-xl bg-raised px-3 py-1.5 text-[12.5px] text-fg outline-none hairline focus:border-accent/50'
