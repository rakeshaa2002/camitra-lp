'use client'
// List Your Firm: a four-step registration (firm details, professional details, interests, review)
// instead of one long form. Each step is checked before moving on; the server checks everything again.
import { useEffect, useId, useRef, useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, Check, Loader2, Pencil, Send } from 'lucide-react'
import { FORMS, validate, initialValues, fieldOf } from '@/lib/forms'
import { track } from '@/lib/track'
import { Field, Honeypot, StatesList, sendForm, Thanks, ErrorText } from '@/components/forms/fields'

const DEF = FORMS.firm
const STEP_EVENTS = ['firm_registration_step_1', 'firm_registration_step_2', 'firm_registration_interests']
const INTEREST_EVENTS = [
  ['CRM & Accounting ERP', 'software_interest_selected'],
  ['Website Development', 'website_interest_selected'],
  ['Professional Networking', 'network_interest_selected'],
  ['CA Firm Listing', 'network_interest_selected'],
]
const PANEL = ['Professional networking', 'Firm visibility', 'Technology solutions', 'Collaboration opportunities']

export default function FirmRegistration() {
  const prefix = useId().replace(/:/g, '')
  const [step, setStep] = useState(0)
  const [values, setValues] = useState(() => initialValues('firm'))
  const [errors, setErrors] = useState({})
  const [state, setState] = useState({ status: 'idle' })
  const [company, setCompany] = useState('')
  const started = useRef(null)
  const head = useRef(null)
  const body = useRef(null)
  const moved = useRef(false)

  useEffect(() => { if (moved.current) head.current?.focus() }, [step])

  const change = (name, v) => {
    if (!started.current) { started.current = Date.now(); track('firm_registration_start') }
    if (name === 'interests') {
      const added = v.filter((x) => !values.interests.includes(x))
      for (const [opt, ev] of INTEREST_EVENTS) if (added.includes(opt)) track(ev)
    }
    setValues((s) => ({ ...s, [name]: v }))
    if (errors[name]) setErrors((e) => { const n = { ...e }; delete n[name]; return n })
  }

  const check = (fields) => {
    const { errors: errs } = validate('firm', values, fields)
    setErrors(errs)
    const first = fields.find((f) => errs[f])
    if (first) requestAnimationFrame(() => body.current?.querySelector(`[name="${first}"]`)?.focus())
    return !first
  }

  const go = (n) => { moved.current = true; setStep(n); setState({ status: 'idle' }) }

  const next = () => {
    if (!check(DEF.steps[step].fields)) return
    track(STEP_EVENTS[step])
    go(step + 1)
  }

  const submit = async (e) => {
    e.preventDefault()
    if (step < 3) { next(); return }
    const all = DEF.fields.map((f) => f.name)
    const { clean, errors: errs } = validate('firm', values, all)
    if (Object.keys(errs).length) {
      setErrors(errs)
      const bad = DEF.steps.findIndex((s) => s.fields.some((f) => errs[f]))
      if (bad !== 3) go(bad)
      return
    }
    setState({ status: 'sending' })
    const res = await sendForm('firm', clean, started.current || Date.now() - 60000, company)
    if (res.ok) {
      track('firm_registration_submit', { structure: clean.structure, interests: clean.interests.length })
      setState({ status: 'done', ref: res.ref })
      return
    }
    setErrors(res.errors)
    const bad = DEF.steps.findIndex((s) => s.fields.some((f) => res.errors[f]))
    if (bad > -1 && bad !== 3) go(bad)
    setState({ status: 'error', error: res.error })
  }

  const field = (name, more = {}, hideLabel = false) => <Field key={name} fd={{ ...fieldOf('firm', name), ...more }} value={values[name]} error={errors[name]} onChange={change} prefix={prefix} hideLabel={hideLabel} />

  return (
    <div className="reg">
      <aside className="reg-panel">
        <p className="eyebrow">Join CA Mitra</p>
        <h3 className="reg-title">Your Expertise. A Wider Network.</h3>
        <ul>{PANEL.map((t) => <li key={t}><span><Check size={15} strokeWidth={2.6} /></span>{t}</li>)}</ul>
        <p className="reg-small">Professional registration numbers and documents are requested later, through a secure verification process — not on this form.</p>
        <p className="reg-tag">Connecting Expertise. Empowering Growth.</p>
      </aside>

      <div className="reg-main">
        {state.status === 'done' ? (
          <Thanks refNo={state.ref} text="Your firm’s registration request has been received. Our team will review the information and communicate the next steps in your onboarding journey." />
        ) : (
          <form onSubmit={submit} noValidate>
            <StatesList />
            <Honeypot value={company} onChange={setCompany} />
            <div className="reg-top">
              <h3 className="h3" ref={head} tabIndex={-1}>Register Your Firm <span>— Step {step + 1} of 4</span></h3>
              <ol className="progress" aria-label="Registration progress">
                {DEF.steps.map((s, i) => (
                  <li key={s.title} className={i < step ? 'is-done' : i === step ? 'is-now' : undefined} aria-current={i === step ? 'step' : undefined}>
                    <span className="progress-dot">{i < step ? <Check size={13} strokeWidth={3} /> : i + 1}</span>
                    <span className="progress-label">{s.title}</span>
                  </li>
                ))}
              </ol>
              <div className="progress-bar" aria-hidden="true"><span style={{ width: `${((step + 1) / 4) * 100}%` }} /></div>
            </div>

            <div className="f-grid" ref={body}>
              {step === 0 && (<>
                {field('firmName')}
                {field('contactName')}
                {field('email')}
                <div className="f f-full f-phone">
                  <span className="f-label" aria-hidden="true">Contact Number <span className="f-req">*</span></span>
                  <div className="f-phone-row">
                    {field('phoneCode', { label: 'Country code' }, true)}
                    {field('phone', { label: 'Contact number' }, true)}
                  </div>
                </div>
                {field('country')}
                {field('state')}
                {field('city')}
                {field('structure')}
              </>)}
              {step === 1 && (<>
                {field('designation')}
                {field('established')}
                {field('partners')}
                {field('employees')}
                {field('branches')}
                {field('website')}
                {field('practice')}
              </>)}
              {step === 2 && field('interests')}
              {step === 3 && (<>
                <Review values={values} onEdit={go} />
                {field('privacy')}
                {field('marketing')}
              </>)}
            </div>

            <div aria-live="polite"><ErrorText id={`${prefix}-err`}>{state.status === 'error' ? state.error : ''}</ErrorText></div>
            <div className="reg-nav">
              {step > 0 ? <button type="button" className="btn btn-quiet" onClick={() => go(step - 1)}><ArrowLeft size={18} />Back</button> : <span className="reg-signin">Already registered? <Link href="/sign-in/">Sign in</Link></span>}
              {step < 3
                ? <button type="submit" className="btn btn-primary">Continue<ArrowRight size={18} /></button>
                : <button type="submit" className="btn btn-primary" disabled={state.status === 'sending'}>{state.status === 'sending' ? <><Loader2 size={18} className="spin" />Submitting…</> : <>Submit Registration<Send size={17} /></>}</button>}
            </div>
          </form>
        )}
      </div>
    </div>
  )
}

function Review({ values: v, onEdit }) {
  const blocks = [
    ['Firm details', 0, [['Firm name', v.firmName], ['Authorised contact', v.contactName], ['Email', v.email], ['Phone', `${v.phoneCode} ${v.phone}`], ['Location', [v.city, v.state, v.country].filter(Boolean).join(', ')], ['Firm structure', v.structure]]],
    ['Professional details', 1, [['Designation', v.designation], ['Established', v.established], ['Partners', v.partners], ['Employees', v.employees], ['Branches', v.branches], ['Website', v.website], ['Areas of practice', v.practice.join(', ')]]],
    ['Interests', 2, [['Selected', v.interests.join(', ') || 'None selected']]],
  ]
  return (
    <div className="review f-full">
      {blocks.map(([title, step, rows]) => (
        <div key={title} className="review-block">
          <div className="review-head"><h4>{title}</h4><button type="button" className="review-edit" onClick={() => onEdit(step)}><Pencil size={14} />Edit</button></div>
          <dl>{rows.filter(([, val]) => val).map(([k, val]) => <div key={k}><dt>{k}</dt><dd>{val}</dd></div>)}</dl>
        </div>
      ))}
    </div>
  )
}
