import { site, WORKING_WITH_ME } from '../content'
import { href, type Route } from '../router'
import { Container } from './Container'
import { Icon } from './Icon'

export function SiteHeader({ route }: { route: Route }) {
  const linkClass = (active: boolean) =>
    `label px-[3px] py-2 text-[11px]! sm:px-1 tracking-[0.02em]! sm:text-[12px]! underline-offset-[6px] transition-colors sm:px-3 sm:tracking-[0.08em]! ${
      active ? 'underline decoration-2' : 'text-ink hover:text-accent hover:underline'
    }`
  return (
    <header className="shimmer sticky! top-0 z-10 border-b border-rule">
      <Container className="flex flex-col gap-1 py-3 lg:h-16 lg:flex-row lg:items-center lg:justify-between lg:gap-4 lg:py-0">
        <a href={href.home} className="leading-tight">
          <span className="label block text-[12px]! font-semibold! whitespace-nowrap sm:text-[13px]!">{site.name}</span>
          <span className="label hidden text-muted sm:block">{site.role}</span>
        </a>
        {/* Below laptop width the nav is its own row under the name. */}
        <nav aria-label="Main" className="-mx-1 flex items-center gap-0 sm:gap-1 lg:mx-0">
          <a
            href={href.home}
            aria-label="Home"
            aria-current={route.name === 'home' ? 'page' : undefined}
            className={`${linkClass(route.name === 'home')} inline-flex items-center`}
          >
            {/* Text links get an underline when current; the icon gets a matching rule. */}
            <span className={`border-b-2 pb-[3px] ${route.name === 'home' ? 'border-current' : 'border-transparent'}`}>
              <Icon name="home" className="size-[18px] sm:size-5" />
            </span>
          </a>
          <a href={href.workIndex} className={linkClass(route.name === 'work-index' || route.name === 'work')}>
            Work
          </a>
          <a href={href.about('how-i-work')} className={`${linkClass(route.name === 'about' && route.slug === 'how-i-work')} whitespace-nowrap`}>
            How I work
          </a>
          <a
            href={href.workingWithMe}
            className={`${linkClass(
              route.name === 'working-with-me' ||
                (route.name === 'about' && WORKING_WITH_ME.includes(route.slug)),
            )} whitespace-nowrap`}
          >
            Working with me
          </a>
          <a
            href={href.about('about-piers')}
            className={linkClass(
              (route.name === 'about' && route.slug !== 'how-i-work' && !WORKING_WITH_ME.includes(route.slug)) ||
                route.name === 'experience',
            )}
          >
            About
          </a>
        </nav>
      </Container>
    </header>
  )
}
