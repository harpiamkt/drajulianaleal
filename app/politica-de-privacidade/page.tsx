import type { Metadata } from 'next'
import Link from 'next/link'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { CLINIC } from '@/lib/treatments'

export const metadata: Metadata = {
  title: 'Política de Privacidade e Cookies',
  description: 'Saiba como o site da Dra. Juliana Martins Leal trata dados pessoais, cookies e informações de navegação em conformidade com a LGPD.',
  alternates: { canonical: '/politica-de-privacidade' },
  robots: { index: true, follow: true },
}

const sections = [
  {
    title: 'Quem é responsável pelo tratamento',
    paragraphs: [
      'A responsável pelo tratamento dos dados pessoais relacionados a este site é a Dra. Juliana Martins Leal, médica dermatologista, CRM-RJ 52.90544-5 / RQE 25039, com consultório na Rua Visconde de Pirajá, 550, Sala 313, Ipanema, Rio de Janeiro - RJ.',
      'Esta política descreve o tratamento de dados durante a navegação neste site. Serviços externos, como WhatsApp e Google, também podem tratar dados conforme suas próprias políticas.',
    ],
  },
  {
    title: 'Quais dados podem ser tratados',
    paragraphs: [
      'Este site não oferece cadastro ou formulário próprio. Durante a navegação, dados técnicos podem ser processados, como endereço IP, identificadores de cookies, tipo de navegador e dispositivo, páginas visitadas, origem do acesso e interações com o site.',
      'Se você entrar em contato pelo WhatsApp, as informações que decidir enviar — como nome, telefone e conteúdo da mensagem — serão tratadas para responder à solicitação e organizar o atendimento. Evite compartilhar informações sensíveis além do necessário por canais não destinados a esse fim.',
    ],
  },
  {
    title: 'Finalidades e bases legais',
    paragraphs: [
      'Dados técnicos são utilizados para disponibilizar e proteger o site, compreender a navegação e, quando houver consentimento, medir o desempenho de conteúdo e campanhas. O tratamento pode se apoiar no consentimento (art. 7º, I, da LGPD), no legítimo interesse para segurança e funcionamento do site (art. 7º, IX), ou em outras bases legais aplicáveis ao contato solicitado.',
      'Informações enviadas voluntariamente pelo WhatsApp são utilizadas para atender à sua solicitação e, quando aplicável, para viabilizar o agendamento, observadas as obrigações profissionais e legais pertinentes.',
    ],
  },
  {
    title: 'Cookies, Google Tag Manager e Google Analytics',
    paragraphs: [
      'Cookies são pequenos arquivos armazenados no navegador. O site utiliza um cookie próprio para registrar sua escolha sobre cookies de análise por até 180 dias. Cookies estritamente necessários ao funcionamento podem ser utilizados sem consentimento quando permitidos pela legislação.',
      'O Google Tag Manager (GTM-KN3M6WP7) é carregado para gerenciar tags. Por padrão, o modo de consentimento mantém o armazenamento de análise e publicidade negado; após sua autorização, o armazenamento de análise é habilitado. O site também ativa Vercel Analytics após o consentimento. As ferramentas podem coletar identificadores e dados de navegação e utilizar cookies próprios.',
      'Você pode aceitar ou recusar os cookies de análise no aviso exibido no site. Também pode bloquear ou apagar cookies nas configurações do navegador. A retirada do consentimento não afeta tratamentos realizados antes dela.',
    ],
  },
  {
    title: 'Compartilhamento e serviços de terceiros',
    paragraphs: [
      'Dados técnicos podem ser processados por fornecedores que apoiam hospedagem, segurança, análise e funcionamento do site, incluindo Vercel e, após consentimento, Google. Ao escolher falar pelo WhatsApp, você será direcionado ao serviço da Meta/WhatsApp, sujeito aos termos e à política de privacidade da plataforma.',
      'Esses fornecedores podem processar dados em outros países. Quando isso ocorrer, serão observadas as salvaguardas e exigências previstas na LGPD para transferências internacionais.',
    ],
  },
  {
    title: 'Retenção e segurança',
    paragraphs: [
      'Os dados são mantidos pelo período necessário para as finalidades informadas, para cumprir obrigações legais ou para exercício regular de direitos. Os prazos podem variar conforme o tipo de dado e as obrigações profissionais aplicáveis.',
      'São adotadas medidas técnicas e organizacionais razoáveis para proteger as informações. Nenhuma transmissão ou armazenamento eletrônico pode ser considerado totalmente livre de riscos.',
    ],
  },
  {
    title: 'Seus direitos',
    paragraphs: [
      'Nos termos da LGPD, você pode solicitar confirmação da existência de tratamento, acesso, correção, anonimização, bloqueio ou eliminação de dados quando aplicável, informações sobre compartilhamento, portabilidade nos termos da regulamentação, revisão de decisões automatizadas e revogação do consentimento.',
      'Solicitações podem ser feitas pelo canal de contato indicado abaixo. Para proteger sua privacidade, poderemos pedir informações que confirmem sua identidade antes de atender ao pedido. Alguns dados podem ser mantidos quando houver obrigação legal ou outra base que justifique a conservação.',
    ],
  },
  {
    title: 'Crianças e adolescentes',
    paragraphs: [
      'Este site é informativo e não coleta intencionalmente dados de crianças por meio de formulários. Quando um responsável entrar em contato em nome de uma criança ou adolescente, o tratamento das informações relacionadas ao atendimento observará a legislação aplicável e o melhor interesse da criança ou adolescente.',
    ],
  },
  {
    title: 'Atualizações desta política',
    paragraphs: [
      'Esta política pode ser atualizada para refletir mudanças no site, nos serviços utilizados ou na legislação. A versão vigente estará disponível nesta página.',
    ],
  },
]

