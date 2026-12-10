import { TimelineNode } from './TimelineNode'
import { work } from '../content'
import { duration, milestones, period, type Milestone } from '../experience'
import { LogoTile } from './LogoTile'
import { href } from '../router'

function CaseStudyLinks({ m }: { m: Milestone }) {
  const related = (m.caseStudies ?? []).map((slug) => work.find((w) => w.slug === slug)).filter((w) => w !== undefined)
  if (related.length === 0) return null
  return (
    <div className="mt-5 border-t border-rule pt-4">
      <p className="label mb-2 text-muted">Case studies</p>
      <ul className="flex flex-wrap gap-2">
        {related.map((w) => (
          <li key={w.slug}>
            <a
              href={href.work(w.slug)}
              className="chip"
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
function EntryImage({ m, size, className }: { m: Milestone; size: 'sm' | 'lg'; className: string }) {
  // `className` sets the position and display (flex or hidden).
  if (m.image) {
    const box = size === 'lg' ? 'size-32' : 'size-14'
    return <img src={m.image} alt="" loading="lazy" decoding="async" className={`${box} ${className} hex-image object-cover`} />
  }
  return <LogoTile logo={m.logo} name={m.organisation} size={size} className={className} />
}

function Entry({ m }: { m: Milestone }) {
  return (
    <li className="relative pb-12 pl-14 last:pb-0 md:pl-16">
      <TimelineNode kind={m.kind} className="top-0 left-0" />
      {/* Wider screens: in the column left of the timeline line. */}
      <EntryImage m={m} size="lg" className="absolute top-0 -left-40 hidden md:flex" />
      <p className="flex flex-wrap items-center gap-x-3 gap-y-1 pt-1.5 text-sm">
        <span>
          <span className="font-semibold">{period(m)}</span>
          {duration(m) && <span className="text-muted"> · {duration(m)}</span>}
        </span>
        <span className="text-muted">{m.kind === 'work' ? 'Work' : 'Education'}</span>
        {m.end === null && (
          <span className="badge">Current</span>
        )}
      </p>
      <div className="card mt-3">
        {/* Phones: no room beside the line, so at the top of the card. */}
        <EntryImage m={m} size="sm" className="mb-4 flex md:hidden" />
        <h2 className="card-title">{m.role}</h2>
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
            className="hex-image mt-5 h-auto w-full bg-white"
          />
        )}
        {m.highlights && (
          <ul className="mt-4 max-w-[40rem] hex-list space-y-2 pl-5">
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

/** Work and education, current roles first. Shown on the About page. */
export function Timeline() {
  return (
    <ol aria-label="Work and education, current roles first" className="relative md:pl-40">
      {/* The timeline's line runs through the centre of the 36px nodes. */}
      <span aria-hidden="true" className="absolute top-2 bottom-2 left-[17px] w-0.5 bg-rule md:left-[calc(10rem+17px)]" />
      {milestones.map((m) => (
        <Entry key={`${m.organisation}-${m.role}`} m={m} />
      ))}
    </ol>
  )
}
