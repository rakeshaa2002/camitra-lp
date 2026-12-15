// Contact Us, from the Contact Us content document (five sections, one unified enquiry form).
// ?topic= preselects the subject: redirects such as /request-a-demo/ and /report-profile/ and other pages use it.
import Icon from '@/components/Icon'
import JsonLd from '@/components/JsonLd'
import InterestForm from '@/components/forms/InterestForm'
import { Btn, Cards, FinalCta, Head, Note, PageHero, Section } from '@/components/ui'
import { FORMS } from '@/lib/forms'
import { CONTACT, CONTACT_EMAILS_LIVE } from '@/lib/site'
import { pageMeta, graph, webPage } from '@/lib/seo'

const PATH = '/contact/'
const TITLE = 'Contact CA Mitra – Enquiries, Support & Partnerships'
const DESC = 'Contact CA Mitra for professional networking, accounting software, CA education, recruitment, technical support and business partnerships.'
const CRUMBS = [{ name: 'Home', href: '/' }, { name: 'Contact', href: PATH }]
export const metadata = pageMeta({ title: TITLE, description: DESC, path: PATH })

const TOPICS = {
  membership: 'CA Network & Firm Listing', listing: 'CA Network & Firm Listing', collaboration: 'CA Network & Firm Listing',
  connect: 'CA Mitra Connect', demo: 'Practice Management Software', erp: 'Accounting ERP',
  website: 'Website & Mobile App Development', app: 'Website & Mobile App Development', digital: 'Digital Growth',
  academy: 'CA Mitra Academy', events: 'Events & Conferences', careers: 'Careers & Articleship',
  partnership: 'Business Partnerships', support: 'Technical Support', profile: 'Profile Correction', privacy: 'Privacy Request',
}
const OPTIONS = FORMS.contact.fields.find((f) => f.name === 'topic').options

const HELP = [
  ['Users', 'Community & Networking', 'Connect with the accounting community and explore professional collaboration.', { href: '/connect/', cta: 'Join the Community' }],
  ['LayoutDashboard', 'Technology & Software', 'Discuss software, digital solutions and technology for your CA firm.', { href: '/technology/#enquiry', cta: 'Request a Demo' }],
  ['GraduationCap', 'Education & Careers', 'Explore CA courses, articleship and career development opportunities.', { href: '/careers/', cta: 'Explore Opportunities' }],
  ['Handshake', 'Business Partnerships', 'Explore meaningful collaborations and professional partnerships.', { href: '/partner-with-us/', cta: 'Partner With Us' }],
]

export default async function Contact({ searchParams }) {
  const key = String((await searchParams)?.topic || '').toLowerCase()
  const topic = TOPICS[key] && OPTIONS.includes(TOPICS[key]) ? TOPICS[key] : ''

  return (
    <>
      <JsonLd data={graph(...webPage({ path: PATH, name: TITLE, description: DESC, crumbs: CRUMBS, type: 'ContactPage' }))} />
      <PageHero
        crumbs={CRUMBS}
        eyebrow="Contact us"
        title="Great Connections Begin With a Conversation."
        lead="Whether you’re building your practice, exploring technology, pursuing Chartered Accountancy or looking for professional collaboration, we’re here to connect with you."
        actions={<><Btn href="#contact-form">Get in Touch</Btn><Btn href="/connect/" variant="outline">Join the Community</Btn></>}
      />

      <Section id="contact">
        <div className="contact-grid">
          <div>
            <Head title="Let’s Connect." lead="Have a question, business requirement or partnership idea? Tell us how we can help." />
            <div className="contact-rows">
              <div><Icon name="MapPin" size={20} /><p><span>Our Location</span><br />{CONTACT.location}</p></div>
              {CONTACT_EMAILS_LIVE && CONTACT.emails.map(([icon, label, email]) => (
                <div key={email}><Icon name={icon} size={20} /><p><span>{label}</span><br /><a href={`mailto:${email}`}>{email}</a></p></div>
              ))}
            </div>
            <Note>CA Mitra is an independent initiative by Arquette Digital. It is not affiliated with, or endorsed by, the Institute of Chartered Accountants of India (ICAI).</Note>
          </div>

          <div id="contact-form" className="form-card">
            <h2 className="h3" style={{ marginBottom: 18 }}>Send Us a Message</h2>
            <InterestForm key={topic || 'general'} form="contact" initial={topic ? { topic } : {}} footnote="Fields marked * are required. Please don’t include PAN, Aadhaar or bank details in your message." />
          </div>
        </div>
      </Section>

      <Section id="help" tone="mist">
        <Head eyebrow="How can we help?" title="Find the Right Place to Start." />
        <Cards cols={4} variant="flat" items={HELP} />
      </Section>

      <Section id="presence">
        <Head eyebrow="Our presence" title="Built in Bangalore. Connected Beyond Borders." lead="A digital-first professional ecosystem with a vision to connect Chartered Accountants, firms and accounting professionals across India and beyond. An initiative by Arquette Digital." />
      </Section>

      <FinalCta
        eyebrow="Your profession. Your community. Your opportunities."
        title="Let’s Build the Future of the Profession Together."
        actions={<Btn href="/connect/">Join CA Mitra — Free</Btn>}
      />
    </>
  )
}
