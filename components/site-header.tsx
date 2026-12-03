'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, Menu, X } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { useRef, useState } from 'react'
import { MagneticButton } from '@/components/motion/magnetic-button'
import { treatments, WHATSAPP_URL } from '@/lib/treatments'

const links = [
  { href: '/#inicio', label: 'Início' },
  { href: '/#clinica', label: 'A clínica' },
  { href: '/#equipe', label: 'A médica' },
  { href: '/#contato', label: 'Contato' },
]

function TreatmentsDropdown() {
  const [open, setOpen] = useState(false)
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  function show() {
    if (closeTimer.current) clearTimeout(closeTimer.current)
    setOpen(true)
  }

  function hide() {
    closeTimer.current = setTimeout(() => setOpen(false), 120)
  }

  return (
    <li className="relative" onMouseEnter={show} onMouseLeave={hide} onBlur={(event) => {
      if (!event.currentTarget.contains(event.relatedTarget as Node)) setOpen(false)
    }} onKeyDown={(event) => {
      if (event.key === 'Escape') setOpen(false)
    }}>
      <button type="button" aria-expanded={open} aria-controls="menu-tratamentos" onClick={() => setOpen((value) => !value)} className="flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground">
        Tratamentos
        <ChevronDown className={`size-4 transition-transform duration-300 ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div id="menu-tratamentos" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }} transition={{ duration: 0.25 }} className="absolute top-full left-1/2 w-72 -translate-x-1/2 pt-4">
            <ul className="flex flex-col gap-1 rounded-3xl border border-primary/10 bg-background p-2 shadow-xl">
              {treatments.map((treatment) => (
                <li key={treatment.slug}>
                  <Link href={`/tratamentos/${treatment.slug}`} onClick={() => setOpen(false)} className="flex flex-col gap-0.5 rounded-2xl px-4 py-3 transition-colors hover:bg-blush focus-visible:bg-blush">
                    <span className="font-serif text-base">{treatment.title}</span>
                    <span className="text-xs text-muted-foreground">{treatment.category}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  )
}

export function SiteHeader() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 md:px-6">
      <div className="mx-auto flex max-w-6xl items-center justify-between rounded-full border border-primary/10 bg-background py-2 pr-2.5 pl-5 shadow-sm">
        <Link href="/" className="flex shrink-0 items-center" aria-label="Dra. Juliana Martins Leal, ir para o início">
          <Image src="/images/logo-juliana-leal.jpg" alt="Juliana Leal" width={469} height={199} priority className="h-10 w-auto mix-blend-multiply md:h-11" />
        </Link>

        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-7">
            <li><Link href={links[0].href} className="text-sm text-muted-foreground transition-colors hover:text-foreground">{links[0].label}</Link></li>
            <TreatmentsDropdown />
            {links.slice(1).map((link) => (
              <li key={link.href}><Link href={link.href} className="text-sm text-muted-foreground transition-colors hover:text-foreground">{link.label}</Link></li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <MagneticButton href={WHATSAPP_URL} external dataGtm="whatsapp-header" className="hidden px-5 py-2.5 lg:inline-flex">Agendar consulta</MagneticButton>
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" data-gtm="whatsapp-header" className="inline-flex items-center justify-center rounded-full bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground lg:hidden">Agendar</a>
          <button type="button" onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-controls="menu-movel" aria-label={open ? 'Fechar menu' : 'Abrir menu'} className="flex size-10 items-center justify-center rounded-full bg-blush lg:hidden">
            {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav id="menu-movel" aria-label="Menu móvel" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.3 }} className="mx-auto mt-2 max-h-[80vh] max-w-6xl overflow-y-auto rounded-3xl border border-primary/10 bg-background p-6 shadow-xl lg:hidden">
            <ul className="flex flex-col gap-4">
              <li><Link href="/#inicio" onClick={() => setOpen(false)} className="font-serif text-2xl">Início</Link></li>
              <li className="flex flex-col gap-3">
                <span className="font-serif text-2xl">Tratamentos</span>
                <ul className="flex flex-col gap-2 border-l border-primary/15 pl-4">
                  {treatments.map((treatment) => (
                    <li key={treatment.slug}><Link href={`/tratamentos/${treatment.slug}`} onClick={() => setOpen(false)} className="text-muted-foreground">{treatment.title}</Link></li>
                  ))}
                </ul>
              </li>
              {links.slice(1).map((link) => (
                <li key={link.href}><Link href={link.href} onClick={() => setOpen(false)} className="font-serif text-2xl">{link.label}</Link></li>
              ))}
              <li className="pt-2"><a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" data-gtm="whatsapp-header" onClick={() => setOpen(false)} className="flex justify-center rounded-full bg-primary px-6 py-3 text-sm text-primary-foreground">Agendar consulta</a></li>
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
