// Directory profiles.
// PUBLISHED_* hold genuine, verified and approved profiles only; they are empty until the directory opens.
// The two SAMPLE_* records exist so the profile templates can be reviewed. They are labelled on the page,
// never listed in search results, the sitemap or structured data, and are served with noindex.

export const PUBLISHED_FIRMS = []
export const PUBLISHED_PROFESSIONALS = []

export const PRACTICE_AREAS = [
  ['Accounting & Bookkeeping', 'Accounting records, financial reporting and related professional work.', 'BookOpen'],
  ['Direct Taxation', 'Professional work relating to income tax and applicable direct tax requirements.', 'Landmark'],
  ['GST & Indirect Taxation', 'Work involving applicable indirect tax and compliance requirements.', 'Receipt'],
  ['Audit & Assurance', 'Eligible assurance-related professional engagements.', 'ClipboardCheck'],
  ['Corporate Compliance', 'Professional work concerning applicable corporate requirements.', 'Scale'],
  ['Business Advisory', 'Professional advisory and business-related consultancy.', 'Lightbulb'],
  ['Financial Management', 'Financial information, analysis and related professional activities.', 'LineChart'],
  ['International Taxation', 'Relevant cross-border taxation and professional matters.', 'Globe'],
  ['Payroll & Accounting Support', 'Payroll processing and accounting support work.', 'Wallet'],
]
export const practiceInfo = (name) => PRACTICE_AREAS.find((p) => p[0] === name) || [name, '', 'BadgeCheck']

export const SAMPLE_FIRM = {
  slug: 'sample-firm-profile',
  sample: true,
  name: 'Example & Associates',
  designation: 'Chartered Accountants',
  city: 'Bengaluru',
  state: 'Karnataka',
  country: 'India',
  established: 2012,
  structure: 'Partnership',
  offices: 2,
  partners: 3,
  languages: ['English', 'Hindi', 'Kannada'],
  about: [
    'Example & Associates is a Chartered Accountancy firm located in Bengaluru, Karnataka, India. Established in 2012, the practice operates as a partnership and is represented by its approved partners.',
    'The firm undertakes professional work in accounting, taxation, business advisory and financial management, subject to applicable professional qualifications and regulatory requirements.',
    'Through its CA Mitra profile, visitors can explore the firm’s background, professional information and approved office details in one place.',
  ],
  milestones: [
    ['2012', 'Firm established', 'Initial establishment and approved practice information.'],
    ['2018', 'Practice development', 'Documented changes in professional structure.'],
    ['2022', 'Office expansion', 'Additional office location, where applicable.'],
  ],
  team: [
    { name: 'Partner A', role: 'Managing Partner', quals: 'Chartered Accountant', areas: 'Direct Taxation · Business Advisory', href: '/ca-network/professionals/sample-professional-profile/' },
    { name: 'Partner B', role: 'Partner', quals: 'Chartered Accountant', areas: 'Accounting · Financial Management' },
    { name: 'Partner C', role: 'Partner', quals: 'Chartered Accountant', areas: 'GST & Indirect Taxation' },
  ],
  practice: ['Accounting & Bookkeeping', 'Direct Taxation', 'GST & Indirect Taxation', 'Business Advisory', 'Financial Management'],
  industries: ['Manufacturing', 'Technology', 'Healthcare', 'Retail', 'Startups', 'Professional Services'],
  qualifications: [
    ['Firm registration', 'Shown where publication is permitted'],
    ['Professional qualifications', 'Verified qualifications only'],
    ['Additional professional credentials', 'Applicable and approved credentials'],
  ],
  verification: [
    ['Firm identity', 'Sample — not reviewed'],
    ['Applicable professional registration', 'Sample — not reviewed'],
    ['Authorised representative', 'Sample — not reviewed'],
    ['Published office information', 'Sample — not reviewed'],
  ],
  lastReviewed: null,
  officeList: [
    { label: 'Head office — Bengaluru', address: 'Approved office address, locality, Karnataka – PIN code', hours: 'Approved office hours' },
    { label: 'Branch office', address: 'Approved address, city', hours: '' },
  ],
  collaboration: ['Professional Networking', 'Knowledge Exchange', 'Firm-to-Firm Collaboration', 'Technology Collaboration'],
  contact: { website: '', email: '', phone: '' },
  updated: '2026-12-01',
}

export const SAMPLE_PROFESSIONAL = {
  slug: 'sample-professional-profile',
  sample: true,
  name: 'CA Example Professional',
  designation: 'Managing Partner',
  firmName: 'Example & Associates',
  firmHref: '/ca-network/firms/sample-firm-profile/',
  firmStructure: 'Partnership',
  firmEstablished: 2012,
  city: 'Bengaluru',
  state: 'Karnataka',
  country: 'India',
  qualification: 'Chartered Accountant',
  memberSince: '2014',
  status: 'Sample — not reviewed',
  languages: ['English', 'Kannada'],
  about: [
    'CA Example Professional is a qualified Chartered Accountant based in Bengaluru, India, associated with Example & Associates.',
    'Having qualified in 2014, the professional has developed experience across direct taxation and business advisory, working within the applicable framework of professional accounting, financial reporting, taxation and business responsibilities.',
    'Through CA Mitra, the professional is part of a wider ecosystem designed to encourage knowledge exchange, meaningful relationships and collaboration within the Chartered Accountant community.',
  ],
  credentials: [
    ['Chartered Accountancy', 'Professional qualification and year'],
    ['Professional Membership', 'Approved membership information'],
    ['Academic Qualifications', 'Degree and institution'],
    ['Additional Certifications', 'Verified professional certifications'],
  ],
  journey: [
    ['2008', 'Academic & Professional Education', 'Approved educational background.'],
    ['2011', 'Articleship & Practical Training', 'Approved training information.'],
    ['2014', 'Qualified as a Chartered Accountant', 'Qualification information.'],
    ['2016', 'Professional Practice', 'Approved career or practice information.'],
    ['Present', 'Current Professional Association', 'Managing Partner, Example & Associates.'],
  ],
  practice: ['Direct Taxation', 'Business Advisory', 'Accounting & Bookkeeping', 'Financial Management'],
  industries: ['Technology', 'Manufacturing', 'Startups', 'Professional Services'],
  development: ['Seminars & Workshops', 'Continuing Professional Education', 'Professional Conferences'],
  verification: [
    ['Professional identity', 'Sample — not reviewed'],
    ['Membership information', 'Sample — not reviewed'],
    ['Applicable practice status', 'Sample — not reviewed'],
    ['Firm association', 'Sample — not reviewed'],
    ['Professional qualifications', 'Sample — not reviewed'],
  ],
  lastReviewed: null,
  office: { address: 'Approved professional office address', location: 'Locality, Bengaluru, Karnataka — PIN code, India', hours: 'Office hours' },
  contact: { website: '', email: '', phone: '', linkedin: '' },
  updated: '2026-12-01',
}

export const ALL_FIRMS = [...PUBLISHED_FIRMS, SAMPLE_FIRM]
export const ALL_PROFESSIONALS = [...PUBLISHED_PROFESSIONALS, SAMPLE_PROFESSIONAL]
export const PROFILE_PATHS = [
  ...ALL_FIRMS.map((f) => `/ca-network/firms/${f.slug}/`),
  ...ALL_PROFESSIONALS.map((p) => `/ca-network/professionals/${p.slug}/`),
]
