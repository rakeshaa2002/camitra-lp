// Join the Network — professional membership registration.
// Copy: "Join the Network" (page 08, sections 01–18).
import JsonLd from '@/components/JsonLd'
import LazyForm from '@/components/forms/LazyForm'
import { Section, Head, Btn, Cards, Steps, Faq, FinalCta, PageHero, Split, Prose, TextLink, Eyebrow, Actions, Note, Compare, Status } from '@/components/ui'
import { Orbit, CollabDiagram } from '@/components/art'
import { VisionBand, TechBand } from '@/components/blocks'
import { pageMeta, graph, webPage } from '@/lib/seo'

const PATH = '/ca-network/join/'
const TITLE = 'Join the CA Network – Chartered Accountant Community | CA Mitra'
const DESC = 'Join the CA Mitra network to connect with Chartered Accountants across India. Explore professional collaboration, technology, learning and networking opportunities.'
const CRUMBS = [{ name: 'Home', href: '/' }, { name: 'CA Network', href: '/ca-network/' }, { name: 'Join the Network', href: PATH }]
export const metadata = pageMeta({ title: TITLE, description: DESC, path: PATH })

const FAQS = [
  ['What is the CA Mitra Network?', 'CA Mitra is a professional ecosystem being developed to connect Chartered Accountants and CA firms through networking, technology, education, collaboration and professional development.'],
  ['How can I join the CA network?', 'Complete the membership registration form with your professional details and interests. Eligible applicants will undergo the applicable review and onboarding process.'],
  ['Is CA Mitra membership free?', 'Membership pricing has not yet been finalised. Any applicable charges will be communicated before membership confirmation.'],
  ['Can CA students join the community?', 'CA students and articles can register their interest in relevant educational, career and professional development sections.'],
  ['Can Chartered Accountants outside Bangalore join?', 'Yes. CA Mitra is designed with a nationwide focus, connecting professionals across different cities and states in India as the network develops.'],
  ['Is purchasing CA Mitra software mandatory?', 'No compulsory software purchase is proposed for professional membership. Technology solutions can be evaluated separately according to your requirements.'],
  ['Can international accounting professionals register?', 'International professionals can express their interest. Participation will depend on future market expansion, professional eligibility and applicable regulations.'],
  ['Is CA Mitra an official ICAI platform?', 'No. CA Mitra is an independent professional networking and technology initiative by Arquette Digital. It does not represent or imply official ICAI affiliation.'],
]

