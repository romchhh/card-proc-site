import blogData from '@/data/blog.json'
import { getLocalBlogImage } from './blog-media'
import { isValidServiceSlug, type ServiceSlug } from './services'

export type BlogLocalePost = {
  title: string
  excerpt: string
  category: string
  readTime: string
  imageAlt: string
  body: string
}

export type BlogPost = {
  slug: string
  date: string
  image: string
  ru: BlogLocalePost
  uk?: BlogLocalePost
  en: BlogLocalePost
}

export type BlogPostView = BlogLocalePost & {
  slug: string
  date: string
  image: string
}

export type BlogLocale = 'ru' | 'uk' | 'en'

const posts = blogData.posts as BlogPost[]

export function localizePost(post: BlogPost, locale: BlogLocale): BlogPostView {
  const copy = post[locale] ?? post.ru
  return {
    slug: post.slug,
    date: post.date,
    image: getLocalBlogImage(post.slug, post.image),
    ...copy,
  }
}

export function getAllPosts(): BlogPost[] {
  return [...posts].sort((a, b) => b.date.localeCompare(a.date))
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return posts.find((post) => post.slug === slug)
}

export function getAllPostViews(locale: BlogLocale): BlogPostView[] {
  return getAllPosts().map((post) => localizePost(post, locale))
}

export function getPostView(slug: string, locale: BlogLocale): BlogPostView | undefined {
  const post = getPostBySlug(slug)
  return post ? localizePost(post, locale) : undefined
}

export function getRelatedPosts(slug: string, limit = 3): BlogPost[] {
  return getAllPosts().filter((post) => post.slug !== slug).slice(0, limit)
}

const POST_RELATED_SERVICES: Record<string, ServiceSlug[]> = {
  'stripe-for-your-business': ['stripe-account-rent', 'stripe-account-buy', 'processing-turnkey'],
  'stripe-via-php-api': ['processing-turnkey'],
  'fast-payment-system': ['processing-turnkey', 'stripe-account-rent'],
  'business-categories-stripe': ['stripe-account-buy', 'legal-entity-bank'],
  'stripe-webhooks-guide': ['processing-turnkey'],
  'stripe-subscriptions-saas': ['processing-turnkey', 'stripe-account-rent'],
  'stripe-chargeback-prevention': ['processing-turnkey', 'stripe-account-buy'],
  'fast-payment-system-ecommerce': ['processing-turnkey', 'stripe-account-rent'],
  'stripe-restricted-business-categories': ['legal-entity-bank', 'stripe-account-buy'],
  'stripe-platform-rules': ['legal-entity-bank', 'stripe-account-buy'],
  'how-to-choose-payment-system': ['processing-turnkey', 'legal-entity-bank'],
  'stripe-wordpress-integration': ['processing-turnkey'],
  'what-is-stripe-scaling-business': ['stripe-account-buy', 'processing-turnkey'],
  'stripe-international-payments-integration': ['processing-turnkey', 'legal-entity-bank'],
  'international-payments-for-business': ['processing-turnkey', 'legal-entity-bank'],
  'stripe-payment-routing-uptime': ['processing-turnkey', 'stripe-account-rent'],
  'stripe-account-rental-high-risk': ['stripe-account-rent', 'processing-turnkey'],
  'stripe-chargeback-dispute-prevention': ['processing-turnkey', 'stripe-account-buy'],
  'smart-payment-routing-stripe-uptime': ['processing-turnkey', 'stripe-account-rent'],
  'stripe-international-payment-integration': ['processing-turnkey', 'legal-entity-bank'],
}

export function getRelatedServiceSlugs(postSlug: string): ServiceSlug[] {
  return (POST_RELATED_SERVICES[postSlug] ?? []).filter(isValidServiceSlug)
}

type RelatedLanding = {
  path: string
  ru: { title: string; description: string }
  uk: { title: string; description: string }
  en: { title: string; description: string }
}

