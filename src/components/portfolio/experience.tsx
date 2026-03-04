import { Card, CardContent, CardHeader, CardTitle } from '#/components/ui/card'
import type { PortfolioByLocale } from '#/content/portfolio'
import type { Locale } from '#/lib/i18n/config'
import type { Dictionary } from '#/lib/i18n/get-dictionary'

type ExperienceProps = {
  dictionary: Dictionary
  experience: PortfolioByLocale[Locale]['experience']
}

export function Experience({ dictionary, experience }: ExperienceProps) {
  return (
    <section id="experience" className="space-y-6">
      <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
        {dictionary.experience.title}
      </h2>
      <Card className="border-border/70 bg-card/80">
        <CardHeader>
          <CardTitle className="text-xl">
            {experience.company} · {experience.role}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-muted-foreground">
            {dictionary.experience.periodLabel}: {experience.period}
          </p>
          <ul className="list-disc space-y-2 pl-5 text-sm text-muted-foreground">
            {experience.summary.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </section>
  )
}
