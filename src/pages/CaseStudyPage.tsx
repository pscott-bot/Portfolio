import { Container } from '../components/Container'
import { Markdown } from '../components/Markdown'
import type { CaseStudy } from '../content'
import { work } from '../content'
import { featured } from '../featured'
import { MetricsTable } from '../components/MetricsTable'
import { href } from '../router'

type SectionKey = 'constraints' | 'situation' | 'task' | 'action' | 'result' | 'learnings'

/** The brief's template, after the title and tension. */
const ORDER: { key: SectionKey; label: string }[] = [
  { key: 'constraints', label: 'Constraints' },
  { key: 'situation', label: 'Situation' },
  { key: 'task', label: 'Task' },
  { key: 'action', label: 'Action' },
  { key: 'result', label: 'Result' },
  { key: 'learnings', label: 'Learnings' },
]

/** Notion headings and the template section they belong to. "Context" adds to the situation. */
const NAMES: Record<string, SectionKey> = {
  situation: 'situation',
  context: 'situation',
  task: 'task',
  constraint: 'constraints',
  constraints: 'constraints',
  action: 'action',
  actions: 'action',
  result: 'result',
  results: 'result',
  learning: 'learnings',
  learnings: 'learnings',
  'key learnings': 'learnings',
}

/** "## Situation", "**Task**", "## **Context**": a section heading on a line of its own. */
const HEADING = /^(#{1,4}\s+)?(\*\*)?\s*([A-Za-z ]+?)\s*:?\s*(\*\*)?\s*$/

/**
 * Splits a Notion case study into the template's sections. Returns null when the case
 * study doesn't follow the Situation, Task, Action, Result structure, so it keeps the
 * plain layout.
 */
function parseSections(body: string) {
  const intro: string[] = []
  const sections: Partial<Record<SectionKey, string[]>> = {}
  let current: string[] = intro
  for (const line of body.split('\n')) {
    const m = HEADING.exec(line.trim())
    const isHeading = m && (m[1] || (m[2] && m[4]))
    const key = isHeading ? NAMES[m[3]!.toLowerCase()] : undefined
    if (key) {
      current = sections[key] ??= []
      continue
    }
    current.push(line)
  }
  const star = (['situation', 'task', 'action', 'result'] as const).filter((k) => sections[k]).length
  if (star < 3) return null
  const text = (lines: string[] | undefined) => (lines ?? []).join('\n').trim()
  return {
    intro: text(intro),
    sections: Object.fromEntries(ORDER.map(({ key }) => [key, text(sections[key])])) as Record<SectionKey, string>,
  }
}

/** With a metrics table, the result text drops the lines that repeat it (tables, bullets). */
function withoutMetrics(text: string) {
  return text
    .split('\n')
    .filter((l) => !/^\s*(\||- )/.test(l))
    .join('\n')
    .trim()
}

function Section({ label, children, highlight = false }: { label: string; children: React.ReactNode; highlight?: boolean }) {
  const id = `section-${label.toLowerCase()}`
  return (
    <section
      aria-labelledby={id}
      className={`grid gap-4 border-t border-ink pt-5 pb-14 md:grid-cols-[12rem_1fr] md:gap-8`}
    >
      <h2 id={id} className="label">
        {label}
      </h2>
      <div
        className={`max-w-[42rem] min-w-0 ${highlight ? 'callout [&_.prose]:text-[17px]' : ''}`}
      >
        {children}
      </div>
    </section>
  )
}

export function CaseStudyPage({ study }: { study: CaseStudy }) {
  const index = work.indexOf(study)
  const next = work[(index + 1) % work.length]!
  const feature = featured.find((f) => f.slug === study.slug)
  const parsed = parseSections(study.body)

  return (
    <article>
      <Container className="pt-12 md:pt-16">
        <a href={href.workIndex} className="link-back">
          ← All work
        </a>
        <header className="mt-8 mb-12 max-w-5xl">
          {study.client && (
            <p className="label mb-3 text-accent">{study.client}</p>
          )}
          <h1 className="page-title">
            {feature?.name ?? study.headline}
          </h1>
          {feature && (
            <p className="mt-6 max-w-3xl text-[clamp(20px,2.2vw,26px)] leading-snug">{feature.tension}</p>
          )}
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
          {!parsed && study.overview && (
            <p className="mt-8 max-w-3xl text-[21px] leading-relaxed text-muted">{study.overview}</p>
          )}
        </header>

        {parsed ? (
          <>
            {parsed.intro && (
              <div className="mb-16 max-w-4xl">
                <Markdown className="max-w-none!">{parsed.intro}</Markdown>
              </div>
            )}
            {ORDER.map(({ key, label }) => {
              let text = parsed.sections[key]
              const metrics = key === 'result' && feature?.metrics.length ? feature.metrics : null
              if (metrics) text = withoutMetrics(text)
              if (!text && !metrics) return null
              return (
                <Section key={key} label={label} highlight={key === 'constraints'}>
                  {metrics && <MetricsTable metrics={metrics} />}
                  {text && <Markdown>{text}</Markdown>}
                </Section>
              )
            })}
          </>
        ) : (
          <div className="mx-auto max-w-[42rem]">
            <Markdown>{study.body}</Markdown>
          </div>
        )}
      </Container>

      <Container className="mt-12">
        <a
          href={href.work(next.slug)}
          className="group block border-t border-ink pt-6 pb-4"
        >
          <p className="text-sm font-medium text-muted">Next case study</p>
          <p className="subsection-title mt-2 group-hover:text-accent">
            {featured.find((f) => f.slug === next.slug)?.name ?? `${next.client ? `${next.client}: ` : ''}${next.headline}`} →
          </p>
        </a>
      </Container>
    </article>
  )
}
