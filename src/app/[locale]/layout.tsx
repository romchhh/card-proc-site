import { notFound } from 'next/navigation'
import LangSync from '../components/LangSync'
import SiteHtmlShell from '../components/SiteHtmlShell'
import JsonLdScript from '../components/seo/JsonLdScript'
import { isValidLocale, locales, type Locale } from '@/lib/i18n/config'
import { buildOrganizationJsonLd } from '@/lib/organization-schema'

type Props = {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }))
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale: rawLocale } = await params

  if (!isValidLocale(rawLocale)) {
    notFound()
  }

  const locale = rawLocale as Locale

  return (
    <SiteHtmlShell locale={locale}>
      <JsonLdScript data={buildOrganizationJsonLd(locale)} />
      <LangSync locale={locale} />
      {children}
    </SiteHtmlShell>
  )
}
