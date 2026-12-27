'use client'

import { useSyncExternalStore } from 'react'
import Script from 'next/script'

const STORAGE_KEY = 'wop-cookie-consent'
const CONSENT_EVENT = 'wop-cookie-consent'
const MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID

function subscribe(onStoreChange: () => void) {
  window.addEventListener(CONSENT_EVENT, onStoreChange)
  window.addEventListener('storage', onStoreChange)
  return () => {
    window.removeEventListener(CONSENT_EVENT, onStoreChange)
    window.removeEventListener('storage', onStoreChange)
  }
}

function getSnapshot() {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === 'accepted'
  } catch {
    return false
  }
}

function getServerSnapshot() {
  return false
}

export default function GoogleAnalytics() {
  const accepted = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)

  if (!MEASUREMENT_ID || !accepted) return null

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${MEASUREMENT_ID}`}
        strategy="afterInteractive"
      />
      <Script id="ga4-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${MEASUREMENT_ID}', { anonymize_ip: true });
        `}
      </Script>
    </>
  )
}
