import type { Metadata } from 'next'
import dynamic from 'next/dynamic'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import StatsSection from '../components/StatsSection'
import ServicesSection from '../components/ServicesSection'
import AdvantagesSection from '../components/AdvantagesSection'
import HowWeWorkSection from '../components/HowWeWorkSection'
import Footer from '../components/Footer'
import ScrollReveal from '../components/ScrollReveal'
import JsonLd from '../components/JsonLd'
import PriorityLinks from '../components/seo/PriorityLinks'
import { isValidLocale, type Locale } from '@/lib/i18n/config'
import { buildPageMetadata } from '@/lib/seo'
import { siteDescription, siteTitle } from '@/lib/site'

const AccountsSection = dynamic(() => import('../components/AccountsSection'))
const SpecialistsSection = dynamic(() => import('../components/SpecialistsSection'))
const ClientsSection = dynamic(() => import('../components/ClientsSection'))
const FaqSection = dynamic(() => import('../components/FaqSection'))
const ContactSection = dynamic(() => import('../components/ContactSection'))
const SeoTextSection = dynamic(() => import('../components/SeoTextSection'))
const HomeDirectoriesSection = dynamic(() => import('../components/HomeDirectoriesSection'))
const HomeCasesSection = dynamic(() => import('../components/HomeCasesSection'))
const TrustStrip = dynamic(() => import('../components/TrustStrip'))
const HomePricingSection = dynamic(() => import('../components/HomePricingSection'))

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: rawLocale } = await params
  const locale = isValidLocale(rawLocale) ? rawLocale : 'ru'

  return buildPageMetadata({
    title: siteTitle(locale),
    description: siteDescription(locale),
    path: '/',
    locale,
    ogTitle: siteTitle(locale),
    ogImageAlt: siteTitle(locale),
    ogImage: `/images/og/og-home-${locale}.webp`,
  })
}

export default async function Home({ params }: Props) {
  const { locale: rawLocale } = await params
  const locale = (isValidLocale(rawLocale) ? rawLocale : 'ru') as Locale

  return (
    <>
      <JsonLd locale={locale} />
      <Navbar transparent />
      <main>
        <Hero />
        <StatsSection />
        <ServicesSection />
        <HomePricingSection />
        <HomeDirectoriesSection />
        <AdvantagesSection />
        <HowWeWorkSection />
        <TrustStrip />
        <AccountsSection />
        <ScrollReveal><SpecialistsSection /></ScrollReveal>
        <ScrollReveal delay={40}><ClientsSection /></ScrollReveal>
        <HomeCasesSection locale={locale} />
        <ScrollReveal delay={40}><FaqSection /></ScrollReveal>
        <ScrollReveal delay={40}><ContactSection /></ScrollReveal>
        <SeoTextSection />
      </main>
      <PriorityLinks locale={locale} />
      <Footer />
    </>
  )
}
