import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'motion/react'

/**
 * Curseur custom : point + anneau à ressort.
 * Les éléments déclarent leur état avec data-cursor="Label" (ou "hide").
 * Activé uniquement sur pointeur précis (souris / trackpad).
 */
export function Cursor() {
  const [enabled, setEnabled] = useState(() => typeof window !== 'undefined' && window.matchMedia('(pointer: fine)').matches)
  const [label, setLabel] = useState<string | null>(null)
  const [hot, setHot] = useState(false)
  const [down, setDown] = useState(false)

  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const rx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.4 })
  const ry = useSpring(y, { stiffness: 500, damping: 40, mass: 0.4 })

  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine)')
    const onChange = () => setEnabled(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    if (!enabled) return
    document.documentElement.classList.add('has-cursor')
    const move = (e: PointerEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
    }
    const over = (e: PointerEvent) => {
      const t = e.target as Element | null
      if (!t || !t.closest) return
      const c = t.closest('[data-cursor]')
      setLabel(c ? c.getAttribute('data-cursor') : null)
      setHot(!!t.closest('a,button,[role="button"],[data-hot]'))
    }
    const dn = () => setDown(true)
    const up = () => setDown(false)
    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('pointerover', over, { passive: true })
    window.addEventListener('pointerdown', dn)
    window.addEventListener('pointerup', up)
    return () => {
      document.documentElement.classList.remove('has-cursor')
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerover', over)
      window.removeEventListener('pointerdown', dn)
      window.removeEventListener('pointerup', up)
    }
  }, [enabled, x, y])

  if (!enabled) return null

  const hidden = label === 'hide'
  const showLabel = !!label && !hidden
  const size = hidden ? 0 : showLabel ? 84 : hot ? 56 : 34

  return (
    <>
      <motion.div className="cursor-dot" style={{ x, y }} animate={{ scale: hidden ? 0 : down ? 0.6 : 1 }} aria-hidden />
      <motion.div className="cursor-ring" style={{ x: rx, y: ry }} aria-hidden>
        <motion.div
          className={`cursor-ring__body${showLabel ? ' is-label' : ''}`}
          animate={{ width: size, height: size, scale: down ? 0.9 : 1 }}
          transition={{ type: 'spring', stiffness: 380, damping: 28 }}
        >
          <span className="cursor-ring__label" style={{ opacity: showLabel ? 1 : 0 }}>
            {showLabel ? label : ''}
          </span>
        </motion.div>
      </motion.div>
    </>
  )
}
