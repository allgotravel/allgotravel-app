// Reglas del webhook de Hotmart para el ACCESO al app (suscripción $29/$290, fundadora $19/$197, y bono de 30 días por guía).
// Sin imports con alias "@/" ni de Next para poder probarlo fuera de Next (lib/hotmartMembership.test.ts).

export type PlanType = 'founding' | 'monthly' | 'annual'

// Ofertas del producto de membresía que ya existe en Hotmart (Q107023060D).
// founding = ofertas viejas de fundador ($14.99 / $19); ya no se venden, pero quien las tenga sigue activo.
export const OFFER_PLAN: Record<string, PlanType> = {
  osgbatei: 'founding',
  ghy5gvr9: 'founding',
  zk0d9b2e: 'monthly',
  '2nx7unav': 'annual',
}

// Guías que dan el bono de 30 días del app (id numérico de Hotmart y código "ucode").
export const BONUS_GUIDES: Record<string, 'perro' | 'turismo' | 'pack'> = {
  '8150917': 'perro',
  Q106793737G: 'perro',
  '8020788': 'turismo',
  O106521584H: 'turismo',
  '8605596': 'pack',
  A107786229V: 'pack',
}

export interface HotmartOffer { code?: string }
export interface HotmartData {
  buyer?: { email?: string; name?: string }
  subscriber?: { email?: string; code?: string }
  purchase?: { transaction?: string; status?: string; offer?: HotmartOffer; price?: { value?: number; currency_value?: string } }
  product?: { id?: number | string; ucode?: string; name?: string }
  subscription?: {
    subscriber?: { code?: string; email?: string }
    plan?: { name?: string; offer?: HotmartOffer }
  }
  date_next_charge?: number | string
}

/** IDs de producto de la suscripción, desde la variable HOTMART_MEMBERSHIP_PRODUCT_IDS (separados por coma). */
export function parseIdList(raw: string | undefined): string[] {
  return (raw ?? '').split(',').map(x => x.trim()).filter(Boolean)
}

export function offerCode(data: HotmartData): string | undefined {
  return data.purchase?.offer?.code ?? data.subscription?.plan?.offer?.code
}

function productKeys(data: HotmartData): string[] {
  const keys: string[] = []
  if (data.product?.id !== undefined && data.product?.id !== null) keys.push(String(data.product.id))
  if (data.product?.ucode) keys.push(String(data.product.ucode))
  return keys
}

export function isMembershipPurchase(data: HotmartData, membershipIds: string[], founderCodes: string[] = []): boolean {
  const code = offerCode(data)
  if (code && (OFFER_PLAN[code] || founderCodes.includes(code))) return true
  return productKeys(data).some(k => membershipIds.includes(k))
}

// Precio de fundadora (25-nov-2026): $19/mes o $197/año en ofertas nuevas del producto Q107023060D.
// Sus códigos de oferta van en la variable HOTMART_FOUNDER_OFFER_CODES (separados por coma).
export const FOUNDER_PRICES_USD = [19, 197] as const

/** Precio en dólares de la compra, o null si no viene o viene en otra moneda. */
export function priceUSD(data: HotmartData): number | null {
  const price = data.purchase?.price
  if (!price || price.value === undefined || price.value === null) return null
  const cur = String(price.currency_value ?? 'USD').toUpperCase()
  if (cur !== 'USD') return null
  const n = Number(price.value)
  return isNaN(n) ? null : n
}

/**
 * ¿La compra de la suscripción es de una oferta de fundadora?
 *   true  = oferta en HOTMART_FOUNDER_OFFER_CODES, oferta vieja de fundador (OFFER_PLAN 'founding'),
 *           o precio de $19 / $197 en dólares.
 *   false = trae un código de oferta que no es de fundadora (por ejemplo $29 o $290).
 *   undefined = no se puede saber (sin código y sin precio de fundadora): no se cambia la marca.
 */
export function isFounderPurchase(data: HotmartData, founderCodes: string[]): boolean | undefined {
  const code = offerCode(data)
  if (code && (founderCodes.includes(code) || OFFER_PLAN[code] === 'founding')) return true
  const usd = priceUSD(data)
  if (usd !== null && FOUNDER_PRICES_USD.some(p => Math.abs(p - usd) < 0.005)) return true
  if (code) return false
  return undefined
}

