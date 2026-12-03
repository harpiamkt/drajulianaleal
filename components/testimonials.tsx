import { Reveal } from '@/components/motion/reveal'
import { reviews } from '@/lib/testimonials'

export function Testimonials() {
  return (
    <section aria-labelledby="opiniones" className="px-4 py-24 md:px-6 md:py-32">
      <div className="mx-auto flex max-w-6xl flex-col gap-14">
        <Reveal className="flex flex-col items-center gap-4 text-center">
          <span className="text-xs font-medium tracking-[0.25em] text-bronze uppercase">
            NOSSO COMPROMISSO
          </span>
          <h2 id="opiniones" className="font-serif text-4xl leading-tight text-balance md:text-6xl">
            Um cuidado atento e acolhedor
          </h2>
        </Reveal>

        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {reviews.map((review, i) => (
            <li key={review.name}>
              <Reveal delay={(i % 3) * 0.08} className="h-full">
                <figure className="flex h-full flex-col justify-between gap-8 rounded-3xl border border-primary/10 bg-background p-7 transition-colors duration-300 hover:bg-blush">
                  <div className="flex flex-col gap-5">
                    <span className="text-xs tracking-[0.18em] text-bronze uppercase">Dermatologia em Ipanema</span>
                    <blockquote className="leading-relaxed text-pretty">
                      {`«${review.quote}»`}
                    </blockquote>
                  </div>
                  <figcaption className="flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="flex size-9 items-center justify-center rounded-full bg-primary font-serif text-sm text-primary-foreground"
                    >
                      {review.name.charAt(0)}
                    </span>
                    <span className="text-sm font-medium">{review.name}</span>
                  </figcaption>
                </figure>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
