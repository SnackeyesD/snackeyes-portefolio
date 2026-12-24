import { useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, LayoutGroup, motion, useMotionValue, useSpring, useTransform, useVelocity } from 'motion/react'
import { projects } from '../data/projects'
import { Poster } from './Poster'
import { CaseStudy } from './CaseStudy'

export function Work() {
  const [hover, setHover] = useState<string | null>(null)
  const [open, setOpen] = useState<string | null>(null)

  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 260, damping: 28, mass: 0.6 })
  const sy = useSpring(my, { stiffness: 260, damping: 28, mass: 0.6 })
  const vx = useVelocity(sx)
  const rot = useSpring(useTransform(vx, [-1800, 1800], [-12, 12], { clamp: true }), { stiffness: 200, damping: 20 })

  const current = projects.find((p) => p.id === hover)

  return (
    <section className="work sheet sheet--light" id="work" data-theme="light">
      <LayoutGroup>
        <div className="wrap">
          <header className="work__head">
            <p className="eyebrow mono">
              <span /> Travaux sélectionnés
            </p>
            <motion.h2
              className="display"
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-15%' }}
              transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
            >
              Transmis<span className="serif">sions</span>
              <sup className="mono">({String(projects.length).padStart(2, '0')})</sup>
            </motion.h2>
          </header>

          <ul
            className="rows"
            onPointerMove={(e) => {
              if (e.pointerType !== 'mouse') return
              mx.set(e.clientX)
              my.set(e.clientY)
            }}
            onPointerLeave={() => setHover(null)}
          >
            {projects.map((p, i) => (
              <motion.li
                key={p.id}
                initial={{ opacity: 0, y: 70 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-8%' }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: (i % 3) * 0.05 }}
              >
                <button
                  className="row"
                  onPointerEnter={(e) => e.pointerType === 'mouse' && setHover(p.id)}
                  onFocus={() => setHover(p.id)}
                  onBlur={() => setHover(null)}
                  onClick={() => setOpen(p.id)}
                  data-cursor="hide"
                  aria-label={`Ouvrir l’étude de cas ${p.name}`}
                >
                  <span className="row__idx mono">{p.index}</span>
                  <span className="row__title">
                    {p.collaboration && <span className="row__kind mono">Collaboration</span>}
                    <span className="row__name">
                      <span className="row__swap" data-text={p.name}>{p.name}</span>
                    </span>
                  </span>
                  <span className="row__tag mono">{p.tag}</span>
                  <span className="row__year mono">{p.year}</span>
                  <span className="row__arrow" aria-hidden>
                    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8">
                      <path d="M5 19 19 5M8 5h11v11" />
                    </svg>
                  </span>
                  <span className="row__thumb" aria-hidden>
                    <Poster project={p} />
                  </span>
                </button>
              </motion.li>
            ))}
          </ul>
        </div>

        {/* Aperçu qui suit le curseur (desktop). Partage son layoutId avec le héros de l'étude de cas. */}
        {current && !open && (
          <motion.div className="preview" style={{ x: sx, y: sy, rotate: rot }} aria-hidden>
            <motion.div
              key={current.id}
              layoutId={`poster-${current.id}`}
              className="preview__inner"
              transition={{ type: 'spring', stiffness: 220, damping: 30 }}
            >
              <Poster project={current} />
            </motion.div>
          </motion.div>
        )}

        {createPortal(
          <AnimatePresence>
            {open && <CaseStudy key="case" id={open} onClose={() => setOpen(null)} onNavigate={setOpen} />}
          </AnimatePresence>,
          document.body,
        )}
      </LayoutGroup>
    </section>
  )
}
