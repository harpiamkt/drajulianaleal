export const WHATSAPP_URL = 'https://wa.me/5521995936539?text=Ol%C3%A1%2C%20gostaria%20de%20agendar%20uma%20consulta%20com%20a%20Dra.%20Juliana%20Leal.'

export const CLINIC = {
  name: 'Dra. Juliana Martins Leal',
  doctor: 'Dra. Juliana Martins Leal',
  addressLine1: 'Rua Visconde de Pirajá, 550, Sala 313',
  addressLine2: 'Ipanema, Rio de Janeiro - RJ, CEP 22410-002',
  whatsappDisplay: '(21) 99593-6539',
  phoneDisplay: '(21) 99593-6539',
  phoneHref: 'tel:+5521995936539',
  email: '',
  credentials: 'CRM-RJ 52.90544-5 · RQE 25039 · Especialista SBD',
  centerRegistry: 'Médica Dermatologista · CRM-RJ 52.90544-5 / RQE 25039',
} as const

export type Treatment = {
  slug: string
  title: string
  category: string
  image: { src: string; alt: string; className?: string; heroClassName?: string }
  card: { description: string; items: string[] }
  hero: { subtitle: string }
  process: { title: string; intro: string; steps: { title: string; text: string }[] }
  indications: { note: string; items: string[]; outcomeTitle: string; outcomeText: string }
  banner: { title: string; text: string }
  authority: { title: string; points: string[] }
  faqs: { q: string; a: string }[]
  seo: { title: string; description: string }
}

