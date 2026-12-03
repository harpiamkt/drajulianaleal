import type { Metadata } from 'next'
import Link from 'next/link'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'

export const metadata: Metadata = {
  title: 'Política de Privacidade',
  description: 'Informações sobre privacidade e dados de navegação no site da Dra. Juliana Leal.',
  alternates: { canonical: '/politica-de-privacidade' },
}

export default function PrivacyPolicyPage() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto flex min-h-screen max-w-3xl flex-col gap-8 px-5 pt-36 pb-24 md:px-8">
        <p className="text-xs font-medium tracking-[0.2em] text-bronze uppercase">DRA. JULIANA LEAL</p>
        <h1 className="font-serif text-4xl leading-tight text-balance md:text-5xl">Política de Privacidade</h1>
        <p className="leading-relaxed text-muted-foreground">Este site apresenta informações sobre os serviços de dermatologia da Dra. Juliana Martins Leal. Não há formulário de cadastro ou coleta direta de dados pessoais por meio do site.</p>
        <section className="flex flex-col gap-3">
          <h2 className="font-serif text-2xl">Navegação e métricas</h2>
          <p className="leading-relaxed text-muted-foreground">Podem ser utilizadas ferramentas de análise e mensuração de visitas, incluindo Google Tag Manager e Vercel Analytics. Essas tecnologias podem processar informações técnicas de navegação, conforme as políticas dos respectivos fornecedores e as configurações do navegador.</p>
        </section>
        <section className="flex flex-col gap-3">
          <h2 className="font-serif text-2xl">Contato</h2>
          <p className="leading-relaxed text-muted-foreground">Ao iniciar uma conversa pelo WhatsApp, você será direcionado à plataforma WhatsApp, sujeita aos próprios termos e políticas de privacidade.</p>
          <a href="https://wa.me/5521995936539" target="_blank" rel="noopener noreferrer" data-gtm="whatsapp-cta" className="w-fit text-sm underline underline-offset-4">Falar com a clínica pelo WhatsApp</a>
        </section>
        <Link href="/" className="w-fit text-sm underline underline-offset-4">Voltar à página inicial</Link>
      </main>
      <SiteFooter />
    </>
  )
}
