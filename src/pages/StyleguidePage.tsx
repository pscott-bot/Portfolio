import { Container } from '../components/Container'
import { HiveField } from '../components/HiveField'
import { Icon } from '../components/Icon'
import { LogoTile } from '../components/LogoTile'
import { Markdown } from '../components/Markdown'
import { MetricsTable } from '../components/MetricsTable'
import { TimelineNode } from '../components/TimelineNode'
import { href } from '../router'

/**
 * Every pattern used on the site, live, from the site's own classes (src/index.css) and
 * components, so this page always matches. Not linked from the site.
 */

interface Pattern {
  name: string
  /** The classes or component to use, as written in the markup. */
  code: string
  example: React.ReactNode
  use: string
  usedOn: string
  avoid?: string
  /** Lay the example out as a block (full width) rather than a row of items. */
  block?: boolean
}

interface Group {
  id: string
  title: string
  intro: string
  patterns: Pattern[]
}

const COLOURS = [
  { token: 'paper', hex: '#0e0a1c', use: 'Page background' },
  { token: 'surface', hex: '#161127', use: 'Cards and panels' },
  { token: 'ink', hex: '#eeeaf8', use: 'Text, filled buttons, section rules' },
  { token: 'muted', hex: '#aaa3c4', use: 'Supporting text, meta' },
  { token: 'rule', hex: '#2b2445', use: 'Borders and row rules' },
  { token: 'accent', hex: '#b3a4ff', use: 'Labels, links, hover, bullets' },
  { token: 'accent-soft', hex: '#231b45', use: 'Callouts, badges, initials' },
]

const TYPE = [
  { name: 'Hero title', code: 'hero-title', sample: 'Product design', usedOn: 'Homepage banner only' },
  { name: 'Page title', code: 'page-title', sample: 'All work', usedOn: 'The h1 of every other page' },
  { name: 'Section title', code: 'section-title', sample: 'Selected work', usedOn: 'Major sections, under a dark rule' },
  { name: 'Sub-section title', code: 'subsection-title', sample: 'Frame the problem', usedOn: 'Steps, work rows, next case study' },
  { name: 'Card title', code: 'card-title', sample: 'Senior Product Designer', usedOn: 'Cards, timeline, CV' },
  { name: 'Lead', code: 'text-[clamp(20px,2.2vw,26px)] leading-snug', sample: 'One line that sets up the page.', usedOn: 'Case study intro' },
  { name: 'Body', code: 'text-[17px] leading-relaxed (the default)', sample: 'Body text for paragraphs and lists.', usedOn: 'Everywhere' },
  { name: 'Small', code: 'text-[15px]', sample: 'Tile descriptions and contact details.', usedOn: 'Tiles, CV details, case study meta (text-sm)' },
  { name: 'Label', code: 'label (12px, uppercase, tracked)', sample: '2021 to present', usedOn: 'Kickers, dates, nav, buttons' },
]

const CTA_RULES = [
  'One primary button per view. Everything else is a secondary button or a link.',
  'Buttons are for actions (open, download); links are for going somewhere to read.',
  'Say what happens, verb first and short: "View case", "Download PDF", not "Click here".',
  'Arrows: → goes to another page, ↓ moves down this one, ← goes back. Icons only for files and contact (PDF, email).',
  'Links that open a new tab say so to screen readers: "(opens in a new tab)".',
]

