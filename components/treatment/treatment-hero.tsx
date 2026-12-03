'use client'

import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight, MapPin } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { useRef } from 'react'
import { MagneticButton } from '@/components/motion/magnetic-button'
import type { Treatment } from '@/lib/treatments'
import { cn } from '@/lib/utils'

const ease = [0.22, 1, 0.36, 1] as const

export function TreatmentHero({ treatment }: { treatment: Treatment }) {
  const ref = useRef<HTMLElement>(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const imageY = useTransform(scrollYProgress, [0, 1], [0, 70])
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.08, 1])
  const badgeY = useTransform(scrollYProgress, [0, 1], [0, -90])

  return (
    <section ref={ref} className="px-4 pt-28 pb-16 md:px-6 md:pt-36 md:pb-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-12 md:gap-8">
        <div className="flex flex-col gap-7 md:col-span-6">
          <motion.nav
            aria-label="Navegação estrutural"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease }}
          >
            <ol className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
              <li>
                <Link href="/" className="hover:text-foreground">
                  Início
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/#tratamentos" className="hover:text-foreground">
                  Tratamentos
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-foreground">
                {treatment.title}
              </li>
            </ol>
          </motion.nav>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.05, ease }}
            className="flex items-center gap-2 text-xs font-medium tracking-[0.2em] text-bronze uppercase"
          >
            <MapPin className="size-4" aria-hidden="true" />
            Ipanema · {treatment.category}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.1, ease }}
            className="font-serif text-4xl leading-[1.05] text-balance md:text-5xl lg:text-5xl"
          >
            {treatment.title}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease }}
            className="max-w-md text-base leading-relaxed text-muted-foreground md:text-lg"
          >
            {treatment.hero.subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3, ease }}
            className="flex flex-col items-start gap-4"
          >
            <MagneticButton href="https://wa.me/5521995936539" external dataGtm="whatsapp-tratamento">
              Agendar consulta pelo WhatsApp
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </MagneticButton>
            <p className="text-xs tracking-[0.15em] text-muted-foreground uppercase">
              Avaliação médica individualizada · Cuidado com naturalidade
            </p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.15, ease }}
          className="relative md:col-span-6"
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-blush md:ml-auto md:max-w-md lg:max-w-lg">
            <motion.div
              style={reduceMotion ? undefined : { y: imageY, scale: imageScale }}
              className="absolute inset-x-0 -top-[8%] h-[116%] will-change-transform"
            >
              <Image
                src={treatment.image.src}
                alt={treatment.image.alt}
                fill
                priority
                sizes="(min-width: 768px) 50vw, 100vw"
                className={cn('object-cover', treatment.image.heroClassName ?? treatment.image.className)}
              />
            </motion.div>
          </div>
          <motion.div
            style={reduceMotion ? undefined : { y: badgeY }}
            className="absolute bottom-6 left-0 flex flex-col gap-1 rounded-2xl bg-background/85 px-5 py-4 shadow-lg backdrop-blur-md md:-left-4 lg:left-4"
          >
            <span className="font-serif text-lg leading-tight">Cuidado personalizado</span>
            <span className="text-xs tracking-[0.15em] text-bronze uppercase">
              Ciência, critério e acolhimento
            </span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
