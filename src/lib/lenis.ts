import Lenis from 'lenis'

let instance: Lenis | null = null

export function initLenis(): Lenis {
  instance = new Lenis({ lerp: 0.085, wheelMultiplier: 0.95 })
  return instance
}

export function destroyLenis() {
  instance?.destroy()
  instance = null
}

export function lockScroll(lock: boolean) {
  if (lock) instance?.stop()
  else instance?.start()
  document.documentElement.classList.toggle('is-locked', lock)
}

export function scrollToId(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  if (instance) {
    instance.scrollTo(el, { duration: 1.5, easing: (t: number) => 1 - Math.pow(1 - t, 4) })
  } else {
    el.scrollIntoView({ behavior: 'smooth' })
  }
}

export function scrollToTop() {
  if (instance) instance.scrollTo(0, { duration: 1.6, easing: (t: number) => 1 - Math.pow(1 - t, 4) })
  else window.scrollTo({ top: 0, behavior: 'smooth' })
}
