import { Markdown } from './Markdown'

interface Talk {
  title: string
  year: string | null
  image: string | null
  description: string
}

const IMAGE = /^!\[[^\]]*\]\(([^)]+)\)$/
const HEADING = /^#{2,4}\s+(.*)$/

/**
 * The Notion page lists each talk as: image, heading "Title (year)", description.
 * An image therefore belongs to the heading that follows it.
 */
function parseTalks(body: string): Talk[] {
  const talks: Talk[] = []
  let pendingImage: string | null = null
  for (const block of body.split(/\n{2,}/)) {
    const text = block.trim()
    const image = IMAGE.exec(text)
    const heading = HEADING.exec(text)
    if (image) {
      pendingImage = image[1]!
    } else if (heading) {
      const raw = heading[1]!.replace(/\*\*/g, '').trim()
      const year = /\((\d{4})\)\s*$/.exec(raw)?.[1] ?? null
      talks.push({ title: raw.replace(/\s*\(\d{4}\)\s*$/, '').trim(), year, image: pendingImage, description: '' })
      pendingImage = null
    } else if (talks.length > 0) {
      const talk = talks[talks.length - 1]!
      talk.description = [talk.description, text].filter(Boolean).join('\n\n')
    }
  }
  return talks.map((t) => ({
    ...t,
    // A bare YouTube URL as link text reads badly on a card.
    description: t.description.replace(/\[(https?:\/\/(?:www\.)?youtu[^\]]*)\]\(([^)]+)\)/g, '[Watch the talk on YouTube]($2)'),
  }))
}

export function TalkCards({ body }: { body: string }) {
  const talks = parseTalks(body)
  return (
    <ul className="grid gap-6 md:grid-cols-2">
      {talks.map((t) => (
        <li key={t.title} className="flex flex-col overflow-hidden rounded-xl border border-rule bg-surface">
          <div className="p-5 pb-4 md:p-6 md:pb-4">
            {t.year && <p className="text-xs font-semibold tracking-wide text-accent uppercase">{t.year}</p>}
            <h2 className="mt-1 font-serif text-[24px] leading-snug text-balance">{t.title}</h2>
          </div>
          {t.image && (
            <img
              src={t.image}
              alt=""
              loading="lazy"
              decoding="async"
              className="aspect-[3/2] w-full object-cover"
            />
          )}
          {t.description && (
            <Markdown className="p-5 pt-4 text-[16px] leading-relaxed md:p-6 md:pt-5 [&>*+*]:mt-3">{t.description}</Markdown>
          )}
        </li>
      ))}
    </ul>
  )
}
