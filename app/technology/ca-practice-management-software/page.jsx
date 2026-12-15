// Flagship product page from the CA Mitra practice management software brief.
import Icon from '@/components/Icon'
import JsonLd from '@/components/JsonLd'
import LazyForm from '@/components/forms/LazyForm'
import { ProductShot } from '@/components/art'
import { Audience, VisionBand } from '@/components/blocks'
import { Actions, Btn, Cards, Chips, Compare, Faq, FinalCta, Head, Note, PageHero, Section, Split, Status, Steps, TextLink } from '@/components/ui'
import { BRAND } from '@/lib/site'
import { graph, pageMeta, webPage } from '@/lib/seo'

const PATH = '/technology/ca-practice-management-software/'
const TITLE = 'CA Practice Management Software & CRM | CA Mitra'
const DESC = 'Explore CA Mitra’s practice management software for Chartered Accountants. Manage clients, assignments, documents, deadlines, teams and billing in one workspace.'
const CRUMBS = [
  { name: 'Home', href: '/' },
  { name: 'Technology', href: '/technology/' },
  { name: 'CA Practice Management Software', href: PATH },
]
export const metadata = pageMeta({ title: TITLE, description: DESC, path: PATH })

const CHALLENGES = [
  ['FolderLock', 'Scattered Client Information', 'Client records stored across spreadsheets, emails and different applications.'],
  ['CalendarClock', 'Compliance Deadline Pressure', 'Multiple statutory deadlines requiring constant monitoring and follow-ups.'],
  ['Eye', 'Limited Team Visibility', 'Difficulty understanding employee workloads and assignment progress.'],
  ['MessagesSquare', 'Repeated Client Follow-Ups', 'Time spent requesting documents and communicating routine updates.'],
  ['ClipboardCheck', 'Manual Review Processes', 'Assignments moving between team members without structured tracking.'],
  ['Receipt', 'Untracked Billing', 'Completed assignments and outstanding professional fees requiring manual reconciliation.'],
]

const FEATURES = [
  'Client Management', 'Entity Management', 'Service Management', 'Assignment Management', 'Workflow Automation',
  'Document Management', 'Compliance Calendar', 'Employee Management', 'Review & Approval', 'Billing & Invoicing',
  'Client Portal', 'Management Reports', 'Access Controls', 'Notifications', 'Firm Configuration',
]

const ROLES = [
  ['Building2', 'Partner / Firm Administrator', 'Practice oversight and final authorisation.'],
  ['UserCheck', 'Chartered Accountant', 'Professional review and decision-making.'],
  ['Users', 'Manager', 'Assignment coordination and supervision.'],
  ['ClipboardCheck', 'Senior / Reviewer', 'Preparation review.'],
  ['FileText', 'Article / Junior', 'Task preparation.'],
  ['Settings2', 'Billing / HR / Admin', 'Administrative responsibilities.'],
  ['UserRound', 'Client', 'Authorised client portal access.'],
]

const REVIEW = [
  ['Article / Junior', 'Prepare records, complete vouching and organise supporting documents.'],
  ['Senior / Reviewer', 'Check prepared work and request corrections.'],
  ['Manager', 'Review assignment completeness and coordinate outstanding requirements.'],
  ['Chartered Accountant', 'Perform the applicable professional and technical review.'],
  ['Partner', 'Provide final authorisation where required.'],
]

const WORKFLOW = [
  ['Client Registration', 'Create the client profile and maintain relevant professional information.'],
  ['Entity Configuration', 'Identify the business structure and related entity records.'],
  ['Service Selection', 'Define the GST, ITR, audit or other professional engagement.'],
  ['Document Collection', 'Collect invoices, bank statements and supporting documents.'],
  ['Article / Junior Preparation', 'Allocate work and complete initial preparation and vouching.'],
  ['Senior Review', 'Check documentation, calculations and working records.'],
  ['Manager Review', 'Verify assignment completeness and coordinate corrections.'],
  ['CA Review', 'Complete applicable technical and professional verification.'],
  ['Partner Approval', 'Authorise the engagement for completion where required.'],
  ['Filing & Completion', 'Record authorised filing or professional engagement completion.'],
  ['Invoice & Payment', 'Connect completed work with billing and payment records.'],
  ['Reporting & Assignment History', 'Maintain relevant records for future reference and management review.'],
]

