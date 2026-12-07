# Portfolio

Piers Scott's product design portfolio: case studies and an About section, imported from Notion.

Stack: React 19, TypeScript (strict), Vite, Tailwind CSS v4 and Base UI, the same as the Irish Times vision landing page. Markdown is rendered with react-markdown and remark-gfm. Fonts (Newsreader and Inter) are self-hosted through Fontsource.

## Commands

```bash
npm install        # first time only
npm run dev        # local dev server
npm run lint       # oxlint
npm run typecheck  # tsc
npm run build      # production build into dist/
```

## Updating the content

The content lives in Notion. To update the site:

1. In Notion, export the portfolio page as **Markdown & CSV**, with subpages, and unzip it.
2. Run `npm run import-notion -- "<path to the unzipped export>"`.

The import script rewrites `src/content.generated.json` and `public/media/`. Don't edit either by hand. It needs `cwebp`, `ffmpeg` and `sips` (macOS), and it:

- converts images to WebP, at most 1800px wide
- converts animated GIFs to short looping MP4s
- turns links between Notion pages into site links
- turns Notion callouts into highlighted quotes
- drops the "Untitled" page
- replaces image links pasted from Google Docs (which expire) with saved copies from `notion-extras/google-docs-images/<page slug>/`, where a file named `03-….png` stands in for the page's third such link; links with no saved copy are dropped. The Mater Hospital images are saved; the 4 Grow Remote ones are left out on purpose

## Routes

Hash routes, so every page works on GitHub Pages without server rewrites:

- `#/`: intro and the case study grid, filterable by discipline
- `#/work/<slug>`: a case study
- `#/experience`: work and education timeline, most recent first. Edit it in `src/experience.ts` (work from LinkedIn, education from the CV; not from Notion)
- `#/about/about-piers`: About Piers, with Piers as a colleague and Talks & Speeches as sections. How I work is imported but hidden (see `SECTIONS` in `src/pages/AboutPage.tsx`); the old About links all open this page. Cards can be hidden by title with `HIDDEN_CARDS` in the same file; the Xfunctional Design session is hidden.
- `#/contact`: email and LinkedIn (from `site` in `src/content.ts`); the Notion "Contact me" section isn't shown on About Piers.

## Publishing

The site is live at https://pscott-bot.github.io/Portfolio/. Every push to `main` builds it and publishes it to GitHub Pages (see `.github/workflows/deploy.yml`).

## Experience logos

`public/logos/` holds the organisation logos shown beside Experience entries (set with `logo` in `src/experience.ts`). They live outside `public/media/` because the Notion import clears that folder. Sources: HubSpot, Accenture and NCAD (Wikimedia Commons), DCU (Wikipedia), UX Design Institute, Each & Other, Enterprise Ireland, Epsilon and Arekibo (their own websites). There's no separate Accenture Song logo, so both Accenture Song entries use Accenture's.

`public/photos/` holds images supplied directly rather than from Notion (The Sociable's press logos), kept out of `public/media/` for the same reason. The Sociable's logo was supplied directly too.
