import { useEffect } from 'react'
import { AboutCards } from '../components/AboutCards'
import { Container } from '../components/Container'
import { about } from '../content'

/** The Notion pages shown here, as sections, in this order. */
export const WORKING_WITH_ME = ['piers-as-a-colleague', 'talks-and-speeches']

/** Cards left out of those sections, by title. */
const HIDDEN_CARDS: Record<string, string[]> = {
  'talks-and-speeches': ['Xfunctional Design session'],
}

const sections = WORKING_WITH_ME.map((slug) => about.find((p) => p.slug === slug)).filter((p) => p !== undefined)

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
