import { site } from '../content'
import { Container } from './Container'

/**
 * Contact details, stuck to the bottom of the screen on every page. Contact is not in the
 * nav; this is how to reach Piers from anywhere.
 */
export function ContactBar() {
  const link = 'underline-offset-4 hover:text-accent hover:underline'
  return (
    <aside
      aria-label="Contact"
      className="sticky bottom-0 z-10 border-t border-rule bg-paper/90 pb-[env(safe-area-inset-bottom)] backdrop-blur print:hidden"
    >
      <Container className="flex h-12 items-center justify-between gap-4 text-sm">
        <p className="label text-muted max-sm:sr-only">Get in touch</p>
        <p className="flex items-center gap-5 max-sm:w-full max-sm:justify-between">
          <a href={`mailto:${site.email}`} className={link}>
            {site.email}
          </a>
          <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className={link}>
            LinkedIn <span aria-hidden="true">↗</span>
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </p>
      </Container>
    </aside>
  )
}
