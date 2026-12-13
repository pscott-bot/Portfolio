import { Dialog } from '@base-ui/react/dialog'
import { useState } from 'react'
import { SLIDE_IN, SlideInScreen } from './SlideInScreen'
import ReactMarkdown, { type Components } from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { work } from '../content'

/**
 * An image (or looping video) that opens full size when clicked. `thumb`: a uniform tile for
 * the image grid, cropped from the top so screenshots keep their headers; the full image is
 * one click away.
 */
function Media({ src, alt, thumb = false }: { src: string; alt: string; thumb?: boolean }) {
  // Screens that assemble themselves: a new key replays the animation.
  const [run, setRun] = useState(0)
  const slideIn = !thumb ? SLIDE_IN[src] : undefined
  if (src.endsWith('.mp4')) {
    return (
      <video
        src={src}
        autoPlay
        muted
        loop
        playsInline
        aria-label={alt || undefined}
        className={thumb ? 'hex-image aspect-[4/3] w-full object-cover object-top' : 'w-full'}
      />
    )
  }
  return (
    <Dialog.Root>
      {slideIn && (
        <button type="button" onClick={() => setRun((n) => n + 1)} className="chip mb-3 ml-auto flex motion-reduce:hidden">
          Replay animation
        </button>
      )}
      <Dialog.Trigger
        aria-label={alt ? `Enlarge image: ${alt}` : 'Enlarge image'}
        className="block w-full cursor-zoom-in"
      >
        {slideIn ? (
          <SlideInScreen key={run} src={src} alt={alt} spec={slideIn} replay={run > 0} />
        ) : (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          className={
            thumb
              ? 'hex-image aspect-[4/3] w-full bg-white/5 object-cover object-top transition-opacity hover:opacity-85'
              : 'hex-image mx-auto h-auto max-h-[80vh] w-auto max-w-full'
          }
        />
        )}
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className="absolute inset-0 min-h-dvh bg-black/85 transition-opacity duration-200 data-ending-style:opacity-0 data-starting-style:opacity-0" />
        <Dialog.Viewport className="fixed inset-0 grid place-items-center p-4 md:p-10">
          <Dialog.Popup className="relative flex max-h-full max-w-full flex-col items-end gap-3 transition duration-200 data-ending-style:opacity-0 data-starting-style:opacity-0">
            <Dialog.Title className="sr-only">{alt || 'Image'}</Dialog.Title>
            <Dialog.Close className="chip bg-paper">
              Close
            </Dialog.Close>
            <img src={src} alt={alt} className="max-h-[calc(100dvh-7rem)] w-auto max-w-full object-contain" />
          </Dialog.Popup>
        </Dialog.Viewport>
      </Dialog.Portal>
    </Dialog.Root>
  )
}

/** A line holding only an image. */
const IMAGE_LINE = /^!\[[^\]]*\]\([^)]+\)[ \t]*$/

/**
 * Images placed one after another (blank lines between them, no text) join into one
 * paragraph, which renders as an image grid. Single images are left alone.
 */
function groupImages(markdown: string) {
  const out: string[] = []
  let run: string[] = []
  const flush = () => {
    if (run.length) out.push(run.join('\n'), '')
    run = []
  }
  for (const line of markdown.split('\n')) {
    if (IMAGE_LINE.test(line.trim())) run.push(line.trim())
    else if (line.trim() === '' && run.length) continue
    else {
      flush()
      out.push(line)
    }
  }
  flush()
  return out.join('\n')
}

const components: Components = {
  p({ node, children }) {
    const elements = (node?.children ?? []).filter((c) => c.type === 'element')
    const onlyImages =
      elements.length > 0 &&
      elements.every((c) => c.tagName === 'img') &&
      (node?.children ?? []).every((c) => c.type === 'element' || (c.type === 'text' && !c.value.trim()))
    // One image: as wide as the text, in line with it.
    if (onlyImages && elements.length === 1) return <div className="media">{children}</div>
    // Several in a row: a grid of tiles, each opening full size.
    if (onlyImages) {
      return (
        <div className="media-grid">
          {elements.map((img, i) => {
            const src = String(img.properties?.src ?? '')
            const alt = String(img.properties?.alt ?? '')
            return <Media key={`${src}-${i}`} src={src} alt={alt} thumb />
          })}
        </div>
      )
    }
    return <p>{children}</p>
  },
  img({ src, alt }) {
    return typeof src === 'string' ? <Media src={src} alt={alt ?? ''} /> : null
  },
  a({ href = '', children }) {
    // A link to a case study that isn't shown (hidden in content.ts) becomes plain text.
    const study = /^#\/work\/([^/]+)$/.exec(href)?.[1]
    if (study && !work.some((w) => w.slug === study)) return <>{children}</>
    const external = /^https?:/.test(href)
    const file = /\.pdf$/.test(href)
    return (
      <a href={href} {...(external || file ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
        {children}
        {external && <span className="sr-only"> (opens in a new tab)</span>}
      </a>
    )
  },
  table({ children }) {
    return (
      <div className="table-wrap">
        <table>{children}</table>
      </div>
    )
  },
}

export function Markdown({ children, className = '' }: { children: string; className?: string }) {
  return (
    <div className={`prose ${className}`}>
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
        {groupImages(children)}
      </ReactMarkdown>
    </div>
  )
}
