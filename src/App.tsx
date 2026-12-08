import { Suspense, useCallback, useEffect, useState, lazy } from 'react'
import { AnimatePresence } from 'motion/react'
import { Loader } from './components/Loader'
import { Cursor } from './components/Cursor'
import { Nav } from './components/Nav'
import { Hero } from './components/Hero'
import { destroyLenis, initLenis, lockScroll } from './lib/lenis'
import { initTheme } from './lib/theme'

// Lazy-load sections below the fold (named exports → default)
const Marquee = lazy(() => import('./components/Marquee').then(m => ({ default: m.Marquee })))
const About = lazy(() => import('./components/About').then(m => ({ default: m.About })))
const Work = lazy(() => import('./components/Work').then(m => ({ default: m.Work })))
const Services = lazy(() => import('./components/Services').then(m => ({ default: m.Services })))
const Contact = lazy(() => import('./components/Contact').then(m => ({ default: m.Contact })))

function SectionFallback() {
  return null
}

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
        <Suspense fallback={<SectionFallback />}>
          <Marquee />
          <About />
          <Work />
          <Services />
          <Contact />
        </Suspense>
      </main>
    </>
  )
}