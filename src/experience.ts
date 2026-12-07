/**
 * Work and education history. Work comes from Piers' LinkedIn profile (December 2026),
 * education from his CV (October 2026). Edit here; the Experience page and the
 * About Piers timeline render it.
 *
 * Dates are "YYYY-MM". Education only has years, so those entries are marked
 * `yearsOnly` and use September–June as an approximate academic year.
 */
export interface Milestone {
  kind: 'work' | 'education'
  start: string
  /** null while it's ongoing. */
  end: string | null
  yearsOnly?: boolean
  organisation: string
  role: string
  /** e.g. Contract, Part-time. */
  employment?: string
  location?: string
  detail?: string
  summary: string
  highlights?: string[]
  /** Slugs of related case studies. */
  caseStudies?: string[]
  /** A photo, shown beside the entry instead of a logo. Only where there's no logo. */
  image?: string
  /** The organisation's logo (from public/logos/). Without a logo or photo, initials. */
  logo?: { src: string; /** For logos drawn in white. */ dark?: boolean }
  /** An image inside the card, after the summary. */
  figure?: { src: string; alt: string }
}

const items: Milestone[] = [
  // --- Work -----------------------------------------------------------------
  {
    kind: 'work',
    start: '2021-09',
    end: null,
    organisation: 'HubSpot',
    logo: { src: 'logos/hubspot.svg' },
    role: 'Senior Product Designer, Partner Sales',
    employment: 'Full-time',
    location: 'Dublin',
    summary:
      "Senior product designer for HubSpot's partner co-selling ecosystem, designing AI-powered B2B experiences for 5,000+ agency partners and internal sales teams, end to end from discovery to execution.",
    highlights: [
      'AI-powered partner matching, now influencing 15% of monthly closed-won revenue.',
      'Commission management redesign: release 1 cut support tickets by 62%.',
      'Voted 2025 department User Champion.',
    ],
    caseStudies: [
      'hubspot-partner-portfolio-overview',
      'delivering-24x-increase-in-product-adoption-in',
      'empowering-users-with-100-sox-compliant-predictive',
      'migrating-5-000-partners-from-legacy-loyalty',
    ],
  },
  {
    kind: 'work',
    start: '2019-01',
    end: '2025-01',
    organisation: 'UX Design Institute',
    logo: { src: 'logos/ux-design-institute.svg', dark: true },
    role: 'UX Design Mentor',
    employment: 'Contract',
    location: 'Dublin',
    summary:
      'Supported hundreds of new and upskilling designers with UX research and design fundamentals, helping them move beyond screens toward systems thinking and confident design rationale.',
    caseStudies: ['ux-design-institute-product-design-and-content'],
  },
  {
    kind: 'work',
    start: '2017-04',
    end: '2018-08',
    organisation: 'Accenture Song',
    logo: { src: 'logos/accenture.svg' },
    role: 'Lead UX Designer and Content Strategist',
    location: 'Dublin',
    summary:
      "Helped build Rothco's Strategic Design department, driving digital product strategy and user research for global brands.",
  },
  {
    kind: 'work',
    start: '2017-01',
    end: '2021-08',
    organisation: 'Accenture Song',
    logo: { src: 'logos/accenture.svg' },
    role: 'User Insights Lead',
    summary:
      'Digital product strategy and user research for global brands including White Claw, Google, Martell and the NHS, applying service design from discovery through launch and iteration.',
    highlights: [
      'Product owner for the White Claw US digital launch (2018–2021).',
      'Pivoted a Google programme for SME retailers from e-learning to strategy acceleration.',
      'Touchless, gesture-controlled retail pilot for Martell (2020–2021).',
    ],
    caseStudies: [
      'white-claw-giving-white-claw-some-bite',
      'google-helping-sme-retailers-recover-from-covid',
      'martell-designing-an-untouchable-experience-for-france',
      'nhs-helping-uk-citizens-safely-take-covid',
      'revolut-supporting-donations-to-ireland-s-leading',
    ],
  },
  {
    kind: 'work',
    start: '2013-08',
    end: '2017-04',
    organisation: 'Each & Other',
    logo: { src: 'logos/each-and-other.svg' },
    role: 'UX Designer & Content Strategist',
    location: 'Dublin',
    summary:
      'Led UX research, design and content strategy, growing multi-year client relationships with Dublin City Council, Aer Lingus and Concern.',
    highlights: [
      'Lead UX designer for SSE Airtricity, Dublin City Council, Aer Lingus, Concern and Bord Gáis.',
      'UX and content strategy for SuperValu, the Oireachtas, Google, PTSB, AIB, Zurich and more.',
    ],
    caseStudies: [
      'the-irish-parliament',
      'sse-airtricity',
      'aib-proving-the-value-of-ux-to',
      'dublin-city-council-connecting-ireland-s-largest',
      'aer-lingus-rebrand-expert-review',
      'supervalu-designing-an-omnichannel-strategy-for-one',
    ],
  },
  {
    kind: 'work',
    start: '2013-02',
    end: '2013-08',
    organisation: 'Epsilon',
    logo: { src: 'logos/epsilon.svg' },
    role: 'Senior Copywriter',
    location: 'Dublin',
    summary: 'Wrote onboarding email content for new Google AdWords users.',
  },
  {
    kind: 'work',
    start: '2012-07',
    end: '2013-01',
    organisation: 'Enterprise Ireland',
    logo: { src: 'logos/enterprise-ireland.webp', dark: true },
    role: 'Entrepreneur, New Frontiers Programme',
    location: 'Dublin',
    summary:
      "Won one of seven places on Enterprise Ireland's six-month programme for high-potential startups with The Sociable.",
  },
  {
    kind: 'work',
    start: '2010-09',
    end: '2016-02',
    organisation: 'Dublin City University',
    logo: { src: 'logos/dcu.webp' },
    role: 'Part-time Journalism Lecturer',
    employment: 'Part-time',
    summary:
      "Designed and taught DCU's first Digital Journalism module, and helped produce the School of Communications' annual research into PR's influence on print journalism.",
  },
  {
    kind: 'work',
    start: '2010-09',
    end: '2016-01',
    organisation: 'The Sociable',
    // A full square tile, so it's shown like a photo rather than padded like the other logos.
    image: 'logos/the-sociable.webp',
    figure: {
      src: 'photos/the-sociable-press.webp',
      alt: 'Logos of outlets that covered its stories: the Daily Business Post, The Irish Times, TechCrunch, The Next Web, Silicon Republic, VentureBeat and RTÉ',
    },
    role: 'Co-founder',
    location: 'Dublin',
    summary:
      'Co-founded a technology and culture site during the recession. Broke stories picked up by Wired, Forbes, The Washington Post and TechCrunch, won two awards, and sold the site in 2016.',
  },
  {
    kind: 'work',
    start: '2010-09',
    end: '2012-07',
    organisation: 'Arekibo Communications',
    logo: { src: 'logos/arekibo.svg' },
    role: 'Content Strategist',
    summary:
      "The agency's first content strategist, leading content design and production for clients including Electric Ireland, Microsoft Ireland, Dublin Airport Authority and the Irish Government.",
  },

  // --- Education ------------------------------------------------------------
  {
    kind: 'education',
    start: '2026-01',
    end: '2026-06',
    yearsOnly: true,
    organisation: 'NCAD',
    role: 'Professional Certificate in AI for Design',
    logo: { src: 'logos/ncad.webp' },
    detail: 'First Class Honours (1:1), Level 9',
    summary: 'Practical, exploratory and ethical integration of AI into the design process.',
  },
  {
    kind: 'education',
    start: '2023-09',
    end: '2024-06',
    yearsOnly: true,
    organisation: 'NCAD',
    role: 'Professional Diploma in Service Design',
    logo: { src: 'logos/ncad.webp' },
    detail: 'First Class Honours (1:1), Level 9',
    summary:
      'Thesis: designed and launched a national mentorship programme for laid-off tech talent, supporting 100+ workers and resulting in 2 successful hires in 3 months.',
    caseStudies: ['grow-remote-helping-laid-off-tech-workers', 'mater-hospital-supporting-patients-at-end-of'],
  },
  {
    kind: 'education',
    start: '2009-09',
    end: '2010-06',
    yearsOnly: true,
    organisation: 'Dublin City University',
    logo: { src: 'logos/dcu.webp' },
    role: 'M.A. in Journalism',
    detail: 'First Class Honours (1:1), Level 9',
    summary: 'Specialised in digital journalism, with a focus on integrating user-generated content.',
  },
  {
    kind: 'education',
    start: '2005-09',
    end: '2009-06',
    yearsOnly: true,
    organisation: 'Dublin City University',
    logo: { src: 'logos/dcu.webp' },
    role: 'B.Sc. in Multimedia',
    detail: 'First Class Honours (1:1), Level 8',
    summary: 'Digital media creation, website design and development, and user behaviour.',
  },
]

