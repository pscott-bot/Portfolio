import { useEffect, useRef, useState } from 'react'

const CELL = 18 // grid pitch in px
const RADIUS = 260 // how far the cursor's push reaches
const PUSH = 22 // the most a square moves, in px
const SETTLE = 180 // ms without movement before the squares go back

/**
 * A grid of touching squares behind the banner's content, hidden until the cursor is
 * near: squares around it appear and drift away from it, then spring back and fade
 * when the cursor stops or leaves. It listens on its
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
    // Centres come from the grid, so a frame reads no layout.
    const cx = squares.map((_, i) => (i % grid.cols) * CELL + CELL / 2)
    const cy = squares.map((_, i) => Math.floor(i / grid.cols) * CELL + CELL / 2)
    let lit = new Set<number>()
    let frame = 0
    let idle = 0
    let x = 0
    let y = 0

    const apply = () => {
      frame = 0
      const next = new Set<number>()
      // Only the cells within reach of the cursor.
      const c0 = Math.max(0, Math.floor((x - RADIUS) / CELL))
      const c1 = Math.min(grid.cols - 1, Math.ceil((x + RADIUS) / CELL))
      const r0 = Math.max(0, Math.floor((y - RADIUS) / CELL))
      const r1 = Math.min(grid.rows - 1, Math.ceil((y + RADIUS) / CELL))
      for (let r = r0; r <= r1; r++) {
        for (let c = c0; c <= c1; c++) {
          const i = r * grid.cols + c
          const dx = cx[i]! - x
          const dy = cy[i]! - y
          const d = Math.hypot(dx, dy)
          if (d >= RADIUS || d === 0) continue
          const f = (1 - d / RADIUS) ** 2
          const sq = squares[i]!
          sq.style.opacity = String(Math.min(1, (1 - d / RADIUS) * 1.6))
          sq.style.transform = `translate(${(dx / d) * PUSH * f}px, ${(dy / d) * PUSH * f}px) rotate(${(dx / d) * 18 * f}deg)`
          next.add(i)
        }
      }
      for (const i of lit) {
        if (next.has(i)) continue
        squares[i]!.style.transform = ''
        squares[i]!.style.opacity = ''
      }
      lit = next
    }
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect()
      x = e.clientX - r.left
      y = e.clientY - r.top
      el.dataset.active = ''
      if (!frame) frame = requestAnimationFrame(apply)
      clearTimeout(idle)
      idle = window.setTimeout(leave, SETTLE)
    }
    const leave = () => {
      clearTimeout(idle)
      cancelAnimationFrame(frame)
      frame = 0
      delete el.dataset.active
      for (const i of lit) {
        squares[i]!.style.transform = ''
        squares[i]!.style.opacity = ''
      }
      lit = new Set()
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
        <span key={i} className="size-full border border-black opacity-0" />
      ))}
    </div>
  )
}
