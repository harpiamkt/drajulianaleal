import type { Metadata, Viewport } from 'next'
import { Playfair_Display, Plus_Jakarta_Sans } from 'next/font/google'
import { WhatsAppFloat } from '@/components/whatsapp-float'
import { CLINIC } from '@/lib/treatments'
import './globals.css'

const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair', display: 'swap' })
const jakarta = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-jakarta', display: 'swap' })
const siteUrl = 'https://julianalealdermatologia.com.br'
const heroImage = `${siteUrl}/images/2_hero-dra-juliana.webp`
const favicon = 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 64 64%22%3E%3Crect width=%2264%22 height=%2264%22 rx=%2214%22 fill=%22%23F9F8F6%22/%3E%3Ctext x=%2232%22 y=%2244%22 text-anchor=%22middle%22 font-family=%22Georgia,serif%22 font-size=%2230%22 fill=%22%23545446%22%3EJL%3C/text%3E%3C/svg%3E'
const officeHours = {
  '@type': 'OpeningHoursSpecification',
  dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
  opens: '08:00',
  closes: '20:00',
}

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Dra. Juliana Martins Leal | Dermatologista em Ipanema',
    template: '%s | Dra. Juliana Leal',
  },
  description: 'Dermatologista em Ipanema, Rio de Janeiro. Dermatologia clínica, imunodermatologia e cosmiatria com ciência, critério e acolhimento.',
  keywords: ['dermatologista em Ipanema', 'dermatologista no Rio de Janeiro', 'dermatologia clínica', 'imunodermatologia', 'cosmiatria', 'Dra. Juliana Martins Leal'],
  applicationName: 'Dra. Juliana Leal Dermatologia',
  authors: [{ name: 'Dra. Juliana Martins Leal' }],
  creator: 'Dra. Juliana Martins Leal',
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: siteUrl,
    siteName: 'Dra. Juliana Leal Dermatologia',
    title: 'Dermatologista em Ipanema: ciência, critério e acolhimento',
    description: 'Dermatologia clínica, imunodermatologia e cosmiatria com a Dra. Juliana Leal, em Ipanema, Rio de Janeiro.',
    images: [{ url: '/images/2_hero-dra-juliana.webp', width: 682, height: 1024, alt: 'Dra. Juliana Leal, dermatologista em Ipanema' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Dermatologista em Ipanema | Dra. Juliana Leal',
    description: 'Dermatologia com ciência, critério e acolhimento em Ipanema, Rio de Janeiro.',
    images: ['/images/2_hero-dra-juliana.webp'],
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 } },
  icons: { icon: [{ url: favicon, type: 'image/svg+xml' }] },
}

export const viewport: Viewport = { themeColor: '#faf9f6', colorScheme: 'light' }

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Physician',
      '@id': `${siteUrl}/#physician`,
      name: 'Dra. Juliana Martins Leal',
      medicalSpecialty: 'Dermatology',
      url: siteUrl,
      image: heroImage,
      telephone: '+5521995936539',
      identifier: [CLINIC.credentials],
      openingHoursSpecification: [officeHours],
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Rua Visconde de Pirajá, 550, Sala 313',
        addressLocality: 'Rio de Janeiro',
        addressRegion: 'RJ',
        postalCode: '22410-002',
        addressCountry: 'BR',
      },
      worksFor: { '@id': `${siteUrl}/#clinic` },
    },
    {
      '@type': 'MedicalClinic',
      '@id': `${siteUrl}/#clinic`,
      name: 'Consultório Dra. Juliana Leal Dermatologia',
      url: siteUrl,
      image: heroImage,
      telephone: '+5521995936539',
      medicalSpecialty: 'Dermatology',
      openingHoursSpecification: [officeHours],
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Rua Visconde de Pirajá, 550, Sala 313',
        addressLocality: 'Rio de Janeiro',
        addressRegion: 'RJ',
        postalCode: '22410-002',
        addressCountry: 'BR',
      },
      employee: { '@id': `${siteUrl}/#physician` },
    },
  ],
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${playfair.variable} ${jakarta.variable} bg-background`}>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('consent', 'default', { analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' }); window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });`,
          }}
        />
        <script async src="https://www.googletagmanager.com/gtm.js?id=GTM-KN3M6WP7" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      </head>
      <body className="font-sans antialiased">
        {children}
        <WhatsAppFloat />
      </body>
    </html>
  )
}
