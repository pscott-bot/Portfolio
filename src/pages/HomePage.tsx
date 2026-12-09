import { Container } from '../components/Container'
import { Todo } from '../components/Todo'
import { site, work } from '../content'
import { clients, featured, hero, principles, proof, services } from '../featured'
import { href } from '../router'

/** Section label in the agency style: a small numbered kicker above a large heading. */
function SectionHead({ n, id, title }: { n: string; id: string; title: string }) {
  return (
    <div className="mb-10 grid gap-2 border-t border-ink pt-5 md:mb-14 md:grid-cols-[12rem_1fr]">
      <p className="text-sm font-medium text-muted tabular-nums">{n}</p>
      <h2 id={id} className="font-serif text-[clamp(32px,4.5vw,52px)] leading-[1.05] tracking-[-0.015em]">
        {title}
      </h2>
    </div>
  )
}

function Hero() {
  return (
    <Container className="pt-16 pb-20 md:pt-28 md:pb-32">
      <h1 className="max-w-5xl font-serif text-[clamp(44px,7.5vw,104px)] leading-[0.98] tracking-[-0.03em] text-balance">
        {hero.line}
      </h1>
      <p className="mt-8 max-w-2xl text-[19px] leading-relaxed text-muted md:mt-10 md:text-[21px]">{hero.support}</p>
      <p className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[17px] font-medium">
        <a href="#selected-work" onClick={scrollTo('selected-work')} className="underline underline-offset-4 hover:text-accent">
          See selected work
        </a>
        <a href={`mailto:${site.email}`} className="underline underline-offset-4 hover:text-accent">
          Get in touch
        </a>
      </p>
    </Container>
  )
}

/** In-page links without touching the hash, which drives routing. */
function scrollTo(id: string) {
  return (e: React.MouseEvent) => {
    e.preventDefault()
    const target = document.getElementById(id)
    target?.scrollIntoView()
    target?.focus({ preventScroll: true })
  }
}

function ProofSection() {
  return (
    <section aria-labelledby="proof-heading" className="pb-20 md:pb-28">
      <Container>
        <h2 id="proof-heading" className="sr-only">
          Experience at a glance
        </h2>
        <ul className="grid border-t border-rule md:grid-cols-3">
          {proof.map((p) => (
            <li key={p.label} className="border-b border-rule py-6 md:border-r md:border-b-0 md:px-6 md:first:pl-0 md:last:border-r-0">
              <p className="font-serif text-[26px] leading-tight">{p.label}</p>
              <p className="mt-2 text-muted">{p.detail}</p>
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-col gap-3 md:flex-row md:items-baseline md:gap-8">
          <p className="shrink-0 text-sm font-medium text-muted">{clients.label}</p>
          <p className="text-[19px] leading-relaxed">{clients.names.join(' · ')}</p>
        </div>
        <Todo className="mt-4">{clients.todo} Say it was agency work.</Todo>
        <p className="mt-8">
          <a href={href.experience} className="font-medium underline underline-offset-4 hover:text-accent">
            Full experience
          </a>
        </p>
      </Container>
    </section>
  )
}

function SelectedWork() {
  const items = featured.map((f) => ({ ...f, study: work.find((w) => w.slug === f.slug) })).filter((f) => f.study)
  return (
    <section aria-labelledby="work-heading" className="pb-20 md:pb-28">
      <Container>
        <div id="selected-work" tabIndex={-1} className="scroll-mt-20 outline-none" />
        <SectionHead n="01" id="work-heading" title="Selected work" />
        <ol className="grid gap-x-8 gap-y-14 md:grid-cols-2">
          {items.map(({ study, ...f }) => (
            <li key={f.slug}>
              <a href={href.work(f.slug)} className="group block">
                <div className="aspect-[4/3] overflow-hidden rounded-lg bg-rule/40">
                  {study!.cover && (
                    <img
                      src={study!.cover}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className="size-full object-cover transition duration-500 group-hover:scale-[1.02]"
                    />
                  )}
                </div>
                <p className="mt-5 text-sm font-medium text-muted">{study!.client ?? study!.year ?? ''}</p>
                <h3 className="mt-1 font-serif text-[clamp(26px,3vw,34px)] leading-tight group-hover:text-accent">
                  {f.name}
                </h3>
                <p className="mt-3 text-[17px] leading-relaxed">{f.tension}</p>
                <p className="mt-3 border-l-2 border-accent pl-3 text-[17px] font-medium">{f.result}</p>
              </a>
              {f.todo && <Todo className="mt-3">{f.todo}</Todo>}
            </li>
          ))}
        </ol>
        <p className="mt-14">
          <a href={href.workIndex} className="text-[19px] font-medium underline underline-offset-4 hover:text-accent">
            All {work.length} case studies
          </a>
        </p>
      </Container>
    </section>
  )
}

function Services() {
  return (
    <section aria-labelledby="services-heading" className="pb-20 md:pb-28">
      <Container>
        <SectionHead n="02" id="services-heading" title="What I do" />
        <ul className="grid gap-10 md:grid-cols-3 md:gap-8">
          {services.map((s) => (
            <li key={s.title}>
              <h3 className="font-serif text-[26px] leading-tight">{s.title}</h3>
              <p className="mt-3 text-muted">{s.text}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}

function HowIWork() {
  return (
    <section aria-labelledby="how-heading" className="pb-20 md:pb-28">
      <Container>
        <SectionHead n="03" id="how-heading" title="How I work" />
        <ol className="grid gap-10 md:grid-cols-3 md:gap-8">
          {principles.map((p, i) => (
            <li key={p.title}>
              <p className="text-sm font-medium text-accent tabular-nums">{String(i + 1).padStart(2, '0')}</p>
              <h3 className="mt-2 font-serif text-[26px] leading-tight text-balance">{p.title}</h3>
              <p className="mt-3 text-muted">{p.text}</p>
              {p.todo && <Todo className="mt-3">{p.todo}</Todo>}
            </li>
          ))}
        </ol>
      </Container>
    </section>
  )
}

function ContactSection() {
  return (
    <section aria-labelledby="contact-heading" className="bg-ink py-20 text-paper md:py-28">
      <Container>
        <h2 id="contact-heading" className="max-w-4xl font-serif text-[clamp(36px,5.5vw,72px)] leading-[1.02] tracking-[-0.02em]">
          Hiring for a senior product design role?
        </h2>
        <p className="mt-10 flex flex-wrap gap-x-10 gap-y-4 text-[clamp(20px,2.4vw,28px)]">
          <a href={`mailto:${site.email}`} className="underline underline-offset-[6px] hover:text-accent-soft">
            {site.email}
          </a>
          <a href={site.linkedin} target="_blank" rel="noreferrer" className="underline underline-offset-[6px] hover:text-accent-soft">
            LinkedIn<span className="sr-only"> (opens in a new tab)</span>
          </a>
        </p>
      </Container>
    </section>
  )
}

export function HomePage() {
  return (
    <>
      <Hero />
      <ProofSection />
      <SelectedWork />
      <Services />
      <HowIWork />
      <ContactSection />
    </>
  )
}
