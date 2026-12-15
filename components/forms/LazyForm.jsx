'use client'
// Loads a form's code only when the visitor gets near it, so pages with a form lower down start faster.
// A placeholder of similar height holds the space until then. Forms at the top of a page (Contact) import
// InterestForm directly instead.
import { useEffect, useRef, useState } from 'react'
import dynamic from 'next/dynamic'

const Placeholder = ({ height }) => (
  <div className="form-ph" style={{ minHeight: height }} aria-busy="true">
    <span className="form-ph-line" /><span className="form-ph-line" /><span className="form-ph-line form-ph-short" />
    <span className="sr-only">Loading the form…</span>
  </div>
)

const InterestForm = dynamic(() => import('./InterestForm'), { loading: () => <Placeholder height={640} /> })
const FirmRegistration = dynamic(() => import('./FirmRegistration'), { loading: () => <Placeholder height={640} /> })

export default function LazyForm({ form, height = 640, ...props }) {
  const ref = useRef(null)
  const [show, setShow] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    // A link straight to the form's section (e.g. #enquiry) loads it at once.
    const hash = window.location.hash.slice(1)
    const target = hash && document.getElementById(decodeURIComponent(hash))
    if (target && target.contains(el)) { setShow(true); return }
    if (!('IntersectionObserver' in window)) { setShow(true); return }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setShow(true); io.disconnect() } }, { rootMargin: '1200px 0px' })
    io.observe(el)
    const onHash = () => { const t = document.getElementById(decodeURIComponent(window.location.hash.slice(1))); if (t && t.contains(el)) setShow(true) }
    window.addEventListener('hashchange', onHash)
    return () => { io.disconnect(); window.removeEventListener('hashchange', onHash) }
  }, [])

  return (
    <div ref={ref}>
      {!show ? <Placeholder height={height} /> : form === 'firm' ? <FirmRegistration {...props} /> : <InterestForm form={form} {...props} />}
    </div>
  )
}
