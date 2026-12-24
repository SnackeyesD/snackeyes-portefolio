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

function Site({ seed, image }: { seed: number; image?: string }) {
  const r = rng(seed)
  // Browser chrome
  const tabs = 4
  const tabW = 85
  const tabH = 28
  const startX = 30
  const winY = 60
  const winH = 380
  const winW = 340
  const contentX = 50
  const contentY = 100
  const contentW = 300
  const contentH = 320

  // Generate animated content blocks - staggered entrance + flicker
  const blocks = []
  const rows = 9
  const cols = 3
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      if (r() > 0.4) continue
      const w = 50 + r() * 140
      const h = 10 + r() * 24
      const x = contentX + col * 100 + r() * 25
      const y = contentY + row * 36 + r() * 8
      const delay = (row * cols + col) * 0.06
      const flicker = r() > 0.6
      blocks.push(
        <rect
          key={`${row}-${col}`}
          x={Math.min(x, contentX + contentW - w)}
          y={Math.min(y, contentY + contentH - h)}
          width={w}
          height={h}
          rx="4"
          className={`p-fill${flicker ? ' p-flick' : ''}`}
          style={{ 
            animationDelay: `${delay}s`, 
            opacity: 0.1 + r() * 0.5,
            animationDuration: `${2.8 + r() * 1.2}s`
          }}
        />
      )
    }
  }

  // Animated lines (text lines) - draw animation
  const lines = []
  const lineRows = 12
  for (let i = 0; i < lineRows; i++) {
    const y = contentY + 20 + i * 26
    const width = 80 + r() * 180
    const delay = i * 0.12
    lines.push(
      <line
        key={i}
        x1={contentX + 10}
        y1={y}
        x2={contentX + 10 + width}
        y2={y}
        className="p-line p-draw"
        style={{ 
          strokeWidth: 1.5,
          animationDelay: `${delay}s`,
          animationDuration: `${4 + r() * 2}s`,
          opacity: 0.2 + r() * 0.4
        }}
      />
    )
  }

  // Navigation dots with active page cycling
  const dots = []
  for (let i = 0; i < 5; i++) {
    dots.push(
      <circle
        key={i}
        cx={200 + (i - 2) * 14}
        cy={winY + winH + 24}
        r={i === 2 ? 5 : 3}
        className={i === 2 ? 'p-fill p-pulse' : 'p-fill p-dim'}
        style={{ animationDelay: `${i * 0.3}s` }}
      />
    )
  }

  // Tab indicator - animated sliding
  const activeTab = 0 // could be animated but keeping deterministic

  return (
    <g>
      {/* Browser window frame */}
      <rect x={startX} y={winY} width={winW} height={winH} rx="12" className="p-line" style={{ strokeWidth: 2 }} />
      
      {/* Tab bar background */}
      <rect x={startX} y={winY} width={winW} height={tabH} rx="12" className="p-line p-dim" style={{ strokeWidth: 1 }} />
      
      {/* Tabs */}
      {[...Array(tabs)].map((_, i) => (
        <g key={i}>
          <rect
            x={startX + 12 + i * (tabW + 6)}
            y={winY + 4}
            width={tabW}
            height={tabH - 8}
            rx="6"
            className={i === activeTab ? 'p-fill' : 'p-fill p-dim'}
            style={{ 
              opacity: i === activeTab ? 1 : 0.25,
              transition: 'opacity 0.3s'
            }}
          />
          {/* Tab title lines */}
          <line
            x1={startX + 20 + i * (tabW + 6)}
            y1={winY + 16}
            x2={startX + 20 + i * (tabW + 6) + 40}
            y2={winY + 16}
            className="p-line p-draw"
            style={{ 
              strokeWidth: 2, 
              animationDelay: `${i * 0.2 + 0.5}s`,
              animationDuration: '3s',
              opacity: i === activeTab ? 0.8 : 0.2
            }}
          />
        </g>
      ))}

      {/* URL bar with animated loading bar */}
      <rect x={contentX} y={winY + tabH + 12} width={contentW} height={20} rx="6" className="p-line p-dim" style={{ strokeWidth: 1 }} />
      <rect x={contentX + 12} y={winY + tabH + 16} width={120} height={12} rx="3" className="p-fill p-dim" style={{ opacity: 0.4 }} />
      {/* Loading progress bar in URL */}
      <rect
        x={contentX + 12}
        y={winY + tabH + 16}
        width={120}
        height={12}
        rx="3"
        className="p-line p-draw"
        style={{ 
          strokeWidth: 2, 
          animationDelay: '0.8s',
          animationDuration: '4s',
          opacity: 0.6
        }}
      />

      {/* Content area - image background suggestion */}
      <defs>
        <clipPath id="site-clip">
          <rect x={contentX} y={contentY} width={contentW} height={contentH} rx="8" />
        </clipPath>
        {/* Pattern for subtle texture */}
        <pattern id="site-grid" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M 20 0 L 0 0 0 20" className="p-line p-dim" style={{ strokeWidth: 0.5, opacity: 0.1 }} />
        </pattern>
        {image && (
          <pattern id="site-image" x="0" y="0" width={contentW} height={contentH} patternUnits="userSpaceOnUse" patternContentUnits="userSpaceOnUse">
            <image 
              x={contentX} 
              y={contentY} 
              width={contentW} 
              height={contentH} 
              href={image} 
              preserveAspectRatio="xMidYMid slice"
            />
          </pattern>
        )}
      </defs>

      {/* Background: image if provided, otherwise grid */}
      <rect 
        x={contentX} 
        y={contentY} 
        width={contentW} 
        height={contentH} 
        rx="8" 
        fill={image ? 'url(#site-image)' : 'url(#site-grid)'} 
        style={{ opacity: image ? 0.25 : 0.3 }}
      />

      {/* Animated content blocks */}
      <g clipPath="url(#site-clip)">
        {/* Large hero block at top */}
        <rect
          x={contentX + 20}
          y={contentY + 20}
          width={contentW - 40}
          height={70}
          rx="8"
          className="p-fill p-pulse"
          style={{ opacity: 0.15, animationDuration: '3s' }}
        />
        {/* Text lines */}
        {lines}
        {/* Content blocks */}
        {blocks}
        {/* Sidebar block */}
        <rect
          x={contentX + contentW - 100}
          y={contentY + 120}
          width={80}
          height={180}
          rx="6"
          className="p-fill p-flick"
          style={{ opacity: 0.12, animationDuration: '3.5s', animationDelay: '0.4s' }}
        />
      </g>

      {/* Page indicator dots */}
      {dots}

      {/* Center pulse */}
      <circle cx={200} cy={winY + winH / 2} r="6" className="p-fill p-pulse" style={{ opacity: 0.5, animationDuration: '2.8s' }} />
      
      {/* Scroll indicator */}
      <g className="p-scan" style={{ animationDuration: '4s' }}>
        <line x1={contentX + 10} y1={contentY} x2={contentX + 10} y2={contentY + contentH} className="p-line p-dim" style={{ strokeWidth: 1, strokeDasharray: '8 12' }} />
      </g>
    </g>
  )
}

