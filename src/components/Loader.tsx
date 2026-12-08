import { useEffect, useState } from 'react'
import { animate, motion } from 'motion/react'
import { SignalBars } from './SignalBars'

/**
 * Séquence d'ouverture écrite : « recherche de signal » -> connecté.
 * Compteur 0→100, barres qui s'allument, puis rideau qui se lève.
 */
export function Loader({ onDone }: { onDone: () => void }) {
  const [n, setN] = useState(0)
  const [phase, setPhase] = useState<'search' | 'locked'>('search')

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const controls = animate(0, 100, {
      duration: reduced ? 0.4 : 2.4,
      ease: [0.65, 0, 0.35, 1],
      onUpdate: (v) => setN(Math.round(v)),
      onComplete: () => {
        setPhase('locked')
        setTimeout(onDone, reduced ? 100 : 650)
      },
    })
    return () => controls.stop()
  }, [onDone])

  const level = n < 20 ? 0 : n < 45 ? 1 : n < 75 ? 2 : 3

  return (
    <motion.div
      className="loader"
      role="status"
      aria-label="Chargement"
      initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
      exit={{ clipPath: 'inset(0% 0% 100% 0%)', transition: { duration: 1.05, ease: [0.76, 0, 0.24, 1] } }}
    >
      <div className="loader__top">
        <span className="mono">SAYI GLOIRE — PORTFOLIO</span>
        <span className="mono">4.26°S · 15.24°E</span>
      </div>

      <div className="loader__center">
        <SignalBars level={level} size="lg" />
        <p className="mono loader__status">
          {phase === 'search' ? 'Recherche du signal…' : 'Connecté · Brazzaville'}
        </p>
      </div>

      <div className="loader__bottom">
        <motion.span
          className="loader__count"
          animate={{ color: phase === 'locked' ? '#d4ff3a' : '#edebe4' }}
        >
          {String(n).padStart(3, '0')}
        </motion.span>
        <div className="loader__bar" aria-hidden>
          <motion.i style={{ transformOrigin: 'left' }} animate={{ scaleX: n / 100 }} transition={{ duration: 0.1 }} />
        </div>
      </div>
    </motion.div>
  )
}
