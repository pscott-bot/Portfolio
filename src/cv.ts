/**
 * Piers' CV, from "2025 Piers Scott - Product Designer - Curriculum Vitae (CV).pdf".
 * The phone number is left out on purpose: it stays off the site. Small fixes only
 * (missing full stops and words); otherwise as written. The CV page renders this, and
 * public/piers-scott-cv.pdf is printed from that page (`npm run cv-pdf`).
 */
import type { Logo } from './components/LogoTile'

/** An organisation's logo (from public/logos/), shown on the CV page but not in the PDF. */
export type CvLogo = Logo

export interface CvRole {
  organisation: string
  logo?: CvLogo
  role: string
  years: string
  intro: string[]
  highlights: string[]
}

export interface CvCourse {
  title: string
  /** Academic (a degree, diploma or certificate from a college) or training (a course). */
  type: 'academic' | 'training'
  logo?: CvLogo
  detail?: string
  years: string
  /** On the page and in the PDF, unless `more` replaces it on the page. */
  text: string
  /** Fuller text for the page only, in place of `text` (the PDF keeps `text`). */
  more?: Pick<CvRole, 'intro' | 'highlights'>
}

export const cv = {
  name: 'Piers Scott',
  title: 'Product Designer',
  location: 'Dublin, Ireland',
  summary:
    'Piers is a Senior Product Designer, with 10+ years’ of experience designing B2B and B2C SaaS products for Irish, European and American organisations. He now designs AI-powered tools for HubSpot’s partners and sales teams.',
  portfolio: 'https://pscott-bot.github.io/Portfolio/',

  career: [
    {
      organisation: 'HubSpot',
      logo: { src: 'logos/hubspot.svg' },
      role: 'Senior Product Designer',
      years: '2021 to present',
      intro: [
        'I currently work for HubSpot as a Product Designer on the Partner/HubSpot co-selling team. My role is to create frictionless B2B experiences to help HubSpot Sales Reps and partner agencies work together to co-sell HubSpot products and services.',
        'My remit covers the partner-search process, through co-selling and the deal close process.',
      ],
      highlights: [
        '2025: Launched an AI-powered Partner Matching app that analyzes reps’ open deals and partners’ capabilities to match the right partners to the right deals. Launched in April, it has achieved 30% voluntary adoption across all partner-assisted deals, with 15% of monthly closed-won deals resulting from the tool.',
        '2025: Designing an AI-driven unified workspace for Partner Success Reps, which identifies gaps and opportunities in partners’ pipelines and aligns these with Success Reps’ MBOs. Targeting 100% MBO attainment (currently 75%). Alpha Q4 2025, Beta Q1 2026, full release Q2 2026.',
        '2023 to 2024: Redesigned Partner Commissions for all 5,000 partners, reducing commission-related support tickets by 62% and achieving 70% user satisfaction by improving visibility into historic and current-quarter projected commission values.',
        'In 2024 I created and organised HubSpot’s largest LGBTQIA+ event, taking place in the Dublin and Massachusetts offices across two days, with over 200 total attendees.',
      ],
    },
    {
      organisation: 'Rothco/Accenture Interactive',
      logo: { src: 'logos/accenture.svg' },
      role: 'User Insights Lead',
      years: '2017 to 2021',
      intro: [
        "I expanded Rothco's client offerings by integrating digital and service design capabilities. This involved designing digital services aligned with broader brand and business strategies, and identifying strategic opportunities to grow clients' service offerings.",
        'Challenged with creating innovative digital solutions for portfolio clients.',
      ],
      highlights: [
        'Led experience design for Martell’s airport retail pilot (2020 to 2021), creating a touchless, personalised sampling journey that combined a gesture-controlled discovery screen with a robotic bar and QR handoff. The staff-lite flow targeted the airport “golden hour,” increased dwell and trial, and primed conversion while respecting COVID-19 social distancing norms.',
        'From 2018 to 2021, served as product owner and experience design lead for a 5-person team to help launch White Claw in the US, with a focus on brand awareness, positioning and where-to-buy product functionality.',
        'Produced a plain-English, safety-first instruction booklet for NHS COVID-19 PCR home tests, informed by expert interviews and journey mapping, tested with 100+ users, and rolled out in November 2020.',
        'Served as research and interaction design lead within a 5-person team to pivot Google’s SME retailer initiative from a generic e-learning brief to a Strategy Acceleration Program that helped European retailers execute COVID-era plans rather than consume redundant courses, aligning the solution to real execution gaps and time-to-value.',
      ],
    },
    {
      organisation: 'Each & Other',
      logo: { src: 'logos/each-and-other.svg' },
      role: 'UX Designer',
      years: '2013 to 2017',
      intro: [
        'With Each & Other I served as design Account Lead for a diverse portfolio of clients, including SSE Airtricity, Aer Lingus, GlobalCoal, Concern, and the Dublin Docklands Development Authority. Responsible for leading UX initiatives, expanding client relationships, and directly optimising key user experiences.',
      ],
      highlights: [
        'Delivered a ground-up UX overhaul of the Oireachtas site, introducing streaming video, open APIs, alerts, and advanced search to replace a content-heavy legacy stack. 2-person team, 2015 to 2016, launched live.',
        'Served as account lead for Dublin City Council (2014 to 2017), converting an initial homepage UX review into a 3-year strategic partnership by leading a team that grew from 2 to 4 to deliver a five-year digital and business strategy.',
        'Led the SSE Airtricity account (2013 to 2015), directing a cross-functional team (3 full-time, 2 part-time) to diagnose high churn in the online switching journey and deliver a launched, compliant sales flow for Ireland’s second-largest domestic energy provider that improved conversion by reducing mid-journey abandonment.',
      ],
    },
  ] satisfies CvRole[],

  academic: [
    {
      type: 'academic',
      title: 'The National College of Art and Design, Ireland, Professional Certificate in AI for Design',
      logo: { src: 'logos/ncad.webp' },
      detail: 'First (1:1)',
      years: '2026',
      text: 'In 2026, I completed a professional certificate in AI for Design, covering the practical, exploratory and ethical integration of AI into the design process. Graduated with a First (1:1).',
    },
    {
      type: 'academic',
      title: 'The National College of Art and Design, Ireland, Professional Diploma in Service Design',
      logo: { src: 'logos/ncad.webp' },
      detail: 'First (1:1)',
      years: '2023 to 2024',
      text: 'In 2023, I continued my professional education by undertaking a professional diploma in Service Design. For my thesis project I initiated a national mentorship for laid-off tech talent with the community organisation Grow Remote, supporting 100+ laid-off tech workers and leading to 2 hires. Graduated with a First (1:1).',
    },
    {
      type: 'academic',
      title: 'Dublin City University, M.A. in Journalism',
      logo: { src: 'logos/dcu.webp' },
      detail: 'First (1:1)',
      years: '2009 to 2010',
      text: 'For my post-graduate studies, I undertook a Masters in Journalism from DCU, where I specialised in digital and social journalism, with a focus on integrating user-generated content in the reporting process.',
      // From LinkedIn's education page (December 2026); small fixes only.
      more: {
        intro: [
          'As I was finishing my degree I realised that I was missing an important skill, and one that I had a desire to develop: written content production. I realised that if I wanted to move up a strategic level I needed to understand how to write compelling copy, and produce scripts for digital media content.',
          'I used this as my entry point to DCU’s M.A. in Journalism. In this course I specialised in producing content and copy for digital services and media. I graduated top of my class with a first class honours Masters in Journalism.',
        ],
        highlights: [
          'I professionalised my copywriting and research skills with this Masters.',
          'I rounded my skillset to include more strategic planning skills.',
          'I focused exclusively on digital content planning and production.',
        ],
      },
    },
    {
      type: 'academic',
      title: 'Dublin City University, B.Sc. in Multimedia',
      logo: { src: 'logos/dcu.webp' },
      detail: 'First (1:1)',
      years: '2005 to 2009',
      text: 'For my undergraduate studies I focused on digital media creation, production and editing, focusing on website design and development with an interest in user behaviour.',
      // From LinkedIn's education page (December 2026); small fixes only.
      more: {
        intro: [
          'DCU’s B.Sc. in Multimedia attracted me for a very simple reason: I knew it would give me a strong foundation in core digital skills that would set me up for an interesting career in digital media. During my time in this course I focused on digital media production and editing: web development, audio, video, image and photography editing.',
          'Apart from those hard skills I learned and studied the importance of humans in the digital environment. These ‘soft skills’ were instrumental in my future career path. I graduated top of my class with a first class honours degree in Multimedia.',
        ],
        highlights: [
          'I graduated with a 1:1 in Multimedia from Dublin City University.',
          'I specialised in digital media production and editing for online media.',
          'I focused on taking a human-centred approach to digital media production.',
        ],
      },
    },
  ] satisfies CvCourse[],

  professional: [
    {
      type: 'training',
      title: 'Shift Nudge, Advanced Interface Design & Visual Systems',
      logo: { src: 'logos/shift-nudge.png', dark: true },
      years: '2026',
      text: 'I am currently taking the Shift Nudge course in systematic interface design, focusing on scalable aesthetics, accessibility-first colour systems, and advanced typographic hierarchies for complex B2B SaaS products.',
    },
    {
      type: 'training',
      title: 'Center Centre, UX & Design in an AI World: Strategic Fundamentals',
      logo: { src: 'logos/center-centre.png' },
      years: '2025',
      text: 'I completed a professional cert in Product Design and AI led by Jared Spool.',
    },
  ] satisfies CvCourse[],

  skills: [
    {
      name: 'Design',
      items: 'Figma, FigJam, prototyping, design systems, interaction design, UI patterns, service blueprinting, content strategy, technical writing, content review, agile methodologies',
    },
    {
      name: 'AI',
      items:
        'Designing AI-powered products (partner matching, AI co-pilots), and the practical, exploratory and ethical integration of AI into the design process',
    },
    { name: 'Strategy', items: 'Project planning, cross-functional alignment, data analysis' },
    {
      name: 'Research',
      items: 'Discovery planning, stakeholder interviews, usability testing, mixed-method synthesis, insight communication',
    },
    { name: 'Stakeholder', items: 'Stakeholder management, strategy planning, expectation management' },
  ],
}

