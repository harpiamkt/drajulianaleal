import { ClipboardCheck, HeartHandshake, Microscope } from 'lucide-react'
import { Reveal } from '@/components/motion/reveal'

const pillars = [
  {
    icon: Microscope,
    title: 'Ciência e critério',
    description: 'Decisões clínicas fundamentadas em evidências e na avaliação individual.',
  },
  {
    icon: HeartHandshake,
    title: 'Escuta e acolhimento',
    description: 'Um atendimento respeitoso, atento à história e às necessidades de cada pessoa.',
  },
  {
    icon: ClipboardCheck,
    title: 'Plano individualizado',
    description: 'Orientações claras e decisões compartilhadas em cada etapa do cuidado.',
  },
]

export function Testimonials() {
  return (
    <section id="avaliacoes" aria-labelledby="avaliacoes-title" className="px-4 py-24 md:px-6 md:py-32">
      <div className="mx-auto flex max-w-6xl flex-col gap-14">
        <Reveal className="flex flex-col items-center gap-4 text-center">
          <span className="text-xs font-medium tracking-[0.25em] text-bronze uppercase">NOSSO COMPROMISSO</span>
          <h2 id="avaliacoes-title" className="font-serif text-4xl leading-tight text-balance md:text-6xl">
            Um cuidado atento e acolhedor
          </h2>
        </Reveal>

        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {pillars.map((pillar, index) => (
            <li key={pillar.title}>
              <Reveal delay={(index % 3) * 0.08} className="h-full">
                <article className="flex h-full flex-col gap-8 rounded-3xl border border-primary/10 bg-background p-7 transition-colors duration-300 hover:bg-blush">
                  <pillar.icon className="size-7 text-bronze" aria-hidden="true" />
                  <div className="flex flex-col gap-3">
                    <h3 className="font-serif text-2xl">{pillar.title}</h3>
                    <p className="leading-relaxed text-muted-foreground">{pillar.description}</p>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
