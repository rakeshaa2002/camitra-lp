// About Us — brand identity and trust page.
// Copy: "CA Mitra — About Us, Website Content Series / Page 09" (sections 01–16).
// The founder's message, purpose, mission and vision need the founder's approval before publishing (publishing note).
import Icon from '@/components/Icon'
import JsonLd from '@/components/JsonLd'
import { Section, Head, Btn, Cards, Steps, Faq, FinalCta, PageHero, Split, Prose, Eyebrow, Actions, Note, Compare } from '@/components/ui'
import { Orbit } from '@/components/art'
import { VisionBand, TechBand, Audience } from '@/components/blocks'
import { ARQUETTE_URL } from '@/lib/site'
import { pageMeta, graph, organization, webPage } from '@/lib/seo'

const PATH = '/about/'
const TITLE = 'About CA Mitra – Connecting Chartered Accountants & CA Firms'
const DESC = 'Discover CA Mitra, a professional ecosystem by Arquette Digital connecting Chartered Accountants through networking, technology, education and collaboration.'
const CRUMBS = [{ name: 'Home', href: '/' }, { name: 'About Us', href: PATH }]
export const metadata = pageMeta({ title: TITLE, description: DESC, path: PATH })

const PURPOSE = [
  ['Compass', 'Our purpose', 'Empower the People Who Empower Businesses.', 'To connect professional expertise with meaningful opportunities, reliable technology and resources that help Chartered Accountants focus on their best work.'],
  ['Rocket', 'Our mission', 'Connect. Enable. Empower.', 'To empower Chartered Accountants and CA firms through professional connectivity, intelligent technology, education, collaboration and sustainable practice development.'],
  ['Globe', 'Our vision', 'A Globally Connected Professional Ecosystem.', 'To build a trusted ecosystem where accounting professionals can connect, collaborate, learn and grow beyond geographical boundaries.'],
]

// Status labels match the homepage ecosystem cards.
const PILLARS = [
  ['Network', 'Professional Networking', 'A dedicated CA network designed to connect Chartered Accountants and firms through professional discovery, knowledge exchange and collaboration.', { href: '/ca-network/', cta: 'Explore CA Network', status: ['Registering interest', 'live'] }],
  ['Cpu', 'Technology & Innovation', 'Practice management software, accounting ERP, professional websites, branded applications and emerging automation solutions.', { href: '/technology/', cta: 'Explore Technology', status: ['Demo available', 'live'] }],
  ['MonitorSmartphone', 'Digital Transformation', 'Digital infrastructure and practice development solutions designed around the evolving requirements of accounting firms.', { href: '/digital-growth/', cta: 'Explore Digital Growth', status: ['Available', 'live'] }],
  ['GraduationCap', 'Education & Learning', 'A learning ecosystem supporting CA Foundation, Intermediate and Final students alongside professional development initiatives.', { href: '/academy/', cta: 'Explore Academy', status: ['Planned', 'planned'] }],
  ['CalendarDays', 'Events & Conferences', 'Professional meetups, conferences, workshops and knowledge-sharing initiatives that encourage meaningful relationships.', { href: '/events/', cta: 'Explore Events', status: ['Planned', 'planned'] }],
  ['Briefcase', 'Career Opportunities', 'A dedicated environment for discovering professional roles, articleship opportunities and career development resources.', { href: '/careers/', cta: 'Explore Careers', status: ['Planned', 'planned'] }],
]

const FAQS = [
  ['What is CA Mitra?', 'It is a professional ecosystem being developed to connect Chartered Accountants and CA firms through networking, technology, education, events and collaboration.'],
  ['Who founded CA Mitra?', 'CA Mitra is an initiative by Arquette Digital, founded by Akash O M, with a vision to connect and empower the Chartered Accountancy profession.'],
  ['Where is CA Mitra based?', 'The initiative originates from Bangalore, Karnataka, India, with a nationwide focus and a long-term international vision.'],
  ['Is CA Mitra a Chartered Accountancy firm?', 'No. It is an independent professional networking and technology initiative. It does not directly provide regulated Chartered Accountancy services.'],
  ['What does it cost to join the platform?', 'Membership pricing is being developed. Any applicable charges will be communicated before registration is confirmed. Optional technology and educational offerings may have separate fees.'],
  ['Can I discover Chartered Accountants near me?', 'The proposed professional directory is designed to support location-based discovery of eligible Chartered Accountants and firms as approved listings become available.'],
  ['Can international accounting professionals participate?', 'International participation forms part of our long-term vision and will depend on market readiness, professional eligibility and applicable local regulations.'],
  ['Is CA Mitra affiliated with ICAI?', 'No. CA Mitra is an independent initiative by Arquette Digital and does not claim official affiliation with or endorsement by ICAI.'],
]

