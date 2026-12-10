import { AboutCards } from './AboutCards'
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
  // Piers as a colleague: each title says what Piers did.
  'HubSpot’s largest LGBTQIA+': 'Organised HubSpot’s largest LGBTQIA+ event',
  '2025 department user champion': 'Elected 2025 Partner Champion',
  'Team Events': 'Organised Team Events for Dublin on-sites',
  'HubSpot Queer HubQuiz': 'Created HubSpot’s first Queer HubQuiz',
  // Talks & Speeches (Speaking & facilitating): likewise.
  'HubSpot Partner Fireside': 'Organized and hosted the first partner fireside and empathy session',
  'Award-winning HubSpot-wide product presentation': 'Won HubSpot’s company-wide product presentation award',
  'HubSpot AI Opportunities Workshop': 'Led an AI opportunities workshop for HubSpot’s Partner pillar',
  'DublinUX Mental Health and Design talk': 'Spoke on mental health and design at DublinUX',
  'Content Designers Ireland Panel Discussion': 'Presented at Content Designers Ireland’s panel on content design',
  'IDI Design Talk Series': 'Spoke in the IDI’s lockdown design talk series',
  'UX portfolio mentoring': 'Mentored graduates and career-switchers on UX portfolios',
  'Leading with Content Design': 'Spoke on leading projects with content design at Dublin UX',
  'Lessons in Designing Design Departments': 'Spoke on designing design departments at Defuse',
}

const escapeRegExp = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

/** Renames a card's heading at any level, keeping its "(year)", which becomes the card's kicker. */
const renameCards = (body: string) =>
  Object.entries(RENAMED_CARDS).reduce(
    (b, [from, to]) =>
      b.replace(new RegExp(`^(#{2,4}) ${escapeRegExp(from)}([ \\t]*\\(\\d{4}\\))?[ \\t]*$`, 'gm'), (_, level, year = '') => `${level} ${to}${year}`),
    body,
  )

/** Section titles changed here rather than in Notion, by slug. */
const RENAMED_SECTIONS: Record<string, string> = {
  'talks-and-speeches': 'Speaking & facilitating',
}

const sections = WORKING_WITH_ME.map((slug) => about.find((p) => p.slug === slug))
  .filter((p) => p !== undefined)
  .map((p) => ({ ...p, title: RENAMED_SECTIONS[p.slug] ?? p.title, body: renameCards(withoutHeadings(p.slug, p.body)) }))

/** The sections' slugs and titles, in order: for jump links to them. */
export const workingWithMeSections = sections.map((p) => ({ slug: p.slug, title: p.title }))

/**
 * "Piers as a colleague" and "Talks & Speeches" (once their own page, Working with me), as
 * sections of the About page. Each section's id is its slug, so links can jump to it.
 */
export function WorkingWithMeSections() {
  return (
    <>
      {sections.map((p) => (
        <section key={p.slug} id={p.slug} className="mt-20 scroll-mt-24 border-t border-ink pt-5">
          <AboutCards title={p.title} body={p.body} level={2} hide={HIDDEN_CARDS[p.slug]} />
        </section>
      ))}
    </>
  )
}
