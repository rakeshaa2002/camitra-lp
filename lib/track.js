'use client'
// Google Analytics events. Only the event name and non-personal details (form, step, interest flags) are sent:
// never names, emails, phone numbers or registration numbers.
export function track(event, params = {}) {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return
  window.gtag('event', event, params)
}
