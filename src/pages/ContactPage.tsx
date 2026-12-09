import { Container } from '../components/Container'
import { site } from '../content'

/**
 * Contact, as its own page. The Notion "Contact me" section (at the end of About Piers) only
 * has LinkedIn and the email address, so this uses the same details from `site`.
 */
export function ContactPage() {
  const linkClass =
    'group flex items-baseline justify-between gap-6 border-b border-rule py-6 hover:border-ink'
  return (
    <Container className="pt-12 md:pt-16">
      <div className="mx-auto max-w-[42rem]">
        <h1 className="mb-10 font-display text-[clamp(36px,5vw,58px)] leading-[1.05] tracking-[-0.04em]">Contact me</h1>
        <ul className="border-t border-rule">
          <li>
            <a href={`mailto:${site.email}`} className={linkClass}>
              <span className="text-sm font-semibold tracking-wide text-muted uppercase">Email</span>
              <span className="font-display text-[clamp(20px,3vw,28px)] break-all group-hover:text-accent">{site.email}</span>
            </a>
          </li>
          <li>
            <a href={site.linkedin} target="_blank" rel="noreferrer" className={linkClass}>
              <span className="text-sm font-semibold tracking-wide text-muted uppercase">LinkedIn</span>
              <span className="font-display text-[clamp(20px,3vw,28px)] group-hover:text-accent">
                Piers Scott <span aria-hidden="true">↗</span>
                <span className="sr-only">(opens in a new tab)</span>
              </span>
            </a>
          </li>
        </ul>
      </div>
    </Container>
  )
}
