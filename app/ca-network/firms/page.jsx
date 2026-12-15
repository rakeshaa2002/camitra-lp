// CA Firm Directory — professional discovery of CA firms in India.
// Copy: "CA Firm Directory — Website content, SEO strategy & development specification".
// Only genuine, approved profiles are listed. Filtered views (?city=… etc.) are noindex with a canonical to this page.
import Link from 'next/link'
import Icon from '@/components/Icon'
import JsonLd from '@/components/JsonLd'
import { Section, Head, Btn, Cards, Steps, Faq, FinalCta, PageHero, Split, Prose, TextLink, Eyebrow, Actions, Note, Compare } from '@/components/ui'
import { ProfilePreview, CollabDiagram } from '@/components/art'
import { VisionBand, DirectorySearch, Audience } from '@/components/blocks'
import { CITIES, MORE_CITIES, ALL_CITIES, STRUCTURES, LANGUAGES } from '@/content/directory'
import { PUBLISHED_FIRMS, PRACTICE_AREAS } from '@/content/profiles'
import { pageMeta, graph, webPage, abs } from '@/lib/seo'

const PATH = '/ca-network/firms/'
const TITLE = 'CA Firms in India – CA Firm Directory | CA Mitra'
const DESC = 'Explore CA firms in India through CA Mitra’s professional directory. Discover Chartered Accountants by location, expertise and professional background.'
const CRUMBS = [{ name: 'Home', href: '/' }, { name: 'CA Network', href: '/ca-network/' }, { name: 'CA Firm Directory', href: PATH }]
const KEYS = ['q', 'city', 'structure', 'practice', 'lang', 'verified']

const slugify = (s) => s.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
const PRACTICES = PRACTICE_AREAS.map(([name, , icon]) => [slugify(name), name, icon])

function readFilters(sp) {
  const one = (k) => (Array.isArray(sp?.[k]) ? sp[k][0] : sp?.[k]) || ''
  return Object.fromEntries(KEYS.map((k) => [k, String(one(k)).slice(0, 80).trim()]))
}

export async function generateMetadata({ searchParams }) {
  const f = readFilters(await searchParams)
  const filtered = KEYS.some((k) => f[k])
  return pageMeta({ title: TITLE, description: DESC, path: PATH, noindex: filtered })
}

const FAQS = [
  ['What is the CA Mitra Firm Directory?', 'The CA Mitra Firm Directory is a proposed professional discovery platform developed by Arquette Digital to connect Chartered Accountants, accounting firms and businesses through structured professional information and relevant networking opportunities.'],
  ['How can I find a Chartered Accountant near me?', 'Once the directory is operational, you can search by city, location or firm name. Available filters will help you explore professional practices based on your requirements.'],
  ['How can I list my CA firm on CA Mitra?', 'Eligible Chartered Accountants and firms can register their interest by submitting professional information. Publication will be subject to credential checks, profile review and applicable professional ethics requirements.'],
  ['Is listing a CA firm on CA Mitra free?', 'Listing and membership pricing has not yet been finalised. Any applicable charges will be communicated before registration is completed.'],
  ['Are all CA firms listed on the platform verified?', 'The proposed verification process will check specified professional information before eligible profiles are published. The scope of verification should be clearly displayed on each profile. Verification is not a guarantee of professional service quality.'],
  ['Can I find CA firms outside Bangalore?', 'The directory is intended to cover CA firms in India across multiple cities and states, including Bangalore, Mumbai, Delhi, Hyderabad, Chennai and other locations as genuine listings become available.'],
  ['Does CA Mitra provide accounting or taxation services directly?', 'No. CA Mitra is an independent professional networking and technology initiative by Arquette Digital. Professional accounting, taxation and assurance engagements remain the responsibility of appropriately qualified, independently engaged professionals.'],
  ['Will listing my firm guarantee new clients?', 'No. A professional directory can improve the accessibility of your firm’s published information, but it cannot guarantee clients, assignments or revenue. Professional discovery and engagement must follow applicable requirements.'],
]

const SAMPLES = [
  ['Example Firm A', 'Bengaluru, Karnataka', ['Accounting', 'Business Advisory', 'Taxation']],
  ['Example Firm B', 'Mumbai, Maharashtra', ['Accounting', 'Financial Management', 'Consultancy']],
  ['Example Firm C', 'Hyderabad, Telangana', ['Bookkeeping', 'Taxation', 'Business Advisory']],
]

