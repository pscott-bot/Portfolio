import { useEffect } from 'react'
import { Container } from '../components/Container'
import { Markdown } from '../components/Markdown'
import { Timeline } from '../components/Timeline'
import { about } from '../content'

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

/**
 * About: Piers' intro and photo, then his work and education history. "Piers as a
 * colleague" and "Talks & Speeches" are on Working with me.
 *
 * `section`: "experience" to scroll to the history (the old Experience page's address).
 */
export function AboutPage({ section }: { section?: string }) {
  useEffect(() => {
    if (section !== 'experience') return
    // Wait a frame: the router scrolls to the top on every route change, after this runs.
    const frame = requestAnimationFrame(() => document.getElementById('experience')?.scrollIntoView())
    return () => cancelAnimationFrame(frame)
  }, [section])

  return (
    <Container className="pt-12 md:pt-16">
      <h1 className="font-display text-[clamp(40px,6vw,72px)] leading-none tracking-[-0.04em]">{aboutPiers.title}</h1>
      {photo && (
        <img
          src={photo}
          alt="Piers Scott giving a talk on content design"
          className="hex-image mt-10 aspect-[21/9] w-full object-cover"
        />
      )}
      <div className="mt-12 max-w-[44rem]">
        <Markdown>{text}</Markdown>
      </div>
      <section id="experience" aria-labelledby="experience-title" className="mt-20 scroll-mt-24 border-t border-rule pt-16">
        <h2 id="experience-title" className="font-display text-[clamp(32px,4.5vw,52px)] leading-none tracking-[-0.04em]">
          Experience
        </h2>
        <p className="mt-3 mb-12 text-muted">Work and education, starting with current roles.</p>
        <div className="max-w-4xl">
          <Timeline />
        </div>
      </section>
    </Container>
  )
}