function Certify() {
  const lines = [104, 130, 156, 182]
  return (
    <g>
      {/* Document */}
      <rect x="92" y="54" width="216" height="330" rx="14" className="p-line" style={{ strokeWidth: 2 }} />
      <path d="M268 54 h20 l20 20 v26 h-40 Z" className="p-line p-dim" />
      <rect x="116" y="86" width="96" height="12" rx="4" className="p-fill" style={{ opacity: 0.85 }} />
      <rect x="116" y="106" width="62" height="8" rx="4" className="p-fill p-dim" />
      {lines.map((y, i) => (
        <g key={y}>
          <line x1="116" y1={y + 28} x2="270" y2={y + 28} className="p-line p-dim" />
          <rect x={236 + (i % 2) * 8} y={y + 20} width={36 - (i % 2) * 8} height="8" rx="4" className="p-fill" style={{ opacity: 0.35 + i * 0.1 }} />
        </g>
      ))}
      <rect x="116" y="330" width="168" height="30" rx="8" className="p-line" />
      <rect x="130" y="342" width="58" height="8" rx="4" className="p-fill p-dim" />
      <rect x="226" y="340" width="44" height="11" rx="4" className="p-fill" />
      {/* Certification seal */}
      <g className="p-spin" style={{ transformOrigin: '276px 334px', animationDuration: '18s' }}>
        <circle cx="276" cy="334" r="46" className="p-line p-dim" strokeDasharray="4 8" />
      </g>
      <circle cx="276" cy="334" r="34" className="p-fill" style={{ opacity: 0.95 }} />
      <path d="M260 334 l11 12 21 -24" className="p-line" style={{ strokeWidth: 5 }} />
      <circle cx="284" cy="288" r="5" className="p-fill p-pulse" />
      <g className="p-scan" style={{ animationDuration: '4.2s' }}>
        <line x1="76" y1="0" x2="324" y2="0" className="p-line p-dim" strokeDasharray="6 8" />
      </g>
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
        {project.kind === 'site' && <Site seed={seed} image={project.image} />}
        {project.kind === 'certify' && <Certify />}
      </svg>
      <span className="poster__idx mono">{project.index}</span>
      <span className="poster__name mono">{project.name}</span>
    </div>
  )
}
