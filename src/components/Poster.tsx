import type { CSSProperties } from 'react'
import type { Project } from '../data/projects'

function rng(seed: number) {
  let s = seed >>> 0
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0
    return s / 4294967296
  }
}

function Orbit() {
  const rings = [46, 86, 126, 166, 206]
  return (
    <g>
      {rings.map((r, i) => (
        <g key={r}>
          <circle cx="200" cy="250" r={r} className="p-line" />
          <g className="p-spin" style={{ animationDuration: `${10 + i * 5}s`, animationDirection: i % 2 ? 'reverse' : 'normal' }}>
            <circle cx={200 + r} cy="250" r={i === 0 ? 7 : 5} className="p-fill" />
            {i > 1 && <circle cx={200 - r} cy="250" r="3" className="p-fill p-dim" />}
          </g>
        </g>
      ))}
      <circle cx="200" cy="250" r="14" className="p-fill p-pulse" />
    </g>
  )
}

function Waves() {
  const arcs = [60, 105, 150, 195, 240]
  const pt = (r: number, deg: number) => {
    const a = (deg * Math.PI) / 180
    return `${(200 + r * Math.cos(a)).toFixed(1)} ${(400 + r * Math.sin(a)).toFixed(1)}`
  }
  return (
    <g>
      {arcs.map((r, i) => (
        <path
          key={r}
          d={`M ${pt(r, -140)} A ${r} ${r} 0 0 1 ${pt(r, -40)}`}
          className="p-line p-wave"
          style={{ animationDelay: `${i * 0.28}s`, strokeWidth: 3 }}
        />
      ))}
      <circle cx="200" cy="400" r="12" className="p-fill p-pulse" />
      <line x1="200" y1="400" x2="200" y2="470" className="p-line" />
    </g>
  )
}

function QR({ seed }: { seed: number }) {
  const n = 15
  const cell = 18
  const gap = 5
  const size = n * cell + (n - 1) * gap
  const ox = (400 - size) / 2
  const oy = (500 - size) / 2
  const r = rng(seed)
  // Blocs « finder » 5x5 aux trois coins : anneau + point central
  const finderLocal = (x: number, y: number): [number, number] | null => {
    const corners: [number, number][] = [[0, 0], [n - 5, 0], [0, n - 5]]
    for (const [cx, cy] of corners) {
      if (x >= cx && x < cx + 5 && y >= cy && y < cy + 5) return [x - cx, y - cy]
    }
    return null
  }
  const cells = []
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const loc = finderLocal(x, y)
      const finder = loc !== null
      const on = loc
        ? loc[0] === 0 || loc[0] === 4 || loc[1] === 0 || loc[1] === 4 || (loc[0] === 2 && loc[1] === 2)
        : r() > 0.52
      if (!on) continue
      const flick = !finder && r() > 0.7
      cells.push(
        <rect
          key={`${x}-${y}`}
          x={ox + x * (cell + gap)}
          y={oy + y * (cell + gap)}
          width={cell}
          height={cell}
          rx="4"
          className={`p-fill${flick ? ' p-flick' : ''}`}
          style={flick ? { animationDelay: `${(r() * 3).toFixed(2)}s` } : undefined}
        />,
      )
    }
  }
  return <g>{cells}</g>
}

function Shield() {
  const dots = []
  for (let y = 0; y < 11; y++) for (let x = 0; x < 9; x++) dots.push(<circle key={`${x}-${y}`} cx={40 + x * 40} cy={40 + y * 42} r="1.6" className="p-fill p-dim" />)
  return (
    <g>
      {dots}
      <path d="M200 90 L318 132 V248 C318 330 262 392 200 418 C138 392 82 330 82 248 V132 Z" className="p-line" style={{ strokeWidth: 3 }} />
      <path d="M200 124 L290 156 V248 C290 312 248 360 200 382 C152 360 110 312 110 248 V156 Z" className="p-line p-dim" />
      <g className="p-scan">
        <line x1="70" y1="0" x2="330" y2="0" className="p-line" style={{ strokeWidth: 3 }} />
        <rect x="70" y="-40" width="260" height="40" className="p-fill p-glow" />
      </g>
      <rect x="170" y="236" width="60" height="48" rx="8" className="p-fill" />
      <path d="M180 236 v-16 a20 20 0 0 1 40 0 v16" className="p-line" style={{ strokeWidth: 5 }} />
    </g>
  )
}

function Monte({ seed }: { seed: number }) {
  const r = rng(seed)
  const paths = []
  const N = 46
  const steps = 34
  for (let k = 0; k < N; k++) {
    let y = 330
    let d = `M 36 ${y}`
    for (let s = 1; s <= steps; s++) {
      y += (r() - 0.5) * 30 - 3.2
      d += ` L ${36 + s * (330 / steps)} ${y.toFixed(1)}`
    }
    paths.push(
      <path
        key={k}
        d={d}
        pathLength={1}
        className="p-line p-draw"
        style={{ animationDelay: `${(k * 0.07).toFixed(2)}s`, opacity: 0.25 + r() * 0.5 }}
      />,
    )
  }
  return (
    <g>
      <line x1="36" y1="330" x2="372" y2="330" className="p-line p-dim" strokeDasharray="3 7" />
      <g>{paths}</g>
      <path d="M 36 330 C 120 310 200 290 372 230" pathLength={1} className="p-line p-draw" style={{ strokeWidth: 4, opacity: 1 }} />
      <circle cx="372" cy="230" r="7" className="p-fill p-pulse" />
    </g>
  )
}

export function Poster({ project, className = '' }: { project: Project; className?: string }) {
  const seed = project.id.split('').reduce((a, c) => a + c.charCodeAt(0) * 31, 7)
  return (
    <div className={`poster ${className}`} style={{ '--h': project.hue } as CSSProperties}>
      <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" aria-hidden>
        {project.kind === 'orbit' && <Orbit />}
        {project.kind === 'waves' && <Waves />}
        {project.kind === 'qr' && <QR seed={seed} />}
        {project.kind === 'shield' && <Shield />}
        {project.kind === 'monte' && <Monte seed={seed} />}
      </svg>
      <span className="poster__idx mono">{project.index}</span>
      <span className="poster__name mono">{project.name}</span>
    </div>
  )
}
