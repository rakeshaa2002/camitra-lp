// Page metadata and JSON-LD. Structured data describes only what the page itself shows.
import { SITE_URL, BRAND, ALLOW_INDEXING } from '@/lib/site'

export const ORG_ID = `${SITE_URL}/#organization`
export const WEBSITE_ID = `${SITE_URL}/#website`
export const abs = (path = '/') => `${SITE_URL}${path}`

export function pageMeta({ title, description, path, noindex = false, ogTitle }) {
  const url = abs(path)
  const index = ALLOW_INDEXING && !noindex
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    robots: index ? { index: true, follow: true } : { index: false, follow: true },
    openGraph: { type: 'website', siteName: BRAND.name, locale: 'en_IN', url, title: ogTitle || title, description },
    twitter: { card: 'summary_large_image', title: ogTitle || title, description },
  }
}

export function organization() {
  return {
    '@type': 'Organization',
    '@id': ORG_ID,
    name: BRAND.name,
    url: abs('/'),
    logo: { '@type': 'ImageObject', url: abs('/brand/ca-mitra-logo.png'), width: 1000, height: 438 },
    slogan: BRAND.tagline,
    description: 'CA Mitra is a professional networking and technology ecosystem developed by Arquette Digital to connect Chartered Accountants and CA firms through collaboration, practice management software, digital transformation, education and professional opportunities.',
    parentOrganization: { '@type': 'Organization', name: BRAND.parent },
    areaServed: { '@type': 'Country', name: 'India' },
  }
}

export function website() {
  return { '@type': 'WebSite', '@id': WEBSITE_ID, url: abs('/'), name: BRAND.name, inLanguage: 'en-IN', publisher: { '@id': ORG_ID } }
}

export function breadcrumbList(crumbs, path) {
  return {
    '@type': 'BreadcrumbList',
    '@id': `${abs(path)}#breadcrumb`,
    itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: abs(c.href || path) })),
  }
}

export function webPage({ path, name, description, type = 'WebPage', crumbs, extra = {} }) {
  const url = abs(path)
  const page = {
    '@type': type,
    '@id': `${url}#webpage`,
    url,
    name,
    description,
    inLanguage: 'en-IN',
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': ORG_ID },
    publisher: { '@id': ORG_ID },
    ...(crumbs ? { breadcrumb: { '@id': `${url}#breadcrumb` } } : {}),
    ...extra,
  }
  return [page, ...(crumbs ? [breadcrumbList(crumbs, path)] : [])]
}

export const graph = (...nodes) => ({ '@context': 'https://schema.org', '@graph': nodes.flat() })
