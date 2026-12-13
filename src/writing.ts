import generated from './writing.generated.json'

/** An article Piers wrote on Medium, copied in by `npm run import-medium`. */
export interface Article {
  slug: string
  title: string
  /** The subtitle or opening line, where the article has one. */
  standfirst: string
  /** Published, as YYYY-MM-DD. Kept for reference, not shown. */
  date: string
  /** The original, on Medium or LinkedIn. */
  url: string
  /** Where it was first published. */
  source: 'Medium' | 'LinkedIn'
  /** The Medium publication it appeared in, if any. */
  publication: string | null
  cover: string | null
  coverAlt: string
  /** The list's picture: the cover, else the first picture in the article. */
  thumb: string | null
  /** Reading time, in minutes. */
  minutes: number
  /** The article as Markdown. */
  body: string
}

/** Newest first, as in the feed. */
export const articles = generated as Article[]
