import { SITE_URL, ALLOW_INDEXING } from '@/lib/site'

export default function robots() {
  if (!ALLOW_INDEXING) return { rules: [{ userAgent: '*', disallow: '/' }] }
  return { rules: [{ userAgent: '*', allow: '/', disallow: ['/api/'] }], sitemap: `${SITE_URL}/sitemap.xml`, host: SITE_URL }
}
