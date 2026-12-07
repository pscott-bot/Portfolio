import { Toggle } from '@base-ui/react/toggle'
import { ToggleGroup } from '@base-ui/react/toggle-group'
import { useState } from 'react'
import { Container } from '../components/Container'
import { Markdown } from '../components/Markdown'
import { WorkCard } from '../components/WorkCard'
import { categories, home, work } from '../content'

const ALL = 'All'

/** The Notion home page: a "### Hello" heading, some paragraphs and one photo. */
const lines = home.body.split('\n')
const greeting = (lines.find((l) => l.startsWith('#')) ?? '').replace(/^#+\s*/, '')
const photo = /!\[[^\]]*\]\(([^)]+)\)/.exec(home.body)?.[1]
const intro = lines
  .filter((l) => !l.startsWith('#') && !l.startsWith('!['))
  .join('\n')
  .trim()

export function HomePage() {
  const [filter, setFilter] = useState<string>(ALL)
  const shown = filter === ALL ? work : work.filter((w) => w.categories.includes(filter))

  return (
    <>
      <Container className="grid items-center gap-10 pt-14 pb-16 md:grid-cols-[1.2fr_1fr] md:gap-14 md:pt-20">
        <div>
          <h1 className="mb-8 font-serif text-[clamp(44px,6.5vw,76px)] leading-none tracking-[-0.02em]">{greeting}</h1>
          <Markdown className="text-muted [&_a]:text-accent">{intro}</Markdown>
        </div>
        {photo && (
          <img src={photo} alt="Piers Scott at work" className="aspect-[4/5] w-full rounded-2xl object-cover shadow-[0_30px_60px_-30px_rgba(0,0,0,0.4)]" />
        )}
      </Container>

      <section aria-labelledby="work-heading" className="border-t border-rule pt-12">
        <Container>
          <div className="mb-8 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <h2 id="work-heading" className="font-serif text-[40px] leading-none">
              Selected work
            </h2>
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
      </section>
    </>
  )
}
