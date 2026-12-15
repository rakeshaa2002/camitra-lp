// Published, indexable pages only: no planned pages, no sample profiles, no filter combinations.
import { SITE_URL, LIVE } from '@/lib/site'
import { PUBLISHED_FIRMS, PUBLISHED_PROFESSIONALS } from '@/content/profiles'

export default function sitemap() {
  const pages = LIVE.map((p) => ({ url: `${SITE_URL}${p}`, changeFrequency: 'monthly', priority: p === '/' ? 1 : p.split('/').length > 3 ? 0.7 : 0.8 }))
  const firms = PUBLISHED_FIRMS.map((f) => ({ url: `${SITE_URL}/ca-network/firms/${f.slug}/`, lastModified: f.updated, priority: 0.6 }))
  const people = PUBLISHED_PROFESSIONALS.map((p) => ({ url: `${SITE_URL}/ca-network/professionals/${p.slug}/`, lastModified: p.updated, priority: 0.5 }))
  return [...pages, ...firms, ...people]
}
