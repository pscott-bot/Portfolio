/** An AI experiment: something small built to try out a tool or an idea. */
export interface Experiment {
  name: string
  /** One or two sentences: what it is. */
  description: string
  /** Where to try it, if it can be tried online. */
  url?: string
  /** Its code on GitHub, if public. */
  repo?: string
  /** The slug of its write-up, a case study page (see EXPERIMENT_WORK in content.ts). */
  writeUp?: string
  /** A screenshot, from public/. */
  image: string
  year: string
  /** What it's built with: frameworks, languages and services. */
  tags: string[]
}

/**
 * The Experiments page, newest first. Descriptions come from each repository's own
 * description and README.
 */
export const experiments: Experiment[] = [
  {
    name: 'LomoChrome',
    description:
      'An exposure calculator for film photographers, styled like a 1970s film box. Pick your film stock and it reads the sun and the weather where you are, then tells you whether your settings will get the shot.',
    url: 'https://pscott-bot.github.io/lomochrome/',
    repo: 'https://github.com/pscott-bot/lomochrome',
    image: 'experiments/lomochrome.webp',
    year: '2026',
    // Plain JavaScript; Open-Meteo for the weather, BigDataCloud to name the location.
    tags: ['Vanilla JavaScript', 'CSS', 'Geolocation', 'Open-Meteo API', 'BigDataCloud API'],
  },
  {
    name: 'Sun Path',
    description:
      'The sun’s path across the sky for any place and day of the year, drawn against the horizon, with daylight hours, the moon, live Irish tides and the seasons. Press Play year to watch the days lengthen and shorten.',
    url: 'https://pscott-bot.github.io/sun-path/',
    repo: 'https://github.com/pscott-bot/sun-path',
    image: 'experiments/sun-path.webp',
    year: '2026',
    // Plain JavaScript on a canvas; SunCalc for sun and moon positions, Marine Institute data for tides.
    tags: ['Vanilla JavaScript', 'HTML Canvas', 'CSS', 'SunCalc', 'Marine Institute tide data'],
  },
  {
    name: 'Spin Dodge',
    description:
      'A new take on Panel Spin. A paddle spins in a box of bouncing balls; steer it clear of the balls and the walls, with pick-ups that help or hinder, and three levels of difficulty.',
    url: 'https://pscott-bot.github.io/spin-dodge/',
    repo: 'https://github.com/pscott-bot/spin-dodge',
    image: 'experiments/spin-dodge.png',
    year: '2026',
    // Like Panel Spin: plain JavaScript on a 2D canvas, with scores in the same Google Sheet.
    tags: ['Vanilla JavaScript', 'HTML Canvas', 'CSS', 'Google Apps Script', 'Google Sheets'],
  },
  {
    name: 'Panel Spin',
    description:
      'A minimal vector-style browser game. A panel spins in a starfield; rocks drift in from the right. Don’t let the panel touch them.',
    url: 'https://pscott-bot.github.io/panel-spin/',
    repo: 'https://github.com/pscott-bot/panel-spin',
    image: 'experiments/panel-spin.png',
    year: '2026',
    // No framework: plain JavaScript drawing on a 2D canvas, with scores in a Google Sheet.
    tags: ['Vanilla JavaScript', 'HTML Canvas', 'CSS', 'Google Apps Script', 'Google Sheets'],
  },
  {
    name: 'Personal productivity extension',
    description:
      'A Chrome side panel for managing tabs and keeping notes across projects, vibe coded with Cursor, and a lesson in what it takes to get an AI-built tool right.',
    writeUp: 'vibe-coding-a-personalized-productivity-extension',
    // Cropped to the panel's controls: the full screenshot shows work tab titles and email.
    image: 'experiments/productivity-extension.webp',
    year: '2025',
    // From the write-up: a simple HTML, JavaScript and CSS extension built in Cursor.
    tags: ['Cursor', 'Chrome extension', 'JavaScript', 'HTML', 'CSS'],
  },
]
