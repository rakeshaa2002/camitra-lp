// Individual CA Firm Profile — the master dynamic template, /ca-network/firms/{firm-name-id}/.
// Copy: "Individual CA Firm Profile" (template 05). Only approved information is shown; sections without it are hidden.
// Unknown addresses return 404. Sample profiles carry noindex and no structured data.
import { notFound } from 'next/navigation'
import Link from 'next/link'
import Icon from '@/components/Icon'
import JsonLd from '@/components/JsonLd'
import ProfileNav from '@/components/ProfileNav'
import { Btn, FinalCta, Note, TextLink } from '@/components/ui'
import { SampleBar, ProfileHero, Block, Facts, Timeline, PracticeAreas, Tags, Verification, Engagements, ContactRows, ProfileFaq, NOT_PUBLISHED, initials } from '@/components/profile'
import { ALL_FIRMS, PUBLISHED_FIRMS } from '@/content/profiles'
import { pageMeta, graph, breadcrumbList, abs, ORG_ID, WEBSITE_ID } from '@/lib/seo'

export const dynamicParams = false
export function generateStaticParams() { return ALL_FIRMS.map((f) => ({ slug: f.slug })) }
const find = async (params) => { const { slug } = await params; return ALL_FIRMS.find((f) => f.slug === slug) }
const path = (f) => `/ca-network/firms/${f.slug}/`

export async function generateMetadata({ params }) {
  const f = await find(params)
  if (!f) return {}
  return pageMeta({
    title: `${f.name} – Chartered Accountants in ${f.city} | CA Mitra`,
    description: `Explore ${f.name} in ${f.city}. View approved firm information, professional qualifications, areas of practice and office details.`,
    ogTitle: `${f.name} | CA Mitra Professional Directory`,
    path: path(f),
    noindex: f.sample,
  })
}

