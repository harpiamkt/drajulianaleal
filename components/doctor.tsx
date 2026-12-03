import { Microscope, ShieldCheck } from 'lucide-react'
import Image from 'next/image'
import { Reveal } from '@/components/motion/reveal'
import { MagneticButton } from '@/components/motion/magnetic-button'
import { CLINIC, WHATSAPP_URL } from '@/lib/treatments'

const pillars = [
  {
    icon: Microscope,
    title: 'Dermatologia baseada em evidências',
    text: 'A avaliação considera a história, as necessidades e os objetivos de cada pessoa, com decisões compartilhadas.',
  },
  {
    icon: ShieldCheck,
    title: 'Cuidado inclusivo e acolhedor',
    text: 'Atendimento respeitoso à diversidade, com atenção às diferentes fases da vida e às singularidades de cada paciente.',
  },
]

export const DOCTOR_BIO =
  'Graduada em Medicina pela Universidade Federal Fluminense (UFF, 2010) e especialista titulada pela Sociedade Brasileira de Dermatologia (SBD). Há mais de uma década atua como professora e preceptora da residência médica de Dermatologia e do ambulatório de imunobiológicos do HUPE/UERJ, onde também coordena a dermatologia do ambulatório Identidade (diversidade de gênero). Mestranda e palestrante em congressos médicos por todo o Brasil, une rigor científico e escuta humana em seu consultório em Ipanema.'

export function Doctor() {
  return (
    <section id="equipe" className="bg-blush px-4 py-24 md:px-6 md:py-32">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2 md:gap-16">
        <Reveal>
          <div className="w-full overflow-hidden rounded-3xl bg-transparent">
            <Image
              src="/images/5_sobre-dra-juliana.webp"
              alt="Dra. Juliana Martins Leal em seu consultório"
              width={1080}
              height={1080}
              sizes="(min-width: 768px) 50vw, 100vw"
              className="block h-auto w-full"
            />
          </div>
        </Reveal>

        <div className="flex flex-col gap-8">
          <Reveal className="flex flex-col gap-4">
            <span className="text-xs font-medium tracking-[0.25em] text-bronze uppercase">
              TRAJETÓRIA ACADÊMICA E CLÍNICA
            </span>
            <h2 className="font-serif text-4xl leading-tight text-balance md:text-5xl">
              {CLINIC.doctor}
            </h2>
            <p className="leading-relaxed text-muted-foreground">{DOCTOR_BIO}</p>
            <p className="w-fit rounded-full border border-bronze/40 bg-background/60 px-4 py-2 text-xs font-medium tracking-wide">
              {CLINIC.credentials}
            </p>
          </Reveal>

          <ul className="flex flex-col divide-y divide-primary/10 border-y border-primary/10">
            {pillars.map((pillar, i) => (
              <li key={pillar.title}>
                <Reveal delay={i * 0.08} className="flex gap-4 py-5">
                  <pillar.icon className="mt-0.5 size-5 shrink-0 text-bronze" aria-hidden="true" />
                  <div className="flex flex-col gap-1">
                    <h3 className="font-serif text-lg">{pillar.title}</h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">{pillar.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>

          <Reveal>
            <figure className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] items-center gap-4 overflow-hidden rounded-3xl border border-primary/10 bg-background p-3">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                <Image src="/images/16_congresso-dra-juliana.webp" alt="Dra. Juliana Leal palestrando em um congresso médico" fill sizes="(min-width: 768px) 25vw, 45vw" className="object-cover" />
              </div>
              <figcaption className="flex flex-col gap-2 px-2">
                <span className="text-xs font-medium tracking-[0.18em] text-bronze uppercase">FORMAÇÃO CONTÍNUA</span>
                <span className="font-serif text-lg leading-snug">Ciência em constante atualização</span>
                <span className="text-sm leading-relaxed text-muted-foreground">Participação em congressos e eventos médicos.</span>
              </figcaption>
            </figure>
          </Reveal>

          <Reveal>
            <MagneticButton href={WHATSAPP_URL} external dataGtm="whatsapp-cta">
              Agendar consulta
            </MagneticButton>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
