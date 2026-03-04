import { Card, CardContent, CardHeader, CardTitle } from '#/components/ui/card'
import type { PortfolioByLocale } from '#/content/portfolio'
import type { Locale } from '#/lib/i18n/config'
import type { Dictionary } from '#/lib/i18n/get-dictionary'

type CredentialsProps = {
  dictionary: Dictionary
  content: PortfolioByLocale[Locale]
}

export function Credentials({ dictionary, content }: CredentialsProps) {
  return (
    <section id="skills" className="space-y-6">
      <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
        {dictionary.credentials.title}
      </h2>
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="border-border/70 bg-card/80">
          <CardHeader>
            <CardTitle>{dictionary.credentials.skillsTitle}</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
              {content.skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card className="border-border/70 bg-card/80">
          <CardHeader>
            <CardTitle>{dictionary.credentials.educationTitle}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm text-muted-foreground">
            <p className="font-medium text-foreground">{content.education.period}</p>
            <p>{content.education.institution}</p>
            <p>{content.education.degree}</p>
          </CardContent>
        </Card>

        <Card className="border-border/70 bg-card/80">
          <CardHeader>
            <CardTitle>{dictionary.credentials.languagesTitle}</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {content.languages.map((language) => (
                <li key={language.name}>
                  <span className="font-medium text-foreground">{language.name}</span> · {language.level}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
