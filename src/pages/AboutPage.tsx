import { useEffect } from 'react'
import { Container } from '../components/Container'
import { Markdown } from '../components/Markdown'
import { WorkingWithMeSections, workingWithMeSections } from '../components/WorkingWithMeSections'
import { about } from '../content'
import { href, jumpTo } from '../router'

const IMAGE = /^!\[[^\]]*\]\(([^)]+)\)\s*$/m

const aboutPiers = about.find((p) => p.slug === 'about-piers')!

/**
 * The Notion About Piers page: its photo moves up under the title, and its "Contact me"
 * section is left out (Contact is a page of its own).
 */
function splitAboutPiers(body: string) {
  const photo = IMAGE.exec(body)?.[1]
  const text = body
    .replace(IMAGE, '')
    .replace(/^## Contact me\b[\s\S]*?(?=^## |(?![\s\S]))/m, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
  return { photo, text }
}

const { photo, text } = splitAboutPiers(aboutPiers.body)

/** The intro in two columns: the story, then "Core Competencies" onwards. */
const COLUMN_2 = '**Core Competencies:**'
/** A title for column 1, styled like "Core Competencies:" (a bold first line). */
const COLUMN_1_TITLE = '**Background:**'
const [intro, competencies] = text.includes(COLUMN_2)
  ? [`${COLUMN_1_TITLE}\n\n${text.slice(0, text.indexOf(COLUMN_2)).trim()}`, text.slice(text.indexOf(COLUMN_2))]
  : [text, '']

/**
 * About: jump links to its sections, Piers' intro and photo, then the Working with me
 * sections ("Piers as a colleague", "Talks & Speeches"). His work and education history is
 * on the CV page (the Experience timeline that was here is hidden; components/Timeline.tsx
 * still has it).
 *
 * `section`: the slug of a Working with me section, to scroll to it (their old addresses).
 */
export function AboutPage({ section }: { section?: string }) {
  useEffect(() => {
    if (!section) return
    // Wait a frame: the router scrolls to the top on every route change, after this runs.
    const frame = requestAnimationFrame(() => document.getElementById(section)?.scrollIntoView())
    return () => cancelAnimationFrame(frame)
  }, [section])

  return (
    <Container className="pt-12 pb-20 md:pt-16">
      <h1 className="page-title">{aboutPiers.title}</h1>
      <nav aria-label="On this page" className="mt-8 flex flex-wrap gap-2">
        {workingWithMeSections.map((s) => (
          <a key={s.slug} href={href.about(s.slug)} onClick={jumpTo(s.slug)} className="chip">
            {s.title}
          </a>
        ))}
      </nav>
      {photo && (
        <img
          src={photo}
          alt="Piers Scott giving a talk on content design"
          className="hex-image mt-10 aspect-[21/9] w-full object-cover"
        />
      )}
      <div className="mt-12 grid gap-x-16 gap-y-8 md:grid-cols-2">
        <Markdown>{intro}</Markdown>
        {competencies && <Markdown>{competencies}</Markdown>}
      </div>
      <WorkingWithMeSections />
    </Container>
  )
}
