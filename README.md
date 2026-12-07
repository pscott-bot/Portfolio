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
- drops the "Untitled" page, and image links pasted from Google Docs (they point at expiring URLs)

## Routes

Hash routes, so every page works on GitHub Pages without server rewrites:

- `#/`: intro and the case study grid, filterable by discipline
- `#/work/<slug>`: a case study
- `#/experience`: work and education timeline, most recent first. Edit it in `src/experience.ts` (work from LinkedIn, education from the CV; not from Notion)
- `#/about/<slug>`: About Piers, How I work, Piers as a colleague, Talks & Speeches

## Publishing

The repo is private for now. GitHub Pages on a free account needs a public repo, so once it's public, build it and publish `dist/` (for example with a GitHub Pages workflow).
