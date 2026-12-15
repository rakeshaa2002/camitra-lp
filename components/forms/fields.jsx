'use client'
// Form controls shared by every website form. Labels, error text and keyboard use follow the content plan's
// accessibility notes: every control has a visible label, errors are announced and tied to their field.
import Link from 'next/link'
import { Check, CircleAlert } from 'lucide-react'
import { INDIA_STATES } from '@/lib/forms'

const INPUT = { email: 'email', tel: 'tel', url: 'url' }

function withPolicyLink(text) {
  const at = text.indexOf('Privacy Policy')
  if (at === -1) return text
  return (<>{text.slice(0, at)}<Link href="/privacy-policy/" target="_blank">Privacy Policy</Link>{text.slice(at + 14)}</>)
}

export function StatesList() {
  return <datalist id="states">{INDIA_STATES.map((s) => <option key={s} value={s} />)}</datalist>
}

export function ErrorText({ id, children }) {
  return children ? <p id={id} className="f-error"><CircleAlert size={15} aria-hidden="true" />{children}</p> : null
}

export function Field({ fd, value, error, onChange, prefix, hideLabel }) {
  const id = `${prefix}-${fd.name}`
  const errId = `${id}-err`
  const common = { id, name: fd.name, 'aria-invalid': error ? true : undefined, 'aria-describedby': error ? errId : undefined }
  const size = fd.third ? 'f-third' : fd.half ? 'f-half' : 'f-full'

  if (fd.type === 'checks' || fd.type === 'radio') {
    const multi = fd.type === 'checks'
    return (
      <fieldset className={`f f-full f-group${error ? ' has-error' : ''}`} aria-describedby={error ? errId : undefined}>
        <legend className="f-label">{fd.label}{fd.required && <span className="f-req" aria-hidden="true"> *</span>}</legend>
        <div className={multi ? 'f-tiles' : 'f-pills'}>
          {fd.options.map((opt) => {
            const on = multi ? value.includes(opt) : value === opt
            return (
              <label key={opt} className={`f-tile${on ? ' is-on' : ''}`}>
                <input
                  type={multi ? 'checkbox' : 'radio'}
                  name={fd.name}
                  value={opt}
                  checked={on}
                  onChange={() => onChange(fd.name, multi ? (on ? value.filter((v) => v !== opt) : [...value, opt]) : opt)}
                />
                <span className="f-box" aria-hidden="true">{on && <Check size={13} strokeWidth={3} />}</span>
                <span>{opt}</span>
              </label>
            )
          })}
        </div>
        <ErrorText id={errId}>{error}</ErrorText>
      </fieldset>
    )
  }

  if (fd.type === 'consent') {
    return (
      <div className={`f f-full${error ? ' has-error' : ''}`}>
        <label className="f-consent">
          <input type="checkbox" {...common} checked={!!value} onChange={(e) => onChange(fd.name, e.target.checked)} />
          <span className="f-box" aria-hidden="true">{value && <Check size={13} strokeWidth={3} />}</span>
          <span>{withPolicyLink(fd.label)}{fd.required && <span className="f-req" aria-hidden="true"> *</span>}</span>
        </label>
        <ErrorText id={errId}>{error}</ErrorText>
      </div>
    )
  }

  let control
  if (fd.type === 'select') {
    control = (
      <select {...common} value={value} onChange={(e) => onChange(fd.name, e.target.value)} required={fd.required}>
        {!fd.initial && <option value="">{fd.placeholder || 'Select…'}</option>}
        {fd.options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
    )
  } else if (fd.type === 'textarea') {
    control = <textarea {...common} rows={4} value={value} maxLength={fd.max || 1000} onChange={(e) => onChange(fd.name, e.target.value)} placeholder={fd.placeholder} />
  } else {
    const numeric = fd.type === 'year' || fd.type === 'count'
    control = (
      <input
        {...common}
        type={INPUT[fd.type] || 'text'}
        inputMode={numeric ? 'numeric' : undefined}
        autoComplete={fd.auto || 'off'}
        list={fd.list}
        value={value}
        placeholder={fd.placeholder}
        maxLength={fd.max || 120}
        required={fd.required}
        onChange={(e) => onChange(fd.name, e.target.value)}
      />
    )
  }
  return (
    <div className={`f ${size}${error ? ' has-error' : ''}`}>
      <label htmlFor={id} className={hideLabel ? 'sr-only' : 'f-label'}>{fd.label}{fd.required && <span className="f-req" aria-hidden="true"> *</span>}</label>
      {control}
      <ErrorText id={errId}>{error}</ErrorText>
    </div>
  )
}

// Hidden from people; bots tend to fill it in.
export function Honeypot({ value, onChange }) {
  return (
    <div className="hp" aria-hidden="true">
      <label>Company website<input tabIndex={-1} autoComplete="off" value={value} onChange={(e) => onChange(e.target.value)} /></label>
    </div>
  )
}

export async function sendForm(form, data, startedAt, company) {
  try {
    const res = await fetch('/api/register', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ form, data, startedAt, company }) })
    const body = await res.json().catch(() => ({}))
    if (res.ok && body.ok) return { ok: true, ref: body.ref }
    return { ok: false, error: body.error || 'Something went wrong. Please try again.', errors: body.errors || {} }
  } catch {
    return { ok: false, error: 'You appear to be offline. Please check your connection and try again.', errors: {} }
  }
}

export function Thanks({ refNo, title = 'Thank You for Connecting with CA Mitra.', text }) {
  return (
    <div className="thanks" role="status" tabIndex={-1}>
      <span className="thanks-ic"><Check size={30} strokeWidth={2.5} /></span>
      <h3 className="h3">{title}</h3>
      <p>{text}</p>
      {refNo && <p className="thanks-ref">Your reference: <strong>{refNo}</strong></p>}
      <p className="thanks-tag">Connecting Expertise. Empowering Growth.</p>
    </div>
  )
}
