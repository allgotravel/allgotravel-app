import Image from 'next/image'
import { localizedMetadata } from '@/lib/seo'
import { getLocale } from 'next-intl/server'
import PlanButton from './PlanButton'
import LegalLinks from '@/components/LegalLinks'
import { founderLines, getPricing } from '@/lib/pricing'
import { fetchFounderSeatsTaken } from '@/lib/founderSeats'

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  return localizedMetadata(locale, '/membresia',
    { es: "Planes de AllGo Travel App: $29 al mes o $290 al año", en: "AllGo Travel App plans: $29 a month or $290 a year" },
    { es: "AllGo Travel App con Alli, tu asistente con IA: reglas de aerolíneas y cruceros, tarjeta médica con QR, bóveda de documentos y planificador para viajar con movilidad reducida o con tu perro de servicio.", en: "AllGo Travel App with Alli, your AI assistant: airline and cruise rules, medical card with QR, document vault and planner to travel with reduced mobility or with your service dog." },
  )
}

export const dynamic = 'force-dynamic'

const BLUE = '#1B6FB5'
const BLUE_DARK = '#0E4E85'
const ORANGE = '#F97316'
function Check() {
  return (
    <span
      className="inline-flex h-6 w-6 items-center justify-center rounded-full text-white text-sm font-bold"
      style={{ backgroundColor: BLUE }}
    >
      ✓
    </span>
  )
}
function Cross() {
  return (
    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-gray-200 text-gray-400 text-sm font-bold">
      –
    </span>
  )
}

function getComparison(en: boolean): { label: string; free: React.ReactNode; member: React.ReactNode }[] {
  return [
    { label: en ? 'Medical card with QR, document vault and communication card' : 'Tarjeta médica con QR, bóveda de documentos y tarjeta de comunicación', free: <Check />, member: <Check /> },
    { label: en ? 'Alli, your AI assistant (answers with source and date)' : 'Alli, tu asistente con IA (responde con fuente y fecha)', free: <Cross />, member: <Check /> },
    { label: en ? 'Airline rules (accessibility + service dog)' : 'Reglas de aerolíneas (accesibilidad + perro de servicio)', free: <Cross />, member: <Check /> },
    { label: en ? 'Cruises, countries and destinations' : 'Cruceros, países y destinos', free: <Cross />, member: <Check /> },
    { label: en ? 'Rule-change alerts' : 'Alertas de cambios de reglas', free: <Cross />, member: <Check /> },
    { label: en ? 'Forms, checklist and relief areas' : 'Formularios, checklist y áreas de alivio', free: <Cross />, member: <Check /> },
    { label: en ? 'Trip planner' : 'Planificador de viaje', free: <Cross />, member: <Check /> },
  ]
}