const POST_RELATED_LANDINGS: Record<string, RelatedLanding[]> = {
  'stripe-for-your-business': [
    {
      path: '/jurisdictions',
      ru: { title: 'Stripe по странам', description: 'Польша, Эстония и Великобритания: налог, срок, банк.' },
      uk: { title: 'Stripe за країнами', description: 'Польща, Естонія і Велика Британія: податок, строк, банк.' },
      en: { title: 'Stripe by country', description: 'Poland, Estonia and the UK: tax, timing and banking.' },
    },
    {
      path: '/niches/saas',
      ru: { title: 'Stripe для SaaS', description: 'Подписки, пробный период и повторные списания.' },
      uk: { title: 'Stripe для SaaS', description: 'Підписки, пробний період і повторні списання.' },
      en: { title: 'Stripe for SaaS', description: 'Subscriptions, trials and recurring charges.' },
    },
  ],
  'stripe-via-php-api': [
    {
      path: '/niches/saas',
      ru: { title: 'Stripe для SaaS', description: 'Checkout, webhooks и доступ после оплаты.' },
      uk: { title: 'Stripe для SaaS', description: 'Checkout, webhooks і доступ після оплати.' },
      en: { title: 'Stripe for SaaS', description: 'Checkout, webhooks and access after payment.' },
    },
  ],
  'fast-payment-system': [
    {
      path: '/niches/online-courses',
      ru: { title: 'Stripe для онлайн-курсов', description: 'Выдача доступа, возвраты и НДС на цифровые услуги.' },
      uk: { title: 'Stripe для онлайн-курсів', description: 'Видача доступу, повернення і ПДВ на цифрові послуги.' },
      en: { title: 'Stripe for online courses', description: 'Access delivery, refunds and VAT on digital services.' },
    },
  ],
  'business-categories-stripe': [
    {
      path: '/niches/high-risk',
      ru: { title: 'High-risk и Stripe', description: 'Какие ниши ограничены и что проверяют до заявки.' },
      uk: { title: 'High-risk і Stripe', description: 'Які ніші обмежені і що перевіряють до заявки.' },
      en: { title: 'High-risk and Stripe', description: 'Which niches are restricted and what is checked first.' },
    },
    {
      path: '/niches/gaming',
      ru: { title: 'Stripe для gaming', description: 'In-game покупки, гео и возрастные ограничения.' },
      uk: { title: 'Stripe для gaming', description: 'In-game покупки, гео і вікові обмеження.' },
      en: { title: 'Stripe for gaming', description: 'In-game purchases, geo and age limits.' },
    },
  ],
  'stripe-webhooks-guide': [
    {
      path: '/niches/saas',
      ru: { title: 'Stripe для SaaS', description: 'События подписки, dunning и доступ пользователя.' },
      uk: { title: 'Stripe для SaaS', description: 'Події підписки, dunning і доступ користувача.' },
      en: { title: 'Stripe for SaaS', description: 'Subscription events, dunning and user access.' },
    },
  ],
  'stripe-subscriptions-saas': [
    {
      path: '/niches/saas',
      ru: { title: 'Stripe для SaaS и подписок', description: 'Рекуррентные платежи, отмена и споры.' },
      uk: { title: 'Stripe для SaaS і підписок', description: 'Рекурентні платежі, скасування і спори.' },
      en: { title: 'Stripe for SaaS and subscriptions', description: 'Recurring payments, cancellation and disputes.' },
    },
  ],
  'stripe-chargeback-prevention': [
    {
      path: '/solutions/stripe-account-issues',
      ru: { title: 'Проблемы с аккаунтом Stripe', description: 'Блокировки, review, hold и запросы документов.' },
      uk: { title: 'Проблеми з акаунтом Stripe', description: 'Блокування, review, hold і запити документів.' },
      en: { title: 'Stripe account issues', description: 'Blocks, reviews, holds and document requests.' },
    },
    {
      path: '/niches/high-risk',
      ru: { title: 'High-risk ниши', description: 'Где доля споров выше и что готовить заранее.' },
      uk: { title: 'High-risk ніші', description: 'Де частка спорів вища і що готувати заздалегідь.' },
      en: { title: 'High-risk niches', description: 'Where dispute rates run higher and what to prepare.' },
    },
  ],
  'fast-payment-system-ecommerce': [
    {
      path: '/niches/marketplace',
      ru: { title: 'Stripe для маркетплейса', description: 'Connect, продавец и проверка платформы.' },
      uk: { title: 'Stripe для маркетплейсу', description: 'Connect, продавець і перевірка платформи.' },
      en: { title: 'Stripe for marketplaces', description: 'Connect, the seller and platform review.' },
    },
  ],
  'stripe-restricted-business-categories': [
    {
      path: '/niches/high-risk',
      ru: { title: 'High-risk и Stripe', description: 'Forex, вейпы и другие ограниченные категории.' },
      uk: { title: 'High-risk і Stripe', description: 'Forex, вейпи та інші обмежені категорії.' },
      en: { title: 'High-risk and Stripe', description: 'Forex, vapes and other restricted categories.' },
    },
  ],
  'stripe-platform-rules': [
    {
      path: '/jurisdictions/united-kingdom',
      ru: { title: 'Stripe в Великобритании', description: 'Ltd, Companies House и подключение платежей.' },
      uk: { title: 'Stripe у Великій Британії', description: 'Ltd, Companies House і підключення платежів.' },
      en: { title: 'Stripe in the UK', description: 'Ltd, Companies House and payment setup.' },
    },
  ],
  'how-to-choose-payment-system': [
    {
      path: '/compare/stripe-alternatives',
      ru: { title: 'Альтернативы Stripe', description: 'Paddle, Lemon Squeezy, Adyen и Mollie — когда смотреть.' },
      uk: { title: 'Альтернативи Stripe', description: 'Paddle, Lemon Squeezy, Adyen і Mollie — коли дивитися.' },
      en: { title: 'Stripe alternatives', description: 'Paddle, Lemon Squeezy, Adyen and Mollie — when to look.' },
    },
    {
      path: '/niches',
      ru: { title: 'Stripe для ниш', description: 'Как модель бизнеса влияет на формат подключения.' },
      uk: { title: 'Stripe для ніш', description: 'Як модель бізнесу впливає на формат підключення.' },
      en: { title: 'Stripe niches', description: 'How the business model changes the setup format.' },
    },
  ],
  'stripe-wordpress-integration': [
    {
      path: '/niches/online-courses',
      ru: { title: 'Онлайн-курсы и цифровые товары', description: 'Выдача доступа и возвраты на WordPress-витрине.' },
      uk: { title: 'Онлайн-курси і цифрові товари', description: 'Видача доступу і повернення на WordPress-вітрині.' },
      en: { title: 'Courses and digital goods', description: 'Access delivery and refunds on a WordPress store.' },
    },
  ],
  'what-is-stripe-scaling-business': [
    {
      path: '/jurisdictions',
      ru: { title: 'Юрисдикции для Stripe', description: 'Когда нужна компания в другой стране.' },
      uk: { title: 'Юрисдикції для Stripe', description: 'Коли потрібна компанія в іншій країні.' },
      en: { title: 'Stripe jurisdictions', description: 'When a company in another country is needed.' },
    },
  ],
  'stripe-international-payments-integration': [
    {
      path: '/jurisdictions/poland',
      ru: { title: 'Stripe в Польше', description: 'sp. z o.o., S24 и приём платежей в ЕС.' },
      uk: { title: 'Stripe у Польщі', description: 'sp. z o.o., S24 і прийом платежів в ЄС.' },
      en: { title: 'Stripe in Poland', description: 'sp. z o.o., S24 and EU payment acceptance.' },
    },
    {
      path: '/solutions/stripe-ukraine',
      ru: { title: 'Stripe для Украины', description: 'Как принимать оплату, если прямое подключение недоступно.' },
      uk: { title: 'Stripe для України', description: 'Як приймати оплату, якщо пряме підключення недоступне.' },
      en: { title: 'Stripe for Ukraine', description: 'How to accept payments when direct onboarding is unavailable.' },
    },
  ],
  'international-payments-for-business': [
    {
      path: '/jurisdictions/estonia',
      ru: { title: 'Stripe в Эстонии', description: 'OÜ, e-Residency и налог на распределённую прибыль.' },
      uk: { title: 'Stripe в Естонії', description: 'OÜ, e-Residency і податок на розподілений прибуток.' },
      en: { title: 'Stripe in Estonia', description: 'OÜ, e-Residency and tax on distributed profit.' },
    },
  ],
  'stripe-payment-routing-uptime': [
    {
      path: '/solutions/stripe-account-issues',
      ru: { title: 'Блокировки и hold', description: 'Что делать, если основной канал ушёл на проверку.' },
      uk: { title: 'Блокування і hold', description: 'Що робити, якщо основний канал пішов на перевірку.' },
      en: { title: 'Blocks and holds', description: 'What to do if the main channel goes into review.' },
    },
  ],
  'stripe-account-rental-high-risk': [
    {
      path: '/niches/high-risk',
      ru: { title: 'High-risk и Stripe', description: 'Скрининг ниши до аренды или покупки аккаунта.' },
      uk: { title: 'High-risk і Stripe', description: 'Скринінг ніші до оренди або купівлі акаунта.' },
      en: { title: 'High-risk and Stripe', description: 'Niche screening before renting or buying an account.' },
    },
  ],
}

