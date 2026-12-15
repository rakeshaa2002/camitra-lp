// The page kit: sections, headings, buttons, cards, steps, tables, FAQ and calls to action.
// Every internal link goes through link() so it only ever points at a page that exists.
import Link from 'next/link'
import Icon from '@/components/Icon'
import TrackLink from '@/components/TrackLink'
import { link } from '@/lib/site'

const cx = (...c) => c.filter(Boolean).join(' ')
const paras = (t) => (Array.isArray(t) ? t : t ? [t] : [])

export function Container({ children, className, narrow }) {
  return <div className={cx('wrap', narrow && 'wrap-narrow', className)}>{children}</div>
}

export function Section({ id, tone = 'white', className, children, label }) {
  return (
    <section id={id} className={cx('sec', `tone-${tone}`, className)} aria-label={label}>
      <Container>{children}</Container>
    </section>
  )
}

export function Eyebrow({ children }) {
  return children ? <p className="eyebrow">{children}</p> : null
}

export function Head({ eyebrow, title, lead, center, as: H = 'h2', className, children }) {
  return (
    <div className={cx('head rv', center && 'head-center', className)}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <H className="h2">{title}</H>
      {paras(lead).map((p, i) => <p key={i} className="lead">{p}</p>)}
      {children}
    </div>
  )
}

export function Btn({ href, children, variant = 'primary', arrow = true, event, eventParams, className, size }) {
  const cls = cx('btn', `btn-${variant}`, size && `btn-${size}`, className)
  const inner = (<>{children}{arrow && <Icon name="ArrowRight" size={18} className="btn-arrow" />}</>)
  const to = link(href)
  return event
    ? <TrackLink href={to} className={cls} event={event} params={eventParams}>{inner}</TrackLink>
    : <Link href={to} className={cls}>{inner}</Link>
}

export function Actions({ children, center, className }) {
  return <div className={cx('actions', center && 'actions-center', className)}>{children}</div>
}

export function TextLink({ href, children, event }) {
  const inner = (<>{children}<Icon name="ArrowRight" size={16} /></>)
  return event
    ? <TrackLink href={link(href)} className="tlink" event={event}>{inner}</TrackLink>
    : <Link href={link(href)} className="tlink">{inner}</Link>
}

export function Status({ kind = 'planned', children }) {
  return <span className={cx('status', `status-${kind}`)}><span className="status-dot" aria-hidden="true" />{children}</span>
}

// items: [icon, title, text, { href, cta, status: [label, kind], event }]
export function Cards({ items, cols = 3, variant, numbered }) {
  return (
    <div className={cx('grid', `g${cols}`)}>
      {items.map(([icon, title, text, more = {}], i) => (
        <article key={title} className={cx('card rv', variant && `card-${variant}`, more.href && 'card-link')}>
          <div className="card-top">
            {numbered ? <span className="card-num">{String(i + 1).padStart(2, '0')}</span> : icon && <span className="ic"><Icon name={icon} /></span>}
            {more.status && <Status kind={more.status[1]}>{more.status[0]}</Status>}
          </div>
          <h3 className="h3">{title}</h3>
          {text && <p>{text}</p>}
          {more.href && <TextLink href={more.href} event={more.event}>{more.cta || 'Learn more'}</TextLink>}
        </article>
      ))}
    </div>
  )
}

// A numbered journey: items [title, text]
export function Steps({ items, label }) {
  return (
    <ol className={cx('steps', items.length > 4 && 'steps-5')} aria-label={label}>
      {items.map(([title, text], i) => (
        <li key={title} className="step rv">
          <span className="step-num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
          <div>
            <h3 className="h4">{title}</h3>
            {text && <p>{text}</p>}
          </div>
        </li>
      ))}
    </ol>
  )
}

export function Chips({ items, icon = 'Check', className }) {
  return (
    <ul className={cx('chips', className)}>
      {items.map((t) => <li key={t} className="chip"><Icon name={icon} size={16} />{t}</li>)}
    </ul>
  )
}

export function Note({ children, icon = 'Info', className }) {
  return <p className={cx('note', className)}><Icon name={icon} size={16} />{children}</p>
}

