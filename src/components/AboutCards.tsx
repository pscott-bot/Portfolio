import { Markdown } from './Markdown'

interface Card {
  /** 1-based position across the page, for numbered steps. */
  n: number
  title: string
  year: string | null
  image: string | null
  /** A YouTube video ID, embedded where the image would go. */
  video: string | null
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
/** A YouTube link on a line of its own: Notion's video embed, exported as a link. */
const VIDEO = /^\[[^\]]*\]\(https?:\/\/(?:www\.)?(?:youtu\.be\/|youtube\.com\/watch\?v=)([\w-]{11})[^)]*\)$/

/**
 * The Notion About pages list items as: optional image, heading "Title (year)", description.
 * An image or video belongs to the heading that follows it. If only the first item has an
 * image, it's a photo for the whole page rather than for that item.
 */
function parseCards(body: string): Parsed {
  const groups: Group[] = [{ heading: null, cards: [] }]
  let pendingImage: string | null = null
  let pendingVideo: string | null = null
  let current: Card | null = null

  for (const block of body.split(/\n{2,}/)) {
    const text = block.trim()
    if (!text || RULE.test(text)) continue
    const image = IMAGE.exec(text)
    const video = VIDEO.exec(text)
    const heading = HEADING.exec(text)
    if (image) {
      pendingImage = image[1]!
    } else if (video) {
      pendingVideo = video[1]!
    } else if (heading) {
      const raw = heading[1]!.replace(/\*\*/g, '').trim()
      const year = /\((\d{4})\)\s*$/.exec(raw)?.[1] ?? null
      const title = raw.replace(/\s*\(\d{4}\)\s*$/, '').trim()
      current = { n: 0, title, year, image: pendingImage, video: pendingVideo, description: '' }
      groups[groups.length - 1]!.cards.push(current)
      pendingImage = null
      pendingVideo = null
    } else if (current) {
      current.description = [current.description, text].filter(Boolean).join('\n\n')
    }
  }

  // A heading with no image and no text that comes before other cards is a section heading.
  const regrouped: Group[] = []
  for (const card of groups[0]!.cards) {
    if (!card.image && !card.video && !card.description) {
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
  })
  return { hero, groups: regrouped.filter((g) => g.cards.length > 0) }
}

/**
 * Screenshots, slides and posters: shown whole at their own shape, since cropping them to
 * 3:2 cuts off text at the edges. Photos are still cropped to 3:2 so the cards line up.
 */
const UNCROPPED_IMAGES = new Set([
  'media/piers-as-a-colleague/image.webp', // "Voice of the Customer" slide
  'media/talks-and-speeches/content-designers-ireland-panel-discussion.webp', // video-call grid
  'media/talks-and-speeches/screenshot-2024-11-08-at-11-37.webp', // its crop: the room video
  'media/talks-and-speeches/idi-design-talk-series.webp', // event poster
])

/**
 * Images cropped to another shape than 3:2 (and, where set, to one side), so the two images
 * in each row of cards are the same height. If cards are reordered, recheck the pairs.
 */
const IMAGE_CROP: Record<string, string> = {
  // Matches the "Voice of the Customer" slide beside it (1800×1028).
  'media/piers-as-a-colleague/20240507-144455.webp': 'aspect-[1800/1028]',
  // Matches the presentation video beside it (436×244), cutting from the bottom.
  'media/talks-and-speeches/product-summit-fireside.webp': 'aspect-[436/244] object-top',
  // Matches the DublinUX video-call grid beside it (800×500).
  'media/talks-and-speeches/hubspot-ai.webp': 'aspect-[800/500]',
  // Matches the IDI poster beside it (800×450).
  'media/talks-and-speeches/c8d41fd9-fbe4-4c3e-aaf2-92303cd53ab9.webp': 'aspect-[800/450]',
}

/**
 * Images swapped for a crop of themselves. The presentation recording shows the slide, a video
 * of the room and the transcript: the crop is the video on the right, Piers presenting.
 */
const IMAGE_SRC: Record<string, string> = {
  'media/talks-and-speeches/screenshot-2024-11-08-at-11-37.webp': 'media/talks-and-speeches/presentation-video.jpg',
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
  return (
    <>
      {level === 1 ? (
        <Title className="page-title mb-10">{title}</Title>
      ) : (
        <Title className="section-title mb-8">{title}</Title>
      )}
      {hero && <img src={hero} alt="" className="hex-image mb-12 aspect-[21/9] w-full object-cover" />}
      {groups.map((g) => (
        <section key={g.heading ?? 'cards'} className="mb-12 last:mb-0">
          {g.heading && <GroupHeading className="mb-6 font-display text-[26px] leading-tight">{g.heading}</GroupHeading>}
          <ul className="grid gap-6 md:grid-cols-2">
            {g.cards.map((c) => {
              const kicker = numbered ? `Step ${c.n}` : c.year
              return (
                // Two columns up: each card's heading, media and text sit in rows shared with the
                // card beside it (subgrid), so images and text start level even when one
                // title wraps to more lines than the other.
                <li key={c.title} className="card flex flex-col md:row-span-3 md:grid md:grid-rows-subgrid md:gap-0">
                  <div>
                    {kicker && <p className="label text-accent">{kicker}</p>}
                    <CardTitle className={`card-title ${kicker ? 'mt-1' : ''}`}>{c.title}</CardTitle>
                  </div>
                  <div>
                  {c.video && (
                    <div className="mt-5">
                      <iframe
                        src={`https://www.youtube-nocookie.com/embed/${c.video}`}
                        title={`${c.title}, on YouTube`}
                        loading="lazy"
                        allow="encrypted-media; picture-in-picture; fullscreen"
                        allowFullScreen
                        referrerPolicy="strict-origin-when-cross-origin"
                        className="aspect-video w-full border-0 bg-black"
                      />
                    </div>
                  )}
                  {c.image && !c.video && (
                    // Inset from the card's edges, with the text below.
                    <div className="mt-5">
                      <img
                        src={IMAGE_SRC[c.image] ?? c.image}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        className={`hex-image w-full ${UNCROPPED_IMAGES.has(c.image) ? 'h-auto' : `${IMAGE_CROP[c.image] ?? 'aspect-[3/2]'} object-cover`}`}
                      />
                    </div>
                  )}
                  </div>
                  <div>
                  {c.description && (
                    <Markdown
                      className="mt-4 max-w-none! leading-relaxed [&>*+*]:mt-3"
                    >
                      {c.description}
                    </Markdown>
                  )}
                  </div>
                </li>
              )
            })}
          </ul>
        </section>
      ))}
    </>
  )
}
