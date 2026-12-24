import { motion } from 'motion/react'
import { LottieSvg as Lottie } from 'lottie-react'
import { Magnetic } from './Magnetic'
import { SignalBars } from './SignalBars'
import { pulseLottie, INK } from '../lib/lottieData'
import { scrollToTop } from '../lib/lenis'
import { useClock } from '../hooks/useClock'
import { CvDownload } from './CvDownload'

const pulse = pulseLottie(INK, 400)
const EASE = [0.16, 1, 0.3, 1] as const

export function Contact() {
  const time = useClock()
  return (
    <section className="contact sheet sheet--lime" id="contact" data-theme="light">
      <div className="contact__pulse" aria-hidden>
        <Lottie src={pulse} loop autoplay />
      </div>

      <div className="wrap contact__inner">
        <p className="eyebrow mono">
          <span /> Contact
        </p>

        <h2 className="contact__title" aria-label="Ouvrir un canal">
          {['Ouvrir', 'un canal'].map((line, i) => (
            <span className="mask" key={line}>
              <motion.span
                initial={{ y: '110%' }}
                whileInView={{ y: '0%' }}
                viewport={{ once: true, margin: '-15%' }}
                transition={{ duration: 1.2, ease: EASE, delay: i * 0.12 }}
                className={i ? 'serif' : ''}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h2>

        <div className="contact__row">
          <div className="contact__intro">
            <p className="contact__lead">
              Un produit à lancer, une plateforme à faire passer à l'échelle, une équipe qui cherche un ingénieur full-stack&nbsp;? Parlons-en.
            </p>
            <CvDownload />
          </div>
          <div className="contact__actions">
            <Magnetic>
              <a className="btn btn--ink btn--xl" href="https://github.com/SnackeyesD" target="_blank" rel="noreferrer noopener" data-cursor="hide">
                Me contacter sur GitHub <span aria-hidden>↗</span>
              </a>
            </Magnetic>
            <Magnetic>
              <a className="btn btn--outline btn--xl" href="https://www.linkedin.com/in/gloire-sayi-082437349" target="_blank" rel="noreferrer noopener" data-cursor="hide">
                LinkedIn <span aria-hidden>↗</span>
              </a>
            </Magnetic>
            <Magnetic>
              <a className="btn btn--outline btn--xl" href="mailto:messiasayi@gmail.com" data-cursor="hide">
                Email <span aria-hidden>↗</span>
              </a>
            </Magnetic>
          </div>
        </div>
      </div>

      <footer className="footer wrap">
        <div className="footer__l">
          <SignalBars live size="md" />
          <span className="mono">© 2026 SAYI Gloire — Brazzaville, {time}</span>
        </div>
        <div className="footer__r mono">
          <a href="https://github.com/SnackeyesD" target="_blank" rel="noreferrer noopener">GitHub</a>
          <a href="https://www.linkedin.com/in/gloire-sayi-082437349" target="_blank" rel="noreferrer noopener">LinkedIn</a>
          <a href="mailto:messiasayi@gmail.com">Email</a>
          <button onClick={scrollToTop}>Haut ↑</button>
        </div>
      </footer>
    </section>
  )
}
