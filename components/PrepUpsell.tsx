// Panel que reemplaza los bloqueos "solo miembros": ofrece AllGo Travel App ($29/mes o $290/año;
// precio de fundadora $19/$197 mientras esté abierto, ver lib/pricing.ts).
// Como alternativa, la guía del tema (Perro o Turismo, $37). No se promete aquí el bono de 30 días:
// la guía Perro se cobra hoy en Payhip, y el bono automático solo llega con compras de Hotmart. Sin hooks, así sirve tanto en componentes de servidor como de cliente.
import { founderLines, getPricing, type PricingView } from '@/lib/pricing'
import LegalLinks from '@/components/LegalLinks'

export type PrepTema = 'perro' | 'movilidad'

const GUIDE = {
  perro: 'https://www.allgotravel.app/perro.html?src=app',
  turismo: 'https://www.allgotravel.app/turismo.html?src=app',
}

export default function PrepUpsell({ en, tema = 'perro', className = '', pricing }: { en: boolean; tema?: PrepTema; className?: string; pricing?: PricingView }) {
  // Sin conteo de cupos (pricing no recibido) se decide solo por la fecha límite.
  const p = pricing ?? getPricing(null)
  const fl = founderLines(p, en)
  const guide = tema === 'movilidad'
    ? { href: GUIDE.turismo, label: en ? 'Turismo Sin Fronteras guide (in Spanish)' : 'la guía Turismo Sin Fronteras' }
    : { href: GUIDE.perro, label: en ? 'the Service Dog guide' : 'la guía Viaja con tu Perro de Servicio' }

  return (
    <div className={`rounded-2xl border-2 border-orange-200 bg-orange-50 p-5 ${className}`}>
      <p className="text-base font-bold text-gray-900">
        {en ? 'This is part of AllGo Travel App' : 'Esto es parte de AllGo Travel App'}
      </p>
      <p className="mt-1 mb-4 text-sm text-gray-600">
        {en
          ? 'Unlock everything: Alli, your AI assistant, the airline and cruise rules, the planner and more.'
          : 'Desbloquea todo: Alli, tu asistente con IA, las reglas de aerolíneas y cruceros, el planificador y más.'}
      </p>
      <div className="space-y-2">
        <a href={p.annual.href} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between gap-3 rounded-xl border-2 border-orange-400 bg-white px-4 py-3 hover:bg-orange-100/40">
          <span className="min-w-0 text-sm font-bold text-gray-900">⭐ {en ? 'Annual plan' : 'Plan anual'}
            <span className="block text-[11px] font-semibold text-orange-600">
              {p.annual.founder
                ? (en ? `Founding member price · regular $${p.annual.regular}` : `Precio de fundadora · normal $${p.annual.regular}`)
                : (en ? `2 months included · save $${p.annualSavings}` : `2 meses incluidos · ahorras $${p.annualSavings}`)}
            </span>
          </span>
          <span className="shrink-0 text-right text-sm font-bold text-orange-600">${p.annual.price}<span className="block text-[11px] font-semibold">{en ? '/year' : '/año'}</span></span>
        </a>
        <a href={p.monthly.href} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between gap-3 rounded-xl border-2 border-blue-100 bg-white px-4 py-3 hover:border-blue-400">
          <span className="min-w-0 text-sm font-semibold text-gray-800">{en ? 'Monthly plan' : 'Plan mensual'}
            <span className="block text-[11px] text-gray-500">
              {p.monthly.founder
                ? (en ? `Founding member price · regular $${p.monthly.regular}` : `Precio de fundadora · normal $${p.monthly.regular}`)
                : (en ? 'Cancel anytime' : 'Cancela cuando quieras')}
            </span>
          </span>
          <span className="shrink-0 text-right text-sm font-bold text-blue-700">${p.monthly.price}<span className="block text-[11px] font-semibold">{en ? '/month' : '/mes'}</span></span>
        </a>
      </div>
      {fl && (
        <div className="mt-3 rounded-xl bg-white/70 px-3 py-2 text-xs text-gray-700">
          {fl.prices.map(line => <p key={line} className="font-semibold text-gray-900">{line}</p>)}
          <p className="mt-1 font-semibold text-orange-700">{fl.seats}</p>
          <p className="mt-1">{fl.locked}</p>
        </div>
      )}
      <p className="mt-2 text-xs text-gray-600">
        {en ? 'Use the same email in Hotmart as in your account so access turns on by itself. ' : 'Usa en Hotmart el mismo correo de tu cuenta para que el acceso se active solo. '}
        {en ? '7-day guarantee.' : 'Garantía de 7 días.'}
      </p>
      <p className="mt-2 text-xs text-gray-600">
        {en ? 'Prefer to start with a guide? ' : '¿Prefieres empezar con una guía? '}
        <a href={guide.href} className="font-semibold text-blue-700 underline">{guide.label} ($37)</a>
      </p>
      <LegalLinks en={en} className="mt-3" />
    </div>
  )
}
