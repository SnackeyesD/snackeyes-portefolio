import { useEffect, useRef } from 'react'

/**
 * Champ d'ondes (canvas 2D). Des lignes ondulent doucement ; près du curseur,
 * elles s'agitent et s'illuminent en vert acide. Suspendu hors écran.
 */
export function SignalField() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current!
    const ctx = canvas.getContext('2d')!
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let w = 0
    let h = 0
    let raf = 0
    let visible = true
    const m = { x: -9999, y: -9999, tx: -9999, ty: -9999 }

    const resize = () => {
      const r = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = r.width
      h = r.height
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      if (reduced) draw(0)
    }

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect()
      m.tx = e.clientX - r.left
      m.ty = e.clientY - r.top
    }

    const draw = (t: number) => {
      m.x += (m.tx - m.x) * 0.08
      m.y += (m.ty - m.y) * 0.08
      ctx.clearRect(0, 0, w, h)

      const rows = Math.max(14, Math.round(h / 30))
      const step = 7
      const grad = ctx.createLinearGradient(m.x - 340, 0, m.x + 340, 0)
      grad.addColorStop(0, 'rgba(212,255,58,0)')
      grad.addColorStop(0.5, 'rgba(212,255,58,0.95)')
      grad.addColorStop(1, 'rgba(212,255,58,0)')

      ctx.lineWidth = 1
      for (let i = 0; i < rows; i++) {
        const by = ((i + 0.5) * h) / rows
        const dyc = by - m.y
        const lineInf = Math.exp(-(dyc * dyc) / (2 * 150 * 150))

        ctx.beginPath()
        for (let x = 0; x <= w + step; x += step) {
          const dx = x - m.x
          const inf = Math.exp(-(dx * dx + dyc * dyc) / (2 * 190 * 190))
          const wave =
            Math.sin(x * 0.0055 + t * 0.0005 + i * 0.35) * 7 +
            Math.sin(x * 0.012 - t * 0.0008 + i * 0.8) * 3.5
          const y = by + wave + inf * Math.sin(x * 0.045 - t * 0.004 + i) * 30
          if (x === 0) ctx.moveTo(x, y)
          else ctx.lineTo(x, y)
        }
        ctx.strokeStyle = 'rgba(237,235,228,0.13)'
        ctx.stroke()
        if (lineInf > 0.04) {
          ctx.strokeStyle = grad
          ctx.lineWidth = 1.8
          ctx.globalAlpha = Math.min(1, lineInf * 1.2)
          ctx.stroke()
          ctx.globalAlpha = 1
          ctx.lineWidth = 1
        }
      }
    }

    const loop = (t: number) => {
      if (visible) draw(t)
      raf = requestAnimationFrame(loop)
    }

    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { threshold: 0 })
    io.observe(canvas)
    resize()
    window.addEventListener('resize', resize)
    if (!reduced) {
      window.addEventListener('pointermove', onMove, { passive: true })
      raf = requestAnimationFrame(loop)
    }

    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onMove)
    }
  }, [])

  return <canvas ref={ref} className="signal-field" aria-hidden />
}
