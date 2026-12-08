import { motion } from 'motion/react'

const COLORS = ['var(--cg-green)', 'var(--cg-yellow)', 'var(--cg-red)']

/**
 * Barres de signal. `level` (0..3) allume 0..3 barres, aux couleurs vert/jaune/rouge (clin d'œil au drapeau congolais).
 * `live` : animation perpétuelle (footer).
 */
export function SignalBars({
  level = 3,
  size = 'md',
  live = false,
}: {
  level?: number
  size?: 'md' | 'lg'
  live?: boolean
}) {
  return (
    <div className={`bars bars--${size}`} aria-hidden>
      {COLORS.map((c, i) => (
        <motion.span
          key={i}
          style={{ background: c, transformOrigin: 'bottom', height: `${(i + 1) * 33.3}%` }}
          animate={
            live
              ? { scaleY: [1, 0.55 + i * 0.1, 1], opacity: [1, 0.8, 1] }
              : { opacity: i < level ? 1 : 0.14, scaleY: i < level ? 1 : 0.8 }
          }
          transition={
            live
              ? { duration: 1.6 + i * 0.3, repeat: Infinity, ease: 'easeInOut', delay: i * 0.2 }
              : { type: 'spring', stiffness: 300, damping: 20 }
          }
        />
      ))}
    </div>
  )
}
