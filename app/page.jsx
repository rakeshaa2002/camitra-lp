// Homepage — CA Mitra: Connecting Expertise. Empowering Growth.
// Copy: "CA Mitra – Complete Homepage Content" (sections 01–16). Future capabilities are labelled as planned.
import Icon from '@/components/Icon'
import JsonLd from '@/components/JsonLd'
import { Section, Head, Btn, Cards, Chips, Faq, FinalCta, PageHero, Split, Prose, TextLink, Status, Eyebrow, Actions, Note } from '@/components/ui'
import { Orbit, Globe } from '@/components/art'
import { VisionBand, TechBand, DirectorySearch } from '@/components/blocks'
import { ALL_CITIES } from '@/content/directory'
import { pageMeta, graph, organization, website, webPage } from '@/lib/seo'

const TITLE = 'CA Mitra – Connecting Chartered Accountants & CA Firms'
const DESC = 'Connect with CA firms across India through CA Mitra. Discover professional networking, practice management software, digital growth, education and events.'
export const metadata = pageMeta({ title: TITLE, description: DESC, path: '/' })

const PILLARS = [
  ['Network', 'Professional Network', 'Build meaningful professional relationships, discover CA firms and explore opportunities for collaboration.', { href: '/ca-network/', cta: 'Explore Network', status: ['Registering interest', 'live'] }],
  ['Cpu', 'Technology & Innovation', 'Simplify firm operations through integrated CRM, accounting ERP, applications and intelligent automation.', { href: '/technology/', cta: 'Explore Technology', status: ['Demo available', 'live'] }],
  ['MonitorSmartphone', 'Digital Transformation', 'Establish your firm’s digital identity through websites, applications and professional communication.', { href: '/digital-growth/', cta: 'Discover Solutions', status: ['Available', 'live'] }],
  ['GraduationCap', 'Education & Learning', 'Support professional journeys through CA courses, practical training and continuous learning.', { href: '/academy/', cta: 'Explore Academy', status: ['Planned', 'planned'] }],
  ['CalendarDays', 'Events & Experiences', 'Connect through conferences, professional meetups, workshops and industry conversations.', { href: '/events/', cta: 'Discover Events', status: ['Planned', 'planned'] }],
  ['Briefcase', 'Careers & Opportunities', 'Bring firms, qualified professionals and aspiring Chartered Accountants closer together.', { href: '/careers/', cta: 'Explore Careers', status: ['Planned', 'planned'] }],
]

const FAQS = [
  ['What is CA Mitra?', 'CA Mitra is a professional networking and technology ecosystem developed by Arquette Digital to connect Chartered Accountants and CA firms through collaboration, practice management software, digital transformation, education and professional opportunities.'],
  ['Who can join the CA Mitra network?', 'The platform is designed for Chartered Accountants, CA firms, articles, accounting professionals, CA students, educators and relevant industry partners.'],
  ['Does CA Mitra provide CRM software for Chartered Accountants?', 'Yes. CA Mitra is developing an integrated CRM for Chartered Accountants covering client management, workflow automation, compliance tracking, document management, billing and employee operations. A working demonstration is available.'],
  ['Can our CA firm have its own branded software and website?', 'Our proposed white-label technology model allows firms to adopt software with their own branding and configurable workflows. Arquette Digital also provides custom website and application development solutions.'],
  ['Does CA Mitra offer online and offline CA courses?', 'CA Mitra Academy is planned to offer educational opportunities for CA Foundation, Intermediate and Final students through online and offline learning, practical training and professional development programmes.'],
  ['Can I list my CA firm on CA Mitra?', 'Eligible firms will be able to create professional profiles within the CA Mitra directory once the listing platform is launched, subject to verification and applicable professional requirements.'],
  ['Is CA Mitra available internationally?', 'Our initial focus is connecting the Chartered Accountancy profession in India. Our long-term vision includes international collaboration, professional networking and technology solutions for the wider accounting industry.'],
  ['Is CA Mitra a Chartered Accountancy firm?', 'No. CA Mitra is a technology and professional networking initiative by Arquette Digital. Accounting, taxation, audit and other professional services remain the responsibility of independently engaged, appropriately qualified professionals.'],
]

