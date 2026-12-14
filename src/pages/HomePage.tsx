import { useEffect, useRef, useState } from "react";
import { Container } from "../components/Container";
import { work } from "../content";
import { milestones } from "../experience";
import { HiveField } from "../components/HiveField";
import {
  clients,
  companyFromUrl,
  featured,
  selectedWork,
  hero,
  proof,
} from "../featured";
import { href } from "../router";
import { Icon } from "../components/Icon";

/**
 * Logos that fade in one after another, in reading order, once their list is in view above
 * the contact bar pinned to the bottom of the window (all of it, or most of the window's
 * height for a list taller than that). With reduced motion they're simply there.
 */
function useFadeIn<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(true);
      return;
    }
    // The window, less the contact bar and a little space above it.
    const bar = document.querySelector('aside[aria-label="Contact"]')?.getBoundingClientRect().height ?? 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        const room = entry.rootBounds?.height ?? window.innerHeight;
        if (entry.intersectionRatio >= 0.95 || entry.intersectionRect.height >= room * 0.6) {
          setShown(true);
          io.disconnect();
        }
      },
      { rootMargin: `0px 0px -${Math.round(bar + 24)}px 0px`, threshold: Array.from({ length: 21 }, (_, i) => i / 20) },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  /** The style for the logo at `index`: hidden and a little low until shown, then each in turn. */
  const fade = (index: number): React.CSSProperties => ({
    opacity: shown ? 1 : 0,
    transform: shown ? "none" : "translateY(10px)",
    transition: "opacity 1000ms ease-out, transform 1000ms ease-out",
    transitionDelay: shown ? `${index * 200}ms` : "0ms",
  });
  return { ref, fade };
}

