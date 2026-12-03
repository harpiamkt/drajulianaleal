'use client'

import { Volume2, VolumeX } from 'lucide-react'
import Image from 'next/image'
import { useState } from 'react'
import { Reveal } from '@/components/motion/reveal'

export function ClinicTour() {
  const [muted, setMuted] = useState(true)

  return (
    <section className="px-4 py-24 md:px-6 md:py-32" aria-labelledby="clinic-tour-title">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2 md:gap-16">
        <Reveal className="flex flex-col gap-6">
          <span className="text-xs font-medium tracking-[0.25em] text-bronze uppercase">O CONSULTÓRIO</span>
          <h2 id="clinic-tour-title" className="font-serif text-4xl leading-tight text-balance md:text-5xl">
            Um espaço de cuidado no coração de Ipanema
          </h2>
          <p className="max-w-xl leading-relaxed text-muted-foreground">
            Um ambiente pensado para receber cada pessoa com privacidade, tranquilidade e atenção individual. A consulta é realizada com hora marcada, em um espaço acolhedor e acessível.
          </p>
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-blush">
            <Image
              src="/images/3_detalhe-consultorio.webp"
              alt="Dra. Juliana Leal em seu consultório iluminado em Ipanema"
              fill
              sizes="(min-width: 768px) 45vw, 100vw"
              className="object-cover"
            />
          </div>
        </Reveal>

        <Reveal delay={0.1} className="flex flex-col items-center gap-4">
          <div className="relative mx-auto w-full max-w-sm overflow-hidden rounded-[2rem] bg-primary/5 shadow-xl">
            <video
              src="/clinica-tour.mp4"
              aria-label="Vídeo vertical do consultório da Dra. Juliana Leal"
              className="aspect-[9/16] w-full object-cover"
              autoPlay
              muted={muted}
              loop
              playsInline
              preload="metadata"
            />
            <button
              type="button"
              onClick={() => setMuted((value) => !value)}
              aria-label={muted ? 'Ativar som do vídeo' : 'Desativar som do vídeo'}
              aria-pressed={!muted}
              className="absolute left-4 bottom-4 flex size-11 items-center justify-center rounded-full bg-background/90 text-foreground shadow-lg backdrop-blur-sm transition-colors hover:bg-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              {muted ? <VolumeX className="size-5" aria-hidden="true" /> : <Volume2 className="size-5" aria-hidden="true" />}
            </button>
          </div>
          <p className="text-center text-sm text-muted-foreground">Conheça o espaço de atendimento</p>
        </Reveal>
      </div>
    </section>
  )
}
