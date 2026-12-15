// Illustrations built from shapes and the official mark — no stock or AI photography.
// They describe connections between professionals, not accounting transactions (content plan, hero direction).
import Image from 'next/image'
import Icon from '@/components/Icon'

const ring = (n, r = 40, start = -90) => Array.from({ length: n }, (_, i) => {
  const a = ((start + (360 / n) * i) * Math.PI) / 180
  return [50 + r * Math.cos(a), 50 + r * Math.sin(a)]
})

// Nodes orbiting the CA Mitra mark. nodes: [[icon, label]]
export function Orbit({ nodes, label }) {
  const pts = ring(nodes.length)
  return (
    <div className="orbit" role="img" aria-label={label}>
      <svg className="orbit-svg" viewBox="0 0 100 100" aria-hidden="true">
        <defs>
          <radialGradient id="orbitGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#3FD3C4" stopOpacity=".28" />
            <stop offset="100%" stopColor="#3FD3C4" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="50" cy="50" r="30" fill="url(#orbitGlow)" />
        <circle cx="50" cy="50" r="40" className="orbit-ring" />
        <circle cx="50" cy="50" r="24" className="orbit-ring orbit-ring-2" />
        <polygon points={pts.map((p) => p.join(',')).join(' ')} className="orbit-web" />
        {pts.map(([x, y], i) => <line key={i} x1="50" y1="50" x2={x} y2={y} className="orbit-spoke" style={{ animationDelay: `${i * -0.6}s` }} />)}
      </svg>
      <div className="orbit-core"><Image src="/brand/ca-mitra-icon.png" alt="" width={64} height={63} priority /></div>
      {nodes.map(([icon, text], i) => (
        <div key={text} className="orbit-node" style={{ left: `${pts[i][0]}%`, top: `${pts[i][1]}%`, animationDelay: `${i * 0.12}s` }}>
          <span className="orbit-ic"><Icon name={icon} size={18} /></span>
          <span>{text}</span>
        </div>
      ))}
    </div>
  )
}

// A connected globe: a cluster of nodes in India with arcs reaching outward. chips: [[icon, text]]
export function Globe({ chips = [], label = 'Professional network connecting Chartered Accountants across India and beyond' }) {
  const india = [[262, 196], [248, 222], [270, 232], [255, 250], [282, 212], [240, 205]]
  const far = [[118, 132], [92, 238], [180, 318], [318, 110]]
  return (
    <div className="globe" role="img" aria-label={label}>
      <svg viewBox="0 0 400 400" aria-hidden="true">
        <defs>
          <radialGradient id="gFill" cx="38%" cy="32%" r="75%">
            <stop offset="0%" stopColor="#2B3A9C" />
            <stop offset="70%" stopColor="#1E2A78" />
            <stop offset="100%" stopColor="#141B4D" />
          </radialGradient>
          <radialGradient id="gHalo" cx="50%" cy="50%" r="50%">
            <stop offset="60%" stopColor="#3FD3C4" stopOpacity=".18" />
            <stop offset="100%" stopColor="#3FD3C4" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="200" cy="200" r="196" fill="url(#gHalo)" />
        <circle cx="200" cy="200" r="150" fill="url(#gFill)" stroke="rgba(63,211,196,.35)" />
        <g className="globe-grid">
          {[40, 80, 120].map((rx) => <ellipse key={rx} cx="200" cy="200" rx={rx} ry="150" />)}
          {[-100, -50, 0, 50, 100].map((dy) => <ellipse key={dy} cx="200" cy={200 + dy} rx={Math.sqrt(150 * 150 - dy * dy)} ry={Math.max(6, 22 - Math.abs(dy) / 6)} />)}
        </g>
        <g className="globe-arcs">
          {far.map(([x, y], i) => {
            const [sx, sy] = india[i % india.length]
            const mx = (sx + x) / 2, my = Math.min(sy, y) - 70
            return <path key={i} d={`M${sx},${sy} Q${mx},${my} ${x},${y}`} style={{ animationDelay: `${i * -1.1}s` }} />
          })}
          {india.slice(1).map(([x, y], i) => <line key={i} x1={india[0][0]} y1={india[0][1]} x2={x} y2={y} />)}
        </g>
        <g className="globe-nodes">
          {far.map(([x, y], i) => <circle key={`f${i}`} cx={x} cy={y} r="4.5" className="node-far" />)}
          {india.map(([x, y], i) => <circle key={`i${i}`} cx={x} cy={y} r={i === 0 ? 7 : 4.5} className={i === 0 ? 'node-hub' : 'node'} style={{ animationDelay: `${i * 0.4}s` }} />)}
        </g>
      </svg>
      {chips.map(([icon, text], i) => (
        <span key={text} className={`globe-chip globe-chip-${i}`}><Icon name={icon} size={15} />{text}</span>
      ))}
    </div>
  )
}