const GROUPS: Group[] = [
  {
    id: 'motifs',
    title: 'Hive motifs',
    intro: 'The hexagon, from the hive, is the site’s one decorative idea. It turns up small and often, never as a big graphic.',
    patterns: [
      {
        name: 'Hive banner',
        code: 'shimmer + <HiveField />',
        block: true,
        example: (
          <div className="shimmer h-40 w-full">
            <HiveField />
            <p className="relative p-6 font-display text-[28px] leading-tight">Move the cursor over this banner</p>
          </div>
        ),
        use: 'The dark blue to purple banner, with a honeycomb that follows the cursor. The header and footer bars use the same colour, without the hive.',
        usedOn: 'Homepage hero, header, footer contact bar.',
        avoid: 'More banners: one per page at most.',
      },
      {
        name: 'Hexagon bullets',
        code: 'hex-list pl-5 space-y-2',
        example: (
          <ul className="hex-list space-y-2 pl-5">
            <li>A list item, with a small accent hexagon</li>
            <li>Another item</li>
          </ul>
        ),
        use: 'Every bulleted list. In print (the CV PDF) they become plain bullets.',
        usedOn: 'Cards, CV, How I work, long-form text.',
      },
      {
        name: 'Cut-corner image',
        code: 'hex-image',
        example: <div className="hex-image aspect-[16/10] w-64 bg-rule" />,
        use: 'Every photo and screenshot: its corners cut at the hexagon’s angle, so no picture is lost.',
        usedOn: 'Covers, card images, case study images.',
      },
      {
        name: 'Hexagon buttons',
        code: 'hex-button (inside btn-primary, btn-secondary)',
        example: (
          <>
            <span className="btn-primary">Filled</span>
            <span className="btn-secondary">Outlined</span>
          </>
        ),
        use: 'The pointed ends on buttons. Use them through the button classes below, not on their own.',
        usedOn: 'Buttons.',
      },
      {
        name: 'Step number',
        code: 'hex-outline label grid size-11 place-items-center text-accent',
        example: (
          <>
            <p className="hex-outline label grid size-11 place-items-center text-accent tabular-nums">01</p>
            <p className="hex-outline label grid size-11 place-items-center text-accent tabular-nums">02</p>
          </>
        ),
        use: 'Numbering the steps of a process: two digits in an outlined hexagon.',
        usedOn: 'How I work.',
      },
      {
        name: 'Timeline node',
        code: '<TimelineNode kind="work" | "education" />',
        example: (
          <>
            <span className="relative block size-9">
              <TimelineNode kind="work" className="top-0 left-0" />
            </span>
            <span className="relative block size-9">
              <TimelineNode kind="education" className="top-0 left-0" />
            </span>
          </>
        ),
        use: 'A point on the timeline: filled with a briefcase for work, outlined with a cap for education.',
        usedOn: 'About timeline.',
      },
    ],
  },
  {
    id: 'boxes',
    title: 'Boxes',
    intro: 'One pattern per kind of box. Ruled rows (below) are used where a list doesn’t need boxes.',
    patterns: [
      {
        name: 'Card',
        code: 'card + card-title',
        block: true,
        example: (
          <div className="card w-full max-w-[32rem]">
            <p className="label text-accent">Kicker</p>
            <h3 className="card-title mt-1">Card title</h3>
            <p className="label mt-1 text-muted">Meta · 2021 to present</p>
            <p className="mt-3">Body text. Then a list, then a footer after a divider.</p>
            <ul className="hex-list mt-4 space-y-2 pl-5">
              <li>A highlight</li>
            </ul>
            <div className="mt-5 border-t border-rule pt-4">
              <span className="chip">A related link</span>
            </div>
          </div>
        ),
        use: 'An item with its own content: a role, a principle, a story. In order: media, kicker, title, meta, body, list, footer. Each part is optional.',
        usedOn: 'About timeline, About and Working with me cards, How I work, CV.',
        avoid: 'Boxes inside boxes, and cards for one-line items (use ruled rows).',
      },
      {
        name: 'Callout',
        code: 'callout (automatic for > quotes in .prose)',
        block: true,
        example: (
          <div className="callout max-w-[32rem]">
            An aside that should stand out from the text around it: a quote, or the constraints of a project.
          </div>
        ),
        use: 'An aside within a page, to stand out from the text around it.',
        usedOn: 'Case study constraints, quotes in long-form text.',
        avoid: 'More than one or two per page.',
      },
      {
        name: 'Logo tile',
        code: '<LogoTile logo name size="sm" | "lg" />',
        example: (
          <>
            <LogoTile logo={{ src: 'logos/hubspot.svg' }} name="HubSpot" className="flex" />
            <LogoTile logo={{ src: 'logos/shift-nudge.png', dark: true }} name="Shift Nudge" className="flex" />
            <LogoTile name="Example Organisation" className="flex" />
            <LogoTile logo={{ src: 'logos/hubspot.svg' }} name="HubSpot" size="lg" className="flex" />
          </>
        ),
        use: 'An organisation beside its entry: a white tile, a dark one for logos drawn in white, or initials where there’s no logo.',
        usedOn: 'About timeline, CV.',
      },
      {
        name: 'Badge',
        code: 'badge',
        example: <span className="badge">Current</span>,
        use: 'A short status label. Not clickable.',
        usedOn: 'About timeline ("Current").',
        avoid: 'Anything clickable: use a chip.',
      },
    ],
  },
  {
    id: 'lists',
    title: 'Lists and data',
    intro: 'Lists separated by rules. A dark rule (border-ink) starts a major section; a light one (border-rule) separates rows within it.',
    patterns: [
      {
        name: 'Section head',
        code: 'border-t border-ink pt-5 + section-title',
        block: true,
        example: (
          <div className="w-full border-t border-ink pt-5">
            <p className="section-title">Section title</p>
          </div>
        ),
        use: 'The start of a major section: a dark rule above a large title, with any controls (a filter) to the right.',
        usedOn: 'Homepage, Work page, case study sections, this page.',
      },
      {
        name: 'Ruled rows',
        code: 'border-t border-rule py-10 md:grid-cols-[12rem_1fr]',
        block: true,
        example: (
          <ol className="w-full">
            {['Frame the problem', 'Research'].map((t, i) => (
              <li key={t} className="grid gap-4 border-t border-rule py-6 md:grid-cols-[8rem_1fr]">
                <p className="hex-outline label grid size-11 place-items-center text-accent tabular-nums">0{i + 1}</p>
                <p className="subsection-title">{t}</p>
              </li>
            ))}
          </ol>
        ),
        use: 'A list of substantial items without boxes: a label or number on the left, content on the right.',
        usedOn: 'How I work steps, Work page rows, case study sections, Contact.',
      },
      {
        name: 'Fact columns',
        code: 'grid border-t border-rule md:grid-cols-3, md:border-r between',
        block: true,
        example: (
          <ul className="grid w-full border-t border-rule md:grid-cols-3">
            {['Strategy', 'Working at scale', 'Craft'].map((t) => (
              <li key={t} className="border-b border-rule py-5 md:border-r md:border-b-0 md:px-5 md:first:pl-0 md:last:border-r-0">
                <p className="font-display text-[22px] leading-tight">{t}</p>
                <p className="mt-1 text-muted">One or two lines of detail.</p>
              </li>
            ))}
          </ul>
        ),
        use: 'A few short points side by side, ruled apart.',
        usedOn: 'Homepage (the skillset, under the banner).',
      },
      {
        name: 'Metrics table',
        code: '<MetricsTable metrics />',
        block: true,
        example: (
          <div className="w-full">
            <MetricsTable
              metrics={[
                { value: '24x', label: 'Increase in product adoption' },
                { value: '7 months', label: 'From discovery to launch' },
              ]}
            />
          </div>
        ),
        use: 'Results in numbers: a big figure, then what it means.',
        usedOn: 'Case study results.',
      },
      {
        name: 'Meta list',
        code: 'dl flex gap-x-10 border-t border-rule pt-5 text-sm',
        block: true,
        example: (
          <dl className="flex w-full flex-wrap gap-x-10 gap-y-4 border-t border-rule pt-5 text-sm">
            <div>
              <dt className="text-muted">Year</dt>
              <dd className="font-medium">2025</dd>
            </div>
            <div>
              <dt className="text-muted">Disciplines</dt>
              <dd className="font-medium">Product Design, Research</dd>
            </div>
          </dl>
        ),
        use: 'A few facts about a page’s subject, under its title.',
        usedOn: 'Case study header. (The CV uses a two-column version for contact details.)',
      },
      {
        name: 'Logo wall',
        code: 'max-h-full object-contain opacity-80 brightness-0 invert',
        example: (
          <>
            {['hubspot.svg', 'accenture.svg', 'each-and-other.svg'].map((l) => (
              <img key={l} src={`logos/${l}`} alt="" className="h-8 max-w-[120px] object-contain opacity-80 brightness-0 invert" />
            ))}
          </>
        ),
        use: 'A row of employer or client logos, all in white, with no boxes.',
        usedOn: 'Homepage.',
        avoid: 'Logos beside an entry: use logo tiles.',
      },
    ],
  },
  {
    id: 'media',
    title: 'Media',
    intro: 'Every picture uses cut corners (hex-image). Ratios are fixed per place so rows line up.',
    patterns: [
      {
        name: 'Cover and tile images',
        code: 'hex-image aspect-[21/9] | [4/3] | [16/10] | [3/2]',
        example: (
          <>
            {['21/9', '4/3', '16/10', '3/2'].map((r) => (
              <div key={r} className="w-40">
                <div className="hex-image w-full bg-rule" style={{ aspectRatio: r.replace('/', ' / ') }} />
                <p className="label mt-2 text-muted">{r}</p>
              </div>
            ))}
          </>
        ),
        use: '21:9 for a page’s hero image, 4:3 for homepage work, 16:10 for Work page covers, 3:2 inside cards.',
        usedOn: 'About, How I work, homepage, Work page, cards.',
      },
      {
        name: 'Long-form images',
        code: 'automatic in .prose (Markdown)',
        block: true,
        example: (
          <p className="text-muted">
            Images on their own line in a case study become wide media blocks, and open full screen when clicked.
          </p>
        ),
        use: 'Pictures in case studies and Notion text.',
        usedOn: 'Case studies, About.',
      },
    ],
  },
  {
    id: 'ctas',
    title: 'Calls to action',
    intro: 'How each call to action looks, and when to use it.',
    patterns: [
      {
        name: 'Primary button',
        code: 'btn-primary',
        example: (
          <a href={href.cv} className="btn-primary">
            <Icon name="description" />
            View or download my CV
          </a>
        ),
        use: 'The one main action in a view: what you most want a visitor to do next.',
        usedOn: 'Homepage hero.',
        avoid: 'More than one in a view, or one on every item in a list. Use a secondary button for those.',
      },
      {
        name: 'Secondary button',
        code: 'btn-secondary',
        example: (
          <>
            <a href={href.workIndex} className="btn-secondary">
              View case <span aria-hidden="true">→</span>
            </a>
            <a href={href.cv} className="btn-secondary">
              <Icon name="picture_as_pdf" />
              Download PDF
            </a>
          </>
        ),
        use: 'An action on each item in a list (open a case study), or a file to download.',
        usedOn: 'Work page selected rows, CV page.',
        avoid: 'Next to a primary button with a competing action. Downloads get an icon; onward actions end in →.',
      },
      {
        name: 'Onward link',
        code: 'link-more',
        example: (
          <>
            <a href={href.workIndex} className="link-more">
              All case studies <span aria-hidden="true">→</span>
            </a>
            <a href={href.home} className="link-more">
              See selected work <span aria-hidden="true">↓</span>
            </a>
          </>
        ),
        use: 'A standalone link after a section, to see more of what it shows. Ends in → to go to another page, ↓ to jump down this one.',
        usedOn: 'Homepage: hero, experience, selected work.',
        avoid: 'Inside a sentence (use a text link) or for the main action (use a button).',
      },
      {
        name: 'Text link',
        code: 'link',
        example: (
          <p>
            Portfolio:{' '}
            <a href={href.home} className="link">
              pscott-bot.github.io/Portfolio
            </a>
          </p>
        ),
        use: 'A link in interface text: contact details, a short line or a label.',
        usedOn: 'CV contact details.',
        avoid: 'Long-form paragraphs, where it can get lost: use a prose link.',
      },
      {
        name: 'Prose link',
        code: 'link-prose (automatic in .prose)',
        example: (
          <p className="max-w-[34rem]">
            The thesis project became a{' '}
            <a href={href.workIndex} className="link-prose">
              national mentorship programme
            </a>{' '}
            for laid-off tech workers.
          </p>
        ),
        use: 'A link within long-form text, in accent so it stands out in a paragraph. Links in case studies and Notion text get it automatically.',
        usedOn: 'Case studies, About and How I work text.',
        avoid: 'Short interface text, where accent links compete with buttons.',
      },
      {
        name: 'Back link',
        code: 'link-back',
        example: (
          <a href={href.workIndex} className="link-back">
            ← All work
          </a>
        ),
        use: 'A quiet way back up a level, above the page title. Starts with ←.',
        usedOn: 'Case studies, the page-not-found page.',
        avoid: 'Anywhere but the top of a page.',
      },
      {
        name: 'Card link',
        code: 'group + card-link-title',
        example: (
          <a href={href.workIndex} className="group block w-full max-w-[18rem]">
            <div className="hex-image aspect-[16/10] bg-rule" />
            <p className="label mt-4 text-muted">2024</p>
            <h3 className="card-link-title mt-1 font-display text-[22px] leading-snug">A case study title</h3>
          </a>
        ),
        use: 'A whole tile that opens one page: picture, meta and title all in one link. The title turns accent and underlined on hover.',
        usedOn: 'Homepage selected work, Work page "More work".',
        avoid: 'A button or a second link inside the card: one card, one link.',
      },
      {
        name: 'Row link',
        code: 'group + group-hover:text-accent',
        block: true,
        example: (
          <a href={href.workIndex} className="group block w-full border-t border-ink pt-5">
            <p className="text-sm font-medium text-muted">Next case study</p>
            <p className="subsection-title mt-2 group-hover:text-accent">
              A case study title <span aria-hidden="true">→</span>
            </p>
          </a>
        ),
        use: 'One big next step at the end of a page, or a list of contact routes: a small label above a sub-section title (smaller in a list, as on Contact).',
        usedOn: 'End of each case study, Contact page.',
        avoid: 'Lists of more than a few items: use card links.',
      },
      {
        name: 'Chip',
        code: 'chip',
        example: (
          <>
            <button type="button" className="chip" aria-pressed="true">
              All
            </button>
            <button type="button" className="chip" aria-pressed="false">
              Research
            </button>
            <a href={href.workIndex} className="chip">
              A related case study
            </a>
          </>
        ),
        use: 'Small choices: filters (filled when selected) and short lists of related links.',
        usedOn: 'Work page filters, case-study links on the About timeline.',
        avoid: 'A single main action: use a button.',
      },
    ],
  },
  {
    id: 'navigation',
    title: 'Navigation',
    intro: 'Not calls to action: these frame every page. Both are on this page, at the top and bottom of the screen.',
    patterns: [
      {
        name: 'Header',
        code: '<SiteHeader /> (shimmer, sticky)',
        example: (
          <nav aria-label="Example" className="flex items-center gap-4">
            <span className="label text-[12px]! underline decoration-2 underline-offset-[6px]">Current page</span>
            <span className="label text-[12px]! text-ink">Other page</span>
          </nav>
        ),
        use: 'Name and role on the left, page links on the right, in labels. The current page is underlined. On phones, a Menu button opens a list.',
        usedOn: 'Every page.',
      },
      {
        name: 'Contact bar',
        code: '<ContactBar /> (shimmer, sticky)',
        example: (
          <p className="flex items-center gap-6 text-sm">
            <span className="text-muted">© 2026 Piers Scott</span>
            <span className="inline-flex items-center gap-2">
              <Icon name="mail" />
              Contact
            </span>
            <span>LinkedIn</span>
            <span className="btn-secondary py-2">
              <Icon name="description" />
              CV
            </span>
          </p>
        ),
        use: 'Copyright, contact links and a CV button, stuck to the bottom of the screen. On phones the copyright moves to a second line. It does the footer’s job: there’s no other footer.',
        usedOn: 'Every page (not in print).',
      },
    ],
  },
  {
    id: 'prose',
    title: 'Long-form text',
    intro: 'Case studies and pages imported from Notion are Markdown, styled by .prose. Write plain Markdown and these styles follow.',
    patterns: [
      {
        name: 'Prose',
        code: '<Markdown> (.prose)',
        block: true,
        example: (
          <Markdown className="max-w-[36rem]">
            {
              '## A heading\n\nA paragraph with a [link](#/work), **bold** text and a list:\n\n- One point\n- Another point\n\n> A quote becomes a callout.'
            }
          </Markdown>
        ),
        use: 'Long-form text: headings, paragraphs, lists, quotes, tables and images.',
        usedOn: 'Case studies, About, How I work, Working with me.',
      },
    ],
  },
]

