import { Card, CardContent, CardHeader, CardTitle } from '#/components/ui/card'
import type { Dictionary } from '#/lib/i18n/get-dictionary'
import type { PortfolioByLocale } from '#/content/portfolio'
import type { Locale } from '#/lib/i18n/config'

type AboutProps = {
  dictionary: Dictionary
  content: PortfolioByLocale[Locale]
}

export function About({ dictionary, content }: AboutProps) {
  return (
    <section id="about" className="space-y-6">
      <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">{dictionary.about.title}</h2>
      <Card className="border-border/70 bg-card/80">
        <CardHeader>
          <CardTitle>{content.name}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-muted-foreground">
          {content.profile.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <p>{dictionary.about.content}</p>
          <p>
            {content.role} · {content.location}
          </p>
        </CardContent>
      </Card>
    </section>
  )
}
