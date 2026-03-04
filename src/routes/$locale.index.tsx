import { createFileRoute, Link, notFound } from '@tanstack/react-router'
import { About } from '#/components/portfolio/about'
import { Contact } from '#/components/portfolio/contact'
import { Credentials } from '#/components/portfolio/credentials'
import { Experience } from '#/components/portfolio/experience'
import { Hero } from '#/components/portfolio/hero'
import { PersonalProjects } from '#/components/portfolio/personal-projects'
import { Services } from '#/components/portfolio/services'
import { Work } from '#/components/portfolio/work'
import { LanguageSwitcher } from '#/components/language-switcher'
import { Button } from '#/components/ui/button'
import { Separator } from '#/components/ui/separator'
import { portfolioContent } from '#/content/portfolio'
import { isLocale, type Locale } from '#/lib/i18n/config'
import { getDictionary } from '#/lib/i18n/get-dictionary'

export const Route = createFileRoute('/$locale/')({
  loader: ({ params }) => {
    if (!isLocale(params.locale)) {
      throw notFound()
    }

    const locale = params.locale
    return {
      locale,
      dictionary: getDictionary(locale),
      content: portfolioContent[locale],
    }
  },
  head: ({ loaderData }) => ({
    meta: [
      {
        title: loaderData?.dictionary.seo.title ?? 'Portfolio',
      },
      {
        name: 'description',
        content: loaderData?.dictionary.seo.description ?? 'Portfolio website',
      },
    ],
  }),
  component: LocalePortfolioPage,
})

function LocalePortfolioPage() {
  const { locale, dictionary, content } = Route.useLoaderData()

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-8 md:py-10">
      <header className="mb-10 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm text-muted-foreground">{content.role}</p>
          <h1 className="text-2xl font-semibold">{content.name}</h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <nav className="flex flex-wrap gap-2">
            <NavLink locale={locale} sectionId="services" label={dictionary.nav.services} />
            <NavLink locale={locale} sectionId="experience" label={dictionary.nav.experience} />
            <NavLink locale={locale} sectionId="projects" label={dictionary.nav.projects} />
            <NavLink locale={locale} sectionId="skills" label={dictionary.nav.skills} />
            <NavLink locale={locale} sectionId="about" label={dictionary.nav.about} />
            <NavLink locale={locale} sectionId="contact" label={dictionary.nav.contact} />
          </nav>
          <LanguageSwitcher currentLocale={locale} />
        </div>
      </header>

      <div className="space-y-12">
        <Hero dictionary={dictionary} content={content} />
        <Separator />
        <Services dictionary={dictionary} />
        <Separator />
        <Experience dictionary={dictionary} experience={content.experience} />
        <Separator />
        <Work dictionary={dictionary} projects={content.experience.projects} />
        <Separator />
        <PersonalProjects dictionary={dictionary} projects={content.personalProjects} />
        <Separator />
        <Credentials dictionary={dictionary} content={content} />
        <Separator />
        <About dictionary={dictionary} content={content} />
        <Separator />
        <Contact dictionary={dictionary} content={content} />
      </div>

      <footer className="mt-16 border-t pt-6 text-sm text-muted-foreground">
        {dictionary.footer.copy}
      </footer>
    </main>
  )
}

type NavLinkProps = {
  locale: Locale
  sectionId: string
  label: string
}

function NavLink({ locale, sectionId, label }: NavLinkProps) {
  return (
    <Button asChild variant="ghost" size="sm">
      <Link to="/$locale" params={{ locale }} hash={sectionId}>
        {label}
      </Link>
    </Button>
  )
}
