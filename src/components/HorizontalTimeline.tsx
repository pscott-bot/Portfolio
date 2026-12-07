import { duration, milestones, period } from '../experience'
import { href } from '../router'
import { TimelineNode } from './TimelineNode'

/**
 * Compact, horizontally scrolling version of the Experience timeline, current roles first.
 * A line runs along the top through each node; details sit under each node.
 */
export function HorizontalTimeline() {
  return (
    <section aria-labelledby="timeline-heading">
      <div className="mb-6 flex items-baseline justify-between gap-4">
        <h2 id="timeline-heading" className="font-serif text-[30px] leading-tight">
          Experience
        </h2>
        <a href={href.experience} className="text-sm font-medium text-accent hover:underline">
          Full timeline →
        </a>
      </div>
      <div className="relative">
        <ol
          tabIndex={0}
          aria-label="Work and education, current roles first. Scroll sideways for more."
          className="flex snap-x snap-mandatory overflow-x-auto pb-4 [scrollbar-width:thin]"
        >
          {milestones.map((m, i) => (
            <li key={`${m.organisation}-${m.role}`} className="relative w-56 shrink-0 snap-start pt-14 pr-6">
              {/* Each item draws its stretch of the line, so the line spans the whole scroll width. */}
              <span
                aria-hidden="true"
                className={`absolute top-[17px] left-0 h-0.5 bg-rule ${i === milestones.length - 1 ? 'w-9' : 'right-0'}`}
              />
              <TimelineNode kind={m.kind} className="top-0 left-0" />
              <p className="text-sm font-semibold">
                {period(m)}
                <span className="block font-normal text-muted">{duration(m) ?? '\u00a0'}</span>
                <span className="sr-only">, {m.kind === 'work' ? 'work' : 'education'}</span>
              </p>
              <p className="mt-1 font-serif text-[19px] leading-snug">{m.role}</p>
              <p className="mt-1 text-sm text-muted">{m.organisation}</p>
            </li>
          ))}
        </ol>
        {/* Fades the right edge to hint that the row scrolls. */}
        <div aria-hidden="true" className="pointer-events-none absolute top-0 right-0 bottom-4 w-16 bg-linear-to-l from-paper" />
      </div>
    </section>
  )
}
