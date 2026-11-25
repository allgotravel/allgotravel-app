import { createClient } from '@supabase/supabase-js'

// Cuántos cupos de fundadora ya se usaron (función founder_seats_taken() en Supabase,
// ver supabase/migrations/20261125130000_founder_price.sql). Solo devuelve un número.
// Si falla (sin migración, sin red, lento), devuelve null: el app muestra el precio de
// fundadora solo por la fecha límite, sin el contador.
export async function fetchFounderSeatsTaken(timeoutMs = 2500): Promise<number | null> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  if (!url || !key) return null
  try {
    const supabase = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } })
    const { data, error } = await supabase.rpc('founder_seats_taken').abortSignal(AbortSignal.timeout(timeoutMs))
    return parseSeats(error ? null : data)
  } catch {
    return null
  }
}

export function parseSeats(data: unknown): number | null {
  const n = typeof data === 'string' ? Number(data) : data
  return typeof n === 'number' && Number.isFinite(n) && n >= 0 ? Math.floor(n) : null
}
