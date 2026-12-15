// Website development for CA firms, from the Website Development content document, edited down to the
// master design direction's 700–1,000 words. Design concepts are illustrative, not client projects.
// Packages and timelines are proposed in the document and still need the client's approval before launch.
import JsonLd from '@/components/JsonLd'
import LazyForm from '@/components/forms/LazyForm'
import { DeviceTrio, SiteConcept } from '@/components/art'
import { Flow, Packages, Timeline } from '@/components/blocks'
import { Actions, Btn, Cards, Chips, Faq, FinalCta, Head, Note, PageHero, Section, Split, Status, Steps } from '@/components/ui'
import { BRAND } from '@/lib/site'
import { graph, pageMeta, webPage } from '@/lib/seo'

const PATH = '/technology/website-development/'
const TITLE = 'CA Firm Website Design & Development | CA Mitra'
const DESC = 'Professional CA firm website development by CA Mitra. Explore custom designs, mobile-responsive websites, SEO-ready architecture and client portal integration.'
const CRUMBS = [
  { name: 'Home', href: '/' },
  { name: 'Technology', href: '/technology/' },
  { name: 'Website Development', href: PATH },
]
export const metadata = pageMeta({ title: TITLE, description: DESC, path: PATH })

const CONCEPTS = [
  ['corporate', 'Corporate & Institutional', 'Expertise. Integrity. Perspective.', 'A refined design for established firms, multi-partner practices and advisory organisations.'],
  ['independent', 'Independent & Professional', 'Clarity in Finance. Confidence in Perspective.', 'A clean, personal design centred on the individual Chartered Accountant’s profile and practice.'],
  ['modern', 'Modern & Technology-Enabled', 'Professional Knowledge. Connected Technology.', 'A contemporary concept for firms exploring client portals and a connected digital experience.'],
]

const FEATURES = [
  'Custom Website Design', 'Firm Branding', 'Partner Profiles', 'Practice Area Pages', 'Office Information',
  'Knowledge Resources', 'Content Management', 'Client Portal Options', 'Domain & Business Email', 'Website Security', 'Website Maintenance',
]

const VISIBILITY = ['Mobile Responsive', 'Search-Friendly Architecture', 'Page Titles & Metadata', 'Structured Data', 'Local Discoverability', 'Performance Optimisation', 'Accessible Design', 'Website Analytics']

const CONNECTED = [
  ['MonitorSmartphone', 'Your Professional Website', 'Independent digital identity'],
  ['Lock', 'Authorised Client Portal', 'Controlled client access, document uploads and invoice access'],
  ['LayoutDashboard', 'Practice Management CRM', 'Clients, assignments, documents and workflows'],
]

const RESPONSIBLE = [
  ['BadgeCheck', 'Accurate, Firm-Approved Content', 'Every profile and service description is reviewed by the professionals concerned before publication.'],
  ['Scale', 'Ethics-Conscious Communication', 'Factual information instead of exaggerated claims, inappropriate advertising or solicitation.'],
  ['ShieldCheck', 'HTTPS, Backups & Access Control', 'Encrypted connections, recovery procedures and administrative access limited to authorised users.'],
]

const PACKAGES = [
  ['Professional Essentials', 'For independent Chartered Accountants.', 'Request pricing',
    ['Professional website design', 'Mobile-responsive layout', 'Professional profile', 'Essential information pages', 'Basic technical SEO', 'Domain & hosting assistance'],
    'Explore Essentials'],
  ['Professional Business', 'For growing CA firms and multi-partner practices.', 'Request pricing',
    ['Custom website design', 'Partner & team profiles', 'Practice area pages', 'Content management system', 'Knowledge resource section', 'Analytics & maintenance options'],
    'Explore Professional Business'],
  ['Connected Digital Practice', 'For technology-enabled professional firms.', 'Custom quotation',
    ['Advanced custom website', 'Multi-office information architecture', 'Client portal integration options', 'CRM & accounting ERP integration options', 'Branded Android application options'],
    'Discuss Enterprise Requirements'],
]

