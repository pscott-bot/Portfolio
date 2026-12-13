/**
 * Copies Piers' articles from Medium and LinkedIn into the site, for the Writing pages.
 *
 *   npm run import-writing
 *
 * Medium: the public RSS feed (medium.com/feed/@pdscott), which holds the latest 10 in full.
 * LinkedIn: each article's public page, from the list in LINKEDIN below. LinkedIn's list of
 * articles needs a sign-in, so add new ones there by hand. Articles on both are taken
 * from Medium.
 *
 * LinkedIn pages are kept in node_modules/.cache/writing once fetched, as LinkedIn soon turns
 * away repeated requests; delete that folder to fetch them again.
 *
 * Turns each article's HTML into Markdown, and writes src/writing.generated.json (newest
 * first) plus the images as WebP under public/writing/<article>/. Run it again to refresh.
 * Needs cwebp on the PATH.
 */
import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'

const FEED = 'https://medium.com/feed/@pdscott'

/**
 * Titles in sentence case where the original isn't, keeping names and acronyms (UX, Arthur
 * C. Clarke). Keyed by the original title.
 */
const TITLES: Record<string, string> = {
  'Applying for your first job as a UX Design Grad, a guide': 'Applying for your first job as a UX design grad, a guide',
  'Leading Projects with Content Design': 'Leading projects with content design',
  'Putting Guerrilla Research Back in its Cage': 'Putting guerrilla research back in its cage',
  'Sixty-year-old lessons in Design Thinking': 'Sixty-year-old lessons in design thinking',
  'Designing Design Departments in Established Organisations': 'Designing design departments in established organisations',
  'Don’t Lose Sleep Over Psychological Planned Obsolescence': 'Don’t lose sleep over psychological planned obsolescence',
  'Mind the gap — Designing spaces that nobody owns': 'Mind the gap — designing spaces that nobody owns',
  'Three Laws of UX Design (via Arthur C. Clarke)': 'Three laws of UX design (via Arthur C. Clarke)',
}

/**
 * The articles at linkedin.com/in/piers-scott/recent-activity/articles (December 2026),
 * as linkedin.com/pulse/<page>. Left out: the 10 newest, which are copies of the Medium ones.
 */
const LINKEDIN = [
  'putting-guerrilla-research-back-itscage-piers-scott',
  'how-screw-up-your-design-research-choosing-right-inductive-scott',
  'designing-people-forget-what-say-its-do-counts-piers-scott',
  'your-service-isnt-everyone-so-dont-waste-money-designing-piers-scott',
  'sixty-year-old-lessons-ux-service-design-piers-scott',
  'building-better-kiosk-purchase-flow-content-design-piers-scott',
  'designing-design-departments-established-piers-scott',
  'ux-led-brand-positioning-can-redefine-how-we-engage-our-piers-scott',
  'we-can-longer-ignore-our-clients-editorial-when-design-piers-scott',
  'vr-live-streaming-news-new-editorial-challenge-piers-scott',
  'dont-lose-sleep-over-psychological-planned-piers-scott',
  'mind-gap-designing-spaces-nobody-owns-piers-scott',
  'because-i-want-you-tell-me-story-piers-scott',
  'give-your-customers-choice-dont-force-them-make-piers-dillon-scott',
  'developing-better-user-experience-content-strategy-piers-dillon-scott',
  'reading-1984-age-surveillance-piers-dillon-scott',
  'sometimes-its-easier-explain-what-i-dont-do-piers-dillon-scott',
  'record-commoditised-music-piers-dillon-scott',
  'three-laws-ux-design-via-arthur-c-clarke-piers-dillon-scott',
]
const BROWSER = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130 Safari/537.36'
const ROOT = resolve(import.meta.dirname, '..')
const OUT_JSON = join(ROOT, 'src/writing.generated.json')
const OUT_MEDIA = join(ROOT, 'public/writing')
const CACHE = join(ROOT, 'node_modules/.cache/writing')

interface Node {
  tag: string
  attrs: Record<string, string>
  children: (Node | string)[]
}

const VOID = new Set(['img', 'br', 'hr'])

function decode(s: string) {
  return s
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
}

