import { isValidLocale, type Locale } from './i18n/config'

/** International x-default language when Accept-Language is missing or unmatched. */
export const NEGOTIATED_FALLBACK_LOCALE: Locale = 'en'

/**
 * Pick ru / uk / en from an Accept-Language header.
 * Ukrainian and Russian take the primary subtag; English matches en-*.
 */
export function localeFromAcceptLanguage(header: string | null): Locale {
  if (!header) return NEGOTIATED_FALLBACK_LOCALE

  const ranked = header
    .split(',')
    .map((part) => {
      const [tagPart, ...params] = part.trim().split(';')
      const tag = tagPart.trim().toLowerCase()
      const qParam = params.find((item) => item.trim().startsWith('q='))
      const q = qParam ? Number.parseFloat(qParam.split('=')[1] ?? '1') : 1
      return { tag, q: Number.isFinite(q) ? q : 1 }
    })
    .filter((item) => item.tag && item.q > 0)
    .sort((a, b) => b.q - a.q)

  for (const { tag } of ranked) {
    if (tag === '*') continue
    const primary = tag.split('-')[0]
    if (isValidLocale(primary)) return primary
  }

  return NEGOTIATED_FALLBACK_LOCALE
}