const PROCESS = [
  ['Discovery & Requirements', 'Understand your practice, identity and content.'],
  ['Website Planning', 'Define structure, design direction and functionality.'],
  ['UI/UX Design', 'Prepare visual concepts for your firm.'],
  ['Website Development', 'Build responsive pages and agreed features.'],
  ['Content Review & Approval', 'Check facts, profiles and ethical requirements.'],
  ['Testing & Launch', 'Test functionality and responsiveness before publication.'],
  ['Maintenance & Support', 'Agreed updates and technical assistance.'],
]

const TIMELINES = [
  ['Independent professional website', '2–3 weeks'],
  ['Multi-page CA firm website', '3–5 weeks'],
  ['Custom corporate website', '4–8 weeks'],
  ['Website with advanced integrations', 'Based on project scope'],
]

const FAQS = [
  ['How much does a CA firm website cost in India?', 'It depends on the number of pages, custom design, content, hosting and additional functionality. We provide a project-specific quotation after understanding your requirements.'],
  ['Can Chartered Accountants have their own professional website?', 'Yes, subject to applicable professional conduct and communication requirements. Website information and functionality should be reviewed before publication.'],
  ['How long does it take to develop a Chartered Accountant website?', 'A basic professional website may take about two to three weeks. Custom websites with additional features can take several weeks or longer, depending on the agreed scope.'],
  ['Will my website appear on Google?', 'Our websites include technical SEO foundations that support discoverability. Actual indexing, visibility and rankings depend on many factors and cannot be guaranteed.'],
  ['What is the difference between a template and a custom website?', 'CA firm website templates can suit simpler requirements. Custom development gives a firm-specific design, practice-specific page structure and more room for integrations such as a client portal.'],
  ['Will I own my website and domain?', 'Domain registration, website ownership, intellectual property, hosting access and maintenance responsibilities are defined in your development agreement.'],
  ['Can CA Mitra redesign my existing website?', 'Yes. We evaluate your current content, design, performance and functionality before recommending a redesign and migration approach.'],
  ['Do you develop websites for CA firms outside Bangalore?', 'Yes. Our services are intended for firms across India, with remote consultations and project delivery available.'],
]