/** Medium's feed HTML is well formed and uses a handful of tags, so a small parser does. */
function parse(html: string): Node {
  const root: Node = { tag: 'root', attrs: {}, children: [] }
  const stack = [root]
  for (const m of html.matchAll(/<(\/?)(\w+)([^>]*?)\/?>|([^<]+)/g)) {
    const top = stack[stack.length - 1]!
    if (m[4] !== undefined) {
      top.children.push(decode(m[4]))
      continue
    }
    const [, close, tag, rawAttrs] = m as unknown as [string, string, string, string]
    if (close) {
      const at = stack.map((n) => n.tag).lastIndexOf(tag)
      if (at > 0) stack.length = at
      continue
    }
    const attrs: Record<string, string> = {}
    for (const a of rawAttrs.matchAll(/([\w-]+)="([^"]*)"/g)) attrs[a[1]!] = decode(a[2]!)
    const node: Node = { tag, attrs, children: [] }
    top.children.push(node)
    if (!VOID.has(tag)) stack.push(node)
  }
  return root
}

const text = (n: Node | string): string => (typeof n === 'string' ? n : n.children.map(text).join(''))

/** Characters that would otherwise read as Markdown. */
const escape = (s: string) => s.replace(/([\\`*_[\]])/g, '\\$1').replace(/^(\s*)([#>+-])(\s)/, '$1\\$2$3').replace(/^(\s*\d+)\.(\s)/, '$1\\.$2')

/** Inline content as Markdown. Hard line breaks become `\` + newline. */
function inline(nodes: (Node | string)[]): string {
  let out = ''
  for (const n of nodes) {
    if (typeof n === 'string') {
      out += escape(n.replace(/\s+/g, ' '))
      continue
    }
    const inner = inline(n.children)
    if (n.tag === 'br') out += '\\\n'
    else if (n.tag === 'strong' || n.tag === 'b') out += wrap(inner, '**')
    else if (n.tag === 'em' || n.tag === 'i') out += wrap(inner, '*')
    else if (n.tag === 'a') out += n.attrs.href ? `[${inner}](${n.attrs.href})` : inner
    else if (n.tag === 'code') out += '`' + text(n) + '`'
    else out += inner
  }
  return out
}

/** Without line breaks at either end (LinkedIn's spacer paragraphs are only a break). */
const trimBreaks = (s: string) => s.replace(/^(?:\s|\\\n)+|(?:\s|\\\n)+$/g, '').replace(/^\\$/, '')

/** Emphasis markers hug the words; spaces and line breaks stay outside them. */
function wrap(s: string, mark: string) {
  const m = s.match(/^(\s*)([\s\S]*?)((?:\\\n|\s)*)$/)!
  return m[2] ? `${m[1]}${mark}${m[2]}${mark}${m[3]}` : s
}

interface Image {
  src: string
  alt: string
}

/** Block content as Markdown paragraphs. Images are collected to download. */
function blocks(nodes: (Node | string)[], images: Image[]): string[] {
  const out: string[] = []
  for (const n of nodes) {
    if (typeof n === 'string') {
      if (n.trim()) out.push(inline([n]).trim())
      continue
    }
    switch (n.tag) {
      case 'p': {
        const s = trimBreaks(inline(n.children))
        if (s) out.push(s)
        break
      }
      case 'h3':
        out.push(`## ${inline(n.children).trim()}`)
        break
      case 'h4':
        out.push(`### ${inline(n.children).trim()}`)
        break
      case 'blockquote': {
        const quote = trimBreaks(inline(n.children))
        if (quote) out.push(quote.split('\n').map((l) => `> ${l}`).join('\n'))
        break
      }
      case 'hr':
        out.push('---')
        break
      case 'ol':
      case 'ul': {
        const items = n.children.filter((c): c is Node => typeof c !== 'string' && c.tag === 'li')
        out.push(
          items
            .map((li, i) => {
              const marker = n.tag === 'ol' ? `${i + 1}. ` : '- '
              const body = inline(li.children).trim()
              return marker + body.replace(/\n/g, '\n' + ' '.repeat(marker.length))
            })
            .join('\n'),
        )
        break
      }
      case 'figure': {
        const img = n.children.find((c): c is Node => typeof c !== 'string' && c.tag === 'img')
        const caption = n.children.find((c): c is Node => typeof c !== 'string' && c.tag === 'figcaption')
        if (img?.attrs.src) {
          const alt = img.attrs.alt || (caption ? text(caption).trim() : '')
          images.push({ src: img.attrs.src, alt })
          out.push(`![${alt.replace(/[[\]]/g, '')}](${img.attrs.src})`)
        }
        if (caption) out.push(wrap(inline(caption.children).replace(/^\*|\*$/g, '').trim(), '*'))
        break
      }
      case 'iframe': {
        // LinkedIn's video embeds become a link to the video. Medium's are newsletter sign-ups.
        const video = embeddedVideo(n.attrs['data-li-src'])
        if (video) out.push(`[Watch: ${escape(video.title)} (YouTube) ↗](${video.url})`)
        break
      }
      case 'img': {
        // LinkedIn's pictures, which load late (Medium's only bare image is its view counter).
        const src = n.attrs['data-li-src']
        if (src) {
          images.push({ src, alt: n.attrs.alt ?? '' })
          out.push(`![${(n.attrs.alt ?? '').replace(/[[\]]/g, '')}](${src})`)
        }
        break
      }
      default:
        out.push(...blocks(n.children, images))
    }
  }
  return out
}

