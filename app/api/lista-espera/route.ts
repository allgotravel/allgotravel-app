import { NextResponse } from 'next/server'
import { getSupabaseAdmin } from '@/lib/supabase-admin'

// Lista de espera de AllGo Travel App. Guarda el correo (con consentimiento) en Supabase
// (tabla public.waitlist, ver supabase/migrations/20261212120000_waitlist.sql) y, si están
// MAILERLITE_API_KEY y MAILERLITE_WAITLIST_GROUP_ID en Vercel, también lo mete al grupo de MailerLite.
// Si falla una de las dos, la otra basta; solo se responde error si ninguna guardó el correo.

export const runtime = 'nodejs'

const EMAIL_RE = /^[^\s@]{1,64}@[^\s@]{1,255}\.[^\s@]{2,}$/
const hits = new Map<string, number[]>()

function allowed(ip: string): boolean {
  const now = Date.now()
  const recent = (hits.get(ip) ?? []).filter(t => now - t < 10 * 60_000)
  if (recent.length >= 8) { hits.set(ip, recent); return false }
  recent.push(now)
  hits.set(ip, recent)
  return true
}

const clean = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '')

export async function POST(req: Request) {
  let body: Record<string, unknown> = {}
  try { body = await req.json() } catch { /* cuerpo vacío */ }

  // Campo trampa: las personas no lo ven; los robots sí lo llenan. Se responde "ok" sin guardar.
  if (clean(body.website, 100)) return NextResponse.json({ ok: true })

  const ip = (req.headers.get('x-forwarded-for') ?? 'unknown').split(',')[0].trim()
  if (!allowed(ip)) return NextResponse.json({ error: 'rate' }, { status: 429 })

  const email = clean(body.email, 320).toLowerCase()
  const name = clean(body.name, 80)
  const source = clean(body.source, 40).toLowerCase().replace(/[^a-z0-9_-]/g, '') || 'web'
  const locale = clean(body.locale, 5) === 'en' ? 'en' : 'es'
  if (!EMAIL_RE.test(email)) return NextResponse.json({ error: 'email' }, { status: 400 })
  if (body.consent !== true) return NextResponse.json({ error: 'consent' }, { status: 400 })

  let saved = false
  try {
    const { error } = await getSupabaseAdmin()
      .from('waitlist')
      .insert({ email, name: name || null, source, locale })
    // 23505 = ese correo ya estaba en la lista: cuenta como guardado.
    if (error && error.code !== '23505') console.error('[waitlist] supabase:', error.message)
    else saved = true
  } catch (e) {
    console.error('[waitlist] supabase:', e instanceof Error ? e.message : e)
  }

  const key = process.env.MAILERLITE_API_KEY
  const group = process.env.MAILERLITE_WAITLIST_GROUP_ID
  if (key && group) {
    try {
      const r = await fetch('https://connect.mailerlite.com/api/subscribers', {
        method: 'POST',
        headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ email, fields: name ? { name } : {}, groups: [group] }),
        signal: AbortSignal.timeout(6000),
      })
      if (r.ok) saved = true
      else console.error('[waitlist] mailerlite status', r.status)
    } catch (e) {
      console.error('[waitlist] mailerlite:', e instanceof Error ? e.message : e)
    }
  }

  if (!saved) return NextResponse.json({ error: 'server' }, { status: 503 })
  return NextResponse.json({ ok: true })
}
