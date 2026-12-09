import { useEffect } from 'react'
import { AboutCards } from '../components/AboutCards'
import { Container } from '../components/Container'
import { Markdown } from '../components/Markdown'
import { about } from '../content'

const IMAGE = /^!\[[^\]]*\]\(([^)]+)\)\s*$/m

/**
 * About is one page: About Piers, with "Piers as a colleague" and "Talks & Speeches" as
 * sections inside it. "How I work" is imported but not shown; add its slug to SECTIONS to
 * bring it back. Done here rather than in the imported content so it survives a fresh
 * Notion import.
 */
const SECTIONS = ['piers-as-a-colleague', 'talks-and-speeches']

/** Cards left out of those sections, by title. */
const HIDDEN_CARDS: Record<string, string[]> = {
  'talks-and-speeches': ['Xfunctional Design session'],
}

const aboutPiers = about.find((p) => p.slug === 'about-piers')!
const sections = SECTIONS.map((slug) => about.find((p) => p.slug === slug)).filter((p) => p !== undefined)

/**
 * Its photo moves up under the title, and the sections go after the intro. Its "Contact me"
 * section is left out: Contact is a page of its own.
 */
function splitAboutPiers(body: string) {
  const photo = IMAGE.exec(body)?.[1]
  const rest = body.replace(IMAGE, '').replace(/\n{3,}/g, '\n\n').trim()
  const nextSection = rest.search(/^## /m)
  const after = nextSection === -1 ? '' : rest.slice(nextSection)
  return {
    photo,
    before: nextSection === -1 ? rest : rest.slice(0, nextSection).trim(),
    after: after.replace(/^## Contact me\b[\s\S]*?(?=^## |(?![\s\S]))/m, '').trim(),
  }
}

const { photo, before, after } = splitAboutPiers(aboutPiers.body)

/** `section`: the slug of one of the old About pages, to scroll to its section. */
export function AboutPage({ section }: { section?: string }) {
  useEffect(() => {
    if (!section || !SECTIONS.includes(section)) return
    // Wait a frame: the router scrolls to the top on every route change, after this runs.
    const frame = requestAnimationFrame(() => document.getElementById(section)?.scrollIntoView())
    return () => cancelAnimationFrame(frame)
  }, [section])

  return (
    <Container className="pt-12 md:pt-16">
      <h1 className="font-display text-[clamp(40px,6vw,72px)] leading-none tracking-[-0.04em]">{aboutPiers.title}</h1>
      {photo && (
        <img
          src={photo}
          alt="Piers Scott giving a talk on content design"
          className="mt-10 aspect-[21/9] w-full object-cover"
        />
      )}
      <div className="mt-12 max-w-[44rem]">
        <Markdown>{before}</Markdown>
      </div>
      {sections.map((p) => (
        <section key={p.slug} id={p.slug} className="mt-20 scroll-mt-24">
          <AboutCards title={p.title} body={p.body} level={2} hide={HIDDEN_CARDS[p.slug]} />
        </section>
      ))}
      {after && (
        <div className="mt-20 max-w-[44rem]">
          <Markdown>{after}</Markdown>
        </div>
      )}
    </Container>
  )
}
