// Professional Collaboration — CA firm collaboration through the CA Mitra network.
// Copy: "Professional Collaboration" (page 07, sections 01–19).
import Icon from '@/components/Icon'
import JsonLd from '@/components/JsonLd'
import LazyForm from '@/components/forms/LazyForm'
import { Section, Head, Btn, Cards, Steps, Faq, FinalCta, PageHero, Split, Prose, TextLink, Eyebrow, Actions, Note, Compare, Chips } from '@/components/ui'
import { Orbit, CollabDiagram } from '@/components/art'
import { VisionBand, TechBand, Audience } from '@/components/blocks'
import { pageMeta, graph, webPage } from '@/lib/seo'

const PATH = '/ca-network/collaboration/'
const TITLE = 'CA Firm Collaboration & Professional Networking | CA Mitra'
const DESC = 'Explore CA firm collaboration through CA Mitra. Connect with Chartered Accountants across India, exchange professional knowledge and discover collaboration opportunities.'
const CRUMBS = [{ name: 'Home', href: '/' }, { name: 'CA Network', href: '/ca-network/' }, { name: 'Professional Collaboration', href: PATH }]
export const metadata = pageMeta({ title: TITLE, description: DESC, path: PATH })

const FAQS = [
  ['What is CA firm collaboration?', 'CA firm collaboration involves establishing professional relationships between Chartered Accountants and firms to exchange knowledge, develop complementary expertise and explore mutually agreed professional opportunities while maintaining independence.'],
  ['How can I collaborate with other CA firms through CA Mitra?', 'Register your professional details and indicate your collaboration interests. As the network develops, eligible members will be able to explore relevant professional connections.'],
  ['Can independent Chartered Accountants participate?', 'Yes. The platform is designed for eligible independent Chartered Accountants, newly qualified professionals and established CA firms.'],
  ['Is professional collaboration through CA Mitra free?', 'Membership and participation charges have not yet been finalised. Any applicable charges will be communicated before participation is confirmed.'],
  ['Can I connect with CA firms outside Bangalore?', 'Yes. CA Mitra is being developed with a nationwide focus, allowing professionals to explore relationships across different cities and regions as the network expands.'],
  ['Can Indian CA firms collaborate with international accounting professionals?', 'International professional collaboration forms part of CA Mitra’s long-term vision. Such relationships must respect the applicable qualifications, professional requirements and regulations of each jurisdiction.'],
  ['Will joining CA Mitra affect my firm’s independence?', 'No transfer of firm ownership or professional identity is intended. Participating firms remain independently responsible for their professional decisions, engagements and obligations.'],
  ['Does CA Mitra guarantee professional assignments or business opportunities?', 'No. CA Mitra aims to facilitate professional discovery and connectivity. Assignments, engagements and collaborative arrangements depend on mutual agreement, eligibility and applicable professional requirements.'],
]