// Real CA Firm OS screen (demo data) in a browser frame.
// priority: preload the screenshot. Measured on 2026-12-13 it slowed first paint on throttled mobile even in
// the hero (the heading, not the image, is the largest paint), so pages leave it off and it lazy-loads.
export function ProductShot({ caption = 'Working demonstration of the CA Mitra practice management software, shown with fictional demo data.', priority = false }) {
  return (
    <figure className="shot">
      <div className="shot-frame">
        <div className="shot-bar" aria-hidden="true"><i /><i /><i /><span>Partner dashboard · demo</span></div>
        <Image src="/images/ca-practice-management-software.webp" alt="CA practice management software interface: partner dashboard with team, tasks, filings and approvals" width={1440} height={900} sizes="(max-width: 900px) 100vw, 640px" priority={priority} />
      </div>
      <figcaption>{caption}</figcaption>
    </figure>
  )
}

// Firm A and firm B connected through CA Mitra.
export function CollabDiagram() {
  return (
    <div className="collab" role="img" aria-label="Two independent CA firms with complementary expertise connected through CA Mitra">
      <div className="collab-row">
        <div className="collab-firm"><span className="ic"><Icon name="Building2" /></span><strong>CA Firm A</strong><small>Taxation &amp; Compliance</small></div>
        <div className="collab-hub">
          <Image src="/brand/ca-mitra-icon.png" alt="" width={48} height={47} />
          <strong>CA Mitra</strong>
          <small>Professional Connectivity &amp; Knowledge Exchange</small>
        </div>
        <div className="collab-firm"><span className="ic"><Icon name="Building2" /></span><strong>CA Firm B</strong><small>Financial Reporting &amp; Advisory</small></div>
      </div>
      <div className="collab-out">
        <span className="collab-label">Shared outcomes</span>
        <ul>{['Shared Knowledge', 'Professional Relationships', 'Eligible Cooperation'].map((t) => <li key={t}><Icon name="CircleCheck" size={16} />{t}</li>)}</ul>
      </div>
    </div>
  )
}

// What an approved firm profile will look like. Illustrative only.
export function ProfilePreview({ compact }) {
  return (
    <div className={`pp${compact ? ' pp-compact' : ''}`} role="img" aria-label="Illustrative CA firm profile layout, not a live listing">
      <span className="pp-flag">Illustrative</span>
      <div className="pp-banner">
        <span className="pp-logo">YF</span>
        <div>
          <strong>Your Firm Name</strong>
          <small>Chartered Accountants</small>
          <span className="pp-loc"><Icon name="MapPin" size={14} />Bengaluru, Karnataka, India</span>
        </div>
      </div>
      <div className="pp-tabs" aria-hidden="true"><b>Overview</b><span>Professional Details</span><span>Areas of Practice</span>{!compact && <span>Office Information</span>}</div>
      <div className="pp-body">
        <div className="pp-row"><span>About your firm</span><p>Factual overview of professional background, structure and relevant experience</p></div>
        {!compact && <div className="pp-row"><span>Details</span><p>Year of establishment · firm registration · designation · office locations · languages · website</p></div>}
        <div className="pp-row"><span>Professional information</span><p className="pp-tags"><i>Accounting</i><i>Taxation</i><i>Business Advisory</i>{!compact && <i>Financial Management</i>}</p></div>
        <div className="pp-row"><span>Verification</span><p className="pp-ver"><Icon name="ShieldCheck" size={15} />Status and scope of checks</p></div>
      </div>
    </div>
  )
}

// Website design concept: a browser window drawn from shapes. Illustrative only, not a client project.
export function SiteConcept({ variant = 'corporate', title, caption }) {
  return (
    <figure className={`concept concept-${variant}`}>
      <div className="concept-window">
        <div className="concept-bar" aria-hidden="true"><i /><i /><i /><span>yourfirm.in</span></div>
        <div className="concept-nav"><strong>YOUR CA FIRM</strong><span>About</span><span>Practice</span><span>Contact</span></div>
        <div className="concept-hero">
          <p className="concept-title">{title}</p>
          <span className="concept-line" aria-hidden="true" />
          <span className="concept-line concept-line-short" aria-hidden="true" />
          <span className="concept-btn" aria-hidden="true" />
        </div>
        <ul className="concept-tabs"><li>Professional Profile</li><li>Areas of Practice</li><li>Contact Details</li></ul>
      </div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  )
}

