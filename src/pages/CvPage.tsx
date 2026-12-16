import { useId, useState } from 'react'
import { Container } from '../components/Container'
import { milestones } from '../experience'
import { site } from '../content'
import { cv, CV_PDF, earlierRoles, education, type CvCourse, type CvLogo } from '../cv'
import { Icon } from '../components/Icon'
import { LogoTile } from '../components/LogoTile'
import { TimelineNode } from '../components/TimelineNode'

/**
 * Entries as a timeline, in the same structure as the Experience timeline: a line with a
 * node per entry, the logo in a column left of the line, the dates above each card. On
 * phones the logo moves to the top of the card. The PDF leaves out the line, nodes, logos
 * and the dates above the card (each card carries its own dates in print).
 */
function CvTimeline({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <ol aria-label={label} className="relative mt-8 md:pl-40 print:mt-0 print:pl-0">
      <span
        aria-hidden="true"
        className="absolute top-2 bottom-2 left-[17px] w-0.5 bg-rule md:left-[calc(10rem+17px)] print:hidden"
      />
      {children}
    </ol>
  )
}

function CvEntry({
  kind,
  logo,
  name,
  years,
  printGap,
  tag,
  children,
}: {
  kind: 'work' | 'education'
  /** Shown in place of the Work/Education label above the card. */
  tag?: React.ReactNode
  logo?: CvLogo
  name: string
  years: string
  /** The space above the entry in the PDF (and, for short entries, keeping it on one page), as before the timeline. */
  printGap: string
  children: React.ReactNode
}) {
  return (
    <li className={`relative pb-12 pl-14 last:pb-0 md:pl-16 print:p-0 ${printGap}`}>
      <TimelineNode kind={kind} className="top-0 left-0 print:hidden" />
      <LogoTile logo={logo} name={name} size="lg" className="absolute top-0 -left-40 hidden md:flex print:hidden" />
      <p className="flex flex-wrap items-center gap-x-3 gap-y-1 pt-1.5 text-sm print:hidden">
        <span className="font-semibold">{years.charAt(0).toUpperCase() + years.slice(1)}</span>
        {tag ?? <span className="text-muted">{kind === 'work' ? 'Work' : 'Education'}</span>}
        {/to present$/.test(years) && <span className="badge">Current</span>}
      </p>
      <div className="card mt-3 print:mt-0">
        <LogoTile logo={logo} name={name} className="mb-4 flex md:hidden print:hidden" />
        {children}
      </div>
    </li>
  )
}

function Section({ title, action, children }: { title: string; action?: React.ReactNode; children: React.ReactNode }) {
  return (
    <section className="mt-14 border-t border-rule pt-10 print:mt-8 print:pt-6">
      {/* The title, with an action (Download PDF) on the right of the same row. */}
      <div className="flex items-center justify-between gap-4">
        <h2 className="label text-accent">{title}</h2>
        {action}
      </div>
      {children}
    </section>
  )
}

const COURSE_TYPE = { academic: 'Academic', training: 'Training' } as const

/** Academic in the accent badge, training outlined, so the two read apart at a glance. */
function CourseType({ type }: { type: CvCourse['type'] }) {
  return (
    <span className={type === 'academic' ? 'badge' : 'badge bg-transparent! text-muted! ring-1 ring-rule ring-inset'}>
      {COURSE_TYPE[type]}
    </span>
  )
}

