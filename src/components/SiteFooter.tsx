import { site } from '../content'
import { Container } from './Container'

const YEAR = new Date().getFullYear()

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-rule py-10 text-sm text-muted">
      <Container className="flex flex-col justify-between gap-4 sm:flex-row">
        <p>
          © {YEAR} {site.name}
        </p>
        <p className="flex gap-5">
          <a href={`mailto:${site.email}`} className="hover:text-ink">
            {site.email}
          </a>
          <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-ink">
            LinkedIn<span className="sr-only"> (opens in a new tab)</span>
          </a>
        </p>
      </Container>
    </footer>
  )
}
