'use client'
// Section menu that stays in view on profile pages and marks the section being read.
import { useEffect, useState } from 'react'

export default function ProfileNav({ items }) {
  const [active, setActive] = useState(items[0]?.[0])
  useEffect(() => {
    const els = items.map(([id]) => document.getElementById(id)).filter(Boolean)
    const io = new IntersectionObserver((entries) => {
      const seen = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
      if (seen[0]) setActive(seen[0].target.id)
    }, { rootMargin: '-140px 0px -55% 0px' })
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [items])
  return (
    <nav className="pnav" aria-label="Profile sections">
      <div className="wrap pnav-row">
        {items.map(([id, label]) => (
          <a key={id} href={`#${id}`} className={active === id ? 'is-active' : undefined} aria-current={active === id ? 'true' : undefined}>{label}</a>
        ))}
      </div>
    </nav>
  )
}
