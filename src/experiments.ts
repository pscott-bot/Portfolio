/** An AI experiment: something small built to try out a tool or an idea. */
export interface Experiment {
  name: string
  /** One or two sentences: what it is. */
  description: string
  /** Where to try it. */
  url: string
  /** Its code on GitHub. */
  repo: string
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
]
