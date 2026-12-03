import { ClinicTour } from '@/components/clinic-tour'
import { Doctor } from '@/components/doctor'
import { Faq } from '@/components/faq'
import { Hero } from '@/components/hero'
import { Manifesto } from '@/components/manifesto'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { StatsBar } from '@/components/stats-bar'
import { Testimonials } from '@/components/testimonials'
import { Treatments } from '@/components/treatments'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  alternates: { canonical: '/' },
  openGraph: { url: '/' },
}

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <StatsBar />
        <Manifesto />
        <ClinicTour />
        <Treatments />
        <Doctor />
        <Testimonials />
        <Faq />
      </main>
      <SiteFooter />
    </>
  )
}
