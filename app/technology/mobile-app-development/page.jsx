// Branded Android applications for CA firms, from the Android Applications content document, edited down to the
// master design direction's 500–800 words. App screens are illustrative concepts, not production screenshots.
// Packages and timelines are proposed in the document and still need the client's approval before launch.
import Icon from '@/components/Icon'
import JsonLd from '@/components/JsonLd'
import LazyForm from '@/components/forms/LazyForm'
import { PhoneTrio } from '@/components/art'
import { Flow, Packages, Timeline } from '@/components/blocks'
import { Actions, Btn, Cards, Chips, Faq, FinalCta, Head, Note, PageHero, Section, Split, Status } from '@/components/ui'
import { BRAND } from '@/lib/site'
import { graph, pageMeta, webPage } from '@/lib/seo'

const PATH = '/technology/mobile-app-development/'
const TITLE = 'App for Chartered Accountants | CA Mitra'
const DESC = 'Custom Android app development for CA firms. Explore white-label mobile apps, client portals, document sharing and practice management integrations.'
const CRUMBS = [
  { name: 'Home', href: '/' },
  { name: 'Technology', href: '/technology/' },
  { name: 'Android Applications', href: PATH },
]
export const metadata = pageMeta({ title: TITLE, description: DESC, path: PATH })

const WORKSPACES = [
  ['UserRound', 'Client Application', 'A dedicated workspace for existing clients: documents, requests, assignment status and invoices.'],
  ['Users', 'Employee Application', 'Assigned tasks, internal deadlines, document requests and review submissions for your team.'],
  ['Building2', 'Partner Dashboard', 'Workload, active assignments, pending reviews and billing for authorised firm leadership.'],
]

const FEATURES = ['Client Dashboard', 'Business Entities', 'Document Uploads', 'Assignment Status', 'Compliance Calendar', 'Push Notifications', 'Client Communication', 'Invoice Access', 'Role-Based Access', 'White-Label Branding']

const STAGES = ['Assignment Created', 'Documents Requested', 'Documents Received', 'Preparation Completed', 'Professional Review', 'Final Authorisation', 'Assignment Completed']
const NOW = 4

const NOTIFICATIONS = [
  ['FileText', 'Document Request', 'Additional documents have been requested for your assignment.'],
  ['CalendarClock', 'Upcoming Reminder', 'Please review your scheduled document submission.'],
  ['Receipt', 'Invoice Available', 'A professional fee invoice is available in your workspace.'],
]

const CONNECTED = [
  ['Smartphone', 'Your Android App', 'Clients · Employees · Partners'],
  ['LayoutDashboard', 'Practice Management CRM', 'Assignments · Documents · Reviews'],
  ['Network', 'Connected CA Firm Workspace', 'Website · CRM · ERP · Android application'],
]

const SECURITY = [
  ['KeyRound', 'Authorised Authentication', 'Appropriate login and account verification.'],
  ['UserCog', 'Role-Based Access', 'Information access according to each user’s responsibilities.'],
  ['FolderLock', 'Client & Entity Separation', 'Access limited to authorised clients and business entities.'],
  ['Lock', 'Data Protection', 'Encryption and information protection controls.'],
  ['ShieldCheck', 'Backup & Security Maintenance', 'Recovery arrangements and timely fixes to identified vulnerabilities.'],
  ['Store', 'Google Play Publishing', 'Listing, privacy and data safety information, testing and submission.'],
]

const PACKAGES = [
  ['Professional Essentials', 'For independent Chartered Accountants and small practices.', 'Request pricing',
    ['Firm-branded Android application', 'Firm and practice area information', 'Website connectivity', 'Basic notification options', 'Publishing assistance'],
    'Explore Essentials'],
  ['Connected Client Application', 'For growing CA firms and accounting practices.', 'Request pricing',
    ['Custom white-label Android app', 'Authorised client login', 'Client dashboard', 'Document upload & management', 'Assignment updates & notifications', 'Approved invoice access'],
    'Explore Client Application'],
  ['Enterprise Connected Practice', 'For established and multi-partner CA firms.', 'Custom quotation',
    ['Client & employee workspaces', 'Partner management dashboard', 'Practice management CRM integration', 'Accounting ERP integration', 'Advanced role-based permissions', 'Dedicated technical support options'],
    'Discuss Enterprise Requirements'],
]

const TIMELINES = [
  ['Basic professional Android app', '3–5 weeks'],
  ['Custom client portal application', '6–10 weeks'],
  ['CRM-integrated mobile application', '8–12 weeks or longer'],
  ['Enterprise application with ERP integration', 'Based on project scope'],
]

const FAQS = [
  ['Can a CA firm have its own branded Android application?', 'Yes. A firm can have a custom app under its own professional identity, subject to applicable professional conduct, data protection and publishing requirements.'],
  ['How much does an app for Chartered Accountants cost?', 'It depends on features, design, user roles, backend and integrations. You receive a project-specific quotation after an assessment.'],
  ['What is a white-label mobile app?', 'Software carrying your firm’s name, logo, colours, app icon and workflows instead of the developer’s brand.'],
  ['Will my application be available on the Google Play Store?', 'Publishing assistance can be included; publication depends on Google Play’s policies and review.'],
  ['Do you develop apps for CA firms outside Bangalore?', 'Yes. Our services are intended for firms across India, with remote consultations, development and support.'],
]

function StatusTracker() {
  return (
    <figure className="tracker">
      <figcaption>Illustrative GST compliance assignment · Client Entity A</figcaption>
      <ol>
        {STAGES.map((stage, i) => (
          <li key={stage} className={i < NOW ? 'done' : i === NOW ? 'now' : undefined}>
            {stage}{i === NOW && <span><Status kind="soon">Under review</Status></span>}
          </li>
        ))}
      </ol>
    </figure>
  )
}

