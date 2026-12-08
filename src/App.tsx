import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence } from 'motion/react'
import { Loader } from './components/Loader'
import { Cursor } from './components/Cursor'
import { Nav } from './components/Nav'
import { Hero } from './components/Hero'
import { Marquee } from './components/Marquee'
import { About } from './components/About'
import { Work } from './components/Work'
import { Services } from './components/Services'
import { Contact } from './components/Contact'
import { destroyLenis, initLenis, lockScroll } from './lib/lenis'
import { initTheme } from './lib/theme'

export default function App() {
  const [loading, setLoading] = useState(true)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf = 0
    if (!reduced) {
      const lenis = initLenis()
      const loop = (t: number) => {
        lenis.raf(t)
        raf = requestAnimationFrame(loop)
      }
      raf = requestAnimationFrame(loop)
    }
    lockScroll(true)
    window.scrollTo(0, 0)
    const stopTheme = initTheme()
    return () => {
      stopTheme()
      cancelAnimationFrame(raf)
      destroyLenis()
    }
  }, [])

  const done = useCallback(() => {
    setLoading(false)
    setReady(true)
    lockScroll(false)
  }, [])

  return (
    <>
      <div className="grain" aria-hidden />
      <Cursor />
      <AnimatePresence>{loading && <Loader key="loader" onDone={done} />}</AnimatePresence>
      <Nav ready={ready} />
      <main>
        <Hero ready={ready} />
        <Marquee />
        <About />
        <Work />
        <Services />
        <Contact />
      </main>
    </>
  )
}
