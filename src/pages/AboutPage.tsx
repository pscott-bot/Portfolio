import { Container } from '../components/Container'
import { Markdown } from '../components/Markdown'
import { about, type Page } from '../content'
import { href } from '../router'

export function AboutPage({ page }: { page: Page }) {
  return (
    <Container className="pt-12 md:pt-16">
      <nav aria-label="About" className="mb-10 flex flex-wrap gap-2">
        {about.map((p) => (
          <a
            key={p.slug}
            href={href.about(p.slug)}
            aria-current={p.slug === page.slug ? 'page' : undefined}
            className="rounded-full border border-rule px-3.5 py-1.5 text-sm font-medium hover:border-ink aria-[current=page]:border-ink aria-[current=page]:bg-ink aria-[current=page]:text-paper"
          >
            {p.title}
          </a>
        ))}
      </nav>
      <div className="mx-auto max-w-[42rem]">
        <h1 className="mb-10 font-serif text-[clamp(36px,5vw,58px)] leading-[1.05] tracking-[-0.02em]">{page.title}</h1>
        <Markdown>{page.body}</Markdown>
      </div>
    </Container>
  )
}
