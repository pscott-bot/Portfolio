import type { CSSProperties } from 'react'
import { Container } from '../components/Container'
import { BriefcaseIcon, CapIcon, TimelineNode } from '../components/TimelineNode'
import { work } from '../content'
import { coveredMonths, duration, milestones, period, sideOf, yearOf, type Milestone } from '../experience'
import { href } from '../router'

// ---------------------------------------------------------------------------
// Layout: one grid row per month, newest at the top. Education (and teaching) sits in the
// column(s) left of the year axis, work to the right. A card spans the months it covers, so its
// height shows the tenure. Items that overlap on one side get their own lane: main
// roles go next to the axis, things done alongside them further out.
// ---------------------------------------------------------------------------

const topMonth = Math.max(...milestones.map((m) => coveredMonths(m).to))
const bottomMonth = Math.min(...milestones.map((m) => coveredMonths(m).from))
const rowOf = (month: number) => topMonth - month + 1
const years = Array.from(
  { length: yearOf(topMonth) - yearOf(bottomMonth) + 1 },
  (_, i) => yearOf(topMonth) - i,
)

/** Gives each item a lane so items on the same side never overlap. */
function assignLanes(items: Milestone[]): Map<Milestone, number> {
  const lanes: { from: number; to: number }[][] = []
  const result = new Map<Milestone, number>()
  const ordered = [...items].sort(
    (a, b) => Number(a.alongside ?? false) - Number(b.alongside ?? false) || coveredMonths(a).from - coveredMonths(b).from,
  )
  for (const m of ordered) {
    const span = coveredMonths(m)
    let lane = lanes.findIndex((taken) => taken.every((t) => span.to < t.from || span.from > t.to))
    if (lane === -1) lane = lanes.push([]) - 1
    lanes[lane]!.push(span)
    result.set(m, lane)
  }
  return result
}

const education = milestones.filter((m) => sideOf(m) === 'left')
const jobs = milestones.filter((m) => sideOf(m) === 'right')
const educationLanes = assignLanes(education)
const workLanes = assignLanes(jobs)
const educationLaneCount = Math.max(...educationLanes.values()) + 1
const workLaneCount = Math.max(...workLanes.values()) + 1

/** Grid columns: education lanes (outermost first), the axis, then work lanes. */
const gridColumns = [
  ...Array<string>(educationLaneCount).fill('minmax(0,1fr)'),
  '4.5rem',
  ...Array<string>(workLaneCount).fill('minmax(0,1fr)'),
].join(' ')
const axisColumn = educationLaneCount + 1

function columnOf(m: Milestone): number {
  return sideOf(m) === 'left'
    ? educationLaneCount - (educationLanes.get(m) ?? 0) // lane 0 sits next to the axis
    : axisColumn + 1 + (workLanes.get(m) ?? 0)
}

function placement(m: Milestone): CSSProperties {
  const { from, to } = coveredMonths(m)
  return { gridColumn: columnOf(m), gridRow: `${rowOf(to)} / span ${to - from + 1}` }
}

// ---------------------------------------------------------------------------

