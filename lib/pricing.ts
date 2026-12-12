// Precios de AllGo Travel App. Cualquier precio del app se lee de aquí.
// Decisión de Yadi (25-nov-2026):
//   • Precio normal: $29/mes y $290/año.
//   • Precio de fundadora/fundador: $19/mes o $197/año para las primeras 50 personas que paguen.
//     (12-dic-2026: Yadi quitó la fecha 31-ene-2027 porque el app abre a fundadoras en abril de 2027.
//      Si más adelante quiere una fecha límite, se pone en NEXT_PUBLIC_FOUNDER_DEADLINE, ej. 2027-05-31T23:59:59-04:00.)
//     Quien entra con ese precio lo conserva mientras siga suscrita (Hotmart le sigue cobrando
//     la misma oferta); si cancela, lo pierde.
// Sin imports de Next ni alias "@/": se usa en servidor, en cliente y en pruebas.

export const REGULAR_PRICE = {
  monthly: 29,
  yearly: 290,
  currency: 'USD',
} as const

export const FOUNDER_PRICE = {
  monthly: 19,
  yearly: 197,
  seats: 50,
  // Fecha límite opcional (ISO). Sin ella, el precio de fundadora dura hasta llenar los cupos.
  deadline: process.env.NEXT_PUBLIC_FOUNDER_DEADLINE?.trim() || null,
} as const

const parsedDeadline = FOUNDER_PRICE.deadline ? new Date(FOUNDER_PRICE.deadline) : null
export const FOUNDER_DEADLINE: Date | null = parsedDeadline && !Number.isNaN(parsedDeadline.getTime()) ? parsedDeadline : null

// ¿Ya abrió el app a fundadoras? Mientras sea false (por defecto), /membresia es una LISTA DE ESPERA:
// muestra el precio de fundadora pero NO vende. El día del lanzamiento: en Vercel poner
// NEXT_PUBLIC_APP_OPEN=true y volver a publicar (Redeploy).
export const APP_OPEN = process.env.NEXT_PUBLIC_APP_OPEN === 'true'
export const FOUNDER_SPOTS = FOUNDER_PRICE.seats

// Compatibilidad con el código que ya usa APP_PRICE (precio normal).
export const APP_PRICE = {
  monthly: REGULAR_PRICE.monthly,
  annual: REGULAR_PRICE.yearly,
  currency: REGULAR_PRICE.currency,
} as const

// Días del AllGo Travel App que recibe quien compra una guía en Hotmart (bono después de comprar).
export const GUIDE_BONUS_DAYS = 30

// Enlaces de pago de Hotmart (precio normal). Si Yadi crea productos nuevos, pone sus enlaces en Vercel
// (NEXT_PUBLIC_HOTMART_CHECKOUT_MONTHLY / NEXT_PUBLIC_HOTMART_CHECKOUT_ANNUAL).
// Si no, se usan las ofertas que ya existen en el producto de membresía Q107023060D
// ($29/mes = zk0d9b2e, $290/año = 2nx7unav).
export const CHECKOUT_URL = {
  monthly: process.env.NEXT_PUBLIC_HOTMART_CHECKOUT_MONTHLY || 'https://pay.hotmart.com/Q107023060D?off=zk0d9b2e',
  annual: process.env.NEXT_PUBLIC_HOTMART_CHECKOUT_ANNUAL || 'https://pay.hotmart.com/Q107023060D?off=2nx7unav',
} as const

// Enlaces de pago de las ofertas de fundadora ($19/mes y $197/año) del mismo producto Q107023060D.
// Códigos de oferta leídos en Hotmart el 11-dic-2026: mensual v9l1z7tt, anual 5a14m9dw (Yadi: confirmar).
// Se pueden cambiar con las variables de Vercel NEXT_PUBLIC_HOTMART_CHECKOUT_FOUNDER_MONTHLY / _YEARLY.
export const FOUNDER_CHECKOUT_URL: { monthly: string | null; annual: string | null } = {
  monthly: process.env.NEXT_PUBLIC_HOTMART_CHECKOUT_FOUNDER_MONTHLY?.trim() || 'https://pay.hotmart.com/Q107023060D?off=v9l1z7tt',
  annual: process.env.NEXT_PUBLIC_HOTMART_CHECKOUT_FOUNDER_YEARLY?.trim() || 'https://pay.hotmart.com/Q107023060D?off=5a14m9dw',
}

// Ahorro del plan anual normal frente a 12 meses: $348 - $290 = $58 (2 meses incluidos).
export const ANNUAL_SAVINGS = REGULAR_PRICE.monthly * 12 - REGULAR_PRICE.yearly

