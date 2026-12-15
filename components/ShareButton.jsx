'use client'
import { useState } from 'react'
import { Share2, Check } from 'lucide-react'
import { track } from '@/lib/track'

export default function ShareButton({ title, event = 'firm_profile_share', className = 'btn btn-ghost-dark' }) {
  const [done, setDone] = useState(false)
  const share = async () => {
    const url = window.location.href.split('#')[0]
    track(event)
    try {
      if (navigator.share) { await navigator.share({ title, url }); return }
      await navigator.clipboard.writeText(url)
      setDone(true); setTimeout(() => setDone(false), 2200)
    } catch { /* closed the share sheet */ }
  }
  return (
    <button type="button" className={className} onClick={share}>
      {done ? <Check size={18} /> : <Share2 size={18} />}{done ? 'Link copied' : 'Share Profile'}
    </button>
  )
}
