/**
 * Turns a Notion "Markdown & CSV" export of the portfolio into site content.
 *
 *   npm run import-notion -- "<path to the export folder>"
 *
 * Writes src/content.generated.json (every page as Markdown plus its properties)
 * and optimised media under public/media/<page>/. Run it again after re-exporting.
 * Needs cwebp, ffmpeg and sips (macOS) on the PATH.
 */
import { execFileSync } from 'node:child_process'
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { basename, dirname, extname, join, resolve } from 'node:path'

const ROOT = resolve(import.meta.dirname, '..')
const MEDIA_DIR = join(ROOT, 'public/media')
/**
 * Saved copies of images that Notion only links to (pasted from Google Docs), one folder
 * per page slug. A file named "03-….png" replaces the page's third such link.
 */
const GOOGLE_IMAGES_DIR = join(ROOT, 'notion-extras/google-docs-images')
const OUT_FILE = join(ROOT, 'src/content.generated.json')
const MAX_WIDTH = 1800

const exportDir = process.argv[2]
if (!exportDir || !existsSync(exportDir)) {
  console.error('Usage: npm run import-notion -- "<Notion export folder>"')
  process.exit(1)
}

/** The export holds one top-level page (.md) and a folder of the same name. */
const topPage = readdirSync(exportDir).find((f) => f.endsWith('.md'))
if (!topPage) throw new Error('No top-level .md page in the export folder')
const pagesDir = join(exportDir, stripId(topPage.replace(/\.md$/, '')))

type Kind = 'home' | 'work' | 'about'

interface Page {
  slug: string
  kind: Kind
  title: string
  year: string | null
  categories: string[]
  overview: string
  cover: string | null
  body: string
}

/** Notion appends a 32-character id to every file and folder name. */
function stripId(name: string): string {
  return name.replace(/\s[0-9a-f]{32}(?=$|\.|_all)/, '')
}

function slugify(text: string): string {
  return text
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/\(.*?\)/g, '')
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .split('-')
    .slice(0, 7)
    .join('-')
}

function mdFiles(dir: string): string[] {
  return readdirSync(dir)
    .filter((f) => f.endsWith('.md'))
    .map((f) => join(dir, f))
}

/** Reads the title, the property lines under it, and the body. */
function parse(file: string) {
  const lines = readFileSync(file, 'utf8').replace(/\r\n/g, '\n').split('\n')
  const title = (lines[0] ?? '').replace(/^#\s+/, '').trim()
  const props: Record<string, string> = {}
  let i = 1
  for (;;) {
    let j = i
    while (j < lines.length && lines[j]?.trim() === '') j++
    const m = /^(Project Overview|Category|Tags):\s*(.*)$/.exec(lines[j] ?? '')
    if (!m) break
    props[m[1]!] = m[2]!.trim()
    i = j + 1
  }
  return { title, props, body: lines.slice(i).join('\n').trim() }
}

function run(cmd: string, args: string[]) {
  execFileSync(cmd, args, { stdio: 'ignore' })
}

function imageWidth(file: string): number {
  const out = execFileSync('sips', ['-g', 'pixelWidth', file], { encoding: 'utf8' })
  return Number(/pixelWidth:\s*(\d+)/.exec(out)?.[1] ?? 0)
}

const usedNames = new Map<string, Set<string>>()

/** Copies one media file into public/media/<slug>/, resized and converted for the web. Returns its URL. */
function importMedia(source: string, slug: string): string | null {
  if (!existsSync(source)) {
    console.warn(`  missing file: ${source}`)
    return null
  }
  const dir = join(MEDIA_DIR, slug)
  mkdirSync(dir, { recursive: true })
  const ext = extname(source).toLowerCase()
  const stem = slugify(basename(source, extname(source))) || 'image'
  const outExt = ext === '.gif' ? '.mp4' : ext === '.pdf' ? '.pdf' : '.webp'
  const names = usedNames.get(slug) ?? new Set<string>()
  usedNames.set(slug, names)
  let name = `${stem}${outExt}`
  for (let n = 2; names.has(name); n++) name = `${stem}-${n}${outExt}`
  names.add(name)
  const target = join(dir, name)

  if (ext === '.pdf') {
    copyFileSync(source, target)
  } else if (ext === '.gif') {
    // Animated GIFs become small silent looping videos.
    run('ffmpeg', ['-y', '-loglevel', 'error', '-i', source, '-movflags', 'faststart', '-pix_fmt', 'yuv420p',
      '-vf', `scale='min(${MAX_WIDTH},iw)':-2`, '-c:v', 'libx264', '-crf', '26', '-an', target])
  } else {
    const resize = imageWidth(source) > MAX_WIDTH ? ['-resize', String(MAX_WIDTH), '0'] : []
    run('cwebp', ['-quiet', '-mt', '-q', '82', ...resize, source, '-o', target])
  }
  return `media/${slug}/${name}`
}

/** Matches a Notion export file name (without its id) to the page slug it became. */
const slugByName = new Map<string, { slug: string; kind: Kind }>()

function savedGoogleImage(slug: string, n: number): string | null {
  const dir = join(GOOGLE_IMAGES_DIR, slug)
  if (!existsSync(dir)) return null
  const prefix = String(n).padStart(2, '0') + '-'
  const file = readdirSync(dir).find((f) => f.startsWith(prefix))
  return file ? join(dir, file) : null
}

function rewriteBody(body: string, file: string, slug: string): { body: string; cover: string | null } {
  let googleLink = 0
  const dir = dirname(file)
  let cover: string | null = null

  let out = body
    // Images pasted from Google Docs are only links to googleusercontent URLs, which expire.
    // Use a saved copy from notion-extras/ where there is one; otherwise drop the link.
    .replace(/^\[\]\(https:\/\/lh\d+-rt\.googleusercontent\.com\/[^)]*\)\s*$/gm, () => {
      googleLink += 1
      const saved = savedGoogleImage(slug, googleLink)
      if (!saved) return ''
      const url = importMedia(saved, slug)
      return url ? `![](${url})` : ''
    })
    // Notion callouts → blockquotes (the emoji icon line is dropped).
    .replace(/<aside>\s*\n([\s\S]*?)\n<\/aside>/g, (_m, inner: string) => {
      const text = inner.replace(/^\s*\p{Extended_Pictographic}(?:️|\p{Emoji_Modifier})*\s*\n/u, '').trim()
      return text
        .split('\n')
        .map((l) => (l ? `> ${l}` : '>'))
        .join('\n')
    })
    // Local images and files.
    // Notion leaves "(" and ")" unescaped in paths (sometimes unbalanced, where it cuts a folder
    // name short), so match local paths by their file extension rather than by parentheses.
    .replace(/(!?)\[([^\]]*)\]\(([^\s]*?\.(?:png|jpe?g|gif|webp|pdf|md|csv))\)/gi, (match, bang: string, text: string, href: string) => {
      // Already imported above (saved Google Docs images).
      if (/^(https?:|mailto:|media\/)/.test(href)) return match
      const decoded = decodeURIComponent(href)
      const ext = extname(decoded).toLowerCase()
      if (ext === '.md') {
        const target = slugByName.get(stripId(basename(decoded, '.md')))
        if (!target) return text
        return `[${text}](#/${target.kind}/${target.slug})`
      }
      if (ext === '.csv') return `[${text}](#/)`
      const url = importMedia(resolve(dir, decoded), slug)
      if (!url) return ''
      if (bang) {
        cover ??= url.endsWith('.webp') ? url : null
        // Notion uses the file name as alt text; it describes nothing, so leave alt empty.
        const alt = /\.(png|jpe?g|gif|webp)$/i.test(text) ? '' : text
        return `![${alt}](${url})`
      }
      return `[${text}](${url})`
    })
    .replace(/\n{3,}/g, '\n\n')
    .trim()

  return { body: out, cover }
}

