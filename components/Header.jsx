// White header with the official logo, the main navigation and the two account actions (blueprint: Login, Join for Free).
import Link from 'next/link'
import { ChevronDown } from 'lucide-react'
import HeaderShell from '@/components/HeaderShell'
import NavLink from '@/components/NavLink'
import TrackLink from '@/components/TrackLink'
import Icon from '@/components/Icon'
import { HeaderLogo } from '@/components/Logo'
import { NAV, link } from '@/lib/site'

// Menu items in their groups, keeping the order they are listed in.
function groups(menu) {
  const out = new Map()
  for (const m of menu) out.set(m.group || '', [...(out.get(m.group || '') || []), m])
  return [...out]
}

export default function Header() {
  return (
    <HeaderShell>
      <HeaderLogo />
      <nav id="site-nav" className="nav" aria-label="Main">
        <ul className="nav-list">
          {NAV.map((item) => item.menu ? (
            <li key={item.label} className="has-menu">
              <span className="nav-split">
                <NavLink href={item.href} className="nav-link">{item.label}</NavLink>
                <button type="button" className="nav-caret" data-menu-toggle aria-expanded="false" aria-label={`${item.label} pages`}>
                  <ChevronDown size={16} />
                </button>
              </span>
              <div className={`menu${item.all ? ' menu-wide' : ''}`}>
                <div className="menu-cols">
                  {groups(item.menu).map(([group, items]) => (
                    <div key={group || 'all'}>
                      {group && <p className="menu-group">{group}</p>}
                      <ul>
                        {items.map((m) => (
                          <li key={m.href}>
                            <NavLink href={link(m.href)} exact className="menu-link">
                              <span className="ic ic-sm"><Icon name={m.icon} size={18} /></span>
                              <span><strong>{m.label}</strong><small>{m.text}</small></span>
                            </NavLink>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
                {item.all && <Link href={link(item.all[1])} className="menu-all">{item.all[0]}<Icon name="ArrowRight" size={16} /></Link>}
              </div>
            </li>
          ) : (
            <li key={item.label} className={item.href === '/' ? 'nav-home' : undefined}><NavLink href={link(item.href)} className="nav-link">{item.label}</NavLink></li>
          ))}
        </ul>
        <div className="nav-actions">
          <Link href={link('/sign-in/')} className="btn btn-quiet btn-sm">Login</Link>
          <TrackLink href="/connect/#register" event="join_community_click" params={{ placement: 'header' }} className="btn btn-primary btn-sm">Join for Free</TrackLink>
        </div>
      </nav>
    </HeaderShell>
  )
}