export default function Collaboration() {
  return (
    <>
      <JsonLd data={graph(webPage({ path: PATH, name: TITLE, description: DESC, crumbs: CRUMBS }))} />

      <PageHero
        crumbs={CRUMBS}
        eyebrow="Professional Collaboration"
        title="CA Firm Collaboration. Independent Practices. Collective Possibilities."
        lead="CA Mitra is a professional collaboration platform being built for Chartered Accountants and CA firms to connect, exchange knowledge and explore shared opportunities. Through a dedicated professional ecosystem, we aim to encourage meaningful relationships, complementary expertise and national and international connectivity while respecting the independence of every participating practice."
        actions={<><Btn href="#ways">Explore Collaboration Opportunities</Btn><Btn href="/ca-network/join/" variant="outline" event="network_join_click" eventParams={{ placement: 'collab_hero' }}>Join the Network</Btn></>}
        foot={<span className="tagline-dot"><strong>Connecting Expertise. Empowering Growth.</strong></span>}
        art={<Orbit label="Forms of professional collaboration connected through CA Mitra" nodes={[['Handshake', 'Firm-to-Firm'], ['Lightbulb', 'Knowledge'], ['Globe', 'Cross-Border'], ['Cpu', 'Technology'], ['GraduationCap', 'Education'], ['Presentation', 'Events']]} />}
      />

      {/* 02 What is professional collaboration */}
      <Section id="what">
        <Split media={
          <div className="arquette-quote" style={{ background: 'linear-gradient(150deg, var(--night), var(--indigo))', border: 0, boxShadow: 'var(--shadow-lg)' }}>
            <p>Our purpose is not to change how firms operate or require them to merge their practices. It is to create an environment where professionals can connect while retaining their identity, independence and responsibilities.</p>
            <small>CA Mitra</small>
          </div>
        }>
          <Eyebrow>The strength of shared expertise</Eyebrow>
          <h2 className="h2">What Is Professional Collaboration?</h2>
          <Prose>{[
            'Every Chartered Accountant brings a different combination of knowledge, experience and professional perspective. When these strengths come together, they create opportunities that may be difficult to explore independently.',
            'CA firm collaboration enables independent practitioners and accounting firms to establish professional relationships, exchange knowledge and explore appropriate joint opportunities. CA Mitra is being developed to make these connections more accessible through a dedicated CA network.',
          ]}</Prose>
          <TextLink href="/ca-network/">Discover the CA Mitra Network</TextLink>
        </Split>
      </Section>

      {/* 03 Process */}
      <Section id="process" tone="mist">
        <Head center eyebrow="From professional connections to shared opportunities" title="Meaningful Collaboration Begins with the Right Connection." lead="Our proposed collaboration process is designed to help Chartered Accountants discover professionals with complementary knowledge, relevant experience and shared interests." />
        <Steps label="How collaboration works" items={[
          ['Join the Professional Network', 'Establish your professional identity by registering with CA Mitra.'],
          ['Define Your Collaboration Interests', 'Identify the areas of knowledge, technology or professional cooperation relevant to your practice.'],
          ['Discover Relevant Professionals', 'Explore eligible Chartered Accountants and firms based on their professional background and interests.'],
          ['Initiate a Professional Discussion', 'Understand shared objectives, responsibilities and potential areas of cooperation.'],
          ['Build Professional Relationships', 'Explore mutually agreed opportunities while maintaining applicable professional and ethical requirements.'],
        ]} />
        <Note className="center">Professional relationships develop through mutual understanding, clear communication and trust.</Note>
        <Actions center><Btn href="#register">Start Your Collaboration Journey</Btn></Actions>
      </Section>

      {/* 04 Ways to work together */}
      <Section id="ways">
        <Head eyebrow="Different strengths. Shared possibilities." title="Explore New Ways to Work Together." lead="Professional collaboration can take different forms depending on the interests, experience and requirements of participating firms." />
        <Cards cols={4} variant="flat" items={[
          ['Handshake', 'Firm-to-Firm Collaboration', 'Establish relationships with independent practices and firms that bring complementary professional experience.'],
          ['Lightbulb', 'Knowledge & Expertise Sharing', 'Exchange professional insights, practical knowledge and perspectives on industry developments.'],
          ['Globe', 'Cross-Border Collaboration', 'Explore international professional relationships and knowledge exchange across different markets.'],
          ['Cpu', 'Technology Collaboration', 'Share perspectives on digital transformation, practice management software and emerging technologies.'],
          ['GraduationCap', 'Education & Professional Development', 'Participate in educational initiatives, professional discussions and shared learning opportunities.'],
          ['Layers', 'Professional Resource Collaboration', 'Explore appropriate resource-sharing arrangements and professional development opportunities.'],
          ['Microscope', 'Research & Industry Contributions', 'Collaborate on educational publications, industry research and professional knowledge resources.'],
          ['CalendarDays', 'Events & Community Engagement', 'Connect through professional meetups, seminars, workshops and industry conferences.'],
        ]} />
        <Note>Each collaboration remains subject to the participating professionals’ qualifications, responsibilities and applicable regulatory requirements.</Note>
      </Section>

      {/* 05 Complementary expertise */}
      <Section id="complementary" tone="mist">
        <Split reverse media={<CollabDiagram />}>
          <Eyebrow>Independent identities. Complementary expertise.</Eyebrow>
          <h2 className="h2">Strengthening Practices Through Professional Relationships.</h2>
          <Prose>{[
            'A firm with experience in taxation may benefit from exchanging knowledge with professionals working in financial reporting, technology or international business. Similarly, an established practice entering a new market may find value in connecting with professionals familiar with that region.',
            'CA Mitra aims to make CA firm collaboration more accessible by bringing these professional backgrounds together within one ecosystem.',
          ]}</Prose>
          <Note>Participating firms retain their own professional identities, management structures and independent decision-making.</Note>
          <TextLink href="/ca-network/firms/">Discover CA Firms</TextLink>
        </Split>
      </Section>

      {/* 06 Benefits */}
      <Section id="benefits">
        <Head center eyebrow="Grow through meaningful connections" title="A Wider Network. A Stronger Professional Perspective." lead="Professional growth is not limited to acquiring clients or expanding office locations. It also involves access to knowledge, relationships and different ways of approaching professional challenges." />
        <Cards items={[
          ['Network', 'Expand Your Professional Network', 'Build relationships beyond your existing professional circles and geographical boundaries.'],
          ['BookOpen', 'Access Complementary Knowledge', 'Learn from professionals with different areas of experience and perspectives.'],
          ['Compass', 'Explore New Markets', 'Develop a better understanding of regional and international professional environments.'],
          ['Zap', 'Encourage Technology Adoption', 'Exchange ideas about digital tools, automation and modern practice management.'],
          ['HeartHandshake', 'Strengthen Professional Relationships', 'Build long-term connections through shared interests and professional understanding.'],
          ['Fingerprint', 'Maintain Your Independence', 'Participate in professional collaboration without surrendering your firm’s identity or ownership.'],
        ]} />
        <Note className="center">Our approach focuses on sustainable professional relationships rather than short-term transactional opportunities.</Note>
      </Section>

      {/* 07 Every stage */}
      <Section id="who" tone="mist">
        <Head eyebrow="One profession. Different professional journeys." title="Collaboration for Every Stage of Your Practice." />
        <Audience items={[
          ['UserCheck', 'Independent Chartered Accountants', 'Connect with fellow practitioners, exchange professional knowledge and explore relevant opportunities.'],
          ['Building2', 'Small & Medium CA Firms', 'Develop professional relationships and explore complementary knowledge and technology resources.'],
          ['Landmark', 'Established & Multi-Partner Firms', 'Explore professional cooperation across industries, locations and areas of practice.'],
          ['GraduationCap', 'Newly Qualified Chartered Accountants', 'Build professional relationships, learn from experienced peers and develop your professional identity.'],
          ['Library', 'Professional Educators & Researchers', 'Contribute to relevant educational discussions, research and knowledge-sharing initiatives.'],
          ['Earth', 'International Accounting Professionals', 'Explore cross-border professional relationships, subject to future availability and local requirements.'],
        ]} />
        <Note>Participation in specific activities will depend on professional eligibility and applicable requirements.</Note>
        <Actions><Btn href="/ca-network/join/" variant="outline" event="network_join_click" eventParams={{ placement: 'collab_who' }}>Become Part of the Community</Btn></Actions>
      </Section>

      {/* 08 National network */}
      <Section id="national">
        <Split media={
          <div className="dir-teaser">
            <p style={{ marginTop: 0, fontSize: 13, letterSpacing: '.12em', textTransform: 'uppercase', color: 'var(--bright)', fontWeight: 600, textAlign: 'left' }}>One connected professional community</p>
            <Chips items={['Bangalore', 'Mumbai', 'Delhi', 'Hyderabad', 'Chennai', 'Kolkata', 'Ahmedabad', 'Pune', 'Kochi']} icon="MapPin" className="chips-lg" />
            <p style={{ textAlign: 'left' }}>Our intended national reach across metropolitan and emerging business centres.</p>
          </div>
        }>
          <Eyebrow>Connecting India’s Chartered Accountancy profession</Eyebrow>
          <h2 className="h2">From Local Practices to a National Professional Network.</h2>
          <Prose>{[
            'India’s Chartered Accountancy profession brings together extensive knowledge across different industries, business environments and regional markets.',
            'From independent Chartered Accountants in Bangalore to established CA firms in India, CA Mitra aims to encourage connections that extend beyond traditional geographical boundaries. Whether you are looking to connect with Chartered Accountants near you or explore professional relationships in another city, our proposed directory will provide a starting point for discovery.',
          ]}</Prose>
          <TextLink href="/ca-network/firms/">Explore the CA Firm Directory</TextLink>
        </Split>
      </Section>

      {/* 09 Global */}
      <VisionBand
        eyebrow="Rooted in India. Built with a global vision."
        title="Professional Expertise Beyond Geographical Boundaries."
        text={[
          'As businesses become increasingly interconnected, accounting professionals benefit from understanding different markets, business environments and regulatory frameworks.',
          'CA Mitra’s long-term vision is to encourage international professional connectivity through knowledge exchange, technology collaboration and relationships across the wider accounting profession.',
        ]}
        pillars={[['Globe', 'Global Perspectives'], ['Route', 'Cross-Border Connections'], ['BookOpen', 'Shared Professional Knowledge']]}
        actions={<Btn href="#register" variant="outline">Register Your International Collaboration Interest</Btn>}
        note="International cooperation will develop in accordance with relevant professional qualifications, jurisdictional requirements and market readiness."
      />

      {/* 10 Technology */}
      <TechBand
        tone="white"
        eyebrow="Connecting professional knowledge with innovation"
        title="Build a More Connected Digital Practice."
        text={[
          'Technology is changing how Chartered Accountants manage information, communicate with clients and organise professional responsibilities.',
          'Through CA Mitra and Arquette Digital, firms can explore technology solutions and exchange ideas about the future of practice management.',
        ]}
        items={['CA Practice Management Software', 'Accounting ERP', 'Professional Website Development', 'Branded Android Applications', 'AI & Business Automation', 'Digital Practice Transformation', 'Professional Resource Management', 'Information Security & Privacy']}
        note="Our wider technology ecosystem aims to help firms explore digital transformation without compromising professional independence or confidential information."
        actions={<Btn href="/technology/">Explore Technology Solutions</Btn>}
      />

      {/* 11 Learning */}
      <Section id="learning" tone="mist">
        <Head eyebrow="Knowledge becomes more valuable when shared" title="Learn Together. Develop Together." lead="Every professional has something valuable to contribute to the Chartered Accountant community. CA Mitra plans to create opportunities for professionals to share practical insights, discuss industry developments and participate in continuous learning." />
        <Cards variant="flat" items={[
          ['MessagesSquare', 'Professional Discussions', 'Exchange perspectives on relevant professional and industry topics.'],
          ['Presentation', 'Expert Sessions', 'Participate in discussions led by eligible professionals and industry contributors.'],
          ['Lightbulb', 'Workshops & Seminars', 'Explore practical learning opportunities and professional development.'],
          ['Users', 'Meetups & Conferences', 'Build professional relationships through meaningful in-person and online interactions.'],
          ['Newspaper', 'Knowledge Resources', 'Explore educational articles, professional insights and research contributions.'],
          ['GraduationCap', 'Education & Learning', 'Stay connected with the wider CA Mitra academy and learning ecosystem.'],
        ]} />
        <Actions><Btn href="/events/" variant="outline">Discover Professional Events & Learning</Btn></Actions>
      </Section>

      {/* 12–13 Cost and what happens next */}
      <Section id="after">
        <div className="grid g2" style={{ marginBottom: 56 }}>
          <div className="rv">
            <Eyebrow>Transparency in every professional relationship</Eyebrow>
            <h2 className="h2" style={{ marginBottom: 18 }}>What Does Professional Collaboration Cost?</h2>
            <Prose>{[
              'CA Mitra aims to accommodate firms with different networking, learning and technology requirements. Membership options and any applicable participation charges will be communicated transparently before registration is completed.',
              'Independent professional arrangements remain the responsibility of the participating firms. Technology solutions, educational programmes and events may have separate charges depending on the offering.',
            ]}</Prose>
            <Actions><Btn href="/contact/?topic=collaboration" variant="outline">Discuss Your Collaboration Requirements</Btn></Actions>
          </div>
          <div className="rv">
            <Eyebrow>Building relationships that last</Eyebrow>
            <h2 className="h2" style={{ marginBottom: 18 }}>What Happens After You Register?</h2>
            <ol className="timeline">
              {[['1', 'Registration', 'Submit your professional details and collaboration interests.'], ['2', 'Professional Review', 'Complete the applicable eligibility and information checks.'], ['3', 'Professional Discovery', 'Explore relevant professionals and firms as network features become available.'], ['4', 'Initial Discussion', 'Understand complementary expertise and shared professional interests.'], ['5', 'Collaborative Relationship', 'Independently establish mutually agreed professional arrangements where permitted.']].map(([n, t, d]) => (
                <li key={n} className="tl"><span className="tl-year">{n}</span><div className="tl-body"><strong>{t}</strong><p>{d}</p></div></li>
              ))}
            </ol>
          </div>
        </div>
        <Note>The time required to establish a collaboration depends on professional availability, shared interests and the nature of the proposed relationship. Meaningful partnerships cannot be guaranteed or measured against a fixed timeline.</Note>
      </Section>

      {/* 14 Trust */}
      <Section id="trust" tone="mist">
        <Head eyebrow="Trust first. Professional integrity always." title="Your Professional Independence Comes First." lead="CA firm collaboration should never compromise the confidentiality, judgement or responsibilities of a Chartered Accountant. CA Mitra is being developed around principles that respect the integrity of the profession." />
        <Cards variant="flat" items={[
          ['Lock', 'Professional Confidentiality', 'Confidential client information must remain protected throughout professional interactions.'],
          ['Scale', 'Ethical Participation', 'All collaborations must respect applicable professional and regulatory requirements.'],
          ['Fingerprint', 'Independent Identity', 'Every participating firm retains its professional name, ownership and responsibilities.'],
          ['Eye', 'Information Privacy', 'Sensitive professional information should be accessible only to authorised participants.'],
          ['ClipboardCheck', 'Clear Professional Responsibilities', 'Participating professionals independently establish the scope and responsibilities of their arrangements.'],
          ['Handshake', 'Mutual Agreement', 'Professional cooperation should be based on informed consent and mutually understood terms.'],
        ]} />
        <Note>CA Mitra is an independent technology and professional connectivity initiative. It does not replace the professional judgement, regulatory obligations or independent responsibilities of Chartered Accountants.</Note>
      </Section>

      {/* 15 Comparison */}
      <Section id="different">
        <Head center eyebrow="More than a conventional network" title="An Ecosystem Designed Around the Profession." lead="General professional networking platforms connect people across industries. CA Mitra is designed specifically around the needs of Chartered Accountants and CA firms, bringing professional relationships, technology, education, events and practice development together within a dedicated CA platform." />
        <Compare caption="General networking platforms compared with CA Mitra’s ecosystem vision" head={['Professional capabilities', 'General networking platforms', 'CA Mitra’s ecosystem vision']} rows={[
          ['Professional networking', 'General audience', 'Chartered Accountancy focused'],
          ['Firm-to-firm collaboration', 'Varies', 'Core focus'],
          ['CA firm directory', 'Varies', 'Dedicated directory'],
          ['Professional profiles', 'General', 'Profession-specific'],
          ['Practice management technology', 'Usually separate', 'Integrated product vision'],
          ['Knowledge exchange', 'Broad industry focus', 'Profession-focused'],
          ['Education and learning', 'Varies', 'Dedicated academy vision'],
          ['Professional conferences', 'Varies', 'Planned'],
          ['International connectivity', 'General', 'Accounting profession focused'],
          ['Independent firm identity', 'Supported', 'Core principle'],
        ]} />
        <Note className="center">Developed by Arquette Digital, CA Mitra aims to connect professional expertise with meaningful opportunities for long-term development.</Note>
        <Actions center><Btn href="/" variant="outline">Discover the CA Mitra Ecosystem</Btn></Actions>
      </Section>

      {/* 16–17 Register */}
      <Section id="register" tone="mist">
        <div className="split split-start">
          <div className="split-copy rv">
            <Eyebrow>Your next professional connection starts here</Eyebrow>
            <h2 className="h2">Connect When You Are Ready to Take the Next Step.</h2>
            <Prose>{[
              'Professional collaboration can be valuable when you are establishing a new practice, exploring different areas of knowledge, entering new markets or evaluating technology for your firm. It can also help established practices develop wider professional relationships and participate in shared learning.',
              'Whether you are an independent Chartered Accountant in Bangalore or an established firm elsewhere in India, CA Mitra invites you to register your interest in building a more connected professional community.',
            ]}</Prose>
          </div>
          <div className="form-card rv">
            <p className="eyebrow">Connect with the CA Mitra community</p>
            <h3 className="h3" style={{ marginBottom: 6 }}>Let’s Explore the Possibilities.</h3>
            <p style={{ fontSize: 15, marginBottom: 22 }}>Share your professional information and areas of interest to begin your collaboration journey.</p>
            <LazyForm form="collaboration" footnote="Your professional information will be handled in accordance with applicable privacy and information-handling policies." />
          </div>
        </div>
      </Section>

      <Faq items={FAQS} />

      <FinalCta
        eyebrow="One profession. A world of possibilities."
        title="Independent Expertise. Collective Strength."
        text={['Be part of a professional ecosystem that values trust, respects independence and encourages meaningful collaboration across the Chartered Accountancy profession.', 'Together, we can build a more connected professional community across India and beyond.']}
        actions={<><Btn href="#ways">Explore Collaboration Opportunities</Btn><Btn href="/ca-network/join/" variant="outline" event="network_join_click" eventParams={{ placement: 'collab_final' }}>Join the Network</Btn></>}
        note="CA Mitra · An initiative by Arquette Digital"
      />
    </>
  )
}