const Skeleton = ({ rows = 3 }) => (
  <div className="dev-screen" aria-hidden="true">
    <span className="dev-top" />
    <span className="dev-block" />
    {Array.from({ length: rows }, (_, i) => <span key={i} className="dev-line" />)}
  </div>
)

// Desktop, tablet and mobile outlines: one layout adapting across devices.
export function DeviceTrio() {
  return (
    <figure className="devices">
      <div className="devices-row">
        <div className="device device-desktop"><Skeleton rows={4} /><span>Desktop</span></div>
        <div className="device device-tablet"><Skeleton rows={3} /><span>Tablet</span></div>
        <div className="device device-mobile"><Skeleton rows={3} /><span>Mobile</span></div>
      </div>
      <figcaption>Illustrative layout across supported devices</figcaption>
    </figure>
  )
}

// Android app concept: a phone drawn from shapes. items: menu rows shown on the screen.
export function PhoneConcept({ title, items, className }) {
  return (
    <div className={`phone${className ? ` ${className}` : ''}`}>
      <div className="phone-screen">
        <div className="phone-head"><strong>YOUR CA FIRM</strong><span>{title}</span></div>
        <ul className="phone-list">{items.map((item) => <li key={item}><i aria-hidden="true" />{item}</li>)}</ul>
        <ul className="phone-tabs"><li>Home</li><li>Files</li><li>Profile</li></ul>
      </div>
    </div>
  )
}

export const APP_CONCEPTS = [
  ['Client workspace', ['My Documents', 'My Assignments', 'Requests', 'Invoices']],
  ['Employee workspace', ['Assigned Tasks', 'Due Dates', 'Documents', 'Submit Review']],
  ['Partner dashboard', ['Team Workload', 'Assignments', 'Pending Reviews', 'Billing']],
]

export function PhoneTrio({ caption = 'Illustrative app concept — not a production screenshot.', fan }) {
  return (
    <figure className={`phones${fan ? ' phones-fan' : ''}`}>
      <div className="phones-row">
        {APP_CONCEPTS.map(([title, items]) => <PhoneConcept key={title} title={title} items={items} />)}
      </div>
      <figcaption>{caption}</figcaption>
    </figure>
  )
}

// CA Mitra Connect: static community wireframe from the master blueprint. Illustrative, not a live product.
const CONNECT_SIDEBAR = [
  ['Workspace', ['Home', 'Direct messages', 'Notifications']],
  ['Channels', ['general', 'gst', 'income-tax', 'audit', 'technology']],
  ['Opportunities', ['projects', 'jobs', 'articleship', 'study-groups']],
]
const CONNECT_THREAD = [
  ['CA Member', 'Welcome. Share your professional questions.'],
  ['Student Member', 'How does audit documentation work?'],
  ['Professional Member', 'Here’s a general checklist — no client records.'],
]

export function ConnectPreview({ caption = 'Illustrative wireframe, not a live product screenshot.' }) {
  return (
    <figure className="cx">
      <div className="cx-window">
        <div className="concept-bar" aria-hidden="true"><i /><i /><i /><span>CA Mitra / Connect</span></div>
        <div className="cx-body">
          <nav className="cx-side" aria-label="Illustrative community channels">
            {CONNECT_SIDEBAR.map(([title, items]) => (
              <div key={title}>
                <p>{title}</p>
                <ul>{items.map((c) => <li key={c} className={c === 'audit' ? 'is-on' : undefined}>{title === 'Workspace' ? c : `# ${c}`}</li>)}</ul>
              </div>
            ))}
          </nav>
          <div className="cx-main">
            <p className="cx-channel"># audit</p>
            <ul className="cx-thread">
              {CONNECT_THREAD.map(([who, text]) => (
                <li key={who}><span className="cx-avatar" aria-hidden="true" /><div><strong>{who}</strong><p>{text}</p></div></li>
              ))}
            </ul>
            <div className="cx-composer" aria-hidden="true">Write a message…</div>
          </div>
        </div>
      </div>
      <figcaption>{caption}</figcaption>
    </figure>
  )
}
