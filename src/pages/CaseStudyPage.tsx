import { Container } from '../components/Container'
import { Markdown } from '../components/Markdown'
import type { CaseStudy } from '../content'
import { work } from '../content'
import { href } from '../router'

export function CaseStudyPage({ study }: { study: CaseStudy }) {
  const index = work.indexOf(study)
  const next = work[(index + 1) % work.length]!

  return (
    <article>
      <Container className="pt-12 md:pt-16">
        <a href={href.home} className="text-sm font-medium text-muted hover:text-ink">
          ← All work
        </a>
        <header className="mt-8 mb-12 max-w-4xl">
          {study.client && (
            <p className="mb-3 text-sm font-semibold tracking-wide text-accent uppercase">{study.client}</p>
          )}
          <h1 className="font-serif text-[clamp(36px,5vw,58px)] leading-[1.05] tracking-[-0.02em] text-balance">
            {study.headline}
          </h1>
          <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-4 border-t border-rule pt-5 text-sm">
            {study.year && (
              <div>
                <dt className="text-muted">Year</dt>
                <dd className="font-medium">{study.year}</dd>
              </div>
            )}
            {study.categories.length > 0 && (
              <div>
                <dt className="text-muted">Disciplines</dt>
                <dd className="font-medium">{study.categories.join(', ')}</dd>
              </div>
            )}
          </dl>
          {study.overview && <p className="mt-8 max-w-3xl text-[21px] leading-relaxed text-muted">{study.overview}</p>}
        </header>
        <div className="mx-auto max-w-[42rem]">
          <Markdown>{study.body}</Markdown>
        </div>
      </Container>

      <Container className="mt-20">
        <a
          href={href.work(next.slug)}
          className="group block rounded-xl border border-rule bg-surface p-6 transition hover:border-ink md:p-8"
        >
          <p className="text-sm text-muted">Next case study</p>
          <p className="mt-1 font-serif text-[28px] leading-snug group-hover:text-accent">
            {next.client ? `${next.client}: ` : ''}
            {next.headline} →
          </p>
        </a>
      </Container>
    </article>
  )
}