export default function Join() {
  return (
    <>
      <JsonLd data={graph(webPage({ path: PATH, name: TITLE, description: DESC, crumbs: CRUMBS }))} />

      <PageHero
        crumbs={CRUMBS}
        eyebrow="One profession. One connected community."
        title="Join the CA Network. Connect with a World of Possibilities."
        lead="Join the CA Mitra network, a professional ecosystem being built for Chartered Accountants and CA firms to connect, collaborate and grow. Discover opportunities for professional networking, technology adoption, continuous learning and knowledge exchange within a dedicated community that values expertise, trust and professional independence across India and beyond."
        actions={<><Btn href="#register">Join the Network</Btn><Btn href="#benefits" variant="outline" arrow={false}>Explore Membership Benefits</Btn></>}
        foot={<span className="tagline-dot"><strong>Connecting Expertise. Empowering Growth.</strong></span>}
        art={<Orbit label="Professionals who can join CA Mitra: Chartered Accountants, CA firms, newly qualified CAs, students and articles, educators and international professionals" nodes={[['UserCheck', 'Chartered Accountants'], ['Building2', 'CA Firms & Partners'], ['Award', 'Newly Qualified'], ['GraduationCap', 'Students & Articles'], ['Library', 'Educators'], ['Globe', 'International']]} />}
      />

      {/* 02 What is membership */}
      <Section id="membership">
        <Split media={
          <div className="arquette-quote" style={{ background: 'linear-gradient(150deg, var(--night), var(--indigo))', border: 0, boxShadow: 'var(--shadow-lg)' }}>
            <p>Every Chartered Accountant deserves access to a professional community where knowledge, experience and meaningful relationships can come together.</p>
            <small>CA Mitra membership</small>
          </div>
        }>
          <Eyebrow>Your professional journey. A wider community.</Eyebrow>
          <h2 className="h2">What Is CA Mitra Membership?</h2>
          <Prose>{[
            'CA Mitra membership is designed to connect professionals at different stages of their careers through a dedicated CA platform. An initiative by Arquette Digital, CA Mitra brings together the vision of professional networking, technology, education, events and collaboration within one ecosystem.',
            'Whether you are establishing an independent practice, working with an accounting firm or exploring your next professional opportunity, the network is intended to support your journey.',
          ]}</Prose>
          <TextLink href="/ca-network/">Discover the CA Mitra Network</TextLink>
        </Split>
      </Section>

      {/* 03 Five steps */}
      <Section id="steps" tone="mist">
        <Head center eyebrow="Your connection starts here" title="Join the CA Network in Five Simple Steps." />
        <Steps label="How to join the CA network" items={[
          ['Register Your Interest', 'Share your basic professional information and contact details.'],
          ['Complete Professional Verification', 'Complete the applicable professional identity and eligibility checks.'],
          ['Create Your Professional Profile', 'Establish your professional identity within the community.'],
          ['Explore the Network', 'Discover available professional connections, resources and opportunities.'],
          ['Connect, Collaborate and Grow', 'Participate in relevant discussions, learning and professional development activities.'],
        ]} />
        <Note className="center">Our proposed onboarding process prioritises accurate professional information and meaningful participation.</Note>
        <Actions center><Btn href="#register">Start Your Registration</Btn></Actions>
      </Section>

      {/* 04 Find your place */}
      <Section id="who">
        <Head eyebrow="One community. Different professional journeys." title="Find Your Place Within CA Mitra." />
        <Cards items={[
          ['UserCheck', 'Individual Chartered Accountants', 'Connect with peers, establish your professional identity and explore opportunities for collaboration.'],
          ['Building2', 'CA Firms & Partners', 'Develop professional relationships and explore resources that support your practice.'],
          ['Award', 'Newly Qualified Chartered Accountants', 'Build your professional network, learn from experienced practitioners and explore career opportunities.'],
          ['GraduationCap', 'CA Students & Articles', 'Access relevant learning, career development and educational opportunities through dedicated community sections.'],
          ['Library', 'Professional Educators', 'Contribute to professional learning, educational discussions and knowledge-sharing initiatives.'],
          ['Globe', 'International Accounting Professionals', 'Explore future cross-border professional connections and shared learning opportunities.'],
        ]} />
        <Note>Membership eligibility and access will depend on professional qualifications, membership category and applicable requirements.</Note>
      </Section>

      {/* 05 Benefits */}
      <Section id="benefits" tone="mist">
        <Head center eyebrow="More than a membership" title="A Community That Supports Your Professional Growth." lead="Joining a professional community should offer meaningful value beyond creating a profile." />
        <Cards variant="flat" items={[
          ['Network', 'Professional Networking', 'Establish relationships with Chartered Accountants across different industries and locations.'],
          ['BadgeCheck', 'Professional Identity', 'Create an authorised professional profile that reflects your qualifications and background.'],
          ['Handshake', 'Collaboration Opportunities', 'Explore relationships with professionals who bring complementary knowledge and experience.'],
          ['Cpu', 'Technology & Innovation', 'Discover digital tools designed around the changing needs of CA practices.'],
          ['BookOpen', 'Continuous Learning', 'Explore educational resources, professional discussions and development programmes.'],
          ['Briefcase', 'Career Opportunities', 'Discover relevant professional roles and career development opportunities.'],
        ]} />
        <Actions center><Btn href="#register">Become Part of the Community</Btn></Actions>
      </Section>

      {/* 06 Connections */}
      <Section id="connections">
        <Split reverse media={<CollabDiagram />}>
          <Eyebrow>Connecting complementary expertise</Eyebrow>
          <h2 className="h2">Meaningful Connections. Lasting Professional Relationships.</h2>
          <Prose>{[
            'Professional growth often begins with the right conversation. Through the CA community, members will be able to explore relationships with independent practitioners, firm partners and professionals with different areas of experience.',
            'Our approach encourages knowledge exchange and appropriate professional collaboration while respecting individual responsibilities and firm independence.',
          ]}</Prose>
          <TextLink href="/ca-network/collaboration/">Explore Professional Collaboration</TextLink>
        </Split>
      </Section>

      {/* 07 Technology */}
      <TechBand
        eyebrow="Empowering the modern CA practice"
        title="Your Expertise, Supported by Technology."
        text={['CA Mitra’s wider technology ecosystem is designed around the everyday operational needs of Chartered Accountants and accounting practices.']}
        items={['CA Practice Management Software', 'Accounting ERP', 'Professional Website Development', 'Branded Android Applications', 'AI & Business Automation', 'Digital Transformation']}
        note="Members can explore relevant solutions as they become available, based on their individual or firm-level requirements."
        actions={<Btn href="/technology/">Discover Technology Solutions</Btn>}
      />

      {/* 08 Learning */}
      <Section id="learning">
        <div className="sec-top-actions">
          <Head eyebrow="Knowledge without boundaries" title="Keep Learning. Keep Moving Forward." lead="The Chartered Accountancy profession continues to evolve. Staying connected with new ideas, professional developments and emerging technologies is an important part of that journey. CA Mitra’s learning ecosystem aims to support students, newly qualified professionals and experienced practitioners." />
          <div className="rv"><Status kind="planned">Planned</Status></div>
        </div>
        <Cards cols={4} variant="flat" items={[['Library', 'Professional Knowledge Resources'], ['GraduationCap', 'CA Foundation, Intermediate & Final Learning'], ['Lightbulb', 'Workshops & Educational Sessions'], ['Newspaper', 'Industry Insights & Publications']]} />
        <Actions><Btn href="/academy/" variant="outline">Explore CA Mitra Academy</Btn></Actions>
      </Section>

      {/* 09 Events */}
      <Section id="events" tone="mist">
        <div className="sec-top-actions">
          <Head eyebrow="Taking professional connections beyond the screen" title="Meet. Exchange Ideas. Build Relationships." lead="Professional communities become stronger when people come together. CA Mitra plans to create opportunities for members to participate in professional discussions, industry conferences, workshops and networking events — meaningful spaces for conversation, learning and professional development." />
          <div className="rv"><Status kind="planned">Planned</Status></div>
        </div>
        <Cards cols={4} variant="flat" items={[['Users', 'Professional Meetups'], ['Presentation', 'National Conferences'], ['Lightbulb', 'Industry Workshops'], ['Video', 'Online Webinars']]} />
        <Actions><Btn href="/events/" variant="outline">Explore Events & Conferences</Btn></Actions>
      </Section>

      {/* 10 National and international */}
      <VisionBand
        eyebrow="Rooted in India. Built with a global vision."
        title="One Profession. A World of Connections."
        text={[
          'From independent Chartered Accountants in Bangalore to established CA firms in India, CA Mitra aims to connect professionals across cities, industries and regions.',
          'Our long-term vision extends towards an internationally connected Chartered Accountant community supported by knowledge, technology and professional relationships.',
        ]}
        pillars={[['Users', 'Professional Community'], ['MapPin', 'National Connectivity'], ['Globe', 'International Vision']]}
        note="International participation will develop according to market readiness and applicable professional requirements."
      />

      {/* 11–12 When to join, cost */}
      <Section id="when">
        <div className="grid g2">
          <article className="card rv" style={{ padding: 36 }}>
            <Eyebrow>Your professional future starts here</Eyebrow>
            <h2 className="h2" style={{ marginBottom: 16 }}>When Should You Join the CA Network?</h2>
            <p>CA Mitra is suitable for professionals who want to build meaningful relationships, discover new knowledge or explore technology for their practices.</p>
            <p>Whether you are starting your professional journey, managing an established firm or looking for Chartered Accountant communities near you, our network aims to provide a relevant environment for professional development.</p>
            <Actions><Btn href="#register">Register Your Interest</Btn></Actions>
          </article>
          <article className="card rv" style={{ padding: 36 }}>
            <Eyebrow>Transparent membership</Eyebrow>
            <h2 className="h2" style={{ marginBottom: 16 }}>What Does It Cost to Join CA Mitra?</h2>
            <p>Membership options are being designed around the different needs of individual professionals, CA firms and students. Any applicable membership charges will be communicated before registration is confirmed.</p>
            <p>Optional software, educational programmes, events and technology solutions may have separate charges. You can register your interest and explore the membership options relevant to your professional requirements.</p>
            <Actions><Btn href="/contact/?topic=membership" variant="outline">Explore Membership Options</Btn></Actions>
          </article>
        </div>
      </Section>

      {/* 13 After you join */}
      <Section id="after" tone="mist">
        <Head center eyebrow="From registration to community participation" title="What Happens After You Join?" />
        <Steps label="What happens after you join" items={[
          ['Registration Received', 'Your professional information is received for review.'],
          ['Eligibility Review', 'Applicable professional and membership details are checked.'],
          ['Profile Setup', 'Your approved professional information is prepared.'],
          ['Membership Confirmation', 'Eligible membership is confirmed according to platform availability.'],
          ['Community Participation', 'Explore available resources and professional networking opportunities.'],
        ]} />
        <Note className="center">Activation depends on eligibility, information completeness and verification requirements. Members will receive information regarding the next steps.</Note>
      </Section>

      {/* 14 Trust */}
      <Section id="trust">
        <Head eyebrow="Trust first. Always." title="Your Identity. Your Independence. Your Community." />
        <Cards cols={4} variant="flat" items={[
          ['Lock', 'Professional Confidentiality', 'Confidential client and professional information must remain protected.'],
          ['Fingerprint', 'Independent Identity', 'Retain your professional name, practice ownership and responsibilities.'],
          ['Eye', 'Information Privacy', 'Professional information must be handled with appropriate privacy controls.'],
          ['Scale', 'Ethical Participation', 'Community engagement must respect applicable professional and regulatory requirements.'],
        ]} />
        <Note>CA Mitra is an independent professional networking and technology initiative by Arquette Digital. Membership does not replace professional qualifications, regulatory obligations or independent judgement.</Note>
      </Section>

      {/* 15 Comparison */}
      <Section id="different" tone="mist">
        <Head center eyebrow="Built around the profession" title="More Than a Conventional Professional Network." lead="CA Mitra aims to bring the different aspects of a Chartered Accountant’s professional journey together within one dedicated ecosystem." />
        <Compare caption="General networking platforms compared with CA Mitra’s ecosystem vision" head={['Feature', 'General networking platform', 'CA Mitra’s ecosystem vision']} rows={[
          ['Professional community', 'Multiple industries', 'Chartered Accountancy focused'],
          ['Firm networking', 'General', 'Profession-specific'],
          ['CA firm directory', 'Varies', 'Dedicated directory'],
          ['Practice management software', 'Usually separate', 'Integrated technology vision'],
          ['Education and learning', 'General', 'CA-focused academy'],
          ['Professional events', 'Varies', 'Profession-focused'],
          ['Career opportunities', 'Multiple industries', 'Accounting and CA careers'],
          ['International connectivity', 'General', 'Professional accounting relationships'],
        ]} />
        <Note className="center">Our purpose is to help professionals connect with the people, knowledge and technology they need throughout their careers.</Note>
      </Section>

      {/* 16 Registration form */}
      <Section id="register">
        <Head center eyebrow="Become part of something meaningful" title="Join the CA Mitra Network." lead="Take the first step towards a more connected professional journey." />
        <div className="form-card rv" style={{ maxWidth: 920, margin: '0 auto' }}>
          <LazyForm form="join" footnote="Your professional information will be handled in accordance with applicable privacy policies." />
        </div>
      </Section>

      <Faq items={FAQS} tone="mist" />

      <FinalCta
        eyebrow="One profession. A connected future."
        title="Your Expertise Belongs to a Wider Community."
        text="Become part of a professional ecosystem that values trust, encourages innovation and brings Chartered Accountants together through meaningful relationships."
        tagline="Rooted in India. Built with a Global Vision."
        actions={<><Btn href="#register">Join the Network</Btn><Btn href="/ca-network/list-your-firm/" variant="outline" event="list_firm_click" eventParams={{ placement: 'join_final' }}>List Your Firm</Btn></>}
        note="Connecting Expertise. Empowering Growth. · CA Mitra · An initiative by Arquette Digital"
      />
    </>
  )
}
