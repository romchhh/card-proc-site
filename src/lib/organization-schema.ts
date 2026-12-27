import { localePath, pickLocaleCopy, type Locale } from './i18n/config'
import { absoluteUrl } from './seo'
import { siteConfig, siteDescription } from './site'

export function buildOrganizationJsonLd(locale: Locale) {
  const description = siteDescription(locale)

  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${siteConfig.url}/#organization`,
    name: siteConfig.name,
    legalName: 'MSM FINANCIAL CONSULTANCY LIMITED',
    alternateName: 'WayOfProcessing',
    url: siteConfig.url,
    slogan: pickLocaleCopy(locale, {
      ru: siteConfig.seo.slogan,
      uk: siteConfig.seo.sloganUk,
      en: siteConfig.seo.slogan,
    }),
    email: siteConfig.email,
    description,
    knowsAbout: siteConfig.seo.knowsAbout,
    identifier: '04820256',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '45 Avion Gardens, Kings Hill',
      addressLocality: 'West Malling',
      addressRegion: 'England',
      postalCode: 'ME19 4RH',
      addressCountry: 'GB',
    },
    logo: {
      '@type': 'ImageObject',
      url: absoluteUrl('/icon.svg'),
      width: 512,
      height: 512,
    },
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'customer support',
        email: siteConfig.email,
        url: siteConfig.telegramOperatorUrl,
        availableLanguage: ['Russian', 'Ukrainian', 'English'],
        areaServed: siteConfig.seo.areaServed,
      },
    ],
    sameAs: [
      siteConfig.telegramChannelUrl,
      siteConfig.telegramOperatorUrl,
      siteConfig.company.registryUrl,
    ],
    publishingPrinciples: absoluteUrl(localePath('/disclaimer', locale)),
    ethicsPolicy: absoluteUrl(localePath('/disclaimer', locale)),
  }
}
