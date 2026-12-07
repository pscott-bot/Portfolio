import { about, site } from '../content'
import { href, type Route } from '../router'
import { Container } from './Container'

export function SiteHeader({ route }: { route: Route }) {
  const linkClass = (active: boolean) =>
    `rounded-full px-2 py-1.5 text-[13px] font-medium sm:px-3 sm:text-sm transition-colors ${
      active ? 'bg-ink text-paper' : 'text-ink hover:bg-black/5'
    }`
  return (
    <header className="sticky top-0 z-10 border-b border-rule bg-paper/90 backdrop-blur">
      <Container className="flex h-16 items-center justify-between gap-4">
        <a href={href.home} className="leading-tight">
          <span className="block font-serif text-[18px] whitespace-nowrap sm:text-[21px]">{site.name}</span>
          <span className="hidden text-xs text-muted sm:block">{site.role}</span>
        </a>
        <nav aria-label="Main" className="flex items-center gap-0 sm:gap-1">
          <a href={`${href.home}`} className={linkClass(route.name === 'home' || route.name === 'work')}>
            Work
          </a>
          <a href={href.experience} className={linkClass(route.name === 'experience')}>
            Experience
          </a>
          <a href={href.about(about[0]?.slug ?? '')} className={linkClass(route.name === 'about')}>
            About
          </a>
          <a href={`mailto:${site.email}`} className={linkClass(false)}>
            Contact
          </a>
        </nav>
      </Container>
    </header>
  )
}
