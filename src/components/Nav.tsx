import { motion, useScroll, useSpring } from 'motion/react'
import { scrollToId, scrollToTop } from '../lib/lenis'
import { useClock } from '../hooks/useClock'

const links = [
  { id: 'work', label: 'Travaux' },
  { id: 'about', label: 'À propos' },
  { id: 'services', label: 'Expertise' },
  { id: 'contact', label: 'Contact' },
]

export function Nav({ ready }: { ready: boolean }) {
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 })
  const time = useClock()

  return (
    <>
      <motion.div className="progress" style={{ scaleX: progress }} aria-hidden />
      <motion.header
        className="nav"
        initial={{ y: -40, opacity: 0 }}
        animate={ready ? { y: 0, opacity: 1 } : {}}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
      >
        <button className="nav__logo" onClick={scrollToTop} data-cursor="Top" aria-label="Retour en haut">
          <span className="nav__dot" aria-hidden />
          <span>SG<sup>®</sup></span>
        </button>
        <span className="nav__clock mono" aria-label="Heure à Brazzaville">
          BZV {time} <i>UTC+1</i>
        </span>
        <nav aria-label="Principal">
          <ul>
            {links.map((l) => (
              <li key={l.id}>
                <button onClick={() => scrollToId(l.id)} className="nav__link">
                  <span data-text={l.label}>{l.label}</span>
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </motion.header>
    </>
  )
}