export default async function FirmProfile({ params }) {
  const f = await find(params)
  if (!f) notFound()
  const url = abs(path(f))
  const crumbs = [{ name: 'Home', href: '/' }, { name: 'CA Network', href: '/ca-network/' }, { name: 'CA Firm Directory', href: '/ca-network/firms/' }, { name: f.name, href: path(f) }]
  const location = [f.city, f.state, f.country].filter(Boolean).join(', ')
  const practiceText = f.practice.slice(0, 4).join(', ').toLowerCase()
  const related = PUBLISHED_FIRMS.filter((x) => x.slug !== f.slug && x.city === f.city).slice(0, 3)
  const nav = [['overview', 'Overview'], f.team?.length && ['team', 'Our Team'], ['practice', 'Areas of Practice'], ['qualifications', 'Qualifications'], ['offices', 'Office Locations'], ['professional-information', 'Professional Information']].filter(Boolean)

  const faqs = [
    [`Where is ${f.name} located?`, `${f.name} is located in ${f.city}, ${f.state}. Approved office addresses and additional branch information are available in the office locations section.`],
    [`What areas of practice does ${f.name} undertake?`, `The firm’s approved profile includes ${f.practice.join(', ')}. The scope and availability of individual engagements depend on applicable professional qualifications and requirements.`],
    ['How can I check the firm’s professional credentials?', 'Visitors can review the firm’s published professional information and verification status on its CA Mitra profile. Where necessary, credentials should also be independently checked through appropriate official channels.'],
    f.offices > 1 && [`Does ${f.name} have more than one office?`, `The firm has ${f.offices} approved office locations. Additional office information is displayed where applicable.`],
    ['How much does the firm charge for professional work?', 'Professional fees depend on the nature, scope and requirements of the engagement. CA Mitra does not determine the fees charged by independently engaged Chartered Accountants.'],
    ['Can I find other Chartered Accountants near me through CA Mitra?', 'The CA Mitra directory is designed to support location-based professional discovery. Visitors can explore eligible profiles in their city or region once the relevant listings are available.'],
    ['Does CA Mitra recommend or endorse this firm?', 'No. Publication within the directory is intended to make approved professional information accessible. It does not represent an endorsement or guarantee of professional service quality.'],
    ['How can inaccurate firm information be corrected?', 'Authorised firm representatives can request profile updates through the proposed management process. Visitors can also report inaccurate information for review.'],
  ].filter(Boolean)

  const ld = f.sample ? null : graph(
    {
      '@type': 'ProfilePage', '@id': `${url}#profile`, url, name: `${f.name} - Chartered Accountants in ${f.city}`, dateModified: f.updated,
      isPartOf: { '@id': WEBSITE_ID }, publisher: { '@id': ORG_ID }, breadcrumb: { '@id': `${url}#breadcrumb` },
      mainEntity: {
        '@type': 'AccountingService', '@id': `${url}#firm`, name: f.name, description: f.about[0],
        ...(f.contact.website ? { url: f.contact.website } : {}),
        address: { '@type': 'PostalAddress', addressLocality: f.city, addressRegion: f.state, addressCountry: 'IN' },
      },
    },
    breadcrumbList(crumbs, path(f)),
  )

  return (
    <>
      {ld && <JsonLd data={ld} />}
      {f.sample && <SampleBar kind="firm" />}
      <ProfileHero
        crumbs={crumbs}
        name={f.name}
        title={`${f.name} – Chartered Accountants in ${f.city}`}
        sub={<><b>{f.designation}</b> • {location}</>}
        meta={[['CalendarDays', f.established && `Established ${f.established}`], ['Building2', f.structure], ['MapPin', f.offices && `${f.offices} office location${f.offices === 1 ? '' : 's'}`]]}
        summary={`${f.name} is a Chartered Accountancy practice based in ${f.city}, ${f.state}, established in ${f.established}. The firm works across ${practiceText}. Its CA Mitra profile provides information about its professional background, qualifications, team and office locations, helping visitors understand the practice and explore relevant professional connections.`}
        shareEvent="firm_profile_share"
      />
      <ProfileNav items={nav} />

      <div className="wrap">
        <div className="profile">
          <div>
            <Block id="overview" title={`About ${f.name}`}>
              {f.about.map((p) => <p key={p}>{p}</p>)}
              <Facts rows={[
                ['Registered firm name', f.name], ['Year of establishment', f.established], ['Firm structure', f.structure], ['Professional designation', f.designation],
                ['Head office / country', `${f.city}, ${f.state} / ${f.country}`], ['Firm registration number', NOT_PUBLISHED], ['Number of partners', f.partners],
                ['Languages supported', f.languages?.join(', ')], ['Official website', f.contact.website || NOT_PUBLISHED],
              ]} />
            </Block>

            {f.milestones?.length > 0 && (
              <Block title={`The Professional Journey of ${f.name}`}>
                <p>Since its establishment in {f.established}, {f.name} has developed its practice across {practiceText}.</p>
                <Timeline items={f.milestones} />
              </Block>
            )}

            {f.team?.length > 0 && (
              <Block id="team" title="Meet the Professional Team">
                <p>Each professional brings their own qualifications, experience and areas of practice to the firm.</p>
                <div className="team">
                  {f.team.map((m) => (
                    <div key={m.name} className="member">
                      <span className="member-avatar" aria-hidden="true"><Icon name="UserRound" size={28} /></span>
                      <strong>{m.name}</strong>
                      <small>{m.role}</small>
                      <p>{m.quals}{m.areas ? ` · ${m.areas}` : ''}</p>
                      {m.href && <TextLink href={m.href} event="professional_profile_click">View profile</TextLink>}
                    </div>
                  ))}
                </div>
                <Note>Professional photographs appear only when they are genuine and authorised; otherwise a neutral placeholder is shown.</Note>
              </Block>
            )}

            <Block id="practice" title={`Areas of Practice at ${f.name}`}>
              <p>Different Chartered Accountancy firms develop experience across different areas of professional work. The following information provides an overview of the approved practice areas associated with {f.name}.</p>
              <PracticeAreas items={f.practice} />
              <Note>The availability and scope of engagements depend on qualifications, regulations and independent assessment. CA Mitra does not itself undertake Chartered Accountancy engagements.</Note>
            </Block>

            {f.industries?.length > 0 && (
              <Block title="Industry Experience">
                <p>The professional background of {f.name} includes experience across these business sectors.</p>
                <Tags items={f.industries} icon="Factory" />
                <Note>This information provides context. It does not indicate superiority, specialisation or client outcomes.</Note>
              </Block>
            )}

            <Block id="qualifications" title="Qualifications & Professional Information">
              <p>Professional qualifications and registration details help visitors understand the background of a Chartered Accountancy practice.</p>
              <Facts one rows={f.qualifications} />
              <Note>Only verified and permissible professional credentials are displayed. Confidential verification documents remain within the authorised administration system.</Note>
            </Block>

            <Block title="Profile Verification">
              <p>CA Mitra aims to maintain reliable professional information through a structured profile review process.</p>
              <Verification rows={f.verification} lastReviewed={f.lastReviewed} />
            </Block>

            <Block id="offices" title={`Office Locations of ${f.name}`}>
              <p>{f.name} operates from the approved office locations below. Visitors looking for a CA firm in {f.city} can refer to the published office details for location information.</p>
              <div className="offices">
                {f.officeList.map((o) => (
                  <div key={o.label} className="office">
                    <strong><Icon name="MapPin" size={17} />{o.label}</strong>
                    <p>{o.address}</p>
                    {o.hours && <small><Icon name="Clock" size={13} /> {o.hours}</small>}
                  </div>
                ))}
              </div>
              <Note>A map appears only after the address and publication permissions are confirmed.</Note>
            </Block>

            {f.collaboration?.length > 0 && (
              <Block title="Professional Collaboration">
                <p>As part of the wider CA Mitra community, {f.name} has indicated interest in these professional networking and knowledge-sharing areas.</p>
                <Tags items={f.collaboration} icon="Handshake" />
                <Note>Professional relationships and collaborative engagements remain subject to applicable ethical requirements, independence obligations and the agreement of participating professionals.</Note>
                <TextLink href="/ca-network/collaboration/">Explore Professional Collaboration</TextLink>
              </Block>
            )}

            <Block title="Understanding Professional Engagements">
              <p>Every professional engagement has its own requirements. The nature of the work, complexity, scope, responsibilities and applicable professional standards may influence how an engagement is undertaken.</p>
              <Engagements />
            </Block>

            <Block id="professional-information" title={`Connect with ${f.name}`}>
              <p>Visitors seeking additional information about the firm may refer to its approved professional contact details and official website, where publication is permitted.</p>
              <ContactRows website={f.contact.website} websiteEvent="firm_website_click" rows={[['Globe', 'Official website', f.contact.website], ['Mail', 'Professional email', f.contact.email], ['Phone', 'Office number', f.contact.phone], ['Building2', 'Registered office', f.officeList[0]?.address]]} />
            </Block>

            <Block title="Frequently Asked Questions">
              <ProfileFaq items={faqs} />
            </Block>
          </div>

          <aside className="aside" aria-label="Profile summary">
            <div className="aside-card">
              <h3>Professional Details</h3>
              <Facts one rows={[['Registration information', NOT_PUBLISHED], ['Established', f.established], ['Firm structure', f.structure], ['Profile review', f.sample ? 'Sample — not reviewed' : f.lastReviewed ? `Reviewed ${f.lastReviewed}` : 'Pending'], ['Last updated', f.updated]]} />
            </div>
            <div className="aside-card">
              <h3>Office Information</h3>
              <Facts one rows={[['Head office', `${f.city}, ${f.state}`], ['Office locations', f.offices], ['Office hours', f.officeList[0]?.hours]]} />
              <TextLink href="#offices">View Office Location</TextLink>
            </div>
            <div className="aside-cta">
              <h3>Is this your practice?</h3>
              <p>Create a professional profile for your firm within the CA Mitra network.</p>
              <Btn href="/ca-network/list-your-firm/" event="list_firm_click" eventParams={{ placement: 'firm_profile' }}>List Your Firm</Btn>
              <p style={{ marginTop: 14, marginBottom: 0, fontSize: 13 }}><Link href="/contact/?topic=profile" style={{ color: 'var(--bright)' }}>Report incorrect information</Link></p>
            </div>
          </aside>
        </div>

        <section className="pblock" style={{ marginBottom: 88 }} aria-labelledby="related-h">
          <h2 className="h3" id="related-h">Explore More CA Firms in {f.city}</h2>
          <p>Explore other eligible Chartered Accountancy firms based on location and relevant professional information. Related profiles are shown using neutral criteria — never paid recommendations or quality rankings.</p>
          {related.length > 0 ? (
            <div className="related" style={{ marginTop: 18 }}>
              {related.map((r) => <Link key={r.slug} href={path(r)} className="city"><span className="listing-logo">{initials(r.name)}</span><span><strong>{r.name}</strong><small>{r.city}, {r.state}</small></span></Link>)}
            </div>
          ) : <p style={{ marginTop: 10, color: 'var(--muted)' }}>No other published firm profiles in {f.city} yet.</p>}
          <TextLink href={`/ca-network/firms/?city=${f.city.toLowerCase()}#results`}>Explore CA Firm Directory</TextLink>
        </section>
      </div>

      <FinalCta
        title="Your Expertise. Your Identity. A Connected Future."
        text="CA Mitra is building a dedicated professional ecosystem that brings Chartered Accountants together through networking, technology, knowledge and collaboration."
        actions={<><Btn href="/ca-network/list-your-firm/" event="list_firm_click" eventParams={{ placement: 'firm_profile_final' }}>List Your Firm</Btn><Btn href="/ca-network/" variant="outline">Explore the CA Network</Btn></>}
      />
    </>
  )
}
