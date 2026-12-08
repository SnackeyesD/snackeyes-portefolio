import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { LottieSvg as Lottie } from 'lottie-react'
import { capabilities } from '../data/projects'
import { barsLottie, LIME } from '../lib/lottieData'

const bars = barsLottie(LIME)

export function Services() {
  const [open, setOpen] = useState(0)

  return (
    <section className="services sheet" id="services">
      <div className="wrap">
        <div className="services__head">
          <p className="eyebrow mono">
            <span /> Expertise
          </p>
          <motion.h2
            className="display"
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-15%' }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          >
            Ce que je <span className="serif">fais</span> de mieux
          </motion.h2>
          <div className="services__bars" aria-hidden>
            <Lottie src={bars} loop autoplay />
          </div>
        </div>

        <ul className="acc">
          {capabilities.map((c, i) => {
            const active = open === i
            return (
              <motion.li
                key={c.n}
                className={active ? 'is-open' : ''}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-5%' }}
                transition={{ duration: 0.9, delay: i * 0.07, ease: [0.16, 1, 0.3, 1] }}
              >
                <button
                  className="acc__btn"
                  onClick={() => setOpen(active ? -1 : i)}
                  onPointerEnter={(e) => e.pointerType === 'mouse' && setOpen(i)}
                  aria-expanded={active}
                  data-cursor={active ? undefined : 'Open'}
                >
                  <span className="mono acc__n">{c.n}</span>
                  <span className="acc__title">{c.title}</span>
                  <span className="acc__plus" aria-hidden>
                    <i />
                    <i />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {active && (
                    <motion.div
                      className="acc__panel"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
                    >
                      <div className="acc__inner">
                        <p>{c.text}</p>
                        <ul className="chips chips--sm">
                          {c.tags.map((t) => (
                            <li key={t}>{t}</li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
