'use client'

import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { useRef } from 'react'
import { Reveal } from '@/components/motion/reveal'
import { treatments, type Treatment } from '@/lib/treatments'
import { cn } from '@/lib/utils'

function TreatmentCard({
  treatment,
  index,
  total,
  progress,
}: {
  treatment: Treatment
  index: number
  total: number
  progress: MotionValue<number>
}) {
  const targetScale = 1 - (total - 1 - index) * 0.04
  const scale = useTransform(progress, [index / total, 1], [1, targetScale])

  return (
    <div className="sticky top-24" style={{ top: `calc(6rem + ${index * 14}px)` }}>
      <motion.article
        style={{ scale }}
        className="group grid origin-top overflow-hidden rounded-[2rem] border border-primary/10 bg-blush shadow-[0_-12px_40px_-20px_rgba(38,33,24,0.25)] sm:grid-cols-2 md:h-[440px] md:max-h-[74vh] lg:h-[460px]"
      >
        <div className="relative h-40 overflow-hidden sm:h-auto">
          <Image
            src={treatment.image.src}
            alt={treatment.image.alt}
            fill
            sizes="(min-width: 640px) 50vw, 100vw"
            className={cn(
              'object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105',
              treatment.image.className,
            )}
          />
        </div>
        <div className="flex flex-col justify-between gap-3 p-5 md:gap-4 md:px-7 md:pt-6 md:pb-6 lg:px-8">
          <div className="flex flex-col gap-3">
            <span className="text-xs tracking-[0.25em] text-bronze uppercase">
              Especialidade {index + 1} de {total}
            </span>
            <h3 className="font-serif text-2xl leading-tight text-balance lg:text-3xl">
              {treatment.title}
            </h3>
            <p className="text-sm leading-relaxed text-muted-foreground">{treatment.card.description}</p>
          </div>
          <div className="flex flex-col gap-3">
            <ul className="flex flex-wrap gap-2">
              {treatment.card.items.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-primary/15 bg-background/60 px-3 py-1 text-xs"
                >
                  {item}
                </li>
              ))}
            </ul>
            <Link
              href={`/tratamientos/${treatment.slug}`}
              className="inline-flex w-fit items-center gap-2 border-b border-primary/30 pb-1 text-sm font-medium transition-colors hover:border-bronze hover:text-bronze"
            >
              Saiba mais
              <ArrowUpRight className="size-4" aria-hidden="true" />
              <span className="sr-only">de {treatment.title}</span>
            </Link>
          </div>
        </div>
      </motion.article>
    </div>
  )
}

export function Treatments() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })

  return (
    <section id="tratamientos" className="px-4 pb-24 md:px-6 md:pb-32">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 flex flex-col gap-4 md:mb-16 md:flex-row md:items-end md:justify-between">
          <Reveal className="flex flex-col gap-4">
            <span className="text-xs font-medium tracking-[0.25em] text-bronze uppercase">
              Tratamentos
            </span>
            <h2 className="font-serif text-4xl leading-tight text-balance md:text-6xl">
              Nossas especialidades
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-sm leading-relaxed text-muted-foreground">
              Cada tratamento começa com uma avaliação médica individualizada e sem pressa.
            </p>
          </Reveal>
        </div>

        <div ref={ref} className="flex flex-col gap-[30vh]">
          {treatments.map((treatment, index) => (
            <TreatmentCard
              key={treatment.slug}
              treatment={treatment}
              index={index}
              total={treatments.length}
              progress={scrollYProgress}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
