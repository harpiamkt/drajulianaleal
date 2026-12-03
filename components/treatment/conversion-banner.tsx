import { ArrowUpRight } from 'lucide-react'
import { MagneticButton } from '@/components/motion/magnetic-button'
import { Reveal } from '@/components/motion/reveal'
import type { Treatment } from '@/lib/treatments'

export function ConversionBanner({ banner }: { banner: Treatment['banner'] }) {
  return (
    <section aria-label="Agendar consulta" className="px-4 md:px-6">
      <Reveal className="mx-auto max-w-6xl">
        <div className="flex flex-col items-start gap-6 rounded-[2rem] bg-blush px-8 py-10 md:flex-row md:items-center md:justify-between md:px-14 md:py-12">
          <div className="flex flex-col gap-2">
            <p className="font-serif text-3xl leading-tight text-balance">{banner.title}</p>
            <p className="text-muted-foreground">{banner.text}</p>
          </div>
          <MagneticButton href="https://wa.me/5521995936539?text=Ol%C3%A1%2C%20gostaria%20de%20agendar%20uma%20consulta%20com%20a%20Dra.%20Juliana%20Leal." external dataGtm="whatsapp-tratamento" className="shrink-0">
            Agendar consulta
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </MagneticButton>
        </div>
      </Reveal>
    </section>
  )
}
