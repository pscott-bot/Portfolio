import { Toggle } from '@base-ui/react/toggle'
import { ToggleGroup } from '@base-ui/react/toggle-group'
import { useState } from 'react'
import { Container } from '../components/Container'
import { work } from '../content'
import { milestones, period, type Milestone } from '../experience'
import { href } from '../router'

type Filter = 'all' | Milestone['kind']

const filters: { value: Filter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'work', label: 'Work' },
  { value: 'education', label: 'Education' },
]

function BriefcaseIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18" />
    </svg>
  )
}

function CapIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="m2 9 10-5 10 5-10 5L2 9Z" />
      <path d="M6 11v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5M22 9v6" />
    </svg>
  )
}

function Node({ kind }: { kind: Milestone['kind'] }) {
  const isWork = kind === 'work'
  return (
    <span
      aria-hidden="true"
      className={`absolute top-0 left-0 grid size-9 place-items-center rounded-full ring-4 ring-paper ${
        isWork ? 'bg-accent text-white' : 'border-2 border-accent bg-surface text-accent'
      }`}
    >
      {isWork ? <BriefcaseIcon /> : <CapIcon />}
    </span>
  )
}

function Entry({ m }: { m: Milestone }) {
  const related = (m.caseStudies ?? []).map((slug) => work.find((w) => w.slug === slug)).filter((w) => w !== undefined)
  return (
    <li className="relative pb-12 pl-14 last:pb-0 md:pl-16">
      <Node kind={m.kind} />
      <p className="flex flex-wrap items-center gap-x-3 gap-y-1 pt-1.5 text-sm">
        <span className="font-semibold">{period(m)}</span>
        <span className="text-muted">{m.kind === 'work' ? 'Work' : 'Education'}</span>
        {m.end === null && (
          <span className="rounded-full bg-accent-soft px-2 py-0.5 text-xs font-medium text-accent">Current</span>
        )}
      </p>
      <div className="mt-3 rounded-xl border border-rule bg-surface p-5 md:p-6">
        <h2 className="font-serif text-[26px] leading-tight">{m.role}</h2>
        <p className="mt-1 font-medium">
          {m.organisation}
          {m.location && <span className="font-normal text-muted"> · {m.location}</span>}
        </p>
        {m.detail && <p className="mt-1 text-sm text-muted">{m.detail}</p>}
        <p className="mt-4 max-w-[40rem]">{m.summary}</p>
        {m.highlights && (
          <ul className="mt-4 max-w-[40rem] list-disc space-y-1.5 pl-5 text-[16px] marker:text-muted">
            {m.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        )}
        {related.length > 0 && (
          <div className="mt-5 border-t border-rule pt-4">
            <p className="mb-2 text-xs font-semibold tracking-wide text-muted uppercase">Case studies</p>
            <ul className="flex flex-wrap gap-2">
              {related.map((w) => (
                <li key={w.slug}>
                  <a
                    href={href.work(w.slug)}
                    className="inline-block rounded-full border border-rule px-3 py-1 text-sm hover:border-accent hover:text-accent"
                  >
                    {w.client ?? w.headline}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </li>
  )
}

export function ExperiencePage() {
  const [filter, setFilter] = useState<Filter>('all')
  const shown = filter === 'all' ? milestones : milestones.filter((m) => m.kind === filter)

  return (
    <Container className="pt-12 md:pt-16">
      <div className="mx-auto max-w-3xl">
        <header className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <h1 className="font-serif text-[clamp(36px,5vw,58px)] leading-[1.05] tracking-[-0.02em]">Experience</h1>
            <p className="mt-3 text-muted">Work and education, most recent first.</p>
          </div>
          <ToggleGroup
            aria-label="Show"
            value={[filter]}
            onValueChange={(value) => setFilter((value[0] as Filter | undefined) ?? 'all')}
            className="flex gap-2"
          >
            {filters.map((f) => (
              <Toggle
                key={f.value}
                value={f.value}
                className="rounded-full border border-rule px-3.5 py-1.5 text-sm font-medium transition-colors hover:border-ink data-pressed:border-ink data-pressed:bg-ink data-pressed:text-paper"
              >
                {f.label}
              </Toggle>
            ))}
          </ToggleGroup>
        </header>

        <ol className="relative">
          {/* The timeline's line runs through the centre of the 36px nodes. */}
          <span aria-hidden="true" className="absolute top-2 bottom-2 left-[17px] w-0.5 bg-rule" />
          {shown.map((m) => (
            <Entry key={`${m.organisation}-${m.role}`} m={m} />
          ))}
        </ol>
      </div>
    </Container>
  )
}
