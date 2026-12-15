// Receives every website form. Checks again on the server what the browser checked, stops simple bots
// (hidden field + minimum fill time + per-address rate limit) and hands the record to lib/store.js.
import { NextResponse } from 'next/server'
import { FORMS, validate } from '@/lib/forms'
import { save, isDuplicate, newReference } from '@/lib/store'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const WINDOW = 10 * 60 * 1000
const LIMIT = 6
const hits = new Map() // per server instance; put a shared limiter (e.g. at the proxy) in front when scaling out

function limited(ip) {
  const now = Date.now()
  const list = (hits.get(ip) || []).filter((t) => now - t < WINDOW)
  list.push(now)
  hits.set(ip, list)
  if (hits.size > 5000) for (const [k, v] of hits) if (now - v.at(-1) > WINDOW) hits.delete(k)
  return list.length > LIMIT
}

const reply = (status, body) => NextResponse.json(body, { status, headers: { 'cache-control': 'no-store' } })

export async function POST(req) {
  const ip = (req.headers.get('x-forwarded-for') || '').split(',')[0].trim() || req.headers.get('x-real-ip') || 'local'
  if (limited(ip)) return reply(429, { ok: false, error: 'Too many attempts from this connection. Please try again in a few minutes.' })

  let body
  try { body = await req.json() } catch { return reply(400, { ok: false, error: 'The form could not be read. Please try again.' }) }
  const { form, data, company, startedAt } = body || {}
  const def = FORMS[form]
  if (!def) return reply(400, { ok: false, error: 'Unknown form.' })
  if (company) return reply(200, { ok: true, ref: newReference(form) }) // hidden field: only bots fill it
  if (!Number.isFinite(startedAt) || Date.now() - startedAt < 3000) return reply(400, { ok: false, error: 'Please take a moment to review the form, then send it again.' })

  const { clean, errors } = validate(form, data)
  if (Object.keys(errors).length) return reply(422, { ok: false, error: 'Please check the highlighted fields.', errors })

  const record = {
    ref: newReference(form),
    form,
    source: def.source,
    category: def.category,
    status: 'New registration',
    verification: ['contact', 'technology', 'practiceDemo', 'websiteDemo', 'appDemo'].includes(form) ? undefined : 'Pending review',
    receivedAt: new Date().toISOString(),
    consent: { privacy: true, marketing: !!clean.marketing, recordedAt: new Date().toISOString() },
    data: clean,
  }
  try {
    if (await isDuplicate(record)) return reply(409, { ok: false, error: 'We already have a recent registration with these details. Our team will be in touch; there is no need to register again.' })
    await save(record)
  } catch (e) {
    if (e.code === 'NOT_CONFIGURED') return reply(503, { ok: false, error: 'Online registration is not open yet. Please check back soon.' })
    console.error('[register]', e.message)
    return reply(502, { ok: false, error: 'Your details could not be saved just now. Please try again in a few minutes.' })
  }
  return reply(200, { ok: true, ref: record.ref })
}
