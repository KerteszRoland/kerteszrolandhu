import type { Locale } from './config'
import en from './dictionaries/en'
import hu from './dictionaries/hu'

export type Dictionary = typeof en

const dictionaries: Record<Locale, Dictionary> = {
  en,
  hu,
}

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale]
}
