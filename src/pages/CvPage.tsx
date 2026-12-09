import { Container } from '../components/Container'
import { site } from '../content'
import { cv, CV_PDF, type CvCourse } from '../cv'
import { Icon } from '../components/Icon'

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
    <div className="mt-6 break-inside-avoid">
      <h3 className="font-display text-xl leading-snug">{c.title}</h3>
      <p className="label mt-1 text-muted">
        {c.detail ? `${c.detail}, ` : ''}
        {c.years}
      </p>
      <p className="mt-2 text-muted">{c.text}</p>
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
            <h1 className="font-display text-[clamp(40px,6vw,64px)] leading-none tracking-[-0.04em] print:text-[40px]">
              {cv.name}
            </h1>
            <p className="mt-3 font-display text-xl text-muted">{cv.title}</p>
          </div>
          <a
            href={CV_PDF}
            download="Piers Scott - Product Designer - CV.pdf"
            className="hex-button hex-button-outline label inline-flex items-center gap-2 self-start py-3 transition-colors sm:self-auto print:hidden"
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
            <a href={cv.portfolio} className="underline underline-offset-4 hover:text-accent">
              {cv.portfolio.replace(/^https:\/\//, '').replace(/\/$/, '')}
            </a>
          </dd>
          <dt className="text-muted">Email</dt>
          <dd>
            <a href={`mailto:${site.email}`} className="underline underline-offset-4 hover:text-accent">
              {site.email}
            </a>
          </dd>
          <dt className="text-muted">LinkedIn</dt>
          <dd>
            <a href={site.linkedin} className="underline underline-offset-4 hover:text-accent">
              {site.linkedin.replace(/^https:\/\/www\./, '').replace(/\/$/, '')}
            </a>
          </dd>
        </dl>

        <Section title="Experience">
          {cv.career.map((r) => (
            <div key={r.organisation} className="mt-8">
              <h3 className="font-display text-2xl leading-snug">
                {r.organisation}, {r.role}
              </h3>
              <p className="label mt-1 text-muted">{r.years}</p>
              {r.intro.map((t) => (
                <p key={t} className="mt-3 text-muted">
                  {t}
                </p>
              ))}
              <ul className="hex-list mt-4 space-y-3">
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
