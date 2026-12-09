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

/** From the hidden Principles slides (34 and 35) of "Piers Scott - Dec 4.key", as written. */
const PRINCIPLES = [
  {
    title: 'Design with, not for',
    points: ['Bring a broad set of stakeholders along through the process'],
  },
  {
    title: 'Design publicly',
    points: [
      'Share work in progress and outcomes freely',
      'War rooms for big projects, a central hub for smaller ones',
      'A permanent, visible space for design work',
    ],
  },
  {
    title: 'Universal design',
    points: [
      'Design for the reasonable extreme to meet most users’ needs',
      'Anticipate edge cases, even if not all are designed for',
    ],
  },
  {
    title: 'Process as an accordion',
    points: ['Scale effort to time and impact, but always research, define, design and deliver'],
  },
]
const { image, steps } = parse(page.body)

/** How I work: the principles as numbered rows, in the homepage's section style. */
export function HowIWorkPage() {
  return (
    <Container className="pt-12 md:pt-16">
      <h1 className="font-display text-[clamp(40px,6vw,72px)] leading-none tracking-[-0.04em]">{page.title}</h1>
      {image && <img src={image} alt="" className="hex-image mt-10 aspect-[21/9] w-full object-cover" />}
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

      <section aria-labelledby="principles" className="mt-16 border-t border-rule pt-16 pb-8 md:mt-20 md:pt-20">
        <h2 id="principles" className="font-display text-[clamp(32px,4.5vw,52px)] leading-none tracking-[-0.04em]">
          Principles
        </h2>
        <ul className="mt-10 grid gap-6 md:grid-cols-2">
          {PRINCIPLES.map((p) => (
            <li key={p.title} className="border border-rule bg-surface p-6 md:p-8">
              <h3 className="font-display text-[24px] leading-snug">{p.title}</h3>
              <ul className="hex-list mt-4 space-y-2 text-muted">
                {p.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </section>
    </Container>
  )
}
