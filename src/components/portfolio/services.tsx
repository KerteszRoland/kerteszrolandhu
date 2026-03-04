import { Card, CardContent, CardHeader, CardTitle } from '#/components/ui/card'
import type { Dictionary } from '#/lib/i18n/get-dictionary'

type ServicesProps = {
  dictionary: Dictionary
}

export function Services({ dictionary }: ServicesProps) {
  return (
    <section id="services" className="space-y-6">
      <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">{dictionary.services.title}</h2>
      <div className="grid gap-4 md:grid-cols-3">
        {dictionary.services.items.map((service) => (
          <Card key={service.title} className="border-border/70 bg-card/80">
            <CardHeader>
              <CardTitle>{service.title}</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              {service.description}
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}
