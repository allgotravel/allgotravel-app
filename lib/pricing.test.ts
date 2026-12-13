// Pruebas del precio de fundadora (datos falsos).
// Correr desde la raíz del repo:  npx jiti lib/pricing.test.ts
import assert from 'node:assert/strict'
import { APP_OPEN, CHECKOUT_URL, FOUNDER_CHECKOUT_URL, FOUNDER_DEADLINE, founderLines, founderSeatsLeft, getPricing, isFounderWindowOpen } from './pricing'
import { parseSeats } from './founderSeats'

let passed = 0
const test = (name: string, fn: () => void) => { fn(); passed++; console.log('  ✓', name) }
const now = new Date('2026-11-25T12:00:00Z')
const urls = { monthly: 'https://pay.hotmart.com/Q107023060D?off=F19', annual: 'https://pay.hotmart.com/Q107023060D?off=F197' }
const none = { monthly: null, annual: null }

console.log('pricing')

test('sin fecha límite por defecto: dura hasta llenar los cupos; el app arranca como lista de espera', () => {
  assert.equal(FOUNDER_DEADLINE, null)
  assert.equal(isFounderWindowOpen(0, new Date('2027-06-01T00:00:00Z')), true)
  assert.equal(APP_OPEN, false)
})

test('ofertas de fundadora de Hotmart por defecto: $19 y $197', () => {
  assert.equal(FOUNDER_CHECKOUT_URL.monthly, 'https://pay.hotmart.com/Q107023060D?off=v9l1z7tt')
  assert.equal(FOUNDER_CHECKOUT_URL.annual, 'https://pay.hotmart.com/Q107023060D?off=5a14m9dw')
})

test('cupos: abierto con menos de 50, cerrado con 50; sin conteo decide la fecha', () => {
  assert.equal(isFounderWindowOpen(49, now), true)
  assert.equal(isFounderWindowOpen(50, now), false)
  assert.equal(isFounderWindowOpen(null, now), true)
  assert.equal(founderSeatsLeft(12), 38)
  assert.equal(founderSeatsLeft(60), 0)
  assert.equal(founderSeatsLeft(null), null)
  assert.equal(founderSeatsLeft(NaN), null)
})

test('abierto y con enlaces: $19/$197 con enlaces de fundadora', () => {
  const p = getPricing(10, now, urls)
  assert.equal(p.founder, true)
  assert.deepEqual(p.monthly, { price: 19, regular: 29, href: urls.monthly, founder: true })
  assert.deepEqual(p.annual, { price: 197, regular: 290, href: urls.annual, founder: true })
  assert.equal(p.seatsLeft, 40)
  const es = founderLines(p, false)!
  assert.deepEqual(es.prices, ['Precio de fundadora: $19/mes (precio normal $29)', '$197/año (precio normal $290)'])
  assert.equal(es.seats, 'Quedan 40 de 50 cupos')
  assert.equal(es.locked, 'Tu precio queda congelado mientras sigas suscrita')
  assert.equal(founderLines(p, true)!.seats, '40 of 50 spots left')
})

test('sin enlaces de fundadora: nunca $19 con el enlace de $29', () => {
  const p = getPricing(0, now, none)
  assert.equal(p.founder, false)
  assert.deepEqual(p.monthly, { price: 29, regular: 29, href: CHECKOUT_URL.monthly, founder: false })
  assert.deepEqual(p.annual, { price: 290, regular: 290, href: CHECKOUT_URL.annual, founder: false })
  assert.equal(founderLines(p, false), null)
  const half = getPricing(0, now, { monthly: urls.monthly, annual: null })
  assert.equal(half.monthly.price, 19)
  assert.equal(half.annual.price, 290)
  assert.equal(half.annual.href, CHECKOUT_URL.annual)
})

test('cerrado (50 cupos): solo $29/$290', () => {
  for (const p of [getPricing(50, now, urls)]) {
    assert.equal(p.founder, false)
    assert.equal(p.monthly.price, 29)
    assert.equal(p.annual.price, 290)
    assert.equal(p.annualSavings, 58)
    assert.equal(founderLines(p, false), null)
  }
})

test('sin conteo: precio de fundadora sin contador', () => {
  const p = getPricing(null, now, urls)
  assert.equal(p.founder, true)
  assert.equal(p.seatsLeft, null)
  assert.ok(!founderLines(p, false)!.seats.startsWith('Quedan'))
})

test('lee el número de la función de Supabase', () => {
  assert.equal(parseSeats(7), 7)
  assert.equal(parseSeats('7'), 7)
  assert.equal(parseSeats(null), null)
  assert.equal(parseSeats(-1), null)
  assert.equal(parseSeats({}), null)
})

console.log(`\n${passed} pruebas OK`)
