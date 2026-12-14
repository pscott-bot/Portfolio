import { useEffect } from 'react'
import { Container } from './components/Container'
import { SiteHeader } from './components/SiteHeader'
import { about, site, work, WORKING_WITH_ME } from './content'
import { AboutPage } from './pages/AboutPage'
import { CaseStudyPage } from './pages/CaseStudyPage'
import { ContactPage } from './pages/ContactPage'
import { CvPage } from './pages/CvPage'
import { ExperimentsPage } from './pages/ExperimentsPage'
import { ArticlePage } from './pages/ArticlePage'
import { WritingPage } from './pages/WritingPage'
import { articles } from './writing'
import { StyleguidePage } from './pages/StyleguidePage'
import { HomePage } from './pages/HomePage'
import { ContactBar } from './components/ContactBar'
import { HowIWorkPage } from './pages/HowIWorkPage'
import { WorkIndexPage } from './pages/WorkIndexPage'
import { href, useRoute } from './router'

export default function App() {
  const route = useRoute()
  const article = route.name === 'article' ? articles.find((a) => a.slug === route.slug) : undefined
  const study = route.name === 'work' ? work.find((w) => w.slug === route.slug) : undefined
  // Old About addresses: How I work is its own page; Piers as a colleague and Talks &
  // Speeches (and the old Working with me page) are sections of About; About Piers is About.
  const aboutSlug = route.name === 'about' && about.some((p) => p.slug === route.slug) ? route.slug : undefined
  const isWorkingWithMe = route.name === 'working-with-me' || (aboutSlug !== undefined && WORKING_WITH_ME.includes(aboutSlug))
  const isHowIWork = aboutSlug === 'how-i-work'
  const isAbout = aboutSlug !== undefined && !isWorkingWithMe && !isHowIWork

  let title = `${site.name} · Product Design Portfolio`
  if (study) title = `${study.client ?? study.headline} · ${site.name}`
  if (isAbout || isWorkingWithMe) title = `About · ${site.name}`
  if (isHowIWork) title = `How I work · ${site.name}`
  if (route.name === 'contact') title = `Contact · ${site.name}`
  // The old Experience address shows the CV, where the history now is.
  if (route.name === 'cv' || route.name === 'experience') title = `CV · ${site.name}`
  if (route.name === 'work-index') title = `All work · ${site.name}`
  if (route.name === 'experiments') title = `Experiments · ${site.name}`
  if (route.name === 'writing') title = `Writing · ${site.name}`
  if (article) title = `${article.title} · ${site.name}`
  if (route.name === 'styleguide') title = `Styleguide · ${site.name}`
  useEffect(() => {
    document.title = title
  }, [title])

  let page
  if (route.name === 'home') page = <HomePage />
  else if (route.name === 'work-index') page = <WorkIndexPage key={window.location.hash} />
  else if (route.name === 'contact') page = <ContactPage />
  else if (route.name === 'experiments') page = <ExperimentsPage />
  else if (route.name === 'writing') page = <WritingPage />
  else if (article) page = <ArticlePage key={article.slug} article={article} />
  else if (route.name === 'cv' || route.name === 'experience') page = <CvPage />
  else if (route.name === 'styleguide') page = <StyleguidePage />
  else if (study) page = <CaseStudyPage key={study.slug} study={study} />
  else if (isHowIWork) page = <HowIWorkPage />
  // The old Working with me page opens About at its first section.
  else if (isWorkingWithMe) page = <AboutPage section={aboutSlug ?? WORKING_WITH_ME[0]} />
  else if (isAbout) page = <AboutPage />
  else
    page = (
      <Container className="py-24">
        <h1 className="page-title">Page not found</h1>
        <p className="mt-4">
          <a href={href.home} className="link-back">
            ← Home
          </a>
        </p>
      </Container>
    )

  return (
    <>
      <a
        href="#main"
        onClick={(e) => {
          // The hash drives routing, so move focus without touching it.
          e.preventDefault()
          document.getElementById('main')?.focus()
        }}
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-20 focus:rounded focus:bg-ink focus:px-3 focus:py-2 focus:text-paper">
        Skip to content
      </a>
      <SiteHeader route={route} />
      <main id="main" tabIndex={-1} className="outline-none">{page}</main>
      <ContactBar />
    </>
  )
}
