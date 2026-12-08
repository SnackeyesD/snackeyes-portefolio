import { useEffect, useRef } from 'react'
import { motion } from 'motion/react'
import { projects } from '../data/projects'
import { Poster } from './Poster'
import { lockScroll } from '../lib/lenis'
import { forceDark } from '../lib/theme'

const EASE = [0.16, 1, 0.3, 1] as const

export function CaseStudy({ id, onClose, onNavigate }: { id: string; onClose: () => void; onNavigate: (id: string) => void }) {
  const idx = projects.findIndex((p) => p.id === id)
  const p = projects[idx]
  const next = projects[(idx + 1) % projects.length]
  const scroller = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    lockScroll(true)
    forceDark(true)
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      lockScroll(false)
      forceDark(false)
    }
  }, [onClose])

  useEffect(() => {
    scroller.current?.scrollTo({ top: 0 })
  }, [id])

  if (!p) return null

  const up = (d = 0) => ({
    initial: { opacity: 0, y: 50 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-8%', root: scroller },
    transition: { duration: 0.9, ease: EASE, delay: d },
  })

  return (
    <motion.div
      className="case"
      role="dialog"
      aria-modal="true"
      aria-label={`Étude de cas ${p.name}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.45 } }}
      transition={{ duration: 0.35 }}
    >
      <div className="case__scroll" ref={scroller} data-lenis-prevent>
        <div className="case__bar">
          <span className="mono">
            {p.index} / {String(projects.length).padStart(2, '0')}
          </span>
          <button ref={closeRef} className="case__close mono" onClick={onClose} data-cursor="Close">
            Fermer <kbd>esc</kbd>
          </button>
        </div>

        <div className="case__hero">
          <motion.h2
            key={p.id + 'h'}
            className="case__title"
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1.1, ease: EASE, delay: 0.2 }}
          >
            {p.name}
          </motion.h2>
          <motion.p className="case__pitch" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: EASE, delay: 0.35 }}>
            {p.pitch}
          </motion.p>

        </div>

        <div className="case__grid">
        <motion.div
          layoutId={`poster-${p.id}`}
          className="case__poster"
          transition={{ type: 'spring', stiffness: 200, damping: 30 }}
        >
          <Poster project={p} />
        </motion.div>

        <div className="case__col">
        <motion.dl className="case__meta" {...up()}>
          {[
            ['Rôle', p.role],
            ['Année', p.year],
            ['Statut', p.status],
            ['Type', p.tag],
          ].map(([k, v]) => (
            <div key={k}>
              <dt className="mono">{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </motion.dl>

        <div className="case__body">
          <motion.section {...up()}>
            <h3 className="mono">01 — Le défi</h3>
            <p>{p.challenge}</p>
          </motion.section>
          <motion.section {...up(0.05)}>
            <h3 className="mono">02 — Ce que j’ai construit</h3>
            <p>{p.solution}</p>
          </motion.section>
          <motion.section {...up(0.1)}>
            <h3 className="mono">03 — Sous le capot</h3>
            <ul className="chips">
              {p.stack.map((s, i) => (
                <motion.li
                  key={s}
                  initial={{ opacity: 0, scale: 0.85, y: 14 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: true, root: scroller }}
                  transition={{ duration: 0.6, ease: EASE, delay: i * 0.04 }}
                >
                  {s}
                </motion.li>
              ))}
            </ul>
            {p.link && (
              <a className="btn" href={p.link.href} target="_blank" rel="noreferrer noopener" data-cursor="hide">
                {p.link.label} <span aria-hidden>↗</span>
              </a>
            )}
          </motion.section>
        </div>
        </div>
        </div>

        <button className="case__next" onClick={() => onNavigate(next.id)} data-cursor="Next">
          <span className="mono">Projet suivant</span>
          <span className="case__next-name">{next.name}</span>
          <span className="case__next-line" aria-hidden />
        </button>
      </div>
    </motion.div>
  )
}