const BENEFITS = [
  ['Zap', 'Reduce Repetitive Work', 'Simplify routine administrative tasks and information handling.'],
  ['Eye', 'Improve Practice Visibility', 'Understand responsibilities, assignments and upcoming deadlines.'],
  ['Users', 'Strengthen Team Coordination', 'Establish clearer ownership of tasks and review responsibilities.'],
  ['FolderLock', 'Organise Professional Records', 'Maintain structured client and assignment information.'],
  ['MessagesSquare', 'Simplify Communication', 'Reduce unnecessary follow-ups through organised information requests.'],
  ['TrendingUp', 'Support Long-Term Growth', 'Develop operational processes that can adapt as your practice expands.'],
]

const PRICING = [
  ['KeyRound', 'One-Time Licence', 'Proposed perpetual software usage model.',
    ['Agreed software modules', 'Firm-specific configuration', 'White-label options', 'Software usage rights', 'Defined deployment scope'],
    'Request Custom Pricing'],
  ['Settings2', 'Maintenance & Support', 'Separately scoped services.',
    ['Technical support', 'Software maintenance', 'Hosting & infrastructure', 'Agreed software updates', 'Additional development'],
    'Discuss Support Options'],
]

const SECURITY = [
  ['UserCog', 'Role-Based Access', 'Define access according to employee responsibilities.'],
  ['Lock', 'Client Confidentiality', 'Restrict sensitive information to authorised users.'],
  ['History', 'Audit Trails', 'Maintain relevant records of system changes and approvals.'],
  ['Server', 'Data Ownership', 'Define information ownership, storage and portability.'],
  ['ShieldCheck', 'Backup & Recovery', 'Establish appropriate backup and recovery arrangements.'],
  ['ClipboardCheck', 'Maker-Checker Controls', 'Separate preparation and professional approval responsibilities.'],
]

const IMPLEMENTATION = [
  ['Practice Assessment', 'Understand your current operations, employees, services and software requirements.'],
  ['Software Demonstration', 'Explore the current platform and available modules.'],
  ['Configuration & Branding', 'Define your firm’s workflow, roles and professional identity.'],
  ['Data Migration & Testing', 'Prepare agreed information for migration and validate system functionality.'],
  ['Employee Training', 'Familiarise your team with relevant responsibilities and workflows.'],
  ['Deployment & Support', 'Implement the approved solution with agreed maintenance arrangements.'],
]

const COMPARISON = [
  ['Client management', 'Multiple spreadsheets', 'Structured client profiles'],
  ['Business entities', 'Separate records', 'Connected entity management'],
  ['Task allocation', 'Calls and messages', 'Organised assignments'],
  ['Document collection', 'Scattered files', 'Structured document workspace'],
  ['Compliance deadlines', 'Manual reminders', 'Centralised calendar'],
  ['Employee management', 'Manual supervision', 'Role-based responsibilities'],
  ['Professional review', 'Informal follow-ups', 'Multi-level approvals'],
  ['Billing', 'Separate records', 'Assignment-linked invoicing'],
  ['Client communication', 'Multiple channels', 'Dedicated client portal'],
  ['Firm branding', 'Separate technology vendors', 'White-label options'],
  ['Management visibility', 'Manual reporting', 'Structured dashboard'],
  ['Licensing', 'Varies by provider', 'Proposed one-time licence'],
]

