import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'
import Breadcrumbs from '../../components/seo/Breadcrumbs'
import JsonLdScript from '../../components/seo/JsonLdScript'
import PriorityLinks from '../../components/seo/PriorityLinks'
import { CLIENT_CASES } from '@/lib/client-cases'
import { isValidLocale, localePath, pickLocaleCopy, type Locale } from '@/lib/i18n/config'
import { labelAbout, labelClients, labelServices } from '@/lib/i18n/labels'
import { absoluteUrl, buildBreadcrumbJsonLd, buildGraphJsonLd, buildPageMetadata, buildWebPageJsonLd } from '@/lib/seo'
import { siteConfig } from '@/lib/site'
import styles from './page.module.css'

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: rawLocale } = await params
  const locale = (isValidLocale(rawLocale) ? rawLocale : 'ru') as Locale

  return buildPageMetadata({
    title: `${labelClients(locale)} | WayOfProcessing`,
    description: pickLocaleCopy(locale, {
      ru: 'Типовые подключения Stripe для магазина, SaaS, курсов и маркетплейса: набор, срок и выплаты. Без выдуманных названий клиентов.',
      uk: 'Типові підключення Stripe для магазину, SaaS, курсів і маркетплейса: набір, строк і виплати. Без вигаданих назв клієнтів.',
      en: 'Typical Stripe setups for stores, SaaS, courses and marketplaces: stack, timeline and payouts. No invented client names.',
    }),
    path: '/clients',
    locale,
  })
}

