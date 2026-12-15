// Individual Chartered Accountant Profile — master dynamic template, /ca-network/professionals/{professional-name-id}/.
// Copy: "Individual Chartered Accountant Profile" (page 06). Only approved information is shown.
import { notFound } from 'next/navigation'
import Link from 'next/link'
import Icon from '@/components/Icon'
import JsonLd from '@/components/JsonLd'
import ProfileNav from '@/components/ProfileNav'
import { Btn, FinalCta, Note, TextLink } from '@/components/ui'
import { VisionBand } from '@/components/blocks'
import { SampleBar, ProfileHero, Block, Facts, Timeline, PracticeAreas, Tags, Verification, Engagements, ContactRows, ProfileFaq, initials } from '@/components/profile'
import { ALL_PROFESSIONALS, PUBLISHED_PROFESSIONALS } from '@/content/profiles'
import { pageMeta, graph, breadcrumbList, abs, ORG_ID, WEBSITE_ID } from '@/lib/seo'

export const dynamicParams = false
export function generateStaticParams() { return ALL_PROFESSIONALS.map((p) => ({ slug: p.slug })) }
const find = async (params) => { const { slug } = await params; return ALL_PROFESSIONALS.find((p) => p.slug === slug) }
const path = (p) => `/ca-network/professionals/${p.slug}/`

export async function generateMetadata({ params }) {
  const p = await find(params)
  if (!p) return {}
  return pageMeta({
    title: `${p.name} – Chartered Accountant in ${p.city} | CA Mitra`,
    description: `Explore ${p.name}, Chartered Accountant in ${p.city}. Discover professional qualifications, practice areas, firm associations and professional background on CA Mitra.`,
    path: path(p),
    noindex: p.sample,
  })
}