// ---------------------------------------------------------------------------

rmSync(MEDIA_DIR, { recursive: true, force: true })
mkdirSync(MEDIA_DIR, { recursive: true })

/** Portfolio order follows the database's own view (its CSV). */
const portfolioCsv = readdirSync(pagesDir).find((f) => /^Portfolio [0-9a-f]{32}\.csv$/.test(f))
const order = portfolioCsv
  ? readFileSync(join(pagesDir, portfolioCsv), 'utf8')
      .replace(/^﻿/, '')
      .split('\n')
      .slice(1)
      .map((l) => l.trim().replace(/^"|"$/g, '').trim())
      .filter(Boolean)
  : []

const sources: { file: string; kind: Kind }[] = [
  ...mdFiles(join(pagesDir, 'Portfolio')).map((file) => ({ file, kind: 'work' as const })),
  ...mdFiles(join(pagesDir, 'About Piers')).map((file) => ({ file, kind: 'about' as const })),
]

const parsed = sources
  .map((s) => ({ ...s, ...parse(s.file) }))
  .filter((p) => p.title && p.title !== 'Untitled' && p.body)

for (const p of parsed) {
  slugByName.set(stripId(basename(p.file, '.md')), { slug: slugify(p.title), kind: p.kind })
}

const pages: Page[] = []

const home = parse(join(exportDir, topPage))
pages.push({
  slug: 'home',
  kind: 'home',
  title: home.title,
  year: null,
  categories: [],
  overview: '',
  cover: null,
  body: rewriteBody(home.body, join(exportDir, topPage), 'home').body
    // The home page's links to the databases are replaced by the site's own navigation.
    .replace(/^\[(About Piers|Portfolio)\]\(#\/\)\s*$/gm, '')
    .trim(),
})

for (const p of parsed) {
  const slug = slugify(p.title)
  console.log(`${p.kind.padEnd(5)} ${slug}`)
  const { body, cover } = rewriteBody(p.body, p.file, slug)
  pages.push({
    slug,
    kind: p.kind,
    title: p.title,
    year: /\((\d{4}(?:[-–]\d{2,4}|\+)?)\)/.exec(p.title)?.[1] ?? null,
    categories: (p.props['Category'] ?? '').split(',').map((c) => c.trim()).filter(Boolean),
    overview: p.props['Project Overview'] ?? '',
    cover,
    body,
  })
}

const rank = (title: string) => {
  const i = order.findIndex((o) => o === title.trim())
  return i === -1 ? order.length : i
}
const aboutOrder = ['About Piers', 'How I work', 'Piers as a colleague', 'Talks & Speeches']
pages.sort((a, b) => {
  if (a.kind !== b.kind) return ['home', 'work', 'about'].indexOf(a.kind) - ['home', 'work', 'about'].indexOf(b.kind)
  if (a.kind === 'about') return aboutOrder.indexOf(a.title) - aboutOrder.indexOf(b.title)
  return rank(a.title) - rank(b.title)
})

writeFileSync(OUT_FILE, `${JSON.stringify(pages, null, 2)}\n`)
console.log(`\nWrote ${pages.length} pages to ${OUT_FILE}`)
