/** MedLearn-Logo: stilisierter Wirbel/Kreuz aus zwei Bögen – ruhig, nicht verspielt. */
export function Logo({ size = 28, animate = false }: { size?: number; animate?: boolean }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-label="MedLearn">
      <rect x="1" y="1" width="30" height="30" rx="9" stroke="var(--color-line-strong)" />
      <path d="M16 7v18M7 16h18" stroke="var(--color-accent)" strokeWidth="2.2" strokeLinecap="round"
        style={animate ? { strokeDasharray: 40, strokeDashoffset: 40, animation: 'ml-draw 1.2s 0.2s cubic-bezier(.22,1,.36,1) forwards' } : undefined} />
      <circle cx="16" cy="16" r="4.2" fill="var(--color-ink)" stroke="var(--color-fg)" strokeWidth="1.6" />
      <style>{'@keyframes ml-draw { to { stroke-dashoffset: 0 } }'}</style>
    </svg>
  )
}