export default function About() {
  return (
    <>
      <JsonLd data={graph(organization(), webPage({ path: PATH, name: TITLE, description: DESC, type: 'AboutPage', crumbs: CRUMBS }))} />

      {/* 01 Hero */}
      <PageHero
        crumbs={CRUMBS}
        eyebrow="About CA Mitra"
        title="About CA Mitra — One Profession. A World of Possibilities."
        lead="CA Mitra is a professional ecosystem developed by Arquette Digital to connect Chartered Accountants and CA firms through networking, technology, education and collaboration. Rooted in Bangalore with a national focus and international vision, we aim to empower accounting professionals while respecting their independent identities and professional responsibilities."
        actions={<><Btn href="#ecosystem" arrow={false}>Explore Our Ecosystem</Btn><Btn href="/ca-network/join/" variant="outline" event="network_join_click" eventParams={{ placement: 'about_hero' }}>Join the Network</Btn></>}
        foot={<><span className="tagline-dot"><strong>Connecting Expertise. Empowering Growth.</strong></span><span>An initiative by Arquette Digital</span></>}
        art={<Orbit label="The CA Mitra ecosystem: professional networking, technology, digital transformation, education, events and careers, connected around CA Mitra" nodes={[['Network', 'Networking'], ['Cpu', 'Technology'], ['MonitorSmartphone', 'Digital Growth'], ['GraduationCap', 'Education'], ['CalendarDays', 'Events'], ['Briefcase', 'Careers']]} />}
      />

      {/* 02 Who we are */}
      <Section id="who-we-are">
        <Split media={
          <div className="journey">
            <h3>One connected ecosystem</h3>
            <ul>
              {[['Network', 'Professional networking'], ['LayoutDashboard', 'Practice management technology'], ['MonitorSmartphone', 'Digital transformation'], ['GraduationCap', 'Education'], ['CalendarDays', 'Events'], ['Briefcase', 'Career development']].map(([i, t]) => (
                <li key={t}><span className="ic"><Icon name={i} /></span><span><strong>{t}</strong></span></li>
              ))}
            </ul>
          </div>
        }>
          <Eyebrow>Connecting people, knowledge and technology</Eyebrow>
          <h2 className="h2">Building a More Connected Chartered Accountancy Profession.</h2>
          <Prose>{[
            'Chartered Accountants play an important role in helping businesses navigate financial decisions, regulatory responsibilities and growth.',
            'Yet the professionals supporting these businesses often manage their own practices through disconnected systems, limited professional networks and fragmented resources.',
            'CA Mitra is being built to address this gap.',
            'We are creating a dedicated CA platform that brings professional networking, practice management technology, digital transformation, education, events and career development into one connected ecosystem.',
            'Our focus is on empowering the profession rather than replacing it.',
            'We believe every Chartered Accountant should have access to the relationships, knowledge and technology needed to develop a sustainable professional practice.',
          ]}</Prose>
        </Split>
      </Section>

      {/* 03 The story behind CA Mitra */}
      <Section id="story" tone="mist">
        <Split reverse media={
          <div className="word-card">
            <span className="word-label">The name</span>
            <p className="word">Mitra</p>
            <p className="word-means">means <strong>friend</strong></p>
            <p className="word-text">Reflecting our intention to become a dependable professional and technology partner throughout the Chartered Accountancy journey.</p>
          </div>
        }>
          <Eyebrow>The idea that started it all</Eyebrow>
          <h2 className="h2">Every Great Practice Deserves the Right Support.</h2>
          <Prose>{[
            'The idea behind our platform comes from a simple observation: professional expertise alone does not solve every challenge of running a modern practice.',
            'Managing teams, organising documents, meeting deadlines, adopting technology and building professional relationships all require time and attention.',
            'For many independent practitioners and smaller firms, finding the right resources can be difficult.',
            'We envisioned an ecosystem where Chartered Accountants could connect with other professionals, discover relevant technology and access opportunities for continuous development without losing their independent identity.',
            'That vision forms the foundation of CA Mitra.',
            'The word Mitra means friend — reflecting our intention to become a dependable professional and technology partner throughout the Chartered Accountancy journey.',
          ]}</Prose>
        </Split>
      </Section>

      {/* 04 Purpose, mission and vision (the footer links to #vision) */}
      <Section id="vision">
        <Head center title="Our Purpose, Mission and Vision" />
        <div className="grid g3">
          {PURPOSE.map(([icon, label, title, text]) => (
            <article key={label} className="card mvv rv">
              <span className="ic"><Icon name={icon} /></span>
              <p className="mvv-label">{label}</p>
              <h3 className="h3">{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </Section>

      {/* 05 Core values */}
      <Section id="values" tone="mist">
        <Head center eyebrow="The principles that define us" title="What We Believe In Shapes Everything We Build." />
        <Cards variant="flat" items={[
          ['ShieldCheck', 'Trust', 'Build relationships through transparency, responsible technology and professional integrity.'],
          ['Eye', 'Clarity', 'Make information, technology and professional opportunities easier to understand.'],
          ['Handshake', 'Partnership', 'Create meaningful relationships founded on mutual respect and shared objectives.'],
          ['Target', 'Precision', 'Prioritise accuracy, attention to detail and accountability in everything we develop.'],
          ['Lightbulb', 'Innovation', 'Explore practical technology that addresses genuine professional challenges.'],
          ['Fingerprint', 'Professional Independence', 'Respect every professional’s identity, judgement, ownership and responsibilities.'],
        ]} />
        <Note className="center">Our values guide the way we design products, develop professional relationships and build our community.</Note>
      </Section>

      {/* 06 The six pillars */}
      <Section id="ecosystem">
        <Head center eyebrow="One connected professional ecosystem" title="Six Ways We Empower the Profession." />
        <Cards items={PILLARS} />
        <Note className="center">Together, these pillars form our vision for a connected Chartered Accountant community, with individual offerings becoming available as the ecosystem develops.</Note>
      </Section>

      {/* 07 Who we are building for */}
      <Section id="who-we-serve" tone="mist">
        <Head eyebrow="Every stage of the professional journey" title="Different Ambitions. One Professional Community." />
        <Audience items={[
          ['UserCheck', 'Independent Chartered Accountants', 'Build professional relationships and explore technology that supports your independent practice.'],
          ['Building2', 'CA Firms & Partners', 'Explore operational development, professional collaboration and digital transformation.'],
          ['School', 'CA Students & Newly Qualified Professionals', 'Discover relevant learning, articleship and career development opportunities.'],
          ['Earth', 'International Accounting Professionals', 'Explore future opportunities for cross-border connectivity and professional knowledge exchange.'],
        ]} />
      </Section>

      {/* 08 Technology and innovation */}
      <TechBand
        eyebrow="Built around real professional challenges"
        title="Technology Should Simplify Your Practice."
        text={[
          'Running a Chartered Accountancy firm involves more than accounting and compliance. It requires coordination between clients, employees, documents, deadlines and financial information.',
          'Our technology vision focuses on bringing these responsibilities together through practical digital solutions.',
        ]}
        items={['CA Practice Management Software', 'Accounting ERP', 'Professional Websites', 'Branded Android Applications', 'Business Process Automation', 'AI-Assisted Technology', 'Client & Team Management', 'Information Security & Access Controls']}
        note="Our goal is to reduce unnecessary administrative work and give professionals more time to focus on their responsibilities and client relationships."
        actions={<Btn href="/technology/">Discover Our Technology Solutions</Btn>}
      />

      {/* 09 National presence and international vision */}
      <VisionBand
        id="global"
        eyebrow="Our global ambition"
        title="Rooted in India. Built with a Global Vision."
        text={[
          'Beginning in Bangalore, our vision is to connect Chartered Accountants and CA firms in India across cities, industries and professional backgrounds.',
          'As the ecosystem develops, we aim to encourage international professional relationships, technology collaboration and knowledge exchange across the accounting profession.',
        ]}
        pillars={[['MapPin', 'Indian Roots'], ['Network', 'National Connectivity'], ['Globe', 'International Vision']]}
        note="International expansion will be guided by local professional requirements, regulatory frameworks and market readiness."
        chips={[['MapPin', 'Bengaluru'], ['MapPin', 'India'], ['Globe', 'International vision']]}
      />

      {/* 10 Founder's message */}
      <Section id="founder">
        <Head center eyebrow="The vision behind the brand" title="A Message from Our Founder" />
        <figure className="founder rv">
          <span className="founder-mark" aria-hidden="true">“</span>
          <blockquote>
            <p className="founder-lead">Every professional deserves the right environment to grow.</p>
            <p>Our vision is to connect Chartered Accountants with the people, knowledge and technology they need throughout their professional journey.</p>
            <p>We are building more than a digital platform. We are working towards a community where individual expertise can contribute to collective professional growth.</p>
          </blockquote>
          <figcaption>
            <span className="founder-initials" aria-hidden="true">AO</span>
            <span><strong>Akash O M</strong><small>Founder — Arquette Digital</small><small>CA Mitra Initiative</small></span>
          </figcaption>
        </figure>
      </Section>

      {/* 11 Arquette Digital (the footer and homepage link to #arquette-digital) */}
      <Section id="arquette-digital" tone="night">
        <div className="arquette">
          <div className="rv">
            <Eyebrow>The team behind the technology</Eyebrow>
            <h2 className="h2" style={{ marginBottom: 20 }}>Combining Technology, Strategy and Professional Connectivity.</h2>
            <p className="lead">CA Mitra is an initiative by Arquette Digital, a Bangalore-based digital technology and business growth agency.</p>
            <p className="lead" style={{ marginTop: 14 }}>With capabilities spanning website development, software solutions, digital strategy, branding and business transformation, Arquette Digital brings technology and business development perspectives to the ecosystem.</p>
            <p className="lead" style={{ marginTop: 14 }}>Our approach begins with understanding practical challenges and developing solutions around real professional requirements.</p>
            <p className="lead" style={{ marginTop: 14 }}>Through this initiative, we aim to build long-term value for Chartered Accountants, independent practitioners and accounting firms.</p>
            <Actions>
              <a className="btn btn-outline" href={ARQUETTE_URL} target="_blank" rel="noopener">Discover Arquette Digital<Icon name="ArrowUpRight" size={18} /></a>
            </Actions>
          </div>
          <div className="arquette-quote rv">
            <ul className="arquette-list">
              {[['Code2', 'Website development'], ['Layers', 'Software solutions'], ['Compass', 'Digital strategy'], ['Palette', 'Branding'], ['Workflow', 'Business transformation']].map(([i, t]) => (
                <li key={t}><Icon name={i} size={18} />{t}</li>
              ))}
            </ul>
            <small>Arquette Digital · Bangalore</small>
          </div>
        </div>
      </Section>

      {/* 12 Why CA Mitra */}
      <Section id="why-ca-mitra">
        <Head center eyebrow="More than a directory. More than software." title="A Professional Ecosystem Built Around Your Journey." />
        <Compare caption="Conventional standalone platforms compared with the CA Mitra ecosystem vision" head={['Capabilities', 'Conventional standalone platforms', 'Our ecosystem vision']} rows={[
          ['Professional networking', 'General professional audience', 'CA-focused community'],
          ['Firm directory', 'Business discovery', 'Professional connectivity'],
          ['Technology', 'Individual software products', 'Connected practice solutions'],
          ['Digital transformation', 'Separate providers', 'Integrated support'],
          ['Education', 'Independent learning platforms', 'CA-focused learning ecosystem'],
          ['Events', 'Separate event platforms', 'Professional community engagement'],
          ['Careers', 'General job portals', 'Accounting and CA opportunities'],
          ['International collaboration', 'Varies by platform', 'Long-term global vision'],
        ]} />
        <Note className="center">Our approach brings these different professional requirements together while respecting the independent identity of every participating firm.</Note>
      </Section>

      {/* 13 Trust, ethics and independence */}
      <Section id="trust" tone="mist">
        <Head eyebrow="Trust first. Always." title="Responsible Technology. Independent Professionals." />
        <Cards cols={4} variant="flat" items={[
          ['Scale', 'Professional Integrity', 'Respect applicable ethical and professional requirements.'],
          ['Lock', 'Confidentiality', 'Prioritise appropriate protection of sensitive information.'],
          ['Fingerprint', 'Independent Ownership', 'Preserve every firm’s professional identity and independence.'],
          ['Eye', 'Transparency', 'Communicate platform capabilities, limitations and terms clearly.'],
        ]} />
        <Note>We are an independent technology and professional networking initiative, not a Chartered Accountancy firm or an official ICAI platform. Professional engagements and decisions remain the responsibility of the respective qualified professionals.</Note>
      </Section>

      {/* 14 Roadmap */}
      <Section id="roadmap">
        <Head center eyebrow="Building for the future" title="A Vision That Continues to Evolve." />
        <Steps label="The CA Mitra roadmap" items={[
          ['Build the Professional Community', 'Establish the foundation for professional profiles, firm discovery and networking across India.'],
          ['Enable Digital Practices', 'Develop practice management technology, accounting ERP and digital infrastructure.'],
          ['Expand Professional Opportunities', 'Develop education, career resources, events and collaboration initiatives.'],
          ['Connect Beyond Borders', 'Explore international markets and professional relationships in accordance with local requirements.'],
        ]} />
        <Note className="center">Our progress will be guided by professional feedback, technology readiness and the evolving requirements of the Chartered Accountancy profession.</Note>
      </Section>

      {/* 15 FAQ */}
      <Faq items={FAQS} tone="mist" />

      {/* 16 Final */}
      <FinalCta
        eyebrow="One profession. A connected future."
        title="Together, We Can Build the Future of the Profession."
        text={[
          'We believe the future of Chartered Accountancy is connected, collaborative and supported by meaningful technology.',
          'Be part of a professional ecosystem that values expertise, respects independence and creates possibilities for collective growth.',
        ]}
        actions={<><Btn href="/ca-network/join/" event="network_join_click" eventParams={{ placement: 'about_final' }}>Join the Network</Btn><Btn href="/partner-with-us/" variant="outline">Partner With Us</Btn></>}
        note="An initiative by Arquette Digital · www.camitra.in"
      />
    </>
  )
}