const AUDIENCE = [
  ['UserCheck', 'Independent Chartered Accountants', 'Establish organised client records and consistent workflows from the beginning.'],
  ['Building2', 'Small & Medium CA Firms', 'Improve coordination between employees, clients and professional assignments.'],
  ['Users', 'Multi-Partner CA Firms', 'Explore configurable review hierarchies and firm-wide visibility.'],
  ['Landmark', 'Multi-Office Accounting Firms', 'Develop structured processes across teams and business locations.'],
]

const RELATED = [
  ['BookOpen', 'Accounting ERP Software', null, { href: '/technology/accounting-erp/', cta: 'Explore Accounting ERP' }],
  ['MonitorSmartphone', 'CA Firm Websites', null, { href: '/technology/website-development/', cta: 'Explore Website Development' }],
  ['Smartphone', 'Branded Android Applications', null, { href: '/technology/mobile-app-development/', cta: 'Explore Android Applications' }],
  ['Bot', 'AI & Accounting Automation', null, { href: '/technology/ai-automation/', cta: 'Explore AI & Automation' }],
]

const FAQS = [
  ['What is the best CA practice management software for a Chartered Accountancy firm?', 'The right software depends on your firm size, professional workflows, client requirements, security needs and budget. Look for structured client management, configurable assignments, document organisation, role-based access and professional review capabilities.'],
  ['How is practice management software different from accounting software?', 'Practice management software helps manage clients, employees, assignments and professional operations. Accounting software focuses on financial transactions, ledgers and reporting. CA Mitra aims to connect both through its wider technology ecosystem.'],
  ['Is CA Mitra suitable for small CA firms?', 'The platform is being developed for independent practitioners, small and medium CA firms, and larger professional practices. Modules and configurations can be evaluated according to individual requirements.'],
  ['Does CA Mitra offer a one-time software licence?', 'A perpetual software licensing model is part of the proposed commercial offering. Maintenance, hosting, technical support and future customisations may involve separate charges.'],
  ['Can I customise the software with my CA firm’s logo and branding?', 'White-label functionality is part of our proposed software model. Firm branding, domain configuration, client portals and branded applications can be discussed during the requirements assessment.'],
  ['Can I migrate my existing client data from Excel or other software?', 'Data migration can be evaluated according to the structure, quality and compatibility of your existing records. Supported import methods and migration responsibilities will be confirmed before implementation.'],
  ['Is CA Mitra available outside Bangalore?', 'CA Mitra is being developed for Chartered Accountants across India. Firms searching for a CA software provider near them can also explore remote demonstrations and implementation consultations.'],
  ['Is my firm’s client information secure?', 'Data confidentiality, access controls, audit trails and appropriate backup arrangements are central to our development requirements. Specific implemented security controls must be verified before confidential client information is introduced into the production system.'],
]

const BOARD = [
  ['To Do', ['GST return preparation', 'Bank statement collection']],
  ['In Progress', ['ITR computation', 'Purchase reconciliation']],
  ['Under Review', ['Financial statement review', 'TDS verification']],
  ['Completed', ['Approved assignment', 'Billing initiated']],
]

const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const CALENDAR = [
  [null, null, 1, 2, 3, 4, 5],
  [6, 7, 8, 9, 10, 11, 12],
  [13, 14, 15, 16, 17, 18, 19],
  [20, 21, 22, 23, 24, 25, 26],
  [27, 28, 29, 30, 31, null, null],
]

function AssignmentBoard() {
  return (
    <figure className="practice-preview">
      <figcaption>Illustrative assignment board</figcaption>
      <ul className="practice-board">
        {BOARD.map(([stage, tasks]) => (
          <li key={stage}>
            <strong>{stage}</strong>
            <ul>{tasks.map((task) => <li key={task}>{task}</li>)}</ul>
          </li>
        ))}
      </ul>
    </figure>
  )
}

