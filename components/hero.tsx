'use client'

import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { ArrowUpRight, Diamond, MapPin, Star } from 'lucide-react'
import Image from 'next/image'
import { MagneticButton } from '@/components/motion/magnetic-button'

const ease = [0.22, 1, 0.36, 1] as const

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.03])

  return (
    <section ref={sectionRef} id="inicio" className="px-4 pt-28 pb-12 md:px-6 md:pt-32 md:pb-16">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-12 md:gap-8">
        <div className="flex flex-col gap-0 md:col-span-7 lg:col-span-8">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease }}
            className="mb-7 flex items-center gap-3 text-xs font-medium tracking-[0.22em] text-foreground/80 uppercase"
          >
            <MapPin className="size-4" aria-hidden="true" />
            IPANEMA · RIO DE JANEIRO
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.1, ease }}
            className="mb-7 font-serif text-[43px] leading-[1.05] text-balance"
          >
            Dermatologista em Ipanema: ciência, critério e acolhimento
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease }}
            className="mb-10 max-w-none text-base leading-relaxed text-muted-foreground"
          >
            Dermatologia clínica, imunodermatologia e cosmiatria avançada conduzidas com escuta individualizada pela Dra. Juliana Martins Leal em Ipanema.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3, ease }}
            className="mb-8 flex flex-wrap items-center gap-4"
          >
            <MagneticButton href="https://wa.me/5521995936539?text=Ol%C3%A1%2C%20gostaria%20de%20agendar%20uma%20consulta%20com%20a%20Dra.%20Juliana%20Leal." external dataGtm="whatsapp-cta" className="px-8 py-3 text-base md:py-4">
              Agendar Consulta
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </MagneticButton>
            <MagneticButton href="#tratamentos" variant="outline" className="px-8 py-3 text-base md:py-4">
              Conheça os tratamentos
            </MagneticButton>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease }}
            className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm leading-relaxed text-muted-foreground"
          >
            <Diamond className="size-3.5 fill-primary text-primary" aria-hidden="true" />
            <span>Atendimento Particular</span>
            <span className="text-primary/40" aria-hidden="true">-</span>
            <span className="flex items-center gap-0.5" role="img" aria-label="5 Estrelas">
              {Array.from({ length: 5 }, (_, index) => (
                <Star key={index} className="size-4 fill-primary text-primary" aria-hidden="true" />
              ))}
            </span>
            <a href="https://www.google.com/maps/search/?api=1&query=Dra.+Juliana+Leal+Dermatologista+Ipanema+Rio+de+Janeiro" target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:underline">5,0 ★ no Google</a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.15, ease }}
          className="relative md:col-span-5 lg:col-span-4"
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-blush md:ml-auto md:max-w-md lg:max-w-lg">
            <motion.div
              style={reduceMotion ? undefined : { scale: imageScale }}
              className="absolute inset-0 origin-top-left will-change-transform"
            >
              <Image
                src="/images/2_hero-dra-juliana.webp"
                alt="Dra. Juliana Leal, dermatologista em Ipanema"
                fill
                priority
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover object-left-top"
              />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