export const treatments: Treatment[] = [
  {
    slug: 'cosmiatria-avancada',
    title: 'Cosmiatria Avançada e Rejuvenescimento',
    category: 'Cosmiatria avançada',
    image: {
      src: '/images/4_procedimentos-cosmiatria.webp',
      alt: 'Dra. Juliana Leal em consultório durante um procedimento de cosmiatria',
    },
    card: {
      description: 'Protocolos individualizados com foco em naturalidade, qualidade da pele e envelhecimento saudável, respeitando os traços de cada paciente.',
      items: ['Toxina Botulínica', 'Preenchimento Facial', 'Bioestimuladores de Colágeno', 'Gerenciamento do Envelhecimento'],
    },
    hero: { subtitle: 'Cuidado cosmiátrico individualizado, com avaliação médica e planejamento que respeita a expressão, os traços e os objetivos de cada pessoa.' },
    process: {
      title: 'Avaliação e plano individualizado',
      intro: 'A cosmiatria reúne recursos médicos para cuidar da qualidade da pele e do envelhecimento saudável. A indicação é feita após avaliação clínica, conversa sobre expectativas e análise de riscos e benefícios.',
      steps: [
        { title: 'Escuta e avaliação', text: 'Conversamos sobre histórico de saúde, cuidados atuais, expectativas e características da pele.' },
        { title: 'Decisão compartilhada', text: 'As opções, benefícios, limites e possíveis riscos são explicados antes de qualquer procedimento.' },
        { title: 'Acompanhamento', text: 'Quando indicado e autorizado, o cuidado é acompanhado em consultas de revisão.' },
      ],
    },
    indications: {
      note: 'A indicação depende de avaliação médica individual. Nem todo procedimento é adequado para todas as pessoas.',
      items: ['Qualidade e textura da pele', 'Linhas de expressão', 'Gerenciamento do envelhecimento', 'Preenchimento facial quando indicado', 'Bioestimuladores quando indicados'],
      outcomeTitle: 'Naturalidade com critério médico.',
      outcomeText: 'O plano considera saúde, segurança e preferências individuais, sem promessas de resultado.',
    },
    banner: { title: 'Converse sobre seus objetivos', text: 'Agende uma consulta para uma avaliação dermatológica individualizada.' },
    authority: { title: 'Cuidado conduzido por dermatologista', points: ['Avaliação médica antes das decisões terapêuticas.', 'Orientações claras sobre alternativas e cuidados.', 'Acompanhamento respeitoso dos objetivos e limites de cada paciente.'] },
    faqs: [
      { q: 'Como é feita a indicação de procedimentos?', a: 'A indicação ocorre após consulta e avaliação médica. São discutidos objetivos, alternativas, benefícios, riscos e cuidados.' },
      { q: 'Os resultados são iguais para todas as pessoas?', a: 'Não. Respostas variam de pessoa para pessoa e dependem de fatores individuais. Não é possível garantir resultados.' },
      { q: 'É possível conversar sem realizar um procedimento?', a: 'Sim. A consulta é um espaço para avaliação, orientação e decisão compartilhada; realizar procedimento não é obrigatório.' },
    ],
    seo: { title: 'Cosmiatria Avançada em Ipanema · Dra. Juliana Leal', description: 'Avaliação dermatológica e cosmiatria avançada em Ipanema, Rio de Janeiro, com a Dra. Juliana Martins Leal.' },
  },
  {
    slug: 'imunodermatologia',
    title: 'Imunodermatologia e Doenças Crônicas',
    category: 'Imunodermatologia',
    image: {
      src: '/images/imunodermatologia-editorial.png',
      alt: 'Preparação de cuidado dermatológico em bancada clínica de tons neutros e luz natural',
    },
    card: {
      description: 'Acompanhamento clínico aprofundado com terapias modernas e imunobiológicos para doenças inflamatórias e autoimunes da pele.',
      items: ['Imunobiológicos', 'Psoríase e Dermatite Atópica', 'Hidradenite Supurativa', 'Doenças Autoimunes da Pele'],
    },
    hero: { subtitle: 'Acompanhamento dermatológico para condições inflamatórias e autoimunes da pele, com avaliação cuidadosa e discussão individual das opções terapêuticas.' },
    process: {
      title: 'Cuidado contínuo e individualizado',
      intro: 'Doenças crônicas da pele podem exigir acompanhamento ao longo do tempo. A avaliação considera sintomas, histórico, tratamentos prévios e impacto na vida cotidiana.',
      steps: [
        { title: 'Conhecer o histórico', text: 'Revisamos sintomas, tratamentos anteriores, exames e condições de saúde associadas.' },
        { title: 'Discutir possibilidades', text: 'As alternativas terapêuticas, incluindo imunobiológicos quando pertinentes, são avaliadas conforme cada caso.' },
        { title: 'Monitorar com cuidado', text: 'O seguimento clínico é planejado de acordo com o tratamento e as necessidades da pessoa.' },
      ],
    },
    indications: {
      note: 'O diagnóstico e a escolha do tratamento dependem de consulta médica. As informações desta página não substituem avaliação profissional.',
      items: ['Psoríase', 'Dermatite atópica', 'Hidradenite supurativa', 'Doenças autoimunes cutâneas', 'Condições inflamatórias crônicas'],
      outcomeTitle: 'Informação e acompanhamento ao longo do cuidado.',
      outcomeText: 'O plano terapêutico é individual e pode ser ajustado conforme a avaliação e a evolução clínica.',
    },
    banner: { title: 'Precisa de acompanhamento dermatológico?', text: 'Agende uma consulta para conversar sobre seu histórico e suas opções de cuidado.' },
    authority: { title: 'Experiência clínica e acadêmica', points: ['Atuação no ambulatório de imunobiológicos do HUPE/UERJ.', 'Discussão individual de tratamentos e acompanhamento.', 'Escuta respeitosa e decisões compartilhadas.'] },
    faqs: [
      { q: 'O que é imunodermatologia?', a: 'É uma área da dermatologia dedicada a condições da pele relacionadas ao sistema imunológico, incluindo algumas doenças inflamatórias e autoimunes.' },
      { q: 'Imunobiológicos são indicados para todos os casos?', a: 'Não. A possibilidade de uso depende do diagnóstico, do histórico e dos critérios médicos. A indicação é sempre individual.' },
      { q: 'Preciso levar exames à consulta?', a: 'Se tiver exames, receitas e relatórios anteriores, pode trazê-los. A médica avaliará o que é relevante para seu caso.' },
    ],
    seo: { title: 'Imunodermatologia em Ipanema · Dra. Juliana Leal', description: 'Acompanhamento dermatológico de doenças inflamatórias e autoimunes em Ipanema, Rio de Janeiro.' },
  },
  {
    slug: 'dermatologia-clinica-inclusiva',
    title: 'Dermatologia Clínica, Preventiva e Inclusiva',
    category: 'Dermatologia clínica',
    image: {
      src: '/images/dermatologia-clinica-editorial.png',
      alt: 'Dermatoscópio em uso durante consulta dermatológica, sem mostrar o rosto da paciente',
    },
    card: {
      description: 'Cuidado médico ético, acolhedor e baseado em evidências científicas para a saúde integral da pele, cabelos e unhas.',
      items: ['Mapeamento e Dermatoscopia', 'Acne, Melasma e Rosácea', 'Cuidado Dermatológico Inclusivo', 'Tricologia e Unhas'],
    },
    hero: { subtitle: 'Dermatologia clínica e preventiva para pele, cabelos e unhas, com atenção à diversidade e às necessidades de cada pessoa.' },
    process: {
      title: 'Uma consulta atenta à sua saúde',
      intro: 'A consulta dermatológica inclui escuta, exame clínico e orientações individualizadas. A prevenção e a investigação são conduzidas conforme as necessidades identificadas.',
      steps: [
        { title: 'Escuta e contexto', text: 'Conversamos sobre sintomas, rotina, histórico e o que motivou a consulta.' },
        { title: 'Exame dermatológico', text: 'A avaliação da pele, dos cabelos e das unhas orienta as hipóteses e a necessidade de exames.' },
        { title: 'Orientação e seguimento', text: 'Você recebe explicações e um plano compatível com seu quadro e suas prioridades.' },
      ],
    },
    indications: {
      note: 'Procure avaliação médica para diagnóstico e orientação. A página não substitui uma consulta.',
      items: ['Acne e rosácea', 'Melasma e manchas', 'Dermatoscopia', 'Saúde dos cabelos', 'Alterações das unhas', 'Prevenção e rastreamento cutâneo'],
      outcomeTitle: 'Cuidado dermatológico sem julgamentos.',
      outcomeText: 'Atendimento inclusivo, com respeito à identidade, à história e à autonomia de cada paciente.',
    },
    banner: { title: 'Sua saúde da pele merece atenção', text: 'Agende uma consulta dermatológica com hora marcada em Ipanema.' },
    authority: { title: 'Dermatologia com acolhimento', points: ['Cuidado ético e baseado em evidências científicas.', 'Atenção a diferentes identidades e fases da vida.', 'Comunicação clara e respeito à autonomia.'] },
    faqs: [
      { q: 'A consulta é com hora marcada?', a: 'Sim. O atendimento é realizado com hora marcada, de segunda a sexta-feira, das 9h às 17h.' },
      { q: 'A dermatologia clínica também avalia cabelos e unhas?', a: 'Sim. A consulta pode incluir queixas relacionadas à pele, aos cabelos e às unhas.' },
      { q: 'A clínica oferece atendimento inclusivo?', a: 'O atendimento busca acolher todas as pessoas com respeito à identidade, à privacidade e às necessidades individuais.' },
    ],
    seo: { title: 'Dermatologia Clínica em Ipanema · Dra. Juliana Leal', description: 'Dermatologia clínica, preventiva e inclusiva para pele, cabelos e unhas em Ipanema, Rio de Janeiro.' },
  },
]

const treatmentAliases: Record<string, string> = {
  psoriase: 'imunodermatologia',
  'hidradenite-supurativa': 'imunodermatologia',
  'dermatite-atopica': 'imunodermatologia',
  'dermatologia-pessoas-trans': 'dermatologia-clinica-inclusiva',
}

export const treatmentAliasSlugs = Object.keys(treatmentAliases)

export function getTreatment(slug: string) {
  const resolvedSlug = treatmentAliases[slug] ?? slug
  return treatments.find((treatment) => treatment.slug === resolvedSlug)
}