function ComplianceCalendar() {
  return (
    <figure className="practice-preview">
      <figcaption id="practice-calendar-caption">Illustrative monthly calendar</figcaption>
      <table className="practice-calendar" aria-labelledby="practice-calendar-caption">
        <thead><tr>{WEEKDAYS.map((day) => <th key={day} scope="col">{day}</th>)}</tr></thead>
        <tbody>
          {CALENDAR.map((week, weekIndex) => (
            <tr key={weekIndex}>{week.map((day, dayIndex) => <td key={WEEKDAYS[dayIndex]}>{day}</td>)}</tr>
          ))}
        </tbody>
      </table>
    </figure>
  )
}

function ModuleSection({ id, eyebrow, title, lead, items, note, tone, children }) {
  return (
    <Section id={id} tone={tone}>
      <Head eyebrow={eyebrow} title={title} lead={lead} />
      <Chips items={items} />
      {note && <Note>{note}</Note>}
      {children}
    </Section>
  )
}

export default function PracticeManagementSoftware() {
  return (
    <>
      <JsonLd data={graph(webPage({ path: PATH, name: TITLE, description: DESC, crumbs: CRUMBS }))} />

      <PageHero
        crumbs={CRUMBS}
        eyebrow="Practice management · CRM · Workflow automation"
        title="CA Practice Management Software. Your Entire Practice, One Connected Workspace."
        lead="CA Mitra’s CA practice management software is designed to help Chartered Accountants manage clients, assignments, documents, employees, compliance deadlines and billing through one connected workspace. Built around professional workflows, the platform aims to simplify practice operations while supporting independent firm branding, structured approvals and long-term growth."
        actions={<><Btn href="#demo" event="software_demo_click" eventParams={{ placement: 'practice_management_hero' }}>Book a Demo</Btn><Btn href="#features" variant="outline" arrow={false}>Explore Features</Btn></>}
        foot={<><Status kind="live">Working demo available</Status><span>{BRAND.tagline}</span></>}
        art={<ProductShot />}
      >
        <Chips className="practice-hero-chips" items={['Your Firm. Your Identity.', 'Connected Workflows', 'Proposed One-Time Licensing', 'Professional Access Controls']} />
      </PageHero>

      <Section id="about-software">
        <Head eyebrow="About the software" title="What Is CA Practice Management Software?" lead={[
          'Practice management software helps Chartered Accountants organise the operational side of their firms, from client onboarding and assignment allocation to document collection, professional review and invoicing.',
          'CA Mitra is developing a dedicated platform around these responsibilities. Unlike a general-purpose CRM, our practice management software for Chartered Accountants is designed around professional engagements, multiple client entities, employee hierarchies and structured approval processes.',
          'The objective is to give partners and teams a clearer understanding of what needs to be done, who is responsible and where each assignment stands.',
        ]} />
      </Section>

      <Section id="challenges" tone="mist">
        <Head eyebrow="Common challenges" title="Running a CA Firm Should Not Mean Managing Endless Spreadsheets." />
        <Cards variant="flat" items={CHALLENGES} />
        <Note>Our CA office management software is designed to bring these responsibilities together within one structured environment.</Note>
      </Section>

      <ModuleSection
        id="features"
        eyebrow="Complete software features"
        title="Everything Your Practice Needs in One Workspace."
        lead="Explore a connected suite of practice management modules designed around the everyday requirements of Chartered Accountancy firms. Individual modules are at different stages of development and availability."
        items={FEATURES}
      >
        <Actions><Btn href="#demo" event="software_demo_click" eventParams={{ placement: 'practice_management_features' }}>Explore the Software Demo</Btn></Actions>
      </ModuleSection>

      <ModuleSection
        id="clients"
        tone="mist"
        eyebrow="Client and entity management"
        title="Manage Your Entire Client Portfolio."
        lead="A single client may operate multiple businesses, each with different registrations, services and compliance requirements. Our proposed CA client management software is designed to maintain these relationships within a structured client profile."
        items={['Client Profile', 'Proprietorship', 'LLP / Partnership', 'Private Limited', 'Entity Information', 'PAN & GSTIN Records', 'Professional Engagements', 'Documents & History']}
        note="Maintain organised client information, entity relationships, assigned professionals and engagement histories without unnecessarily duplicating records."
      />

      <ModuleSection
        id="services"
        eyebrow="Service and assignment management"
        title="Organise Every Service Your Firm Handles."
        lead="Different services require different documents, responsibilities, review stages and deadlines. The platform is designed to support configurable assignments based on the nature of each professional engagement."
        items={['Income Tax Returns', 'GST Compliance', 'TDS Compliance', 'Accounting & Bookkeeping', 'Audit Assignments', 'ROC & MCA Compliance', 'Financial Reporting', 'Custom Advisory Assignments']}
        note="The software supports management of professional engagements. Statutory submissions and professional certifications remain the responsibility of authorised professionals."
      />

      <Section id="task-management" tone="mist">
        <Split media={<AssignmentBoard />}>
          <Head eyebrow="Task and workflow automation" title="Assign Work. Track Progress. Manage Responsibilities." lead={[
            'Our CA task management software vision focuses on making assignments easier to allocate, monitor and review.',
            'Configure task ownership, priorities, internal deadlines and review stages to reflect your firm’s working structure.',
          ]} />
        </Split>
      </Section>

      <ModuleSection
        id="documents"
        eyebrow="Document management"
        title="Keep Professional Documents Where They Belong."
        lead="Financial documents often arrive through emails, messages and physical records, making retrieval and review difficult. Our proposed document management module aims to organise records according to clients, entities, financial years and assignments."
        items={['Sales & Purchase Invoices', 'Bank Statements', 'E-Way Bills & E-Invoices', 'Tax Documents', 'Audit Working Papers', 'Financial Statements', 'Client Registration Documents', 'Supporting Records']}
        note="Document access should follow the responsibilities and permissions assigned to each professional."
      />

      <Section id="calendar" tone="mist">
        <Split reverse media={<ComplianceCalendar />}>
          <Head eyebrow="Compliance calendar and reminders" title="Keep Track of Important Professional Deadlines." lead="Bring internal deadlines, statutory due dates, document collection schedules and review responsibilities into a structured compliance calendar." />
          <Chips items={['GST', 'ITR', 'TDS', 'Audit', 'ROC', 'Internal Reviews']} />
          <Note>The calendar supports compliance planning. Professionals must verify applicable statutory deadlines and regulatory changes independently.</Note>
        </Split>
      </Section>

      <Section id="roles">
        <Head eyebrow="Employee and role management" title="Manage Your Team Through a Structured Professional Hierarchy." lead="Our accounting firm management software is designed to accommodate different employee responsibilities, review levels and access requirements." />
        <Cards cols={4} variant="flat" items={ROLES} />
        <Note>Roles and permissions are intended to be configurable so firms can establish their own organisational hierarchy.</Note>
      </Section>

      <Section id="review" tone="mist">
        <Head eyebrow="Multi-level review and approval" title="Maintain Control Before an Assignment Is Completed." />
        <Steps label="Review and approval stages" items={REVIEW} />
        <Note>A structured maker-checker approach helps separate preparation, review and authorisation responsibilities. Final professional judgement always remains with the authorised Chartered Accountant.</Note>
      </Section>

      <ModuleSection
        id="billing"
        eyebrow="Billing and invoicing"
        title="Understand the Financial Side of Your Practice."
        lead="Our proposed accounting firm billing software module is designed to connect completed assignments with professional fees, invoices and payment records."
        items={['Professional Fee Management', 'Invoice Generation', 'Payment Tracking', 'Outstanding Receivables', 'Service-Wise Billing', 'Revenue Reporting']}
        note="Explore a more organised approach to tracking billable work and outstanding professional fees."
      />

      <ModuleSection
        id="client-portal"
        tone="night"
        eyebrow="Client portal"
        title="Keep Your Clients Connected to Your Practice."
        lead="Our proposed client portal gives firms a structured environment for client communication and document exchange."
        items={['Document Uploads', 'Assignment Status', 'Information Requests', 'Professional Updates', 'Invoice Access', 'Firm-Branded Experience']}
      >
        <Actions><Btn href="/technology/mobile-app-development/" variant="outline" className="practice-wrap-button">Explore Client Portal & Android Applications</Btn></Actions>
      </ModuleSection>

      <ModuleSection
        id="reporting"
        eyebrow="Management dashboard and reporting"
        title="Understand Your Firm Beyond Individual Assignments."
        lead="Partners need visibility into the wider practice, beyond individual tasks. Our management dashboard is designed to bring together operational information that helps firm leadership understand workload, assignment progress and practice performance."
        items={['Client Portfolio', 'Assignment Status', 'Upcoming Deadlines', 'Employee Workload', 'Pending Approvals', 'Billing & Receivables', 'Service-Wise Performance', 'Firm-Level Overview']}
        note="Make informed operational decisions with structured information that reduces reliance on manual follow-ups."
      />

      <Section id="workflow" tone="mist" className="practice-process">
        <Head eyebrow="Complete CA firm workflow" title="How CA Practice Management Software Works" />
        <Steps label="CA firm workflow" items={WORKFLOW} />
        <Note>Every firm has its own working methods. The proposed workflow structure is intended to accommodate different services, professional responsibilities and internal approval requirements.</Note>
      </Section>

      <Section id="benefits">
        <Head eyebrow="Benefits" title="Create a More Organised and Connected Practice." />
        <Cards variant="flat" items={BENEFITS} />
      </Section>

      <ModuleSection
        id="white-label"
        tone="night"
        eyebrow="White-label practice management software"
        title="One Powerful Workspace. Your Own Professional Identity."
        lead="Your clients should recognise your firm at every point of their digital experience. Our proposed white-label software model is designed to support your professional branding."
        items={['Your Firm Logo', 'Your Brand Colours', 'Your Business Domain', 'Your Client Portal', 'Your Internal Roles', 'Your Branded Application']}
        note="Branding, integrations and deployment options are subject to the agreed software scope."
      >
        <Actions><Btn href="/technology/#white-label" variant="outline">Explore White-Label Software</Btn></Actions>
      </ModuleSection>

      <Section id="pricing" tone="mist">
        <Head eyebrow="Pricing and one-time licensing" title="What Does CA Practice Management Software Cost?" lead="Software pricing depends on your firm size, selected modules, implementation scope, customisation and support requirements. CA Mitra’s proposed licensing model focuses on a one-time software licence with separately defined ongoing services." />
        <div className="grid g2">
          {PRICING.map(([icon, title, lead, items, action]) => (
            <article key={title} className="card rv">
              <div className="card-top"><span className="ic"><Icon name={icon} /></span></div>
              <h3 className="h3">{title}</h3>
              <p>{lead}</p>
              <ul className="sol-list">{items.map((item) => <li key={item}><Icon name="Check" size={15} />{item}</li>)}</ul>
              <TextLink href="#demo">{action}</TextLink>
            </article>
          ))}
        </div>
        <Note>Licence rights, source code ownership, hosting, data portability and maintenance obligations will be defined in the final commercial agreement.</Note>
        <Actions><Btn href="#demo" className="practice-wrap-button">Get a Custom Software Quotation</Btn></Actions>
      </Section>

      <Section id="security">
        <Head eyebrow="Data security and confidentiality" title="Responsible Technology for Sensitive Financial Information." lead="Chartered Accountants handle confidential client records and sensitive financial information. Responsible information management is therefore central to our software development approach." />
        <Cards variant="flat" items={SECURITY} />
        <Note>These are core development requirements. Implemented security controls and infrastructure arrangements will be reviewed before production deployment.</Note>
      </Section>

      <Section id="implementation" tone="mist" className="practice-process practice-implementation">
        <Head eyebrow="Implementation and onboarding" title="From Your Existing Practice to a Connected Workspace." />
        <Steps label="Implementation and onboarding" items={IMPLEMENTATION} />
        <Note>Implementation may take several weeks or longer depending on production readiness, custom development, data migration and testing. A project-specific schedule will be provided after the requirements assessment.</Note>
      </Section>

      <Section id="comparison">
        <Head title="A More Structured Way to Manage Your CA Firm." />
        <Compare caption="Traditional manual practice management and CA Mitra’s proposed software" head={['Practice requirement', 'Traditional manual systems', 'CA Mitra’s proposed software']} rows={COMPARISON} />
        <Note>Our objective is to bring operational responsibilities together without compromising your firm’s professional independence.</Note>
      </Section>

      <Section id="who-its-for" tone="mist">
        <Head eyebrow="Who should use this software?" title="Whether You Are Starting Out or Scaling Up." />
        <Audience items={AUDIENCE} />
        <Note>Consider adopting practice management technology when manual follow-ups, expanding workloads or scattered client information begin to limit your firm’s operational efficiency.</Note>
      </Section>

      <Section id="ecosystem">
        <Head eyebrow="Why choose CA Mitra?" title="More Than a CRM. A Connected Professional Ecosystem." lead="Developed by Arquette Digital in Bangalore, our CRM for Chartered Accountants is part of a wider technology and professional networking ecosystem." />
        <Chips items={['CA-Focused Development', 'Configurable Professional Workflows', 'Independent Firm Branding', 'Proposed Perpetual Licensing', 'Connected Technology Solutions', 'Implementation & Technical Support', 'Professional Networking Ecosystem', 'National & International Vision']} />
        <p className="lead practice-ecosystem-note">Our approach focuses on building technology around the needs and workflows of Chartered Accountants.</p>
        <div className="practice-related">
          <Head as="h3" title="One Ecosystem. Connected Technology." lead="Explore additional technology solutions as your practice requirements evolve." />
          <Cards cols={4} variant="flat" items={RELATED} />
          <Actions><Btn href="/technology/" variant="outline" className="practice-wrap-button">Explore the Technology Ecosystem</Btn></Actions>
        </div>
      </Section>

      <VisionBand
        id="vision"
        eyebrow="National and international vision"
        title="Empowering Accounting Practices Beyond Boundaries."
        text={['Beginning with Chartered Accountants in Bangalore and across India, our vision is to develop adaptable accounting practice management software that can support professionals across different geographical markets.']}
        pillars={[['MapPin', 'Indian Roots'], ['Layers', 'Adaptable Software'], ['Globe', 'International Vision']]}
        chips={[['MapPin', 'India'], ['Globe', 'Global vision']]}
        note="International deployment will depend on regional accounting requirements, regulatory frameworks and software readiness."
      />

      <Section id="demo" tone="mist">
        <div className="practice-demo">
          <div>
            <Head eyebrow="Book a software demo" title="See How CA Mitra Can Support Your Practice." lead="Tell us about your firm, current operations and software requirements. Explore the platform through a personalised demonstration." />
            <Note>The working demonstration shows current capabilities. Module availability, implementation scope and pricing can be discussed with our team.</Note>
          </div>
          <div className="form-card rv">
            <LazyForm form="practiceDemo" footnote="Explore current software capabilities, implementation options and pricing before making a decision." />
          </div>
        </div>
      </Section>

      <Faq items={FAQS} />

      <FinalCta
        eyebrow="Build the Practice You Envision"
        title="Your Clients. Your Team. Your Practice. One Connected Workspace."
        text={[
          'Discover CA practice management software designed around professional responsibilities, independent firm identities and the future of Chartered Accountancy.',
          'Spend less time managing disconnected systems and build a more organised foundation for your practice.',
        ]}
        actions={<><Btn href="#demo" event="software_demo_click" eventParams={{ placement: 'practice_management_final' }}>Book a Demo</Btn><Btn href="/contact/?topic=demo" variant="outline" className="practice-wrap-button">Talk to Our Technology Team</Btn></>}
        note="CA Mitra · An initiative by Arquette Digital · www.camitra.in"
      />
    </>
  )
}
