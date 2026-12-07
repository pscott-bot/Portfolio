import { Dialog } from '@base-ui/react/dialog'
import ReactMarkdown, { type Components } from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { work } from '../content'

function Media({ src, alt }: { src: string; alt: string }) {
  if (src.endsWith('.mp4')) {
    return (
      <video
        src={src}
        autoPlay
        muted
        loop
        playsInline
        aria-label={alt || undefined}
        className="w-full rounded-lg"
      />
    )
  }
  return (
    <Dialog.Root>
      <Dialog.Trigger
        aria-label={alt ? `Enlarge image: ${alt}` : 'Enlarge image'}
        className="block w-full cursor-zoom-in"
      >
        <img src={src} alt={alt} loading="lazy" decoding="async" className="mx-auto h-auto max-h-[80vh] w-auto max-w-full rounded-lg" />
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className="absolute inset-0 min-h-dvh bg-black/85 transition-opacity duration-200 data-ending-style:opacity-0 data-starting-style:opacity-0" />
        <Dialog.Viewport className="fixed inset-0 grid place-items-center p-4 md:p-10">
          <Dialog.Popup className="relative flex max-h-full max-w-full flex-col items-end gap-3 transition duration-200 data-ending-style:opacity-0 data-starting-style:opacity-0">
            <Dialog.Title className="sr-only">{alt || 'Image'}</Dialog.Title>
            <Dialog.Close className="rounded-full bg-white/10 px-4 py-1.5 text-sm font-medium text-white hover:bg-white/20">
              Close
            </Dialog.Close>
            <img src={src} alt={alt} className="max-h-[calc(100dvh-7rem)] w-auto max-w-full rounded-lg object-contain" />
          </Dialog.Popup>
        </Dialog.Viewport>
      </Dialog.Portal>
    </Dialog.Root>
  )
}

const components: Components = {
  // A paragraph holding only an image becomes a wide media block.
  p({ node, children }) {
    const only = node?.children.length === 1 ? node.children[0] : undefined
    if (only?.type === 'element' && only.tagName === 'img') return <div className="media">{children}</div>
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
        {children}
      </ReactMarkdown>
    </div>
  )
}
