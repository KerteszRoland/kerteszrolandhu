import { Button } from '#/components/ui/button'
import { EmailWithCopy } from '#/components/portfolio/email-with-copy'
import type { Dictionary } from '#/lib/i18n/get-dictionary'
import type { PortfolioByLocale } from '#/content/portfolio'
import type { Locale } from '#/lib/i18n/config'

type HeroProps = {
  dictionary: Dictionary
  content: PortfolioByLocale[Locale]
}

export function Hero({ dictionary, content }: HeroProps) {
  return (
    <section className="space-y-6 rounded-3xl border bg-card/70 p-8 shadow-sm backdrop-blur md:p-12">
      <p className="text-xs font-semibold tracking-[0.22em] text-muted-foreground uppercase">
        {dictionary.hero.kicker}
      </p>
      <h1 className="max-w-4xl text-4xl font-semibold tracking-tight md:text-6xl">
        {dictionary.hero.title}
      </h1>
      <p className="max-w-3xl text-base text-muted-foreground md:text-lg">
        {dictionary.hero.subtitle}
      </p>
      <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
        <span>{content.location}</span>
        <span>•</span>
        <EmailWithCopy email={content.email} />
      </div>
      <div className="flex flex-wrap gap-3">
        <Button asChild>
          <a href={content.calLink}>{dictionary.hero.primaryCta}</a>
        </Button>
        <Button asChild variant="outline">
          <a href="#projects">{dictionary.hero.secondaryCta}</a>
        </Button>
        <Button asChild variant="ghost">
          <a href={content.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
        </Button>
        <Button asChild variant="ghost">
          <a href={content.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
        </Button>
      </div>
    </section>
  )
}
