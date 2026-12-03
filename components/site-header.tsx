'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, Menu, X } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { useRef, useState } from 'react'
import { MagneticButton } from '@/components/motion/magnetic-button'
import { treatments } from '@/lib/treatments'

const links = [
  { href: '/#inicio', label: 'Início' },
  { href: '/#clinica', label: 'A clínica' },
  { href: '/#equipo', label: 'A médica' },
  { href: '#contato', label: 'Contato' },
]

function TreatmentsDropdown() {
  const [open, setOpen] = useState(false)
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  const openedByHover = useRef(false)

  function show() {
    if (closeTimer.current) clearTimeout(closeTimer.current)
    if (!open) openedByHover.current = true
    setOpen(true)
  }

  function hide() {
    closeTimer.current = setTimeout(() => {
      openedByHover.current = false
      setOpen(false)
    }, 120)
  }

  function toggle() {
    if (openedByHover.current) {
      openedByHover.current = false
      setOpen(true)
      return
    }
    setOpen((v) => !v)
  }

  return (
    <li
      className="relative"
      onMouseEnter={show}
      onMouseLeave={hide}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setOpen(false)
      }}
      onKeyDown={(e) => {
        if (e.key === 'Escape') setOpen(false)
      }}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls="menu-tratamientos"
        onClick={toggle}
        className="flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        Tratamentos
        <ChevronDown
          className={`size-4 transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
          aria-hidden="true"
        />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            id="menu-tratamientos"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.25 }}
            className="absolute top-full left-1/2 w-72 -translate-x-1/2 pt-4"
          >
            <ul className="flex flex-col gap-1 rounded-3xl border border-primary/10 bg-background/95 p-2 shadow-xl backdrop-blur-xl">
              {treatments.map((t) => (
                <li key={t.slug}>
                  <Link
                    href={`/tratamientos/${t.slug}`}
                    onClick={() => setOpen(false)}
                    className="flex flex-col gap-0.5 rounded-2xl px-4 py-3 transition-colors hover:bg-blush focus-visible:bg-blush"
                  >
                    <span className="font-serif text-base">{t.title}</span>
                    <span className="text-xs text-muted-foreground">{t.category}</span>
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
      <div className="mx-auto flex max-w-6xl items-center justify-between rounded-full border border-[#545446]/10 bg-[#F9F8F6] py-2 pr-2.5 pl-5 shadow-sm">
        <Link href="/" className="flex shrink-0 items-center" aria-label="Dra. Juliana Martins Leal, ir para o início">
          <Image
            src="/images/logo-juliana-leal.jpg"
            alt="Juliana Leal"
            width={469}
            height={199}
            priority
            className="h-10 w-auto mix-blend-multiply md:h-11"
          />
        </Link>

        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-7">
            <li>
              <Link
                href={links[0].href}
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {links[0].label}
              </Link>
            </li>
            <TreatmentsDropdown />
            {links.slice(1).map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <MagneticButton href="#contato" className="hidden px-5 py-2.5 sm:inline-flex">
            Agendar consulta
          </MagneticButton>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="menu-movil"
            className="flex size-10 items-center justify-center rounded-full bg-blush lg:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
            <span className="sr-only">{open ? 'Cerrar menú' : 'Abrir menú'}</span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="menu-movil"
            aria-label="Menú móvil"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3 }}
            className="mx-auto mt-2 max-h-[80vh] max-w-6xl overflow-y-auto rounded-3xl border border-primary/10 bg-background/95 p-6 backdrop-blur-xl lg:hidden"
          >
            <ul className="flex flex-col gap-4">
              <li>
                <Link href="/#inicio" onClick={() => setOpen(false)} className="font-serif text-2xl">
                  Início
                </Link>
              </li>
              <li className="flex flex-col gap-3">
                <span className="font-serif text-2xl">Tratamentos</span>
                <ul className="flex flex-col gap-2 border-l border-primary/15 pl-4">
                  {treatments.map((t) => (
                    <li key={t.slug}>
                      <Link
                        href={`/tratamientos/${t.slug}`}
                        onClick={() => setOpen(false)}
                        className="text-muted-foreground"
                      >
                        {t.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
              {links.slice(1).map((link) => (
                <li key={link.href}>
                  <Link href={link.href} onClick={() => setOpen(false)} className="font-serif text-2xl">
                    {link.label}
                  </Link>
                </li>
              ))}
              <li className="pt-2">
                <a
                  href="#contato"
                  onClick={() => setOpen(false)}
                  className="flex justify-center rounded-full bg-primary px-6 py-3 text-sm text-primary-foreground"
                >
                  Agendar consulta
                </a>
              </li>
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
