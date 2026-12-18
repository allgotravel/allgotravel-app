import { createHmac, randomUUID, createHash } from 'crypto'
import { createClient } from '@supabase/supabase-js'

// Prueba gratis de Ali: máximo 2 preguntas por persona, sin cuenta.
// Se cuenta por (1) cookie firmada y (2) huella de IP, y se toma el mayor de los dos,
// así borrar cookies no da más preguntas. La huella de IP vive en la tabla opcional
// public.ali_trial (ver supabase/migrations/20261218120000_ali_trial.sql); si aún no
// existe, se usa memoria del servidor como respaldo.
export const ALI_TRIAL_MAX = 2
export const ALI_TRIAL_COOKIE = 'ali_trial'

const secret = () => process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.ANTHROPIC_API_KEY || 'dev-secret'
const sign = (v: string) => createHmac('sha256', secret()).update(v).digest('hex').slice(0, 24)

export function readCookieCount(raw: string | undefined): { id: string; count: number } {
  if (raw) {
    const [id, count, sig] = raw.split('.')
    if (id && count && sig && sign(`${id}.${count}`) === sig && /^\d+$/.test(count)) {
      return { id, count: parseInt(count, 10) }
    }
  }
  return { id: randomUUID(), count: 0 }
}

export function cookieValue(id: string, count: number): string {
  return `${id}.${count}.${sign(`${id}.${count}`)}`
}

export function ipKey(ip: string): string {
  return createHash('sha256').update(`${ip}|${secret()}`).digest('hex').slice(0, 32)
}

const memory = new Map<string, number>()

function admin() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY
  return url && key ? createClient(url, key) : null
}

export async function ipCount(key: string): Promise<number> {
  const mem = memory.get(key) ?? 0
  try {
    const db = admin()
    if (db) {
      const { data, error } = await db.from('ali_trial').select('used').eq('visitor', key).maybeSingle()
      if (!error) return Math.max(mem, (data as { used: number } | null)?.used ?? 0)
    }
  } catch {
    // tabla aún no creada: se usa la memoria
  }
  return mem
}

export async function bumpIp(key: string, newCount: number): Promise<void> {
  memory.set(key, newCount)
  try {
    const db = admin()
    if (db) await db.from('ali_trial').upsert({ visitor: key, used: newCount, updated_at: new Date().toISOString() })
  } catch {
    // ignorar
  }
}
