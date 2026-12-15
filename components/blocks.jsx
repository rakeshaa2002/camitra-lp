// Larger sections that several pages share.
import Icon from '@/components/Icon'
import { Section, Head, Actions, Btn, Chips, Note, Status, Eyebrow, TextLink } from '@/components/ui'
import { Globe, ProductShot } from '@/components/art'

// "Rooted in India. Built with a Global Vision." — the dark, full-width national and international section.
export function VisionBand({ id = 'vision', eyebrow, title, text, pillars, note, tagline, actions, chips }) {
  return (
    <Section id={id} tone="night">
      <div className="vision">
        <div className="rv">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2 className="h2" style={{ marginBottom: 20 }}>{title}</h2>
          {text.map((p, i) => <p key={i} className="lead" style={{ marginTop: i ? 14 : 0 }}>{p}</p>)}
          <div className="pillars">
            {pillars.map(([icon, label]) => <div key={label} className="pillar"><Icon name={icon} /><strong>{label}</strong></div>)}
          </div>
          {tagline && <p className="vision-tag">{tagline}</p>}
          {actions && <Actions>{actions}</Actions>}
          {note && <Note>{note}</Note>}
        </div>
        <div className="rv"><Globe chips={chips || [['MapPin', 'India'], ['Globe', 'Global collaboration']]} /></div>
      </div>
    </Section>
  )
}

// Practice technology: copy and modules beside a real screen from the working demonstration.
export function TechBand({ id = 'technology', eyebrow, title, text, items, actions, tone = 'night', note, status = ['Working demonstration available', 'live'] }) {
  return (
    <Section id={id} tone={tone}>
      <div className="split split-center">
        <div className="split-copy rv">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2 className="h2">{title}</h2>
          {text.map((p, i) => <p key={i} className="lead" style={{ marginTop: i ? 14 : 0 }}>{p}</p>)}
          <div style={{ marginTop: 24 }}><Status kind={status[1]}>{status[0]}</Status></div>
          <Chips items={items} className="chips-tech" />
          {actions && <Actions>{actions}</Actions>}
          {note && <Note>{note}</Note>}
        </div>
        <div className="split-media rv"><ProductShot /></div>
      </div>
    </Section>
  )
}

// A real search form: it opens the directory with the chosen filters (GET, no script needed).
export function DirectorySearch({ cities, q = '', city = '', compact }) {
  return (
    <form className={`search${compact ? ' search-compact' : ''}`} action="/ca-network/firms/" method="get" role="search" aria-label="Search the CA firm directory">
      <div className="search-field">
        <Icon name="Search" size={20} />
        <label htmlFor={compact ? 'sq-c' : 'sq'} className="sr-only">Search by CA firm or professional name</label>
        <input id={compact ? 'sq-c' : 'sq'} name="q" defaultValue={q} placeholder="Search by CA firm or professional name" autoComplete="off" />
      </div>
      {cities.length > 0 && (
        <div className="search-field">
          <Icon name="MapPin" size={20} />
          <label htmlFor={compact ? 'sc-c' : 'sc'} className="sr-only">Select city or location</label>
          <select id={compact ? 'sc-c' : 'sc'} name="city" defaultValue={city}>
            <option value="">All cities in India</option>
            {cities.map(([slug, name]) => <option key={slug} value={slug}>{name}</option>)}
          </select>
        </div>
      )}
      <button type="submit" className="btn btn-primary">Search<Icon name="ArrowRight" size={18} /></button>
    </form>
  )
}

// Who a page is for: [icon, title, text]
export function Audience({ items }) {
  return (
    <div className={`grid g${items.length > 4 ? 3 : items.length === 4 ? 4 : 2}`}>
      {items.map(([icon, title, text]) => (
        <article key={title} className="card card-flat rv">
          <span className="ic"><Icon name={icon} /></span>
          <h3 className="h3">{title}</h3>
          <p>{text}</p>
        </article>
      ))}
    </div>
  )
}

export { Head, Btn }

// Proposed packages without prices: [name, audience, pricing label, features, cta]. Every CTA opens the enquiry form.
export function Packages({ items, href = '#enquiry' }) {
  return (
    <div className="grid g3 packages">
      {items.map(([name, audience, label, features, cta], i) => (
        <article key={name} className={`card package rv${i === 1 ? ' package-mid' : ''}`}>
          <p className="package-label">{label}</p>
          <h3 className="h3">{name}</h3>
          <p>{audience}</p>
          <ul className="sol-list">{features.map((f) => <li key={f}><Icon name="Check" size={15} />{f}</li>)}</ul>
          <TextLink href={href}>{cta}</TextLink>
        </article>
      ))}
    </div>
  )
}

// Indicative timelines: rows [type, range].
export function Timeline({ caption, head, rows }) {
  return (
    <div className="compare timeline rv" role="region" aria-label={caption} tabIndex={0}>
      <table>
        <caption className="sr-only">{caption}</caption>
        <thead><tr>{head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
        <tbody>{rows.map(([a, b]) => <tr key={a}><th scope="row">{a}</th><td>{b}</td></tr>)}</tbody>
      </table>
    </div>
  )
}

// Connected pieces of the ecosystem: [icon, title, text], joined by arrows.
export function Flow({ items, label }) {
  return (
    <ol className="flow" aria-label={label}>
      {items.map(([icon, title, text], i) => (
        <li key={title} className="flow-node rv">
          <span className="ic"><Icon name={icon} /></span>
          <div>
            <span className="flow-num">{String(i + 1).padStart(2, '0')}</span>
            <h3 className="h4">{title}</h3>
            {text && <p>{text}</p>}
          </div>
        </li>
      ))}
    </ol>
  )
}
