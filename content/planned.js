// Pages the navigation and footer link to whose full content has not been supplied yet.
// Each one says plainly what is available and what is planned, uses only copy from the approved content
// documents, and is kept out of search results (noindex, not in the sitemap) until its own page is written.
import { TECHNOLOGY_DETAIL_PAGES } from './technology'

export const PLANNED = {
  ...TECHNOLOGY_DETAIL_PAGES,
  '/digital-growth/': {
    eyebrow: 'Reimagining professional presence',
    title: 'Build a Practice Ready for Tomorrow.',
    metaTitle: 'Digital Growth for CA Firms – Websites, Apps & Branding | CA Mitra',
    status: ['Available through Arquette Digital', 'live'],
    intro: [
      'Your professional identity should reflect the knowledge, experience and values that define your firm. Powered by Arquette Digital, our digital transformation solutions help CA firms establish a consistent professional presence across digital platforms.',
      'We focus on creating digital experiences that make information accessible, improve professional discoverability and strengthen communication while respecting the ethical responsibilities of the profession.',
    ],
    list: { title: 'Solutions', items: ['Custom Website Development', 'Android Applications', 'Search Engine Optimisation', 'LinkedIn Management', 'Professional Branding', 'Digital Communication'] },
    ctas: [['Discuss Your Requirements', '/contact/?topic=digital'], ['Explore the CA Network', '/ca-network/']],
  },
  '/academy/': {
    eyebrow: 'Knowledge without boundaries',
    title: 'Shaping the Next Generation of Professionals.',
    metaTitle: 'CA Mitra Academy – CA Foundation, Intermediate & Final | CA Mitra',
    status: ['Planned', 'planned'],
    intro: [
      'The journey to becoming a Chartered Accountant demands dedication, discipline and consistent learning. CA Mitra Academy is envisioned as a learning ecosystem that supports students throughout their academic journey while creating opportunities for qualified professionals to develop new skills.',
      'Our planned educational programmes include online and offline classes, subject-specific learning, practical training and professional development.',
    ],
    cards: [['GraduationCap', 'CA Foundation', 'Build the foundation for your professional journey.'], ['BookOpen', 'CA Intermediate', 'Strengthen your knowledge and technical understanding.'], ['Award', 'CA Final', 'Prepare for your next professional milestone.']],
    list: { title: 'Additional programmes', items: ['Online CA classes', 'Offline coaching', 'Mock examinations', 'Practical accounting', 'Taxation', 'Technology', 'Professional development'] },
    ctas: [['Register Your Interest', '/ca-network/join/'], ['Contact Us', '/contact/?topic=academy']],
  },
  '/events/': {
    eyebrow: 'Experiences that connect',
    title: 'Where Professionals Meet. Where Ideas Evolve.',
    metaTitle: 'CA Conferences, Meetups & Events | CA Mitra',
    status: ['Planned', 'planned'],
    intro: [
      'Some of the most valuable professional opportunities begin with a conversation. Through conferences, meetups, workshops and seminars, CA Mitra aims to bring Chartered Accountants, educators, industry leaders and emerging professionals into shared spaces for meaningful discussions.',
      'From regional networking meetups to larger national conferences and international collaborations, our vision is to create experiences that contribute to the profession’s continued development.',
    ],
    cards: [['Presentation', 'Industry Conferences', 'National conversations on the future of the profession.'], ['Users', 'Professional Meetups', 'Regional networking among practitioners.'], ['Lightbulb', 'Workshops & Seminars', 'Practical learning and professional development.'], ['Video', 'Webinars & Expert Sessions', 'Online discussions on relevant developments.']],
    ctas: [['Become an Event Partner', '/contact/?topic=events'], ['Join the Network', '/ca-network/join/']],
  },
  '/careers/': {
    eyebrow: 'People. Potential. Possibilities.',
    title: 'Connecting Talent with Opportunity.',
    metaTitle: 'CA Jobs, Articleship & Recruitment | CA Mitra',
    status: ['Planned', 'planned'],
    intro: [
      'Behind every successful practice is a team of capable professionals. CA Mitra aims to simplify the way firms discover talent and professionals explore career opportunities.',
      'Our dedicated CA job portal is planned to bring together articleship opportunities, qualified CA jobs, accounting roles and recruitment solutions within a profession-focused platform.',
    ],
    cards: [['UserRound', 'For Professionals', 'Explore career opportunities and articleship positions.'], ['Building2', 'For CA Firms', 'Discover accounting talent and build your professional team.']],
    ctas: [['Register Your Interest', '/ca-network/join/'], ['Recruitment Enquiry', '/contact/?topic=careers']],
  },
  '/resources/': {
    eyebrow: 'Insights that matter',
    title: 'Stay Informed. Stay Connected.',
    metaTitle: 'Insights & Knowledge Centre for Chartered Accountants | CA Mitra',
    status: ['First articles in preparation', 'soon'],
    intro: ['Explore perspectives, professional insights and developments shaping the future of Chartered Accountancy. From practice management and emerging technology to professional education and industry developments, our knowledge centre is designed to encourage continuous learning.'],
    crumb: 'Insights',
    cards: [['Cpu', 'The Future of AI in Chartered Accountancy', 'Technology', { status: ['In preparation', 'soon'] }], ['Workflow', 'How Technology Is Transforming CA Firm Operations', 'Practice management', { status: ['In preparation', 'soon'] }], ['Handshake', 'Building Meaningful Professional Connections', 'Professional growth', { status: ['In preparation', 'soon'] }]],
    ctas: [['Join the Network', '/ca-network/join/'], ['Explore the CA Network', '/ca-network/']],
  },
  '/sign-in/': {
    eyebrow: 'Member access',
    title: 'Member Sign-In Opens with the Network.',
    metaTitle: 'Sign In | CA Mitra',
    status: ['Opens at launch', 'soon'],
    intro: ['Member accounts, professional profiles and firm management will open as the CA Mitra network launches. Register your interest now and our team will contact you with the next steps in your onboarding journey.'],
    ctas: [['Join the Network', '/ca-network/join/'], ['List Your Firm', '/ca-network/list-your-firm/']],
  },
  '/privacy-policy/': {
    eyebrow: 'Legal',
    title: 'Privacy Policy',
    status: ['Being prepared', 'soon'],
    intro: ['The full privacy policy will be published before registrations are processed. Until then, this summary explains how the details you share through our forms are handled.'],
    blocks: [
      { title: 'What we collect', text: 'The details you type into a registration or contact form: your name, professional and firm details, contact details, location and the interests you select. Professional registration numbers and documents are not collected on this website; they are requested later through a secure verification process.' },
      { title: 'Why we use it', text: 'To review your registration, contact you about it and, where you agree, about relevant CA Mitra offerings. Marketing messages are sent only if you tick the separate marketing consent box.' },
      { title: 'What we never do', text: 'We do not send names, email addresses, phone numbers or registration numbers to analytics tools, and we do not publish anything about you or your firm without review and your authorisation.' },
    ],
    ctas: [['Contact Us', '/contact/?topic=privacy']],
  },
  '/terms-of-use/': {
    eyebrow: 'Legal', title: 'Terms of Use', status: ['Being prepared', 'soon'],
    intro: ['The terms of use for the CA Mitra website and network will be published here before the network launches.'],
    ctas: [['Contact Us', '/contact/']],
  },
  '/disclaimer/': {
    eyebrow: 'Legal', title: 'Disclaimer', status: ['Summary', 'soon'],
    intro: ['CA Mitra is an independent technology and professional networking initiative by Arquette Digital. It is not a Chartered Accountancy firm and is not an official platform of, or affiliated with, the Institute of Chartered Accountants of India (ICAI).'],
    blocks: [
      { title: 'Professional services', text: 'Accounting, taxation, audit and other professional services remain the responsibility of independently engaged, appropriately qualified professionals. CA Mitra does not set professional fees or guarantee the availability of any service.' },
      { title: 'Directory and verification', text: 'Verification indicates that specified information has been checked. It is not an endorsement, a recommendation or a guarantee of service quality. A directory profile is not a promise of new clients, assignments or financial results.' },
      { title: 'Planned features', text: 'Capabilities described as planned or under development are not yet available and may change before launch.' },
    ],
    ctas: [['Contact Us', '/contact/']],
  },
  '/cookie-policy/': {
    eyebrow: 'Legal', title: 'Cookie Policy', status: ['Being prepared', 'soon'],
    intro: ['This website does not set advertising cookies. If analytics are enabled, they record anonymous page and form-step events only. The full cookie policy will be published here before launch.'],
    ctas: [['Contact Us', '/contact/']],
  },
  '/listing-policy/': {
    eyebrow: 'Legal', title: 'Listing Policy', status: ['Being prepared', 'soon'],
    intro: ['Firm and professional profiles will be published only after professional verification, profile review and applicable professional ethics checks. The full listing policy will be published before the directory opens.'],
    blocks: [
      { title: 'What profiles will not include', text: 'Paid rankings, popularity scores, star ratings, testimonials, client names, “best firm” claims, discounts or guaranteed outcomes.' },
      { title: 'Keeping information accurate', text: 'Authorised firm representatives will be able to request updates, and anyone will be able to report information they believe is inaccurate.' },
    ],
    ctas: [['List Your Firm', '/ca-network/list-your-firm/'], ['Report Incorrect Information', '/contact/?topic=profile']],
  },
  '/verification-policy/': {
    eyebrow: 'Legal', title: 'Verification Policy', status: ['Being prepared', 'soon'],
    intro: ['Our proposed verification framework is designed to establish the identity of participating CA firms and professionals and encourage the publication of reliable professional information.'],
    blocks: [
      { title: 'What is checked', text: 'Applicable professional registration details, firm identity, the authorised representative and the office information approved for publication. Each profile shows which of these were checked and when.' },
      { title: 'What verification means', text: 'Verification indicates that specified information has been checked. It does not constitute a recommendation, professional endorsement or guarantee regarding the firm’s services. Credentials can also be checked independently through appropriate official channels.' },
    ],
    ctas: [['List Your Firm', '/ca-network/list-your-firm/']],
  },
}
