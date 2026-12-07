/**
 * Work and education history, from Piers' CV (October 2026).
 * Listed most recent first, by start year. Edit here; the Experience page renders it.
 */
export interface Milestone {
  kind: 'work' | 'education'
  start: number
  /** null while it's ongoing. Same as start for a single-year item. */
  end: number | null
  organisation: string
  role: string
  location?: string
  detail?: string
  summary: string
  highlights?: string[]
  /** Slugs of related case studies. */
  caseStudies?: string[]
}

export const milestones: Milestone[] = [
  {
    kind: 'education',
    start: 2026,
    end: 2026,
    organisation: 'NCAD',
    role: 'Professional Certificate in AI for Design',
    detail: 'First Class Honours (1:1), Level 9',
    summary: 'Practical, exploratory and ethical integration of AI into the design process.',
  },
  {
    kind: 'education',
    start: 2023,
    end: 2024,
    organisation: 'NCAD',
    role: 'Professional Diploma in Service Design',
    detail: 'First Class Honours (1:1), Level 9',
    summary:
      'Thesis: designed and launched a national mentorship programme for laid-off tech talent, supporting 100+ workers and resulting in 2 successful hires in 3 months.',
    caseStudies: ['grow-remote-helping-laid-off-tech-workers', 'mater-hospital-supporting-patients-at-end-of'],
  },
  {
    kind: 'work',
    start: 2021,
    end: null,
    organisation: 'HubSpot',
    role: 'Senior Product Designer',
    location: 'Dublin, Ireland (remote/hybrid)',
    summary:
      'Lead product designer for the HubSpot/Partner co-selling ecosystem, serving 5,000+ agency partners and internal sales teams, working in a product trio with engineering and product management.',
    highlights: [
      'Shipped an AI-powered deal-to-partner matching product (April 2025) now influencing 15% of monthly closed-won revenue.',
      'Redesigned commission management for 5,000 partners: release 1 cut support tickets by 62%.',
      'Voted the 2025/2026 department User Champion by colleagues.',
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
    start: 2019,
    end: null,
    organisation: 'UX Design Institute',
    role: 'UX Research & Design Mentor',
    location: 'Online',
    summary:
      'One of the most experienced mentors at UXDI, working with hundreds of students on UX research and design fundamentals.',
    caseStudies: ['ux-design-institute-product-design-and-content'],
  },
  {
    kind: 'work',
    start: 2017,
    end: 2021,
    organisation: 'Rothco (Accenture Interactive)',
    role: 'User Insights Lead',
    location: 'Dublin, Ireland',
    summary:
      'Led digital product strategy and execution for global brands, owning product vision across concurrent engagements for clients including Martell, White Claw, Google and the NHS.',
    highlights: [
      'Product owner for the White Claw US digital launch (2018–2021).',
      'Pivoted a Google programme for SME retailers from e-learning to a strategy acceleration programme.',
      'Designed a touchless, gesture-controlled retail pilot for Martell (2020–2021).',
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
    start: 2013,
    end: 2017,
    organisation: 'Each & Other',
    role: 'UX and Content Designer',
    location: 'Dublin, Ireland',
    summary:
      'Led UX design and strategy for digital products across public sector, energy and financial services clients.',
    highlights: [
      'Led the end-to-end redesign of the Oireachtas (Irish Parliament) website (2015–2016).',
      'Redesigned the SSE Airtricity sales flow to reduce abandonment.',
      'Banking and public sector work for AIB, PTSB, Dublin City Council and Dublin Bus.',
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
    kind: 'education',
    start: 2009,
    end: 2010,
    organisation: 'Dublin City University',
    role: 'M.A. in Journalism',
    detail: 'First Class Honours (1:1), Level 9',
    summary: 'Specialised in digital journalism, with a focus on integrating user-generated content.',
  },
  {
    kind: 'education',
    start: 2005,
    end: 2009,
    organisation: 'Dublin City University',
    role: 'B.Sc. in Multimedia',
    detail: 'First Class Honours (1:1), Level 8',
    summary: 'Digital media creation, website design and development, and user behaviour.',
  },
]

export function period(m: Milestone): string {
  if (m.end === null) return `${m.start} – Present`
  return m.end === m.start ? String(m.start) : `${m.start} – ${m.end}`
}

export const CURRENT_YEAR = new Date().getFullYear()

/** The calendar years an item covers on the timeline, oldest first. An end year is when it finished, so it isn't covered. */
export function coveredYears(m: Milestone): { from: number; to: number } {
  const to = m.end === null ? CURRENT_YEAR : Math.max(m.start, m.end - 1)
  return { from: m.start, to }
}

/** How long the tenure lasted, e.g. "4 years", "5+ years" while ongoing. */
export function duration(m: Milestone): string {
  const years = (m.end ?? CURRENT_YEAR) - m.start
  if (years < 1) return m.end === null ? 'Started this year' : 'Under a year'
  const label = `${years} year${years === 1 ? '' : 's'}`
  return m.end === null ? `${years}+ years` : label
}
