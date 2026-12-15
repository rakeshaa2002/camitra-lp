// Technology & Innovation — software for Chartered Accountants and CA firms.
// Copy: "CA Mitra — Technology & Innovation, Website Content / Page 10" (sections 01–17).
// Publishing note: the software prototype must not be presented as production-ready. ERP, AI, white-label licensing,
// security controls and deployment need confirmation before commercial launch, so every solution carries a status label.
import Icon from '@/components/Icon'
import JsonLd from '@/components/JsonLd'
import LazyForm from '@/components/forms/LazyForm'
import { Section, Head, Btn, Cards, Steps, Faq, FinalCta, PageHero, Split, Prose, TextLink, Eyebrow, Actions, Note, Compare, Status } from '@/components/ui'
import { ProductShot } from '@/components/art'
import { VisionBand, Audience } from '@/components/blocks'
import { TECHNOLOGY_SOLUTIONS } from '@/content/technology'
import { pageMeta, graph, webPage } from '@/lib/seo'

const PATH = '/technology/'
const TITLE = 'Software for Chartered Accountants & CA Firms | CA Mitra'
const DESC = 'Explore CA Mitra’s software for Chartered Accountants, including practice management CRM, accounting ERP, websites, Android apps and automation.'
const CRUMBS = [{ name: 'Home', href: '/' }, { name: 'Technology', href: PATH }]
export const metadata = pageMeta({ title: TITLE, description: DESC, path: PATH })

const DEMO = { event: 'software_demo_click' }

const FAQS = [
  ['What is the purpose of software for Chartered Accountants?', 'It helps organise clients, assignments, documents, deadlines, accounting records and team responsibilities within a structured digital environment.'],
  ['Does CA Mitra offer CA practice management software?', 'Our practice management platform is under development, with a focus on client management, workflows, professional reviews, billing and team coordination. A demonstration can help you understand its current capabilities.'],
  ['Can I get software with my own firm’s branding?', 'White-label technology is part of our proposed offering. Branding, deployment, customisation and licence arrangements will depend on the agreed solution.'],
  ['Does CA Mitra provide accounting ERP software?', 'Accounting ERP is part of our technology ecosystem, designed around financial records, multiple client entities, accounting controls and reporting. Production availability will be confirmed during consultation.'],
  ['Is there a monthly subscription or one-time software cost?', 'We are developing a one-time licensing model for eligible software products. Maintenance, hosting, support and additional development may have separate charges.'],
  ['Can CA Mitra develop a website and Android application for my firm?', 'Yes. Professional website and custom application development form part of our technology service offering, subject to project scope and applicable professional requirements.'],
  ['Can I access CA Mitra technology outside Bangalore?', 'Our technology solutions are intended for firms across India. Firms searching for a software development partner near them can also explore remote consultations and implementation options.'],
  ['How does CA Mitra approach data security?', 'Our development approach prioritises confidentiality, controlled access, professional review, audit trails and appropriate information protection. Specific implemented controls will be confirmed before deployment.'],
]

function Solution({ item: { icon, title, description, features, href, cta, status }, index }) {
  return (
    <article className="card sol rv">
      <div className="card-top">
        <span className="ic"><Icon name={icon} /></span>
        <Status kind={status[1]}>{status[0]}</Status>
      </div>
      <p className="sol-num" aria-hidden="true">{String(index + 1).padStart(2, '0')}</p>
      <h3 className="h3">{title}</h3>
      <p>{description}</p>
      <ul className="sol-list">{features.map((t) => <li key={t}><Icon name="Check" size={15} />{t}</li>)}</ul>
      <TextLink href={href}>{cta}</TextLink>
    </article>
  )
}

function TechnologyPreview() {
  const portalItems = [['FileText', 'Documents'], ['ClipboardCheck', 'Requests'], ['MessagesSquare', 'Messages'], ['Clock', 'Updates']]

  return (
    <div className="technology-preview">
      <ProductShot />
      <figure className="technology-portal">
        <figcaption>Client portal concept</figcaption>
        <ul>
          {portalItems.map(([icon, label]) => (
            <li key={label}><Icon name={icon} size={16} />{label}</li>
          ))}
        </ul>
      </figure>
    </div>
  )
}

