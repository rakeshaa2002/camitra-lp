// Building blocks for firm and professional profile pages. Sections with no approved information are hidden;
// missing fields are never filled with invented information.
import Link from 'next/link'
import Icon from '@/components/Icon'
import ShareButton from '@/components/ShareButton'
import TrackLink from '@/components/TrackLink'
import { Breadcrumbs, Eyebrow } from '@/components/ui'
import { practiceInfo } from '@/content/profiles'

export const initials = (name) => name.replace(/^CA\s+/, '').replace(/[^A-Za-z ]/g, ' ').split(' ').filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase()
export const NOT_PUBLISHED = 'Shown where publication is permitted'

export function SampleBar({ kind }) {
  return (
    <div className="sample-bar" role="note">
      <div className="wrap">
        <Icon name="Info" size={18} />
        <span><strong>Sample profile.</strong> This page previews the {kind} profile template with illustrative information. It is not a real {kind === 'firm' ? 'firm' : 'professional'} and is not listed in the directory.</span>
      </div>
    </div>
  )
}

export function ProfileHero({ crumbs, eyebrow, title, sub, meta, summary, person, name, shareEvent }) {
  return (
    <section className="phero">
      <div className="hero-bg" aria-hidden="true" />
      <div className="wrap">
        <Breadcrumbs crumbs={crumbs} />
        <div className="phero-main">
          <span className={`phero-logo${person ? ' is-person' : ''}`} aria-hidden="true">{person ? <Icon name="UserRound" size={44} /> : initials(name)}</span>
          <div>
            {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
            <h1 className="h1">{title}</h1>
            <p className="phero-sub">{sub}</p>
            <div className="phero-meta">{meta.filter(([, v]) => v).map(([icon, v]) => <span key={v}><Icon name={icon} size={15} />{v}</span>)}</div>
          </div>
          <div className="phero-actions">
            <a href="#professional-information" className="btn btn-white">View Professional Information</a>
            <ShareButton title={title} event={shareEvent} />
          </div>
        </div>
        {summary && <p className="phero-summary">{summary}</p>}
      </div>
    </section>
  )
}

export function Block({ id, title, children }) {
  return (
    <section id={id} className="pblock" aria-labelledby={id ? `${id}-h` : undefined}>
      <h2 className="h3" id={id ? `${id}-h` : undefined}>{title}</h2>
      {children}
    </section>
  )
}

export function Facts({ rows, one }) {
  return (
    <dl className={`facts${one ? ' facts-1' : ''}`}>
      {rows.filter(([, v]) => v != null && v !== '').map(([k, v]) => <div key={k} className="fact"><dt>{k}</dt><dd>{v}</dd></div>)}
    </dl>
  )
}

export function Timeline({ items }) {
  return (
    <ol className="timeline">
      {items.map(([year, title, text]) => <li key={title} className="tl"><span className="tl-year">{year}</span><div className="tl-body"><strong>{title}</strong><p>{text}</p></div></li>)}
    </ol>
  )
}

export function PracticeAreas({ items }) {
  return (
    <div className="pareas">
      {items.map((name) => {
        const [, text, icon] = practiceInfo(name)
        return <div key={name} className="parea"><span className="ic"><Icon name={icon} size={20} /></span><div><strong>{name}</strong>{text && <p>{text}</p>}</div></div>
      })}
    </div>
  )
}

export function Tags({ items, icon = 'Check' }) {
  return <div className="tags">{items.map((t) => <span key={t}><Icon name={icon} size={15} />{t}</span>)}</div>
}

export function Verification({ rows, lastReviewed }) {
  return (
    <>
      <dl className="ver">
        {rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd><span className={`status ${/^sample/i.test(v) ? 'status-sample' : /verified|checked/i.test(v) ? 'status-live' : 'status-planned'}`}><span className="status-dot" />{v}</span></dd></div>)}
        <div><dt>Last reviewed</dt><dd>{lastReviewed || 'Not yet reviewed'}</dd></div>
      </dl>
      <p className="note"><Icon name="Info" size={16} /><span>Verification indicates that specified information has been checked. It does not constitute a recommendation, professional endorsement or guarantee regarding the services. <Link href="/verification-policy/">Verification policy</Link></span></p>
    </>
  )
}

export function Engagements({ who = 'the respective firm' }) {
  return (
    <div className="engage">
      <div><h4>Professional fees</h4><p>Fees for independent professional engagements are determined by {who} in accordance with applicable requirements. CA Mitra does not set professional fees or guarantee the availability of any particular service.</p></div>
      <div><h4>Professional timelines</h4><p>The time required for professional work depends on the nature of the engagement, availability of information and applicable statutory or regulatory requirements. Obtain engagement details directly through permitted communication channels.</p></div>
    </div>
  )
}

export function ContactRows({ rows, website, websiteEvent }) {
  return (
    <>
      <div className="contact-rows">
        {rows.map(([icon, label, value]) => (
          <div key={label}><Icon name={icon} size={18} /><strong style={{ minWidth: 150, color: 'var(--ink)', fontWeight: 500 }}>{label}</strong><span>{value || NOT_PUBLISHED}</span></div>
        ))}
      </div>
      <div className="actions" style={{ marginTop: 20 }}>
        {website
          ? <TrackLink href={website} event={websiteEvent} className="btn btn-primary" target="_blank" rel="noopener noreferrer">Visit Official Website<Icon name="ExternalLink" size={17} /></TrackLink>
          : <span className="btn btn-quiet" aria-disabled="true" style={{ opacity: .6, cursor: 'not-allowed' }}>Official website not published</span>}
      </div>
    </>
  )
}

export function ProfileFaq({ items }) {
  return (
    <div style={{ marginTop: 8 }}>
      {items.map(([q, a]) => (
        <details key={q} className="faq-item">
          <summary><h3 className="h4">{q}</h3><span className="faq-plus" aria-hidden="true" /></summary>
          <p>{a}</p>
        </details>
      ))}
    </div>
  )
}