export default function WebsiteDevelopment() {
  return (
    <>
      <JsonLd data={graph(webPage({ path: PATH, name: TITLE, description: DESC, crumbs: CRUMBS }))} />

      <PageHero
        crumbs={CRUMBS}
        eyebrow="CA firm website development"
        title="Professional Website Development for CA Firms."
        lead="Your CA firm website is a digital identity that reflects your expertise. We combine custom design, responsive technology and connected digital infrastructure, built around your independence, confidentiality and professional requirements."
        actions={<><Btn href="#enquiry" event="software_demo_click" eventParams={{ placement: 'website_hero' }}>Discuss Your Website</Btn><Btn href="#designs" variant="outline" arrow={false}>Explore Website Designs</Btn></>}
        foot={<><Status kind="live">Available</Status><span>{BRAND.tagline}</span></>}
        art={<SiteConcept variant="corporate" title="Expertise. Integrity. Perspective." caption="Illustrative design concept, not a client project." />}
      >
        <Chips className="practice-hero-chips" items={['Custom Website Design', 'Mobile-First Development', 'Independent Firm Branding', 'Ethics-Conscious Content']} />
      </PageHero>

      <Section id="designs">
        <Head eyebrow="Website design concepts" title="Different Practices. Distinct Digital Identities." lead="Rather than a generic business template, each Chartered Accountant website is designed around the firm’s professional personality, structure and long-term requirements." />
        <div className="concepts">
          {CONCEPTS.map(([variant, name, line, text]) => (
            <article key={variant} className="concept-card rv">
              <SiteConcept variant={variant} title={line} />
              <div>
                <h3 className="h3">{name}</h3>
                <p>{text}</p>
              </div>
            </article>
          ))}
        </div>
        <Note>Illustrative design concepts, not completed client projects.</Note>
      </Section>

      <Section id="features" tone="mist">
        <Head eyebrow="Complete website features" title="Built for Modern Chartered Accountancy Practices." lead="Your firm’s colours, typography, profiles and approved areas of practice, from accounting and audit to direct and indirect taxation, presented under your own domain." />
        <Chips items={FEATURES} />
        <Note>Features are selected according to your requirements, approved content and agreed scope.</Note>
      </Section>

      <Section id="visibility">
        <Split media={<DeviceTrio />}>
          <Head eyebrow="Responsive, fast and search-friendly" title="A Consistent Experience on Every Device." lead="Responsive layouts, readable typography and technical SEO help visitors and search engines find accurate information about your firm." />
          <Chips items={VISIBILITY} />
          <Note>We prioritise factual discoverability over guaranteed rankings or exaggerated claims.</Note>
        </Split>
      </Section>

      <Section id="connected" tone="night">
        <Head eyebrow="Client portal and CRM integration" title="From Digital Identity to Practice Management." lead="Your website can become the entry point to CA Mitra’s wider ecosystem, connecting with practice management software and, as it becomes available, accounting ERP." />
        <div style={{ marginBottom: 28 }}><Status kind="dev">Integration options · subject to production readiness</Status></div>
        <Flow label="Website to practice management" items={CONNECTED} />
        <Note>Client portals need suitable authentication and permissions. Financial records stay separate from public website content.</Note>
        <Actions><Btn href="/technology/ca-practice-management-software/" variant="outline" className="practice-wrap-button">Explore CA Practice Management Software</Btn></Actions>
      </Section>

      <Section id="responsible">
        <Head eyebrow="Professional ethics and security" title="Responsible Website Development for Chartered Accountants." />
        <Cards variant="flat" items={RESPONSIBLE} />
        <Note>Content must be reviewed against applicable ICAI conduct and advertising requirements before publication. CA Mitra is an independent initiative by Arquette Digital and is not affiliated with or approved by ICAI. No website can be guaranteed free from security risks.</Note>
      </Section>

      <Section id="pricing" tone="mist">
        <Head eyebrow="Packages and pricing" title="What Does a CA Firm Website Cost?" lead="Costs depend on the number of pages, design, content preparation, functionality and integrations." />
        <Packages items={PACKAGES} />
        <Note>Development, domain renewal, hosting, licences and maintenance are set out separately in your project quotation.</Note>
      </Section>

      <Section id="process" className="practice-process">
        <Head eyebrow="Development process and timeline" title="How Our Website Development Process Works." />
        <Steps label="Website development process" items={PROCESS} />
        <div style={{ marginTop: 40, maxWidth: 720 }}>
          <Timeline caption="Indicative website development timelines" head={['Website type', 'Indicative timeline']} rows={TIMELINES} />
          <Note>Indicative ranges, subject to content availability, design approvals and integration readiness.</Note>
        </div>
      </Section>

      <Section id="enquiry" tone="mist">
        <div className="practice-demo">
          <div>
            <Head eyebrow="Website development enquiry" title="Your Expertise Deserves the Right Digital Identity." lead="Tell us about your firm and website requirements. We’ll share suitable design concepts, functionality and development options." />
            <Note>Developed by Arquette Digital in Bangalore, for Chartered Accountants across India.</Note>
          </div>
          <div className="form-card rv">
            <LazyForm form="websiteDemo" footnote="Explore design concepts, development requirements and commercial terms before making a decision." />
          </div>
        </div>
      </Section>

      <Faq items={FAQS} />

      <FinalCta
        eyebrow="Designed around your practice"
        title="Build a Website That Reflects the Professional You Are."
        text="Bring your firm’s identity, expertise and digital infrastructure together."
        actions={<><Btn href="#enquiry" event="software_demo_click" eventParams={{ placement: 'website_final' }}>Request a Website Demo</Btn><Btn href="/contact/?topic=website" variant="outline">Talk to Our Technology Team</Btn></>}
        note="CA Mitra · An initiative by Arquette Digital · www.camitra.in"
      />
    </>
  )
}
