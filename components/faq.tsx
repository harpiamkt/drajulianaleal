'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import { useId, useState } from 'react'
import { Reveal } from '@/components/motion/reveal'

type FaqItem = { q: string; a: string }

const homeFaqs: FaqItem[] = [
  { q: 'As consultas são com hora marcada em Ipanema?', a: 'Sim. O atendimento é realizado com hora marcada, de segunda a sexta-feira, das 9h às 17h, no consultório em Ipanema.' },
  { q: 'A clínica atende casos de imunodermatologia?', a: 'Sim. A consulta pode avaliar doenças inflamatórias e autoimunes da pele. As opções de tratamento são discutidas individualmente.' },
  { q: 'Como funciona a cosmiatria?', a: 'A cosmiatria começa com avaliação médica. As possibilidades, riscos, benefícios e cuidados são explicados antes de qualquer procedimento, com atenção à naturalidade.' },
  { q: 'A clínica atende convênios? Como funciona o pagamento?', a: 'Atendemos exclusivamente de forma particular e emitimos toda a documentação necessária para solicitação de reembolso junto ao seu plano de saúde.' },
  { q: 'Onde fica o consultório?', a: 'Rua Visconde de Pirajá, 550, Sala 313 — Ipanema, Rio de Janeiro - RJ, CEP 22410-002.' },
]

type FaqProps = { items?: FaqItem[]; eyebrow?: string; title?: string }

export function Faq({ items = homeFaqs, eyebrow = 'PERGUNTAS FREQUENTES', title = 'Informações para sua consulta' }: FaqProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0)
  const id = useId()

  return (
    <section aria-labelledby={`${id}-titulo`} className="bg-blush px-4 py-24 md:px-6 md:py-32">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-12">
        <Reveal className="flex flex-col gap-4 md:col-span-5">
          <span className="text-xs font-medium tracking-[0.25em] text-bronze uppercase">{eyebrow}</span>
          <h2 id={`${id}-titulo`} className="font-serif text-4xl leading-tight text-balance md:text-5xl">{title}</h2>
        </Reveal>
        <ul className="flex flex-col border-t border-primary/15 md:col-span-7">
          {items.map((faq, i) => {
            const isOpen = openIndex === i
            return (
              <li key={faq.q} className="border-b border-primary/15">
                <h3>
                  <button type="button" id={`${id}-btn-${i}`} aria-expanded={isOpen} aria-controls={`${id}-panel-${i}`} onClick={() => setOpenIndex(isOpen ? null : i)} className="flex w-full items-center justify-between gap-6 py-6 text-left font-serif text-lg md:text-xl">
                    {faq.q}
                    <motion.span animate={{ rotate: isOpen ? 45 : 0 }} transition={{ duration: 0.3 }} className="flex size-9 shrink-0 items-center justify-center rounded-full border border-primary/20">
                      <Plus className="size-4" aria-hidden="true" />
                    </motion.span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div id={`${id}-panel-${i}`} role="region" aria-labelledby={`${id}-btn-${i}`} initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }} className="overflow-hidden">
                      <p className="max-w-xl pb-6 leading-relaxed text-muted-foreground">{faq.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
