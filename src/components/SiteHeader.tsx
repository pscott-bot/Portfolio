import { Menu } from '@base-ui/react/menu'
import { useEffect, useId, useRef, useState } from 'react'
import { site, WORKING_WITH_ME } from '../content'
import { href, type Route } from '../router'
import { Container } from './Container'
import { Icon } from './Icon'

/** The nav's links, in order, and when each is the current page. */
function links(route: Route) {
  const about = route.name === 'about' ? route.slug : undefined
  const workingWithMe = route.name === 'working-with-me' || (about !== undefined && WORKING_WITH_ME.includes(about))
  return [
    { label: 'Home', href: href.home, icon: true, active: route.name === 'home' },
    { label: 'Work', href: href.workIndex, active: route.name === 'work-index' || route.name === 'work' },
    { label: 'How I work', href: href.about('how-i-work'), active: about === 'how-i-work' },
    // Working with me is part of About.
    { label: 'About', href: href.about('about-piers'), active: (about !== undefined && about !== 'how-i-work') || workingWithMe },
  ]
}

/** The links under More, after the main ones. */
function moreLinks(route: Route) {
  return [
    { label: 'Writing', href: href.writing, active: route.name === 'writing' || route.name === 'article' },
    { label: 'AI experiments', href: href.experiments, active: route.name === 'experiments' },
  ]
}

/**
 * The name and the nav. From tablet width up the links are in a row (under the name until
 * laptop width); on phones they're behind a Menu button that opens a dropdown.
 */
export function SiteHeader({ route }: { route: Route }) {
  // The menu is open on the page it was opened on, so going to another page closes it.
  const [openOn, setOpenOn] = useState<string | null>(null)
  const open = openOn === window.location.hash
  const setOpen = (next: boolean) => setOpenOn(next ? window.location.hash : null)
  const menuId = useId()
  const header = useRef<HTMLElement>(null)
  const button = useRef<HTMLButtonElement>(null)
  const items = links(route)
  const more = moreLinks(route)
  const moreActive = more.some((l) => l.active)

  // Close the menu on Escape (returning focus to the button) or on a tap outside.
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setOpenOn(null)
      button.current?.focus()
    }
    const onPointer = (e: PointerEvent) => {
      if (!header.current?.contains(e.target as Node)) setOpenOn(null)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onPointer)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onPointer)
    }
  }, [open])

  const rowLink = (active: boolean) =>
    `label px-1 py-2 text-[12px]! underline-offset-[6px] transition-colors sm:px-3 ${
      active ? 'underline decoration-2' : 'text-ink hover:text-accent hover:underline'
    }`

  return (
    <header ref={header} className="shimmer sticky! top-0 z-20 border-b border-rule">
      <Container className="flex items-center justify-between gap-4 max-sm:h-14 sm:flex-col sm:items-start sm:gap-1 sm:py-3 lg:h-16 lg:flex-row lg:items-center lg:py-0">
        <a href={href.home} className="leading-tight">
          <span className="label block text-[12px]! font-semibold! whitespace-nowrap sm:text-[13px]!">{site.name}</span>
          <span className="label hidden text-muted sm:block">{site.role}</span>
        </a>

        {/* Tablet and up: the links in a row. */}
        <nav aria-label="Main" className="-mx-3 items-center gap-1 max-sm:hidden sm:flex lg:mx-0">
          {items.map((l) => (
            <a
              key={l.label}
              href={l.href}
              aria-current={l.active ? 'page' : undefined}
              aria-label={l.icon ? l.label : undefined}
              className={`${rowLink(l.active)} whitespace-nowrap ${l.icon ? 'inline-flex items-center' : ''}`}
            >
              {l.icon ? (
                // Text links get an underline when current; the icon gets a matching rule.
                <span className={`border-b-2 pb-[3px] ${l.active ? 'border-current' : 'border-transparent'}`}>
                  <Icon name="home" />
                </span>
              ) : (
                l.label
              )}
            </a>
          ))}
          <Menu.Root modal={false}>
            {/* The underline goes under the word only, not the arrow. */}
            <Menu.Trigger
              className={`${rowLink(false)} group inline-flex cursor-pointer items-center gap-1 whitespace-nowrap hover:no-underline! data-popup-open:text-accent`}
            >
              <span className={`underline-offset-[6px] ${moreActive ? 'underline decoration-2' : 'group-hover:underline'}`}>More</span>
              <span aria-hidden="true" className="text-[10px] transition-transform in-data-popup-open:rotate-180">
                ▾
              </span>
            </Menu.Trigger>
            <Menu.Portal>
              <Menu.Positioner side="bottom" align="end" sideOffset={6} className="z-30">
                <Menu.Popup className="min-w-44 border border-rule bg-paper py-1 shadow-2xl shadow-black/50 outline-none transition-opacity duration-150 data-ending-style:opacity-0 data-starting-style:opacity-0">
                  {more.map((l) => (
                    <Menu.LinkItem
                      key={l.label}
                      href={l.href}
                      closeOnClick
                      aria-current={l.active ? 'page' : undefined}
                      className={`label block px-4 py-3 text-[12px]! outline-none data-highlighted:bg-white/5 data-highlighted:text-accent ${
                        l.active ? 'text-accent' : 'text-ink'
                      }`}
                    >
                      {l.label}
                    </Menu.LinkItem>
                  ))}
                </Menu.Popup>
              </Menu.Positioner>
            </Menu.Portal>
          </Menu.Root>
        </nav>

        {/* Phones: a Menu button and a dropdown. */}
        <button
          ref={button}
          type="button"
          aria-expanded={open}
          aria-controls={menuId}
          onClick={() => setOpen(!open)}
          className="label -mr-2 inline-flex items-center gap-2 px-2 py-2 sm:hidden"
        >
          {open ? 'Close' : 'Menu'}
          <Icon name={open ? 'close' : 'menu'} className="size-6" />
        </button>
      </Container>

      <nav
        id={menuId}
        aria-label="Main"
        hidden={!open}
        className="fixed inset-x-0 top-14 border-b border-rule bg-paper shadow-2xl shadow-black/50 sm:hidden"
      >
        <Container>
          <ul className="pt-2">
            {items.map((l) => (
              <li key={l.label} className="border-b border-rule last:border-b-0">
                <a
                  href={l.href}
                  aria-current={l.active ? 'page' : undefined}
                  // A link to the page you're on doesn't change the address, so close here too.
                  onClick={() => setOpenOn(null)}
                  className={`flex items-center gap-3 py-4 font-display text-[22px] ${l.active ? 'text-accent' : 'hover:text-accent'}`}
                >
                  {l.icon && <Icon name="home" className="size-6" />}
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="label pt-4 text-muted" id={`${menuId}-more`}>
            More
          </p>
          <ul aria-labelledby={`${menuId}-more`} className="pb-2">
            {more.map((l) => (
              <li key={l.label} className="border-b border-rule last:border-b-0">
                <a
                  href={l.href}
                  aria-current={l.active ? 'page' : undefined}
                  onClick={() => setOpenOn(null)}
                  className={`flex items-center gap-3 py-4 font-display text-[22px] ${l.active ? 'text-accent' : 'hover:text-accent'}`}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </nav>
    </header>
  )
}
