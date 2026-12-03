import { Reveal } from '@/components/motion/reveal'

const stats = [
  { value: '+10 Anos', label: 'Preceptora da Residência Médica na UERJ' },
  { value: 'Titular SBD', label: 'Sociedade Brasileira de Dermatologia' },
  { value: '5,0 ★ Google', label: 'Atendimento de excelência em Ipanema' },
]

export function StatsBar() {
  return (
    <section aria-label="A clínica em números" className="px-4 md:px-6">
      <Reveal className="mx-auto max-w-6xl">
        <dl className="grid grid-cols-1 divide-y divide-primary/10 rounded-3xl bg-blush sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col items-center gap-1 px-6 py-8 text-center">
              <dt className="order-2 text-xs tracking-[0.18em] text-muted-foreground uppercase">
                {stat.label}
              </dt>
              <dd className="order-1 font-serif text-3xl md:text-4xl lg:text-5xl">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  )
}
