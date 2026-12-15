'use client'
// A link that also records a conversion event (no personal data).
import Link from 'next/link'
import { track } from '@/lib/track'

export default function TrackLink({ href, event, params, children, ...rest }) {
  return <Link href={href} onClick={() => event && track(event, params)} {...rest}>{children}</Link>
}
