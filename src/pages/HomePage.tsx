import { Container } from "../components/Container";
import { site, work } from "../content";
import { milestones } from "../experience";
import { HiveField } from "../components/HiveField";
import {
  clients,
  companyFromUrl,
  featured,
  selectedWork,
  hero,
  principles,
  proof,
  services,
} from "../featured";
import { href } from "../router";

/** Section label in the agency style: a small numbered kicker above a large heading. */
function SectionHead({
  n,
  id,
  title,
}: {
  n: string;
  id: string;
  title: string;
}) {
  return (
    <div className="mb-10 grid gap-2 border-t border-ink pt-5 md:mb-14 md:grid-cols-[12rem_1fr]">
      <p className="hex-outline label grid size-11 place-items-center text-accent tabular-nums">{n}</p>
      <h2
        id={id}
        className="font-display text-[clamp(34px,5vw,64px)] leading-[1] tracking-[-0.04em]"
      >
        {title}
      </h2>
    </div>
  );
}

function Hero() {
  const company = companyFromUrl();
  return (
    <section className="shimmer mb-20 md:mb-28">
      <HiveField />
      <Container className="relative pt-16 pb-20 md:pt-28 md:pb-32">
        <h1 className="max-w-5xl font-display text-[clamp(46px,8vw,116px)] leading-[0.95] tracking-[-0.04em] text-balance">
          {company ? hero.greeting(company) : hero.line}
        </h1>
        <p className="mt-8 max-w-2xl text-[19px] leading-relaxed text-ink/85 md:mt-10 md:text-[21px]">
          {hero.support}
        </p>
        <p className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[17px] font-medium">
          <a
            href="#selected-work"
            onClick={scrollTo("selected-work")}
            className="underline underline-offset-4 hover:text-accent"
          >
            See selected work
          </a>
          <a
            href={`mailto:${site.email}`}
            className="underline underline-offset-4 hover:text-accent"
          >
            Get in touch
          </a>
          <a
            href={href.cv}
            className="underline underline-offset-4 hover:text-accent"
          >
            View or download my CV
          </a>
        </p>
      </Container>
    </section>
  );
}

/** In-page links without touching the hash, which drives routing. */
function scrollTo(id: string) {
  return (e: React.MouseEvent) => {
    e.preventDefault();
    const target = document.getElementById(id);
    target?.scrollIntoView();
    target?.focus({ preventScroll: true });
  };
}

/** One logo per employer, from the Experience timeline (newest first). */
/** Employers left out of the logo row (they stay on the Experience page). */
const HIDDEN_EMPLOYER_LOGOS = new Set(['Enterprise Ireland'])

/** Extra logos for the row (from Wikimedia, in public/logos/). */
const EXTRA_EMPLOYER_LOGOS = [{ name: 'Workday', src: 'logos/workday.svg', after: 'Accenture Song' }]

const employers = milestones
  .filter((m) => m.kind === 'work' && !HIDDEN_EMPLOYER_LOGOS.has(m.organisation))
  .map((m) => ({ name: m.organisation, src: m.logo?.src ?? (m.image?.startsWith('logos/') ? m.image : undefined) }))
  .filter((e, i, all): e is { name: string; src: string } => !!e.src && all.findIndex((x) => x.name === e.name) === i)
  // Logos not on the Experience timeline, placed after a given employer.
  .flatMap((e) => [e, ...EXTRA_EMPLOYER_LOGOS.filter((x) => x.after === e.name)])

