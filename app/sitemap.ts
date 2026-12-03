import type { MetadataRoute } from 'next'
import { treatments } from '@/lib/treatments'

const baseUrl = 'https://julianalealdermatologia.com.br'
const routes = [
  { path: '/', priority: 1, changeFrequency: 'weekly' as const },
  ...treatments.map(({ slug }) => ({ path: `/tratamentos/${slug}`, priority: 0.8, changeFrequency: 'monthly' as const })),
  { path: '/politica-de-privacidade', priority: 0.3, changeFrequency: 'yearly' as const },
]

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map(({ path, priority, changeFrequency }) => ({
    url: `${baseUrl}${path}`,
    changeFrequency,
    priority,
  }))
}