export default function Home() {
  return (
    <>
      <JsonLd data={graph(organization(), website(), webPage({ path: '/', name: TITLE, description: DESC }))} />

      <PageHero
        className="hero-home"
        eyebrow="Connecting the profession. Shaping the future."
        title="Connecting Expertise. Empowering Growth."
        lead="A connected professional ecosystem bringing Chartered Accountants and CA firms together through technology, collaboration, education and business growth. Built to strengthen professional relationships, simplify practice management and create opportunities beyond geographical boundaries."
        actions={<><Btn href="/ca-network/join/" event="network_join_click" eventParams={{ placement: 'home_hero' }}>Join the Network</Btn><Btn href="#ecosystem" variant="outline" arrow={false}>Explore Our Ecosystem</Btn></>}
        foot={<><span className="tagline-dot"><strong>Rooted in India.</strong>&nbsp;Inspired by a Global Vision.</span><span>An initiative by Arquette Digital</span></>}
        art={<Orbit label="The CA Mitra ecosystem: professional network, technology, digital growth, academy, events and careers, connected around CA Mitra" nodes={[['Network', 'CA Network'], ['Cpu', 'Technology'], ['MonitorSmartphone', 'Digital Growth'], ['GraduationCap', 'Academy'], ['CalendarDays', 'Events'], ['Briefcase', 'Careers']]} />}
      />

      <div className="intro-band">
        <div className="wrap">
          <p className="rv"><strong>CA Mitra is a professional CA network</strong> designed to connect Chartered Accountants and CA firms in India through technology, collaboration, education and digital transformation. Our ecosystem brings practice management, professional networking, career opportunities and business growth together, with a vision to create meaningful connections across national and international boundaries.</p>
        </div>
      </div>

      {/* 02 About */}
      <Section id="about">
        <Split
          media={
            <div className="journey">
              <h3>A platform for every stage</h3>
              <ul>
                {[['School', 'CA students', 'Preparing for their examinations'], ['BookOpen', 'Articles & newly qualified', 'Building practical experience'], ['UserCheck', 'Chartered Accountants', 'Growing independent practices'], ['Building2', 'Firm partners', 'Managing established firms']].map(([i, t, s]) => (
                  <li key={t}><span className="ic"><Icon name={i} /></span><span><strong>{t}</strong><small>{s}</small></span></li>
                ))}
              </ul>
            </div>
          }
        >
          <Eyebrow>Our purpose</Eyebrow>
          <h2 className="h2">One Profession. A Connected Future.</h2>
          <Prose>{[
            'Every Chartered Accountant brings a unique perspective, experience and area of expertise. Imagine the possibilities when these professionals come together.',
            'CA Mitra is an initiative by Arquette Digital, built with a clear purpose: to connect the Chartered Accountancy profession and provide the infrastructure it needs to evolve.',
            'Managing a practice today involves far more than accounting and compliance. It requires efficient operations, reliable technology, skilled professionals, continuous learning and meaningful business relationships.',
            'We are bringing these elements together through a unified CA platform that supports professionals at every stage of their journey, from students preparing for their examinations to partners managing established firms. Our ambition is to create a stronger, more connected Chartered Accountant community that grows through shared knowledge, innovation and collaboration.',
          ]}</Prose>
          <TextLink href="/about/">Discover Our Vision</TextLink>
        </Split>
      </Section>

      {/* 03 Ecosystem */}
      <Section id="ecosystem" tone="mist">
        <Head center eyebrow="Connected by purpose" title="An Ecosystem Built Around Your Profession." lead="Explore a platform designed around the real needs of Chartered Accountants, accounting firms and the next generation of finance professionals." />
        <Cards items={PILLARS} />
        <Note className="center">Status labels show what you can use today and what is planned. Planned services will open as they are ready.</Note>
      </Section>

      {/* 04 Network */}
      <Section id="network">
        <Split
          reverse
          media={<Globe chips={[['MapPin', 'Bengaluru'], ['MapPin', 'Mumbai'], ['MapPin', 'Delhi'], ['Globe', 'International'], ['Users', 'CA community']]} />}
        >
          <Eyebrow>Connect beyond boundaries</Eyebrow>
          <h2 className="h2">Stronger Connections. Greater Possibilities.</h2>
          <Prose>{[
            'A professional relationship can open doors to new perspectives, valuable knowledge and opportunities that might otherwise remain undiscovered.',
            'CA Mitra is building a CA network where independent practitioners, established firms and accounting professionals can connect beyond their immediate geographical and professional circles. Whether you are establishing a new practice, exploring collaboration with another firm or looking to exchange expertise, our platform is designed to make professional connections more accessible.',
            'Our vision extends across India, with the ambition to facilitate meaningful international professional relationships over time.',
          ]}</Prose>
          <Chips items={['Professional Networking', 'CA Firm Directory', 'Knowledge Exchange', 'Firm-to-Firm Collaboration', 'Professional Partnerships', 'International Connections']} />
          <Actions>
            <Btn href="/ca-network/join/" event="network_join_click" eventParams={{ placement: 'home_network' }}>Become Part of the Network</Btn>
            <Btn href="/ca-network/list-your-firm/" variant="outline" event="list_firm_click" eventParams={{ placement: 'home_network' }}>List Your Firm</Btn>
          </Actions>
          <TextLink href="/ca-network/">Explore the professional CA network</TextLink>
        </Split>
      </Section>

      {/* 05 Technology */}
      <TechBand
        eyebrow="Intelligent technology. Simplified operations."
        title="Your Firm. Your Brand. Your Software."
        text={[
          'Running a CA firm means managing multiple clients, statutory deadlines, employee responsibilities, financial records and confidential documents. When these activities are spread across different applications, maintaining visibility becomes increasingly difficult.',
          'Our CA practice management software is being developed to bring these operations together. From the initial client consultation to document collection, task allocation, internal reviews, final filing and invoicing, the platform is designed around the actual workflow of Chartered Accountancy firms.',
        ]}
        items={['360° Client Management', 'Task & Workflow Management', 'Accounting ERP', 'Compliance & Deadline Tracking', 'Centralised Document Management', 'Billing & Revenue Management', 'Employee Management & HRMS', 'Branded Client Portal', 'AI & Intelligent Automation', 'Partner Dashboard & Reporting']}
        actions={<>
          <Btn href="/technology/ca-practice-management-software/" variant="primary">Explore Our Software</Btn>
          <Btn href="/contact/?topic=demo" variant="outline" event="software_demo_click" eventParams={{ placement: 'home_technology' }}>Request a Demo</Btn>
        </>}
      />
      <section className="sec tone-night" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="approach rv">
            <h3>A different approach to professional software</h3>
            <p>Our proposed technology model goes beyond conventional subscription-based CA office management software. With white-label branding, configurable workflows, firm-controlled deployment options and a perpetual software licence model, we aim to give practices greater control over their digital infrastructure. A working demonstration is available for exploring the platform’s capabilities.</p>
            <ul>{['White-label branding', 'Configurable workflows', 'Firm-controlled deployment options', 'Perpetual software licence model'].map((t) => <li key={t}><Icon name="CircleCheck" size={16} />{t}</li>)}</ul>
          </div>
        </div>
      </section>

      {/* 06 Digital */}
      <Section id="digital-growth">
        <div className="sec-top-actions">
          <Head eyebrow="Reimagining professional presence" title="Build a Practice Ready for Tomorrow." lead={[
            'Your professional identity should reflect the knowledge, experience and values that define your firm. Powered by Arquette Digital, our digital transformation solutions help CA firms establish a consistent professional presence across digital platforms.',
            'From developing a custom CA firm website to creating branded applications and managing professional communication, our approach combines technology, design and strategy — making information accessible, improving professional discoverability and strengthening communication while respecting the ethical responsibilities of the profession.',
          ]} />
          <div className="rv"><Status kind="live">Available through Arquette Digital</Status></div>
        </div>
        <Cards cols={3} variant="flat" items={[
          ['Code2', 'Custom Website Development', 'A professional CA firm website that reflects your practice.'],
          ['Smartphone', 'Android Applications', 'Branded applications for your firm and its clients.'],
          ['Search', 'Search Engine Optimisation', 'Improve how your firm’s information is discovered.'],
          ['Users', 'LinkedIn Management', 'A consistent, professional presence where peers connect.'],
          ['Palette', 'Professional Branding', 'An identity that reflects your firm’s values.'],
          ['MessagesSquare', 'Digital Communication', 'Clear, compliant communication across channels.'],
        ]} />
        <Actions><Btn href="/digital-growth/" variant="outline">Discover Digital Solutions</Btn></Actions>
      </Section>

      {/* 07 Academy */}
      <Section id="academy" tone="mist">
        <Head eyebrow="Knowledge without boundaries" title="Shaping the Next Generation of Professionals." lead={[
          'The journey to becoming a Chartered Accountant demands dedication, discipline and consistent learning. CA Mitra Academy is envisioned as a learning ecosystem that supports students throughout their academic journey while creating opportunities for qualified professionals to develop new skills.',
          'Our planned educational programmes include online and offline classes, subject-specific learning, practical training and professional development.',
        ]} />
        <Cards items={[
          ['GraduationCap', 'CA Foundation', 'Build the foundation for your professional journey.', { href: '/academy/ca-foundation/', cta: 'Explore', status: ['Planned', 'planned'] }],
          ['BookOpen', 'CA Intermediate', 'Strengthen your knowledge and technical understanding.', { href: '/academy/ca-intermediate/', cta: 'Explore', status: ['Planned', 'planned'] }],
          ['Award', 'CA Final', 'Prepare for your next professional milestone.', { href: '/academy/ca-final/', cta: 'Explore', status: ['Planned', 'planned'] }],
        ]} />
        <div className="rv" style={{ marginTop: 28 }}>
          <p className="h4" style={{ marginBottom: 12 }}>Additional programmes</p>
          <Chips items={['Online CA classes', 'Offline coaching', 'Mock examinations', 'Practical accounting', 'Taxation', 'Technology', 'Professional development']} icon="Sparkles" />
        </div>
        <Actions><Btn href="/academy/" variant="outline">Explore Learning Opportunities</Btn></Actions>
      </Section>

      {/* 08 Events */}
      <Section id="events">
        <Head eyebrow="Experiences that connect" title="Where Professionals Meet. Where Ideas Evolve." lead={[
          'Some of the most valuable professional opportunities begin with a conversation. Through conferences, meetups, workshops and seminars, CA Mitra aims to bring Chartered Accountants, educators, industry leaders and emerging professionals into shared spaces for meaningful discussions.',
          'From regional networking meetups to larger national conferences and international collaborations, our vision is to create experiences that contribute to the profession’s continued development.',
        ]} />
        <Cards cols={4} variant="flat" items={[
          ['Presentation', 'Industry Conferences', 'Explore technological developments and the profession’s future.', { href: '/events/conferences/', cta: 'CA conferences' }],
          ['Users', 'Professional Meetups', 'Regional networking within the CA community.', { href: '/events/meetups/', cta: 'Professional meetups' }],
          ['Lightbulb', 'Workshops & Seminars', 'Practical, focused knowledge exchange.'],
          ['Video', 'Webinars & Expert Sessions', 'Online discussions on relevant developments.'],
        ]} />
        <Actions>
          <Btn href="/events/">Discover Events</Btn>
          <Btn href="/contact/?topic=events" variant="outline">Become an Event Partner</Btn>
        </Actions>
      </Section>

      {/* 09 Careers */}
      <Section id="careers" tone="mist">
        <Head eyebrow="People. Potential. Possibilities." title="Connecting Talent with Opportunity." lead={[
          'Behind every successful practice is a team of capable professionals. CA Mitra aims to simplify the way firms discover talent and professionals explore career opportunities.',
          'Our dedicated CA job portal is planned to bring together articleship opportunities, qualified CA jobs, accounting roles and recruitment solutions within a profession-focused platform — whether you are beginning your articleship, seeking your next professional role or expanding your firm’s workforce.',
        ]} />
        <div className="careers">
          <article className="career rv">
            <div className="card-top"><span className="ic"><Icon name="UserRound" /></span><Status kind="planned">Planned</Status></div>
            <h3 className="h3">For Professionals</h3>
            <p>Explore career opportunities and articleship positions.</p>
            <TextLink href="/careers/articleship/">Explore Careers</TextLink>
          </article>
          <article className="career rv">
            <div className="card-top"><span className="ic"><Icon name="Building2" /></span><Status kind="planned">Planned</Status></div>
            <h3 className="h3">For CA Firms</h3>
            <p>Discover accounting talent and build your professional team.</p>
            <TextLink href="/careers/ca-jobs/">Recruitment Solutions</TextLink>
          </article>
        </div>
      </Section>

      {/* 10 National identity, international vision */}
      <VisionBand
        eyebrow="Beyond geographical boundaries"
        title="Rooted in India. Built with a Global Vision."
        text={[
          'The future of professional services is increasingly interconnected. Technology, knowledge and collaboration are creating opportunities for accounting professionals to engage beyond traditional boundaries.',
          'CA Mitra begins with a commitment to connecting CA firms in India, with a long-term vision of enabling international professional relationships, technology adoption and shared innovation.',
        ]}
        pillars={[['MapPin', 'National Connectivity'], ['Globe', 'Global Collaboration'], ['Sparkles', 'Shared Innovation']]}
      />

      {/* 11 Why CA Mitra */}
      <Section id="why">
        <Head center eyebrow="What defines us" title="Built Around the Profession. Focused on the Future." lead="We believe technology should strengthen professional relationships, not replace them. Every part of our ecosystem is designed with that principle in mind." />
        <Cards numbered items={[
          [null, 'Profession-First Approach', 'Developed around the specific operational and professional needs of Chartered Accountants.'],
          [null, 'One Connected Ecosystem', 'Technology, networking, learning and professional opportunities under a shared vision.'],
          [null, 'Confidentiality & Control', 'Privacy, controlled access and firm data ownership as fundamental design principles.'],
          [null, 'Your Independent Identity', 'White-label solutions that respect your firm’s name, brand and professional independence.'],
          [null, 'Flexible Technology', 'Configurable solutions designed to accommodate different practice structures and requirements.'],
          [null, 'Long-Term Perspective', 'Building foundations for sustainable professional development and international collaboration.'],
        ]} />
      </Section>

      {/* 12 Directory */}
      <Section id="directory" tone="mist">
        <Split
          media={
            <div className="dir-teaser">
              <DirectorySearch cities={ALL_CITIES} compact />
              <p>Search by firm name, professional or city.</p>
            </div>
          }
        >
          <Eyebrow>Discover professional connections</Eyebrow>
          <h2 className="h2">Find the Right Professional. Build the Right Connection.</h2>
          <Prose>{[
            'Discover Chartered Accountants and CA firms through a dedicated professional directory. Explore professional profiles, locations and areas of practice to identify relevant connections.',
            'Our directory is intended to improve professional discoverability while respecting applicable ethical and professional requirements.',
          ]}</Prose>
          <Actions>
            <Btn href="/ca-network/firms/">Explore CA Directory</Btn>
            <Btn href="/ca-network/list-your-firm/" variant="outline" event="list_firm_click" eventParams={{ placement: 'home_directory' }}>List Your Firm</Btn>
          </Actions>
        </Split>
      </Section>

      {/* 13 Insights */}
      <Section id="insights">
        <Head eyebrow="Insights that matter" title="Stay Informed. Stay Connected." lead="Explore perspectives, professional insights and developments shaping the future of Chartered Accountancy. From practice management and emerging technology to professional education and industry developments, our knowledge centre is designed to encourage continuous learning." />
        <div className="grid g3">
          {[['Cpu', 'Technology', 'The Future of AI in Chartered Accountancy'], ['Workflow', 'Practice management', 'How Technology Is Transforming CA Firm Operations'], ['Handshake', 'Professional growth', 'Building Meaningful Professional Connections']].map(([icon, cat, title]) => (
            <article key={title} className="card article rv">
              <div className="article-top"><span className="ic"><Icon name={icon} /></span></div>
              <div className="article-body">
                <span className="article-cat">{cat}</span>
                <h3 className="h3">{title}</h3>
                <Status kind="soon">Article coming soon</Status>
              </div>
            </article>
          ))}
        </div>
        <Actions><Btn href="/resources/" variant="outline">Explore All Insights</Btn></Actions>
      </Section>

      {/* 14 Arquette Digital */}
      <Section id="arquette-digital" tone="night">
        <div className="arquette">
          <div className="rv">
            <Eyebrow>The vision behind CA Mitra</Eyebrow>
            <h2 className="h2" style={{ marginBottom: 20 }}>An Initiative by Arquette Digital.</h2>
            <p className="lead">CA Mitra is developed by Arquette Digital, bringing together technology, business engineering and digital transformation to address the evolving needs of the Chartered Accountancy profession.</p>
            <p className="lead" style={{ marginTop: 14 }}>Our approach begins with understanding real operational challenges and developing solutions that serve a meaningful purpose. Through CA Mitra, we are bringing this philosophy to the accounting profession, creating a connected ecosystem where technology supports people, knowledge creates opportunities and collaboration drives progress.</p>
            <Actions><Btn href="/about/#arquette-digital" variant="outline">Discover Arquette Digital</Btn></Actions>
          </div>
          <div className="arquette-quote rv">
            <p>Technology with Purpose. Growth with Direction.</p>
            <small>Arquette Digital</small>
          </div>
        </div>
      </Section>

      {/* 15 FAQ */}
      <Faq items={FAQS} tone="mist" />

      {/* 16 Final */}
      <FinalCta
        eyebrow="The future is connected"
        title="Together, We Build the Future of Chartered Accountancy."
        text={['Be part of a vision that brings professionals, technology, knowledge and opportunities together. Wherever you are in your professional journey, there is a place for you in the CA Mitra ecosystem.']}
        tagline="Connect. Collaborate. Innovate. Grow."
        actions={<><Btn href="/ca-network/join/" event="network_join_click" eventParams={{ placement: 'home_final' }}>Join CA Mitra</Btn><Btn href="/partner-with-us/" variant="outline">Partner With Us</Btn></>}
      />
    </>
  )
}
