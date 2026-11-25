// Precio único de AllGo Travel App. Cualquier precio del app se lee de aquí.
// Decisión de Yadi (23-oct-2026): $29/mes y $290/año. Las primeras 50 personas
// ("fundadoras") conservan $29/mes para siempre, aunque el precio suba después.

export const APP_PRICE = {
  monthly: 29,
  annual: 290,
  currency: 'USD',
} as const

// Cupos de precio fundador (precio congelado, sin descuento).
export const FOUNDER_SPOTS = 50

// Días del AllGo Travel App que recibe quien compra una guía en Hotmart (bono después de comprar).
export const GUIDE_BONUS_DAYS = 30

// Enlaces de pago de Hotmart. Si Yadi crea productos nuevos, pone sus enlaces en Vercel
// (NEXT_PUBLIC_HOTMART_CHECKOUT_MONTHLY / NEXT_PUBLIC_HOTMART_CHECKOUT_ANNUAL).
// Si no, se usan las ofertas que ya existen en el producto de membresía Q107023060D
// ($29/mes = zk0d9b2e, $290/año = 2nx7unav).
export const CHECKOUT_URL = {
  monthly: process.env.NEXT_PUBLIC_HOTMART_CHECKOUT_MONTHLY || 'https://pay.hotmart.com/Q107023060D?off=zk0d9b2e',
  annual: process.env.NEXT_PUBLIC_HOTMART_CHECKOUT_ANNUAL || 'https://pay.hotmart.com/Q107023060D?off=2nx7unav',
} as const

// Ahorro del plan anual frente a 12 meses: $348 - $290 = $58 (2 meses incluidos).
export const ANNUAL_SAVINGS = APP_PRICE.monthly * 12 - APP_PRICE.annual

export const CONTACT_EMAIL = 'hola@allgotravel.app'
