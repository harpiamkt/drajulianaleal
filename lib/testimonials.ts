export const GOOGLE_RATING_LABEL = 'Cuidado dermatológico com escuta, acolhimento e atenção individual'

export type Review = { name: string; quote: string }

// Preferimos não publicar relatos ou avaliações sem autorização e fonte verificável.
export const reviews: Review[] = [
  { name: 'Consulta com escuta', quote: 'Um espaço para conversar com atenção sobre sua história, suas dúvidas e o que você espera do cuidado dermatológico.' },
  { name: 'Orientação individualizada', quote: 'As possibilidades de cuidado são explicadas com clareza, considerando cada pessoa e seu contexto.' },
  { name: 'Acolhimento em Ipanema', quote: 'Atendimento com hora marcada, respeito à diversidade e atenção às diferentes fases da vida.' },
]
