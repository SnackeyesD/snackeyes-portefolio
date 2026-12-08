/**
 * Animations Lottie générées par code (JSON Lottie valide, 100 % originales).
 * - pulseLottie : anneaux concentriques qui se propagent (le « signal »)
 * - barsLottie  : égaliseur / barres de signal
 */

type RGB = [number, number, number]

const EASE = { i: { x: [0.3], y: [1] }, o: { x: [0.4], y: [0] } }
const EASE3 = { i: { x: [0.3, 0.3, 0.3], y: [1, 1, 1] }, o: { x: [0.4, 0.4, 0.4], y: [0, 0, 0] } }

const transformGroupTr = {
  ty: 'tr',
  p: { a: 0, k: [0, 0] },
  a: { a: 0, k: [0, 0] },
  s: { a: 0, k: [100, 100] },
  r: { a: 0, k: 0 },
  o: { a: 0, k: 100 },
  sk: { a: 0, k: 0 },
  sa: { a: 0, k: 0 },
}

const base = (name: string, op: number, size: number, layers: unknown[]) => ({
  v: '5.7.0',
  fr: 60,
  ip: 0,
  op,
  w: size,
  h: size,
  nm: name,
  ddd: 0,
  assets: [],
  layers,
})

export function pulseLottie(color: RGB, size = 200) {
  const OP = 150
  const c = size / 2
  const ring = (i: number, delay: number) => ({
    ddd: 0,
    ind: i + 1,
    ty: 4,
    nm: `ring-${i}`,
    sr: 1,
    ks: {
      o: {
        a: 1,
        k: [
          { t: delay, s: [90], ...EASE },
          { t: delay + 90, s: [0] },
        ],
      },
      r: { a: 0, k: 0 },
      p: { a: 0, k: [c, c, 0] },
      a: { a: 0, k: [0, 0, 0] },
      s: {
        a: 1,
        k: [
          { t: delay, s: [4, 4, 100], ...EASE3 },
          { t: delay + 90, s: [100, 100, 100] },
        ],
      },
    },
    ao: 0,
    shapes: [
      {
        ty: 'gr',
        it: [
          { ty: 'el', p: { a: 0, k: [0, 0] }, s: { a: 0, k: [size * 0.8, size * 0.8] }, d: 1, nm: 'e' },
          { ty: 'st', c: { a: 0, k: [...color, 1] }, o: { a: 0, k: 100 }, w: { a: 0, k: 2.5 }, lc: 2, lj: 2, nm: 's' },
          transformGroupTr,
        ],
        nm: 'g',
      },
    ],
    ip: 0,
    op: OP,
    st: 0,
    bm: 0,
  })

  const core = {
    ddd: 0,
    ind: 10,
    ty: 4,
    nm: 'core',
    sr: 1,
    ks: {
      o: { a: 0, k: 100 },
      r: { a: 0, k: 0 },
      p: { a: 0, k: [c, c, 0] },
      a: { a: 0, k: [0, 0, 0] },
      s: {
        a: 1,
        k: [
          { t: 0, s: [100, 100, 100], ...EASE3 },
          { t: 30, s: [130, 130, 100], ...EASE3 },
          { t: 60, s: [100, 100, 100] },
        ],
      },
    },
    ao: 0,
    shapes: [
      {
        ty: 'gr',
        it: [
          { ty: 'el', p: { a: 0, k: [0, 0] }, s: { a: 0, k: [size * 0.14, size * 0.14] }, d: 1, nm: 'e' },
          { ty: 'fl', c: { a: 0, k: [...color, 1] }, o: { a: 0, k: 100 }, r: 1, nm: 'f' },
          transformGroupTr,
        ],
        nm: 'g',
      },
    ],
    ip: 0,
    op: OP,
    st: 0,
    bm: 0,
  }

  return base('pulse', OP, size, [core, ring(0, 0), ring(1, 30), ring(2, 60)])
}

export function barsLottie(color: RGB, size = 200) {
  const OP = 120
  const n = 5
  const bw = size * 0.1
  const gap = size * 0.06
  const total = n * bw + (n - 1) * gap
  const x0 = (size - total) / 2 + bw / 2
  const h = size * 0.7
  const baseline = size * 0.85

  const bar = (i: number) => {
    const d = i * 10
    const lo = 25 + (i % 2) * 10
    return {
      ddd: 0,
      ind: i + 1,
      ty: 4,
      nm: `bar-${i}`,
      sr: 1,
      ks: {
        o: { a: 0, k: 100 },
        r: { a: 0, k: 0 },
        p: { a: 0, k: [x0 + i * (bw + gap), baseline, 0] },
        a: { a: 0, k: [0, h / 2, 0] },
        s: {
          a: 1,
          k: [
            { t: 0, s: [100, lo, 100], ...EASE3 },
            { t: 30 + d / 2, s: [100, 100 - i * 6, 100], ...EASE3 },
            { t: 70, s: [100, lo + 20, 100], ...EASE3 },
            { t: OP, s: [100, lo, 100] },
          ],
        },
      },
      ao: 0,
      shapes: [
        {
          ty: 'gr',
          it: [
            { ty: 'rc', d: 1, s: { a: 0, k: [bw, h] }, p: { a: 0, k: [0, 0] }, r: { a: 0, k: bw / 2 }, nm: 'r' },
            { ty: 'fl', c: { a: 0, k: [...color, 1] }, o: { a: 0, k: 100 }, r: 1, nm: 'f' },
            transformGroupTr,
          ],
          nm: 'g',
        },
      ],
      ip: 0,
      op: OP,
      st: 0,
      bm: 0,
    }
  }

  return base('bars', OP, size, Array.from({ length: n }, (_, i) => bar(i)))
}

// #d4ff3a / #0a0b0a en [0..1]
export const LIME: RGB = [0.831, 1, 0.227]
export const INK: RGB = [0.039, 0.043, 0.039]
