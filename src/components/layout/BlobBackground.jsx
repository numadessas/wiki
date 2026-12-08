import { useEffect, useRef } from 'react'

// Colourful, grainy gradient blobs that drift and follow the pointer
// (inspired by ponpon-mania.com). Pure DOM + rAF, no canvas.
const BLOBS = [
  { color: 'var(--orange)', size: 62, x: 0.30, y: 0.35, depth: 0.55, drift: 0.9 },
  { color: 'var(--blob-lilac)', size: 54, x: 0.78, y: 0.22, depth: -0.35, drift: 1.3 },
  { color: 'var(--green)', size: 40, x: 0.70, y: 0.80, depth: 0.8, drift: 1.1 },
  { color: 'var(--purple)', size: 46, x: 0.12, y: 0.86, depth: -0.6, drift: 0.7 },
  { color: 'var(--orange)', size: 26, x: 0.52, y: 0.62, depth: 1.25, drift: 1.6 },
]

export default function BlobBackground() {
  const refs = useRef([])

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let tx = 0, ty = 0, cx = 0, cy = 0, raf
    const onMove = e => {
      tx = e.clientX / window.innerWidth - 0.5
      ty = e.clientY / window.innerHeight - 0.5
    }
    const tick = t => {
      cx += (tx - cx) * 0.05
      cy += (ty - cy) * 0.05
      const w = window.innerWidth, h = window.innerHeight
      refs.current.forEach((el, i) => {
        if (!el) return
        const b = BLOBS[i]
        const time = reduce ? 0 : t / 1000
        const dx = Math.sin(time * 0.25 * b.drift + i) * 0.04 * w
        const dy = Math.cos(time * 0.2 * b.drift + i * 2) * 0.04 * h
        const px = cx * b.depth * w * 0.35
        const py = cy * b.depth * h * 0.35
        const sc = 1 + Math.sin(time * 0.3 * b.drift + i) * 0.06
        el.style.transform = `translate3d(${(dx + px).toFixed(1)}px, ${(dy + py).toFixed(1)}px, 0) scale(${sc.toFixed(3)})`
      })
      raf = requestAnimationFrame(tick)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    raf = requestAnimationFrame(tick)
    return () => {
      window.removeEventListener('pointermove', onMove)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div className="blob-bg" aria-hidden="true">
      {BLOBS.map((b, i) => (
        <span
          key={i}
          ref={el => (refs.current[i] = el)}
          className="blob"
          style={{
            '--c': b.color,
            width: `${b.size}vmax`,
            height: `${b.size}vmax`,
            left: `calc(${b.x * 100}% - ${b.size / 2}vmax)`,
            top: `calc(${b.y * 100}% - ${b.size / 2}vmax)`,
          }}
        />
      ))}
      <span className="blob-bg__grain" />
    </div>
  )
}
