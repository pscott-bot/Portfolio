import { Container } from '../components/Container'
import { HorizontalTimeline } from '../components/HorizontalTimeline'
import { Markdown } from '../components/Markdown'
import { TalkCards } from '../components/TalkCards'
import { about, type Page } from '../content'
import { href } from '../router'

const IMAGE = /^!\[[^\]]*\]\(([^)]+)\)\s*$/m

/**
 * The "About Piers" page is laid out specially: its photo moves up under the title, and the
 * experience timeline goes between Core Competencies and the next section ("Contact me").
 * Done here rather than in the imported content so it survives a fresh Notion import.
 */
function splitAboutPiers(body: string) {
  const photo = IMAGE.exec(body)?.[1]
  const rest = body.replace(IMAGE, '').replace(/\n{3,}/g, '\n\n').trim()
  const nextSection = rest.search(/^## /m)
  return {
    photo,
    before: nextSection === -1 ? rest : rest.slice(0, nextSection).trim(),
    after: nextSection === -1 ? '' : rest.slice(nextSection).trim(),
  }
}

export function AboutPage({ page }: { page: Page }) {
  const special = page.slug === 'about-piers' ? splitAboutPiers(page.body) : null

  return (
    <Container className="pt-12 md:pt-16">
      <nav aria-label="About" className="mb-10 flex flex-wrap gap-2">
        {about.map((p) => (
          <a
            key={p.slug}
            href={href.about(p.slug)}
            aria-current={p.slug === page.slug ? 'page' : undefined}
            className="rounded-full border border-rule px-3.5 py-1.5 text-sm font-medium hover:border-ink aria-[current=page]:border-ink aria-[current=page]:bg-ink aria-[current=page]:text-paper"
          >
            {p.title}
          </a>
        ))}
      </nav>
      {page.slug === 'talks-and-speeches' ? (
        <div className="mx-auto max-w-5xl">
          <h1 className="mb-10 font-serif text-[clamp(36px,5vw,58px)] leading-[1.05] tracking-[-0.02em]">{page.title}</h1>
          <TalkCards body={page.body} />
        </div>
      ) : (
        <div className="mx-auto max-w-[42rem]">
          <h1 className="mb-10 font-serif text-[clamp(36px,5vw,58px)] leading-[1.05] tracking-[-0.02em]">{page.title}</h1>
          {special?.photo && (
            <img
              src={special.photo}
              alt="Piers Scott giving a talk on content design"
              className="mb-10 h-auto w-full rounded-xl"
            />
          )}
          <Markdown>{special ? special.before : page.body}</Markdown>
        </div>
      )}
      {special && (
        <>
          <div className="mx-auto mt-14 max-w-5xl">
            <HorizontalTimeline />
          </div>
          {special.after && (
            <div className="mx-auto mt-14 max-w-[42rem]">
              <Markdown>{special.after}</Markdown>
            </div>
          )}
        </>
      )}
    </Container>
  )
}
