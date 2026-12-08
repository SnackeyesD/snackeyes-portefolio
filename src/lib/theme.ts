/**
 * Thème de l'UI fixe (nav, curseur) selon la section située sous la nav.
 * Les sections claires déclarent data-theme="light". Un overlay peut forcer le thème sombre.
 */
let forced = false

function update() {
  let theme = 'dark'
  if (!forced) {
    const el = document.elementFromPoint(window.innerWidth * 0.28, 48)
    const host = el?.closest<HTMLElement>('[data-theme]')
    if (host?.dataset.theme === 'light') theme = 'light'
  }
  if (document.documentElement.dataset.theme !== theme) document.documentElement.dataset.theme = theme
}

export function initTheme() {
  window.addEventListener('scroll', update, { passive: true })
  window.addEventListener('resize', update)
  update()
  return () => {
    window.removeEventListener('scroll', update)
    window.removeEventListener('resize', update)
  }
}

export function forceDark(on: boolean) {
  forced = on
  update()
}
