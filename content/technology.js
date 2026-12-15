// Technology solution descriptions and feature lists from the Technology & Innovation brief.
export const TECHNOLOGY_SOLUTIONS = [
  {
    icon: 'LayoutDashboard',
    title: 'CA Practice Management Software',
    description: 'Bring your firm’s clients, assignments, employees, documents and deadlines into one structured workspace. Our proposed CRM for Chartered Accountants follows the natural workflow of a professional practice.',
    features: ['Client Management', 'Task & Workflow Management', 'Compliance Calendar', 'Document Management', 'Employee Management', 'Billing & Invoicing', 'Partner Review', 'Client Communication'],
    href: '/technology/ca-practice-management-software/',
    cta: 'Explore Practice Management Software',
    status: ['Demo available', 'live'],
  },
  {
    icon: 'BookOpen',
    title: 'Accounting ERP Software',
    description: 'A structured accounting environment designed to help firms manage multiple client entities, financial records and review processes while maintaining appropriate accounting controls.',
    features: ['General Ledger', 'Sales & Purchase Entries', 'Bank Reconciliation', 'Financial Statements', 'Voucher Management', 'GST & TDS Workflows', 'Maker-Checker Controls', 'Accounting Audit Trail'],
    href: '/technology/accounting-erp/',
    cta: 'Explore Accounting ERP',
    status: ['Availability to be confirmed', 'planned'],
    details: {
      title: 'ERP availability',
      text: 'Production availability and specific accounting controls will be confirmed during consultation.',
    },
  },
  {
    icon: 'MonitorSmartphone',
    title: 'Professional Website Development',
    description: 'Establish a professional digital identity with a CA firm website that reflects your practice and communicates accurate professional information within applicable ethical requirements.',
    features: ['Custom Website Design', 'Mobile-First Development', 'Professional Firm Profiles', 'Search Engine Optimisation', 'Client Portal Integration', 'Website Maintenance'],
    href: '/technology/website-development/',
    cta: 'Explore Website Development',
    status: ['Available', 'live'],
  },
  {
    icon: 'Smartphone',
    title: 'Branded Android Applications',
    description: 'Extend your professional workspace through a branded app for Chartered Accountants, designed to simplify client communication, document requests and assignment updates.',
    features: ['Custom Firm Branding', 'Client Dashboard', 'Document Requests', 'Assignment Updates', 'Client Communication', 'Notifications & Reminders'],
    href: '/technology/mobile-app-development/',
    cta: 'Explore Android Applications',
    status: ['Available', 'live'],
  },
  {
    icon: 'Bot',
    title: 'AI & Accounting Automation',
    description: 'Our accounting automation software vision focuses on reducing repetitive work through intelligent workflows, while keeping professional review, financial decisions and approvals in human hands.',
    features: ['Workflow Automation', 'AI-Assisted Reporting', 'Document Processing', 'Task Reminders', 'Process Automation', 'Smart Notifications'],
    href: '/technology/ai-automation/',
    cta: 'Explore AI & Automation',
    status: ['In development', 'dev'],
    details: {
      title: 'Automation capabilities',
      text: 'AI and accounting automation capabilities are in development. Feature availability will be confirmed during consultation.',
    },
  },
  {
    icon: 'Code2',
    title: 'Custom Software Development',
    description: 'Every practice operates differently. Explore customised software solutions aligned with your firm’s internal processes, professional responsibilities and technology requirements.',
    features: ['Custom Software', 'White-Label Solutions', 'Third-Party Integrations', 'Custom Reporting', 'Digital Infrastructure', 'Technical Support'],
    href: '#enquiry',
    cta: 'Discuss Your Requirements',
    status: ['Available', 'live'],
  },
]

// Solutions with a `details` block and no written page get a placeholder page (see content/planned.js).
export const TECHNOLOGY_DETAIL_PAGES = Object.fromEntries(
  TECHNOLOGY_SOLUTIONS.filter(({ details }) => details).map(({ title, description, features, href, status, details }) => [
    href,
    {
      parent: { name: 'Technology', href: '/technology/' },
      crumb: title,
      title,
      status,
      intro: [description],
      blocks: [{ title: details.title, text: details.text }],
      list: { title: 'Features and scope', items: features },
      ctas: [['Discuss Your Requirements', '/technology/#enquiry'], ['Explore All Solutions', '/technology/#solutions']],
    },
  ]),
)
