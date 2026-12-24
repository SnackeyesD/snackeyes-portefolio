import { useEffect, useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { LottieSvg as Lottie } from 'lottie-react'
import { SignalField } from './SignalField'
import { pulseLottie, LIME } from '../lib/lottieData'
import { scrollToId } from '../lib/lenis'
import { CvDownload } from './CvDownload'

const pulse = pulseLottie(LIME)
const EASE = [0.16, 1, 0.3, 1] as const

/** Titre dont les lettres réagissent à la proximité du curseur (graisse + couleur). */
function Title({ text, ready, delay = 0, className = '' }: { text: string; ready: boolean; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const chars = Array.from(el.querySelectorAll<HTMLElement>('[data-ch]'))
    let raf = 0
    let px = -9999
    let py = -9999
    const tick = () => {
      raf = 0
      for (const c of chars) {
        const r = c.getBoundingClientRect()
        const dx = px - (r.left + r.width / 2)
        const dy = py - (r.top + r.height / 2)
        const p = Math.max(0, 1 - Math.hypot(dx, dy) / 260)
        c.style.setProperty('--p', p.toFixed(3))
      }
    }
    const move = (e: PointerEvent) => {
      px = e.clientX
      py = e.clientY
      if (!raf) raf = requestAnimationFrame(tick)
    }
    const leave = () => {
      px = py = -9999
      if (!raf) raf = requestAnimationFrame(tick)
    }
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerleave', leave)
    return () => {
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerleave', leave)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div ref={ref} className={`hero__line ${className}`} aria-hidden>
      {Array.from(text).map((ch, i) => (
        <span className="mask" key={i}>
          <motion.span
            data-ch
            className="ch"
            initial={{ y: '115%', rotate: 6 }}
            animate={ready ? { y: '0%', rotate: 0 } : {}}
            transition={{ duration: 1.25, ease: EASE, delay: delay + i * 0.055 }}
          >
            {ch}
          </motion.span>
        </span>
      ))}
    </div>
  )
}

export function Hero({ ready }: { ready: boolean }) {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '22%'])
  const o = useTransform(scrollYProgress, [0, 0.8], [1, 0])
  const field = useTransform(scrollYProgress, [0, 1], ['0%', '12%'])

  const fade = (d: number) => ({
    initial: { opacity: 0, y: 24 },
    animate: ready ? { opacity: 1, y: 0 } : {},
    transition: { duration: 1, ease: EASE, delay: d },
  })

  return (
    <section className="hero" ref={ref} id="top">
      <motion.div className="hero__field" style={{ y: field }}>
        <SignalField />
      </motion.div>

      <motion.div className="hero__inner" style={{ y, opacity: o }}>
        <div className="hero__meta">
          <motion.span className="mono" {...fade(1.1)}>
            Full-Stack Software Engineer
          </motion.span>
          <motion.span className="mono hero__meta-r" {...fade(1.2)}>
            Telecom VAS · Mobile Money<br />
            Ex-Huawei · Brazzaville, CG
          </motion.span>
        </div>

        <h1 className="hero__title" aria-label="SAYI Gloire">
          <Title text="SAYI" ready={ready} delay={0.1} className="hero__a" />
          <Title text="Gloire" ready={ready} delay={0.45} className="hero__b" />
        </h1>

        <div className="hero__foot">
          <motion.div className="hero__intro" {...fade(1.35)}>
            <p className="hero__lead">
              Je construis des produits <em>fintech</em>, <em>edtech</em> et <em>marketplaces</em> pour l’Afrique francophone, du signal télécom jusqu’à l’interface.
            </p>
            <CvDownload />
          </motion.div>

          <motion.div className="hero__badge" {...fade(1.5)}>
            <span className="hero__pulse">
              <Lottie src={pulse} loop autoplay />
            </span>
            <span className="mono">
              Ouvert au remote
              <br />
              <b>ON AIR</b>
            </span>
          </motion.div>

          <motion.button className="hero__scroll mono" onClick={() => scrollToId('work')} data-cursor="Go" {...fade(1.65)}>
            <span>Scroll</span>
            <i aria-hidden />
          </motion.button>
        </div>
      </motion.div>
    </section>
  )
}