export default async function ProfessionalProfile({ params }) {
  const p = await find(params)
  if (!p) notFound()
  const url = abs(path(p))
  const crumbs = [{ name: 'Home', href: '/' }, { name: 'CA Network', href: '/ca-network/' }, { name: 'Professionals', href: '/ca-network/firms/' }, { name: p.name, href: path(p) }]
  const location = [p.city, p.state, p.country].filter(Boolean).join(', ')
  const areas = p.practice.join(', ').toLowerCase()
  const related = PUBLISHED_PROFESSIONALS.filter((x) => x.slug !== p.slug).slice(0, 3)

  const faqs = [
    [`Who is ${p.name}?`, `${p.name} is a Chartered Accountant based in ${p.city}, associated with ${p.firmName}. The professional profile contains approved information about qualifications, professional background and areas of practice.`],
    [`Where is ${p.name} located?`, `The professional is based in ${p.city}, ${p.state}. Approved office information is available in the professional location section of this profile.`],
    [`What are the professional qualifications of ${p.name}?`, `The professional is a ${p.qualification}. Additional educational qualifications and verified professional credentials are displayed where applicable.`],
    [`Which CA firm is ${p.name} associated with?`, `${p.name} is associated with ${p.firmName} as ${p.designation}. Visitors can explore the firm’s dedicated CA Mitra profile for further information.`],
    [`What areas of practice does ${p.name} undertake?`, `The professional’s approved practice areas include ${p.practice.join(', ')}. The availability and scope of individual engagements depend on applicable professional requirements.`],
    ['What are the professional fees?', 'Professional fees vary depending on the nature, complexity and scope of the engagement. CA Mitra does not determine the fees charged by independent Chartered Accountants.'],
    ['How can I find other Chartered Accountants near me?', 'The CA Mitra professional directory is designed to help visitors discover eligible Chartered Accountants based on location and approved professional information as listings become available.'],
    ['Does CA Mitra endorse individual Chartered Accountants?', 'No. CA Mitra is an independent professional networking and technology initiative by Arquette Digital. Publishing a professional profile does not constitute an endorsement or guarantee of professional services.'],
  ]

  const ld = p.sample ? null : graph(
    {
      '@type': 'ProfilePage', '@id': `${url}#profile`, url, name: `${p.name} – Chartered Accountant in ${p.city}`, dateModified: p.updated,
      isPartOf: { '@id': WEBSITE_ID }, publisher: { '@id': ORG_ID }, breadcrumb: { '@id': `${url}#breadcrumb` },
      mainEntity: { '@type': 'Person', '@id': `${url}#person`, name: p.name, jobTitle: p.designation, worksFor: { '@type': 'Organization', name: p.firmName }, address: { '@type': 'PostalAddress', addressLocality: p.city, addressRegion: p.state, addressCountry: 'IN' } },
    },
    breadcrumbList(crumbs, path(p)),
  )

  return (
    <>
      {ld && <JsonLd data={ld} />}
      {p.sample && <SampleBar kind="professional" />}
      <ProfileHero
        person
        crumbs={crumbs}
        name={p.name}
        eyebrow="CA Mitra · Professional Network"
        title={`${p.name} — Chartered Accountant in ${p.city}`}
        sub={<><b>Chartered Accountant</b> • {p.designation} at {p.firmName} • {location}</>}
        meta={[['Award', p.qualification && `Qualification: ${p.qualification}`], ['CalendarDays', p.memberSince && `Member since ${p.memberSince}`], ['MapPin', `Practice location: ${p.city}`]]}
        summary={`${p.name} is a Chartered Accountant based in ${p.city}, ${p.state}, with professional experience in ${areas}. Associated with ${p.firmName}, this professional profile provides information about qualifications, career background, areas of practice and professional affiliations, supporting informed discovery and meaningful connections within the CA Mitra network.`}
        shareEvent="professional_profile_share"
      />
      <ProfileNav items={[['overview', 'Overview'], ['qualifications', 'Qualifications'], ['experience', 'Experience'], ['practice', 'Areas of Practice'], ['firm', 'Firm Association'], ['professional-information', 'Professional Information']]} />

      <div className="wrap">
        <div className="profile">
          <div>
            <Block id="overview" title={`About ${p.name}`}>
              {p.about.map((t) => <p key={t}>{t}</p>)}
              <h3 className="h4" style={{ marginTop: 22 }}>Professional information at a glance</h3>
              <Facts rows={[['Full name', p.name], ['Professional designation', p.designation], ['Qualification', p.qualification], ['Membership year', p.memberSince], ['Professional status', p.status], ['Associated firm', p.firmName], ['Location', location], ['Languages', p.languages?.join(', ')], ['Areas of practice', p.practice.join(', ')]]} />
            </Block>

            <Block id="qualifications" title="Qualifications & Professional Credentials">
              <p>Professional qualifications form the foundation of a Chartered Accountant’s career. Understanding these credentials helps visitors explore the professional’s educational background and applicable areas of expertise.</p>
              <div className="pareas">
                {p.credentials.map(([t, v], i) => <div key={t} className="parea"><span className="ic"><Icon name={['Award', 'BadgeCheck', 'School', 'FileCheck'][i] || 'Award'} size={20} /></span><div><strong>{t}</strong><p>{v}</p></div></div>)}
              </div>
              <Note>The professional credentials displayed on this profile are subject to applicable verification and publication requirements.</Note>
            </Block>

            <Block id="experience" title={`The Professional Journey of ${p.name}`}>
              <p>Every Chartered Accountant develops a unique professional journey shaped by education, practical experience, responsibilities and continuous learning.</p>
              <Timeline items={p.journey} />
              <Note>Professional growth is a continuous journey, supported by practical knowledge, changing regulations and ongoing learning.</Note>
            </Block>

            <Block id="practice" title="Areas of Practice">
              <p>The professional background of {p.name} includes the following applicable areas of Chartered Accountancy and financial practice.</p>
              <PracticeAreas items={p.practice} />
              <Note>Individual professional engagements remain subject to the Chartered Accountant’s qualifications, practice status and applicable regulatory requirements.</Note>
            </Block>

            {p.industries?.length > 0 && (
              <Block title="Industry Exposure">
                <p>Different industries present distinct accounting, financial and compliance requirements. The professional background of {p.name} includes experience across these industries, based on approved and documented information.</p>
                <Tags items={p.industries} icon="Factory" />
                <Note>Industry experience provides context about a professional’s background and does not imply guaranteed outcomes or superiority over other practitioners.</Note>
              </Block>
            )}

            <Block id="firm" title="Associated CA Firm">
              <p>{p.name} is currently associated with {p.firmName} as {p.designation}. Explore the firm’s professional background, team, areas of practice and approved office information through its dedicated CA Mitra profile.</p>
              <div className="office" style={{ marginTop: 16, display: 'flex', gap: 18, alignItems: 'center', flexWrap: 'wrap' }}>
                <span className="listing-logo">{initials(p.firmName)}</span>
                <Facts rows={[['Associated firm', p.firmName], ['Designation', 'Chartered Accountants'], ['Location', location], ['Established', p.firmEstablished], ['Firm structure', p.firmStructure]]} />
              </div>
              {p.firmHref && <TextLink href={p.firmHref}>View Firm Profile</TextLink>}
            </Block>

            <Block title="Professional Connections Beyond Boundaries">
              <p>Through the CA network, {p.name} can participate in relevant professional discussions and connect with Chartered Accountants whose knowledge and experience complement their own.</p>
              <div className="pareas">
                {[['Users', 'Professional Networking', 'Connect with members of the wider Chartered Accountancy profession.'], ['Lightbulb', 'Knowledge Exchange', 'Participate in relevant professional discussions and shared learning.'], ['Handshake', 'Professional Collaboration', 'Explore appropriate collaborative opportunities with other professionals.'], ['Cpu', 'Technology & Innovation', 'Explore developments in practice management and financial technology.'], ['GraduationCap', 'Professional Development', 'Stay connected with educational and learning opportunities.'], ['Globe', 'International Connectivity', 'Explore future opportunities for cross-border professional knowledge exchange.']].map(([i, t, d]) => (
                  <div key={t} className="parea"><span className="ic"><Icon name={i} size={20} /></span><div><strong>{t}</strong><p>{d}</p></div></div>
                ))}
              </div>
              <Note>All professional collaborations remain subject to applicable ethical requirements, independence obligations and mutual agreement.</Note>
              <TextLink href="/ca-network/collaboration/">Explore Professional Collaboration</TextLink>
            </Block>

            {p.development?.length > 0 && (
              <Block title="Beyond Professional Qualifications">
                <p>The Chartered Accountancy profession continues to evolve through regulatory changes, emerging technologies and changing business requirements. {p.name}’s professional development profile includes:</p>
                <Tags items={p.development} icon="BookOpen" />
              </Block>
            )}

            <Block title="Professional Location & Office Information">
              <p>{p.name} is professionally based in {p.city}, {p.state}. Visitors exploring Chartered Accountants in {p.city} can refer to the authorised location information on this profile.</p>
              <div className="offices">
                <div className="office"><strong><Icon name="Building2" size={17} />{p.firmName}</strong><p>{p.office.address}</p><small>{p.office.location}</small></div>
                <div className="office"><strong><Icon name="Clock" size={17} />Office hours</strong><p>{p.office.hours}</p><small>A map appears only after publication permissions are confirmed.</small></div>
              </div>
            </Block>

            <Block title="Understanding Professional Engagements">
              <p>Every professional engagement has its own scope, responsibilities and information requirements.</p>
              <Engagements who="the Chartered Accountant or associated firm" />
            </Block>

            <Block title="Professional Information & Verification">
              <p>Trust is central to the Chartered Accountancy profession. CA Mitra aims to maintain a reliable professional directory through appropriate information review and verification procedures.</p>
              <Verification rows={p.verification} lastReviewed={p.lastReviewed} />
            </Block>

            <Block id="professional-information" title={`Connect with ${p.name}`}>
              <ContactRows website={p.contact.website} websiteEvent="professional_website_click" rows={[['Building2', 'Associated firm', p.firmName], ['Globe', 'Official website', p.contact.website], ['Mail', 'Professional email', p.contact.email], ['Phone', 'Office contact', p.contact.phone], ['Link2', 'Professional profile', p.contact.linkedin]]} />
              <Note>Professional information is provided for authorised discovery and communication, subject to applicable professional and privacy requirements.</Note>
            </Block>

            <Block title="Frequently Asked Questions"><ProfileFaq items={faqs} /></Block>
          </div>

          <aside className="aside" aria-label="Profile summary">
            <div className="aside-card">
              <h3>Professional Summary</h3>
              <Facts one rows={[['Designation', p.designation], ['Qualification', p.qualification], ['Member since', p.memberSince], ['Profile review', p.status], ['Last updated', p.updated]]} />
            </div>
            <div className="aside-card">
              <h3>Associated Firm</h3>
              <p style={{ fontSize: 15, color: 'var(--ink)', fontWeight: 600 }}>{p.firmName}</p>
              <p style={{ fontSize: 14 }}>{location}</p>
              {p.firmHref && <TextLink href={p.firmHref}>View Firm Profile</TextLink>}
            </div>
            <div className="aside-cta">
              <h3>Are you a Chartered Accountant?</h3>
              <p>Establish your professional identity within the CA Mitra network.</p>
              <Btn href="/ca-network/join/" event="network_join_click" eventParams={{ placement: 'professional_profile' }}>Create Your Professional Profile</Btn>
            </div>
          </aside>
        </div>

        <section className="pblock" style={{ marginBottom: 88 }} aria-labelledby="community-h">
          <h2 className="h3" id="community-h">Connect with the Chartered Accountant Community</h2>
          <p>Explore professionals across different practice areas, locations and professional backgrounds within the CA Mitra ecosystem.</p>
          {related.length > 0
            ? <div className="related" style={{ marginTop: 18 }}>{related.map((r) => <Link key={r.slug} href={path(r)} className="city"><span className="listing-logo">{initials(r.name)}</span><span><strong>{r.name}</strong><small>Chartered Accountant · {r.city}, India</small></span></Link>)}</div>
            : <p style={{ marginTop: 10, color: 'var(--muted)' }}>No professional profiles have been published yet.</p>}
          <TextLink href="/ca-network/firms/">Explore Professional Directory</TextLink>
        </section>
      </div>

      <VisionBand
        eyebrow="Rooted in India. Built with a global vision."
        title="Individual Expertise. Collective Possibilities."
        text={['CA Mitra is building an ecosystem where Chartered Accountants can establish their professional identities, connect with peers and explore opportunities for shared learning and collaboration.', 'From Bangalore to professional communities across India, our vision extends towards an internationally connected accounting profession, supported by technology, knowledge and meaningful relationships.']}
        pillars={[['Users', 'Professional Community'], ['MapPin', 'National Connectivity'], ['Globe', 'Global Vision']]}
      />

      <FinalCta
        eyebrow="One profession. One connected community."
        title="Your Expertise. Your Identity. Your Future."
        text="Become part of a professional ecosystem that values individual expertise, encourages collaboration and creates opportunities for continuous professional development."
        actions={<><Btn href="/ca-network/join/" event="network_join_click" eventParams={{ placement: 'professional_final' }}>Create Your Professional Profile</Btn><Btn href="/ca-network/" variant="outline">Join the CA Network</Btn></>}
        note="CA Mitra · An initiative by Arquette Digital"
      />
    </>
  )
}
