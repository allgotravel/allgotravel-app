import { NextRequest, NextResponse } from 'next/server'
import { createClient, type SupabaseClient } from '@supabase/supabase-js'
import { timingSafeEqual } from 'crypto'
import { guideProduct, handleGuidePurchase, normalizeGuideEvent, safeLog } from '@/lib/hotmartPurchases'
import {
  bonusAction, bonusExpiry, bonusGuide, buyerEmail, isFounderPurchase, isMembershipPurchase, membershipAction, parseIdList, priceUSD,
  type HotmartData, type PlanType,
} from '@/lib/hotmartMembership'
import { GUIDE_BONUS_DAYS } from '@/lib/pricing'

const HOTMART_HOTTOK = process.env.HOTMART_HOTTOK

// Constant-time comparison so the token can't be guessed by timing the responses.
function tokenMatches(given: string | null | undefined, expected: string | undefined): boolean {
  if (!given || !expected) return false
  const a = Buffer.from(given)
  const b = Buffer.from(expected)
  return a.length === b.length && timingSafeEqual(a, b)
}

// SUPABASE_SERVICE_ROLE_KEY must be added to Vercel environment variables — never expose to client
if (!process.env.SUPABASE_SERVICE_ROLE_KEY) {
  console.warn('[hotmart] SUPABASE_SERVICE_ROLE_KEY not set — subscription updates will fail')
}

// Cliente con la clave de servicio, creado solo al usarse (no al cargar el módulo),
// para que la revisión de sesión/token ocurra antes y el build no dependa de la clave.
let _supabaseAdmin: SupabaseClient | null = null
function getAdmin() {
  if (!_supabaseAdmin) {
    _supabaseAdmin = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!)
  }
  return _supabaseAdmin
}

// Productos de la suscripción del app ($29/mes y $290/año): id numérico o código (ucode) de Hotmart,
// separados por coma, en la variable de Vercel HOTMART_MEMBERSHIP_PRODUCT_IDS. Además se reconocen
// las ofertas del producto de membresía que ya existe (Q107023060D), ver lib/hotmartMembership.ts.
const MEMBERSHIP_PRODUCT_IDS = parseIdList(process.env.HOTMART_MEMBERSHIP_PRODUCT_IDS)

// Ofertas de fundadora ($19/mes y $197/año) del producto Q107023060D: códigos de oferta separados
// por coma en HOTMART_FOUNDER_OFFER_CODES. Quien compra con ellas queda marcada is_founder = true
// (cuenta para los 50 cupos). Hotmart le sigue cobrando esa oferta: el app no cambia su precio.
const FOUNDER_OFFER_CODES = parseIdList(process.env.HOTMART_FOUNDER_OFFER_CODES)

export async function POST(req: NextRequest) {
  // Hotmart sends the token either as a header or in the body ("hottok")
  const headerTok = req.headers.get('x-hotmart-hottok')

  let body: HotmartEvent
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 })
  }

  // Sin HOTMART_HOTTOK configurado no se acepta nada; con él, el token debe coincidir.
  const tok = headerTok ?? body.hottok
  if (!tokenMatches(tok, HOTMART_HOTTOK)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const { event, data } = body

  // Guías (Perro, Turismo, Pack, Kit, Kit Silla, México): se guardan en hotmart_purchases y,
  // solo si BUYER_SYNC_ENABLED=true, el comprador entra/sale del grupo "Compradores · <Producto>"
  // en MailerLite. El estado guardado (idempotente) decide luego el bono de 30 días del app.
  let guideStatus: string | undefined
  if (data && guideProduct(data.product?.id)) {
    const p = normalizeGuideEvent(body)
    if (p.transaction_id) {
      try {
        const r = await handleGuidePurchase(p, {
          rpc: (fn, args) => getAdmin().rpc(fn, args) as unknown as Promise<{ data: unknown; error: unknown }>,
          fetchFn: fetch,
          env: process.env,
        })
        guideStatus = r.status
        console.log('[hotmart] guía', safeLog(p, { status: r.status, changed: r.changed, dup: r.duplicate, action: r.action, sync: r.sync, ml: r.mlError ? 'error' : 'ok' }))
      } catch (e) {
        console.error('[hotmart] guía: no se pudo guardar', safeLog(p, { err: String(e).slice(0, 120) }))
        return NextResponse.json({ error: 'store_failed' }, { status: 500 }) // Hotmart reintenta
      }
    }
  }

  // Bono: quien compra la guía Perro, Turismo o el Pack recibe 30 días del app (después de comprar).
  // Se usa el estado guardado de la compra: una aprobación reenviada después de un reembolso no da bono.
  if (data && bonusGuide(data) && guideStatus) {
    try {
      await applyGuideBonus(event, data, guideStatus)
    } catch (e) {
      console.error('[hotmart] bono guía: error', String(e).slice(0, 160))
      return NextResponse.json({ error: 'bonus_failed' }, { status: 500 }) // Hotmart reintenta
    }
  }

  // Solo la suscripción del app da o quita el acceso completo.
  if (!data || !isMembershipPurchase(data, MEMBERSHIP_PRODUCT_IDS, FOUNDER_OFFER_CODES)) {
    return NextResponse.json({ received: true, ignored: true })
  }

  const action = membershipAction(event, data)
  try {
    switch (action.kind) {
      case 'grant':
        await grantMembership(data, action.plan)
        break
      case 'revoke':
        await setAccess(buyerEmail(data), { subscription_status: 'cancelled', subscription_expires_at: null }, 'cancelled')
        break
      case 'end_at':
        // Canceló la renovación: conserva el acceso hasta el fin del período ya pagado.
        await setAccess(buyerEmail(data), { subscription_status: 'active', subscription_expires_at: action.until.toISOString() }, 'active')
        break
      default:
        console.log(`[hotmart] Unhandled event: ${event}`)
    }
  } catch (e) {
    console.error('[hotmart] membresía: error', String(e).slice(0, 160))
    return NextResponse.json({ error: 'update_failed' }, { status: 500 })
  }

  // 200 para que Hotmart no reintente eventos ya procesados
  return NextResponse.json({ received: true })
}