function Course({ c }: { c: CvCourse }) {
  return (
    <CvEntry
      kind="education"
      logo={c.logo}
      name={c.title.split(',')[0]!}
      years={c.years}
      tag={<CourseType type={c.type} />}
      printGap="print:mt-6 break-inside-avoid"
    >
      <h3 className="card-title print:text-xl">{c.title}</h3>
      {/* The grade on screen (the dates are above the card); grade and dates in the PDF. */}
      {c.detail && <p className="label mt-1 text-muted print:hidden">{c.detail}</p>}
      <p className="label mt-1 hidden text-muted print:block">
        {COURSE_TYPE[c.type]}, {c.detail ? `${c.detail}, ` : ''}
        {c.years}
      </p>
      {/* Fuller text on the page where there is some; the PDF keeps the short version. */}
      <p className={`mt-3 text-muted print:mt-2 ${c.more ? 'hidden print:block' : ''}`}>{c.text}</p>
      {c.more && (
        <div className="print:hidden">
          {c.more.intro.map((t) => (
            <p key={t} className="mt-3 text-muted">
              {t}
            </p>
          ))}
          <ul className="hex-list mt-4 space-y-2 pl-5">
            {c.more.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        </div>
      )}
    </CvEntry>
  )
}

/**
 * Work from before Each & Other, newest first: the roles and dates from the Experience
 * history, the text from LinkedIn (src/cv.ts). On the page only, behind Show more; the PDF
 * leaves it out.
 */
const EACH_AND_OTHER_START = milestones.find((m) => m.organisation === 'Each & Other')?.start ?? '2013-08'
const earlier = milestones
  .filter((m) => m.kind === 'work' && m.start < EACH_AND_OTHER_START)
  .sort((a, b) => b.start.localeCompare(a.start))

function EarlierWork() {
  const [open, setOpen] = useState(false)
  const id = useId()
  return (
    <>
      <li className="relative pb-12 pl-14 last:pb-0 md:pl-16 print:hidden">
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen(!open)}
          className="btn-secondary"
        >
          {open ? 'Show less' : 'Show more'}
          <span className="sr-only"> earlier roles</span>
          <span aria-hidden="true" className={`transition-transform ${open ? 'rotate-180' : ''}`}>
            ↓
          </span>
        </button>
      </li>
      {open && (
        <li id={id} className="print:hidden">
          <ol aria-label="Earlier roles">
            {earlier.map((m) => (
              <CvEntry
                key={m.organisation}
                kind="work"
                logo={m.logo}
                name={m.organisation}
                years={`${m.start.slice(0, 4)} to ${m.end?.slice(0, 4) ?? 'present'}`}
                printGap=""
              >
                <h3 className="card-title">
                  {m.organisation}, {m.role}
                </h3>
                {(earlierRoles[m.organisation]?.intro ?? [m.summary]).map((t) => (
                  <p key={t} className="mt-3 text-muted">
                    {t}
                  </p>
                ))}
                {earlierRoles[m.organisation] && (
                  <ul className="hex-list mt-4 space-y-2 pl-5">
                    {earlierRoles[m.organisation]!.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                )}
              </CvEntry>
            ))}
          </ol>
        </li>
      )}
    </>
  )
}

/** The CV as a page, with the PDF to download. The PDF is printed from this page. */
export function CvPage() {
  return (
    <Container className="cv pt-12 pb-20 md:pt-16 print:p-0">
      {/* Wide enough for the timeline's logo column; the PDF keeps its narrower measure. */}
      <div className="mx-auto max-w-4xl print:max-w-[46rem]">
        <div>
          <h1 className="page-title print:text-[40px] print:leading-none">
            {cv.name}
          </h1>
          <p className="mt-3 font-display text-xl text-muted">{cv.title}</p>
        </div>

        <p className="mt-8 text-lg leading-relaxed">{cv.summary}</p>
        <dl className="mt-6 grid grid-cols-[6rem_1fr] gap-y-1 text-[15px]">
          <dt className="text-muted">Location</dt>
          <dd>{cv.location}</dd>
          <dt className="text-muted">Portfolio</dt>
          <dd>
            <a href={cv.portfolio} className="link">
              {cv.portfolio.replace(/^https:\/\//, '').replace(/\/$/, '')}
            </a>
          </dd>
          <dt className="text-muted">Email</dt>
          <dd>
            <a href={`mailto:${site.email}`} className="link">
              {site.email}
            </a>
          </dd>
          <dt className="text-muted">LinkedIn</dt>
          <dd>
            <a href={site.linkedin} className="link">
              {site.linkedin.replace(/^https:\/\/www\./, '').replace(/\/$/, '')}
            </a>
          </dd>
        </dl>

        <Section
          title="Experience"
          action={
            // The page's main action, filled, on the Experience row. Not in the PDF.
            <a href={CV_PDF} download="Piers Scott - Product Designer - CV.pdf" className="btn-primary print:hidden">
              <Icon name="picture_as_pdf" />
              Download PDF
            </a>
          }
        >
          <CvTimeline label="Experience, current role first">
          {cv.career.map((r) => (
            <CvEntry key={r.organisation} kind="work" logo={r.logo} name={r.organisation} years={r.years} printGap="print:mt-8">
              <h3 className="card-title print:text-2xl">
                {r.organisation}, {r.role}
              </h3>
              <p className="label mt-1 hidden text-muted print:block">{r.years}</p>
              {r.intro.map((t) => (
                <p key={t} className="mt-3 text-muted">
                  {t}
                </p>
              ))}
              <ul className="hex-list mt-4 space-y-2 pl-5 print:space-y-3 print:pl-0">
                {r.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </CvEntry>
          ))}
          <EarlierWork />
          </CvTimeline>
        </Section>

        <Section title="Education & training">
          <CvTimeline label="Education and training, most recent first">
            {education.map((c) => (
              <Course key={c.title} c={c} />
            ))}
          </CvTimeline>
        </Section>

        <Section title="Skills">
          <ul className="hex-list mt-6 space-y-3">
            {cv.skills.map((s) => (
              <li key={s.name}>
                <strong className="font-semibold">{s.name}:</strong> <span className="text-muted">{s.items}</span>
              </li>
            ))}
          </ul>
        </Section>
      </div>
    </Container>
  )
}
