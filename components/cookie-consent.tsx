'use client'

import { Analytics } from '@vercel/analytics/next'
import Link from 'next/link'
import { useEffect, useState } from 'react'

const consentStorage = 'juliana-leal-cookie-consent'

type ConsentState = 'checking' | 'unset' | 'accepted' | 'rejected'

type ConsentValue = 'granted' | 'denied'

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void
  }
}

export function CookieConsent() {
  const [consent, setConsent] = useState<ConsentState>('checking')

  useEffect(() => {
    const savedConsent = window.localStorage.getItem(consentStorage)

    if (savedConsent === 'accepted') {
      setConsent('accepted')
      window.gtag?.('consent', 'update', {
        analytics_storage: 'granted',
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied',
      })
    } else if (savedConsent === 'rejected') {
      setConsent('rejected')
    } else {
      setConsent('unset')
    }
  }, [])

  function chooseConsent(choice: 'accepted' | 'rejected') {
    window.localStorage.setItem(consentStorage, choice)
    const value: ConsentValue = choice === 'accepted' ? 'granted' : 'denied'
    window.gtag?.('consent', 'update', {
      analytics_storage: value,
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
    })
    setConsent(choice)
  }

  if (consent === 'accepted') return process.env.NODE_ENV === 'production' ? <Analytics /> : null
  if (consent !== 'unset') return null

  return (
    <aside
      aria-label="Preferências de cookies"
      className="fixed inset-x-4 bottom-4 z-[60] mx-auto flex max-w-4xl flex-col gap-4 rounded-2xl border border-primary/15 bg-background p-5 text-foreground shadow-2xl md:inset-x-6 md:flex-row md:items-center md:justify-between md:gap-6 md:p-6"
    >
      <div className="flex max-w-2xl flex-col gap-1.5">
        <p className="font-medium">Sua privacidade importa</p>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Usamos Google Analytics e Vercel Analytics, que podem utilizar cookies e tecnologias semelhantes para análise de navegação. Você pode aceitar ou recusar. Consulte a{' '}
          <Link href="/politica-de-privacidade" className="underline underline-offset-4 hover:text-foreground">
            Política de Privacidade
          </Link>.
        </p>
      </div>
      <div className="flex shrink-0 flex-wrap gap-2">
        <button type="button" onClick={() => chooseConsent('rejected')} className="rounded-full border border-primary/20 px-4 py-2.5 text-sm transition-colors hover:bg-blush focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
          Recusar análise
        </button>
        <button type="button" onClick={() => chooseConsent('accepted')} className="rounded-full bg-primary px-4 py-2.5 text-sm text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
          Aceitar
        </button>
      </div>
    </aside>
  )
}