export default function Technology() {
  return (
    <>
      <JsonLd data={graph(webPage({ path: PATH, name: TITLE, description: DESC, crumbs: CRUMBS }))} />

      {/* 01 Hero */}
      <PageHero
        crumbs={CRUMBS}
        eyebrow="Technology & Innovation"
        title="Software for Chartered Accountants. Built Around Your Practice."
        lead="CA Mitra develops software for Chartered Accountants, bringing practice management, accounting ERP, professional websites, branded applications and automation into a connected technology ecosystem. Our approach helps CA firms simplify everyday operations, organise professional workflows and build digital infrastructure that supports their independent identity and long-term development."
        actions={<><Btn href="#enquiry" event={DEMO.event} eventParams={{ placement: 'technology_hero' }}>Request a Demo</Btn><Btn href="#solutions" variant="outline" arrow={false}>Explore Our Solutions</Btn></>}
        foot={<span className="tagline-dot"><strong>Connecting Expertise. Empowering Growth.</strong></span>}
        art={<TechnologyPreview />}
      />

      {/* 02 Built for the way Chartered Accountants work */}
      <Section id="practice">
        <Split media={
          <div className="journey">
            <ul>
              {[['Users', 'Clients'], ['FileText', 'Documents'], ['CalendarClock', 'Deadlines'], ['UserCog', 'Employees'], ['Banknote', 'Financial records'], ['Scale', 'Professional responsibilities']].map(([i, t]) => (
                <li key={t}><span className="ic"><Icon name={i} /></span><span><strong>{t}</strong></span></li>
              ))}
            </ul>
          </div>
        }>
          <Eyebrow>Built for the way Chartered Accountants work</Eyebrow>
          <h2 className="h2">Technology That Understands Your Practice.</h2>
          <Prose>{[
            'Managing a Chartered Accountancy firm means coordinating clients, documents, deadlines, employees, financial records and professional responsibilities.',
            'When information is scattered across spreadsheets, emails and different applications, routine work can become unnecessarily complicated.',
            'CA Mitra is being built to address these challenges.',
            'Our software for Chartered Accountants focuses on connecting everyday operations through practical technology. Rather than expecting firms to change the way they work, we aim to develop solutions around their professional workflows.',
          ]}</Prose>
          <p className="punch">Less administrative complexity. More time for meaningful professional work.</p>
        </Split>
      </Section>

      {/* 03 Solutions */}
      <Section id="solutions" tone="mist">
        <Head center eyebrow="Connected technology. Independent practices." title="Everything Your Practice Needs to Move Forward." />
        <div className="grid g2">
          {TECHNOLOGY_SOLUTIONS.map((solution, index) => <Solution key={solution.title} item={solution} index={index} />)}
        </div>
        <Note className="center">Our technology portfolio includes development services, software under development and planned integrations. Feature availability will be confirmed during your consultation.</Note>
      </Section>

      {/* 04 Workflow */}
      <Section id="workflow">
        <Head center eyebrow="One connected professional workflow" title="From Client Onboarding to Assignment Completion." lead="Our proposed CA software follows the working structure of a Chartered Accountancy firm, supporting coordination between clients, articles, senior staff, managers and partners." />
        <Cards cols={4} variant="flat" numbered items={[
          [null, 'Client Onboarding', 'Register clients and their business entities.'],
          [null, 'Service & Assignment Creation', 'Define professional requirements and deadlines.'],
          [null, 'Document Collection', 'Organise invoices, statements and supporting records.'],
          [null, 'Article & Junior Preparation', 'Allocate tasks and prepare assignment documentation.'],
          [null, 'Senior & Manager Review', 'Review prepared work and request corrections.'],
          [null, 'CA & Partner Approval', 'Complete applicable professional review and authorisation.'],
          [null, 'Filing & Completion', 'Record completed professional engagements.'],
          [null, 'Billing & Reporting', 'Generate invoices and monitor operational information.'],
        ]} />
        <Note className="center">Technology supports the workflow. Professional responsibility remains with the Chartered Accountant.</Note>
      </Section>

      {/* 05 White-label */}
      <Section id="white-label" tone="night">
        <Head eyebrow="Built for your brand" title="Your Practice. Your Brand. Your Technology." lead="Your clients know your firm by its own professional identity. Our proposed white-label technology solutions are designed to preserve that relationship through customised software, websites and mobile applications carrying your firm’s branding." />
        <Cards variant="dark" items={[
          ['Palette', 'Your Firm’s Branding'],
          ['Globe', 'Your Business Domain'],
          ['LayoutDashboard', 'Your Professional Workspace'],
          ['Smartphone', 'Your Branded Application'],
          ['Workflow', 'Your Internal Workflows'],
          ['KeyRound', 'Your Information Access Controls'],
        ]} />
        <Actions><Btn href="#enquiry" variant="outline">Explore White-Label Solutions</Btn></Actions>
      </Section>

      {/* 06 Benefits */}
      <Section id="benefits">
        <Head center eyebrow="Less complexity. Greater clarity." title="Make Everyday Practice Management More Organised." />
        <Cards variant="flat" items={[
          ['Zap', 'Reduce Administrative Work', 'Minimise repetitive processes and unnecessary information handling.'],
          ['Eye', 'Better Operational Visibility', 'Understand assignment progress, responsibilities and upcoming deadlines.'],
          ['Users', 'Improved Team Coordination', 'Connect partners, managers, articles and employees through structured workflows.'],
          ['FolderLock', 'Organised Information', 'Maintain accessible client records and assignment documentation.'],
          ['MessagesSquare', 'Clear Client Communication', 'Simplify document requests, updates and professional communication.'],
          ['TrendingUp', 'Support Practice Growth', 'Develop technology infrastructure that can adapt as your firm expands.'],
        ]} />
      </Section>

      {/* 07 Every stage of practice */}
      <Section id="who-its-for" tone="mist">
        <Head eyebrow="Technology for every stage of practice" title="Different Practices. Different Requirements." />
        <Audience items={[
          ['UserCheck', 'Independent Chartered Accountants', 'Organise clients, assignments and professional responsibilities within a structured workspace.'],
          ['Building2', 'Small & Medium CA Firms', 'Coordinate employees, workflows, client communication and accounting records.'],
          ['Landmark', 'Established & Multi-Partner Firms', 'Explore customised software, approval structures and multi-office management.'],
          ['LineChart', 'Accounting & Advisory Practices', 'Explore relevant technology for financial operations, reporting and professional collaboration.'],
        ]} />
        <Actions><Btn href="#enquiry" variant="outline">Find the Right Solution for Your Firm</Btn></Actions>
      </Section>

      {/* 08 Pricing */}
      <Section id="pricing">
        <Head center eyebrow="Transparent technology investment" title="What Does Software for Chartered Accountants Cost?" lead="Technology requirements vary depending on firm size, selected modules, customisation, deployment and ongoing support. Our proposed licensing approach is designed to give firms flexibility in choosing suitable technology." />
        <div className="price">
          <Cards cols={2} variant="flat" items={[
            ['KeyRound', 'One-Time Software Licence', 'Explore a perpetual licensing model for eligible software products, subject to agreed licence terms.'],
            ['Settings2', 'Maintenance & Support', 'Ongoing technical support, hosting, maintenance and future updates can be scoped separately.'],
          ]} />
        </div>
        <Note className="center">Software pricing and custom development charges will be communicated after understanding your firm’s requirements.</Note>
        <Actions center><Btn href="#enquiry">Request a Custom Quotation</Btn></Actions>
      </Section>

      {/* 09 Implementation */}
      <Section id="implementation" tone="mist">
        <Head center eyebrow="From requirements to implementation" title="A Structured Approach to Digital Transformation." />
        <Steps label="How CA Mitra implements technology for a firm" items={[
          ['Requirements Assessment', 'Understand your existing processes, team structure and technology requirements.'],
          ['Solution Demonstration', 'Explore relevant software modules and available technology capabilities.'],
          ['Configuration & Customisation', 'Prepare the agreed workflows, branding and integrations.'],
          ['Testing & Training', 'Review functionality and familiarise your team with the system.'],
          ['Deployment & Support', 'Implement the approved solution with agreed ongoing support.'],
        ]} />
        <Note className="center">Implementation timelines depend on the agreed scope, data migration, integrations and testing requirements.</Note>
      </Section>

      {/* 10 Security */}
      <Section id="security">
        <Head eyebrow="Trust first. Technology second." title="Built Around Responsible Information Management." lead="Chartered Accountants handle sensitive financial and professional information. Protecting this information must be central to the technology supporting their practices." />
        <Cards variant="flat" items={[
          ['UserCog', 'Role-Based Access', 'Control information access according to professional roles and responsibilities.'],
          ['ClipboardCheck', 'Maker-Checker Controls', 'Separate preparation and approval responsibilities where applicable.'],
          ['History', 'Audit Trails', 'Maintain records of relevant system changes and professional reviews.'],
          ['Lock', 'Sensitive Data Protection', 'Apply appropriate controls to confidential financial and client information.'],
          ['Server', 'Data Ownership & Control', 'Define data access, storage and portability through agreed deployment terms.'],
          ['ShieldCheck', 'Backup & Recovery', 'Establish suitable information backup and recovery procedures.'],
        ]} />
        <Note>These principles guide our technology development. Specific security capabilities and deployment arrangements will be confirmed before implementation.</Note>
      </Section>

      {/* 11 Comparison */}
      <Section id="compare" tone="mist">
        <Head center eyebrow="A more structured digital practice" title="Bring Your Professional Operations Together." />
        <Compare caption="Disconnected systems compared with CA Mitra’s proposed ecosystem" head={['Practice requirement', 'Disconnected systems', 'CA Mitra’s proposed ecosystem']} rows={[
          ['Client information', 'Multiple spreadsheets', 'Structured client records'],
          ['Assignment management', 'Manual follow-ups', 'Organised workflows'],
          ['Document collection', 'Scattered communication', 'Centralised document management'],
          ['Review and approvals', 'Manual coordination', 'Configurable review stages'],
          ['Accounting records', 'Separate applications', 'Connected accounting ERP'],
          ['Client communication', 'Multiple channels', 'Integrated communication options'],
          ['Professional branding', 'Separate providers', 'White-label technology vision'],
          ['Management reporting', 'Manual consolidation', 'Structured reporting'],
          ['Software licensing', 'Varies by provider', 'Proposed perpetual licence option'],
        ]} />
        <Note className="center">Our approach is designed to reduce fragmentation while accommodating the individual requirements of each practice.</Note>
      </Section>

      {/* 12 Professional purpose */}
      <Section id="purpose" tone="night">
        <div className="arquette">
          <div className="rv">
            <Eyebrow>Technology with a professional purpose</Eyebrow>
            <h2 className="h2" style={{ marginBottom: 20 }}>Built Around Your Practice, Not Just Your Software.</h2>
            <p className="lead">Developed by Arquette Digital in Bangalore, CA Mitra brings technology, business understanding and professional connectivity together. Our software for Chartered Accountants is being developed with the wider practice in mind, from everyday administrative responsibilities to long-term technology adoption.</p>
          </div>
          <div className="arquette-quote rv">
            <ul className="arquette-list">
              {[['Target', 'Profession-Focused Development'], ['SlidersHorizontal', 'Customisable Solutions'], ['Palette', 'Independent Firm Branding'], ['Network', 'Connected Professional Ecosystem'], ['HeartHandshake', 'Technology Support'], ['Globe', 'National & International Vision']].map(([i, t]) => (
                <li key={t}><Icon name={i} size={18} />{t}</li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* 13 National and international vision */}
      <VisionBand
        id="global"
        eyebrow="Indian roots. Global ambitions."
        title="Technology Without Geographical Boundaries."
        text={['Beginning with Chartered Accountancy practices in Bangalore and across India, our vision is to develop adaptable accounting technology that can support professional firms in different markets.']}
        pillars={[['MapPin', 'Built in India'], ['Layers', 'Adaptable Technology'], ['Globe', 'Global Vision']]}
        note="International deployment will depend on local accounting standards, regulations and market readiness."
        chips={[['MapPin', 'Bengaluru'], ['MapPin', 'India'], ['Globe', 'Global vision']]}
      />

      {/* 14 Next stage */}
      <Section id="next-stage">
        <Head center eyebrow="Prepare your practice for the next stage" title="Is Your Current Technology Holding Your Practice Back?" lead={[
          'Consider exploring technology solutions when your firm struggles with scattered records, manual follow-ups, repetitive administrative tasks or limited visibility into assignment progress.',
          'Whether you are establishing a new practice, expanding your team or modernising existing operations, the right accounting firm software should support your priorities without introducing unnecessary complexity.',
        ]} />
        <Actions center><Btn href="#enquiry" className="technology-requirements" event={DEMO.event} eventParams={{ placement: 'technology_next_stage' }}>Discuss Your Firm’s Technology Requirements</Btn></Actions>
      </Section>

      {/* 15 Demo request */}
      <Section id="enquiry" tone="mist">
        <div className="split split-start">
          <div className="split-copy rv">
            <Eyebrow>Discover what technology can do for your practice</Eyebrow>
            <h2 className="h2">Let’s Build a Better Digital Practice.</h2>
            <Prose>{['Tell us about your firm and its technology requirements.']}</Prose>
            <div style={{ marginTop: 28 }}><ProductShot /></div>
          </div>
          <div className="form-card rv">
            <h3 className="h3" style={{ marginBottom: 20 }}>Request a Demo</h3>
            <LazyForm form="technology" footnote="Understand the available solutions, features, implementation requirements and pricing before making a decision." />
          </div>
        </div>
      </Section>

      {/* 16 FAQ */}
      <Faq items={FAQS} />

      {/* 17 Final */}
      <FinalCta
        eyebrow="The future of your practice starts here"
        title="Your Expertise. Empowered by Technology."
        text={[
          'Discover software for Chartered Accountants designed around professional responsibilities, independent identities and the evolving needs of modern practices.',
          'Build a more organised, connected and digitally enabled practice with CA Mitra.',
        ]}
        actions={<><Btn href="#enquiry" event={DEMO.event} eventParams={{ placement: 'technology_final' }}>Request a Demo</Btn><Btn href="/contact/" variant="outline">Connect With Our Team</Btn></>}
        note="An initiative by Arquette Digital · www.camitra.in"
      />
    </>
  )
}
