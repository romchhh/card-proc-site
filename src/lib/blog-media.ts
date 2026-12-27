const LOCAL_BLOG_IMAGES: Record<string, string> = {
  'stripe-account-rental-high-risk': '/images/blog/stripe-account-rental-high-risk.webp',
  'stripe-chargeback-dispute-prevention': '/images/blog/stripe-chargeback-dispute-prevention.webp',
  'smart-payment-routing-stripe-uptime': '/images/blog/smart-payment-routing-stripe-uptime.webp',
  'stripe-international-payment-integration': '/images/blog/stripe-international-payment-integration.webp',
  'stripe-for-your-business': '/images/landings/ecommerce-hero.webp',
  'business-categories-stripe': '/images/landings/niches-hero.webp',
  'stripe-platform-rules': '/images/about-legal.webp',
  'stripe-payment-routing-uptime': '/images/blog/smart-payment-routing-stripe-uptime.webp',
  'stripe-chargeback-prevention': '/images/blog/stripe-chargeback-dispute-prevention.webp',
  'stripe-subscriptions-saas': '/images/landings/saas-hero.webp',
  'stripe-webhooks-guide': '/images/service-processing.webp',
  'stripe-via-php-api': '/images/accounts/account-2.webp',
  'fast-payment-system': '/images/service-rent.webp',
  'fast-payment-system-ecommerce': '/images/landings/marketplace-hero.webp',
  'stripe-restricted-business-categories': '/images/landings/issues-hero.webp',
  'how-to-choose-payment-system': '/images/stripe-card-dark.webp',
  'stripe-wordpress-integration': '/images/landings/courses-hero.webp',
  'what-is-stripe-scaling-business': '/images/about-hero.webp',
  'stripe-international-payments-integration': '/images/blog/stripe-international-payment-integration.webp',
  'international-payments-for-business': '/images/landings/ukraine-hero.webp',
}

export function getLocalBlogImage(slug: string, fallback: string): string {
  return LOCAL_BLOG_IMAGES[slug] ?? (fallback.startsWith('/') ? fallback : '/images/hero-stripe.webp')
}
