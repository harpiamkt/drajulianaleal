'use client'

import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import { useRef } from 'react'
import { Reveal } from '@/components/motion/reveal'

const text =
  '«Nenhum tratamento começa apenas com uma receita. Ele começa entendendo quem está do outro lado — conduzindo cada paciente com atenção, acolhimento, critério e estratégia, respeitando todas as pessoas e fases da vida.»'

function Word({
  word,
  progress,
  range,
}: {
  word: string
  progress: MotionValue<number>
  range: [number, number]
}) {
  const opacity = useTransform(progress, range, [0.12, 1])
  const y = useTransform(progress, range, [14, 0])
  return (
    <motion.span style={{ opacity, y }} className="inline-block">
      {word}&nbsp;
    </motion.span>
  )
}

export function Manifesto() {
  const ref = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 45%'] })
  const words = text.split(' ')

  return (
    <section id="clinica" className="px-4 py-28 md:px-6 md:py-40">
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-10 text-center">
        <Reveal>
          <span className="text-xs font-medium tracking-[0.25em] text-bronze uppercase">
            NOSSA FILOSOFIA
          </span>
        </Reveal>
        <p
          ref={ref}
          className="font-serif text-3xl leading-snug text-balance md:text-5xl md:leading-tight"
        >
          <span className="sr-only">{text}</span>
          <span aria-hidden="true">
            {words.map((word, i) => (
              <Word
                key={`${word}-${i}`}
                word={word}
                progress={scrollYProgress}
                range={[i / words.length, (i + 1) / words.length]}
              />
            ))}
          </span>
        </p>
      </div>
    </section>
  )
}
