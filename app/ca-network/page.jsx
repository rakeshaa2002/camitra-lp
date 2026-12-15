// CA Network — the pillar page for professional networking and membership.
// Copy: "CA Mitra — CA Network Page" (sections 01–16).
import Icon from '@/components/Icon'
import JsonLd from '@/components/JsonLd'
import LazyForm from '@/components/forms/LazyForm'
import { Section, Head, Btn, Cards, Steps, Faq, FinalCta, PageHero, Split, Prose, TextLink, Eyebrow, Actions, Note, Compare, Status } from '@/components/ui'
import { Globe, CollabDiagram } from '@/components/art'
import { VisionBand, TechBand, DirectorySearch, Audience } from '@/components/blocks'
import { pageMeta, graph, webPage } from '@/lib/seo'

const PATH = '/ca-network/'
const TITLE = 'CA Network India – Connect with CA Firms – CA Mitra'
const DESC = 'Join the CA Mitra network to connect with Chartered Accountants and CA firms in India. Explore professional collaboration, technology and growth opportunities.'
const CRUMBS = [{ name: 'Home', href: '/' }, { name: 'CA Network', href: PATH }]
export const metadata = pageMeta({ title: TITLE, description: DESC, path: PATH })

const FAQS = [
  ['What is the CA Mitra Network?', 'The CA Mitra Network is a professional connectivity initiative by Arquette Digital, designed to bring Chartered Accountants and CA firms together through networking, technology, professional collaboration, education and business development opportunities.'],
  ['Who can join the CA network?', 'The network is designed primarily for qualified Chartered Accountants, independent practitioners and CA firms. Students, articles, accounting professionals and educators can participate through relevant sections of the wider ecosystem.'],
  ['How much does it cost to join CA Mitra?', 'Membership pricing and available plans will be communicated as the platform develops. Technology solutions, software licences, digital services and other optional offerings may have separate charges.'],
  ['Can I list my CA firm on the platform?', 'Eligible firms will be able to create professional profiles once the directory functionality is launched. Listings will be subject to professional verification and applicable ethical requirements.'],
  ['Is CA Mitra available outside Bangalore?', 'Yes, the platform is being designed with a nationwide focus rather than being restricted to Bangalore. Its long-term vision also includes international professional connectivity.'],
  ['Will joining CA Mitra help my firm find new clients?', 'The proposed directory is intended to improve professional discoverability and make relevant information more accessible. However, client acquisition cannot be guaranteed, and all discovery activities must follow applicable professional requirements.'],
  ['Does joining the network require purchasing CA Mitra software?', 'Professional networking and technology solutions are intended to serve different needs within the ecosystem. Software packages can be evaluated separately based on your firm’s requirements.'],
  ['Is CA Mitra an accounting firm or an official ICAI platform?', 'No. CA Mitra is an independent technology and professional networking initiative by Arquette Digital. It is not a Chartered Accountancy firm or an official platform of the Institute of Chartered Accountants of India.'],
]

