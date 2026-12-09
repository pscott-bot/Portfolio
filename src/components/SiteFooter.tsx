import { site } from '../content'
import { Container } from './Container'

const YEAR = new Date().getFullYear()

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-rule py-10 text-sm text-muted">
      {/* Email and LinkedIn are in the contact bar below. */}
      <Container>
        <p>
          © {YEAR} {site.name}
        </p>
      </Container>
    </footer>
  )
}
