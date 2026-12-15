// Form definitions and validation, shared by the browser (instant feedback) and the server (the real check).
// Professional registration numbers and documents are not collected here: the content plan keeps them for the
// secure verification step later in onboarding.

export const INDIA_STATES = ['Andaman and Nicobar Islands', 'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chandigarh', 'Chhattisgarh', 'Dadra and Nagar Haveli and Daman and Diu', 'Delhi', 'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jammu and Kashmir', 'Jharkhand', 'Karnataka', 'Kerala', 'Ladakh', 'Lakshadweep', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Puducherry', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal']
export const COUNTRIES = ['India', 'United Arab Emirates', 'United States', 'United Kingdom', 'Singapore', 'Australia', 'Canada', 'Saudi Arabia', 'Qatar', 'Oman', 'Kuwait', 'Bahrain', 'Other']
export const PHONE_CODES = ['+91', '+971', '+1', '+44', '+65', '+61', '+966', '+974', '+968', '+965', '+973', 'Other']
export const FIRM_STRUCTURES = ['Individual practitioner', 'Proprietorship', 'Partnership', 'LLP', 'Other eligible structure']
export const PRACTICE_OPTIONS = ['Accounting & Bookkeeping', 'Direct Taxation', 'GST & Indirect Taxation', 'Audit & Assurance', 'Corporate Compliance', 'Business Advisory', 'Financial Management', 'International Taxation', 'Payroll & Accounting Support']

const CONSENT = 'I agree to the Privacy Policy and consent to being contacted regarding my registration.'
const f = (name, label, type = 'text', more = {}) => ({ name, label, type, ...more })

const TECHNOLOGY_CONTACT_FIELDS = [
  f('fullName', 'Full Name', 'text', { required: true, auto: 'name', half: true }),
  f('firmName', 'CA Firm Name', 'text', { required: true, auto: 'organization', half: true }),
  f('designation', 'Professional Designation', 'text', { required: true, auto: 'organization-title', half: true, placeholder: 'e.g. Partner, Proprietor' }),
  f('email', 'Business Email', 'email', { required: true, auto: 'email', half: true }),
  f('phone', 'Contact Number', 'tel', { required: true, auto: 'tel', half: true, placeholder: '+91' }),
  f('location', 'City / Country', 'text', { required: true, auto: 'address-level2', half: true }),
]

