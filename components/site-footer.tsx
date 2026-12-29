import { ArrowUpRight, Clock3, MapPin, Phone } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { CookieConsent } from '@/components/cookie-consent'
import { MagneticButton } from '@/components/motion/magnetic-button'
import { Reveal } from '@/components/motion/reveal'
import { CLINIC, treatments, WHATSAPP_URL } from '@/lib/treatments'

export function SiteFooter() {
  return (
    <footer id="contato" className="bg-primary px-4 pt-24 pb-10 text-primary-foreground md:px-6 md:pt-32">
      <div className="mx-auto flex max-w-6xl flex-col gap-16">
        <Reveal className="flex flex-col items-start gap-10 md:flex-row md:items-end md:justify-between">
          <div className="flex max-w-2xl flex-col gap-5">
            <span className="text-xs font-medium tracking-[0.25em] text-champagne uppercase">CONSULTAS EM IPANEMA</span>
            <h2 className="font-serif text-5xl leading-[1.05] text-balance md:text-7xl">Cuidado dermatológico com escuta e critério</h2>
            <p className="max-w-md leading-relaxed text-primary-foreground/80">Agende sua consulta com a Dra. Juliana Leal.</p>
          </div>
          <MagneticButton href={WHATSAPP_URL} variant="light" external dataGtm="whatsapp-cta">
            Agendar Consulta
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </MagneticButton>
        </Reveal>

        <div className="grid gap-8 border-t border-primary-foreground/15 pt-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex gap-3">
            <MapPin className="mt-0.5 size-5 shrink-0 text-champagne" aria-hidden="true" />
            <address className="leading-relaxed text-primary-foreground/85 not-italic"><a href="https://www.google.com/maps/search/?api=1&query=Rua+Visconde+de+Piraj%C3%A1+550+Sala+313+Ipanema+Rio+de+Janeiro" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-primary-foreground">{CLINIC.addressLine1}<br />{CLINIC.addressLine2}</a></address>
          </div>
          <div className="flex gap-3">
            <Phone className="mt-0.5 size-5 shrink-0 text-champagne" aria-hidden="true" />
            <a href={CLINIC.phoneHref} className="leading-relaxed text-primary-foreground/85 hover:text-primary-foreground">Telefone / WhatsApp<br />{CLINIC.phoneDisplay}</a>
          </div>
          <div className="flex gap-3">
            <Clock3 className="mt-0.5 size-5 shrink-0 text-champagne" aria-hidden="true" />
            <p className="leading-relaxed text-primary-foreground/85">Segunda a sábado, das 8h às 20h<br />(atendimento com hora marcada)</p>
          </div>
          <div className="flex gap-3">
            <ArrowUpRight className="mt-0.5 size-5 shrink-0 text-champagne" aria-hidden="true" />
            <a href="https://instagram.com/dra_julianaleal" target="_blank" rel="noopener noreferrer" className="leading-relaxed text-primary-foreground/85 hover:text-primary-foreground">@dra_julianaleal</a>
          </div>
        </div>

        <nav aria-label="Tratamentos" className="flex flex-col gap-4 border-t border-primary-foreground/15 pt-8">
          <h2 className="font-serif text-2xl">Tratamentos</h2>
          <ul className="flex flex-wrap gap-x-6 gap-y-3">
            {treatments
              .filter((treatment) => ['psoriase', 'hidradenite-supurativa', 'dermatite-atopica', 'dermatologia-pessoas-trans'].includes(treatment.slug))
              .map((treatment) => (
                <li key={treatment.slug}>
                  <Link href={`/tratamentos/${treatment.slug}`} className="text-sm text-primary-foreground/80 underline underline-offset-4 transition-colors hover:text-primary-foreground">
                    {treatment.title}
                  </Link>
                </li>
              ))}
          </ul>
        </nav>

        <div className="overflow-hidden rounded-3xl border border-primary-foreground/15">
          <iframe title="Mapa do consultório da Dra. Juliana Leal em Ipanema" src="https://www.google.com/maps?q=Rua+Visconde+de+Piraj%C3%A1+550+Sala+313+Ipanema+Rio+de+Janeiro&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-64 w-full border-0" />
          <a href="https://www.google.com/maps/search/?api=1&query=Rua+Visconde+de+Piraj%C3%A1+550+Sala+313+Ipanema+Rio+de+Janeiro" target="_blank" rel="noopener noreferrer" className="inline-flex px-5 py-3 text-sm text-primary-foreground underline underline-offset-4">Abrir localização no Google Maps</a>
        </div>

        <div className="flex flex-col gap-6 border-t border-primary-foreground/15 pt-8 text-sm text-primary-foreground/75 md:flex-row md:items-center md:justify-between">
          <div className="inline-block w-fit rounded-xl bg-[#FAF9F6] px-4 py-2.5">
            <Image src="/images/logo-juliana-leal.jpg" alt="Juliana Leal" width={469} height={199} className="h-12 w-auto" />
          </div>
          <div className="flex flex-col gap-3 md:items-end">
            <Link href="/politica-de-privacidade" className="w-fit underline underline-offset-4 hover:text-primary-foreground">Política de Privacidade</Link>
            <p className="md:max-w-2xl md:text-right">© 2026 Dra. Juliana Martins Leal · Médica Dermatologista · CRM-RJ 52.90544-5 / RQE 25039 · Publicidade médica em conformidade com as normas do CFM.</p>
            <p className="text-xs text-primary-foreground/60 md:text-right">
              Desenvolvimento por:{' '}
              <a href="https://medicgrowth.com.br/?utm_source=drajulianaleal&utm_medium=referral&utm_campaign=website_footer" target="_blank" rel="noopener noreferrer" className="underline decoration-primary-foreground/30 underline-offset-4 transition-colors hover:text-primary-foreground">
                Medic Growth
              </a>
            </p>
          </div>
        </div>
      </div>
      <CookieConsent />
    </footer>
  )
}
