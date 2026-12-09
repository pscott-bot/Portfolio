import { site } from '../content'
import { href, type Route } from '../router'
import { Container } from './Container'
import { HiveField } from './HiveField'

export function SiteHeader({ route }: { route: Route }) {
  const linkClass = (active: boolean) =>
    `label px-1.5 py-2 tracking-[0.04em]! underline-offset-[6px] transition-colors sm:px-3 sm:tracking-[0.08em]! ${
      active ? 'underline decoration-2' : 'text-ink hover:text-accent hover:underline'
    }`
  return (
    <header className="shimmer sticky! top-0 z-10 border-b border-rule">
      <HiveField />
      <Container className="relative flex h-16 items-center justify-between gap-4">
        <a href={href.home} className="leading-tight">
          <span className="label block text-[12px]! font-semibold! whitespace-nowrap sm:text-[13px]!">{site.name}</span>
          <span className="label hidden text-muted sm:block">{site.role}</span>
        </a>
        <nav aria-label="Main" className="flex items-center gap-0 sm:gap-1">
          <a href={href.home} className={linkClass(route.name === 'home')}>
            Home
          </a>
          <a href={href.workIndex} className={linkClass(route.name === 'work-index' || route.name === 'work')}>
            Work
          </a>
          <a href={href.about('about-piers')} className={linkClass(route.name === 'about' || route.name === 'experience')}>
            About
          </a>
          <a href={href.contact} className={linkClass(route.name === 'contact')}>
            Contact
          </a>
        </nav>
      </Container>
    </header>
  )
}
