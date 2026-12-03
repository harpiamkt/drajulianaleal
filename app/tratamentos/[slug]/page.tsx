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
import { getTreatment, treatmentAliasSlugs, treatments } from '@/lib/treatments'

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return [...treatments.map((treatment) => treatment.slug), ...treatmentAliasSlugs].map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const treatment = getTreatment(slug)
  if (!treatment) return {}
  return {
    title: treatment.seo.title,
    description: treatment.seo.description,
    alternates: { canonical: `/tratamentos/${slug}` },
  }
}

export default async function TreatmentPage({ params }: Props) {
  const { slug } = await params
  const treatment = getTreatment(slug)
  if (!treatment) notFound()

  return (
    <>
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