// ─── Handlers ──────────────────────────────────────────────────────────────

async function grantMembership(data: HotmartData, plan: PlanType) {
  const email = buyerEmail(data)
  if (!email) {
    console.warn('[hotmart] Purchase event without buyer email')
    return
  }
  const purchaseId = data.purchase?.transaction ?? data.subscription?.subscriber?.code ?? null
  const userId = await getUserIdByEmail(email)

  if (!userId) {
    // Pagó antes de crear su cuenta: se guarda y se aplica sola al registrarse con este correo
    // (trigger handle_new_user, ver supabase/migrations/20261125120000_pending_entitlements_bonus.sql).
    const { error } = await getAdmin()
      .from('pending_entitlements')
      .upsert(
        {
          email,
          subscription_status: 'active',
          subscription_plan: plan,
          subscription_provider: 'hotmart',
          purchase_id: purchaseId,
          access_days: null,
          claimed_at: null,
          claimed_user_id: null,
        },
        { onConflict: 'email' }
      )
    if (error) throw new Error(error.message)
    await markFounder('pending_entitlements', 'email', email, data)
    console.log(`[hotmart] Pending entitlement stored (${plan})`)
    return
  }

  const { error } = await getAdmin()
    .from('profiles')
    .update({
      subscription_status: 'active',
      subscription_provider: 'hotmart',
      subscription_plan: plan,
      subscription_expires_at: null,
      hotmart_purchase_id: purchaseId,
      updated_at: new Date().toISOString(),
    })
    .eq('id', userId)
  if (error) throw new Error(error.message)

  await upsertMembership(userId, plan, 'active', purchaseId)
  await markFounder('profiles', 'id', userId, data)
  console.log(`[hotmart] Activated ${plan}`)
}

// Marca de fundadora (columnas is_founder / founder_price, migración 20261125130000_founder_price.sql).
// Va aparte del acceso: si la migración aún no se corrió, el acceso se activa igual y solo se registra el aviso.
async function markFounder(table: 'profiles' | 'pending_entitlements', key: 'id' | 'email', value: string, data: HotmartData) {
  const founder = isFounderPurchase(data, FOUNDER_OFFER_CODES)
  if (founder === undefined) return // no se sabe: no se cambia
  const fields = founder
    ? { is_founder: true, founder_price: priceUSD(data) }
    : { is_founder: false, founder_price: null }
  const q = getAdmin().from(table).update(fields).eq(key, value)
  const { error } = table === 'pending_entitlements' ? await q.is('claimed_at', null) : await q
  if (error) console.warn('[hotmart] fundadora: no se pudo guardar la marca', String(error.message).slice(0, 120))
  else if (founder) console.log('[hotmart] Founder price purchase marked')
}