/** A LinkedIn video embed's title and address. */
function embeddedVideo(src: string | undefined) {
  if (!src?.includes('embed=')) return null
  try {
    const embed = JSON.parse(decodeURIComponent(decodeURIComponent(new URL(src).searchParams.get('embed')!)))
    const url = embed.request?.originalUrl
    return url ? { url: String(url), title: String(embed.title?.localized?.en_US ?? 'video') } : null
  } catch {
    return null
  }
}

const tag = (item: string, name: string) =>
  decode(item.match(new RegExp(`<${name}>(?:<!\\[CDATA\\[)?([\\s\\S]*?)(?:\\]\\]>)?</${name}>`))?.[1] ?? '').trim()

async function download(url: string, file: string) {
  const res = await fetch(url)
  if (!res.ok) throw new Error(`${res.status} for ${url}`)
  const raw = `${file}.src`
  writeFileSync(raw, Buffer.from(await res.arrayBuffer()))
  execFileSync('cwebp', ['-quiet', '-q', '82', raw, '-o', file])
  rmSync(raw)
}

const xml = await (await fetch(FEED, { headers: { 'User-Agent': 'Mozilla/5.0 (portfolio import)' } })).text()
const items = xml.split('<item>').slice(1)
if (items.length === 0) throw new Error('No articles in the feed')

rmSync(OUT_MEDIA, { recursive: true, force: true })
const articles: Awaited<ReturnType<typeof finish>>[] = []

interface Draft {
  slug: string
  title: string
  standfirst: string
  date: string
  url: string
  source: 'Medium' | 'LinkedIn'
  publication: string | null
  cover: Image | undefined
  images: Image[]
  body: string
}

/** Downloads the pictures, points the Markdown at them, and counts the reading time. */
async function finish({ slug, cover, images, body, ...rest }: Draft) {
  body = body.replace(/\n{3,}/g, '\n\n').trim()
  const dir = join(OUT_MEDIA, slug)
  mkdirSync(dir, { recursive: true })
  const local = async (img: Image, i: number) => {
    const name = `${i}.webp`
    if (!existsSync(join(dir, name))) await download(img.src, join(dir, name))
    return `writing/${slug}/${name}`
  }
  const coverPath = cover ? await local(cover, 0) : null
  for (const [i, img] of images.entries()) body = body.split(`(${img.src})`).join(`(${await local(img, i + 1)})`)
  const words = body.replace(/!\[[^\]]*\]\([^)]+\)/g, '').split(/\s+/).filter(Boolean).length
  console.log(`${rest.source} ${slug}: ${words} words, ${images.length + (cover ? 1 : 0)} images`)
  return {
    slug,
    ...rest,
    cover: coverPath,
    coverAlt: cover?.alt ?? '',
    // For the Writing list: the cover, else the article's first picture.
    thumb: coverPath ?? (images.length ? `writing/${slug}/1.webp` : null),
    minutes: Math.max(1, Math.round(words / 230)),
    body,
  }
}