export default function PrivacyPolicyPage() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto flex min-h-screen max-w-3xl flex-col gap-8 px-5 pt-36 pb-24 md:px-8">
        <p className="text-xs font-medium tracking-[0.2em] text-bronze uppercase">DRA. JULIANA LEAL</p>
        <h1 className="font-serif text-4xl leading-tight text-balance md:text-5xl">Política de Privacidade</h1>
        <p className="leading-relaxed text-muted-foreground">Esta política explica como tratamos dados pessoais relacionados à navegação neste site e aos contatos iniciados por você, em conformidade com a Lei Geral de Proteção de Dados Pessoais (Lei nº 13.709/2018 — LGPD).</p>
        <p className="text-sm text-muted-foreground">Última atualização: 3 de dezembro de 2026</p>
        {sections.map((section) => (
          <section key={section.title} className="flex flex-col gap-3">
            <h2 className="font-serif text-2xl">{section.title}</h2>
            {section.paragraphs.map((paragraph) => <p key={paragraph} className="leading-relaxed text-muted-foreground">{paragraph}</p>)}
          </section>
        ))}
        <section className="flex flex-col gap-3">
          <h2 className="font-serif text-2xl">Canal de contato e privacidade</h2>
          <p className="leading-relaxed text-muted-foreground">Para dúvidas, solicitações relacionadas aos seus dados ou para falar com a clínica, entre em contato pelo WhatsApp: {CLINIC.whatsappDisplay}. Ao iniciar a conversa, você será direcionado à plataforma WhatsApp, sujeita aos próprios termos e políticas.</p>
          <a href="https://wa.me/5521995936539" target="_blank" rel="noopener noreferrer" data-gtm="whatsapp-cta" className="w-fit text-sm underline underline-offset-4">Falar com a clínica pelo WhatsApp</a>
        </section>
        <Link href="/" className="w-fit text-sm underline underline-offset-4">Voltar à página inicial</Link>
      </main>
      <SiteFooter />
    </>
  )
}
