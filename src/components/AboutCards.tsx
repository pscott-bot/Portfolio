import { Markdown } from './Markdown'

interface Card {
  /** 1-based position across the page, for numbered steps. */
  n: number
  title: string
  year: string | null
  image: string | null
  description: string
}

interface Group {
  /** A heading with no content of its own, e.g. "Culture Champion", shown above its cards. */
  heading: string | null
  cards: Card[]
}

interface Parsed {
  /** A single photo for the whole page, shown under the title. */
  hero: string | null
  groups: Group[]
}

const IMAGE = /^!\[[^\]]*\]\(([^)]+)\)$/
const HEADING = /^#{2,4}\s+(.*)$/
const RULE = /^(-{3,}|\*{3,})$/

/**
 * The Notion About pages list items as: optional image, heading "Title (year)", description.
 * An image belongs to the heading that follows it. If only the first item has an image,
 * it's a photo for the whole page rather than for that item.
 */
function parseCards(body: string): Parsed {
  const groups: Group[] = [{ heading: null, cards: [] }]
  let pendingImage: string | null = null
  let current: Card | null = null

  for (const block of body.split(/\n{2,}/)) {
    const text = block.trim()
    if (!text || RULE.test(text)) continue
    const image = IMAGE.exec(text)
    const heading = HEADING.exec(text)
    if (image) {
      pendingImage = image[1]!
    } else if (heading) {
      const raw = heading[1]!.replace(/\*\*/g, '').trim()
      const year = /\((\d{4})\)\s*$/.exec(raw)?.[1] ?? null
      current = { n: 0, title: raw.replace(/\s*\(\d{4}\)\s*$/, '').trim(), year, image: pendingImage, description: '' }
      groups[groups.length - 1]!.cards.push(current)
      pendingImage = null
    } else if (current) {
      current.description = [current.description, text].filter(Boolean).join('\n\n')
    }
  }

  // A heading with no image and no text that comes before other cards is a section heading.
  const regrouped: Group[] = []
  for (const card of groups[0]!.cards) {
    if (!card.image && !card.description) {
      regrouped.push({ heading: card.title, cards: [] })
      continue
    }
    if (regrouped.length === 0) regrouped.push({ heading: null, cards: [] })
    regrouped[regrouped.length - 1]!.cards.push(card)
  }

  const cards = regrouped.flatMap((g) => g.cards)
  const withImages = cards.filter((c) => c.image)
  let hero: string | null = null
  if (withImages.length === 1 && cards[0]?.image && cards.length > 1) {
    hero = cards[0].image
    cards[0].image = null
  }

  cards.forEach((c, i) => {
    c.n = i + 1
    // A bare YouTube URL as link text reads badly on a card.
    c.description = c.description.replace(
      /\[(https?:\/\/(?:www\.)?youtu[^\]]*)\]\(([^)]+)\)/g,
      '[Watch the talk on YouTube]($2)',
    )
  })
  return { hero, groups: regrouped.filter((g) => g.cards.length > 0) }
}

/**
 * An About page as cards: kicker (year or step), title, then image, then description.
 * `level` 1 makes it a page of its own (cards in two columns); 2 makes it a section within
 * another page (cards full width, one per row).
 */
export function AboutCards({
  title,
  body,
  numbered = false,
  level = 1,
  hide = [],
}: {
  title: string
  body: string
  numbered?: boolean
  level?: 1 | 2
  /** Card titles to leave out. */
  hide?: string[]
}) {
  const parsed = parseCards(body)
  const hero = parsed.hero
  const groups = parsed.groups
    .map((g) => ({ ...g, cards: g.cards.filter((c) => !hide.includes(c.title)) }))
    .filter((g) => g.cards.length > 0)
  const Title = level === 1 ? 'h1' : 'h2'
  const GroupHeading = level === 1 ? 'h2' : 'h3'
  const CardTitle = level === 1 ? 'h3' : 'h4'
  /** Within another page, cards run full width, one per row. */
  const wide = level === 2
  return (
    <>
      {level === 1 ? (
        <Title className="mb-10 font-serif text-[clamp(36px,5vw,58px)] leading-[1.05] tracking-[-0.02em]">{title}</Title>
      ) : (
        <Title className="mb-8 font-serif text-[clamp(30px,4vw,40px)] leading-tight tracking-[-0.01em]">{title}</Title>
      )}
      {hero && <img src={hero} alt="" className="mb-12 aspect-[21/9] w-full rounded-xl object-cover" />}
      {groups.map((g) => (
        <section key={g.heading ?? 'cards'} className="mb-12 last:mb-0">
          {g.heading && <GroupHeading className="mb-6 font-serif text-[26px] leading-tight">{g.heading}</GroupHeading>}
          <ul className={`grid gap-6 ${wide ? '' : 'md:grid-cols-2'}`}>
            {g.cards.map((c) => {
              const kicker = numbered ? `Step ${c.n}` : c.year
              const description = c.description && (
                <Markdown
                  className={`p-5 text-[16px] leading-relaxed md:p-6 [&>*+*]:mt-3 ${
                    c.image ? (wide ? 'pt-4 md:pt-0' : 'pt-4 md:pt-5') : 'pt-0 md:pt-0'
                  }`}
                >
                  {c.description}
                </Markdown>
              )
              const image = c.image && (
                <img
                  src={c.image}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="aspect-[3/2] w-full object-cover"
                />
              )
              return (
                <li key={c.title} className="flex flex-col overflow-hidden rounded-xl border border-rule bg-surface">
                  <div className="p-5 pb-4 md:p-6 md:pb-4">
                    {kicker && <p className="text-xs font-semibold tracking-wide text-accent uppercase">{kicker}</p>}
                    <CardTitle className="mt-1 font-serif text-[24px] leading-snug text-balance">{c.title}</CardTitle>
                  </div>
                  {wide && image ? (
                    // Full width: image and text side by side, so the image doesn't get huge.
                    <div className="md:grid md:grid-cols-[3fr_2fr] md:items-start">
                      {image}
                      {description}
                    </div>
                  ) : (
                    <>
                      {image}
                      {description}
                    </>
                  )}
                </li>
              )
            })}
          </ul>
        </section>
      ))}
    </>
  )
}
