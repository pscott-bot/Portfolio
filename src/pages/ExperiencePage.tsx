import { Container } from '../components/Container'
import { TimelineNode } from '../components/TimelineNode'
import { work } from '../content'
import { duration, initials, milestones, period, type Milestone } from '../experience'
import { href } from '../router'

function CaseStudyLinks({ m }: { m: Milestone }) {
  const related = (m.caseStudies ?? []).map((slug) => work.find((w) => w.slug === slug)).filter((w) => w !== undefined)
  if (related.length === 0) return null
  return (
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
  )
}

/** A photo from the site, else the organisation's logo, else its initials. */
function EntryImage({ m, className }: { m: Milestone; className: string }) {
  // `className` sets the size, position and display (flex or hidden).
  const box = `rounded-lg ${className}`
  if (m.image) {
    return <img src={m.image} alt="" loading="lazy" decoding="async" className={`${box} object-cover`} />
  }
  if (m.logo) {
    return (
      <img
        src={m.logo.src}
        alt=""
        loading="lazy"
        decoding="async"
        className={`${box} border border-rule object-contain p-2 md:p-4 ${m.logo.dark ? 'bg-ink' : 'bg-white'}`}
      />
    )
  }
  return (
    <div
      aria-hidden="true"
      className={`${box} items-center justify-center bg-accent-soft font-serif text-[20px] text-accent md:text-[30px]`}
    >
      {initials(m)}
    </div>
  )
}

function Entry({ m }: { m: Milestone }) {
  return (
    <li className="relative pb-12 pl-14 last:pb-0 md:pl-16">
      <TimelineNode kind={m.kind} className="top-0 left-0" />
      {/* Wider screens: in the column left of the timeline line. */}
      <EntryImage m={m} className="absolute top-0 -left-40 hidden size-32 md:flex" />
      <p className="flex flex-wrap items-center gap-x-3 gap-y-1 pt-1.5 text-sm">
        <span>
          <span className="font-semibold">{period(m)}</span>
          {duration(m) && <span className="text-muted"> · {duration(m)}</span>}
        </span>
        <span className="text-muted">{m.kind === 'work' ? 'Work' : 'Education'}</span>
        {m.end === null && (
          <span className="rounded-full bg-accent-soft px-2 py-0.5 text-xs font-medium text-accent">Current</span>
        )}
      </p>
      <div className="mt-3 rounded-xl border border-rule bg-surface p-5 md:p-6">
        {/* Phones: no room beside the line, so at the top of the card. */}
        <EntryImage m={m} className="mb-4 flex size-16 md:hidden" />
        <h2 className="font-serif text-[26px] leading-tight">{m.role}</h2>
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
        <p className="mt-4 max-w-[40rem]">{m.summary}</p>
        {m.figure && (
          <img
            src={m.figure.src}
            alt={m.figure.alt}
            loading="lazy"
            decoding="async"
            className="mt-5 h-auto w-full rounded-lg border border-rule bg-white"
          />
        )}
        {m.highlights && (
          <ul className="mt-4 max-w-[40rem] list-disc space-y-1.5 pl-5 text-[16px] marker:text-muted">
            {m.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        )}
        <CaseStudyLinks m={m} />
      </div>
    </li>
  )
}

export function ExperiencePage() {
  return (
    <Container className="pt-12 md:pt-16">
      <div className="mx-auto max-w-4xl">
        <header className="mb-12">
          <h1 className="font-serif text-[clamp(36px,5vw,58px)] leading-[1.05] tracking-[-0.02em]">Experience</h1>
          <p className="mt-3 text-muted">Work and education, starting with current roles.</p>
        </header>
        <ol aria-label="Work and education, current roles first" className="relative md:pl-40">
          {/* The timeline's line runs through the centre of the 36px nodes. */}
          <span aria-hidden="true" className="absolute top-2 bottom-2 left-[17px] w-0.5 bg-rule md:left-[calc(10rem+17px)]" />
          {milestones.map((m) => (
            <Entry key={`${m.organisation}-${m.role}`} m={m} />
          ))}
        </ol>
      </div>
    </Container>
  )
}
