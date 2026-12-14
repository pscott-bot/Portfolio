import { Container } from '../components/Container'
import { Markdown } from '../components/Markdown'
import type { CaseStudy } from '../content'
import { isExperiment, work } from '../content'
import { featured } from '../featured'
import { MetricsTable } from '../components/MetricsTable'
import { KeyFacts, readKeyFacts, type KeyFact } from '../components/KeyFacts'
import { href } from '../router'
import { listing } from '../listing'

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

/**
 * Notion headings that start a template section. These name the section itself (or say the
 * same thing), so the heading is dropped: the section's label replaces it. "Context" adds to
 * the situation.
 */
const NAMES: Record<string, SectionKey> = {
  situation: 'situation',
  context: 'situation',
  'project overview': 'situation',
  overview: 'situation',
  task: 'task',
  constraint: 'constraints',
  constraints: 'constraints',
  action: 'action',
  actions: 'action',
  result: 'result',
  results: 'result',
  outcome: 'result',
  learning: 'learnings',
  learnings: 'learnings',
  'key learnings': 'learnings',
}

/**
 * Notion headings from the older case study template, and their STAR section. These start
 * the section but keep their heading, as a subheading, since they say more than the label.
 * The wording is Piers' own: nothing is rewritten, only placed.
 */
const ALIASES: Record<string, SectionKey> = {
  'key facts': 'situation',
  'lockdown/shutdown': 'situation',
  'my role': 'task',
  'design process': 'action',
  design: 'action',
  'research phase': 'action',
  'research process': 'action',
  findings: 'action',
  'key insight': 'action',
  'understanding dublin': 'action',
  'emergency support': 'action',
  'recent work': 'action',
  'the core engine: strategic tab management': 'action',
  'five year strategy': 'result',
  'what i learned creating and maintaining this app': 'learnings',
}

