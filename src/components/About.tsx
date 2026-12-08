import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import type { MotionValue } from 'motion/react'

const statement =
  'J’ai travaillé au cœur du Telecom VAS et du Mobile Money chez Huawei. Aujourd’hui je conçois et livre des produits complets — base de données, API, interface, animation — pour des marchés où chaque octet et chaque franc comptent.'

function Word({ children, range, progress, accent }: { children: string; range: [number, number]; progress: MotionValue<number>; accent?: boolean }) {
  const o = useTransform(progress, range, [0.14, 1])
  return (
    <motion.span style={{ opacity: o }} className={accent ? 'is-accent' : undefined}>
      {children}{' '}
    </motion.span>
  )
}

export function About() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.55'] })
  const words = statement.split(' ')
  const accents = new Set(['Telecom', 'VAS', 'Mobile', 'Money', 'complets'])

  return (
    <section className="about" id="about">
      <div className="wrap">
        <p className="eyebrow mono">
          <span /> À propos
        </p>
        <div ref={ref}>
          <p className="about__text">
            {words.map((w, i) => {
              const s = i / words.length
              const e = Math.min(1, s + 1.6 / words.length)
              return (
                <Word key={i} range={[s, e]} progress={scrollYProgress} accent={accents.has(w.replace(/[.,—]/g, ''))}>
                  {w}
                </Word>
              )
            })}
          </p>
        </div>

        <dl className="about__facts">
          {[
            ['Basé à', 'Brazzaville, Congo 🇨🇬'],
            ['Spécialités', 'React · Node.js · TypeScript'],
            ['Terrain', 'Telecom VAS · Mobile Money'],
            ['Disponibilité', 'Remote, ouvert aux missions'],
          ].map(([k, v], i) => (
            <motion.div
              key={k}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10%' }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: i * 0.08 }}
            >
              <dt className="mono">{k}</dt>
              <dd>{v}</dd>
            </motion.div>
          ))}
        </dl>
      </div>
    </section>
  )
}
