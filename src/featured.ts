/**
 * Homepage copy for the agency-style layout (see the design brief). Every line here is
 * taken from Piers' own content: the case studies in Notion, src/experience.ts (from
 * LinkedIn) and the Notion "How I work" page.
 * Gaps are left out rather than filled.
 */

export const hero = {
  line: 'Product, strategy and service design, grounded in research.',
  /** With ?c=Name in the link, the headline greets that company instead. */
  greeting: (company: string) =>
    `Hello ${company}, looking for product, strategy and service design, grounded in research?`,
  // Breadth (many agency clients) and scale (HubSpot), kept high level: the boxes below give the detail.
  support:
    "A decade of bringing clarity and vision to ambitious problems, from start-ups to international brands. I shape product direction from discovery to launch, working closely with engineering, product and go-to-market teams to deliver measurable impact.",
}

/**
 * The company named in the link, as in ?c=Revolut, for a personalised headline. Only
 * letters, numbers, spaces and a little punctuation, up to 40 characters; anything
 * else means no greeting.
 */
export function companyFromUrl(search = window.location.search): string | null {
  const raw = new URLSearchParams(search).get('c')?.trim().replace(/\s+/g, ' ')
  if (!raw || raw.length > 40 || !/^[\p{L}\p{N} &.'’-]+$/u.test(raw)) return null
  return raw
}

export interface Proof {
  /** Also the Work page tag the box links to, so the two always match. */
  label: string
  detail: string
}

/**
 * The skillset, under the banner: one box per pillar in the header and headline
 * (Product, Strategy, Service), each led by what it gives the reader. The proof lives
 * in the case studies. Keep the three in step if any of them change.
 */
export const proof: Proof[] = [
  {
    label: 'Product Design',
    detail:
      'Products people choose to use. I turn complex workflows into tools that earn adoption, and show the difference in the numbers the business cares about.',
  },
  {
    label: 'Strategy',
    detail:
      'Direction teams can rally behind. I bring research, stakeholders and business goals together, so the right thing gets built and everyone knows why.',
  },
  {
    label: 'Service Design',
    detail:
      'Experiences that hold together end to end. I look past the screen to the people, processes and handoffs behind it, so every part of the journey works.',
  },
]

export const clients = {
  label: 'Selected clients, through agency work',
  names: ['AIB', 'Dublin City Council', 'NHS', 'Revolut', 'Aer Lingus', 'Houses of the Oireachtas'],
  /**
   * From Wikimedia, in public/logos/. `colour` keeps a logo that can't be turned white (a solid
   * box). `center` centres a small square logo in its cell.
   */
  logos: {
    // Supplied by Piers (purple on white), converted to white on transparent like the others,
    // then recomposed with "AIB" beside the mark rather than under it (aib.png is the original).
    AIB: { src: 'logos/aib-horizontal.png' },
    'Dublin City Council': { src: 'logos/dublin-city-council.svg' },
    // Reversed: a white box with the letters cut out.
    NHS: { src: 'logos/nhs.svg' },
    Revolut: { src: 'logos/revolut.svg' },
    'Aer Lingus': { src: 'logos/aer-lingus.svg' },
    'Houses of the Oireachtas': { src: 'logos/oireachtas.svg' },
  } as Record<string, { src: string; colour?: boolean; center?: boolean }>,
}

export interface Metric {
  value: string
  label: string
}

export interface Featured {
  slug: string
  name: string
  /** One-line tension or constraint: the problem, not the background. */
  tension: string
  /** One headline result for the card. */
  result: string
  /** The case study's result metrics, shown as a table on its page. */
  metrics: Metric[]
}

/** Selected work on the homepage, in this order, and first in the full list. */
/** Newest first, by each case study's year. */
export const selectedWork = [
  'delivering-24x-increase-in-product-adoption-in', // 2025-2026
  'mater-hospital-supporting-patients-at-end-of', // 2023
  'martell-designing-an-untouchable-experience-for-france', // 2021
  'dublin-city-council-connecting-ireland-s-largest', // 2018
  'the-irish-parliament', // 2016
]

/** Card and case-study copy: a short name, the tension, the result and its metrics. */
export const featured: Featured[] = [
  {
    // From the case study: the brief and its Results section. No metrics in the source.
    slug: 'mater-hospital-supporting-patients-at-end-of',
    name: 'Mater Hospital end-of-life care',
    tension:
      "The Mater's guidance on symptom control at the end of life was on the intranet, but poorly accessed and implemented day to day.",
    result: "Handed to the Mater's Service Design team, who finalised it for use.",
    metrics: [],
  },
  {
    slug: 'enabling-partner-success-with-ai-co-pilots',
    name: 'PDM Workspace and AI Co-pilots',
    tension:
      'Partner Development Managers ran books of up to 150 partners with no consolidated view of which ones needed attention.',
    result: '35% daily active users in open beta.',
    metrics: [
      { value: '35%', label: 'Daily active users in open beta' },
      { value: '2 personas', label: 'Decoupled from a single role, enabling bespoke design for each operating model' },
      { value: 'H1 2026', label: 'Expansion to Core and Strategic PDMs underway' },
    ],
  },
  {
    slug: 'delivering-24x-increase-in-product-adoption-in',
    name: 'Partner Matching',
    tension:
      'Reps are measured on close rate, so adding an unfamiliar partner to a deal put their targets at risk.',
    result: 'Usage on shared deals rose from 0.5% to 20%, a 24x increase.',
    metrics: [
      { value: '24x', label: 'Increase in attach rate from Phase 1 launch' },
      { value: '20%', label: 'Tool usage on shared deals, up from 0.5%' },
      { value: '31%', label: 'Tool usage across all deals' },
      { value: '29%', label: 'Average increase in deal size when a partner is attached through the tool' },
    ],
  },
  {
    slug: 'nhs-helping-uk-citizens-safely-take-covid',
    name: 'NHS at-home COVID-19 test',
    tension:
      'A complicated test that could cause injury if misused, for people who might not trust the government asking them to report it.',
    result: 'Tested with over 100 participants across the UK and launched in November 2020.',
    metrics: [
      { value: '100+', label: 'Participants across the UK in testing' },
      { value: '6 pages', label: 'Instruction booklet, included in each test kit' },
      { value: 'Nov 2020', label: 'Launched' },
    ],
  },
  {
    slug: 'aib-proving-the-value-of-ux-to',
    name: 'AIB website',
    tension: 'A cautious bank needed proof that a UX-led redesign would work before committing to one.',
    result: "The homepage redesign launched publicly, and its strategy and principles are being used to redesign AIB's digital services.",
    metrics: [],
  },
  {
    slug: 'the-irish-parliament',
    name: 'Houses of the Oireachtas',
    tension:
      'Half a dozen databases and thousands of words of legacy content, serving TDs, Senators, civil servants, media and the public, and meeting none of their needs.',
    result: 'Redesigned around streaming video, open APIs and live alerts, and invited back to take it into development.',
    metrics: [
      { value: '2,000+', label: 'Site survey responses, alongside interviews and testing' },
      { value: '5 personas', label: 'Three primary and two served: the first picture of who used the site' },
    ],
  },
  {
    slug: 'dublin-city-council-connecting-ireland-s-largest',
    name: 'Dublin City Council',
    tension:
      'A recession-hit council with a frozen budget, and a site team with no power to decide what went on the site.',
    result: 'A five-year strategy the Council used as the basis for its 2017 tender to redesign its services and site.',
    metrics: [
      { value: '500,000+', label: 'People the Council serves' },
      { value: '3 years', label: 'Strategic partnership, grown from a request to review the homepage' },
      { value: '5 years', label: 'Business and digital strategy, adopted as the basis for the 2017 tender' },
    ],
  },
  {
    slug: 'martell-designing-an-untouchable-experience-for-france',
    name: 'Martell',
    tension:
      'Sampling sells cognac, but after lockdown, airport shoppers no longer wanted to talk to staff.',
    result: 'Built as a temporary pandemic pop-up, the touchless tasting became a permanent fixture of the Changi Airport store.',
    metrics: [
      { value: 'Permanent', label: 'Fixture of the Changi Airport store, after launching as a temporary pop-up' },
    ],
  },
]

export const services = [
  {
    title: 'Complex B2B workflows',
    // src/experience.ts, HubSpot highlights.
    text: 'Commission management at HubSpot: the first release of the redesign cut support tickets by 62%.',
  },
  {
    title: 'Partner and co-selling ecosystems',
    text: 'AI-powered partner matching at HubSpot, now influencing 15% of monthly closed-won revenue.',
  },
  {
    title: 'Design mentoring',
    text: 'Six years mentoring new and upskilling designers at the UX Design Institute, beyond screens and toward systems thinking.',
  },
]

/** Principles from the brief; each sentence is from Piers' Notion "How I work" page. */
export const principles = [
  {
    title: 'Work with stakeholders, not for them.',
    text: 'I work closely with product, engineering and leadership to align on strategy, scope and intent.',
  },
  {
    title: 'Design for the reasonable extreme.',
    text: 'I deliberately explore edge cases and boundary conditions to pressure-test concepts and avoid downstream failure.',
  },
  {
    title: 'Test the risk, lead with the opportunity.',
    text: 'I use prototyping as a decision-making tool, validating critical assumptions before committing to build.',
  },
]
