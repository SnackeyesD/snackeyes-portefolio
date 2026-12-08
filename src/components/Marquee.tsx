import { motion, useScroll, useSpring, useTransform, useVelocity } from 'motion/react'
import { stackWords } from '../data/projects'

/** Bande défilante dont l'inclinaison réagit à la vitesse du scroll. */
export function Marquee() {
  const { scrollY } = useScroll()
  const v = useVelocity(scrollY)
  const sv = useSpring(v, { stiffness: 120, damping: 30 })
  const skew = useTransform(sv, [-3000, 0, 3000], [-6, 0, 6], { clamp: true })

  const items = [...stackWords, ...stackWords]
  return (
    <div className="marquee" aria-hidden>
      <motion.div className="marquee__skew" style={{ skewX: skew }}>
        <div className="marquee__track">
          {items.map((w, i) => (
            <span key={i} className="marquee__item">
              {w}
              <i />
            </span>
          ))}
        </div>
      </motion.div>
    </div>
  )
}
