import { Card, CardContent, CardHeader, CardTitle } from '#/components/ui/card'
import { Button } from '#/components/ui/button'
import { TechnologyIconList } from '#/components/portfolio/technology-icons'
import type { Dictionary } from '#/lib/i18n/get-dictionary'
import type { PortfolioByLocale } from '#/content/portfolio'
import type { Locale } from '#/lib/i18n/config'

type WorkProps = {
  dictionary: Dictionary
  projects: PortfolioByLocale[Locale]['experience']['projects']
}

export function Work({ dictionary, projects }: WorkProps) {
  return (
    <section id="projects" className="space-y-6">
      <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">{dictionary.work.title}</h2>
      <p className="max-w-3xl text-muted-foreground">{dictionary.work.description}</p>
      <div className="grid gap-4 md:grid-cols-2">
        {projects.map((project) => (
          <Card key={project.name} className="border-border/70 bg-card/80">
            <CardHeader>
              <CardTitle className="text-xl">{project.name}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground">{project.summary}</p>
              <div className="space-y-2">
                <p className="text-sm font-semibold">{dictionary.work.highlightsLabel}</p>
                <ul className="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
                  {project.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <p className="text-sm font-semibold">{dictionary.work.technologiesLabel}</p>
              <TechnologyIconList
                technologies={project.technologies}
                ariaLabel={`${project.name} ${dictionary.work.technologiesLabel}`}
              />
              {project.url !== '#' ? (
                <Button asChild size="sm" variant="outline">
                  <a href={project.url} target="_blank" rel="noreferrer">
                    {dictionary.work.visitLabel}
                  </a>
                </Button>
              ) : null}
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}
