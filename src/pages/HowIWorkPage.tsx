import { Container } from '../components/Container'
import { Markdown } from '../components/Markdown'
import { about } from '../content'

const IMAGE = /^!\[[^\]]*\]\(([^)]+)\)\s*$/m

/** The Notion "How I work" page: an image, then "### **Title**" principles split by rules. */
function parse(body: string) {
  const image = IMAGE.exec(body)?.[1]
  const steps = body
    .replace(IMAGE, '')
    .split(/^---\s*$/m)
    .map((chunk) => {
      const m = /^#{2,4}\s*\**([^*\n]+?)\**\s*$/m.exec(chunk)
      return m ? { title: m[1]!.trim(), text: chunk.replace(m[0], '').trim() } : null
    })
    .filter((s) => s !== null)
  return { image, steps }
}

const page = about.find((p) => p.slug === 'how-i-work')!
const { image, steps } = parse(page.body)

/** How I work: the principles as numbered rows, in the homepage's section style. */
export function HowIWorkPage() {
  return (
    <Container className="pt-12 md:pt-16">
      <h1 className="font-display text-[clamp(40px,6vw,72px)] leading-none tracking-[-0.04em]">{page.title}</h1>
      {image && <img src={image} alt="" className="mt-10 aspect-[21/9] w-full object-cover" />}
      <ol className="mt-16">
        {steps.map((s, i) => (
          <li key={s.title} className="grid gap-4 border-t border-rule py-10 md:grid-cols-[12rem_1fr] md:py-14">
            <p className="hex-outline label grid size-11 place-items-center text-accent tabular-nums">
              {String(i + 1).padStart(2, '0')}
            </p>
            <div className="max-w-[44rem]">
              <h2 className="font-display text-[clamp(28px,3.4vw,42px)] leading-[1.08]">{s.title}</h2>
              <Markdown className="mt-4 text-muted">{s.text}</Markdown>
            </div>
          </li>
        ))}
      </ol>
    </Container>
  )
}
