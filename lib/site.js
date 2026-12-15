// Site-wide settings, navigation and the list of pages that exist.
// The content plan asks that links only go to published, working pages: `link()` sends a link for a page
// that is not built yet to the closest page that is (for example /academy/ca-final/ -> /academy/).
import { PLANNED } from '@/content/planned'
import { PROFILE_PATHS } from '@/content/profiles'

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://camitra.in').replace(/\/+$/, '')
export const ALLOW_INDEXING = process.env.NEXT_PUBLIC_ALLOW_INDEXING === 'true'

export const BRAND = {
  name: 'CA Mitra',
  tagline: 'Connecting Expertise. Empowering Growth.',
  parent: 'Arquette Digital',
  summary: 'A connected professional ecosystem for Chartered Accountants and CA firms. An initiative by Arquette Digital.',
}

// Built, indexable pages (these go in the sitemap).
export const LIVE = [
  '/',
  '/about/',
  '/technology/',
  '/technology/ca-practice-management-software/',
  '/technology/website-development/',
  '/technology/mobile-app-development/',
  '/ca-network/',
  '/ca-network/join/',
  '/ca-network/firms/',
  '/ca-network/list-your-firm/',
  '/ca-network/collaboration/',
  '/contact/',
  '/connect/',
]

// Addresses that redirect (see next.config.mjs).
const REDIRECTS = ['/find-a-ca/', '/partner-with-us/', '/request-a-demo/', '/report-profile/']

const KNOWN = new Set([...LIVE, ...Object.keys(PLANNED), ...PROFILE_PATHS, ...REDIRECTS])

export function link(href) {
  if (!href || /^(https?:|mailto:|tel:|#)/.test(href)) return href
  const cut = href.search(/[?#]/)
  const path = cut === -1 ? href : href.slice(0, cut)
  const rest = cut === -1 ? '' : href.slice(cut)
  let p = path.endsWith('/') ? path : `${path}/`
  if (KNOWN.has(p)) return p + rest
  while (p !== '/') {
    p = p.replace(/[^/]+\/$/, '')
    if (KNOWN.has(p)) return p
  }
  return '/'
}

export const NETWORK_MENU = [
  { label: 'Network overview', href: '/ca-network/', text: 'How the CA Mitra network works', icon: 'Network' },
  { label: 'Join the Network', href: '/ca-network/join/', text: 'Register as a Chartered Accountant', icon: 'UserPlus' },
  { label: 'CA Firm Directory', href: '/ca-network/firms/', text: 'Discover CA firms in India', icon: 'Search' },
  { label: 'List Your Firm', href: '/ca-network/list-your-firm/', text: 'Create your firm’s professional profile', icon: 'Building2' },
  { label: 'Professional Collaboration', href: '/ca-network/collaboration/', text: 'Connect complementary expertise', icon: 'Handshake' },
]

// Technology mega menu from the master blueprint: products and digital solutions in two columns.
export const TECHNOLOGY_MENU = [
  { group: 'Products', label: 'Practice Management', href: '/technology/ca-practice-management-software/', text: 'Manage your entire CA practice', icon: 'LayoutDashboard' },
  { group: 'Products', label: 'Accounting ERP', href: '/technology/accounting-erp/', text: 'Accounting and financial workflows', icon: 'BookOpen' },
  { group: 'Products', label: 'Client Portal', href: '/technology/ca-practice-management-software/#client-portal', text: 'Connect your firm with clients', icon: 'Lock' },
  { group: 'Digital solutions', label: 'Website Development', href: '/technology/website-development/', text: 'Professional websites for CA firms', icon: 'MonitorSmartphone' },
  { group: 'Digital solutions', label: 'Android Applications', href: '/technology/mobile-app-development/', text: 'Branded professional applications', icon: 'Smartphone' },
  { group: 'Digital solutions', label: 'AI & Automation', href: '/technology/ai-automation/', text: 'Future intelligent workflows', icon: 'Bot' },
]

export const NAV = [
  { label: 'Home', href: '/' },
  { label: 'CA Network', href: '/ca-network/', menu: NETWORK_MENU },
  { label: 'Connect', href: '/connect/' },
  { label: 'Technology', href: '/technology/', menu: TECHNOLOGY_MENU, all: ['Explore All Technology Solutions', '/technology/'] },
  { label: 'Digital Growth', href: '/digital-growth/' },
  { label: 'Academy', href: '/academy/' },
  { label: 'Events', href: '/events/' },
  { label: 'Careers', href: '/careers/' },
  { label: 'Insights', href: '/resources/' },
]

export const FOOTER = [
  { title: 'Our Ecosystem', links: [['CA Network', '/ca-network/'], ['CA Mitra Connect', '/connect/'], ['Technology', '/technology/'], ['Digital Growth', '/digital-growth/'], ['Academy', '/academy/'], ['Events', '/events/'], ['Careers', '/careers/']] },
  { title: 'Technology', links: [['CA CRM Software', '/technology/ca-practice-management-software/'], ['Accounting ERP', '/technology/accounting-erp/'], ['Website Development', '/technology/website-development/'], ['Android Applications', '/technology/mobile-app-development/'], ['AI & Automation', '/technology/ai-automation/']] },
  { title: 'Professional Network', links: [['Join the Network', '/ca-network/join/'], ['List Your Firm', '/ca-network/list-your-firm/'], ['Find a CA', '/ca-network/firms/'], ['Professional Collaboration', '/ca-network/collaboration/']] },
  { title: 'Learning & Resources', links: [['CA Foundation', '/academy/ca-foundation/'], ['CA Intermediate', '/academy/ca-intermediate/'], ['CA Final', '/academy/ca-final/'], ['Knowledge Centre', '/resources/'], ['Industry Insights', '/resources/insights/']] },
  { title: 'Company', links: [['About Us', '/about/'], ['Our Vision', '/about/#vision'], ['Arquette Digital', '/about/#arquette-digital'], ['Partner With Us', '/partner-with-us/'], ['Contact Us', '/contact/']] },
  { title: 'Legal', links: [['Privacy Policy', '/privacy-policy/'], ['Terms of Use', '/terms-of-use/'], ['Disclaimer', '/disclaimer/'], ['Cookie Policy', '/cookie-policy/'], ['Listing Policy', '/listing-policy/']] },
]

export const ARQUETTE_URL = 'https://www.arquettestudio.in/about-us.html'

// Add the real profile addresses here when they exist; nothing is shown until then.
export const SOCIAL = [
  { label: 'LinkedIn', href: '' },
  { label: 'Instagram', href: '' },
  { label: 'Facebook', href: '' },
  { label: 'YouTube', href: '' },
].filter((s) => s.href)

// Contact Us document: these addresses are proposed and must be activated and tested before they are shown.
// Set NEXT_PUBLIC_CONTACT_EMAILS_LIVE=true once they receive mail; until then the page shows only the form.
export const CONTACT_EMAILS_LIVE = process.env.NEXT_PUBLIC_CONTACT_EMAILS_LIVE === 'true'
export const CONTACT = {
  location: 'Bangalore, Karnataka, India',
  emails: [
    ['Mail', 'General Enquiries', 'info@camitra.in'],
    ['Settings2', 'Technical Support', 'support@camitra.in'],
    ['Handshake', 'Business & Partnerships', 'partners@camitra.in'],
  ],
}