for (const item of items) {
  const title = tag(item, 'title')
  const url = tag(item, 'link').split('?')[0]!
  // The address without Medium's trailing id: uxdesign.cc/some-title-1a2b3c → some-title.
  const slug = url.split('/').pop()!.replace(/-[0-9a-f]{8,}$/, '')
  // Articles published in a publication say so in their footer; personal ones don't.
  const publication = item.match(/originally published in <a href="[^"]+">([^<]+)<\/a>/)?.[1] ?? null

  // Drop the footer (a rule, then "originally published in…"), which the page shows its own way.
  const html = item.match(/<content:encoded><!\[CDATA\[([\s\S]*?)\]\]>/)![1]!.replace(/<hr><p><a [^>]+>[^<]*<\/a> was originally published[\s\S]*$/, '')
  const nodes = parse(html).children

  // Some articles repeat their title as a heading and give a subtitle as a smaller heading.
  let standfirst = ''
  if (typeof nodes[0] !== 'string' && nodes[0]?.tag === 'h3') nodes.shift()
  if (typeof nodes[0] !== 'string' && nodes[0]?.tag === 'h4') standfirst = text(nodes.shift()!).trim()

  // The first picture is the cover.
  const images: Image[] = []
  let cover: Image | undefined
  if (typeof nodes[0] !== 'string' && nodes[0]?.tag === 'figure' && !nodes[0].children.some((c) => typeof c !== 'string' && c.tag === 'figcaption')) {
    const img = nodes.shift() as Node
    const i = img.children.find((c): c is Node => typeof c !== 'string' && c.tag === 'img')
    if (i?.attrs.src) cover = { src: i.attrs.src, alt: i.attrs.alt ?? '' }
  }
  // Otherwise an opening line in italics.
  const first = nodes[0]
  if (!standfirst && typeof first !== 'string' && first?.tag === 'p' && first.children.length === 1) {
    const only = first.children[0]
    if (only && typeof only !== 'string' && only.tag === 'em') {
      standfirst = text(only).trim()
      nodes.shift()
    }
  }

  articles.push(
    await finish({
      slug,
      title,
      standfirst,
      date: new Date(tag(item, 'pubDate')).toISOString().slice(0, 10),
      url,
      source: 'Medium',
      publication,
      cover,
      images,
      body: blocks(nodes, images).join('\n\n'),
    }),
  )
}

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))

/** LinkedIn turns away quick runs of requests, so pause between pages and back off when told to. */
async function politely(url: string, page: string) {
  const cached = join(CACHE, `${page}.html`)
  if (existsSync(cached)) return readFileSync(cached, 'utf8')
  for (let attempt = 0; ; attempt++) {
    await wait(attempt === 0 ? 3000 : 20000 * attempt)
    const res = await fetch(url, { headers: { 'User-Agent': BROWSER } })
    if (res.ok) {
      const html = await res.text()
      mkdirSync(CACHE, { recursive: true })
      writeFileSync(cached, html)
      return html
    }
    if (res.status !== 429 || attempt === 4) throw new Error(`${res.status} for ${url}`)
    console.log(`  LinkedIn asked to slow down; waiting ${20 * (attempt + 1)}s`)
  }
}

/** Titles compared without case or punctuation, to find articles already taken from Medium. */
const same = (t: string) => t.toLowerCase().replace(/[^a-z0-9]/g, '')
const fromMedium = new Set(articles.map((a) => same(a.title)))

for (const page of LINKEDIN) {
  const url = `https://www.linkedin.com/pulse/${page}/`
  const html = await politely(url, page)
  const title = decode(html.match(/<title>([^<]*)/)?.[1] ?? '').trim()
  if (fromMedium.has(same(title))) continue

  // The article, up to the likes and comments under it.
  const start = html.indexOf('<div class="article-main__content')
  const end = html.indexOf('x-social-activity', start)
  if (start < 0 || end < 0) throw new Error(`No article found at ${url}`)
  const content = parse(html.slice(start, html.lastIndexOf('<', end))).children[0] as Node
  const coverSrc = html.match(/<img class="cover-img__image[^>]* src="([^"]+)"/)?.[1]
  const images: Image[] = []
  articles.push(
    await finish({
      slug: page.replace(/-(piers-dillon-scott|piers-scott|scott)$/, ''),
      title,
      standfirst: '',
      date: html.match(/"datePublished":"(\d{4}-\d{2}-\d{2})/)?.[1] ?? '',
      url,
      source: 'LinkedIn',
      publication: null,
      cover: coverSrc ? { src: decode(coverSrc), alt: '' } : undefined,
      images,
      body: blocks(content.children, images).join('\n\n'),
    }),
  )
}

articles.sort((a, b) => b.date.localeCompare(a.date))
for (const a of articles) {
  // LinkedIn's non-breaking, hair and zero-width spaces, as plain spaces (or nothing).
  const title = a.title.replace(/[\u00a0\u2009\u200a]/g, ' ').replace(/\u200b/g, '')
  a.title = TITLES[title] ?? title
}
writeFileSync(OUT_JSON, JSON.stringify(articles, null, 2) + '\n')
console.log(`Wrote ${articles.length} articles to src/writing.generated.json`)
