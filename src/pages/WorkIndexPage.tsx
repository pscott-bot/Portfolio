import { Toggle } from '@base-ui/react/toggle'
import { ToggleGroup } from '@base-ui/react/toggle-group'
import { useState } from 'react'
import { Container } from '../components/Container'
import { categories, work, type CaseStudy } from '../content'
import { listing } from '../listing'
import { href } from '../router'

const ALL = 'All'

/** The two main disciplines, in this order of priority. */
const PRIORITY = ['Product Design', 'Service Design', 'Content Design', 'Research', 'Data Analysis']

/** "Product design and research", from the case study's tags, in sentence case. */
function disciplines(categories: string[]) {
  const top = [...categories]
    .sort((a, b) => PRIORITY.indexOf(a) - PRIORITY.indexOf(b))
    .slice(0, 2)
    .map((c) => c.toLowerCase())
  const text = top.join(' and ') || 'design'
  return text.charAt(0).toUpperCase() + text.slice(1)
}

/**
 * One case study in the say.ie format: a large "Client – goal" title, one line on what
 * it set out to do and its result, a View case button, and the cover image beside it.
 */
function WorkRow({ study }: { study: CaseStudy }) {
  const line = listing[study.slug]
  const title = study.client ? `${study.client} – ${study.headline}` : study.headline
  return (
    <li className="grid gap-8 border-t border-rule py-12 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:items-center md:gap-12 md:py-16">
      <div>
        {study.year && <p className="label text-muted">{study.year}</p>}
        <h2 className="mt-3 font-display text-[clamp(28px,3.4vw,42px)] leading-[1.08] text-balance">{title}</h2>
        {line && (
          <p className="mt-5 text-[17px] leading-relaxed text-muted">
            {disciplines(study.categories)} case study to {line.goal}.
            {line.result && (
              <>
                {' '}
                <strong className="font-semibold text-ink">Result:</strong> {line.result}
              </>
            )}
          </p>
        )}
        <a
          href={href.work(study.slug)}
          className="label mt-7 inline-flex items-center gap-2 border border-accent px-5 py-3 text-accent transition-colors hover:bg-accent hover:text-paper"
        >
          View case <span aria-hidden="true">→</span>
          <span className="sr-only">: {title}</span>
        </a>
      </div>
      <a href={href.work(study.slug)} tabIndex={-1} aria-hidden="true" className="block aspect-[16/10] overflow-hidden bg-rule/50 md:order-none">
        {study.cover && <img src={study.cover} alt="" loading="lazy" decoding="async" className="size-full object-cover" />}
      </a>
    </li>
  )
}

/** Every case study, with the discipline filter. The homepage shows a selection. */
export function WorkIndexPage() {
  const [filter, setFilter] = useState<string>(ALL)
  const shown = filter === ALL ? work : work.filter((w) => w.categories.includes(filter))

  return (
    <Container className="pt-12 md:pt-16">
      <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <h1 className="font-display text-[clamp(40px,6vw,72px)] leading-none tracking-[-0.04em]">All work</h1>
        <ToggleGroup
          aria-label="Filter by discipline"
          value={[filter]}
          onValueChange={(value) => setFilter(value[0] ?? ALL)}
          className="flex flex-wrap gap-2"
        >
          {[ALL, ...categories].map((c) => (
            <Toggle
              key={c}
              value={c}
              className="rounded-full border border-rule px-3.5 py-1.5 text-sm font-medium transition-colors hover:border-ink data-pressed:border-ink data-pressed:bg-ink data-pressed:text-paper"
            >
              {c}
            </Toggle>
          ))}
        </ToggleGroup>
      </div>
      <p className="sr-only" aria-live="polite">
        {shown.length} case studies shown
      </p>
      <ol>
        {shown.map((study) => (
          <WorkRow key={study.slug} study={study} />
        ))}
      </ol>
    </Container>
  )
}
