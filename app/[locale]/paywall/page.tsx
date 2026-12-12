import { Link } from '@/i18n/navigation'
import PrepUpsell, { type PrepTema } from '@/components/PrepUpsell'
import { fetchFounderSeatsTaken } from '@/lib/founderSeats'
import { getPricing } from '@/lib/pricing'

export const dynamic = 'force-dynamic'

// Página a la que llevan las funciones bloqueadas: planes de AllGo Travel App ($29/mes o $290/año;
// precio de fundadora $19/$197 mientras haya cupos y antes del 31-ene-2027).
// ?tema=perro|movilidad decide qué guía se sugiere como alternativa.
export default async function PaywallPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>
  searchParams: Promise<{ tema?: string }>
}) {
  const { locale } = await params
  const { tema } = await searchParams
  const en = locale === 'en'
  const t: PrepTema = tema === 'movilidad' ? 'movilidad' : 'perro'
  const pricing = getPricing(await fetchFounderSeatsTaken())

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 py-10 px-4">
      <div className="max-w-md mx-auto space-y-4">
        <Link href="/dashboard" className="inline-block text-sm text-blue-700 hover:underline">
          ← {en ? 'Back to dashboard' : 'Volver al panel'}
        </Link>
        <PrepUpsell en={en} tema={t} pricing={pricing} />
        <p className="text-xs text-gray-500 text-center">
          {en
            ? 'AllGo Travel App · secure payment on Hotmart · automatic renewal, cancel anytime · 7-day guarantee'
            : 'AllGo Travel App · pago seguro en Hotmart · se renueva solo, cancela cuando quieras · garantía de 7 días'}
        </p>
      </div>
    </main>
  )
}
