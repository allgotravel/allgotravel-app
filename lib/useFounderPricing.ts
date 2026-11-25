'use client'

import { useEffect, useState } from 'react'
import { createSupabaseBrowser } from '@/lib/supabase-browser'
import { parseSeats } from '@/lib/founderSeats'
import { getPricing, type PricingView } from '@/lib/pricing'

// Precios para componentes de cliente (onboarding, chat). Mientras carga, o si no se puede
// leer el conteo, se usa solo la fecha límite (sin contador). Con enabled=false no consulta nada.
export function useFounderPricing(enabled = true): PricingView {
  const [taken, setTaken] = useState<number | null>(null)
  useEffect(() => {
    if (!enabled) return
    let alive = true
    Promise.resolve(createSupabaseBrowser().rpc('founder_seats_taken'))
      .then(({ data, error }) => { if (alive && !error) setTaken(parseSeats(data)) })
      .catch(() => {})
    return () => { alive = false }
  }, [enabled])
  return getPricing(taken)
}
