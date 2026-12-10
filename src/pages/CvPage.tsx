import { Container } from '../components/Container'
import { site } from '../content'
import { cv, CV_PDF, type CvCourse, type CvLogo } from '../cv'
import { Icon } from '../components/Icon'
import { LogoTile } from '../components/LogoTile'

/**
 * The organisation's logo (or initials): in the margin left of the card where there's room,
 * else at the top of the card. Screen only: left out of the PDF.
 */
function Logo({ logo, name }: { logo?: CvLogo; name: string }) {
  return (
    <>
      <LogoTile logo={logo} name={name} className="absolute top-0 -left-20 hidden lg:flex print:hidden" />
      <LogoTile logo={logo} name={name} className="mb-4 flex lg:hidden print:hidden" />
    </>
  )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-14 border-t border-rule pt-10 print:mt-8 print:pt-6">
      <h2 className="label text-accent">{title}</h2>
      {children}
    </section>
  )
}

function Course({ c }: { c: CvCourse }) {
  return (
    <div className="card relative mt-6 break-inside-avoid print:static">
      <Logo logo={c.logo} name={c.title.split(',')[0]!} />
      <h3 className="card-title print:text-xl">{c.title}</h3>
      <p className="label mt-1 text-muted">
        {c.detail ? `${c.detail}, ` : ''}
        {c.years}
      </p>
      <p className="mt-3 text-muted print:mt-2">{c.text}</p>
    </div>
  )
}

/** The CV as a page, with the PDF to download. The PDF is printed from this page. */
export function CvPage() {
  return (
    <Container className="cv pt-12 pb-20 md:pt-16 print:p-0">
      <div className="mx-auto max-w-[46rem]">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="page-title print:text-[40px] print:leading-none">
              {cv.name}
            </h1>
            <p className="mt-3 font-display text-xl text-muted">{cv.title}</p>
          </div>
          <a
            href={CV_PDF}
            download="Piers Scott - Product Designer - CV.pdf"
            className="btn-secondary self-start sm:self-auto print:hidden"
          >
            <Icon name="picture_as_pdf" />
            Download PDF
          </a>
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

        <Section title="Experience">
          {cv.career.map((r) => (
            <div key={r.organisation} className="card relative mt-8 print:static">
              <Logo logo={r.logo} name={r.organisation} />
              <h3 className="card-title print:text-2xl">
                {r.organisation}, {r.role}
              </h3>
              <p className="label mt-1 text-muted">{r.years}</p>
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
            </div>
          ))}
        </Section>

        <Section title="Academic education">
          {cv.academic.map((c) => (
            <Course key={c.title} c={c} />
          ))}
        </Section>

        <Section title="Recent professional education">
          {cv.professional.map((c) => (
            <Course key={c.title} c={c} />
          ))}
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
