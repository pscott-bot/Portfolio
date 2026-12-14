import { Toggle } from '@base-ui/react/toggle'
import { ToggleGroup } from '@base-ui/react/toggle-group'
import { useEffect, useState } from 'react'
import { Container } from '../components/Container'
import { categories, work, type CaseStudy } from '../content'
import { featured, selectedWork } from '../featured'
import { listing } from '../listing'
import { hashParam, href } from '../router'

const ALL = 'All'

/** The two main disciplines, in this order of priority. */
const PRIORITY = ['Product Design', 'Service Design', 'Strategy', 'Content Design', 'Research', 'Data Analysis']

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
 * A selected case study, two to a row: smaller than on the homepage (a shorter picture and
 * smaller type), larger than the tiles for the rest of the work. Cover, year, "Client – goal"
 * title, what it set out to do, its result called out, and a View case button.
 */
function WorkCard({ study }: { study: CaseStudy }) {
  const line = listing[study.slug]
  // The homepage card's result, else the listing line's.
  const result = featured.find((f) => f.slug === study.slug)?.result ?? line?.result
  const title = study.client ? `${study.client} – ${study.headline}` : study.headline
  return (
    <li className="flex flex-col">
      <a href={href.work(study.slug)} tabIndex={-1} aria-hidden="true" className="group hex-image block aspect-[16/10] overflow-hidden bg-rule/50">
        {study.cover && <img src={study.cover} alt="" loading="lazy" decoding="async" className="size-full object-cover transition-opacity group-hover:opacity-85" />}
      </a>
      {/* Grows, so the buttons line up along a row. */}
      <div className="flex-1">
        {/* Kept when there's no year, so titles along a row line up. */}
        <p className="label mt-5 text-muted">{study.year ?? '\u00a0'}</p>
        <h3 className="mt-1 font-display text-[clamp(22px,2.2vw,27px)] leading-snug text-pretty">
          <a href={href.work(study.slug)} className="hover:text-accent hover:underline underline-offset-4">
            {title}
          </a>
        </h3>
        {line && (
          <p className="mt-3 text-[16px] leading-relaxed text-muted">
            {disciplines(study.categories)} case study to {line.goal}.
          </p>
        )}
        {result && (
          <div className="callout mt-5">
            <p className="label text-accent">Result</p>
            <p className="mt-1 text-[17px] leading-snug font-medium">{result.charAt(0).toUpperCase() + result.slice(1)}</p>
          </div>
        )}
      </div>
      <a href={href.work(study.slug)} className="btn-secondary mt-6 self-start">
        View case <span aria-hidden="true">→</span>
        <span className="sr-only">: {title}</span>
      </a>
    </li>
  )
}

/** A smaller tile for the rest of the work: cover, year, title and what it set out to do. */
function WorkTile({ study }: { study: CaseStudy }) {
  const line = listing[study.slug]
  const title = study.client ? `${study.client} – ${study.headline}` : study.headline
  return (
    <li>
      <a href={href.work(study.slug)} className="group block">
        <div className="hex-image aspect-[16/10] overflow-hidden bg-rule/50">
          {study.cover && <img src={study.cover} alt="" loading="lazy" decoding="async" className="size-full object-cover" />}
        </div>
        {study.year && <p className="label mt-4 text-muted">{study.year}</p>}
        <h3 className="mt-1 font-display text-[22px] leading-snug text-balance card-link-title">
          {title}
        </h3>
        {line && (
          <p className="mt-2 line-clamp-3 text-[15px] leading-relaxed text-muted">
            {disciplines(study.categories)} case study to {line.goal}.
          </p>
        )}
      </a>
    </li>
  )
}

/** A section of the page: a rule above its heading, with anything else (a filter) beside it. */
function SectionHead({ id, title, children }: { id: string; title: string; children?: React.ReactNode }) {
  return (
    <div className="mb-8 flex flex-col gap-5 border-t border-ink pt-5 md:flex-row md:items-end md:justify-between">
      <h2 id={id} className="section-title">
        {title}
      </h2>
      {children}
    </div>
  )
}

/**
 * Every case study: the selected work (as on the homepage) two to a row first, then the
 * rest as smaller tiles, with a discipline filter for those.
 */
export function WorkIndexPage() {
  const selected = selectedWork.map((slug) => work.find((w) => w.slug === slug)).filter((w) => w !== undefined)
  const others = work.filter((w) => !selectedWork.includes(w.slug))
  // Only the disciplines the rest of the work has, so no filter comes up empty.
  const filters = categories.filter((c) => others.some((w) => w.categories.includes(c)))
  // A link can open the page filtered (#/work?tag=Strategy, from the homepage's skills).
  const linked = hashParam('tag')
  const [filter, setFilter] = useState<string>(linked && filters.includes(linked) ? linked : ALL)
  const shown = filter === ALL ? others : others.filter((w) => w.categories.includes(filter))

  // Arriving filtered, go straight to More work: after the route's own scroll to the top.
  useEffect(() => {
    if (filter === ALL) return
    const frame = requestAnimationFrame(() => document.getElementById('more-work-section')?.scrollIntoView())
    return () => cancelAnimationFrame(frame)
    // Only on arrival, not on each change of filter.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Keep the filter in the address, so it can be shared, without a new history entry or route change.
  const choose = (value: string) => {
    setFilter(value)
    history.replaceState(null, '', value === ALL ? href.workIndex : href.workTagged(value))
  }

  return (
    <Container className="pt-12 md:pt-16">
      <h1 className="page-title mb-10">All work</h1>
      <section aria-labelledby="selected-work">
        <SectionHead id="selected-work" title="Selected work" />
        <ol className="grid gap-x-8 gap-y-16 pb-8 md:grid-cols-2 md:pb-12">
          {selected.map((study) => (
            <WorkCard key={study.slug} study={study} />
          ))}
        </ol>
      </section>
      {/* Clear of the sticky header when a filtered link scrolls here. */}
      <section id="more-work-section" aria-labelledby="more-work" className="mt-8 scroll-mt-32 md:mt-12">
        <SectionHead id="more-work" title="More work">
          <ToggleGroup
            aria-label="Filter more work by discipline"
            value={[filter]}
            onValueChange={(value) => choose(value[0] ?? ALL)}
            className="flex flex-wrap gap-2"
          >
            {[ALL, ...filters].map((c) => (
              <Toggle key={c} value={c} className="chip">
                {c}
              </Toggle>
            ))}
          </ToggleGroup>
        </SectionHead>
        <p className="sr-only" aria-live="polite">
          {shown.length} case studies shown
        </p>
        <ul className="grid gap-x-8 gap-y-12 pb-4 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((study) => (
            <WorkTile key={study.slug} study={study} />
          ))}
        </ul>
      </section>
    </Container>
  )
}
