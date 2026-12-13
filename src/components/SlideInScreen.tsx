import { useEffect, useRef, useState } from 'react'

/** A part of the screenshot, in its pixels, and where it slides in from. */
export interface ScreenPiece {
  x: number
  y: number
  w: number
  h: number
  /** Starting offset, as a share of the piece's own size: [x, y]. */
  from: [number, number]
  /** Delay before it moves, in ms. */
  delay: number
}

export interface SlideInSpec {
  width: number
  height: number
  /** The screen's empty background colour, shown before the parts arrive. */
  background: string
  /**
   * Or the screenshot with its parts painted out, where the background isn't one colour
   * (made by blending the pixels either side of each part).
   */
  base?: string
  pieces: ScreenPiece[]
}

/**
 * Screens whose parts slide into place, keyed by image path. Each part is a crop of the
 * same screenshot, so the finished frame is the screenshot itself.
 */
export const SLIDE_IN: Record<string, SlideInSpec> = {
  'media/delivering-24x-increase-in-product-adoption-in/0-0-ai-partner-matching-landing-2.webp': {
    width: 1440,
    height: 954,
    background: '#f3f3f3',
    pieces: [
      // Header with the stepper, down from the top.
      { x: 0, y: 0, w: 1440, h: 68, from: [0, -1], delay: 0 },
      // Footer with Back, Cancel and Next, up from the bottom.
      { x: 0, y: 882, w: 1440, h: 72, from: [0, 1], delay: 0 },
      // "Select a partner" and its intro line.
      { x: 112, y: 84, w: 760, h: 68, from: [0, 0.5], delay: 200 },
      // Add a known partner, then the search filters, from the left.
      { x: 115, y: 161, w: 304, h: 132, from: [-0.25, 0], delay: 380 },
      { x: 115, y: 309, w: 304, h: 573, from: [-0.25, 0], delay: 500 },
      // The best match, then the next, from the right.
      { x: 435, y: 161, w: 891, h: 474, from: [0.12, 0], delay: 680 },
      { x: 435, y: 650, w: 891, h: 232, from: [0.12, 0.3], delay: 860 },
    ],
  },
  // Irish Parliament: the redesigned home page, around its schedule.
  'media/the-irish-parliament/screenshot-2024-10-27-at-22-24.webp': {
    width: 1800,
    height: 982,
    background: '#f4f3ef',
    base: 'media/the-irish-parliament/screenshot-2024-10-27-at-22-24-base.webp',
    pieces: [
      // Navigation, down from the top.
      { x: 0, y: 0, w: 1800, h: 130, from: [0, -1], delay: 0 },
      { x: 245, y: 205, w: 165, h: 32, from: [0, 0.6], delay: 200 },
      // The house tabs, then the schedule, from the left.
      { x: 250, y: 262, w: 575, h: 42, from: [-0.2, 0], delay: 300 },
      { x: 251, y: 303, w: 665, h: 638, from: [-0.12, 0], delay: 420 },
      // Official Report and Watch, up from below; the services column from the right.
      { x: 916, y: 303, w: 298, h: 638, from: [0, 0.15], delay: 620 },
      { x: 1245, y: 303, w: 299, h: 638, from: [0.25, 0], delay: 800 },
    ],
  },
  // Dublin City Council: a content page, then the layers of information it's built in.
  'media/dublin-city-council-connecting-ireland-s-largest/screenshot-2024-11-03-at-22-48.webp': {
    width: 1800,
    height: 1007,
    background: '#e6e5e8',
    base: 'media/dublin-city-council-connecting-ireland-s-largest/screenshot-2024-11-03-at-22-48-base.webp',
    pieces: [
      { x: 62, y: 25, w: 860, h: 942, from: [0, 0.12], delay: 0 },
      // The three labels, in reading order, from the right.
      { x: 920, y: 105, w: 590, h: 60, from: [0.3, 0], delay: 500 },
      { x: 920, y: 452, w: 590, h: 58, from: [0.3, 0], delay: 700 },
      { x: 920, y: 780, w: 590, h: 58, from: [0.3, 0], delay: 900 },
    ],
  },
  // Martell: the product explorer's home screen, then its three hover states.
  'media/martell-designing-an-untouchable-experience-for-france/product-explorer.webp': {
    width: 1025,
    height: 897,
    background: '#000000',
    base: 'media/martell-designing-an-untouchable-experience-for-france/product-explorer-base.webp',
    pieces: [
      { x: 6, y: 10, w: 254, h: 878, from: [0, 0.15], delay: 0 },
      { x: 444, y: 150, w: 174, h: 598, from: [0, 0.2], delay: 350 },
      { x: 642, y: 150, w: 174, h: 598, from: [0, 0.2], delay: 500 },
      { x: 838, y: 150, w: 174, h: 598, from: [0, 0.2], delay: 650 },
      { x: 448, y: 808, w: 404, h: 40, from: [0, 0.6], delay: 900 },
    ],
  },
  // Mater: the one-pager, its header, then each symptom, then the advice and QR code.
  'media/mater-hospital-supporting-patients-at-end-of/a4-2.webp': {
    width: 842,
    height: 595,
    background: '#ffffff',
    pieces: [
      { x: 0, y: 0, w: 842, h: 108, from: [0, -1], delay: 0 },
      { x: 14, y: 114, w: 304, h: 42, from: [0, 0.5], delay: 200 },
      { x: 12, y: 155, w: 272, h: 301, from: [0, 0.12], delay: 320 },
      { x: 283, y: 155, w: 281, h: 270, from: [0, 0.12], delay: 440 },
      { x: 563, y: 155, w: 279, h: 170, from: [0, 0.15], delay: 560 },
      { x: 563, y: 326, w: 279, h: 122, from: [0, 0.2], delay: 680 },
      { x: 14, y: 453, w: 530, h: 142, from: [-0.15, 0], delay: 820 },
      { x: 556, y: 450, w: 286, h: 145, from: [0.25, 0], delay: 940 },
    ],
  },
}

