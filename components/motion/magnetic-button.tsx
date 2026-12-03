'use client'

import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import type { MouseEvent, ReactNode } from 'react'
import { cn } from '@/lib/utils'

type Variant = 'solid' | 'outline' | 'light' | 'bronze'

const variants: Record<Variant, string> = {
  solid: 'bg-primary text-primary-foreground hover:bg-primary/90',
  outline: 'border border-primary/25 text-foreground hover:border-primary hover:bg-primary/5',
  light: 'bg-background text-foreground hover:bg-blush',
  bronze: 'bg-bronze text-accent-foreground hover:bg-bronze/90',
}

type MagneticButtonProps = {
  href: string
  children: ReactNode
  variant?: Variant
  className?: string
  external?: boolean
  dataGtm?: string
}

export function MagneticButton({
  href,
  children,
  variant = 'solid',
  className,
  external,
  dataGtm,
}: MagneticButtonProps) {
  const reduceMotion = useReducedMotion()
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 220, damping: 15, mass: 0.4 })
  const springY = useSpring(y, { stiffness: 220, damping: 15, mass: 0.4 })

  function handleMove(event: MouseEvent<HTMLAnchorElement>) {
    if (reduceMotion) return
    const rect = event.currentTarget.getBoundingClientRect()
    x.set((event.clientX - rect.left - rect.width / 2) * 0.3)
    y.set((event.clientY - rect.top - rect.height / 2) * 0.4)
  }

  function reset() {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.a
      href={href}
      data-gtm={dataGtm}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      style={{ x: springX, y: springY }}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium tracking-wide transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bronze',
        variants[variant],
        className,
      )}
    >
      {children}
    </motion.a>
  )
}
