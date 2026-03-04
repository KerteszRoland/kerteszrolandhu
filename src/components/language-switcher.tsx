import { Link } from '@tanstack/react-router'
import { Button } from '#/components/ui/button'
import { locales, type Locale } from '#/lib/i18n/config'

type LanguageSwitcherProps = {
  currentLocale: Locale
}

export function LanguageSwitcher({ currentLocale }: LanguageSwitcherProps) {
  return (
    <div className="flex items-center gap-2">
      {locales.map((locale) => {
        const isActive = currentLocale === locale
        return (
          <Button asChild key={locale} size="sm" variant={isActive ? 'default' : 'outline'}>
            <Link to="/$locale" params={{ locale }}>
              {locale.toUpperCase()}
            </Link>
          </Button>
        )
      })}
    </div>
  )
}