/** Section heading in the agency style: a rule above a large heading. */
function SectionHead({ id, title }: { id: string; title: string }) {
  return (
    <div className="mb-10 border-t border-ink pt-5 md:mb-14">
      <h2
        id={id}
        className="section-title"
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
        <h1 className="hero-title max-w-5xl">
          {company ? hero.greeting(company) : hero.line}
        </h1>
        <p className="mt-8 max-w-2xl text-[19px] leading-relaxed text-ink/85 md:mt-10 md:text-[21px]">
          {hero.support}
        </p>
        <p className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-5 text-[17px] font-medium">
          <a
            href="#selected-work"
            onClick={scrollTo("selected-work")}
            className="link-more"
          >
            See selected work <span aria-hidden="true">↓</span>
          </a>
          <a
            href={href.cv}
            className="btn-primary"
          >
            <Icon name="description" />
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

/**
 * Optical nudges, as a share of each logo's own height. The logos are centred by their
 * boxes, but a mark above or below a wordmark pulls the wordmark off centre (Accenture's
 * ">" sits above it, Workday's arc above, The Sociable's speech marks below). Measured
 * from where each logo's ink actually sits; negative moves it up.
 */
const OPTICAL_NUDGE: Record<string, number> = {
  // Where I have worked
  'Accenture Song': -22,
  Workday: -6,
  'The Sociable': 12,
  // Selected clients: Dublin City Council's crest sits high, AIB's and Revolut's weight low.
  'Dublin City Council': 6,
  AIB: -5,
  Revolut: -7,
}

/** The nudge as an inline style, for logos that need one. */
const nudge = (name: string) =>
  OPTICAL_NUDGE[name] ? { transform: `translateY(${OPTICAL_NUDGE[name]}%)` } : undefined

/** Where I have worked: its own section, after the skills, one logo per employer. */
function EmployersSection() {
  const { ref, fade } = useFadeIn<HTMLUListElement>();
  return (
    <section aria-labelledby="employers-heading" className="pb-20 md:pb-28">
      <Container>
        <SectionHead id="employers-heading" title="Where I have worked" />
        {/* Wraps like a grid of fifths (thirds, halves), with a short last row centred. */}
        <ul ref={ref} className="flex flex-wrap justify-center gap-y-10 md:gap-y-12">
          {employers.map((e, i) => (
            <li key={e.name} className="flex h-12 w-1/2 items-center pr-6 sm:w-1/3 sm:pr-10 md:h-14 lg:w-1/5" style={fade(i)}>
              <img
                src={e.src}
                alt={e.name}
                loading="lazy"
                decoding="async"
                className="max-h-full max-w-[min(170px,100%)] object-contain opacity-80 brightness-0 invert"
                style={nudge(e.name)}
              />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}

/** Selected clients: its own section after the employers, with the link to the CV. */
function ClientsSection() {
  const { ref, fade } = useFadeIn<HTMLUListElement>();
  return (
    <section aria-labelledby="clients-heading" className="pb-20 md:pb-28">
      <Container>
        <SectionHead id="clients-heading" title="Selected clients" />
        <p className="-mt-6 mb-10 text-muted md:-mt-8 md:mb-12">Through agency work</p>
        {/* One row on wide screens, spaced so the gaps between logos are equal; a grid below that. */}
        <ul ref={ref} className="grid grid-cols-2 items-center gap-x-10 gap-y-10 sm:grid-cols-3 lg:flex lg:justify-between">
          {clients.names.map((name, i) => {
            const logo = clients.logos[name];
            return (
              <li key={name} className={`flex h-12 items-center ${logo?.center ? "justify-center" : ""}`} style={fade(i)}>
                {logo ? (
                  <img
                    src={logo.src}
                    alt={name}
                    loading="lazy"
                    decoding="async"
                    className={`max-h-full max-w-[140px] object-contain ${logo.colour ? "" : "opacity-80 brightness-0 invert"}`}
                    style={nudge(name)}
                  />
                ) : (
                  <span className="font-display text-[19px]">{name}</span>
                )}
              </li>
            );
          })}
        </ul>
        <p className="mt-12">
          <a href={href.cv} className="link-more">
            Full experience <span aria-hidden="true">→</span>
          </a>
        </p>
      </Container>
    </section>
  )
}

function ProofSection() {
  return (
    <section aria-labelledby="proof-heading" className="pb-20 md:pb-28">
      <Container>
        <h2 id="proof-heading" className="sr-only">
          Skills and experience
        </h2>
        {/* A photo of Piers at work, then the skillset stacked beside it as ruled rows. */}
        <div className="grid gap-10 md:grid-cols-[2fr_3fr] md:items-stretch md:gap-12 lg:gap-16">
          <div className="hex-image aspect-[4/5] overflow-hidden bg-rule/50 md:aspect-auto">
            <img
              src="photos/piers-in-conversation.webp"
              alt="Piers Scott in conversation with a colleague"
              loading="lazy"
              decoding="async"
              className="size-full object-cover object-[70%_30%]"
            />
          </div>
          <ul className="flex flex-col justify-center">
            {proof.map((p) => (
              <li key={p.label} className="border-b border-rule py-6 first:pt-0 last:border-b-0 last:pb-0 md:py-8">
                <p className="font-display text-[26px] leading-tight">{p.label}</p>
                <p className="mt-2 text-muted">{p.detail}</p>
                <a href={href.workTagged(p.label)} className="link-more mt-3 inline-block">
                  See {p.label.toLowerCase()} work <span aria-hidden="true">→</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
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
        <SectionHead id="work-heading" title="Selected work" />
        <ol className="grid gap-x-8 gap-y-14 md:grid-cols-2">
          {items.map(({ study, ...f }) => (
            <li key={f.slug}>
              <a href={href.work(f.slug)} className="group block">
                <div className="hex-image aspect-[4/3] overflow-hidden bg-rule/50">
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
                <h3 className="mt-1 font-display text-[clamp(26px,3vw,34px)] leading-tight card-link-title">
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
            className="link-more"
          >
            All {work.length} case studies <span aria-hidden="true">→</span>
          </a>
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
      <EmployersSection />
      <ClientsSection />
      <SelectedWork />
    </>
  );
}
