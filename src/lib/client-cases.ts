import type { Locale } from './i18n/config'

export type CaseLink = {
  href: string
  label: Record<Locale, string>
}

export type CaseItem = {
  id: string
  sphere: Record<Locale, string>
  task: Record<Locale, string>
  stack: Record<Locale, string>
  time: Record<Locale, string>
  payout: Record<Locale, string>
  image: string
  imageAlt: Record<Locale, string>
  links: CaseLink[]
}

export const CLIENT_CASES: CaseItem[] = [
  {
    id: 'ecommerce',
    sphere: {
      ru: 'Интернет-магазин',
      uk: 'Інтернет-магазин',
      en: 'Online store',
    },
    task: {
      ru: 'Приём карт от покупателей за рубежом.',
      uk: 'Прийом карток від покупців з-за кордону.',
      en: 'Card payments from buyers abroad.',
    },
    stack: {
      ru: 'Процессинг Stripe под ключ или аренда аккаунта, checkout на сайте.',
      uk: 'Процесинг Stripe під ключ або оренда акаунта, checkout на сайті.',
      en: 'Turnkey Stripe processing or account rental, with checkout on the site.',
    },
    time: {
      ru: 'Базовый запуск от 3 рабочих дней, если готовы сайт и описание товаров.',
      uk: 'Базовий запуск від 3 робочих днів, якщо готові сайт і опис товарів.',
      en: 'A basic launch is from 3 business days when the site and product descriptions are ready.',
    },
    payout: {
      ru: 'EUR, USD или USDT. Обычный цикл выплат — около 3 дней, схему фиксируем до старта.',
      uk: 'EUR, USD або USDT. Звичайний цикл виплат — близько 3 днів, схему фіксуємо до старту.',
      en: 'EUR, USD or USDT. The usual payout cycle is about 3 days. We lock the scheme before launch.',
    },
    image: '/images/landings/ecommerce-hero.webp',
    imageAlt: {
      ru: 'Оплата картой в ритейле и интернет-магазине',
      uk: 'Оплата карткою в ритейлі та інтернет-магазині',
      en: 'Card payment in retail and online store',
    },
    links: [
      {
        href: '/services/processing-turnkey',
        label: {
          ru: 'Процессинг под ключ',
          uk: 'Процесинг під ключ',
          en: 'Turnkey processing',
        },
      },
      {
        href: '/services/stripe-account-rent',
        label: {
          ru: 'Аренда аккаунта',
          uk: 'Оренда акаунта',
          en: 'Account rental',
        },
      },
      {
        href: '/solutions/stripe-ukraine',
        label: {
          ru: 'Stripe для Украины',
          uk: 'Stripe для України',
          en: 'Stripe for Ukraine',
        },
      },
    ],
  },
  {
    id: 'saas',
    sphere: {
      ru: 'SaaS и подписки',
      uk: 'SaaS і підписки',
      en: 'SaaS and subscriptions',
    },
    task: {
      ru: 'Повторные списания без ручных счетов.',
      uk: 'Повторні списання без ручних рахунків.',
      en: 'Repeat charges without manual invoices.',
    },
    stack: {
      ru: 'Процессинг и, при пилоте, аренда аккаунта. Подписки через Stripe Billing или Payment Link.',
      uk: 'Процесинг і, для пілоту, оренда акаунта. Підписки через Stripe Billing або Payment Link.',
      en: 'Processing and, for a pilot, account rental. Subscriptions via Stripe Billing or Payment Link.',
    },
    time: {
      ru: 'Тот же ориентир «от 3 дней» для базового доступа. Срок растёт, если нужны свой MCC и routing.',
      uk: 'Той самий орієнтир «від 3 днів» для базового доступу. Строк зростає, якщо потрібні свій MCC і routing.',
      en: 'The same “from 3 days” guide applies to basic access. A custom MCC and routing take longer.',
    },
    payout: {
      ru: 'Вывод в EUR, USD или USDT на согласованный счёт.',
      uk: 'Вивід у EUR, USD або USDT на узгоджений рахунок.',
      en: 'Payouts in EUR, USD or USDT to the agreed account.',
    },
    image: '/images/landings/saas-hero.webp',
    imageAlt: {
      ru: 'Дашборд SaaS и аналитика подписок',
      uk: 'Дашборд SaaS і аналітика підписок',
      en: 'SaaS dashboard and subscription analytics',
    },
    links: [
      {
        href: '/niches/saas',
        label: { ru: 'Stripe для SaaS', uk: 'Stripe для SaaS', en: 'Stripe for SaaS' },
      },
      {
        href: '/services/processing-turnkey',
        label: {
          ru: 'Процессинг под ключ',
          uk: 'Процесинг під ключ',
          en: 'Turnkey processing',
        },
      },
      {
        href: '/services/stripe-account-rent',
        label: {
          ru: 'Аренда аккаунта',
          uk: 'Оренда акаунта',
          en: 'Account rental',
        },
      },
    ],
  },
  {
    id: 'courses',
    sphere: {
      ru: 'Онлайн-курсы',
      uk: 'Онлайн-курси',
      en: 'Online courses',
    },
    task: {
      ru: 'Оплата без отдельной разработки checkout.',
      uk: 'Оплата без окремої розробки checkout.',
      en: 'Payment without a custom checkout build.',
    },
    stack: {
      ru: 'Payment Link или Invoice. Программист на стороне клиента не обязателен.',
      uk: 'Payment Link або Invoice. Програміст на боці клієнта не обовʼязковий.',
      en: 'Payment Link or Invoice. A developer on the client side is not required.',
    },
    time: {
      ru: 'Ссылка на оплату появляется после проверки ниши и передачи доступа.',
      uk: 'Посилання на оплату зʼявляється після перевірки ніші і передачі доступу.',
      en: 'The payment link follows the niche review and access handoff.',
    },
    payout: {
      ru: 'Валюта или USDT — как в договоре на запуск.',
      uk: 'Валюта або USDT — як у договорі на запуск.',
      en: 'Currency or USDT, as agreed before launch.',
    },
    image: '/images/landings/courses-hero.webp',
    imageAlt: {
      ru: 'Команда за ноутбуками — онлайн-обучение',
      uk: 'Команда за ноутбуками — онлайн-навчання',
      en: 'Team with laptops for online learning',
    },
    links: [
      {
        href: '/niches/online-courses',
        label: {
          ru: 'Stripe для курсов',
          uk: 'Stripe для курсів',
          en: 'Stripe for courses',
        },
      },
      {
        href: '/services/stripe-account-rent',
        label: {
          ru: 'Аренда аккаунта',
          uk: 'Оренда акаунта',
          en: 'Account rental',
        },
      },
      {
        href: '/services/processing-turnkey',
        label: {
          ru: 'Процессинг под ключ',
          uk: 'Процесинг під ключ',
          en: 'Turnkey processing',
        },
      },
    ],
  },
  {
    id: 'marketplace',
    sphere: {
      ru: 'Маркетплейс оператора',
      uk: 'Маркетплейс оператора',
      en: 'Operator marketplace',
    },
    task: {
      ru: 'Один контур приёма для каталога, выплаты оператору, а не дробление на продавцов внутри Stripe.',
      uk: 'Один контур прийому для каталогу, виплати оператору, а не дроблення на продавців усередині Stripe.',
      en: 'One acceptance stack for a catalogue, with payouts to the operator rather than a split inside Stripe.',
    },
    stack: {
      ru: 'Аренда или покупка аккаунта плюс CRM по транзакциям. Это не обещание Stripe Connect.',
      uk: 'Оренда або купівля акаунта плюс CRM за транзакціями. Це не обіцянка Stripe Connect.',
      en: 'Account rental or purchase plus a transaction CRM. This is not a promise of Stripe Connect.',
    },
    time: {
      ru: 'Срок называем после проверки модели споров: у маркетплейса chargeback чаще выше, чем у одного магазина.',
      uk: 'Строк називаємо після перевірки моделі спорів: у маркетплейса chargeback частіше вищий, ніж в одного магазину.',
      en: 'We quote timing after reviewing the dispute model. Marketplaces often see a higher chargeback rate than a single store.',
    },
    payout: {
      ru: 'Схема выплат оператору фиксируется до запуска.',
      uk: 'Схему виплат оператору фіксуємо до запуску.',
      en: 'The operator payout scheme is fixed before launch.',
    },
    image: '/images/landings/marketplace-hero.webp',
    imageAlt: {
      ru: 'Оплата смартфоном на кассе маркетплейса',
      uk: 'Оплата смартфоном на касі маркетплейса',
      en: 'Phone payment at a marketplace checkout',
    },
    links: [
      {
        href: '/niches/marketplace',
        label: {
          ru: 'Stripe для маркетплейса',
          uk: 'Stripe для маркетплейса',
          en: 'Stripe for marketplaces',
        },
      },
      {
        href: '/services/stripe-account-buy',
        label: {
          ru: 'Покупка аккаунта',
          uk: 'Купівля акаунта',
          en: 'Buy an account',
        },
      },
      {
        href: '/services/stripe-account-rent',
        label: {
          ru: 'Аренда аккаунта',
          uk: 'Оренда акаунта',
          en: 'Account rental',
        },
      },
    ],
  },
]