export default function MobileAppDevelopment() {
  return (
    <>
      <JsonLd data={graph(webPage({ path: PATH, name: TITLE, description: DESC, crumbs: CRUMBS }))} />

      <PageHero
        crumbs={CRUMBS}
        eyebrow="Custom mobile applications · White-label technology"
        title="Branded Mobile Applications for CA Practices."
        lead="Custom app development for Chartered Accountants: your own Android application connecting clients, documents, assignments and communication under your firm’s brand."
        actions={<><Btn href="#enquiry" event="software_demo_click" eventParams={{ placement: 'app_hero' }}>Discuss Your App</Btn><Btn href="#features" variant="outline" arrow={false}>Explore App Features</Btn></>}
        foot={<><Status kind="live">Custom development available</Status><span>{BRAND.tagline}</span></>}
        art={<PhoneTrio fan />}
      >
        <Chips className="practice-hero-chips" items={['Independent App Branding', 'Custom Android Development', 'Connected Professional Workflows', 'Controlled Client Access']} />
      </PageHero>

      <Section id="features">
        <Head eyebrow="One application, three workspaces" title="Designed Around Every Part of Your Practice." lead="Unlike generic accounting apps, a Chartered Accountant app is built around your identity, workflows and clients." />
        <Cards variant="flat" items={WORKSPACES} />
        <div style={{ marginTop: 32 }}><Chips items={FEATURES} /></div>
        <Note>Modules are selected according to your requirements, technical readiness and agreed scope.</Note>
      </Section>

      <Section id="client-experience" tone="mist">
        <Split media={<StatusTracker />}>
          <Head eyebrow="Client portal app" title="Professional Updates Without Repeated Follow-Ups." lead="One place for clients to upload documents, follow approved updates, see important dates and access invoices." />
          <ul className="notes-list" aria-label="Illustrative application notifications">
            {NOTIFICATIONS.map(([icon, title, text]) => (
              <li key={title}><span className="ic"><Icon name={icon} size={18} /></span><div><strong>{title}</strong><p>{text}</p></div></li>
            ))}
          </ul>
          <Note>Working papers and internal reviews stay restricted to authorised professionals.</Note>
        </Split>
      </Section>

      <Section id="white-label" tone="night">
        <Head eyebrow="White-label mobile app development" title="Your Clients Should See Your Brand. Not Ours." />
        <Chips items={['Your App Name', 'Your Firm Logo', 'Your Brand Colours', 'Your App Icon', 'Your Client Workspace', 'Your User Permissions']} />
        <Note>Branding, software ownership, publishing rights and customisation are defined in the development agreement.</Note>
      </Section>

      <Section id="connected">
        <Head eyebrow="CRM, ERP and website connectivity" title="Your Mobile App, Connected to Your Professional Workspace." lead="Connect your app with practice management software, your CA firm website and, when available, accounting ERP." />
        <div style={{ marginBottom: 28 }}><Status kind="dev">Integration options · subject to production readiness</Status></div>
        <Flow label="Android app to connected workspace" items={CONNECTED} />
        <Actions>
          <Btn href="/technology/ca-practice-management-software/" variant="outline" className="practice-wrap-button">Explore CA Practice Management Software</Btn>
          <Btn href="/technology/website-development/" variant="outline" className="practice-wrap-button">Explore Website Development</Btn>
        </Actions>
      </Section>

      <Section id="security" tone="mist">
        <Head eyebrow="Security and publishing" title="Protect the Information Your Clients Trust You With." />
        <Cards variant="flat" items={SECURITY} />
        <Note>Security controls are tested and validated before confidential client information enters a production app.</Note>
      </Section>

      <Section id="pricing">
        <Head eyebrow="Packages and timelines" title="What Does Mobile App Development Cost in India?" lead="Cost depends on features, design complexity, backend infrastructure, integrations and maintenance." />
        <Packages items={PACKAGES} />
        <div style={{ marginTop: 40, maxWidth: 720 }}>
          <Timeline caption="Indicative app development timelines" head={['Application type', 'Indicative timeline']} rows={TIMELINES} />
          <Note>Indicative estimates, not delivery commitments. Infrastructure, licences, developer account fees and maintenance are quoted separately.</Note>
        </div>
      </Section>

      <Section id="enquiry" tone="mist">
        <div className="practice-demo">
          <div>
            <Head eyebrow="Application development enquiry" title="Your Firm’s Own Mobile Application Starts Here." lead="Tell us about your practice, clients and app objectives. We’ll share suitable features, design concepts and development options." />
            <Note>Developed by Arquette Digital in Bangalore, for CA firms across India.</Note>
          </div>
          <div className="form-card rv">
            <LazyForm form="appDemo" footnote="Explore application concepts, functionality, development requirements and commercial terms before making a decision." />
          </div>
        </div>
      </Section>

      <Faq items={FAQS} />

      <FinalCta
        eyebrow="Your professional identity. Your mobile future."
        title="Your Firm. Your Clients. Your Own Mobile Application."
        text="Build a stronger digital foundation for your practice with CA Mitra."
        actions={<><Btn href="#enquiry" event="software_demo_click" eventParams={{ placement: 'app_final' }}>Discuss Your App</Btn><Btn href="/contact/?topic=website" variant="outline">Talk to Our Technology Team</Btn></>}
        note="CA Mitra · An initiative by Arquette Digital · www.camitra.in"
      />
    </>
  )
}