function matches(firm, f) {
  const text = `${firm.name} ${(firm.team || []).map((t) => t.name).join(' ')}`.toLowerCase()
  if (f.q && !text.includes(f.q.toLowerCase())) return false
  if (f.city && slugify(firm.city) !== f.city && !(firm.cities || []).map(slugify).includes(f.city)) return false
  if (f.structure && firm.structure !== f.structure) return false
  if (f.practice && !(firm.practice || []).map(slugify).includes(f.practice)) return false
  if (f.lang && !(firm.languages || []).includes(f.lang)) return false
  if (f.verified && !firm.verifiedOn) return false
  return true
}

function FirmCard({ name, location, tags, href, sample, updated }) {
  const initials = name.replace(/[^A-Za-z ]/g, '').split(' ').filter(Boolean).slice(0, 2).map((w) => w[0]).join('')
  return (
    <article className="listing">
      {sample && <span className="pp-flag">Sample UI only</span>}
      <div className="listing-top">
        <span className="listing-logo">{initials}</span>
        <div><h4>{name}</h4><small>Chartered Accountants</small></div>
      </div>
      <p className="listing-meta"><Icon name="MapPin" size={15} />{location}</p>
      <div>
        <small style={{ fontSize: 12.5, color: 'var(--muted)' }}>Areas of practice</small>
        <div className="listing-tags" style={{ marginTop: 6 }}>{tags.map((t) => <span key={t}>{t}</span>)}</div>
      </div>
      {sample
        ? <div className="listing-actions" aria-hidden="true"><span>View Firm Profile</span><span>Professional Information</span></div>
        : <div className="listing-actions"><Link className="btn btn-primary btn-sm" href={href}>View Firm Profile</Link>{updated && <small>Updated {updated}</small>}</div>}
    </article>
  )
}

