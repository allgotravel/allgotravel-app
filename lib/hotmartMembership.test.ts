// Pruebas de las reglas de acceso del webhook de Hotmart (datos falsos).
// Correr desde la raíz del repo:  npx jiti lib/hotmartMembership.test.ts
import assert from 'node:assert/strict'
import {
  bonusAction, bonusExpiry, bonusGuide, buyerEmail, detectPlan, isFounderPurchase, isMembershipPurchase, membershipAction, parseIdList,
} from './hotmartMembership'
import { hasPaidAccess } from './access'

let passed = 0
const test = (name: string, fn: () => void) => { fn(); passed++; console.log('  ✓', name) }
const now = new Date('2026-11-25T12:00:00Z')
const DAY = 24 * 60 * 60 * 1000

console.log('hotmartMembership')

test('lee la lista de productos de la variable (con espacios y vacíos)', () => {
  assert.deepEqual(parseIdList(' 111, 222 ,,ABC123 '), ['111', '222', 'ABC123'])
  assert.deepEqual(parseIdList(undefined), [])
})

test('reconoce la suscripción por id, por ucode o por oferta vieja', () => {
  const ids = ['9990001', 'Z999X']
  assert.equal(isMembershipPurchase({ product: { id: 9990001 } }, ids), true)
  assert.equal(isMembershipPurchase({ product: { id: 1, ucode: 'Z999X' } }, ids), true)
  assert.equal(isMembershipPurchase({ product: { id: 1 }, purchase: { offer: { code: 'zk0d9b2e' } } }, []), true)
  assert.equal(isMembershipPurchase({ product: { id: 8150917 } }, ids), false) // guía Perro
})

test('las guías Perro, Turismo y Pack dan bono; México y el Kit no', () => {
  assert.equal(bonusGuide({ product: { id: 8150917 } }), 'perro')
  assert.equal(bonusGuide({ product: { id: 1, ucode: 'O106521584H' } }), 'turismo')
  assert.equal(bonusGuide({ product: { id: 8605596 } }), 'pack')
  assert.equal(bonusGuide({ product: { id: 8681979 } }), undefined)
  assert.equal(bonusGuide({ product: { id: 8335262 } }), undefined)
})

test('plan: por oferta, por nombre o por precio', () => {
  assert.equal(detectPlan({ purchase: { offer: { code: '2nx7unav' } } }), 'annual')
  assert.equal(detectPlan({ subscription: { plan: { name: 'Plan Anual' } } }), 'annual')
  assert.equal(detectPlan({ purchase: { price: { value: 290 } } }), 'annual')
  assert.equal(detectPlan({ purchase: { price: { value: 29 } } }), 'monthly')
})

test('correo del comprador en minúsculas y sin espacios', () => {
  assert.equal(buyerEmail({ buyer: { email: '  Ana@Example.INVALID ' } }), 'ana@example.invalid')
  assert.equal(buyerEmail({ subscriber: { email: 'B@example.invalid' } }), 'b@example.invalid')
})

test('eventos de la suscripción', () => {
  assert.deepEqual(membershipAction('PURCHASE_APPROVED', { purchase: { offer: { code: 'zk0d9b2e' } } }), { kind: 'grant', plan: 'monthly' })
  assert.deepEqual(membershipAction('PURCHASE_REFUNDED', {}), { kind: 'revoke' })
  assert.deepEqual(membershipAction('PURCHASE_CHARGEBACK', {}), { kind: 'revoke' })
  assert.deepEqual(membershipAction('PURCHASE_CANCELED', {}), { kind: 'revoke' })
  const next = now.getTime() + 10 * DAY
  assert.deepEqual(membershipAction('SUBSCRIPTION_CANCELLATION', { date_next_charge: next }, now), { kind: 'end_at', until: new Date(next) })
  assert.deepEqual(membershipAction('SUBSCRIPTION_CANCELLATION', {}, now), { kind: 'revoke' })
  assert.deepEqual(membershipAction('PURCHASE_DELAYED', {}), { kind: 'ignore' })
})

test('eventos de la guía para el bono', () => {
  assert.deepEqual(bonusAction('PURCHASE_COMPLETE'), { kind: 'bonus' })
  assert.deepEqual(bonusAction('PURCHASE_REFUNDED'), { kind: 'revoke_bonus' })
  assert.deepEqual(bonusAction('PURCHASE_DELAYED'), { kind: 'ignore' })
})

test('bono: 30 días desde hoy, no se acumula y no toca una suscripción pagada', () => {
  assert.equal(bonusExpiry(null, 30, now)!.getTime(), now.getTime() + 30 * DAY)
  assert.equal(bonusExpiry({ subscription_status: 'free' }, 30, now)!.getTime(), now.getTime() + 30 * DAY)
  assert.equal(bonusExpiry({ subscription_status: 'active', subscription_expires_at: null }, 30, now), null)
  const later = new Date(now.getTime() + 45 * DAY).toISOString()
  assert.equal(bonusExpiry({ subscription_status: 'active', subscription_expires_at: later }, 30, now)!.toISOString(), later)
  const sooner = new Date(now.getTime() + 5 * DAY).toISOString()
  assert.equal(bonusExpiry({ subscription_status: 'active', subscription_expires_at: sooner }, 30, now)!.getTime(), now.getTime() + 30 * DAY)
})

test('acceso de pago: activo y no vencido', () => {
  assert.equal(hasPaidAccess({ subscription_status: 'active' }, now), true)
  assert.equal(hasPaidAccess({ subscription_status: 'active', subscription_expires_at: new Date(now.getTime() + DAY).toISOString() }, now), true)
  assert.equal(hasPaidAccess({ subscription_status: 'active', subscription_expires_at: new Date(now.getTime() - DAY).toISOString() }, now), false)
  assert.equal(hasPaidAccess({ subscription_status: 'cancelled' }, now), false)
  assert.equal(hasPaidAccess(null, now), false)
})

test('fundadora: por código de oferta (variable), oferta vieja o precio $19/$197 en dólares', () => {
  const codes = ['fund19m', 'fund197y']
  assert.equal(isMembershipPurchase({ product: { id: 1 }, purchase: { offer: { code: 'fund19m' } } }, [], codes), true)
  assert.equal(isFounderPurchase({ purchase: { offer: { code: 'fund197y' } } }, codes), true)
  assert.equal(isFounderPurchase({ subscription: { plan: { offer: { code: 'fund19m' } } } }, codes), true)
  assert.equal(isFounderPurchase({ purchase: { offer: { code: 'ghy5gvr9' } } }, []), true) // oferta vieja de fundador
  assert.equal(isFounderPurchase({ purchase: { price: { value: 19 } } }, []), true)
  assert.equal(isFounderPurchase({ purchase: { price: { value: 197, currency_value: 'USD' } } }, []), true)
  assert.equal(isFounderPurchase({ purchase: { price: { value: 19, currency_value: 'MXN' } } }, []), undefined)
  assert.equal(isFounderPurchase({ purchase: { offer: { code: 'zk0d9b2e' }, price: { value: 29 } } }, codes), false)
  assert.equal(isFounderPurchase({ purchase: { price: { value: 29 } } }, codes), undefined)
  assert.equal(detectPlan({ purchase: { offer: { code: 'fund197y' }, price: { value: 197 } } }), 'annual')
  assert.equal(detectPlan({ purchase: { offer: { code: 'fund19m' }, price: { value: 19 } } }), 'monthly')
})

console.log(`\n${passed} pruebas OK`)
