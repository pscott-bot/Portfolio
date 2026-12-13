import { Container } from '../components/Container'
import { href } from '../router'
import { articles } from '../writing'

/** Every article, newest first: picture, reading time and title. No dates (they're older pieces) or subheads. */
export function WritingPage() {
  return (
    <Container className="pt-12 pb-20 md:pt-16">
      <h1 className="page-title">Writing</h1>
      <p className="mt-6 max-w-5xl text-[clamp(20px,2.2vw,26px)] leading-snug">
        Some older thoughts on design, research and content, first published on Medium and LinkedIn.
      </p>

      <ul className="mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
        {articles.map((a) => (
          <li key={a.slug}>
            <a href={href.article(a.slug)} className="group block">
              <div className="hex-image aspect-[16/10] overflow-hidden bg-rule/50">
                {a.thumb && <img src={a.thumb} alt="" loading="lazy" decoding="async" className="size-full object-cover transition-opacity group-hover:opacity-85" />}
              </div>
              <p className="label mt-4 text-muted">
                {a.minutes} min read
              </p>
              <h2 className="mt-1 font-display text-[22px] leading-snug text-pretty card-link-title">{a.title}</h2>
            </a>
          </li>
        ))}
      </ul>
    </Container>
  )
}
