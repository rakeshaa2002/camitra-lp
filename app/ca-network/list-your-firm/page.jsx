// List Your Firm — turns Chartered Accountants and CA firm partners into registered members.
// Copy: "List Your Firm — Website content, SEO strategy & development specification".
// No pricing, free-listing promises or paid ranking benefits until the commercial model is approved.
import Icon from '@/components/Icon'
import JsonLd from '@/components/JsonLd'
import LazyForm from '@/components/forms/LazyForm'
import { Section, Head, Btn, Cards, Steps, Faq, FinalCta, PageHero, Split, Prose, TextLink, Eyebrow, Actions, Note, Compare, Status } from '@/components/ui'
import { Globe, ProfilePreview } from '@/components/art'
import { VisionBand, TechBand, Audience } from '@/components/blocks'
import { pageMeta, graph, webPage } from '@/lib/seo'

const PATH = '/ca-network/list-your-firm/'
const TITLE = 'CA Firm Listing – List Your CA Firm on CA Mitra'
const DESC = 'List your CA firm on CA Mitra. Build your professional presence, connect with Chartered Accountants and explore technology and collaboration opportunities.'
const CRUMBS = [{ name: 'Home', href: '/' }, { name: 'CA Network', href: '/ca-network/' }, { name: 'List Your Firm', href: PATH }]
export const metadata = pageMeta({ title: TITLE, description: DESC, path: PATH })

const FAQS = [
  ['How can I list my CA firm on CA Mitra?', 'Register your interest by providing your firm’s basic details and authorised contact information. Eligible profiles will undergo applicable professional verification and review before publication.'],
  ['Is CA firm listing free?', 'Listing and membership charges have not yet been finalised. Any applicable fees will be communicated transparently before registration is completed.'],
  ['Can independent Chartered Accountants register?', 'Yes. The proposed network is designed for eligible independent practitioners and established CA firms, subject to professional registration and applicable practice requirements.'],
  ['Can I list my firm if it is located outside Bangalore?', 'Yes. CA Mitra is being developed with a national focus. Firms from different cities and states across India can register their interest. International participation will depend on future expansion and relevant professional requirements.'],
  ['How long does it take to approve a firm profile?', 'The timeline depends on the completeness of submitted information, verification requirements and internal review. Applicants will be informed about the next steps and any additional information required.'],
  ['Will listing my firm help me appear in searches such as “Chartered Accountant near me”?', 'Eligible, published profiles may be discoverable through location-based directory searches and search engines. However, publication does not guarantee Google rankings, enquiries or new clients.'],
  ['Is it mandatory to purchase CA Mitra software to register?', 'Professional networking and technology solutions are intended to address different requirements. Software and digital services can be evaluated separately according to your firm’s needs.'],
  ['Is CA Mitra associated with ICAI?', 'CA Mitra is an independent initiative by Arquette Digital. It is not an official ICAI platform or a formally registered professional network unless such status is separately obtained.'],
]

