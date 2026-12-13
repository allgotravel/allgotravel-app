// ¿Tiene acceso de pago al app? Sin imports de Next para poder usarlo en cualquier lado.
// Acceso = subscription_status 'active' y, si hay fecha de vencimiento (bono de 30 días
// por comprar una guía, o suscripción cancelada que sigue hasta el fin del período), que
// esa fecha no haya pasado.

export interface AccessFields {
  subscription_status?: string | null
  subscription_expires_at?: string | null
}

export function hasPaidAccess(p: AccessFields | null | undefined, now: Date = new Date()): boolean {
  if (!p || p.subscription_status !== 'active') return false
  if (!p.subscription_expires_at) return true
  const until = new Date(p.subscription_expires_at)
  return !isNaN(until.getTime()) && until.getTime() > now.getTime()
}