async function setAccess(
  email: string | undefined,
  fields: { subscription_status: 'active' | 'cancelled'; subscription_expires_at: string | null },
  membershipStatus: 'active' | 'cancelled',
) {
  if (!email) return
  const userId = await getUserIdByEmail(email)

  if (!userId) {
    // Aún no se registró: se refleja en el pendiente para que un reembolso no dé acceso después.
    if (fields.subscription_status === 'cancelled') {
      await getAdmin()
        .from('pending_entitlements')
        .update({ subscription_status: 'cancelled' })
        .eq('email', email)
        .is('claimed_at', null)
        .is('access_days', null)
    }
    return
  }

  const { error } = await getAdmin()
    .from('profiles')
    .update({ ...fields, updated_at: new Date().toISOString() })
    .eq('id', userId)
  if (error) throw new Error(error.message)

  await getAdmin()
    .from('memberships')
    .update({
      status: membershipStatus,
      expires_at: fields.subscription_expires_at,
      updated_at: new Date().toISOString(),
    })
    .eq('user_id', userId)
}

// Bono de 30 días del app por comprar una guía. No toca a quien ya paga la suscripción.
async function applyGuideBonus(event: string, data: HotmartData, storedStatus: string) {
  const email = buyerEmail(data)
  if (!email) return
  const action = bonusAction(event)
  if (action.kind === 'ignore') return
  if (action.kind === 'bonus' && storedStatus !== 'active') return
  if (action.kind === 'revoke_bonus' && storedStatus === 'active') return
  const userId = await getUserIdByEmail(email)

  if (action.kind === 'bonus') {
    if (!userId) {
      // Si ya hay un pendiente de suscripción pagada, no se pisa.
      const { data: pend } = await getAdmin()
        .from('pending_entitlements')
        .select('subscription_status, access_days, claimed_at')
        .eq('email', email)
        .maybeSingle()
      if (pend && !pend.claimed_at && pend.subscription_status === 'active' && pend.access_days === null) return
      const { error } = await getAdmin()
        .from('pending_entitlements')
        .upsert(
          {
            email,
            subscription_status: 'active',
            subscription_plan: 'bonus',
            subscription_provider: 'hotmart',
            purchase_id: data.purchase?.transaction ?? null,
            access_days: GUIDE_BONUS_DAYS,
            claimed_at: null,
            claimed_user_id: null,
          },
          { onConflict: 'email' }
        )
      if (error) throw new Error(error.message)
      console.log('[hotmart] Pending guide bonus stored')
      return
    }

    const { data: prof } = await getAdmin()
      .from('profiles')
      .select('subscription_status, subscription_expires_at')
      .eq('id', userId)
      .maybeSingle()
    const until = bonusExpiry(prof, GUIDE_BONUS_DAYS)
    if (!until) return // ya tiene la suscripción pagada
    const { error } = await getAdmin()
      .from('profiles')
      .update({
        subscription_status: 'active',
        subscription_plan: 'bonus',
        subscription_provider: 'hotmart',
        subscription_expires_at: until.toISOString(),
        updated_at: new Date().toISOString(),
      })
      .eq('id', userId)
    if (error) throw new Error(error.message)
    console.log('[hotmart] Guide bonus applied')
    return
  }

  // Reembolso o contracargo de la guía: se quita solo el bono (nunca una suscripción pagada).
  if (!userId) {
    await getAdmin()
      .from('pending_entitlements')
      .update({ subscription_status: 'cancelled' })
      .eq('email', email)
      .is('claimed_at', null)
      .not('access_days', 'is', null)
    return
  }
  await getAdmin()
    .from('profiles')
    .update({ subscription_status: 'cancelled', subscription_expires_at: null, updated_at: new Date().toISOString() })
    .eq('id', userId)
    .eq('subscription_plan', 'bonus')
}

// ─── Helpers ───────────────────────────────────────────────────────────────

// Busca la cuenta por correo en profiles (se guarda al registrarse), sin distinguir mayúsculas.
async function getUserIdByEmail(email: string): Promise<string | null> {
  const pattern = email.replace(/[\\%_]/g, (c) => `\\${c}`)
  const { data } = await getAdmin()
    .from('profiles')
    .select('id')
    .ilike('email', pattern)
    .limit(1)
    .maybeSingle()
  return data?.id ?? null
}

async function upsertMembership(
  userId: string,
  plan: PlanType,
  status: string,
  purchaseId: string | null
) {
  const { data: existing } = await getAdmin()
    .from('memberships')
    .select('id')
    .eq('user_id', userId)
    .maybeSingle()

  if (existing) {
    await getAdmin()
      .from('memberships')
      .update({
        plan_type: plan,
        status,
        expires_at: null,
        hotmart_subscription_id: purchaseId,
        updated_at: new Date().toISOString(),
      })
      .eq('id', existing.id)
  } else {
    await getAdmin().from('memberships').insert({
      user_id: userId,
      plan_type: plan,
      status,
      hotmart_subscription_id: purchaseId,
    })
  }
}

// ─── Types ─────────────────────────────────────────────────────────────────

interface HotmartEvent {
  event: string
  version?: string
  hottok?: string
  data: HotmartData
}