export default async function Directory({ searchParams }) {
  const f = readFilters(await searchParams)
  const filtered = KEYS.some((k) => f[k])
  const results = PUBLISHED_FIRMS.filter((firm) => matches(firm, f))
  const cityName = ALL_CITIES.find(([s]) => s === f.city)?.[1]
  const practiceName = PRACTICES.find(([s]) => s === f.practice)?.[1]

  const ld = [
    ...webPage({ path: PATH, name: TITLE, description: DESC, crumbs: CRUMBS, type: 'CollectionPage' }),
    ...(PUBLISHED_FIRMS.length ? [{ '@type': 'ItemList', '@id': `${abs(PATH)}#firms`, itemListElement: PUBLISHED_FIRMS.map((firm, i) => ({ '@type': 'ListItem', position: i + 1, url: abs(`/ca-network/firms/${firm.slug}/`), name: firm.name })) }] : []),
  ]

  return (
    <>
      <JsonLd data={graph(ld)} />

      <PageHero
        center
        crumbs={CRUMBS}
        eyebrow="CA Mitra · Professional Directory"
        title="Discover CA Firms in India. Connect Beyond Boundaries."
        lead="The CA Mitra Firm Directory is designed to connect Chartered Accountants, accounting practices and businesses through a dedicated professional platform. Discover CA firms in India by location, areas of practice and professional background, with an emphasis on professional credibility, independent identity and meaningful opportunities for collaboration."
      >
        <DirectorySearch cities={ALL_CITIES} q={f.q} city={f.city} />
        <div className="search-hints">
          <span>Popular locations:</span>
          {CITIES.slice(0, 5).map(([s, n]) => <Link key={s} href={`${PATH}?city=${s}#results`}>{n}</Link>)}
        </div>
        <Actions center>
          <Btn href="#results" variant="outline" arrow={false}>Explore CA Firms</Btn>
          <Btn href="/ca-network/list-your-firm/" event="list_firm_click" eventParams={{ placement: 'directory_hero' }}>List Your Firm</Btn>
          <Btn href="/ca-network/join/" variant="outline" event="network_join_click" eventParams={{ placement: 'directory_hero' }}>Join the CA Network</Btn>
        </Actions>
      </PageHero>

      {/* 02–03 Search, filters and listing cards */}
      <Section id="results" tone="mist">
        <Head eyebrow="Explore the profession" title="Find the Right Professional Connection." lead="Discover participating Chartered Accountancy firms based on the information that matters to you. Explore professional backgrounds, locations and relevant areas of practice through one dedicated directory." />
        <div className="dir">
          <details className="filters" open>
            <summary><span style={{ display: 'inline-flex', gap: 8, alignItems: 'center' }}><Icon name="SlidersHorizontal" size={18} />Filters</span><Icon name="ChevronDown" size={18} /></summary>
            <form className="filters-body" action={PATH} method="get">
              <div><label htmlFor="fq">Firm or professional name</label><input id="fq" name="q" defaultValue={f.q} placeholder="Registered firm name" /></div>
              <div><label htmlFor="fc">Location</label>
                <select id="fc" name="city" defaultValue={f.city}><option value="">All of India</option>{ALL_CITIES.map(([s, n]) => <option key={s} value={s}>{n}</option>)}</select></div>
              <div><label htmlFor="fs">Firm structure</label>
                <select id="fs" name="structure" defaultValue={f.structure}><option value="">Any structure</option>{STRUCTURES.map((s) => <option key={s}>{s}</option>)}</select></div>
              <div><label htmlFor="fp">Areas of practice</label>
                <select id="fp" name="practice" defaultValue={f.practice}><option value="">Any area</option>{PRACTICES.map(([s, n]) => <option key={s} value={s}>{n}</option>)}</select></div>
              <div><label htmlFor="fl">Languages</label>
                <select id="fl" name="lang" defaultValue={f.lang}><option value="">Any language</option>{LANGUAGES.map((l) => <option key={l}>{l}</option>)}</select></div>
              <label className="f-consent" style={{ fontSize: 14 }}>
                <input type="checkbox" name="verified" value="1" defaultChecked={!!f.verified} style={{ position: 'static', width: 18, height: 18, opacity: 1, accentColor: 'var(--teal)' }} />
                <span>Verified professional information only</span>
              </label>
              <div className="filters-actions">
                <button type="submit" className="btn btn-primary">Search Directory</button>
                <Link href={`${PATH}#results`} className="btn btn-quiet">Clear Filters</Link>
              </div>
            </form>
          </details>

          <div>
            <div className="results-head">
              <p aria-live="polite"><strong>{results.length}</strong> published firm profile{results.length === 1 ? '' : 's'}{cityName ? ` in ${cityName}` : ''}{practiceName ? ` · ${practiceName}` : ''}{f.q ? ` matching “${f.q}”` : ''}</p>
              <p style={{ fontSize: 13.5 }}>No paid rankings, popularity scores or unverified ratings.</p>
            </div>

            {results.length > 0 ? (
              <div className="grid g3">{results.map((firm) => <FirmCard key={firm.slug} name={firm.name} location={`${firm.city}, ${firm.state}`} tags={firm.practice.slice(0, 3)} href={`/ca-network/firms/${firm.slug}/`} updated={firm.updated} />)}</div>
            ) : (
              <div className="empty">
                <span className="ic"><Icon name="Search" /></span>
                <div>
                  <h3 className="h3">{filtered ? 'No published firms match these filters yet.' : 'The directory is opening soon.'}</h3>
                  <p>{filtered
                    ? `Firm profiles are published only after professional verification and review${cityName ? `, and none from ${cityName} have been published yet` : ''}. Be among the first firms to list your practice.`
                    : 'Firm profiles are published only after professional verification, profile review and applicable professional ethics checks. No profiles have been published yet. Register your firm to be among the first.'}</p>
                  <Actions>
                    <Btn href="/ca-network/list-your-firm/" event="list_firm_click" eventParams={{ placement: 'directory_empty' }}>List Your Firm</Btn>
                    {filtered && <Btn href={`${PATH}#results`} variant="quiet" arrow={false}>Clear Filters</Btn>}
                  </Actions>
                </div>
              </div>
            )}

            <div className="samples-head">
              <h3>How published listings will look</h3>
              <span className="status status-sample"><span className="status-dot" />Sample UI only</span>
            </div>
            <div className="grid g3">{SAMPLES.map(([n, l, t]) => <FirmCard key={n} name={n} location={l} tags={t} sample />)}</div>
            <Note>These are fictional placeholders that show the card layout. They are not real firms or listings. Published cards will show factual information only: firm name, designation, city and state, approved areas of practice, a verification indicator after genuine checks, and the date the profile was last updated.</Note>
          </div>
        </div>
      </Section>

      {/* 04 About the directory */}
      <Section id="about">
        <Split media={<ProfilePreview />}>
          <Eyebrow>Connecting professional expertise</Eyebrow>
          <h2 className="h2">What Is the CA Mitra Firm Directory?</h2>
          <Prose>{[
            'Finding information about Chartered Accountancy firms should be straightforward. Yet professional information is often distributed across individual websites, business directories and personal networks.',
            'The CA Mitra Firm Directory brings a profession-focused approach to discovering CA firms in India. It is being developed to help Chartered Accountants establish a structured professional presence while making relevant firm information more accessible.',
            'For professionals, the directory creates a foundation for networking and collaboration. For businesses, it offers a starting point for understanding a firm’s background, location and areas of practice — without compromising the independence of participating firms.',
          ]}</Prose>
          <TextLink href="/ca-network/">Explore the CA Network</TextLink>
          <TextLink href="/ca-network/firms/sample-firm-profile/">Preview a sample firm profile</TextLink>
        </Split>
      </Section>

      {/* 05 How the directory works */}
      <Section id="how-it-works" tone="mist">
        <Head center eyebrow="Simple. Structured. Professional." title="Professional Discovery Made Simpler." lead="Our proposed directory experience is designed to help visitors move from searching for a firm to understanding its professional background." />
        <Steps label="How the directory works" items={[
          ['Discover', 'Search for Chartered Accountants or firms using relevant locations and professional information.'],
          ['Refine Your Search', 'Narrow your results based on available filters that match your requirements.'],
          ['Explore Professional Profiles', 'Review the firm’s published background, office information and relevant areas of practice.'],
          ['Review Professional Details', 'Understand the firm’s credentials and the scope of any verification completed by the platform.'],
          ['Establish a Connection', 'Use permitted communication channels to explore professional relationships or relevant engagements.'],
        ]} />
        <Note className="center">The directory is intended to support informed professional discovery. Decisions about engagements remain with the professionals and businesses involved.</Note>
      </Section>

      {/* 06 By location */}
      <Section id="locations">
        <Head eyebrow="A connected national network" title="Discover Chartered Accountancy Firms Across India." lead={[
          'India’s accounting profession extends from major metropolitan cities to regional business centres and emerging markets. Whether you are searching for CA firms in Bangalore, exploring professional practices in Mumbai or looking to establish connections in another city, our directory is designed to make geographical discovery more accessible.',
          'If you are searching for a Chartered Accountant near you, location-based discovery can help you identify relevant professional practices without having to search through multiple unrelated websites.',
        ]} />
        <div className="cities">
          {CITIES.map(([s, n, region]) => (
            <Link key={s} href={`${PATH}?city=${s}#results`} className="city rv">
              <span className="ic"><Icon name="MapPin" /></span>
              <span><strong>{n}</strong><small>{region}</small></span>
              <span className="city-go">Explore Firms<Icon name="ArrowRight" size={15} /></span>
            </Link>
          ))}
        </div>
        <div className="more-cities rv">
          <span>Explore more cities:</span>
          {MORE_CITIES.map(([s, n]) => <Link key={s} href={`${PATH}?city=${s}#results`}>{n}</Link>)}
        </div>
        <Note>Dedicated city pages will be published once genuine listings and useful regional information are available.</Note>
      </Section>

      {/* 07 By expertise */}
      <Section id="expertise" tone="mist">
        <Head eyebrow="Diverse expertise. One profession." title="Explore Different Areas of Chartered Accountancy." lead="Every Chartered Accountancy practice develops its own professional experience and areas of focus. Understanding these differences can help professionals and businesses identify relevant connections." />
        <div className="areas">
          {PRACTICES.map(([s, n, icon]) => (
            <Link key={s} href={`${PATH}?practice=${s}#results`} className="area rv" style={{ textDecoration: 'none' }}>
              <span className="ic"><Icon name={icon} /></span>{n}
            </Link>
          ))}
        </div>
        <Note>These categories describe areas of professional practice. CA Mitra does not independently deliver Chartered Accountancy services, and the availability of professional service discovery will depend on applicable ethical and regulatory requirements.</Note>
      </Section>

      {/* 08 Benefits of listing */}
      <Section id="benefits">
        <Head eyebrow="Your expertise deserves a professional presence" title="Build Your Professional Identity Within a Connected Ecosystem." lead="Your firm’s reputation is built through years of professional work, relationships and experience. A structured digital profile can make relevant information about your practice easier to discover. CA Mitra aims to provide more than a conventional CA firms list by connecting professional visibility with a wider ecosystem." />
        <Cards items={[
          ['Search', 'Professional Discoverability', 'Establish a structured digital presence within a dedicated Chartered Accountancy platform.'],
          ['Network', 'Broader Professional Connections', 'Connect with firms and professionals beyond your existing geographical network.'],
          ['Fingerprint', 'Independent Firm Identity', 'Maintain your own firm name, professional identity and operational independence.'],
          ['Cpu', 'Access to Technology', 'Explore CRM, accounting ERP and digital transformation solutions designed for CA practices.'],
          ['Handshake', 'Professional Collaboration', 'Discover potential relationships with professionals who bring complementary expertise.'],
          ['GraduationCap', 'Continuous Development', 'Stay connected with educational resources, industry discussions and professional events.'],
        ]} />
        <Note>Our approach respects the professional independence of participating firms. A directory profile is not a promise of new clients, professional assignments or financial results.</Note>
        <Actions><Btn href="/ca-network/list-your-firm/" event="list_firm_click" eventParams={{ placement: 'directory_benefits' }}>List Your Firm</Btn></Actions>
      </Section>

      {/* 09 Who it is for */}
      <Section id="who" tone="mist">
        <Head eyebrow="Built for a diverse professional community" title="Connecting Independent Practitioners, Established Firms and Businesses." />
        <Audience items={[
          ['UserCheck', 'Independent Chartered Accountants', 'Establish your professional presence and discover opportunities to connect with the wider CA community.'],
          ['Building2', 'Small and Medium CA Firms', 'Present your firm’s professional information and explore technology, collaboration and development opportunities.'],
          ['Landmark', 'Established and Multi-Partner Firms', 'Explore relationships with complementary practices and professionals across different regions and industries.'],
          ['Store', 'Businesses and Organisations', 'Discover relevant Chartered Accountants and learn more about their professional background before making independent engagement decisions.'],
        ]} />
        <Note>The directory is also intended to complement CA Mitra’s wider ecosystem of professional learning, recruitment, technology and events.</Note>
      </Section>

      {/* 10 Collaboration */}
      <Section id="collaboration">
        <Split reverse media={<CollabDiagram />}>
          <Eyebrow>Connecting complementary expertise</Eyebrow>
          <h2 className="h2">Independent Firms. Shared Opportunities.</h2>
          <Prose>{[
            'Professional collaboration begins with understanding what another practice brings to the table. A firm with strong experience in taxation may benefit from exchanging knowledge with professionals who focus on financial management or industry-specific accounting. Similarly, firms exploring new markets may find value in building relationships with local practitioners.',
            'CA Mitra aims to encourage these connections through structured professional discovery, knowledge exchange and relevant networking opportunities. Where permitted, firms can independently explore collaborative assignments while maintaining their ethical responsibilities, client confidentiality and professional independence.',
          ]}</Prose>
          <TextLink href="/ca-network/collaboration/">Explore Professional Collaboration</TextLink>
        </Split>
      </Section>

      {/* 11 Verification and trust */}
      <Section id="verification" tone="mist">
        <Head eyebrow="Professional credibility matters" title="A Directory Built Around Trust and Transparency." lead="Professional information should be accurate, relevant and presented responsibly. Our proposed verification framework is designed to establish the identity of participating CA firms and encourage the publication of reliable professional information." />
        <Cards cols={4} variant="flat" items={[
          ['BadgeCheck', 'Professional Credential Checks', 'Review applicable professional registration details before publishing eligible profiles.'],
          ['Building2', 'Firm Information', 'Confirm relevant firm details and approved public-facing information.'],
          ['Lock', 'Privacy & Confidentiality', 'Separate public directory information from confidential client records.'],
          ['History', 'Information Accuracy', 'Provide a structured process for profile updates and reporting inaccurate information.'],
        ]} />
        <Note>Verification indicates that specified information has been checked. It should not be interpreted as an endorsement, guarantee of service quality or confirmation of suitability for a particular engagement.</Note>
      </Section>

      {/* 12 How to list */}
      <Section id="how-to-list">
        <Head center eyebrow="Establish your professional presence" title="How to List Your CA Firm." lead="Joining the directory is intended to be a straightforward process, with appropriate checks before information becomes publicly available." />
        <Steps label="How to list your CA firm" items={[
          ['Submit Your Firm Details', 'Provide the basic information required to identify your practice.'],
          ['Complete Professional Verification', 'Submit applicable registration details and supporting information.'],
          ['Prepare Your Professional Profile', 'Provide accurate and permissible information about your firm.'],
          ['Profile Review & Approval', 'Complete the platform’s information and professional ethics checks.'],
          ['Publish & Maintain Your Profile', 'Keep your published information accurate and up to date.'],
        ]} />
        <div className="grid g2" style={{ marginTop: 40 }}>
          <article className="card card-flat rv"><h3 className="h3" style={{ marginTop: 0 }}>What does it cost to list a CA firm?</h3><p>Membership options and any applicable listing charges will be communicated transparently as the directory develops. Optional technology, website development and digital transformation services may be offered separately.</p></article>
          <article className="card card-flat rv"><h3 className="h3" style={{ marginTop: 0 }}>How long does profile publication take?</h3><p>Publication will depend on the completion of required information, professional verification and internal review. Applicants should receive updates regarding their profile status throughout the onboarding process.</p></article>
        </div>
        <Actions center><Btn href="/ca-network/list-your-firm/#register" event="list_firm_click" eventParams={{ placement: 'directory_how' }}>Register Your Firm</Btn></Actions>
      </Section>

      {/* 13 Global vision */}
      <VisionBand
        eyebrow="Rooted in India. Built with a global vision."
        title="Professional Connections Without Geographical Limits."
        text={[
          'CA Mitra begins with the vision of connecting CA firms in India, creating a structured platform for professional discovery and collaboration across cities, regions and industries.',
          'As the ecosystem develops, our ambition is to support international professional relationships, cross-border knowledge exchange and technology adoption within the wider accounting profession.',
        ]}
        pillars={[['MapPin', 'National Network'], ['Globe', 'Global Perspective'], ['Handshake', 'Professional Collaboration']]}
        note="Our international vision will develop in line with relevant local professional qualifications, regulatory requirements and market readiness."
      />

      {/* 14 Why CA Mitra */}
      <Section id="why">
        <Head center eyebrow="More than professional discovery" title="A Directory Connected to a Larger Professional Ecosystem." lead="A traditional business directory may help visitors find contact information. CA Mitra aims to take professional connectivity further by bringing technology, education, networking and practice development into the same ecosystem." />
        <Compare caption="Conventional business directories compared with CA Mitra’s ecosystem" head={['Capabilities', 'Conventional business directory', 'CA Mitra’s ecosystem']} rows={[
          ['Business profiles', 'General', 'Profession-focused'],
          ['Chartered Accountant community', 'Not necessarily', 'Core purpose'],
          ['Firm-to-firm collaboration', 'Varies', 'Planned'],
          ['Practice management technology', 'Usually separate', 'Integrated product vision'],
          ['Digital transformation', 'Varies', 'Through Arquette Digital'],
          ['Professional events', 'Varies', 'Planned'],
          ['Education and learning', 'Usually separate', 'Dedicated academy vision'],
          ['Career opportunities', 'Varies', 'Planned'],
          ['International connectivity', 'Varies', 'Long-term vision'],
        ]} />
        <Note className="center">Our goal is to help firms develop professional relationships while accessing resources that support the future of their practices.</Note>
        <Actions center><Btn href="/" variant="outline">Discover the CA Mitra Ecosystem</Btn></Actions>
      </Section>

      <Faq items={FAQS} tone="mist" />

      <FinalCta
        eyebrow="Become part of a connected profession"
        title="Your Expertise. Your Identity. A Wider Network."
        text="Establish your professional presence within an ecosystem built around trust, collaboration and shared opportunities. Join CA Mitra and be part of a vision that connects Chartered Accountants across India and beyond."
        actions={<><Btn href="/ca-network/list-your-firm/" event="list_firm_click" eventParams={{ placement: 'directory_final' }}>List Your Firm</Btn><Btn href="/ca-network/join/" variant="outline" event="network_join_click" eventParams={{ placement: 'directory_final' }}>Join the Network</Btn></>}
        note="CA Mitra · An initiative by Arquette Digital"
      />
    </>
  )
}
