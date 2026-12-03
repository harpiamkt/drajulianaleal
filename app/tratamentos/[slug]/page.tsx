import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Faq } from '@/components/faq'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { Testimonials } from '@/components/testimonials'
import { ConversionBanner } from '@/components/treatment/conversion-banner'
import { Indications } from '@/components/treatment/indications'
import { ProcessSteps } from '@/components/treatment/process-steps'
import { TreatmentAuthority } from '@/components/treatment/treatment-authority'
import { TreatmentHero } from '@/components/treatment/treatment-hero'
import { getTreatment, treatments } from '@/lib/treatments'

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return treatments.map((treatment) => ({ slug: treatment.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const treatment = getTreatment(slug)
  if (!treatment) return {}
  const pageUrl = `https://julianalealdermatologia.com.br/tratamentos/${slug}`
  const imageUrl = `https://julianalealdermatologia.com.br${treatment.image.src}`

  return {
    title: treatment.seo.title,
    description: treatment.seo.description,
    keywords: [
      treatment.category,
      treatment.title,
      'dermatologista em Ipanema',
      'dermatologia no Rio de Janeiro',
      ...treatment.card.items,
    ],
    alternates: { canonical: pageUrl },
    openGraph: {
      type: 'article',
      locale: 'pt_BR',
      url: pageUrl,
      siteName: 'Dra. Juliana Leal Dermatologia',
      title: treatment.seo.title,
      description: treatment.seo.description,
      images: [{ url: imageUrl, alt: treatment.image.alt }],
    },
    twitter: {
      card: 'summary_large_image',
      title: treatment.seo.title,
      description: treatment.seo.description,
      images: [{ url: imageUrl, alt: treatment.image.alt }],
    },
  }
}

export default async function TreatmentPage({ params }: Props) {
  const { slug } = await params
  const treatment = getTreatment(slug)
  if (!treatment) notFound()

  const pageUrl = `https://julianalealdermatologia.com.br/tratamentos/${slug}`
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'MedicalWebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: treatment.seo.title,
        description: treatment.seo.description,
        inLanguage: 'pt-BR',
        about: { '@id': 'https://julianalealdermatologia.com.br/#physician' },
        primaryImageOfPage: `https://julianalealdermatologia.com.br${treatment.image.src}`,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Início', item: 'https://julianalealdermatologia.com.br/' },
          { '@type': 'ListItem', position: 2, name: 'Tratamentos', item: 'https://julianalealdermatologia.com.br/#tratamentos' },
          { '@type': 'ListItem', position: 3, name: treatment.title, item: pageUrl },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: treatment.faqs.map(({ q, a }) => ({
          '@type': 'Question',
          name: q,
          acceptedAnswer: { '@type': 'Answer', text: a },
        })),
      },
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }}
      />
      <SiteHeader />
      <main>
        <TreatmentHero treatment={treatment} />
        <ProcessSteps process={treatment.process} />
        <Indications indications={treatment.indications} />
        <ConversionBanner banner={treatment.banner} />
        <TreatmentAuthority authority={treatment.authority} />
        <Testimonials />
        <Faq
          items={treatment.faqs}
          eyebrow={treatment.title}
          title="Dúvidas sobre o tratamento"
        />
      </main>
      <SiteFooter />
    </>
  )
}
