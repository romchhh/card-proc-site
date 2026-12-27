import Image from 'next/image'
import Link from 'next/link'
import { CLIENT_CASES } from '@/lib/client-cases'
import { localePath, pickLocaleCopy, type Locale } from '@/lib/i18n/config'
import styles from './HomeCasesSection.module.css'

const HOME_CASE_IDS = ['ecommerce', 'saas', 'courses'] as const

type Props = {
  locale: Locale
}

export default function HomeCasesSection({ locale }: Props) {
  const cases = CLIENT_CASES.filter((item) =>
    (HOME_CASE_IDS as readonly string[]).includes(item.id),
  )

  return (
    <section className={styles.section} aria-labelledby="home-cases-heading">
      <div className={styles.inner}>
        <div className={styles.head}>
          <h2 id="home-cases-heading" className={styles.heading}>
            {pickLocaleCopy(locale, {
              ru: 'Типовые подключения',
              uk: 'Типові підключення',
              en: 'Typical setups',
            })}
          </h2>
          <Link href={localePath('/clients', locale)} className={styles.all}>
            {pickLocaleCopy(locale, {
              ru: 'Все сферы',
              uk: 'Усі сфери',
              en: 'All sectors',
            })}
            <span aria-hidden="true">→</span>
          </Link>
        </div>
        <p className={styles.lead}>
          {pickLocaleCopy(locale, {
            ru: 'Ниже — как обычно подключаем магазин, SaaS и курсы: задача, набор и срок. Названия клиентов и выдуманные отзывы не публикуем.',
            uk: 'Нижче — як зазвичай підключаємо магазин, SaaS і курси: завдання, набір і строк. Назви клієнтів і вигадані відгуки не публікуємо.',
            en: 'Below is how we usually connect a store, SaaS, and courses: the task, the stack, and the timeline. We do not publish client names or invented reviews.',
          })}
        </p>
        <div className={styles.grid}>
          {cases.map((item) => (
            <article key={item.id} className={styles.card}>
              <div className={styles.media}>
                <Image
                  src={item.image}
                  alt={item.imageAlt[locale]}
                  fill
                  sizes="(max-width: 900px) 100vw, 33vw"
                  className={styles.mediaImage}
                />
              </div>
              <div className={styles.body}>
                <h3 className={styles.title}>{item.sphere[locale]}</h3>
                <p className={styles.task}>{item.task[locale]}</p>
                <p className={styles.meta}>{item.time[locale]}</p>
                <Link href={localePath(item.links[0].href, locale)} className={styles.link}>
                  {item.links[0].label[locale]}
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