function CaseStudyLinks({ m }: { m: Milestone }) {
  const related = (m.caseStudies ?? []).map((slug) => work.find((w) => w.slug === slug)).filter((w) => w !== undefined)
  if (related.length === 0) return null
  return (
    <div className="mt-4 border-t border-rule pt-3">
      <p className="mb-2 text-xs font-semibold tracking-wide text-muted uppercase">Case studies</p>
      <ul className="flex flex-wrap gap-1.5">
        {related.map((w) => (
          <li key={w.slug}>
            <a
              href={href.work(w.slug)}
              className="inline-block rounded-full border border-rule px-2.5 py-0.5 text-[13px] hover:border-accent hover:text-accent"
            >
              {w.client ?? w.headline}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}

function Details({ m, compact = false }: { m: Milestone; compact?: boolean }) {
  return (
    <>
      <h2 className={`font-serif leading-tight ${compact ? 'text-[22px]' : 'text-[26px]'}`}>{m.role}</h2>
      <p className="mt-1 font-medium">
        {m.organisation}
        {[m.employment, m.location].filter(Boolean).map((x) => (
          <span key={x} className="font-normal text-muted">
            {' '}
            · {x}
          </span>
        ))}
      </p>
      {m.detail && <p className="mt-1 text-sm text-muted">{m.detail}</p>}
      <p className={`mt-3 ${compact ? 'text-[15px] leading-relaxed' : ''}`}>{m.summary}</p>
      {m.highlights && (
        <ul className={`mt-3 list-disc space-y-1 pl-5 marker:text-muted ${compact ? 'text-[14px] leading-relaxed' : 'text-[16px]'}`}>
          {m.highlights.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
      )}
      <CaseStudyLinks m={m} />
    </>
  )
}

function Meta({ m }: { m: Milestone }) {
  return (
    <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
      <span className="font-semibold">{period(m)}</span>
      <span className="rounded-full bg-accent-soft px-2 py-0.5 text-xs font-medium text-accent">{duration(m)}</span>
    </p>
  )
}

/** A card in the two-sided timeline. It fills its rows, so its height shows the tenure. */
function SpanCard({ m }: { m: Milestone }) {
  const isWork = m.kind === 'work'
  return (
    <li style={placement(m)} className="py-1.5">
      <article
        className={`flex h-full flex-col rounded-xl border border-rule bg-surface p-4 lg:p-5 ${
          sideOf(m) === 'left'
            ? `border-r-4 ${isWork ? 'border-r-accent' : 'border-r-accent/40'}`
            : `border-l-4 ${isWork ? 'border-l-accent' : 'border-l-accent/40'}`
        }`}
      >
        <div className="mb-2 flex items-start justify-between gap-2">
          <Meta m={m} />
          <span className="shrink-0 text-accent" title={isWork ? 'Work' : 'Education'}>
            {isWork ? <BriefcaseIcon /> : <CapIcon />}
            <span className="sr-only">{isWork ? 'Work' : 'Education'}</span>
          </span>
        </div>
        <Details m={m} compact />
      </article>
    </li>
  )
}

function TwoSidedTimeline() {
  return (
    <div className="hidden md:block">
      <div className="mb-4 grid text-xs font-semibold tracking-wide text-muted uppercase" style={{ gridTemplateColumns: gridColumns }}>
        <p style={{ gridColumn: `1 / span ${educationLaneCount}` }} className="flex items-center justify-end gap-2 pr-2">
          Education & teaching <CapIcon />
        </p>
        <p style={{ gridColumn: `${axisColumn + 1} / span ${workLaneCount}` }} className="flex items-center gap-2 pl-2">
          <BriefcaseIcon /> Work
        </p>
      </div>
      <ol
        aria-label="Work and education, most recent first"
        className="grid gap-x-3"
        style={{ gridTemplateColumns: gridColumns, gridTemplateRows: `repeat(${topMonth - bottomMonth + 1}, minmax(0.3rem, auto))` }}
      >
        {/* The axis: a line down the middle column with a label for every year. */}
        <li aria-hidden="true" style={{ gridColumn: axisColumn, gridRow: '1 / -1' }} className="relative flex justify-center">
          <span className="w-0.5 bg-rule" />
        </li>
        {years.map((y) => (
          <li
            key={y}
            aria-hidden="true"
            style={{ gridColumn: axisColumn, gridRow: rowOf(Math.min(y * 12 + 11, topMonth)) }}
            className="relative z-[1] flex justify-center"
          >
            {/* Absolutely placed so the label never stretches its one-month row. */}
            <span className="absolute top-1 rounded-full bg-paper px-1.5 text-xs font-medium text-muted tabular-nums">
              {y}
            </span>
          </li>
        ))}
        {milestones.map((m) => (
          <SpanCard key={`${m.organisation}-${m.role}`} m={m} />
        ))}
      </ol>
    </div>
  )
}

/** Phones: one column, newest first, with the duration on each item. */
function SingleColumnTimeline() {
  return (
    <ol aria-label="Work and education, most recent first" className="relative md:hidden">
      <span aria-hidden="true" className="absolute top-2 bottom-2 left-[17px] w-0.5 bg-rule" />
      {milestones.map((m) => (
        <li key={`${m.organisation}-${m.role}`} className="relative pb-10 pl-14 last:pb-0">
          <TimelineNode kind={m.kind} className="top-0 left-0" />
          <div className="pt-1.5">
            <Meta m={m} />
          </div>
          <div className="mt-3 rounded-xl border border-rule bg-surface p-5">
            <Details m={m} />
          </div>
        </li>
      ))}
    </ol>
  )
}

export function ExperiencePage() {
  return (
    <Container className="pt-12 md:pt-16">
      <header className="mx-auto mb-12 max-w-6xl">
        <h1 className="font-serif text-[clamp(36px,5vw,58px)] leading-[1.05] tracking-[-0.02em]">Experience</h1>
        <p className="mt-3 text-muted">
          <span className="md:hidden">Work and education, most recent first.</span>
          <span className="hidden md:inline">
            Education and teaching on the left, work on the right, most recent at the top. Each card spans the years it lasted.
          </span>
        </p>
      </header>
      <div className="mx-auto max-w-6xl">
        <TwoSidedTimeline />
        <SingleColumnTimeline />
      </div>
    </Container>
  )
}
