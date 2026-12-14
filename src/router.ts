import { useEffect, useSyncExternalStore } from 'react'

/**
 * Hash routes (#/work/<slug>) so every page works on GitHub Pages
 * without server-side rewrites.
 */
export type Route =
  | { name: 'home' }
  | { name: 'work-index' }
  | { name: 'work'; slug: string }
  | { name: 'about'; slug: string }
  | { name: 'experience' }
  | { name: 'contact' }
  | { name: 'cv' }
  | { name: 'experiments' }
  | { name: 'writing' }
  | { name: 'article'; slug: string }
  | { name: 'working-with-me' }
  | { name: 'styleguide' }
  | { name: 'not-found' }

function subscribe(onChange: () => void) {
  window.addEventListener('hashchange', onChange)
  return () => window.removeEventListener('hashchange', onChange)
}

export function parseRoute(hash: string): Route {
  // A query after the path (#/work?tag=Strategy) is for the page itself, not the route.
  const parts = hash.replace(/^#\/?/, '').split('?')[0]!.split('/').filter(Boolean)
  if (parts.length === 0) return { name: 'home' }
  if (parts.length === 1 && parts[0] === 'work') return { name: 'work-index' }
  if (parts.length === 1 && parts[0] === 'experience') return { name: 'experience' }
  if (parts.length === 1 && parts[0] === 'contact') return { name: 'contact' }
  if (parts.length === 1 && parts[0] === 'cv') return { name: 'cv' }
  if (parts.length === 1 && parts[0] === 'experiments') return { name: 'experiments' }
  if (parts.length === 1 && parts[0] === 'writing') return { name: 'writing' }
  if (parts.length === 2 && parts[0] === 'writing') return { name: 'article', slug: decodeURIComponent(parts[1]!) }
  if (parts.length === 1 && parts[0] === 'working-with-me') return { name: 'working-with-me' }
  if (parts.length === 1 && parts[0] === 'styleguide') return { name: 'styleguide' }
  if (parts.length === 2 && (parts[0] === 'work' || parts[0] === 'about')) {
    return { name: parts[0], slug: decodeURIComponent(parts[1]!) }
  }
  return { name: 'not-found' }
}

export function useRoute(): Route {
  const hash = useSyncExternalStore(subscribe, () => window.location.hash)
  // A new page starts at the top, like a normal page load.
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [hash])
  return parseRoute(hash)
}

/**
 * A click handler that scrolls to a section on the page, for in-page jump links. It leaves
 * the hash alone, since the hash drives the routes.
 */
export function jumpTo(id: string) {
  return (e: { preventDefault(): void }) => {
    e.preventDefault()
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}

/** A query value from the hash, as in #/work?tag=Strategy. */
export function hashParam(name: string): string | null {
  const query = window.location.hash.split('?')[1]
  return query ? new URLSearchParams(query).get(name) : null
}

export const href = {
  home: '#/',
  workIndex: '#/work',
  /** The Work page with More work filtered to one tag. */
  workTagged: (tag: string) => `#/work?tag=${encodeURIComponent(tag)}`,
  experience: '#/experience',
  contact: '#/contact',
  cv: '#/cv',
  experiments: '#/experiments',
  writing: '#/writing',
  workingWithMe: '#/working-with-me',
  /** Not linked from the site. */
  styleguide: '#/styleguide',
  work: (slug: string) => `#/work/${slug}`,
  about: (slug: string) => `#/about/${slug}`,
  article: (slug: string) => `#/writing/${slug}`,
}