export function bonusGuide(data: HotmartData): 'perro' | 'turismo' | 'pack' | undefined {
  for (const k of productKeys(data)) if (BONUS_GUIDES[k]) return BONUS_GUIDES[k]
  return undefined
}

export function detectPlan(data: HotmartData): PlanType {
  const code = offerCode(data)
  if (code && OFFER_PLAN[code]) return OFFER_PLAN[code]
  const name = `${data.subscription?.plan?.name ?? ''} ${data.product?.name ?? ''}`
  if (/anual|annual|yearly|year|año/i.test(name)) return 'annual'
  const price = Number(data.purchase?.price?.value)
  if (!isNaN(price) && price >= 100) return 'annual'
  return 'monthly'
}

export function buyerEmail(data: HotmartData): string | undefined {
  const raw = data.buyer?.email ?? data.subscriber?.email ?? data.subscription?.subscriber?.email
  return raw ? raw.trim().toLowerCase() : undefined
}

/** Fecha de la próxima cuota (Hotmart la manda en milisegundos) si está en el futuro. */
export function nextChargeDate(data: HotmartData, now: Date = new Date()): Date | null {
  const raw = data.date_next_charge
  if (raw === undefined || raw === null || raw === '') return null
  const n = Number(raw)
  const d = isNaN(n) ? new Date(String(raw)) : new Date(n)
  return !isNaN(d.getTime()) && d.getTime() > now.getTime() ? d : null
}

export type MembershipAction =
  | { kind: 'grant'; plan: PlanType }                 // pago aprobado: acceso sin vencimiento
  | { kind: 'revoke' }                                // reembolso, contracargo, cancelación del pago
  | { kind: 'end_at'; until: Date }                   // canceló la suscripción: sigue hasta el fin del período pagado
  | { kind: 'ignore' }

const GRANT = new Set(['PURCHASE_APPROVED', 'PURCHASE_COMPLETE'])
const REVOKE = new Set(['PURCHASE_REFUNDED', 'PURCHASE_CHARGEBACK', 'PURCHASE_PROTEST', 'PURCHASE_CANCELED', 'PURCHASE_CANCELLED'])

export function membershipAction(event: string, data: HotmartData, now: Date = new Date()): MembershipAction {
  const ev = String(event ?? '').toUpperCase()
  if (GRANT.has(ev)) return { kind: 'grant', plan: detectPlan(data) }
  if (REVOKE.has(ev)) return { kind: 'revoke' }
  if (ev === 'SUBSCRIPTION_CANCELLATION') {
    const until = nextChargeDate(data, now)
    return until ? { kind: 'end_at', until } : { kind: 'revoke' }
  }
  return { kind: 'ignore' }
}

export type BonusAction = { kind: 'bonus' } | { kind: 'revoke_bonus' } | { kind: 'ignore' }

export function bonusAction(event: string): BonusAction {
  const ev = String(event ?? '').toUpperCase()
  if (GRANT.has(ev)) return { kind: 'bonus' }
  if (REVOKE.has(ev)) return { kind: 'revoke_bonus' }
  return { kind: 'ignore' }
}

/**
 * Fecha de vencimiento con el bono: hoy + días, o la que ya tenía si es más lejana (no se acumulan).
 * Devuelve null si la persona ya tiene una suscripción pagada sin vencimiento (el bono no le cambia nada).
 */
export function bonusExpiry(
  current: { subscription_status?: string | null; subscription_expires_at?: string | null } | null,
  days: number,
  now: Date = new Date(),
): Date | null {
  const active = current?.subscription_status === 'active'
  if (active && !current?.subscription_expires_at) return null
  const fresh = new Date(now.getTime() + days * 24 * 60 * 60 * 1000)
  const had = active && current?.subscription_expires_at ? new Date(current.subscription_expires_at) : null
  return had && !isNaN(had.getTime()) && had.getTime() > fresh.getTime() ? had : fresh
}
