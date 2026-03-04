import { Card, CardContent, CardHeader, CardTitle } from '#/components/ui/card'
import { TechnologyIconList } from '#/components/portfolio/technology-icons'
import type { PortfolioByLocale } from '#/content/portfolio'
import type { Locale } from '#/lib/i18n/config'
import type { Dictionary } from '#/lib/i18n/get-dictionary'

type PersonalProjectsProps = {
  dictionary: Dictionary
  projects: PortfolioByLocale[Locale]['personalProjects']
}

export function PersonalProjects({ dictionary, projects }: PersonalProjectsProps) {
  return (
    <section id="personal-projects" className="space-y-6">
      <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
        {dictionary.personalProjects.title}
      </h2>
      <p className="max-w-3xl text-muted-foreground">{dictionary.personalProjects.description}</p>
      <div className="grid gap-4 md:grid-cols-2">
        {projects.map((project) => (
          <Card key={project.name} className="border-border/70 bg-card/80">
            <CardHeader>
              <CardTitle className="text-xl">{project.name}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground">
                {dictionary.personalProjects.periodLabel}: {project.period}
              </p>
              <p className="text-sm text-muted-foreground">{project.summary}</p>
              <p className="text-sm font-semibold">{dictionary.personalProjects.technologiesLabel}</p>
              <TechnologyIconList
                technologies={project.technologies}
                ariaLabel={`${project.name} ${dictionary.personalProjects.technologiesLabel}`}
              />
              {project.url !== '#' ? (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-block text-sm text-primary underline-offset-4 hover:underline"
                >
                  {project.url}
                </a>
              ) : null}
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}
