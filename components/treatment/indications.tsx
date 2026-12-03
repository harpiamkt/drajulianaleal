import { Check } from 'lucide-react'
import { Reveal } from '@/components/motion/reveal'
import type { Treatment } from '@/lib/treatments'

export function Indications({ indications }: { indications: Treatment['indications'] }) {
  return (
    <section aria-labelledby="indicaciones" className="px-4 pb-24 md:px-6 md:pb-32">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2 md:gap-16">
        <div className="flex flex-col gap-8">
          <Reveal className="flex flex-col gap-4">
            <span className="text-xs font-medium tracking-[0.25em] text-bronze uppercase">
              Indicações
            </span>
            <h2 id="indicaciones" className="font-serif text-4xl leading-tight text-balance md:text-5xl">
              Para quem é indicado?
            </h2>
            <p className="leading-relaxed text-muted-foreground">{indications.note}</p>
          </Reveal>
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {indications.items.map((item, i) => (
              <li key={item}>
                <Reveal delay={i * 0.05}>
                  <div className="flex items-center gap-3 rounded-2xl border border-primary/10 bg-background px-4 py-3.5">
                    <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-blush">
                      <Check className="size-3.5 text-bronze" aria-hidden="true" />
                    </span>
                    <span className="text-sm">{item}</span>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>

        <Reveal delay={0.1}>
          <aside className="flex flex-col gap-5 rounded-[2rem] bg-blush p-8 md:p-12">
            <span className="text-xs tracking-[0.25em] text-bronze uppercase">O cuidado</span>
            <p className="font-serif text-3xl leading-snug text-balance md:text-4xl">
              {indications.outcomeTitle}
            </p>
            <p className="leading-relaxed text-muted-foreground">{indications.outcomeText}</p>
          </aside>
        </Reveal>
      </div>
    </section>
  )
}
