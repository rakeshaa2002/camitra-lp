'use client'
// One-page registration forms: CA Network, Join the Network, Professional Collaboration, Technology and Contact.
// The thank-you message appears only after the server has stored the registration.
import { useId, useRef, useState } from 'react'
import { Loader2, Send } from 'lucide-react'
import { FORMS, validate, initialValues } from '@/lib/forms'
import { track } from '@/lib/track'
import { Field, Honeypot, StatesList, sendForm, Thanks, ErrorText } from '@/components/forms/fields'

const DEMO_THANKS = 'Your technology enquiry has been received. Our team will contact you to arrange a demonstration and discuss your firm’s requirements.'

const THANKS = {
  network: 'Your registration of interest has been received. Our team will review your details and share the next steps as the network develops.',
  join: 'Your membership registration has been received. Our team will review your details and contact you about the next steps in your onboarding journey.',
  collaboration: 'Your collaboration interest has been received. Our team will review it and contact you about relevant next steps.',
  technology: DEMO_THANKS,
  practiceDemo: DEMO_THANKS,
  websiteDemo: 'Your website development enquiry has been received. Our team will contact you to discuss design concepts, your requirements and the next steps.',
  connect: 'Your interest has been registered. This does not create an active account yet: we will email you when community access opens.',
  appDemo: 'Your application development enquiry has been received. Our team will contact you to discuss your requirements, application concepts and the next steps.',
  contact: 'Your message has been received. Our team will reply to the email address you provided.',
}

export default function InterestForm({ form, initial = {}, footnote }) {
  const def = FORMS[form]
  const prefix = useId().replace(/:/g, '')
  const [values, setValues] = useState(() => ({ ...initialValues(form), ...initial }))
  const [errors, setErrors] = useState({})
  const [state, setState] = useState({ status: 'idle' })
  const [company, setCompany] = useState('')
  const started = useRef(null)
  const formRef = useRef(null)

  const change = (name, v) => {
    if (!started.current) { started.current = Date.now(); track('form_start', { form }) }
    setValues((s) => ({ ...s, [name]: v }))
    if (errors[name]) setErrors((e) => { const n = { ...e }; delete n[name]; return n })
  }

  const focusFirst = (errs) => {
    const first = def.fields.find((f) => errs[f.name])
    if (first) requestAnimationFrame(() => formRef.current?.querySelector(`[name="${first.name}"]`)?.focus())
  }

  const submit = async (e) => {
    e.preventDefault()
    const { clean, errors: errs } = validate(form, values)
    if (Object.keys(errs).length) { setErrors(errs); focusFirst(errs); return }
    setState({ status: 'sending' })
    const res = await sendForm(form, clean, started.current || Date.now() - 60000, company)
    if (res.ok) {
      track(def.event, { form, interests: (clean.interests || []).length, ...(clean.category ? { category: clean.category } : {}), ...(clean.topic ? { topic: clean.topic } : {}) })
      setState({ status: 'done', ref: res.ref })
      requestAnimationFrame(() => formRef.current?.parentElement?.querySelector('.thanks')?.focus())
      return
    }
    setErrors(res.errors); focusFirst(res.errors)
    setState({ status: 'error', error: res.error })
  }

  if (state.status === 'done') return <Thanks refNo={state.ref} text={THANKS[form]} />

  return (
    <form ref={formRef} className="form" onSubmit={submit} noValidate>
      <StatesList />
      <Honeypot value={company} onChange={setCompany} />
      <div className="f-grid">
        {def.fields.map((fd) => <Field key={fd.name} fd={fd} value={values[fd.name]} error={errors[fd.name]} onChange={change} prefix={prefix} />)}
      </div>
      <div aria-live="polite"><ErrorText id={`${prefix}-form-err`}>{state.status === 'error' ? state.error : ''}</ErrorText></div>
      <div className="form-foot">
        <button type="submit" className="btn btn-primary btn-lg" disabled={state.status === 'sending'}>
          {state.status === 'sending' ? <><Loader2 size={18} className="spin" />Sending…</> : <>{def.submit}<Send size={17} /></>}
        </button>
        {footnote && <p className="form-note">{footnote}</p>}
      </div>
    </form>
  )
}
