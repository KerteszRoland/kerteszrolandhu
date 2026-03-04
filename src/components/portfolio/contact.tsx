import { Button } from '#/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '#/components/ui/card'
import { EmailWithCopy } from '#/components/portfolio/email-with-copy'
import type { Dictionary } from '#/lib/i18n/get-dictionary'
import type { PortfolioByLocale } from '#/content/portfolio'
import type { Locale } from '#/lib/i18n/config'

type ContactProps = {
  dictionary: Dictionary
  content: PortfolioByLocale[Locale]
}

export function Contact({ dictionary, content }: ContactProps) {
  return (
    <section id="contact" className="space-y-6">
      <Card className="border-border/70 bg-card/80">
        <CardHeader>
          <CardTitle className="text-2xl md:text-3xl">{dictionary.contact.title}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <p className="text-muted-foreground">{dictionary.contact.description}</p>
          <div className="flex flex-wrap items-center gap-3">
            <EmailWithCopy email={content.email} linkClassName="font-medium text-foreground" />
            <Button asChild variant="outline">
              <a href={content.github} target="_blank" rel="noreferrer">
                {dictionary.contact.githubCta}
              </a>
            </Button>
            <Button asChild variant="outline">
              <a href={content.linkedin} target="_blank" rel="noreferrer">
                {dictionary.contact.linkedinCta}
              </a>
            </Button>
            <Button asChild variant="outline">
              <a href={content.cvLink} target="_blank" rel="noreferrer">
                {dictionary.contact.cvCta}
              </a>
            </Button>
          </div>
        </CardContent>
      </Card>
    </section>
  )
}
