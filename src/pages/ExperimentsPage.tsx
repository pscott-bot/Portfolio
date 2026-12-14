import { Container } from '../components/Container'
import { experiments, type Experiment } from '../experiments'
import { href } from '../router'

/** Where the card's picture goes: the experiment itself, else its write-up. */
const mainLink = (e: Experiment) =>
  e.url ? { href: e.url, target: '_blank', rel: 'noreferrer' } : e.writeUp ? { href: href.work(e.writeUp) } : undefined

/** AI experiments: small things built to try out a tool or an idea, to play, read about or see the code of. */
export function ExperimentsPage() {
  return (
    <Container className="pt-12 pb-20 md:pt-16">
      <h1 className="page-title">AI experiments</h1>
      <p className="mt-6 max-w-3xl text-[clamp(20px,2.2vw,26px)] leading-snug">
        Things I’ve built with AI, to try out new tools and ideas.
      </p>

      <ul className="mt-14 grid gap-8 md:grid-cols-2">
        {experiments.map((e) => (
          <li key={e.name} className="card flex flex-col p-0! md:p-0!">
            <a {...mainLink(e)} className="group block">
              <img
                src={e.image}
                alt={`${e.name} screenshot`}
                loading="lazy"
                className="aspect-[8/5] w-full border-b border-rule bg-[#1d1f1d] object-contain transition-opacity group-hover:opacity-85"
              />
            </a>
            <div className="flex flex-1 flex-col p-6 md:p-8">
              <p className="label text-muted">{e.year}</p>
              <h2 className="card-title mt-2">{e.name}</h2>
              <p className="mt-3 text-[17px] leading-relaxed text-muted">{e.description}</p>
              <ul className="mt-5 flex flex-wrap gap-2" aria-label="Built with">
                {e.tags.map((t) => (
                  <li key={t} className="rounded-full border border-rule px-3 py-1 text-sm">
                    {t}
                  </li>
                ))}
              </ul>
              <div className="mt-auto flex flex-wrap gap-x-6 gap-y-3 pt-8">
                {e.url && (
                  <a href={e.url} target="_blank" rel="noreferrer" className="btn-primary">
                    Play <span aria-hidden="true">↗</span>
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                )}
                {e.writeUp && (
                  <a href={href.work(e.writeUp)} className="btn-primary">
                    Read the write-up <span aria-hidden="true">→</span>
                  </a>
                )}
                {e.repo && (
                  <a href={e.repo} target="_blank" rel="noreferrer" className="btn-secondary">
                    Code on GitHub <span aria-hidden="true">↗</span>
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                )}
              </div>
            </div>
          </li>
        ))}
      </ul>
    </Container>
  )
}
