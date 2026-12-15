'use client'
// The interactive part of the header: the mobile menu, the CA Network menu on touch/keyboard, and the shadow on scroll.
import { useEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import { Menu, X } from 'lucide-react'

export default function HeaderShell({ children }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const path = usePathname()
  const ref = useRef(null)

  useEffect(() => { setOpen(false); ref.current?.querySelectorAll('.has-menu.is-open').forEach((m) => m.classList.remove('is-open')) }, [path])
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8)
    on(); window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  useEffect(() => {
    document.documentElement.classList.toggle('menu-open', open)
    const esc = (e) => { if (e.key === 'Escape') { setOpen(false); ref.current?.querySelectorAll('.has-menu.is-open').forEach((m) => m.classList.remove('is-open')) } }
    window.addEventListener('keydown', esc)
    return () => window.removeEventListener('keydown', esc)
  }, [open])

  // the CA Network menu opens on click as well as hover, so it works on touch screens and keyboards
  const onClick = (e) => {
    const btn = e.target.closest('[data-menu-toggle]')
    if (!btn) return
    const item = btn.closest('.has-menu')
    const next = !item.classList.contains('is-open')
    item.classList.toggle('is-open', next)
    btn.setAttribute('aria-expanded', String(next))
  }

  return (
    <header ref={ref} className={`site-header${scrolled ? ' is-scrolled' : ''}${open ? ' is-open' : ''}`} onClick={onClick}>
      <div className="wrap header-row">
        {children}
        <button type="button" className="menu-btn" aria-expanded={open} aria-controls="site-nav" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen((o) => !o)}>
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </header>
  )
}