/** "## Situation", "**Task**", "## **Context**": a section heading on a line of its own. */
const HEADING = /^(#{1,4}\s+)?(\*\*)?\s*([A-Za-z][A-Za-z /,:'’&-]*?)\s*:?\s*(\*\*)?\s*$/

/**
 * Splits a Notion case study into the template's sections (Situation, Task, Action, Result,
 * with Constraints and Learnings). Text before the first section heading is the intro; text
 * under a heading the template doesn't know stays in the section it follows.
 */
/** Where a case study's Key facts stood in its section text. */
const FACTS_MARK = '%%KEY-FACTS%%'

const fact = (label: string, value: string, items: string[] = []): KeyFact => ({ label, value, items })

/**
 * Key facts for case studies written without them, taken only from what the site already
 * says: the case study's text, its Notion year and disciplines, and the HubSpot role on the CV.
 * Facts the source doesn't state (team size, for example) are left out. Shown at the top of
 * the Situation, or after the intro where there's no Situation.
 */
const ADDED_FACTS: Record<string, KeyFact[]> = {
  'delivering-24x-increase-in-product-adoption-in': [
    fact('Client', 'HubSpot'),
    fact('Position', 'Senior Product Designer'),
    fact('Year', '2025-2026'),
    fact('Activities', '', ['Content Design', 'Data Analysis', 'Product Design', 'Research', 'Service Design']),
  ],
  'enabling-partner-success-with-ai-co-pilots': [
    fact('Client', 'HubSpot'),
    fact('Position', 'Senior Product Designer'),
    fact('Year', '2025-2026'),
  ],
  'vibe-coding-a-personalized-productivity-extension': [
    fact('Year', '2025'),
    fact('Tools', '', ['Cursor', 'HTML', 'JS', 'CSS']),
  ],
}

/** The case study's headline result: its card's, else its All work line's. None if it states none. */
function keyResult(slug: string) {
  const r = featured.find((f) => f.slug === slug)?.result ?? listing[slug]?.result
  return r ? r.charAt(0).toUpperCase() + r.slice(1) : null
}

function parseSections(body: string, slug: string) {
  const intro: string[] = []
  const sections: Partial<Record<SectionKey, string[]>> = {}
  let current: string[] = intro
  let facts: KeyFact[] = []
  const lines = body.split('\n')
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i]!
    const m = HEADING.exec(line.trim())
    const isHeading = m && (m[1] || (m[2] && m[4]))
    const name = isHeading ? m[3]!.toLowerCase().replace(/[’]/g, "'").trim() : ''
    const key = name ? NAMES[name] : undefined
    const alias = name && !key ? ALIASES[name] : undefined
    if (key) {
      current = sections[key] ??= []
      continue
    }
    // Key facts: read into a grid, marked where they stood in the section.
    const read = name === 'key facts' ? readKeyFacts(lines.slice(i + 1)) : null
    if (read) {
      current = sections.situation ??= []
      facts = read.facts
      current.push('', FACTS_MARK, '')
      i += read.used
      continue
    }
    if (alias) {
      current = sections[alias] ??= []
      // Kept as a subheading, without the trailing colon.
      current.push('', `### ${m![3]!.trim()}`, '')
      continue
    }
    // An image line indented under a list (Martell) stands on its own once the list is a grid.
    current.push(/^\s+!\[/.test(line) ? line.trim() : line)
  }
  const added = !facts.length ? ADDED_FACTS[slug] : undefined
  if (added) {
    facts = added
    if (sections.situation) sections.situation.unshift(FACTS_MARK, '')
    else intro.push('', FACTS_MARK)
  }
  const text = (lines: string[] | undefined) => (lines ?? []).join('\n').trim()
  return {
    facts,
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

/**
 * The width of the case study text (intro and sections alike), about 85 characters a line.
 * The text inside fills it: `.prose` has its own narrower default, lifted here.
 */
const TEXT_MEASURE = 'max-w-[48rem] [&_.prose]:max-w-none!'

/** The case study's headline result, pulled out under the standfirst. */
function KeyResult({ result }: { result: string }) {
  return (
    <div className="callout mt-8 max-w-5xl">
      <p className="label text-accent">Key result</p>
      <p className="mt-2 text-[clamp(19px,1.8vw,22px)] leading-snug font-medium">{result}</p>
    </div>
  )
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
        className={`${TEXT_MEASURE} min-w-0 ${highlight ? 'callout [&_.prose]:text-[17px]' : ''}`}
      >
        {children}
      </div>
    </section>
  )
}

/**
 * Body text without a section label: in the same column as the sections' text, so every
 * paragraph, list and image on the page starts at the same left edge.
 */
function TextColumn({ className = '', children }: { className?: string; children: React.ReactNode }) {
  return (
    <div className={`md:grid md:grid-cols-[12rem_1fr] md:gap-8 ${className}`}>
      <div className={`${TEXT_MEASURE} min-w-0 md:col-start-2`}>{children}</div>
    </div>
  )
}

export function CaseStudyPage({ study }: { study: CaseStudy }) {
  // An experiment's write-up isn't in the run of case studies: no next or previous.
  const experiment = isExperiment(study)
  const index = work.indexOf(study)
  // No wrapping round: the first case study has no previous, the last no next.
  const next = experiment ? undefined : work[index + 1]
  const previous = !experiment && index > 0 ? work[index - 1] : undefined
  const nameOf = (s: CaseStudy) =>
    featured.find((f) => f.slug === s.slug)?.name ?? `${s.client ? `${s.client}: ` : ''}${s.headline}`
  const result = keyResult(study.slug)
  /** Markdown with the Key facts grid where the facts stood. */
  const withFacts = (text: string) =>
    text.split(FACTS_MARK).map((part, i) => (
      <div key={i}>
        {i > 0 && <KeyFacts facts={parsed.facts} last={!part.trim()} />}
        {part.trim() && <Markdown>{part.trim()}</Markdown>}
      </div>
    ))
  const feature = featured.find((f) => f.slug === study.slug)
  const parsed = parseSections(study.body, study.slug)

  return (
    <article>
      <Container className="pt-12 md:pt-16">
        <a href={experiment ? href.experiments : href.workIndex} className="link-back">
          ← {experiment ? 'AI experiments' : 'All work'}
        </a>
        <header className="mt-8 mb-12">
          {study.client && (
            <p className="label mb-3 text-accent">{study.client}</p>
          )}
          <h1 className="page-title">
            {feature?.name ?? study.headline}
          </h1>
          {feature && (
            <p className="mt-6 max-w-5xl text-[clamp(20px,2.2vw,26px)] leading-snug">{feature.tension}</p>
          )}
          {feature && result && <KeyResult result={result} />}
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
          {!feature && study.overview && (
            <p className="mt-8 max-w-5xl text-[21px] leading-relaxed text-muted">{study.overview}</p>
          )}
          {!feature && result && <KeyResult result={result} />}
        </header>

          {parsed.intro && (
            <TextColumn className="mb-16">{withFacts(parsed.intro)}</TextColumn>
          )}
          {ORDER.map(({ key, label }) => {
            let text = parsed.sections[key]
            const metrics = key === 'result' && feature?.metrics.length ? feature.metrics : null
            if (metrics) text = withoutMetrics(text)
            if (!text && !metrics) return null
            return (
              <Section key={key} label={label} highlight={key === 'constraints'}>
                {metrics && <MetricsTable metrics={metrics} />}
                {text && withFacts(text)}
              </Section>
            )
          })}
      </Container>

      <Container className="mt-12">
        <nav aria-label="More case studies" className="grid border-t border-ink md:grid-cols-2 md:gap-8">
          {previous && (
            <a href={href.work(previous.slug)} className="group block pt-6 pb-4">
              <p className="text-sm font-medium text-muted">Previous case study</p>
              <p className="subsection-title mt-2 group-hover:text-accent">← {nameOf(previous)}</p>
            </a>
          )}
          {next && (
            <a
              href={href.work(next.slug)}
              className={`group block pt-6 pb-4 md:col-start-2 md:border-t-0 md:text-right ${previous ? 'border-t border-rule' : ''}`}
            >
              <p className="text-sm font-medium text-muted">Next case study</p>
              <p className="subsection-title mt-2 group-hover:text-accent">{nameOf(next)} →</p>
            </a>
          )}
        </nav>
      </Container>
    </article>
  )
}