/**
 * Academic education and training together, most recent first by the year each ended
 * ("2023 to 2024" ends 2024). Training comes first in a tie, so a course in progress
 * leads its year.
 */
const endYear = (c: CvCourse) => Number(c.years.match(/\d{4}(?!.*\d{4})/)?.[0] ?? 0)
export const education: CvCourse[] = [...cv.professional, ...cv.academic].sort((a, b) => endYear(b) - endYear(a))

/**
 * Earlier roles (before Each & Other), shown on the CV page behind Show more and left out of
 * the PDF. From the LinkedIn experience page (December 2026): its "About" text as the intro,
 * its "Synopsis" points as highlights. Small fixes only (typos, and lists of names run into
 * sentences); otherwise as written. Logos and dates come from src/experience.ts.
 */
export const earlierRoles: Record<string, Pick<CvRole, 'intro' | 'highlights'>> = {
  Epsilon: {
    intro: [
      'With Epsilon Dublin (then Acorn Marketing) I created eDM campaign content on the Google account for new AdWords users. Successfully onboarding these users is vital for their continued success with the product.',
    ],
    highlights: [
      'Wrote educational eDM content for new AdWords users on the Google account.',
      'Responsible for sharing technical and service updates among the copywriting team.',
    ],
  },
  'Enterprise Ireland': {
    intro: [
      'New Frontiers is a six-month entrepreneurial training programme managed by Enterprise Ireland, Ireland’s business and trade development agency. The programme teaches entrepreneurial and business skills to high-potential startups. I was one of seven entrepreneurs to be given a place on the programme.',
    ],
    highlights: [
      'Successfully pitched for The Sociable to be awarded a place on the exclusive programme.',
      'Won two awards during this time.',
    ],
  },
  'Dublin City University': {
    intro: [
      'Each year since graduating I have provided a guest lecture to DCU’s Public Relations Masters programme. With the course coordinator, Martin Molony, I have also designed and delivered a major assignment to this group, in which students produce a qualitative and quantitative analysis of the influence of PR material on Irish journalism.',
    ],
    highlights: [
      'Designed and taught DCU’s first Digital Journalism module as part of its leading journalism course.',
      'Delivered lessons and assignments to undergraduate and postgraduate students.',
      'Helped design and facilitate academic research. Since 2010 I have helped produce the School of Communications’ annual research into the influence of public relations on print journalism.',
    ],
  },
  'The Sociable': {
    intro: [
      'I left university during the worst of the recession. Work was scarce and I was not sure I could get a job in the digital industry. To hedge my bets I, along with university friend Darren McCarra, set up The Sociable, a blog about technology and culture. Our strategy was to use The Sociable to increase our profile in the digital industry by proving our passion and knowledge.',
      'We won two awards for our content with The Sociable, and both secured jobs thanks to the profile the site gave us.',
      'With The Sociable, I helped break technology and media stories in the Irish and international press, featured in Wired (US/UK), Forbes, Le Figaro, The Washington Post, The Next Web, Mashable, TechCrunch and other international publications.',
    ],
    highlights: [
      'Co-founded technology site The Sociable during the recession.',
      'Broke several news stories, later covered in major outlets.',
      'Won several awards for copy and content.',
      'Sold the site in January 2016.',
    ],
  },
  'Arekibo Communications': {
    intro: [
      'I joined Arekibo as the agency was adopting a more human-centered design approach to its clientele. As Arekibo’s first Content Strategist I worked to bring the company’s clients closer to their customers by helping them create really effective brochureware content and eDM communications. I also worked with the sales department to ensure our sales materials were as effective as possible.',
      'Clients included ESB/Electric Ireland, Microsoft Ireland, the Dublin Airport Authority and the Irish Government.',
    ],
    highlights: [
      'Led content design and production for Arekibo’s clients.',
      'Managed website content production for one of Ireland’s largest companies as they rebranded.',
    ],
  },
}

/** The PDF, printed from the CV page. */
export const CV_PDF = 'piers-scott-cv.pdf'