export default async function MembresiaPage() {
  const locale = await getLocale()
  const en = locale === 'en'
  const COMPARISON = getComparison(en)
  // Precio de fundadora ($19/$197) si está abierto y hay enlace de pago; si no, $29/$290.
  const pricing = getPricing(await fetchFounderSeatsTaken())
  const fl = founderLines(pricing, en)

  return (
    <main className="min-h-screen bg-[#f5f8f8] text-[#16292b]">
      {/* Hero */}
      <section
        className="px-5 pt-14 pb-24 text-center text-white"
        style={{ background: `linear-gradient(135deg, ${BLUE}, ${BLUE_DARK})` }}
      >
        <Image
          src="/logo-allgo.jpg"
          alt="AllGo Travel App"
          width={72}
          height={72}
          className="rounded-full mx-auto mb-5"
        />
        <p className="text-sm font-semibold tracking-wide" style={{ color: ORANGE }}>
          {en ? 'ALLGO TRAVEL APP PLANS' : 'PLANES DE ALLGO TRAVEL APP'}
        </p>
        <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold leading-tight max-w-2xl mx-auto">
          {en ? 'We tell you what they will ask for, before they ask' : 'Te decimos lo que te van a pedir, antes de que te lo pidan'}
        </h1>
        <p className="mt-4 text-white/80 max-w-xl mx-auto">
          {en
            ? 'For anyone who travels with reduced mobility, with special needs, caring for a loved one, as an older adult, or with their service dog. Airline and cruise rules, alerts, the planner and Alli, your AI assistant — each with its official source and date.'
            : 'Para quienes viajan con movilidad reducida, con necesidades especiales, cuidando a un ser querido, como adulto mayor o con su perro de servicio. Reglas de aerolíneas y cruceros, alertas, el planificador y Alli, tu asistente con IA — con su fuente oficial y su fecha.'}
        </p>
      </section>

      {/* Planes */}
      <section className="px-5 -mt-16 pb-4">
        <div className="mx-auto grid gap-5 max-w-2xl sm:grid-cols-2">
          {/* Anual */}
          <div
            className="relative rounded-2xl bg-white p-6 shadow-lg flex flex-col"
            style={{ border: `2px solid ${ORANGE}` }}
          >
            <div
              className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full px-3 py-1 text-xs font-bold text-white whitespace-nowrap"
              style={{ backgroundColor: ORANGE }}
            >
              {en ? 'Best value' : 'Mejor valor'}
            </div>
            <h3 className="text-lg font-extrabold" style={{ color: BLUE }}>{en ? 'Annual' : 'Anual'}</h3>
            <p className="mt-1 text-xs font-semibold" style={{ color: ORANGE }}>
              {pricing.annual.founder
                ? (en ? `Founding member price (regular price $${pricing.annual.regular})` : `Precio de fundadora (precio normal $${pricing.annual.regular})`)
                : (en ? `2 months included · save $${pricing.annualSavings}` : `2 meses incluidos · ahorras $${pricing.annualSavings}`)}
            </p>
            <div className="mt-4">
              {pricing.annual.founder && (
                <span className="mr-2 text-xl font-bold text-gray-400 line-through">${pricing.annual.regular}</span>
              )}
              <span className="text-4xl font-extrabold">${pricing.annual.price}</span>
              <span className="text-gray-500">{en ? '/yr' : '/año'}</span>
            </div>
            <ul className="mt-4 space-y-2 text-sm text-gray-700 flex-1">
              <li>{en ? '✅ The whole app for 12 months' : '✅ Todo el app durante 12 meses'}</li>
              <li>{en ? '✅ Alli, your AI assistant' : '✅ Alli, tu asistente con IA'}</li>
              <li>{en ? '✅ Renews once a year; cancel anytime' : '✅ Se renueva una vez al año; cancela cuando quieras'}</li>
            </ul>
            <PlanButton
              href={pricing.annual.href}
              label={en ? 'Choose annual →' : 'Elegir anual →'}
              plan={pricing.annual.founder ? 'annual_founder' : 'annual'}
              value={pricing.annual.price}
              className="allgo-tap allgo-cta mt-5 block rounded-full py-3 text-center font-bold text-white hover:opacity-90"
              style={{ backgroundColor: ORANGE }}
            />
          </div>

          {/* Mensual */}
          <div className="rounded-2xl bg-white p-6 shadow-sm border border-gray-100 flex flex-col">
            <h3 className="text-lg font-extrabold" style={{ color: BLUE }}>{en ? 'Monthly' : 'Mensual'}</h3>
            <p className="mt-1 text-xs text-gray-500">
              {pricing.monthly.founder
                ? (en ? `Founding member price (regular price $${pricing.monthly.regular})` : `Precio de fundadora (precio normal $${pricing.monthly.regular})`)
                : (en ? 'Flexible, cancel anytime' : 'Flexible, cancela cuando quieras')}
            </p>
            <div className="mt-4">
              {pricing.monthly.founder && (
                <span className="mr-2 text-xl font-bold text-gray-400 line-through">${pricing.monthly.regular}</span>
              )}
              <span className="text-4xl font-extrabold">${pricing.monthly.price}</span>
              <span className="text-gray-500">{en ? '/mo' : '/mes'}</span>
            </div>
            <ul className="mt-4 space-y-2 text-sm text-gray-700 flex-1">
              <li>{en ? '✅ The whole app while your plan is active' : '✅ Todo el app mientras tu plan esté activo'}</li>
              <li>{en ? '✅ Alli, your AI assistant' : '✅ Alli, tu asistente con IA'}</li>
              <li>{en ? '✅ No commitment, cancel anytime' : '✅ Sin permanencia, cancela cuando quieras'}</li>
            </ul>
            <PlanButton
              href={pricing.monthly.href}
              label={en ? 'Choose monthly' : 'Elegir mensual'}
              plan={pricing.monthly.founder ? 'monthly_founder' : 'monthly'}
              value={pricing.monthly.price}
              className="allgo-tap mt-5 block rounded-full py-3 text-center font-bold border hover:bg-gray-50"
              style={{ borderColor: BLUE, color: BLUE }}
            />
          </div>
        </div>

        {fl && (
          <div className="mx-auto mt-6 max-w-2xl rounded-2xl bg-white p-5 shadow-sm" style={{ border: `2px solid ${BLUE}` }}>
            <p className="text-xs font-bold" style={{ color: ORANGE }}>{fl.title}</p>
            {fl.prices.map(line => (
              <p key={line} className="mt-1 text-sm font-semibold text-gray-800">{line}</p>
            ))}
            <p className="mt-2 text-sm font-bold" style={{ color: ORANGE }}>{fl.seats}</p>
            <p className="mt-1 text-sm text-gray-700">{fl.locked}</p>
          </div>
        )}

        <p className="mt-4 text-center text-xs text-gray-500">
          {en
            ? 'Secure payment with Hotmart · Automatic renewal, cancel anytime · 7-day guarantee · Use the same email as your app account'
            : 'Pago seguro con Hotmart · Se renueva solo, cancela cuando quieras · Garantía de 7 días · Usa el mismo correo de tu cuenta del app'}
        </p>
        <div className="mt-2 flex justify-center"><LegalLinks en={en} /></div>
      </section>

      {/* Comparativa sin plan vs con plan */}
      <section className="px-5 py-12">
        <h2 className="text-center text-2xl font-extrabold" style={{ color: BLUE }}>
          {en ? 'What each level includes' : 'Qué incluye cada nivel'}
        </h2>
        <div className="mx-auto mt-6 max-w-3xl overflow-hidden rounded-2xl bg-white shadow-sm border border-gray-100">
          <div className="grid grid-cols-[1fr_90px_110px] items-center px-5 py-4" style={{ backgroundColor: BLUE, color: 'white' }}>
            <span className="text-sm font-bold">{en ? 'Benefit' : 'Beneficio'}</span>
            <span className="text-center text-sm font-bold">{en ? 'Account' : 'Cuenta'}</span>
            <span className="text-center text-sm font-bold" style={{ color: ORANGE }}>{en ? 'With plan' : 'Con plan'}</span>
          </div>
          {COMPARISON.map((row, i) => (
            <div
              key={i}
              className="grid grid-cols-[1fr_90px_110px] items-center px-5 py-4 border-t border-gray-100"
            >
              <span className="text-sm text-gray-800 pr-2">{row.label}</span>
              <span className="flex justify-center">{row.free}</span>
              <span className="flex justify-center">{row.member}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Cierre de confianza */}
      <section className="px-5 pb-16 text-center">
        <p className="mx-auto max-w-xl text-sm text-gray-600">
          {en
            ? 'Every policy is checked against the airline’s or authority’s official source, with its date. Alli is an AI and can make mistakes: confirm important details with the official source. AllGo Travel App is not affiliated with any government, airline or cruise line, and it is not medical, legal or veterinary advice.'
            : 'Cada política se revisa en la fuente oficial de la aerolínea o la autoridad, con su fecha. Alli es una IA y puede equivocarse: confirma lo importante con la fuente oficial. AllGo Travel App no pertenece a ningún gobierno, aerolínea ni naviera, y no es asesoría médica, legal ni veterinaria.'}
        </p>
      </section>
    </main>
  )
}