const NAV = [
  { id: 'colour', title: 'Colour' },
  { id: 'type', title: 'Type' },
  ...GROUPS.map((g) => ({ id: g.id, title: g.title })),
]

/** Jump to a section without touching the hash, which drives the routes. */
function jump(id: string) {
  return (e: React.MouseEvent) => {
    e.preventDefault()
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}

function GroupHead({ id, title, intro }: { id: string; title: string; intro: string }) {
  return (
    <div className="scroll-mt-24 border-t border-ink pt-5" id={id}>
      <h2 id={`${id}-title`} className="section-title">{title}</h2>
      <p className="mt-4 max-w-[44rem] text-muted">{intro}</p>
    </div>
  )
}

function PatternRow({ p }: { p: Pattern }) {
  return (
    <li className="grid gap-5 border-t border-rule py-10 first:border-t-0 md:grid-cols-[14rem_1fr] md:gap-10">
      <div>
        <h3 className="card-title">{p.name}</h3>
        <code className="mt-2 block font-mono text-sm break-words text-accent">{p.code}</code>
      </div>
      <div className="min-w-0">
        <div className={`card ${p.block ? 'overflow-hidden' : 'flex flex-wrap items-center gap-x-8 gap-y-5'}`}>{p.example}</div>
        <dl className="mt-5 grid gap-x-6 gap-y-3 sm:grid-cols-[7rem_1fr]">
          <dt className="label pt-1 text-muted">Use for</dt>
          <dd>{p.use}</dd>
          <dt className="label pt-1 text-muted">Used on</dt>
          <dd className="text-muted">{p.usedOn}</dd>
          {p.avoid && (
            <>
              <dt className="label pt-1 text-muted">Avoid</dt>
              <dd className="text-muted">{p.avoid}</dd>
            </>
          )}
        </dl>
      </div>
    </li>
  )
}

/** Every pattern on the site, and when to use it. Not linked from the site. */
export function StyleguidePage() {
  return (
    <Container className="pt-12 pb-20 md:pt-16">
      <p className="label text-accent">Styleguide</p>
      <h1 className="page-title mt-2">Patterns</h1>
      <p className="mt-6 max-w-[42rem] text-lg leading-relaxed text-muted">
        Every pattern used on the site, and when to use it. The examples are built from the site’s own classes
        (src/index.css) and components, so this page always matches the site.
      </p>
      <nav aria-label="Styleguide sections" className="mt-8 flex flex-wrap gap-2">
        {NAV.map((n) => (
          <a key={n.id} href={href.styleguide} onClick={jump(n.id)} className="chip">
            {n.title}
          </a>
        ))}
      </nav>

      <section aria-labelledby="colour-title" className="mt-14">
        <div className="scroll-mt-24 border-t border-ink pt-5" id="colour">
          <h2 id="colour-title" className="section-title">
            Colour
          </h2>
          <p className="mt-4 max-w-[44rem] text-muted">
            A dark theme. Use the tokens (bg-surface, text-muted, border-rule…), never raw colours. In print (the CV PDF)
            the same tokens switch to a light set.
          </p>
        </div>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {COLOURS.map((c) => (
            <li key={c.token} className="border border-rule">
              <div className="h-20 border-b border-rule" style={{ background: `var(--color-${c.token})` }} />
              <div className="p-4">
                <p className="font-medium">{c.token}</p>
                <p className="font-mono text-sm text-muted">{c.hex}</p>
                <p className="mt-1 text-sm text-muted">{c.use}</p>
              </div>
            </li>
          ))}
          <li className="border border-rule">
            <div className="shimmer h-20 border-b border-rule" />
            <div className="p-4">
              <p className="font-medium">banner</p>
              <p className="font-mono text-sm text-muted">shimmer</p>
              <p className="mt-1 text-sm text-muted">Header, footer, homepage hero</p>
            </div>
          </li>
        </ul>
      </section>

      <section aria-labelledby="type-title" className="mt-16">
        <div className="scroll-mt-24 border-t border-ink pt-5" id="type">
          <h2 id="type-title" className="section-title">
            Type
          </h2>
          <p className="mt-4 max-w-[44rem] text-muted">
            Two families: Inter Tight, heavy and tight, for headings (font-display); Inter for everything else. Body text
            is 17px.
          </p>
        </div>
        <ul className="mt-8">
          {TYPE.map((t) => (
            <li key={t.name} className="grid gap-3 border-t border-rule py-6 first:border-t-0 md:grid-cols-[14rem_1fr] md:gap-10">
              <div>
                <p className="font-medium">{t.name}</p>
                <p className="text-sm text-muted">{t.usedOn}</p>
              </div>
              <div className="min-w-0">
                <p className={t.code.split(' (')[0]}>{t.sample}</p>
                <code className="mt-2 block font-mono text-sm break-words text-accent">{t.code}</code>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {GROUPS.map((g) => (
        <section key={g.id} aria-labelledby={`${g.id}-title`} className="mt-16">
          <GroupHead id={g.id} title={g.title} intro={g.intro} />
          {g.id === 'ctas' && (
            <ul className="hex-list mt-6 max-w-[44rem] space-y-2 pl-5">
              {CTA_RULES.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          )}
          <ul className="mt-4">
            {g.patterns.map((p) => (
              <PatternRow key={p.name} p={p} />
            ))}
          </ul>
        </section>
      ))}
    </Container>
  )
}
