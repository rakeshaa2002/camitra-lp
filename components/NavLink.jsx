'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function NavLink({ href, exact, className = '', children, ...rest }) {
  const path = usePathname() || '/'
  const here = path.endsWith('/') ? path : `${path}/`
  const active = exact ? here === href : href === '/' ? here === '/' : here.startsWith(href)
  return (
    <Link href={href} className={`${className}${active ? ' is-active' : ''}`} aria-current={here === href ? 'page' : undefined} {...rest}>
      {children}
    </Link>
  )
}