// head: [capability, other, CA Mitra]; rows: [[capability, other, ours]]
export function Compare({ head, rows, caption }) {
  return (
    <div className="compare rv" role="region" aria-label={caption} tabIndex={0}>
      <table>
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr>{head.map((h, i) => <th key={h} scope="col" className={i === 2 ? 'ours' : undefined}>{i === 2 ? <span className="ours-head"><img src="/brand/ca-mitra-icon.png" alt="" width={22} height={22} loading="lazy" decoding="async" />{h}</span> : h}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map(([a, b, c]) => (
            <tr key={a}>
              <th scope="row">{a}</th>
              <td>{b}</td>
              <td className="ours"><Icon name="CircleCheck" size={18} />{c}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export function Faq({ items, eyebrow = 'Questions & answers', title = 'Frequently Asked Questions', lead, tone = 'white', id = 'faq' }) {
  return (
    <Section id={id} tone={tone}>
      <div className="faq">
        <div className="faq-side">
          <Head eyebrow={eyebrow} title={title} lead={lead} />
          <div className="faq-help rv">
            <span className="ic"><Icon name="MessagesSquare" /></span>
            <div>
              <h3 className="h4">Still have a question?</h3>
              <p>Our team is happy to help with anything not covered here.</p>
              <TextLink href="/contact/">Contact our team</TextLink>
            </div>
          </div>
        </div>
        <div className="faq-list">
          {items.map(([q, a], i) => (
            <details key={q} className="faq-item" open={i === 0}>
              <summary><h3 className="h4">{q}</h3><span className="faq-plus" aria-hidden="true" /></summary>
              {paras(a).map((p, j) => <p key={j}>{p}</p>)}
            </details>
          ))}
        </div>
      </div>
    </Section>
  )
}

export function FinalCta({ eyebrow, title, text, actions, tagline = 'Connecting Expertise. Empowering Growth.', tone = 'indigo', note }) {
  return (
    <section className={cx('final', `tone-${tone}`)}>
      <div className="final-art" aria-hidden="true"><span /><span /><span /></div>
      <Container>
        <div className="final-inner rv">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2 className="h2">{title}</h2>
          {paras(text).map((p, i) => <p key={i} className="lead">{p}</p>)}
          <Actions center>{actions}</Actions>
          <p className="final-tag">{tagline}</p>
          {note && <p className="final-note">{note}</p>}
        </div>
      </Container>
    </section>
  )
}

export function Breadcrumbs({ crumbs }) {
  return (
    <nav aria-label="Breadcrumb" className="crumbs">
      <ol>
        {crumbs.map((c, i) => (
          <li key={c.name}>
            {i < crumbs.length - 1 ? <Link href={link(c.href)}>{c.name}</Link> : <span aria-current="page">{c.name}</span>}
            {i < crumbs.length - 1 && <Icon name="ChevronRight" size={14} />}
          </li>
        ))}
      </ol>
    </nav>
  )
}

export function PageHero({ eyebrow, title, lead, actions, crumbs, art, center, children, foot, className }) {
  return (
    <section className={cx('hero', center && 'hero-center', art && 'hero-split', className)}>
      <div className="hero-bg" aria-hidden="true" />
      <Container>
        {crumbs && <Breadcrumbs crumbs={crumbs} />}
        <div className="hero-grid">
          <div className="hero-copy">
            <Eyebrow>{eyebrow}</Eyebrow>
            <h1 className="h1">{title}</h1>
            {paras(lead).map((p, i) => <p key={i} className="hero-lead">{p}</p>)}
            {actions && <Actions center={center}>{actions}</Actions>}
            {children}
            {foot && <div className="hero-foot">{foot}</div>}
          </div>
          {art && <div className="hero-art">{art}</div>}
        </div>
      </Container>
    </section>
  )
}

// Two columns: copy and a visual.
export function Split({ children, media, reverse, className, align = 'center' }) {
  return (
    <div className={cx('split', reverse && 'split-rev', `split-${align}`, className)}>
      <div className="split-copy rv">{children}</div>
      <div className="split-media rv">{media}</div>
    </div>
  )
}

export function Prose({ children }) {
  return <div className="prose">{paras(children).map((p, i) => <p key={i}>{p}</p>)}</div>
}

// Facts list: [[label, value]]
export function Facts({ rows, className }) {
  return (
    <dl className={cx('facts', className)}>
      {rows.filter(([, v]) => v != null && v !== '').map(([k, v]) => (
        <div key={k} className="fact"><dt>{k}</dt><dd>{v}</dd></div>
      ))}
    </dl>
  )
}