export const CONTACT_EMAIL = 'hola@allgotravel.app'

/** Cupos que quedan, o null si no se pudo leer cuántos se han usado. */
export function founderSeatsLeft(seatsTaken: number | null | undefined): number | null {
  if (typeof seatsTaken !== 'number' || !Number.isFinite(seatsTaken) || seatsTaken < 0) return null
  return Math.max(0, FOUNDER_PRICE.seats - Math.floor(seatsTaken))
}

/**
 * ¿Sigue abierto el precio de fundadora? Antes de la fecha límite Y con cupos.
 * Si no se pudo leer el conteo (null), se decide solo por la fecha.
 */
export function isFounderWindowOpen(seatsTaken: number | null | undefined, now: Date = new Date()): boolean {
  if (FOUNDER_DEADLINE && now.getTime() >= FOUNDER_DEADLINE.getTime()) return false
  const left = founderSeatsLeft(seatsTaken)
  return left === null || left > 0
}

export interface PlanOffer {
  price: number          // lo que se muestra y se cobra
  regular: number        // precio normal (para mostrar "precio normal $29")
  href: string           // enlace de pago que cobra exactamente `price`
  founder: boolean       // true = oferta de fundadora
}

export interface PricingView {
  monthly: PlanOffer
  annual: PlanOffer
  founder: boolean           // al menos un plan con precio de fundadora
  seatsLeft: number | null   // null = no se pudo leer el conteo (no se muestra el contador)
  seats: number
  annualSavings: number      // 12 meses del plan mensual que se muestra − plan anual que se muestra
}

/**
 * Precios que se muestran ahora. Un plan solo sale con precio de fundadora si el periodo está
 * abierto Y existe su enlace de pago de fundadora; si no, sale con el precio y el enlace normales.
 */
export function getPricing(
  seatsTaken: number | null | undefined,
  now: Date = new Date(),
  founderUrls: { monthly: string | null; annual: string | null } = FOUNDER_CHECKOUT_URL,
): PricingView {
  const open = isFounderWindowOpen(seatsTaken, now)
  const monthly: PlanOffer = open && founderUrls.monthly
    ? { price: FOUNDER_PRICE.monthly, regular: REGULAR_PRICE.monthly, href: founderUrls.monthly, founder: true }
    : { price: REGULAR_PRICE.monthly, regular: REGULAR_PRICE.monthly, href: CHECKOUT_URL.monthly, founder: false }
  const annual: PlanOffer = open && founderUrls.annual
    ? { price: FOUNDER_PRICE.yearly, regular: REGULAR_PRICE.yearly, href: founderUrls.annual, founder: true }
    : { price: REGULAR_PRICE.yearly, regular: REGULAR_PRICE.yearly, href: CHECKOUT_URL.annual, founder: false }
  const founder = monthly.founder || annual.founder
  return {
    monthly,
    annual,
    founder,
    seatsLeft: founder ? founderSeatsLeft(seatsTaken) : null,
    seats: FOUNDER_PRICE.seats,
    annualSavings: Math.max(0, monthly.price * 12 - annual.price),
  }
}

/** Textos del bloque de fundadora (ES/EN), iguales en planes, onboarding y paywall. */
export function founderLines(p: PricingView, en: boolean): { title: string; prices: string[]; seats: string; locked: string } | null {
  if (!p.founder) return null
  const prices: string[] = []
  if (p.monthly.founder) {
    prices.push(en
      ? `Founding member price: $${p.monthly.price}/mo (regular price $${p.monthly.regular})`
      : `Precio de fundadora: $${p.monthly.price}/mes (precio normal $${p.monthly.regular})`)
  }
  if (p.annual.founder) {
    prices.push(en
      ? `$${p.annual.price}/yr (regular price $${p.annual.regular})`
      : `$${p.annual.price}/año (precio normal $${p.annual.regular})`)
  }
  if (!p.monthly.founder && p.annual.founder) {
    prices[0] = en ? `Founding member price: ${prices[0]}` : `Precio de fundadora: ${prices[0]}`
  }
  const seats = p.seatsLeft === null
    ? (en ? `Only the first ${p.seats} members` : `Solo para las primeras ${p.seats} personas`)
    : (en ? `${p.seatsLeft} of ${p.seats} spots left` : `Quedan ${p.seatsLeft} de ${p.seats} cupos`)
  return {
    title: en ? 'FOUNDING MEMBERS' : 'FUNDADORAS Y FUNDADORES',
    prices,
    seats,
    locked: en ? 'Your price stays locked while you stay subscribed' : 'Tu precio queda congelado mientras sigas suscrita',
  }
}