export default async function ClientsPage({ params }: Props) {
  const { locale: rawLocale } = await params
  const locale = (isValidLocale(rawLocale) ? rawLocale : 'ru') as Locale
  const title = labelClients(locale)

  const labels = {
    task: pickLocaleCopy(locale, { ru: 'Задача. ', uk: 'Завдання. ', en: 'Task. ' }),
    stack: pickLocaleCopy(locale, { ru: 'Набор. ', uk: 'Набір. ', en: 'Stack. ' }),
    time: pickLocaleCopy(locale, { ru: 'Срок. ', uk: 'Строк. ', en: 'Time. ' }),
    payout: pickLocaleCopy(locale, { ru: 'Выплаты. ', uk: 'Виплати. ', en: 'Payout. ' }),
  }

  return (
    <>
      <JsonLdScript
        data={buildGraphJsonLd([
          buildBreadcrumbJsonLd(
            [
              { name: siteConfig.name, path: '/' },
              { name: title, path: '/clients' },
            ],
            locale,
          ),
          buildWebPageJsonLd({
            title,
            description: pickLocaleCopy(locale, {
              ru: 'Типовые подключения по сферам, не именные кейсы.',
              uk: 'Типові підключення за сферами, не іменні кейси.',
              en: 'Typical setups by sector, not named case studies.',
            }),
            path: '/clients',
            locale,
          }),
          {
            '@type': 'ItemList',
            name: title,
            itemListElement: CLIENT_CASES.map((item, index) => ({
              '@type': 'ListItem',
              position: index + 1,
              name: item.sphere[locale],
              url: absoluteUrl(localePath(item.links[0].href, locale)),
            })),
          },
        ])}
      />
      <Navbar />
      <Breadcrumbs
        items={[
          { name: siteConfig.name, path: localePath('/', locale) },
          { name: title, path: localePath('/clients', locale) },
        ]}
      />
      <main className={styles.page}>
        <div className={styles.inner}>
          <header className={styles.header}>
            <h1 className={styles.title}>{title}</h1>
          </header>
          <p className={styles.intro}>
            {pickLocaleCopy(locale, {
              ru: 'Названия компаний и цитаты клиентов мы не публикуем: письменного согласия на это нет, а выдуманный отзыв хуже, чем его отсутствие. Ниже — типовые подключения по сферам: что ставим, за какой срок идёт базовый запуск и куда уходят выплаты. Это не проверенная выручка конкретных клиентов.',
              uk: 'Назви компаній і цитати клієнтів ми не публікуємо: письмової згоди на це немає, а вигаданий відгук гірший за його відсутність. Нижче — типові підключення за сферами: що ставимо, за який строк іде базовий запуск і куди йдуть виплати. Це не перевірена виручка конкретних клієнтів.',
              en: 'We do not publish client brand names or quotes. There is no written consent for that, and a fake review would be worse than none. Below are typical setups by sector: what is connected, how long a basic launch takes, and how money is paid out. These are not audited revenue results.',
            })}
          </p>

          <div className={styles.grid}>
            {CLIENT_CASES.map((item) => (
              <article key={item.id} className={styles.card}>
                <div className={styles.media}>
                  <Image
                    src={item.image}
                    alt={item.imageAlt[locale]}
                    fill
                    sizes="(max-width: 900px) 100vw, 50vw"
                    className={styles.mediaImage}
                  />
                </div>
                <div className={styles.body}>
                  <h2 className={styles.sphere}>{item.sphere[locale]}</h2>
                  <dl className={styles.meta}>
                    <div className={styles.metaRow}>
                      <dt>{labels.task}</dt>
                      <dd>{item.task[locale]}</dd>
                    </div>
                    <div className={styles.metaRow}>
                      <dt>{labels.stack}</dt>
                      <dd>{item.stack[locale]}</dd>
                    </div>
                    <div className={styles.metaRow}>
                      <dt>{labels.time}</dt>
                      <dd>{item.time[locale]}</dd>
                    </div>
                    <div className={styles.metaRow}>
                      <dt>{labels.payout}</dt>
                      <dd>{item.payout[locale]}</dd>
                    </div>
                  </dl>
                  <ul className={styles.links}>
                    {item.links.map((link) => (
                      <li key={link.href}>
                        <Link href={localePath(link.href, locale)}>
                          {link.label[locale]}
                          <span aria-hidden="true">→</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>

          <section className={styles.noteCard} aria-labelledby="clients-restricted-heading">
            <h2 id="clients-restricted-heading" className={styles.noteTitle}>
              {pickLocaleCopy(locale, {
                ru: 'Ограниченные ниши',
                uk: 'Обмежені ніші',
                en: 'Restricted niches',
              })}
            </h2>
            <p className={styles.noteText}>
              {pickLocaleCopy(locale, {
                ru: 'Forex, gaming, adult и похожие категории здесь не стоят как истории успеха. Stripe многие из них ограничивает. Сначала смотрим сайт и можем отказать в заявке.',
                uk: 'Forex, gaming, adult і схожі категорії тут не стоять як історії успіху. Stripe багато з них обмежує. Спочатку дивимося сайт і можемо відмовити в заявці.',
                en: 'Forex, gaming, adult and similar categories are not listed here as success stories. Stripe restricts many of them. We review the site first and may decline the request.',
              })}
            </p>
            <ul className={styles.links}>
              <li>
                <Link href={localePath('/niches/high-risk', locale)}>
                  {pickLocaleCopy(locale, {
                    ru: 'High-risk ниши',
                    uk: 'High-risk ніші',
                    en: 'High-risk niches',
                  })}
                  <span aria-hidden="true">→</span>
                </Link>
              </li>
              <li>
                <Link href={localePath('/niches/gaming', locale)}>
                  {pickLocaleCopy(locale, { ru: 'Gaming', uk: 'Gaming', en: 'Gaming' })}
                  <span aria-hidden="true">→</span>
                </Link>
              </li>
            </ul>
          </section>

          <section className={styles.services} aria-labelledby="clients-services-heading">
            <h2 id="clients-services-heading" className={styles.servicesTitle}>
              {labelServices(locale)}
            </h2>
            <ul className={styles.servicesList}>
              <li>
                <Link href={localePath('/services/processing-turnkey', locale)}>
                  {pickLocaleCopy(locale, {
                    ru: 'Процессинг Stripe под ключ',
                    uk: 'Процесинг Stripe під ключ',
                    en: 'Turnkey Stripe processing',
                  })}
                  <span aria-hidden="true">→</span>
                </Link>
              </li>
              <li>
                <Link href={localePath('/services/stripe-account-rent', locale)}>
                  {pickLocaleCopy(locale, {
                    ru: 'Аренда аккаунта Stripe',
                    uk: 'Оренда акаунта Stripe',
                    en: 'Rent a Stripe account',
                  })}
                  <span aria-hidden="true">→</span>
                </Link>
              </li>
              <li>
                <Link href={localePath('/services/stripe-account-buy', locale)}>
                  {pickLocaleCopy(locale, {
                    ru: 'Покупка аккаунта Stripe',
                    uk: 'Купівля акаунта Stripe',
                    en: 'Buy a Stripe account',
                  })}
                  <span aria-hidden="true">→</span>
                </Link>
              </li>
              <li>
                <Link href={localePath('/niches', locale)}>
                  {pickLocaleCopy(locale, {
                    ru: 'Все ниши для Stripe',
                    uk: 'Усі ніші для Stripe',
                    en: 'All Stripe niches',
                  })}
                  <span aria-hidden="true">→</span>
                </Link>
              </li>
              <li>
                <Link href={localePath('/about', locale)}>
                  {labelAbout(locale)}
                  <span aria-hidden="true">→</span>
                </Link>
              </li>
            </ul>
          </section>
        </div>
      </main>
      <PriorityLinks locale={locale} />
      <Footer />
    </>
  )
}