/** How long each part takes to settle, in ms. */
const DURATION = 750

/**
 * The screenshot assembling itself the first time it scrolls into view. With reduced motion
 * it's simply the finished screen.
 */
export function SlideInScreen({ src, alt, spec, replay = false }: { src: string; alt: string; spec: SlideInSpec; replay?: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  const [placed, setPlaced] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el || placed) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setPlaced(true)
      return
    }
    // Replaying: it's already in view, so start on the next frame.
    if (replay) {
      const t = window.setTimeout(() => setPlaced(true), 60)
      return () => window.clearTimeout(t)
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setPlaced(true)
          io.disconnect()
        }
      },
      { threshold: 0.45 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [placed, replay])

  const pct = (n: number, of: number) => `${(n / of) * 100}%`

  return (
    <div
      ref={ref}
      role="img"
      aria-label={alt}
      className="hex-image relative w-full overflow-hidden"
      style={{
        aspectRatio: `${spec.width} / ${spec.height}`,
        background: spec.base ? `${spec.background} url(${spec.base}) center / 100% 100%` : spec.background,
      }}
    >
      {spec.pieces.map((p, i) => (
        <div
          key={i}
          aria-hidden="true"
          className="absolute overflow-hidden motion-reduce:transition-none!"
          style={{
            left: pct(p.x, spec.width),
            top: pct(p.y, spec.height),
            width: pct(p.w, spec.width),
            height: pct(p.h, spec.height),
            opacity: placed ? 1 : 0,
            transform: placed ? 'none' : `translate(${p.from[0] * 100}%, ${p.from[1] * 100}%)`,
            transition: `transform ${DURATION}ms cubic-bezier(0.2, 0.8, 0.2, 1) ${p.delay}ms, opacity ${DURATION * 0.6}ms ease-out ${p.delay}ms`,
          }}
        >
          <img
            src={src}
            alt=""
            decoding="async"
            className="absolute max-w-none"
            style={{
              width: pct(spec.width, p.w),
              left: pct(-p.x, p.w),
              top: pct(-p.y, p.h),
            }}
          />
        </div>
      ))}
    </div>
  )
}
