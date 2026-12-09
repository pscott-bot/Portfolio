import { Toggle } from '@base-ui/react/toggle'
import { ToggleGroup } from '@base-ui/react/toggle-group'
import { useState } from 'react'
import { Container } from '../components/Container'
import { WorkCard } from '../components/WorkCard'
import { categories, work } from '../content'

const ALL = 'All'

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
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((study) => (
          <WorkCard key={study.slug} study={study} />
        ))}
      </div>
    </Container>
  )
}
