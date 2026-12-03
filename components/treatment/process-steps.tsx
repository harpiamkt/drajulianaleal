import { Reveal } from '@/components/motion/reveal'
import type { Treatment } from '@/lib/treatments'

export function ProcessSteps({ process }: { process: Treatment['process'] }) {
  return (
    <section aria-labelledby="proceso" className="px-4 py-24 md:px-6 md:py-32">
      <div className="mx-auto flex max-w-6xl flex-col gap-14">
        <Reveal className="flex max-w-2xl flex-col gap-4">
          <span className="text-xs font-medium tracking-[0.25em] text-bronze uppercase">
            Cuidado dermatológico individualizado
          </span>
          <h2 id="proceso" className="font-serif text-4xl leading-tight text-balance md:text-5xl">
            {process.title}
          </h2>
          <p className="leading-relaxed text-muted-foreground">{process.intro}</p>
        </Reveal>

        <ol className="grid gap-10 border-t border-primary/10 pt-10 md:grid-cols-3 md:gap-8">
          {process.steps.map((step, i) => (
            <li key={step.title}>
              <Reveal delay={i * 0.1} className="flex flex-col gap-3">
                <span className="font-serif text-4xl text-bronze/60" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="font-serif text-xl">{step.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{step.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
