export const WHATSAPP_URL = 'https://wa.me/5521995936539?text=Ol%C3%A1!%20Vim%20atrav%C3%A9s%20do%20site%20e%20gostaria%20de%20agendar%20uma%20consulta%20com%20a%20Dra.%20Juliana%20Leal.'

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
    seo: { title: 'Cosmiatria Avançada em Ipanema', description: 'Avaliação dermatológica e cosmiatria avançada em Ipanema, Rio de Janeiro, com a Dra. Juliana Martins Leal.' },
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
    seo: { title: 'Imunodermatologia em Ipanema', description: 'Acompanhamento dermatológico de doenças inflamatórias e autoimunes em Ipanema, Rio de Janeiro.' },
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
      { q: 'A consulta é com hora marcada?', a: 'Sim. O atendimento é realizado com hora marcada, de segunda a sábado, das 8h às 20h.' },
      { q: 'A dermatologia clínica também avalia cabelos e unhas?', a: 'Sim. A consulta pode incluir queixas relacionadas à pele, aos cabelos e às unhas.' },
      { q: 'A clínica oferece atendimento inclusivo?', a: 'O atendimento busca acolher todas as pessoas com respeito à identidade, à privacidade e às necessidades individuais.' },
    ],
    seo: { title: 'Dermatologia Clínica em Ipanema', description: 'Dermatologia clínica, preventiva e inclusiva para pele, cabelos e unhas em Ipanema, Rio de Janeiro.' },
  },
  {
    slug: 'psoriase',
    title: 'Tratamento da Psoríase',
    category: 'Psoríase',
    image: { src: '/images/psoriase-cuidado-editorial.png', alt: 'Aplicação cuidadosa de hidratante na pele sob luz natural, sem mostrar o rosto' },
    card: { description: 'Avaliação individual da psoríase em placas, ungueal e do couro cabeludo, com opções terapêuticas discutidas em conjunto.', items: ['Psoríase em placas', 'Psoríase ungueal', 'Couro cabeludo', 'Terapias sistêmicas'] },
    hero: { subtitle: 'Cuidado individualizado para psoríase em placas, ungueal e do couro cabeludo. A consulta considera extensão, sintomas, histórico e impacto na qualidade de vida.' },
    process: { title: 'Um plano adequado à sua condição', intro: 'A psoríase pode se manifestar de diferentes formas e intensidades. A avaliação dermatológica orienta o diagnóstico e a escolha entre cuidados tópicos, terapias sistêmicas e imunobiológicos quando indicados.', steps: [
      { title: 'Avaliação clínica', text: 'Analisamos as áreas afetadas, sintomas, evolução, tratamentos anteriores e possíveis condições associadas.' },
      { title: 'Alternativas terapêuticas', text: 'Conversamos sobre cuidados tópicos, fototerapia ou tratamentos sistêmicos e imunobiológicos conforme a indicação médica.' },
      { title: 'Acompanhamento', text: 'O seguimento permite avaliar a resposta, tolerabilidade e necessidade de ajustes no plano.' },
    ] },
    indications: { note: 'A escolha do tratamento depende de avaliação médica. Não inicie, suspenda ou altere medicamentos sem orientação profissional.', items: ['Lesões em placas', 'Alterações nas unhas', 'Acometimento do couro cabeludo', 'Coceira ou desconforto', 'Avaliação de opções sistêmicas'], outcomeTitle: 'Controle acompanhado com critério.', outcomeText: 'A resposta varia entre pessoas. O plano é ajustado de forma individual, sem promessa de resultado específico.' },
    banner: { title: 'Converse sobre a psoríase', text: 'Agende uma avaliação dermatológica para discutir suas necessidades e opções de cuidado.' },
    authority: { title: 'Atenção às diferentes manifestações', points: ['Avaliação de pele, unhas e couro cabeludo.', 'Discussão individual de terapias tópicas e sistêmicas.', 'Imunobiológicos considerados quando clinicamente apropriados.'] },
    faqs: [
      { q: 'A psoríase tem cura?', a: 'É uma condição crônica que pode ter períodos de melhora e piora. O acompanhamento busca controlar manifestações e apoiar a qualidade de vida.' },
      { q: 'Quando podem ser considerados imunobiológicos?', a: 'A indicação depende da gravidade, do histórico, de tratamentos prévios e de avaliação médica individual.' },
      { q: 'Psoríase nas unhas ou no couro cabeludo também pode ser avaliada?', a: 'Sim. A consulta dermatológica pode avaliar diferentes apresentações, inclusive unhas e couro cabeludo.' },
    ],
    seo: { title: 'Tratamento da Psoríase em Ipanema', description: 'Avaliação individualizada da psoríase em placas, ungueal e do couro cabeludo, com discussão de terapias tópicas, sistêmicas e imunobiológicos em Ipanema, Rio de Janeiro.' },
  },
  {
    slug: 'hidradenite-supurativa',
    title: 'Hidradenite Supurativa',
    category: 'Hidradenite supurativa',
    image: { src: '/images/hidradenite-consultorio-editorial.png', alt: 'Detalhe de consultório dermatológico acolhedor com instrumentos clínicos em tons neutros' },
    card: { description: 'Diagnóstico precoce e acompanhamento clínico para manejo de crises, sintomas e impacto na qualidade de vida.', items: ['Diagnóstico precoce', 'Controle de crises', 'Cuidado multidisciplinar', 'Qualidade de vida'] },
    hero: { subtitle: 'Acompanhamento acolhedor para reconhecer a hidradenite supurativa, manejar crises e construir um plano clínico atento à saúde e à qualidade de vida.' },
    process: { title: 'Reconhecer, tratar e acompanhar', intro: 'A hidradenite supurativa é uma condição inflamatória crônica que pode causar nódulos, abscessos e cicatrizes em áreas de dobra. O diagnóstico e o manejo oportunos podem ajudar a reduzir o impacto da doença.', steps: [
      { title: 'Escuta sem julgamentos', text: 'Conversamos sobre sintomas, frequência das crises, áreas afetadas e efeitos na rotina.' },
      { title: 'Avaliação e plano', text: 'O exame clínico orienta as opções de cuidado e a necessidade de avaliação conjunta com outras especialidades.' },
      { title: 'Seguimento individual', text: 'Acompanhamos a evolução e ajustamos as orientações conforme necessidades e resposta clínica.' },
    ] },
    indications: { note: 'Lesões dolorosas recorrentes merecem avaliação médica. As informações desta página não substituem consulta ou diagnóstico.', items: ['Nódulos dolorosos recorrentes', 'Abscessos em áreas de dobra', 'Drenagem ou cicatrizes', 'Crises frequentes', 'Impacto no bem-estar e rotina'], outcomeTitle: 'Cuidado que considera a pessoa por inteiro.', outcomeText: 'O manejo pode envolver mais de uma estratégia e, quando necessário, atuação multidisciplinar.' },
    banner: { title: 'Não adie a avaliação', text: 'Uma consulta pode ajudar a esclarecer sintomas e organizar os próximos passos do cuidado.' },
    authority: { title: 'Manejo clínico e multidisciplinar', points: ['Atenção à história e ao impacto cotidiano.', 'Discussão de possibilidades terapêuticas individualizadas.', 'Articulação com outros profissionais quando necessário.'] },
    faqs: [
      { q: 'Como a hidradenite supurativa é diagnosticada?', a: 'O diagnóstico costuma ser clínico, com avaliação do padrão, recorrência e localização das lesões. A consulta define se exames adicionais são necessários.' },
      { q: 'A hidradenite é contagiosa?', a: 'Não. É uma condição inflamatória e não é transmitida pelo contato.' },
      { q: 'O tratamento é sempre cirúrgico?', a: 'Não. Existem abordagens clínicas e outras opções, escolhidas conforme avaliação individual e características da condição.' },
    ],
    seo: { title: 'Hidradenite Supurativa em Ipanema', description: 'Diagnóstico precoce e manejo clínico multidisciplinar da hidradenite supurativa em Ipanema, Rio de Janeiro.' },
  },
  {
    slug: 'dermatite-atopica',
    title: 'Dermatite Atópica',
    category: 'Dermatite atópica',
    image: { src: '/images/dermatite-hidratacao-editorial.png', alt: 'Aplicação de hidratante dermatológico para cuidado da barreira cutânea, sem mostrar o rosto' },
    card: { description: 'Acompanhamento para adultos e crianças com foco no controle dos sintomas, barreira cutânea e terapias modernas.', items: ['Adultos e crianças', 'Barreira cutânea', 'Controle de sintomas', 'Terapias modernas'] },
    hero: { subtitle: 'Cuidado dermatológico para dermatite atópica em adultos e crianças, com atenção à barreira cutânea, aos sintomas e às necessidades de cada fase da vida.' },
    process: { title: 'Cuidado contínuo para a pele', intro: 'A dermatite atópica pode causar ressecamento, coceira e períodos de exacerbação. O plano combina cuidados diários e tratamentos indicados após avaliação clínica.', steps: [
      { title: 'Entender sintomas e rotina', text: 'Avaliamos a pele, frequência das crises, fatores que pioram os sintomas e cuidados já utilizados.' },
      { title: 'Fortalecer a barreira', text: 'Orientamos medidas de hidratação e proteção da pele apropriadas à idade e ao quadro clínico.' },
      { title: 'Definir tratamento e revisão', text: 'As opções terapêuticas são discutidas individualmente, com acompanhamento da resposta e tolerabilidade.' },
    ] },
    indications: { note: 'A coceira e as lesões podem ter diferentes causas. A consulta é importante para confirmar o diagnóstico e orientar o tratamento.', items: ['Ressecamento persistente', 'Coceira recorrente', 'Crises de eczema', 'Cuidados dermatológicos infantis', 'Avaliação de terapias modernas'], outcomeTitle: 'Mais conforto, com orientação médica.', outcomeText: 'A evolução varia e o tratamento é individualizado para a idade, os sintomas e as necessidades clínicas.' },
    banner: { title: 'Vamos cuidar da sua pele?', text: 'Agende uma consulta para avaliar sintomas, rotina e possibilidades de tratamento.' },
    authority: { title: 'Atenção a cada fase da vida', points: ['Avaliação dermatológica de adultos e crianças.', 'Orientações para manutenção da barreira cutânea.', 'Terapias modernas consideradas conforme indicação.'] },
    faqs: [
      { q: 'Dermatite atópica afeta apenas crianças?', a: 'Não. Pode ocorrer em diferentes idades, inclusive na vida adulta. A avaliação considera a fase da vida e as características de cada caso.' },
      { q: 'Hidratar a pele faz parte do cuidado?', a: 'A hidratação costuma ser uma parte importante do cuidado da barreira cutânea. O produto e a rotina adequados devem ser discutidos com a dermatologista.' },
      { q: 'Existem tratamentos além de cremes?', a: 'Há diferentes opções, que podem incluir tratamentos tópicos e outras terapias modernas. A escolha depende da avaliação médica.' },
    ],
    seo: { title: 'Dermatite Atópica em Adultos e Crianças', description: 'Acompanhamento dermatológico da dermatite atópica em adultos e crianças, com foco na barreira cutânea e terapias modernas em Ipanema.' },
  },
  {
    slug: 'dermatologia-pessoas-trans',
    title: 'Dermatologia para Pessoas Trans',
    category: 'Dermatologia inclusiva',
    image: { src: '/images/3_detalhe-consultorio.webp', alt: 'Detalhe acolhedor do consultório da Dra. Juliana Leal em Ipanema' },
    card: { description: 'Acompanhamento dermatológico especializado e acolhedor, atento às necessidades da pele durante a terapia hormonal.', items: ['Acolhimento e respeito', 'Acne e testosterona', 'Pele e pelos', 'Cuidado individual'] },
    hero: { subtitle: 'Acompanhamento dermatológico respeitoso para pessoas trans, com atenção à acne associada à testosterona e aos cuidados com a pele e os pelos durante a terapia hormonal.' },
    process: { title: 'Um espaço de cuidado e respeito', intro: 'As mudanças da pele e dos pelos podem acompanhar a terapia hormonal e variar de pessoa para pessoa. A consulta considera sua história, objetivos, privacidade e necessidades de saúde.', steps: [
      { title: 'Escuta e autonomia', text: 'Usamos o nome e os pronomes informados e conversamos sobre suas prioridades com respeito e confidencialidade.' },
      { title: 'Avaliação dermatológica', text: 'Avaliamos acne, oleosidade, ressecamento, pelos e outras queixas relacionadas à pele.' },
      { title: 'Plano individual', text: 'As opções dermatológicas e os cuidados são discutidos em conjunto, considerando a terapia hormonal em curso.' },
    ] },
    indications: { note: 'O cuidado dermatológico complementa, mas não substitui, o acompanhamento da equipe responsável pela terapia hormonal.', items: ['Acne associada à testosterona', 'Oleosidade ou ressecamento', 'Cuidados com a pele', 'Pelos e foliculite', 'Acompanhamento dermatológico afirmativo'], outcomeTitle: 'Cuidado afirmativo, sem pressupostos.', outcomeText: 'Cada plano respeita a identidade, os objetivos e a autonomia da pessoa, sem julgamentos.' },
    banner: { title: 'Você merece um cuidado acolhedor', text: 'Agende uma consulta dermatológica respeitosa e alinhada às suas necessidades.' },
    authority: { title: 'Atendimento afirmativo e individualizado', points: ['Respeito ao nome, pronomes, identidade e privacidade.', 'Orientação para acne e mudanças cutâneas durante a hormonização.', 'Alinhamento com a equipe de saúde quando autorizado pela pessoa.'] },
    faqs: [
      { q: 'A consulta dermatológica é afirmativa para pessoas trans?', a: 'O atendimento busca ser acolhedor e respeitoso, incluindo o uso do nome e dos pronomes informados e a preservação da privacidade.' },
      { q: 'A testosterona pode influenciar a acne?', a: 'A terapia hormonal pode alterar oleosidade e acne em algumas pessoas. A avaliação dermatológica pode orientar opções de cuidado.' },
      { q: 'A dermatologista prescreve ou ajusta hormônios?', a: 'O acompanhamento desta página é dermatológico. Ajustes da terapia hormonal devem ser conversados com a equipe responsável por esse cuidado.' },
    ],
    seo: { title: 'Dermatologia para Pessoas Trans em Ipanema', description: 'Acompanhamento dermatológico inclusivo para pessoas trans, incluindo acne associada à testosterona e cuidados com pele e pelos durante a terapia hormonal.' },
  },
]

export function getTreatment(slug: string) {
  return treatments.find((treatment) => treatment.slug === slug)
}
