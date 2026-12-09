import { useEffect } from 'react'
import { AboutCards } from '../components/AboutCards'
import { Container } from '../components/Container'
import { about, WORKING_WITH_ME } from '../content'

/** Cards left out of those sections, by title. */
const HIDDEN_CARDS: Record<string, string[]> = {
  'talks-and-speeches': ['Xfunctional Design session'],
}

/** Group headings left out, by page. Their cards stay. */
const HIDDEN_HEADINGS: Record<string, string[]> = {
  'piers-as-a-colleague': ['Culture Champion'],
}

const withoutHeadings = (slug: string, body: string) =>
  (HIDDEN_HEADINGS[slug] ?? []).reduce((b, h) => b.replace(new RegExp(`^## ${h}\\s*$`, 'm'), ''), body)

/** Card titles changed here rather than in Notion, so a fresh import keeps them. */
const RENAMED_CARDS: Record<string, string> = {
  'HubSpot’s largest LGBTQIA+': 'HubSpot’s largest LGBTQIA+ event',
}

const renameCards = (body: string) =>
  Object.entries(RENAMED_CARDS).reduce((b, [from, to]) => b.replaceAll(`### ${from}\n`, `### ${to}\n`), body)

const sections = WORKING_WITH_ME.map((slug) => about.find((p) => p.slug === slug))
  .filter((p) => p !== undefined)
  .map((p) => ({ ...p, body: renameCards(withoutHeadings(p.slug, p.body)) }))

/** `section`: the slug of one of those pages (their old addresses), to scroll to it. */
export function WorkingWithMePage({ section }: { section?: string }) {
  useEffect(() => {
    if (!section || !WORKING_WITH_ME.includes(section)) return
    // Wait a frame: the router scrolls to the top on every route change, after this runs.
    const frame = requestAnimationFrame(() => document.getElementById(section)?.scrollIntoView())
    return () => cancelAnimationFrame(frame)
  }, [section])

  return (
    <Container className="pt-12 md:pt-16">
      <h1 className="font-display text-[clamp(40px,6vw,72px)] leading-none tracking-[-0.04em]">Working with me</h1>
      {sections.map((p) => (
        <section key={p.slug} id={p.slug} className="mt-16 scroll-mt-24 first-of-type:mt-12">
          <AboutCards title={p.title} body={p.body} level={2} hide={HIDDEN_CARDS[p.slug]} />
        </section>
      ))}
    </Container>
  )
}
