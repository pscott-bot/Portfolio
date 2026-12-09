import { useEffect, useRef, useState } from 'react'

const CELL = 56 // grid pitch in px
const RADIUS = 170 // how far the cursor's push reaches
const PUSH = 34 // the most a square moves, in px

/**
 * A grid of faint squares that sits behind the banner's content. Squares near the
 * cursor drift away from it and spring back when the cursor leaves. It listens on its
 * parent, so the banner's links stay clickable, and stays still for reduced motion.
 */
export function SquareField() {
  const layer = useRef<HTMLDivElement>(null)
  const [grid, setGrid] = useState({ cols: 0, rows: 0 })

  // Fill the banner with whole cells, and refill when it changes size.
  useEffect(() => {
    const el = layer.current
    if (!el) return
    const measure = () =>
      setGrid({ cols: Math.ceil(el.clientWidth / CELL) + 1, rows: Math.ceil(el.clientHeight / CELL) + 1 })
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  useEffect(() => {
    const el = layer.current
    const host = el?.parentElement
    if (!el || !host || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const squares = Array.from(el.children) as HTMLElement[]
    let frame = 0
    let x = 0
    let y = 0

    const apply = () => {
      frame = 0
      for (const sq of squares) {
        const dx = sq.offsetLeft + sq.offsetWidth / 2 - x
        const dy = sq.offsetTop + sq.offsetHeight / 2 - y
        const d = Math.hypot(dx, dy)
        if (d >= RADIUS || d === 0) {
          sq.style.transform = ''
          continue
        }
        const f = (1 - d / RADIUS) ** 2
        sq.style.transform = `translate(${(dx / d) * PUSH * f}px, ${(dy / d) * PUSH * f}px) rotate(${(dx / d) * 18 * f}deg)`
      }
    }
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect()
      x = e.clientX - r.left
      y = e.clientY - r.top
      el.dataset.active = ''
      if (!frame) frame = requestAnimationFrame(apply)
    }
    const leave = () => {
      cancelAnimationFrame(frame)
      frame = 0
      delete el.dataset.active
      for (const sq of squares) sq.style.transform = ''
    }
    host.addEventListener('pointermove', move)
    host.addEventListener('pointerleave', leave)
    return () => {
      leave()
      host.removeEventListener('pointermove', move)
      host.removeEventListener('pointerleave', leave)
    }
  }, [grid])

  return (
    <div
      ref={layer}
      aria-hidden="true"
      className="square-field pointer-events-none absolute inset-0 grid content-start justify-start"
      style={{ gridTemplateColumns: `repeat(${grid.cols}, ${CELL}px)`, gridAutoRows: `${CELL}px` }}
    >
      {Array.from({ length: grid.cols * grid.rows }, (_, i) => (
        <span key={i} className="m-auto size-8 border border-white/10 bg-white/[0.02]" />
      ))}
    </div>
  )
}
