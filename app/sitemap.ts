import type { MetadataRoute } from 'next'

const baseUrl = 'https://julianalealdermatologia.com.br'
const routes = [
  '/',
  '/tratamentos/cosmiatria-avancada',
  '/tratamentos/imunodermatologia',
  '/tratamentos/dermatologia-clinica-inclusiva',
  '/tratamentos/psoriase',
  '/tratamentos/hidradenite-supurativa',
  '/tratamentos/dermatite-atopica',
  '/tratamentos/dermatologia-pessoas-trans',
  '/politica-de-privacidade',
]

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({ url: `${baseUrl}${route}`, changeFrequency: route === '/' ? 'weekly' : 'monthly', priority: route === '/' ? 1 : 0.7 }))
}
