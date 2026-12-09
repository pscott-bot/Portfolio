import { useEffect, useRef, useState } from 'react'

const W = 20 // hexagon width (flat side to flat side), in px
const H = (W * 2) / Math.sqrt(3) // point to point
const ROW = H * 0.75 // rows interlock like a honeycomb
const RADIUS = 260 // how far the cursor's push reaches
const PUSH = 22 // the most a cell moves, in px
const SETTLE = 180 // ms without movement before the cells go back

/**
 * A honeycomb of hexagon outlines behind the banner's content, hidden until the cursor
 * is near: cells around it appear and drift away from it, then spring back and fade
 * when the cursor stops or leaves. It listens on its parent, so the banner's links
 * stay clickable, and stays still for reduced motion.
 */
/** Odd rows shift half a cell so the hexagons interlock. */
const centreX = (c: number, r: number) => c * W + (r % 2) * (W / 2)
const centreY = (r: number) => r * ROW + H / 2

export function HiveField() {
  const layer = useRef<HTMLDivElement>(null)
  const [grid, setGrid] = useState({ cols: 0, rows: 0 })

  // Fill the banner with whole cells, and refill when it changes size.
  useEffect(() => {
    const el = layer.current
    if (!el) return
    const measure = () =>
      setGrid({ cols: Math.ceil(el.clientWidth / W) + 1, rows: Math.ceil(el.clientHeight / ROW) + 1 })
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  useEffect(() => {
    const el = layer.current
    const host = el?.parentElement
    if (!el || !host || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const cells = Array.from(el.children) as HTMLElement[]
    // Centres come from the grid, so a frame reads no layout.
    const cx = cells.map((_, i) => centreX(i % grid.cols, Math.floor(i / grid.cols)))
    const cy = cells.map((_, i) => centreY(Math.floor(i / grid.cols)))
    let lit = new Set<number>()
    let frame = 0
    let idle = 0
    let x = 0
    let y = 0

    const apply = () => {
      frame = 0
      const next = new Set<number>()
      // Only the cells within reach of the cursor.
      const c0 = Math.max(0, Math.floor((x - RADIUS) / W) - 1)
      const c1 = Math.min(grid.cols - 1, Math.ceil((x + RADIUS) / W))
      const r0 = Math.max(0, Math.floor((y - RADIUS) / ROW) - 1)
      const r1 = Math.min(grid.rows - 1, Math.ceil((y + RADIUS) / ROW))
      for (let r = r0; r <= r1; r++) {
        for (let c = c0; c <= c1; c++) {
          const i = r * grid.cols + c
          const dx = cx[i]! - x
          const dy = cy[i]! - y
          const d = Math.hypot(dx, dy)
          if (d >= RADIUS || d === 0) continue
          const f = (1 - d / RADIUS) ** 2
          const cell = cells[i]!
          cell.style.opacity = String(Math.min(1, (1 - d / RADIUS) * 1.6))
          cell.style.transform = `translate(${(dx / d) * PUSH * f}px, ${(dy / d) * PUSH * f}px) rotate(${(dx / d) * 18 * f}deg)`
          next.add(i)
        }
      }
      for (const i of lit) {
        if (next.has(i)) continue
        cells[i]!.style.transform = ''
        cells[i]!.style.opacity = ''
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
        cells[i]!.style.transform = ''
        cells[i]!.style.opacity = ''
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
      className="hive-field pointer-events-none absolute inset-0 overflow-hidden"
    >
      {Array.from({ length: grid.cols * grid.rows }, (_, i) => {
        const c = i % grid.cols
        const r = Math.floor(i / grid.cols)
        return (
          <span
            key={i}
            className="hex absolute opacity-0"
            style={{ left: centreX(c, r) - W / 2, top: centreY(r) - H / 2, width: W, height: H }}
          />
        )
      })}
    </div>
  )
}