export function getRelatedLandingsForPost(postSlug: string, locale: BlogLocale) {
  return (POST_RELATED_LANDINGS[postSlug] ?? []).map((item) => ({
    path: item.path,
    title: item[locale].title,
    description: item[locale].description,
  }))
}

export const SERVICE_LINK_ANCHORS: Record<BlogLocale, Record<ServiceSlug, string>> = {
  ru: {
    'stripe-account-rent': 'аренда аккаунта Stripe',
    'stripe-account-buy': 'покупка аккаунта Stripe',
    'processing-turnkey': 'процессинг Stripe под ключ',
    'legal-entity-bank': 'юрлицо и банк для Stripe',
  },
  uk: {
    'stripe-account-rent': 'оренда акаунта Stripe',
    'stripe-account-buy': 'купівля акаунта Stripe',
    'processing-turnkey': 'процесинг Stripe під ключ',
    'legal-entity-bank': 'юрособа і банк для Stripe',
  },
  en: {
    'stripe-account-rent': 'rent a Stripe account',
    'stripe-account-buy': 'buy a Stripe account',
    'processing-turnkey': 'turnkey Stripe processing',
    'legal-entity-bank': 'a company and bank for Stripe',
  },
}

export function getAllSlugs(): string[] {
  return posts.map((post) => post.slug)
}

export function formatBlogDate(date: string, locale: string): string {
  const [year, month, day] = date.split('-').map(Number)
  const parsed = new Date(year, month - 1, day)
  const tag = locale === 'en' ? 'en-GB' : locale === 'uk' ? 'uk-UA' : 'ru-RU'
  return parsed.toLocaleDateString(tag, {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  })
}
