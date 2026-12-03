import Image from 'next/image'
import { Reveal } from '@/components/motion/reveal'
import { DOCTOR_BIO } from '@/components/doctor'
import { CLINIC, type Treatment } from '@/lib/treatments'

export function TreatmentAuthority({ authority }: { authority: Treatment['authority'] }) {
  return (
    <section aria-labelledby="autoridad" className="px-4 py-24 md:px-6 md:py-32">
      <div className="mx-auto grid max-w-6xl items-center gap-14 md:grid-cols-2 md:gap-20">
        <Reveal className="relative mr-4 mb-4 md:mr-6 md:mb-6">
          <div
            aria-hidden="true"
            className="absolute inset-0 translate-x-4 translate-y-4 rounded-[2rem] border border-bronze/40 md:translate-x-6 md:translate-y-6"
          />
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-blush">
            <Image
              src="/images/juliana-leal-consultorio.jpg"
              alt="Dra. Juliana Martins Leal em seu consultório em Ipanema"
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover object-top"
            />
          </div>
        </Reveal>

        <div className="flex flex-col gap-8">
          <Reveal className="flex flex-col gap-4">
            <span className="text-xs font-medium tracking-[0.25em] text-bronze uppercase">
              Trajetória e cuidado
            </span>
            <h2 id="autoridad" className="font-serif text-4xl leading-tight text-balance md:text-5xl">
              {authority.title}
            </h2>
            <p className="leading-relaxed text-muted-foreground">
              {DOCTOR_BIO}
            </p>
          </Reveal>

          <ol className="flex flex-col divide-y divide-primary/10 border-y border-primary/10">
            {authority.points.map((point, i) => (
              <li key={point}>
                <Reveal delay={i * 0.08} className="flex items-baseline gap-5 py-5">
                  <span className="font-serif text-2xl text-bronze/70" aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <p className="font-serif text-lg leading-snug">{point}</p>
                </Reveal>
              </li>
            ))}
          </ol>

          <Reveal>
            <p className="w-fit rounded-full border border-bronze/40 bg-blush px-4 py-2 text-xs font-medium tracking-wide">
              {CLINIC.doctor} · {CLINIC.credentials}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