// --- Dates ------------------------------------------------------------------

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

const now = new Date()
/** The current month as a month index (years × 12 + month). */
const CURRENT_MONTH = now.getFullYear() * 12 + now.getMonth()

/** "2021-09" → a month index, for arithmetic. */
function monthIndex(ym: string): number {
  const [y, m] = ym.split('-').map(Number)
  return y! * 12 + (m! - 1)
}

const startOf = (m: Milestone) => monthIndex(m.start)
const endOf = (m: Milestone) => (m.end === null ? CURRENT_MONTH : monthIndex(m.end))

/**
 * Most recent first: ongoing roles at the top, then by when each one ended, then by start.
 * Ordering by end rather than start keeps courses taken alongside a current job (NCAD,
 * while at HubSpot) from looking as if they came after it.
 */
export const milestones: Milestone[] = [...items].sort(
  (a, b) =>
    Number(b.end === null) - Number(a.end === null) || endOf(b) - endOf(a) || startOf(b) - startOf(a),
)

function label(ym: string, yearsOnly: boolean | undefined): string {
  const [y, mo] = ym.split('-').map(Number)
  return yearsOnly ? String(y) : `${MONTHS[mo! - 1]} ${y}`
}

export function period(m: Milestone): string {
  const start = label(m.start, m.yearsOnly)
  if (m.end === null) return `${start} – Present`
  const end = label(m.end, m.yearsOnly)
  return start === end ? start : `${start} – ${end}`
}

const plural = (n: number, unit: string) => `${n} ${unit}${n === 1 ? '' : 's'}`

/**
 * How long it lasted, LinkedIn style ("4 yrs 3 mos"), counting both the first and last
 * month. Education only has years, so it's counted in whole years from those, and a
 * course that starts and ends in the same year gets none rather than a guess.
 */
export function duration(m: Milestone): string | null {
  if (m.yearsOnly) {
    const years = Number(label(m.end ?? m.start, true)) - Number(label(m.start, true))
    return years > 0 ? plural(years, 'yr') : null
  }
  const total = endOf(m) - startOf(m) + 1
  const y = Math.floor(total / 12)
  const mo = total % 12
  return [y > 0 && plural(y, 'yr'), mo > 0 && plural(mo, 'mo')].filter(Boolean).join(' ')
}

/** "Dublin City University" → "DCU"; names already in capitals (NCAD) stay as they are. */
export function initials(m: Milestone): string {
  if (/^[A-Z]{2,5}$/.test(m.organisation)) return m.organisation
  const words = m.organisation.split(/\s+/).filter((w) => /^[A-Z]/.test(w))
  return words
    .slice(0, 3)
    .map((w) => w[0])
    .join('')
}