export default function CaNetwork() {
  return (
    <>
      <JsonLd data={graph(webPage({ path: PATH, name: TITLE, description: DESC, crumbs: CRUMBS }))} />

      <PageHero
        crumbs={CRUMBS}
        eyebrow="CA Mitra Network"
        title="A CA Network Built to Connect, Collaborate and Grow."
        lead="CA Mitra is a professional network designed to connect Chartered Accountants and CA firms across India through collaboration, knowledge exchange, technology and professional opportunities. Developed by Arquette Digital, the platform aims to strengthen independent practices, build lasting professional relationships and create opportunities for growth beyond geographical boundaries."
        actions={<><Btn href="/ca-network/join/" event="network_join_click" eventParams={{ placement: 'network_hero' }}>Join the Network</Btn><Btn href="/ca-network/list-your-firm/" variant="outline" event="list_firm_click" eventParams={{ placement: 'network_hero' }}>List Your Firm</Btn></>}
        foot={<span className="tagline-dot"><strong>Connecting Expertise. Empowering Growth.</strong></span>}
        art={<Globe label="Professional network connecting Chartered Accountants across India" chips={[['MapPin', 'Bengaluru'], ['MapPin', 'Hyderabad'], ['MapPin', 'Mumbai'], ['Globe', 'Beyond borders'], ['Users', 'Chartered Accountants']]} />}
      />

      {/* 02 About the network */}
      <Section id="about">
        <Split media={
          <div className="arquette-quote" style={{ background: 'linear-gradient(150deg, var(--night), var(--indigo))', border: 0, boxShadow: 'var(--shadow-lg)' }}>
            <p>Our purpose is not to replace individual practices. It is to strengthen them through meaningful connections and access to relevant resources.</p>
            <small>The CA Mitra Network</small>
          </div>
        }>
          <Eyebrow>One profession. Shared possibilities.</Eyebrow>
          <h2 className="h2">What Is the CA Mitra Network?</h2>
          <Prose>{[
            'Professional expertise becomes more valuable when it is connected with the right people, knowledge and opportunities. The CA Mitra Network is an initiative by Arquette Digital to bring Chartered Accountants and accounting firms together within a dedicated professional ecosystem.',
            'Independent practitioners and established firms often operate within their existing professional circles. Finding collaborators, accessing specialised expertise or discovering new technology can require considerable time and effort.',
            'CA Mitra aims to bridge these gaps by creating a shared platform where professionals can build relationships, exchange knowledge and explore opportunities while maintaining their independent identities.',
          ]}</Prose>
          <TextLink href="/about/">Discover Our Vision</TextLink>
        </Split>
      </Section>

      {/* 03 How the network works */}
      <Section id="how-it-works" tone="mist">
        <Head center eyebrow="Simplifying professional connections" title="Your Expertise. A Wider Professional Network." lead="Joining a professional ecosystem should be straightforward. Our proposed onboarding process is designed to help Chartered Accountants establish their presence and participate in the network." />
        <Steps label="How the CA Mitra network works" items={[
          ['Register Your Interest', 'Share your professional or firm details to begin your journey with CA Mitra.'],
          ['Professional Verification', 'Complete the applicable identity and professional credential checks.'],
          ['Create Your Professional Profile', 'Present your firm’s background, areas of practice and professional information.'],
          ['Discover & Connect', 'Explore participating firms, professionals and relevant collaboration opportunities.'],
          ['Participate & Grow', 'Access technology solutions, professional events, educational resources and business development opportunities as they become available.'],
        ]} />
        <Actions center><Btn href="/ca-network/join/" event="network_join_click" eventParams={{ placement: 'network_steps' }}>Get Started</Btn></Actions>
      </Section>

      {/* 04 Networking and collaboration */}
      <Section id="networking">
        <Head eyebrow="Built around meaningful relationships" title="Connections That Go Beyond Introductions." lead="A strong CA community is built on more than professional profiles. It creates opportunities for people to learn from one another, exchange ideas and work together where their expertise complements each other. The CA Mitra ecosystem is being developed around six areas of professional engagement." />
        <Cards items={[
          ['Users', 'Professional Networking', 'Connect with Chartered Accountants across different regions, practice areas and levels of experience.'],
          ['Handshake', 'Firm-to-Firm Collaboration', 'Explore professional relationships and collaborative assignments where permitted.'],
          ['Lightbulb', 'Knowledge Exchange', 'Share practical insights, industry developments and professional experiences.'],
          ['HeartHandshake', 'Professional Partnerships', 'Discover opportunities to establish relationships with independent and multi-partner firms.'],
          ['Cpu', 'Technology Collaboration', 'Explore digital solutions and innovations that address common practice management challenges.'],
          ['Globe', 'International Connectivity', 'Build towards cross-border relationships, knowledge sharing and professional cooperation.'],
        ]} />
        <Actions><Btn href="/ca-network/collaboration/" variant="outline">Explore Professional Collaboration</Btn></Actions>
      </Section>

      {/* 05 Benefits */}
      <Section id="benefits" tone="mist">
        <Head center eyebrow="Creating value through connections" title="More Than a Network. A Foundation for Growth." lead="Professional growth requires access to the right people, reliable information and suitable technology. CA Mitra brings these elements together to support the changing needs of accounting practices." />
        <Cards variant="flat" items={[
          ['TrendingUp', 'Expand Your Professional Reach', 'Build relationships beyond your immediate city or existing professional circle.'],
          ['Fingerprint', 'Maintain Your Independent Identity', 'Participate in a wider ecosystem while retaining your firm’s name, ownership and professional independence.'],
          ['Compass', 'Discover Relevant Opportunities', 'Explore collaboration, recruitment, learning and professional development opportunities.'],
          ['LayoutDashboard', 'Access Modern Technology', 'Discover software, automation and digital infrastructure designed around CA firm operations.'],
          ['BadgeCheck', 'Strengthen Professional Visibility', 'Establish a consistent digital identity through professionally compliant profiles and communication.'],
          ['Newspaper', 'Stay Connected with Industry Developments', 'Engage with professional discussions, educational resources, events and emerging industry trends.'],
        ]} />
        <Note className="center">Our approach prioritises long-term professional relationships rather than short-term promotional activity. Every connection should have the potential to create meaningful professional value.</Note>
      </Section>

      {/* 06 Who can join */}
      <Section id="who-can-join">
        <Head eyebrow="Designed for every professional journey" title="Different Practices. One Connected Profession." lead="The network is designed to accommodate professionals at different stages of their careers, regardless of the size or structure of their practice." />
        <Audience items={[
          ['UserCheck', 'Independent Chartered Accountants', 'Build professional connections, discover relevant resources and explore opportunities to strengthen your practice.'],
          ['Building2', 'Small & Medium CA Firms', 'Access technology, professional relationships and operational solutions that support sustainable development.'],
          ['Landmark', 'Established & Multi-Partner Firms', 'Explore professional collaborations, advanced technology and opportunities across different regions and industries.'],
          ['GraduationCap', 'Newly Qualified Chartered Accountants', 'Establish your professional identity, build meaningful relationships and discover opportunities for career or practice development.'],
        ]} />
        <Note>CA students, articles, educators and accounting professionals can also engage with relevant sections of the wider CA Mitra ecosystem.</Note>
        <Actions><Btn href="/ca-network/join/" variant="outline" event="network_join_click" eventParams={{ placement: 'network_who' }}>Find Your Place in the Network</Btn></Actions>
      </Section>

      {/* 07 Directory */}
      <Section id="directory" tone="mist">
        <Split media={
          <div className="dir-teaser">
            <DirectorySearch cities={[]} compact />
            <p>Proposed directory interface · search Chartered Accountants or CA firms</p>
          </div>
        }>
          <Eyebrow>Discover professional expertise</Eyebrow>
          <h2 className="h2">Making Professional Connections More Accessible.</h2>
          <Prose>{[
            'Finding the right professional connection should not depend entirely on personal introductions or geographical proximity.',
            'Our proposed directory of CA firms in India is designed to help professionals and businesses discover relevant firms through structured professional information. From Bangalore and Mumbai to Delhi, Hyderabad, Chennai and emerging business centres, the platform aims to bring professional profiles together in one accessible destination.',
          ]}</Prose>
          <Actions>
            <Btn href="/ca-network/firms/">Explore CA Firm Directory</Btn>
            <Btn href="/ca-network/list-your-firm/" variant="outline" event="list_firm_click" eventParams={{ placement: 'network_directory' }}>List Your Firm</Btn>
          </Actions>
          <Note>Each published firm profile will contain relevant, verified professional information and remain subject to applicable professional ethics and listing requirements.</Note>
        </Split>
      </Section>

      {/* 08 Firm-to-firm collaboration */}
      <Section id="collaboration">
        <Split reverse media={<CollabDiagram />}>
          <Eyebrow>Expertise through collaboration</Eyebrow>
          <h2 className="h2">Independent Practices. Collective Possibilities.</h2>
          <Prose>{[
            'Different firms bring different strengths to the profession. Some specialise in taxation, while others focus on assurance, corporate advisory, accounting or financial management. CA Mitra aims to encourage connections between professionals with complementary expertise.',
            'By bringing firms together, the platform can support knowledge sharing, professional discussions and appropriate collaborative engagements without compromising the independence or confidentiality of participating practices.',
            'Areas of collaboration may include industry-specific knowledge, technology implementation, research, professional development and eligible joint assignments.',
          ]}</Prose>
          <TextLink href="/ca-network/collaboration/">Explore Collaboration Opportunities</TextLink>
        </Split>
      </Section>

      {/* 09 Technology */}
      <TechBand
        eyebrow="Connectivity meets innovation"
        title="Helping Connected Firms Become Connected Practices."
        text={[
          'A professional network creates greater value when it is supported by the right infrastructure. Through Arquette Digital, CA Mitra is developing technology solutions that address everyday practice management challenges, from organising client documents and monitoring deadlines to employee management, accounting and billing.',
          'These solutions are intended to support your firm’s independent identity and operational requirements.',
        ]}
        items={['CA Practice Management Software', 'Accounting ERP', 'Professional Websites', 'Branded Android Applications', 'AI & Business Automation', 'Digital Transformation']}
        actions={<><Btn href="/technology/">Explore Technology Solutions</Btn><Btn href="/contact/?topic=demo" variant="outline" event="software_demo_click" eventParams={{ placement: 'network_technology' }}>Request a Software Demo</Btn></>}
      />

      {/* 10 Events */}
      <Section id="events">
        <div className="sec-top-actions">
          <Head eyebrow="Taking connections beyond the screen" title="Meaningful Conversations. Lasting Professional Relationships." lead={[
            'Professional relationships often develop through shared experiences. CA Mitra plans to complement digital networking with opportunities for Chartered Accountants to meet, learn and exchange ideas.',
            'Our events ecosystem will focus on professional meetups, conferences, seminars, workshops and online discussions addressing relevant industry developments — spaces where established practitioners, young professionals and industry specialists can engage in constructive conversations.',
          ]} />
          <div className="rv"><Status kind="planned">Planned</Status></div>
        </div>
        <Cards cols={4} variant="flat" items={[['Presentation', 'National Conferences'], ['Users', 'Professional Meetups'], ['Lightbulb', 'Industry Workshops'], ['Video', 'Online Webinars']]} />
        <Actions><Btn href="/events/" variant="outline">Discover Events & Conferences</Btn></Actions>
      </Section>

      {/* 11 National and international vision */}
      <VisionBand
        eyebrow="Local expertise. Global perspective."
        title="Connecting India. Building Beyond Borders."
        text={[
          'India’s Chartered Accountancy profession brings together diverse expertise, industries and professional experiences. CA Mitra begins with the vision of connecting these professionals across the country.',
          'Our long-term ambition extends towards international professional collaboration, knowledge exchange and technology adoption. We believe geographical boundaries should not limit opportunities to learn, innovate and establish meaningful professional relationships.',
        ]}
        pillars={[['MapPin', 'National Connectivity'], ['Globe', 'International Collaboration'], ['Sparkles', 'Shared Innovation']]}
        tagline="Rooted in India. Built with a Global Vision."
        note="International collaboration is part of our expansion vision, with professional engagements subject to relevant jurisdictional and regulatory requirements."
      />

      {/* 12 What makes CA Mitra different */}
      <Section id="different">
        <Head center eyebrow="Beyond conventional networking" title="A Professional Ecosystem. Not Just a Directory." lead="General networking platforms help professionals establish connections. Conventional directories help people find firms. CA Mitra aims to bring these capabilities together with technology, education and professional development." />
        <Compare caption="Conventional directories compared with CA Mitra’s ecosystem model" head={['Capabilities', 'Conventional directories', 'CA Mitra’s ecosystem model']} rows={[
          ['Professional profiles', 'Usually available', 'Planned'],
          ['Professional discovery', 'Usually available', 'Planned'],
          ['Firm-to-firm collaboration', 'Varies', 'Core focus'],
          ['Dedicated CA technology', 'Generally separate', 'Integrated vision'],
          ['White-label software', 'Generally separate', 'Under development'],
          ['Digital transformation', 'Varies', 'Through Arquette Digital'],
          ['Professional events', 'Varies', 'Planned'],
          ['Education and career opportunities', 'Generally separate', 'Planned'],
          ['International collaboration', 'Varies', 'Long-term vision'],
        ]} />
        <Note className="center">Our objective is to build an environment where professional connectivity supports a firm’s wider development, rather than ending with a directory listing.</Note>
      </Section>

      {/* 13 Independence, privacy and trust */}
      <Section id="trust" tone="mist">
        <Head eyebrow="Built on professional values" title="Your Practice. Your Identity. Your Independence." lead="Trust is fundamental to the Chartered Accountancy profession. CA Mitra is designed around the principle that joining a professional ecosystem should not require a firm to surrender its independent identity or control over confidential information." />
        <Cards cols={4} variant="flat" items={[
          ['Lock', 'Confidentiality', 'Professional and client information must be handled through appropriate privacy and security controls.'],
          ['Fingerprint', 'Independent Identity', 'Participating firms retain their own professional identity and business ownership.'],
          ['ShieldCheck', 'Professional Verification', 'The proposed directory will use applicable professional credential checks before publishing profiles.'],
          ['Scale', 'Ethical Participation', 'Professional engagement and platform activities must respect applicable ethical and regulatory requirements.'],
        ]} />
        <Note>CA Mitra operates as a technology and professional connectivity initiative. Participating Chartered Accountants remain responsible for their independent professional engagements and obligations.</Note>
      </Section>

      {/* 14 Membership registration */}
      <Section id="register">
        <div className="split split-start">
          <div className="split-copy rv">
            <Eyebrow>Your next professional connection starts here</Eyebrow>
            <h2 className="h2">Become Part of CA Mitra.</h2>
            <Prose>{[
              'Whether you are establishing an independent practice or managing an experienced team, CA Mitra invites you to be part of a wider professional vision.',
              'Register your interest to explore networking, technology, professional development and collaboration opportunities as the ecosystem grows.',
            ]}</Prose>
            <ul className="contact-points">
              {[['UserPlus', 'Register your interest', 'Takes about two minutes.'], ['ShieldCheck', 'Verification later', 'Credentials are checked in a secure step before anything is published.'], ['Mail', 'We contact you', 'Our team shares the next steps as the network develops.']].map(([i, t, d]) => (
                <li key={t} className="contact-point"><span className="ic"><Icon name={i} /></span><div><strong>{t}</strong><p>{d}</p></div></li>
              ))}
            </ul>
          </div>
          <div className="form-card rv">
            <h3 className="h3" style={{ marginBottom: 20 }}>Join the CA Mitra Network</h3>
            <LazyForm form="network" footnote="Membership options, eligibility requirements and any applicable charges will be communicated transparently as the network develops." />
          </div>
        </div>
      </Section>

      <Faq items={FAQS} tone="mist" />

      <FinalCta
        eyebrow="The future is connected"
        title="Stronger Together. Ready for Tomorrow."
        text="Be part of a professional ecosystem that values expertise, encourages collaboration and creates opportunities for meaningful growth."
        actions={<><Btn href="/ca-network/join/" event="network_join_click" eventParams={{ placement: 'network_final' }}>Join the Network</Btn><Btn href="/partner-with-us/" variant="outline">Partner With Us</Btn></>}
        note="CA Mitra — An initiative by Arquette Digital"
      />
    </>
  )
}
