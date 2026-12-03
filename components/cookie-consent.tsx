'use client'

import { Analytics } from '@vercel/analytics/next'
import Link from 'next/link'
import { useEffect, useState } from 'react'

const consentCookie = 'juliana-leal-cookie-consent'
const tagManagerId = 'GTM-KN3M6WP7'

type ConsentState = 'checking' | 'unset' | 'accepted' | 'rejected'

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>
  }
}

function loadTagManager() {
  if (document.getElementById('google-tag-manager')) return
  window.dataLayer = window.dataLayer || []
  window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' })
  const script = document.createElement('script')
  script.id = 'google-tag-manager'
  script.async = true
  script.src = `https://www.googletagmanager.com/gtm.js?id=${tagManagerId}`
  document.head.appendChild(script)
}

export function CookieConsent() {
  const [consent, setConsent] = useState<ConsentState>('checking')

  useEffect(() => {
    const savedConsent = document.cookie
      .split('; ')
      .find((cookie) => cookie.startsWith(`${consentCookie}=`))
      ?.split('=')[1]

    if (savedConsent === 'accepted') {
      setConsent('accepted')
      loadTagManager()
    } else if (savedConsent === 'rejected') {
      setConsent('rejected')
    } else {
      setConsent('unset')
    }
  }, [])

  function chooseConsent(choice: 'accepted' | 'rejected') {
    document.cookie = `${consentCookie}=${choice}; max-age=${60 * 60 * 24 * 180}; path=/; SameSite=Lax; Secure`
    setConsent(choice)
    if (choice === 'accepted') loadTagManager()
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
          Aceitar cookies
        </button>
      </div>
    </aside>
  )
}
