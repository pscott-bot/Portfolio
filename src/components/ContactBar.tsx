import { site } from '../content'
import { href } from '../router'
import { Container } from './Container'
import { Icon } from './Icon'

/**
 * Contact links, stuck to the bottom of the screen on every page. Contact is not in the
 * nav; this is how to reach Piers from anywhere.
 */
export function ContactBar() {
  const link = 'inline-flex items-center gap-2 underline-offset-4 hover:text-accent hover:underline'
  return (
    <aside
      aria-label="Contact"
      className="sticky bottom-0 z-10 border-t border-rule bg-paper/90 pb-[env(safe-area-inset-bottom)] backdrop-blur print:hidden"
    >
      <Container className="flex h-12 items-center justify-between gap-4 text-sm">
        <p className="label text-muted max-sm:sr-only">Get in touch</p>
        <p className="flex items-center gap-6 max-sm:w-full max-sm:justify-between">
          <a href={`mailto:${site.email}`} className={link}>
            <Icon name="mail" />
            Email
          </a>
          <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className={link}>
            <Icon name="open_in_new" />
            LinkedIn
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          <a href={href.cv} className={link}>
            <Icon name="description" />
            CV
          </a>
        </p>
      </Container>
    </aside>
  )
}
