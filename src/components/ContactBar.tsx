import { site } from '../content'
import { href } from '../router'
import { Container } from './Container'
import { Icon } from './Icon'

const YEAR = new Date().getFullYear()

/**
 * Copyright and contact links, stuck to the bottom of the screen on every page, on the same
 * banner colour as the header. Contact is not in the nav, and there's no footer: this bar does both jobs.
 */
export function ContactBar() {
  const link = 'inline-flex items-center gap-1.5 sm:gap-2 underline-offset-4 hover:text-accent hover:underline'
  return (
    <aside
      aria-label="Contact"
      // The same banner colour as the header (`shimmer` sets position: relative, hence sticky!).
      className="shimmer sticky! bottom-0 z-10 border-t border-rule pb-[env(safe-area-inset-bottom)] print:hidden"
    >
      {/* Phones: the links first, the copyright on a second line under them. */}
      <Container className="flex items-center justify-between gap-4 py-4 text-sm max-sm:flex-col-reverse max-sm:items-start max-sm:gap-3 sm:py-5">
        <p className="whitespace-nowrap text-muted max-sm:text-xs">
          © {YEAR} {site.name}
        </p>
        <p className="flex items-center gap-6 max-sm:gap-5">
          <a href={`mailto:${site.email}`} className={link}>
            <Icon name="mail" />
            Contact
          </a>
          <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className={link}>
            LinkedIn
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          <a href={href.cv} className="btn-secondary py-2">
            <Icon name="description" />
            CV
          </a>
        </p>
      </Container>
    </aside>
  )
}