function EmployerLogos() {
  return (
    <div className="mt-12 border-t border-rule pt-8">
      <h3 className="label text-muted">Where I have worked</h3>
      {/* Wraps like a grid of fifths (thirds, halves), with a short last row centred. */}
      <ul className="mt-8 flex flex-wrap justify-center gap-y-10">
        {employers.map((e) => (
          <li key={e.name} className="flex h-12 w-1/2 items-center pr-10 sm:w-1/3 lg:w-1/5">
            <img
              src={e.src}
              alt={e.name}
              loading="lazy"
              decoding="async"
              className="max-h-full max-w-[150px] object-contain opacity-80 brightness-0 invert"
            />
          </li>
        ))}
      </ul>
    </div>
  )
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
            <li
              key={p.label}
              className="border-b border-rule py-6 md:border-r md:border-b-0 md:px-6 md:first:pl-0 md:last:border-r-0"
            >
              <p className="font-display text-[26px] leading-tight">
                {p.label}
              </p>
              <p className="mt-2 text-muted">{p.detail}</p>
            </li>
          ))}
        </ul>
        <EmployerLogos />
        <div className="mt-12 border-t border-rule pt-8">
          <h3 className="label text-muted">{clients.label}</h3>
          <ul className="mt-8 grid grid-cols-2 items-center gap-x-10 gap-y-10 sm:grid-cols-3 lg:grid-cols-6">
            {clients.names.map((name) => {
              const logo = clients.logos[name];
              return (
                <li key={name} className="flex h-12 items-center">
                  {logo ? (
                    <img
                      src={logo.src}
                      alt={name}
                      loading="lazy"
                      decoding="async"
                      className={`max-h-full max-w-[140px] object-contain ${logo.colour ? "" : "opacity-80 brightness-0 invert"}`}
                    />
                  ) : (
                    <span className="font-display text-[19px]">{name}</span>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
        <p className="mt-8">
          <a
            href={href.experience}
            className="font-medium underline underline-offset-4 hover:text-accent"
          >
            Full experience
          </a>
        </p>
      </Container>
    </section>
  );
}

function SelectedWork() {
  const items = selectedWork
    .map((slug) => featured.find((f) => f.slug === slug))
    .filter((f) => f !== undefined)
    .map((f) => ({ ...f, study: work.find((w) => w.slug === f.slug) }))
    .filter((f) => f.study);
  return (
    <section aria-labelledby="work-heading" className="pb-20 md:pb-28">
      <Container>
        <div
          id="selected-work"
          tabIndex={-1}
          className="scroll-mt-20 outline-none"
        />
        <SectionHead n="01" id="work-heading" title="Selected work" />
        <ol className="grid gap-x-8 gap-y-14 md:grid-cols-2">
          {items.map(({ study, ...f }) => (
            <li key={f.slug}>
              <a href={href.work(f.slug)} className="group block">
                <div className="aspect-[4/3] overflow-hidden bg-rule/40">
                  {study!.cover && (
                    <img
                      src={study!.cover}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className="size-full object-cover"
                    />
                  )}
                </div>
                <p className="label mt-5 text-muted">
                  {study!.client ?? study!.year ?? ""}
                </p>
                <h3 className="mt-1 font-display text-[clamp(26px,3vw,34px)] leading-tight underline-offset-[5px] group-hover:text-accent group-hover:underline">
                  {f.name}
                </h3>
                <p className="mt-3 text-[17px] leading-relaxed">{f.tension}</p>
                <p className="mt-3 text-[17px] font-medium text-accent">
                  {f.result}
                </p>
              </a>
            </li>
          ))}
        </ol>
        <p className="mt-14">
          <a
            href={href.workIndex}
            className="text-[19px] font-medium underline underline-offset-4 hover:text-accent"
          >
            All {work.length} case studies
          </a>
        </p>
      </Container>
    </section>
  );
}

function Services() {
  return (
    <section aria-labelledby="services-heading" className="pb-20 md:pb-28">
      <Container>
        <SectionHead n="02" id="services-heading" title="What I do" />
        <ul className="grid gap-10 md:grid-cols-3 md:gap-8">
          {services.map((s) => (
            <li key={s.title}>
              <h3 className="font-display text-[26px] leading-tight">
                {s.title}
              </h3>
              <p className="mt-3 text-muted">{s.text}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

function HowIWork() {
  return (
    <section aria-labelledby="how-heading" className="pb-20 md:pb-28">
      <Container>
        <SectionHead n="03" id="how-heading" title="How I work" />
        <ol className="grid gap-10 md:grid-cols-3 md:gap-8">
          {principles.map((p, i) => (
            <li key={p.title}>
              <p className="label text-accent tabular-nums">
                {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-2 font-display text-[26px] leading-tight text-balance">
                {p.title}
              </h3>
              <p className="mt-3 text-muted">{p.text}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

function ContactSection() {
  return (
    <section
      aria-labelledby="contact-heading"
      className="shimmer py-20 md:py-28"
    >
      <HiveField />
      <Container className="relative">
        <h2
          id="contact-heading"
          className="max-w-4xl font-display text-[clamp(36px,5.5vw,72px)] leading-[1.02] tracking-[-0.04em]"
        >
          Hiring for a senior product design role?
        </h2>
        <p className="mt-10 flex flex-wrap gap-x-10 gap-y-4 text-[clamp(20px,2.4vw,28px)]">
          <a
            href={`mailto:${site.email}`}
            className="underline underline-offset-[6px] hover:text-accent"
          >
            {site.email}
          </a>
          <a
            href={site.linkedin}
            target="_blank"
            rel="noreferrer"
            className="underline underline-offset-[6px] hover:text-accent"
          >
            LinkedIn<span className="sr-only"> (opens in a new tab)</span>
          </a>
        </p>
        <p className="mt-16 text-sm text-ink/75 md:mt-24">
          © {new Date().getFullYear()} {site.name}
        </p>
      </Container>
    </section>
  );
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
  );
}
