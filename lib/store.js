// Where registrations go (server only).
// 1. REGISTRATION_WEBHOOK_URL: posted as JSON to your CRM / automation tool, optionally signed.
// 2. REGISTRATION_STORE=file (the default in development): appended to .data/registrations.jsonl on this server.
// 3. Neither: nothing is stored and the form tells the visitor registration is not open yet.
import { createHmac, randomBytes } from 'node:crypto'
import { appendFile, mkdir, readFile } from 'node:fs/promises'
import path from 'node:path'

const FILE = path.join(process.cwd(), '.data', 'registrations.jsonl')

export function storeMode() {
  if (process.env.REGISTRATION_WEBHOOK_URL) return 'webhook'
  const mode = process.env.REGISTRATION_STORE || (process.env.NODE_ENV === 'production' ? '' : 'file')
  return mode === 'file' ? 'file' : 'none'
}

export function newReference(form) {
  const d = new Date()
  const ymd = `${d.getUTCFullYear()}${String(d.getUTCMonth() + 1).padStart(2, '0')}${String(d.getUTCDate()).padStart(2, '0')}`
  return `CAM-${form.slice(0, 3).toUpperCase()}-${ymd}-${randomBytes(3).toString('hex').toUpperCase()}`
}

async function readAll() {
  try { return (await readFile(FILE, 'utf8')).split('\n').filter(Boolean).map((l) => JSON.parse(l)) } catch { return [] }
}

// Same form from the same email in the last 30 days, or (firm form) the same firm name and city.
export async function isDuplicate(record) {
  if (storeMode() !== 'file') return false // the CRM behind the webhook does its own duplicate checks
  const since = Date.now() - 30 * 864e5
  const key = (s) => String(s || '').toLowerCase().replace(/[^a-z0-9]/g, '')
  return (await readAll()).some((r) => r.form === record.form && Date.parse(r.receivedAt) > since && (
    key(r.data.email) === key(record.data.email) ||
    (record.form === 'firm' && key(r.data.firmName) === key(record.data.firmName) && key(r.data.city) === key(record.data.city))
  ))
}

export async function save(record) {
  const mode = storeMode()
  if (mode === 'webhook') {
    const body = JSON.stringify(record)
    const headers = { 'content-type': 'application/json' }
    if (process.env.REGISTRATION_WEBHOOK_SECRET) headers['x-camitra-signature'] = createHmac('sha256', process.env.REGISTRATION_WEBHOOK_SECRET).update(body).digest('hex')
    const res = await fetch(process.env.REGISTRATION_WEBHOOK_URL, { method: 'POST', headers, body, signal: AbortSignal.timeout(10000) })
    if (!res.ok) throw Object.assign(new Error(`Webhook answered ${res.status}`), { code: 'STORE_FAILED' })
    return
  }
  if (mode === 'file') {
    await mkdir(path.dirname(FILE), { recursive: true })
    await appendFile(FILE, `${JSON.stringify(record)}\n`, 'utf8')
    return
  }
  throw Object.assign(new Error('No registration store configured'), { code: 'NOT_CONFIGURED' })
}