export const FORMS = {
  network: {
    source: 'CA Mitra – CA Network',
    category: 'Network registration',
    submit: 'Register Your Interest',
    event: 'network_registration_submit',
    fields: [
      f('fullName', 'Full Name', 'text', { required: true, auto: 'name', half: true }),
      f('firmName', 'Firm Name', 'text', { auto: 'organization', half: true }),
      f('designation', 'Professional Designation', 'text', { required: true, auto: 'organization-title', half: true, placeholder: 'e.g. Partner, Proprietor' }),
      f('membershipNo', 'Membership / Firm Registration No. (if applicable)', 'text', { half: true, max: 30 }),
      f('email', 'Email Address', 'email', { required: true, auto: 'email', half: true }),
      f('phone', 'Contact Number', 'tel', { required: true, auto: 'tel', half: true, placeholder: '+91' }),
      f('city', 'City', 'text', { required: true, auto: 'address-level2', half: true }),
      f('state', 'State', 'text', { required: true, auto: 'address-level1', half: true, list: 'states' }),
      f('interests', 'I’m interested in', 'checks', { options: ['Professional Networking', 'Firm Listing', 'Technology Solutions', 'Professional Collaboration', 'Events & Conferences', 'Digital Transformation'] }),
      f('consent', CONSENT, 'consent', { required: true }),
    ],
  },
  join: {
    source: 'CA Mitra – Join the Network',
    category: 'Membership registration',
    submit: 'Join the Network',
    event: 'network_registration_submit',
    fields: [
      f('fullName', 'Full Name', 'text', { required: true, auto: 'name', half: true }),
      f('designation', 'Professional Designation', 'text', { required: true, auto: 'organization-title', half: true, placeholder: 'e.g. Chartered Accountant, Partner, Student' }),
      f('email', 'Email Address', 'email', { required: true, auto: 'email', half: true }),
      f('phone', 'Contact Number', 'tel', { required: true, auto: 'tel', half: true, placeholder: '+91' }),
      f('country', 'Country', 'select', { required: true, options: COUNTRIES, initial: 'India', third: true }),
      f('state', 'State', 'text', { required: true, auto: 'address-level1', list: 'states', third: true }),
      f('city', 'City', 'text', { required: true, auto: 'address-level2', third: true }),
      f('organisation', 'Firm / Organisation Name', 'text', { auto: 'organization' }),
      f('category', 'Membership category', 'radio', { required: true, options: ['Chartered Accountant', 'CA Firm / Partner', 'Newly Qualified CA', 'CA Student / Article', 'Professional Educator', 'International Professional'] }),
      f('interests', 'What are you interested in?', 'checks', { options: ['Professional Networking', 'CA Firm Collaboration', 'CRM & Accounting ERP', 'Website & App Development', 'Digital Transformation', 'Education & Learning', 'Events & Conferences', 'Career Opportunities', 'International Networking', 'AI & Automation'] }),
      f('message', 'Tell us about your professional interests (optional)', 'textarea', { max: 1000 }),
      f('consent', 'I have read the Privacy Policy and consent to being contacted regarding my membership registration.', 'consent', { required: true }),
    ],
  },
  collaboration: {
    source: 'CA Mitra – Professional Collaboration',
    category: 'Collaboration interest',
    submit: 'Submit Collaboration Interest',
    event: 'collaboration_interest_submit',
    fields: [
      f('fullName', 'Full Name', 'text', { required: true, auto: 'name', half: true }),
      f('organisation', 'CA Firm / Organisation Name', 'text', { required: true, auto: 'organization', half: true }),
      f('designation', 'Professional Designation', 'text', { required: true, auto: 'organization-title', half: true }),
      f('email', 'Business Email', 'email', { required: true, auto: 'email', half: true }),
      f('phone', 'Contact Number', 'tel', { required: true, auto: 'tel', half: true, placeholder: '+91' }),
      f('country', 'Country', 'select', { required: true, options: COUNTRIES, initial: 'India', half: true }),
      f('city', 'City', 'text', { required: true, auto: 'address-level2', half: true }),
      f('website', 'Professional Website (optional)', 'url', { half: true, placeholder: 'https://' }),
      f('interests', 'Areas of collaboration interest', 'checks', { required: true, options: ['Firm-to-Firm Collaboration', 'Professional Networking', 'Knowledge Exchange', 'International Collaboration', 'Technology Collaboration', 'Education & Learning', 'Research & Publications', 'Events & Conferences'] }),
      f('message', 'Tell us more about your collaboration requirements (optional)', 'textarea', { max: 1000 }),
      f('consent', 'I have read the Privacy Policy and consent to being contacted regarding my collaboration request.', 'consent', { required: true }),
    ],
  },
  technology: {
    source: 'CA Mitra – Technology',
    category: 'Technology enquiry',
    submit: 'Request a Demo',
    event: 'technology_demo_submit',
    fields: [
      ...TECHNOLOGY_CONTACT_FIELDS,
      f('employees', 'Number of Employees', 'count', { half: true, max: 100000 }),
      f('clients', 'Number of Clients', 'count', { half: true, max: 1000000 }),
      f('interests', 'Which solutions are you interested in?', 'checks', { required: true, options: ['Practice Management CRM', 'Accounting ERP Software', 'CA Firm Website', 'Branded Android Application', 'AI & Automation', 'Custom Software Development', 'White-Label Technology', 'Complete Digital Transformation'] }),
      f('message', 'Current software or operational challenges (Optional)', 'textarea', { max: 1000 }),
      f('consent', 'I have read the Privacy Policy and consent to being contacted regarding my technology enquiry.', 'consent', { required: true }),
    ],
  },
  practiceDemo: {
    source: 'CA Mitra – CA Practice Management Software',
    category: 'Technology enquiry',
    submit: 'Book My Software Demo',
    event: 'technology_demo_submit',
    fields: [
      ...TECHNOLOGY_CONTACT_FIELDS,
      f('employees', 'How many employees work in your firm?', 'radio', {
        required: true,
        options: ['Independent Practitioner', '2–10 Employees', '11–25 Employees', '26–50 Employees', '51–100 Employees', 'Above 100 Employees'],
      }),
      f('clients', 'How many clients does your firm manage?', 'radio', {
        required: true,
        options: ['Below 100', '100–500', '501–1,000', '1,001–5,000', 'Above 5,000'],
      }),
      f('interests', 'Which software modules are you interested in?', 'checks', {
        required: true,
        options: [
          'Complete Practice Management CRM',
          'Client & Entity Management',
          'Task & Workflow Management',
          'Document Management',
          'Employee Management',
          'Compliance Calendar',
          'Billing & Invoicing',
          'Accounting ERP Integration',
          'White-Label Software',
          'Branded Client Application',
        ],
      }),
      f('currentSoftware', 'Which software or system are you currently using?', 'text', { placeholder: 'e.g. Excel or no current system' }),
      f('message', 'Tell us about your current operational challenges (Optional)', 'textarea', { max: 1000 }),
      f('consent', 'I have read the Privacy Policy and consent to being contacted regarding my software enquiry.', 'consent', { required: true }),
    ],
  },
  websiteDemo: {
    source: 'CA Mitra – Website Development',
    category: 'Technology enquiry',
    submit: 'Request My Website Demo',
    event: 'technology_demo_submit',
    fields: [
      ...TECHNOLOGY_CONTACT_FIELDS,
      f('websiteType', 'What type of website do you require?', 'radio', {
        required: true,
        options: ['Independent Professional Website', 'CA Firm Website', 'Multi-Partner Corporate Website', 'Multi-Office Firm Website', 'Existing Website Redesign', 'Technology-Enabled Website'],
      }),
      f('interests', 'Which features are you interested in?', 'checks', {
        required: true,
        options: ['Custom Website Design', 'Professional Profiles', 'Practice Area Pages', 'Technical SEO', 'Content Management System', 'Client Portal', 'Practice Management CRM', 'Accounting ERP Integration', 'Branded Android Application', 'Website Maintenance'],
      }),
      f('website', 'Existing website URL (Optional)', 'url', { placeholder: 'https://' }),
      f('message', 'Tell us about your website requirements (Optional)', 'textarea', { max: 1000 }),
      f('consent', 'I have read the Privacy Policy and consent to being contacted regarding my website development enquiry.', 'consent', { required: true }),
    ],
  },
  appDemo: {
    source: 'CA Mitra – Android Applications',
    category: 'Technology enquiry',
    submit: 'Request My App Demo',
    event: 'technology_demo_submit',
    fields: [
      ...TECHNOLOGY_CONTACT_FIELDS,
      f('employees', 'How many employees work in your firm?', 'radio', {
        required: true,
        options: ['Independent Practitioner', '2–10 Employees', '11–25 Employees', '26–50 Employees', '51–100 Employees', 'Above 100 Employees'],
      }),
      f('appType', 'What type of application do you require?', 'radio', {
        required: true,
        options: ['Basic Professional Android App', 'Firm-Branded Client Application', 'Employee Application', 'Partner Management Application', 'Complete Connected Practice App', 'Custom White-Label Application'],
      }),
      f('interests', 'Which application features are you interested in?', 'checks', {
        required: true,
        options: ['Custom App Branding', 'Client Portal', 'Document Management', 'Assignment Tracking', 'Push Notifications', 'Compliance Calendar', 'Employee Workspace', 'Partner Dashboard', 'Billing & Invoice Access', 'Practice Management CRM', 'Accounting ERP Integration', 'Google Play Publishing Assistance'],
      }),
      f('website', 'Existing website URL (Optional)', 'url', { half: true, placeholder: 'https://' }),
      f('currentSoftware', 'Current software or practice management system (Optional)', 'text', { half: true }),
      f('message', 'Tell us about your application requirements (Optional)', 'textarea', { max: 1000 }),
      f('consent', 'I have read the Privacy Policy and consent to being contacted regarding my mobile application development enquiry.', 'consent', { required: true }),
    ],
  },
  connect: {
    source: 'CA Mitra – Connect',
    category: 'Community interest',
    submit: 'Register My Interest',
    event: 'community_interest_submit',
    fields: [
      f('fullName', 'Full Name', 'text', { required: true, auto: 'name', half: true }),
      f('email', 'Email Address', 'email', { required: true, auto: 'email', half: true }),
      f('phone', 'Mobile Number (optional, never shown publicly)', 'tel', { auto: 'tel', half: true, placeholder: '+91' }),
      f('location', 'City / Country', 'text', { required: true, auto: 'address-level2', half: true }),
      f('category', 'Professional category', 'radio', { required: true, options: ['CA Firm', 'Individual CA', 'Firm Employee', 'Student', 'Article Trainee', 'Accounting Professional', 'Other'] }),
      f('organisation', 'Organisation (optional)', 'text', { auto: 'organization', half: true, placeholder: 'Firm or institution name' }),
      f('qualification', 'Qualification status', 'select', { required: true, half: true, options: ['Chartered Accountant', 'CA Final', 'CA Intermediate', 'CA Foundation / Aspirant', 'Other qualification', 'Not applicable'] }),
      f('interests', 'Areas of interest', 'checks', { required: true, options: ['Taxation', 'Audit', 'Accounting', 'Projects', 'Jobs', 'Articleship', 'Study Groups', 'Technology'] }),
      f('username', 'Preferred community username (optional)', 'text', { auto: 'username', max: 30 }),
      f('privacy', 'I agree to the Privacy Policy and the processing of my details for community registration.', 'consent', { required: true }),
      f('marketing', 'I would like to receive relevant community and launch updates. (Optional)', 'consent'),
    ],
  },
  contact: {
    source: 'CA Mitra – Contact',
    category: 'Enquiry',
    submit: 'Submit Enquiry',
    event: 'contact_submit',
    fields: [
      f('fullName', 'Full Name', 'text', { required: true, auto: 'name', half: true }),
      f('email', 'Email Address', 'email', { required: true, auto: 'email', half: true }),
      f('phone', 'Mobile Number', 'tel', { auto: 'tel', half: true, placeholder: '+91' }),
      f('organisation', 'Organisation / CA Firm', 'text', { auto: 'organization', half: true }),
      f('designation', 'Designation', 'text', { auto: 'organization-title', half: true }),
      f('location', 'City / Country', 'text', { auto: 'address-level2', half: true }),
      f('topic', 'I’m interested in', 'select', {
        required: true,
        placeholder: 'Select your requirement',
        // The first twelve are the Contact Us document's list; the last two keep profile-correction and privacy
        // requests (the /report-profile/ redirect and the privacy summary) routable.
        options: ['CA Network & Firm Listing', 'CA Mitra Connect', 'Practice Management Software', 'Accounting ERP', 'Website & Mobile App Development', 'Digital Growth', 'CA Mitra Academy', 'Events & Conferences', 'Careers & Articleship', 'Business Partnerships', 'Technical Support', 'Other Enquiries', 'Profile Correction', 'Privacy Request'],
      }),
      f('message', 'Your Message', 'textarea', { required: true, max: 2000, placeholder: 'Tell us how we can help you…' }),
      f('consent', 'I agree to the Privacy Policy and consent to being contacted regarding my enquiry.', 'consent', { required: true }),
    ],
  },
  firm: {
    source: 'CA Mitra – List Your Firm',
    category: 'CA firm acquisition',
    submit: 'Submit Registration',
    event: 'firm_registration_submit',
    steps: [
      { title: 'Firm Details', fields: ['firmName', 'contactName', 'email', 'phoneCode', 'phone', 'country', 'state', 'city', 'structure'] },
      { title: 'Professional Details', fields: ['designation', 'established', 'partners', 'employees', 'branches', 'website', 'practice'] },
      { title: 'Your Interests', fields: ['interests'] },
      { title: 'Review', fields: ['privacy', 'marketing'] },
    ],
    fields: [
      f('firmName', 'CA Firm Name', 'text', { required: true, auto: 'organization' }),
      f('contactName', 'Authorised Contact Name', 'text', { required: true, auto: 'name', half: true }),
      f('email', 'Business Email', 'email', { required: true, auto: 'email', half: true }),
      f('phoneCode', 'Country code', 'select', { required: true, options: PHONE_CODES, initial: '+91', code: true }),
      f('phone', 'Contact Number', 'tel', { required: true, auto: 'tel-national' }),
      f('country', 'Country', 'select', { required: true, options: COUNTRIES, initial: 'India', third: true }),
      f('state', 'State', 'text', { required: true, auto: 'address-level1', list: 'states', third: true }),
      f('city', 'City', 'text', { required: true, auto: 'address-level2', third: true }),
      f('structure', 'Firm Structure', 'radio', { required: true, options: FIRM_STRUCTURES }),
      f('designation', 'Your Professional Designation', 'text', { required: true, auto: 'organization-title', half: true, placeholder: 'e.g. Managing Partner' }),
      f('established', 'Year of Establishment', 'year', { half: true, min: 1900 }),
      f('partners', 'Number of Partners', 'count', { third: true, max: 5000 }),
      f('employees', 'Number of Employees', 'count', { third: true, max: 100000 }),
      f('branches', 'Number of Branches', 'count', { third: true, max: 1000 }),
      f('website', 'Existing Website', 'url', { placeholder: 'https://' }),
      f('practice', 'Areas of practice (optional, subject to review)', 'checks', { options: PRACTICE_OPTIONS }),
      f('interests', 'What would you like to explore?', 'checks', { options: ['CA Firm Listing', 'Professional Networking', 'Firm-to-Firm Collaboration', 'CRM & Accounting ERP', 'Website Development', 'Android Application', 'Digital Transformation', 'Recruitment & Articleship', 'Events & Conferences', 'AI & Automation'] }),
      f('privacy', 'I have read the Privacy Policy and agree that CA Mitra may use these details to review my firm’s registration and contact me about it.', 'consent', { required: true }),
      f('marketing', 'I would also like to receive updates about CA Mitra events, technology and network launches. (Optional)', 'consent'),
    ],
  },
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const NEED = { select: 'Please choose an option', radio: 'Please choose an option', checks: 'Choose at least one option', consent: 'Please confirm to continue' }

export const fieldOf = (form, name) => FORMS[form].fields.find((x) => x.name === name)

// Returns { clean, errors }. `only` limits the check to some fields (one step of the firm form).
export function validate(form, data = {}, only) {
  const def = FORMS[form]
  const clean = {}
  const errors = {}
  const thisYear = new Date().getFullYear()
  for (const fd of def.fields) {
    if (only && !only.includes(fd.name)) continue
    let v = data?.[fd.name]
    if (fd.type === 'checks') {
      v = Array.isArray(v) ? [...new Set(v.filter((x) => fd.options.includes(x)))] : []
      if (fd.required && !v.length) errors[fd.name] = NEED.checks
      clean[fd.name] = v
      continue
    }
    if (fd.type === 'consent') {
      v = v === true
      if (fd.required && !v) errors[fd.name] = NEED.consent
      clean[fd.name] = v
      continue
    }
    v = v == null ? '' : String(v).trim()
    v = fd.type === 'textarea' ? v.replace(/\r\n?/g, '\n').replace(/\n{3,}/g, '\n\n') : v.replace(/\s+/g, ' ')
    clean[fd.name] = v
    if (!v) {
      if (fd.required) errors[fd.name] = NEED[fd.type] || `Please enter ${fd.label.replace(/\s*\(.*\)$/, '').toLowerCase()}`
      continue
    }
    const max = fd.max && fd.type === 'textarea' ? fd.max : fd.type === 'textarea' ? 1000 : 120
    if (v.length > max) { errors[fd.name] = `Please keep this under ${max} characters`; continue }
    if ((fd.type === 'select' || fd.type === 'radio') && !fd.options.includes(v)) errors[fd.name] = NEED.select
    if (fd.type === 'email' && !EMAIL.test(v)) errors[fd.name] = 'Please enter a valid email address'
    if (fd.type === 'tel') {
      const digits = v.replace(/\D/g, '')
      if (!/^[+\d\s()-]+$/.test(v) || digits.length < 6 || digits.length > 15) errors[fd.name] = 'Please enter a valid phone number'
    }
    if (fd.type === 'url') {
      try {
        const u = new URL(/^https?:\/\//i.test(v) ? v : `https://${v}`)
        if (!u.hostname.includes('.')) throw new Error('host')
        clean[fd.name] = u.href
      } catch { errors[fd.name] = 'Please enter a valid website address' }
    }
    if (fd.type === 'year') {
      const n = Number(v)
      if (!Number.isInteger(n) || n < (fd.min || 1900) || n > thisYear) errors[fd.name] = `Enter a year between ${fd.min || 1900} and ${thisYear}`
    }
    if (fd.type === 'count') {
      const n = Number(v)
      if (!Number.isInteger(n) || n < 0 || n > (fd.max || 100000)) errors[fd.name] = 'Enter a whole number'
    }
  }
  return { clean, errors }
}

export function initialValues(form) {
  const out = {}
  for (const fd of FORMS[form].fields) out[fd.name] = fd.type === 'checks' ? [] : fd.type === 'consent' ? false : fd.initial || ''
  return out
}