export default function ListYourFirm() {
  return (
    <>
      <JsonLd data={graph(webPage({ path: PATH, name: TITLE, description: DESC, crumbs: CRUMBS }))} />

      <PageHero
        crumbs={CRUMBS}
        eyebrow="Your expertise. A wider network."
        title="CA Firm Listing. Connect Your Practice to a World of Opportunities."
        lead="CA Mitra’s CA firm listing initiative is designed for Chartered Accountants and accounting practices seeking a professional digital presence, meaningful connections and wider opportunities. Join a dedicated ecosystem that brings professional discovery, collaboration, technology and practice development together while respecting your firm’s independent identity and professional responsibilities."
        actions={<><Btn href="#register">Register Your Firm</Btn><Btn href="/ca-network/" variant="outline">Explore the CA Network</Btn></>}
        foot={<span className="tagline-dot"><strong>Connecting Expertise. Empowering Growth.</strong></span>}
        art={<div className="stack-art"><Globe chips={[['Users', 'CA community'], ['Handshake', 'Collaboration']]} label="Your firm connected to a wider professional network" /><ProfilePreview compact /></div>}
      />

      {/* 02 What is CA firm listing */}
      <Section id="what">
        <Split media={
          <div className="journey">
            <h3>A profession-focused listing</h3>
            <ul>
              {[['Building2', 'Built for CA practices', 'Not another general business category'], ['Fingerprint', 'Your firm stays yours', 'Same name, ownership and independence'], ['Network', 'More than a listing', 'Networking, technology and collaboration connected']].map(([i, t, s]) => (
                <li key={t}><span className="ic"><Icon name={i} /></span><span><strong>{t}</strong><small>{s}</small></span></li>
              ))}
            </ul>
          </div>
        }>
          <Eyebrow>Establish your professional presence</Eyebrow>
          <h2 className="h2">What Is CA Firm Listing on CA Mitra?</h2>
          <Prose>{[
            'Your firm’s professional identity represents years of knowledge, experience and commitment. That identity should be accessible to the wider professional community.',
            'CA Mitra’s directory initiative is being developed to help Chartered Accountants establish structured professional profiles within a dedicated CA platform. Unlike a general business directory, our approach focuses on the needs of Chartered Accountancy practices. It brings professional information, networking, technology and collaboration into a connected ecosystem.',
            'Whether you operate independently or manage an established multi-partner firm, CA Mitra aims to help you participate in a wider professional community without changing your firm’s name, ownership or independence.',
          ]}</Prose>
          <TextLink href="/ca-network/firms/">Explore the CA Firm Directory</TextLink>
        </Split>
      </Section>

      {/* 03 Five steps */}
      <Section id="how-it-works" tone="mist">
        <Head center eyebrow="Simple onboarding. Professional standards." title="Establish Your Presence in Five Steps." lead="Our proposed registration process is designed to help firms participate in the network through appropriate professional checks and a structured onboarding experience." />
        <Steps label="How firm listing works" items={[
          ['Register Your Interest', 'Submit your firm’s basic information and authorised contact details.'],
          ['Complete Professional Verification', 'Provide applicable professional membership and firm registration details for review.'],
          ['Create Your Firm Profile', 'Prepare factual information about your practice, professional background and office locations.'],
          ['Profile Review & Approval', 'Complete the applicable information, eligibility and professional ethics checks.'],
          ['Become Part of the Network', 'Once approved and published, participate in available professional discovery and networking opportunities.'],
        ]} />
        <Note className="center">Public information is published only after the required review and authorisation.</Note>
        <Actions center><Btn href="#register">Start Your Registration</Btn></Actions>
      </Section>

      {/* 04 Profile types */}
      <Section id="profile-types">
        <Head eyebrow="Designed for different practice structures" title="Every Practice Has Its Own Identity." lead="The Chartered Accountancy profession includes independent practitioners, partnerships and established firms with multiple offices. Our proposed listing structure accommodates these differences." />
        <Cards cols={4} items={[
          ['UserRound', 'Individual Practitioner Profile', 'For eligible independent Chartered Accountants looking to establish their professional presence.'],
          ['Building2', 'CA Firm Profile', 'For registered Chartered Accountancy practices presenting authorised professional information.'],
          ['Users', 'Multi-Partner Firm Profile', 'For firms with multiple partners, professional teams and areas of practice.'],
          ['MapPin', 'Multi-Location Firm Profile', 'For eligible practices operating across different cities or office locations.'],
        ]} />
        <Note>Each profile type will be subject to applicable eligibility requirements and professional publication rules.</Note>
      </Section>

      {/* 05 Benefits */}
      <Section id="benefits" tone="mist">
        <Head center eyebrow="Professional value beyond a directory" title="Your Practice. Your Identity. Greater Possibilities." lead="A CA firm listing should offer more than a place to display contact information. It should connect your practice to resources and relationships that support its long-term development." />
        <Cards variant="flat" items={[
          ['Search', 'Professional Discoverability', 'Make accurate information about your firm accessible within a dedicated professional directory.'],
          ['Network', 'Wider Professional Network', 'Explore connections with Chartered Accountants across different regions and practice areas.'],
          ['Handshake', 'Collaboration Opportunities', 'Discover professionals with complementary knowledge and experience.'],
          ['Fingerprint', 'Independent Brand Identity', 'Retain your firm’s professional name, identity and ownership.'],
          ['Cpu', 'Technology Enablement', 'Explore practice management software, accounting ERP and digital transformation solutions.'],
          ['GraduationCap', 'Continuous Professional Development', 'Stay connected with relevant learning opportunities, industry discussions and professional events.'],
        ]} />
        <Note className="center">Our focus is on creating meaningful professional connections, not promising enquiries, assignments or financial outcomes.</Note>
        <Actions center><Btn href="#register">Become Part of CA Mitra</Btn></Actions>
      </Section>

      {/* 06 Profile preview and planned capabilities */}
      <Section id="profile">
        <Split align="start" media={<ProfilePreview />}>
          <Eyebrow>Represent your practice with clarity</Eyebrow>
          <h2 className="h2">A Professional Profile That Reflects Your Firm.</h2>
          <Prose>Each approved firm profile is intended to present relevant professional information in a clear, consistent and accessible format.</Prose>
          <div className="grid g2" style={{ marginTop: 24, gap: 10 }}>
            {[['Link2', 'Unique profile URL', 'Dedicated public page for the firm'], ['FileText', 'Professional information', 'Structured firm details'], ['MapPin', 'Office locations', 'Authorised location information'], ['ExternalLink', 'Website integration', 'Link to approved firm website'], ['PenLine', 'Profile management', 'Request updates to published information'], ['ShieldCheck', 'Verification status', 'Display completed checks'], ['LineChart', 'Profile analytics', 'Understand profile activity'], ['Users', 'Professional connections', 'Explore permitted networking opportunities']].map(([i, t, d]) => (
              <div key={t} className="area" style={{ alignItems: 'flex-start', padding: 14 }}>
                <span className="ic"><Icon name={i} size={19} /></span>
                <span><strong style={{ display: 'block', fontSize: 14.5 }}>{t}</strong><small style={{ color: 'var(--muted)', fontSize: 13, fontWeight: 400 }}>{d}</small></span>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 18 }}><Status kind="planned">Planned profile capabilities</Status></div>
          <Note>Every firm should have control over the accuracy of its published information through an authorised profile management process.</Note>
          <TextLink href="/ca-network/firms/sample-firm-profile/">Preview the full profile template</TextLink>
        </Split>
      </Section>

      {/* 07 Who */}
      <Section id="who" tone="mist">
        <Head eyebrow="One profession. Different journeys." title="Built for Chartered Accountants at Every Stage." />
        <Audience items={[
          ['UserCheck', 'Independent Chartered Accountants', 'Establish your professional presence and connect with the wider CA community.'],
          ['Building2', 'Small & Medium CA Firms', 'Explore professional relationships, technology adoption and operational development.'],
          ['Landmark', 'Established CA Firms', 'Participate in professional networking and explore wider collaboration opportunities.'],
          ['GraduationCap', 'Newly Qualified Chartered Accountants', 'Begin building your professional identity and relationships as your practice develops.'],
        ]} />
        <Note>Eligibility for public practitioner or firm listings will depend on applicable professional registration, practice status and regulatory requirements.</Note>
      </Section>

      {/* 08 Cost */}
      <Section id="cost">
        <Head eyebrow="Transparency at every step" title="What Does It Cost to List Your Firm?" lead={[
          'Every practice has different requirements. Some firms may primarily want professional networking, while others may be interested in technology, digital transformation or operational development. CA Mitra’s proposed membership structure is designed to accommodate these different needs.',
          'Membership options, listing eligibility and any applicable charges will be communicated before registration is completed. Additional technology and digital services can be evaluated separately based on your firm’s requirements.',
        ]} />
        <Cards items={[
          ['Network', 'Professional Network', 'Professional connectivity and eligible profile participation.'],
          ['Cpu', 'Technology Solutions', 'CRM, ERP, websites and application development.'],
          ['TrendingUp', 'Practice Development', 'Digital transformation and professional resources.'],
        ]} />
        <Actions><Btn href="/contact/?topic=listing" variant="outline">Discuss Your Firm’s Requirements</Btn></Actions>
      </Section>

      {/* 09 After you register */}
      <Section id="after" tone="mist">
        <Head center eyebrow="From registration to professional presence" title="What Happens After You Register?" lead="Once your registration is received, the onboarding process will focus on reviewing the information required to establish your professional profile." />
        <Steps label="What happens after you register" items={[
          ['Registration Received', 'Your submitted details enter the onboarding process.'],
          ['Information Review', 'Relevant firm and professional details are reviewed.'],
          ['Verification', 'Additional information may be requested where necessary.'],
          ['Profile Approval', 'The profile is reviewed against applicable publication requirements.'],
          ['Profile Publication', 'Approved profiles become eligible for publication once the directory is operational.'],
        ]} />
        <Note className="center">The publication timeline will depend on information completeness, verification and internal review. Applicants should receive clear updates throughout the process. Professional accuracy is more important than publishing profiles without appropriate checks.</Note>
      </Section>

      {/* 10 Trust */}
      <Section id="trust">
        <Head eyebrow="Trust is fundamental" title="Your Firm Remains Yours." lead="Joining a professional network should not compromise the independence, confidentiality or ownership of your practice. CA Mitra is being developed around the principle that firms should remain in control of their professional identity and confidential business information." />
        <Cards variant="flat" items={[
          ['Lock', 'Professional Confidentiality', 'Public profile information must remain separate from confidential client and accounting records.'],
          ['KeyRound', 'Controlled Information Access', 'Sensitive registration information should be restricted to authorised review processes.'],
          ['Fingerprint', 'Independent Firm Ownership', 'Participating firms retain their own name, management and professional responsibilities.'],
          ['Scale', 'Ethical Participation', 'Professional profiles and engagement activities must follow applicable requirements.'],
          ['ShieldCheck', 'Transparent Verification', 'Verification should identify information checked without implying an endorsement.'],
          ['UserCog', 'Authorised Profile Management', 'Only appropriately authorised representatives should manage published firm information.'],
        ]} />
        <Note>CA Mitra is an independent technology and professional networking initiative. Professional engagements remain the responsibility of independently engaged Chartered Accountants and firms.</Note>
      </Section>

      {/* 11 Ecosystem */}
      <TechBand
        id="ecosystem"
        eyebrow="More than a professional listing"
        title="A Connected Ecosystem Built Around Your Practice."
        text={[
          'Managing a modern practice requires more than technical expertise. It also involves technology, people, knowledge, communication and professional relationships. CA Mitra brings these requirements together through a profession-focused ecosystem developed by Arquette Digital.',
          'A CA firm listing is intended to be the starting point of a wider professional relationship, connecting your practice to relevant technology and development opportunities.',
        ]}
        items={['CA Practice Management Software', 'Accounting ERP', 'Professional Website Development', 'Branded Android Applications', 'AI & Business Automation', 'Professional Recruitment', 'Events & Conferences', 'Education & Learning']}
        note="These solutions are part of our wider product and service vision, with individual offerings available according to their development and launch status."
        actions={<Btn href="/technology/">Explore Our Ecosystem</Btn>}
      />

      {/* 12 Comparison */}
      <Section id="different">
        <Head center eyebrow="Understanding the difference" title="A Professional Ecosystem, Not Just a Business Directory." lead="CA Mitra is designed around professional relationships rather than treating CA firms as another general business category." />
        <Compare caption="General directories compared with the CA Mitra proposed ecosystem" head={['Feature', 'General directory', 'CA Mitra proposed ecosystem']} rows={[
          ['Target audience', 'Multiple industries', 'Chartered Accountancy profession'],
          ['Professional profiles', 'General business information', 'Profession-specific information'],
          ['Professional verification', 'Varies', 'Dedicated review framework'],
          ['Firm collaboration', 'Varies', 'Core vision'],
          ['Practice management software', 'Usually separate', 'Integrated product vision'],
          ['White-label technology', 'Generally separate', 'Under development'],
          ['Education and training', 'Varies', 'Dedicated academy vision'],
          ['Professional events', 'Varies', 'Planned'],
          ['Recruitment and articleship', 'Usually separate', 'Planned'],
          ['International networking', 'Varies', 'Long-term vision'],
        ]} />
        <Note className="center">Our approach aims to support the wider development of a practice, not simply the publication of a business profile.</Note>
      </Section>

      {/* 13 Global vision */}
      <VisionBand
        eyebrow="Rooted in India. Built with a global vision."
        title="Your Local Expertise. A Wider Professional World."
        text={[
          'From independent practices in Bangalore to established CA firms in India, our vision is to make professional connections more accessible across cities, industries and regions.',
          'As CA Mitra develops, we aim to encourage international professional relationships, shared knowledge and technology collaboration across the wider accounting profession.',
        ]}
        pillars={[['MapPin', 'National Presence'], ['Network', 'Professional Connectivity'], ['Globe', 'Global Vision']]}
        note="International expansion will depend on local professional regulations, market readiness and appropriate qualifications."
      />

      {/* 14 Registration */}
      <Section id="register" tone="mist">
        <Head center eyebrow="Take the next step in your professional journey" title="Build Your Presence When You Are Ready to Grow." lead={[
          'Consider registering your interest with CA Mitra if you are establishing a new practice, exploring professional collaboration, developing your firm’s digital presence or evaluating technology to improve everyday operations. Established firms can also participate to explore wider professional relationships, knowledge exchange and technology opportunities.',
          'Whether your immediate priority is networking or your long-term objective is digital transformation, CA Mitra is being built to support different stages of professional development.',
        ]} />
        <div className="rv"><LazyForm form="firm" height={760} /></div>
      </Section>

      <Faq items={FAQS} />

      <FinalCta
        eyebrow="Your next professional connection starts here"
        title="Your Expertise Deserves a Wider Network."
        text="Become part of a vision that brings Chartered Accountants together through trust, technology, professional collaboration and shared opportunities."
        actions={<><Btn href="#register">Register Your Firm</Btn><Btn href="/contact/?topic=listing" variant="outline">Connect With Our Team</Btn></>}
        note="CA Mitra · An initiative by Arquette Digital"
      />
    </>
  )
}
