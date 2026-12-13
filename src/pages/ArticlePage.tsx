import { Container } from '../components/Container'
import { Markdown } from '../components/Markdown'
import { href } from '../router'
import { articles, type Article } from '../writing'

/** One article, in a single reading column, with the next and previous articles after it. */
export function ArticlePage({ article }: { article: Article }) {
  const index = articles.indexOf(article)
  // Newest first, so "next" is the older one; no wrapping round, as with case studies.
  const older = articles[index + 1]
  const newer = index > 0 ? articles[index - 1] : undefined

  return (
    <article>
      <Container className="pt-12 pb-20 md:pt-16">
        <a href={href.writing} className="link-back">
          ← All writing
        </a>
        {/* The title and standfirst run wider than the text, so they don't break early. */}
        <header className="mt-8 mb-10 max-w-5xl">
          <p className="label text-muted">
            {article.minutes} min read
          </p>
          <h1 className="mt-3 font-display text-[clamp(34px,4.4vw,56px)] leading-[1.06] text-pretty">{article.title}</h1>
          {article.standfirst && (
            <p className="mt-6 text-[clamp(20px,2.2vw,24px)] leading-snug">{article.standfirst}</p>
          )}
        </header>
        <div className="max-w-[48rem]">
          {article.cover && <img src={article.cover} alt={article.coverAlt} className="hex-image mb-10 w-full" />}
          <Markdown>{article.body}</Markdown>
        </div>

        <nav aria-label="More writing" className="mt-16 grid gap-6 border-t border-ink pt-6 md:grid-cols-2">
          {newer && (
            <a href={href.article(newer.slug)} className="group block">
              <p className="label text-muted">← Newer</p>
              <p className="mt-2 font-display text-[22px] leading-snug text-pretty card-link-title">{newer.title}</p>
            </a>
          )}
          {older && (
            <a href={href.article(older.slug)} className="group block md:col-start-2 md:text-right">
              <p className="label text-muted">Older →</p>
              <p className="mt-2 font-display text-[22px] leading-snug text-pretty card-link-title">{older.title}</p>
            </a>
          )}
        </nav>
      </Container>
    </article>
  )
}
