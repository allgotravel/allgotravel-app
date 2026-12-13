import Image from 'next/image'
import WaitlistForm from '@/components/WaitlistForm'
import LegalLinks from '@/components/LegalLinks'
import StickyJoinBar from '@/components/StickyJoinBar'
import { FOUNDER_PRICE, REGULAR_PRICE } from '@/lib/pricing'

// Página de lista de espera de AllGo Travel App (la app abre a fundadoras en abril de 2027).
// Mismo lenguaje visual del panel: aurora azul marino, tarjetas de colores, botones con latido y brillo.
// Sin reseñas, cifras inventadas ni urgencia falsa: solo lo que ya está decidido (50 lugares, $19/$197, luego $29/$290).

// Colores de los botones y tarjetas de las páginas de producto (perro, turismo, apoyo emocional)
const BUY = '#F5A628'
const BUY_TEXT = '#3a2400'
const BUY_SHADOW = '0 6px 20px rgba(245,166,40,.4)'
const TEAL = '#0E7C86'
const TEAL_DARK = '#0A4F57'
const TEAL_LIGHT = '#E3F1F2'
const ORANGE = '#F97316'

export default function WaitlistLanding({ en, locale, src }: { en: boolean; locale: string; src: string }) {
  const yearlySave = REGULAR_PRICE.yearly - FOUNDER_PRICE.yearly // 93
  const monthlySave = REGULAR_PRICE.monthly - FOUNDER_PRICE.monthly // 10

  const tiles = [
    { icon: '🤖', bg: 'bg-indigo-600', t: en ? 'Ali, your AI assistant' : 'Ali, tu asistente con IA', d: en ? 'Answers with the official source and its date' : 'Responde con la fuente oficial y su fecha' },
    { icon: '✈️', bg: 'bg-[#1B6FB5]', t: en ? 'Airline rules' : 'Reglas de aerolíneas', d: en ? 'Accessibility and service dog, checked at the source' : 'Accesibilidad y perro de servicio, revisadas en la fuente' },
    { icon: '🏥', bg: 'bg-[#F97316]', t: en ? 'Medical Card with QR' : 'Tarjeta Médica con QR', d: en ? 'You choose what to share in an emergency' : 'Tú decides qué compartir en una emergencia' },
    { icon: '🗂️', bg: 'bg-blue-600', t: en ? 'Travel Vault' : 'Bóveda de Viaje', d: en ? 'Your documents and expiry reminders' : 'Tus documentos y avisos de vencimiento' },
    { icon: '🚢', bg: 'bg-[#0D9488]', t: en ? 'Cruises and destinations' : 'Cruceros y destinos', d: en ? 'Countries, forms, checklist and relief areas' : 'Países, formularios, checklist y áreas de alivio' },
    { icon: '💬', bg: 'bg-purple-600', t: en ? 'Communication Card' : 'Tarjeta de Comunicación', d: en ? 'Useful phrases to show on screen' : 'Frases útiles para mostrar en pantalla' },
  ]

  const steps = en
    ? [['1', 'Join the list', 'Name and email. It costs nothing.'], ['2', 'We write to you first', 'In April 2027, before the app opens to everyone.'], ['3', 'You get the founding price', `$${FOUNDER_PRICE.monthly}/month or $${FOUNDER_PRICE.yearly}/year, locked while you stay subscribed.`]]
    : [['1', 'Te apuntas', 'Nombre y correo. No cuesta nada.'], ['2', 'Te escribimos primero', 'En abril de 2027, antes de abrir al público.'], ['3', 'Entras con precio de fundadora', `$${FOUNDER_PRICE.monthly}/mes o $${FOUNDER_PRICE.yearly}/año, congelado mientras sigas suscrita.`]]

  const faq = en
    ? [
        ['When does the app open?', 'It opens to founding members in April 2027. The people on the list get our email first.'],
        ['Does joining the list charge my card?', 'No. Joining is free. You only get a payment link when we open.'],
        ['What happens to the founding price?', `It is for the first ${FOUNDER_PRICE.seats} people. While you stay subscribed it stays at $${FOUNDER_PRICE.monthly}/month or $${FOUNDER_PRICE.yearly}/year. If you cancel, you lose it. After that the regular price is $${REGULAR_PRICE.monthly}/month or $${REGULAR_PRICE.yearly}/year.`],
        ['Can I leave the list?', 'Yes, anytime, with the unsubscribe link in every email.'],
        ['Can I ask a question first?', 'A real person answers on WhatsApp: +1 (954) 546-4344.'],
      ]
    : [
        ['¿Cuándo abre la app?', 'Abre a fundadoras en abril de 2027. Las personas de la lista reciben nuestro correo primero.'],
        ['¿Apuntarme cobra mi tarjeta?', 'No. Apuntarte es gratis. Solo recibes un enlace de pago cuando abramos.'],
        ['¿Cómo funciona el precio de fundadora?', `Es para las primeras ${FOUNDER_PRICE.seats} personas. Mientras sigas suscrita se queda en $${FOUNDER_PRICE.monthly}/mes o $${FOUNDER_PRICE.yearly}/año. Si cancelas, lo pierdes. Después, el precio normal es $${REGULAR_PRICE.monthly}/mes o $${REGULAR_PRICE.yearly}/año.`],
        ['¿Puedo salir de la lista?', 'Sí, cuando quieras, con el enlace de baja que viene en cada correo.'],
        ['¿Puedo preguntar antes?', 'Te responde una persona real por WhatsApp: +1 (954) 546-4344.'],
      ]

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 pb-20 text-[#16292b] sm:pb-0">
      {/* HERO */}
      <section className="allgo-aurora relative overflow-hidden px-5 pt-12 pb-28 text-center text-white">
        <div className="allgo-grid pointer-events-none absolute inset-0" />
        <div className="allgo-orb pointer-events-none absolute -top-10 -right-8 h-48 w-48 rounded-full bg-orange-400/25 blur-2xl" />
        <div className="allgo-orb-2 pointer-events-none absolute -bottom-12 -left-6 h-52 w-52 rounded-full bg-cyan-400/25 blur-2xl" />
        <div className="relative mx-auto max-w-2xl">
          <Image src="/logo-allgo.jpg" alt="AllGo Travel App" width={72} height={72} className="allgo-pop mx-auto mb-4 rounded-full shadow-xl" />
          <span className="allgo-shine inline-block rounded-full border border-white/30 bg-white/10 px-4 py-1.5 text-xs font-extrabold tracking-wide">
            {en ? 'WAITLIST · OPENS IN APRIL 2027' : 'LISTA DE ESPERA · ABRE EN ABRIL DE 2027'}
          </span>
          <h1 className="allgo-rise mt-4 text-3xl font-extrabold leading-tight drop-shadow-sm sm:text-5xl">
            {en ? 'We tell you what they will ask for, ' : 'Te decimos lo que te van a pedir, '}
            <span className="allgo-gradient-text">{en ? 'before they ask' : 'antes de que te lo pidan'}</span>
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-base font-medium text-white/85">
            {en
              ? 'AllGo Travel App and Ali, your AI assistant: airline rules with source and date, medical card with QR and a vault for your travel documents. For travel with your service dog or with reduced mobility.'
              : 'AllGo Travel App y Ali, tu asistente con IA: reglas de aerolíneas con fuente y fecha, tarjeta médica con QR y una bóveda para tus documentos de viaje. Para viajar con tu perro de servicio o con movilidad reducida.'}
          </p>
        </div>
      </section>
      <div className="h-1.5" style={{ backgroundColor: '#E0A100' }} />

      {/* PRECIO DE FUNDADORA */}
      <section className="-mt-20 px-4">
        <div className="allgo-pop allgo-aurora relative mx-auto max-w-xl overflow-hidden rounded-3xl p-6 text-center text-white shadow-2xl ring-2 ring-orange-400/70 sm:p-8">
          <div className="allgo-grid pointer-events-none absolute inset-0" />
          <div className="allgo-orb pointer-events-none absolute -top-10 -right-8 h-40 w-40 rounded-full bg-orange-400/30 blur-2xl" />
          <div className="relative">
            <span className="allgo-shine inline-block rounded-full px-4 py-1.5 text-[11px] font-extrabold tracking-wider text-white" style={{ backgroundColor: ORANGE }}>
              {en ? `FOUNDING MEMBER PRICE · ONLY THE FIRST ${FOUNDER_PRICE.seats}` : `PRECIO DE FUNDADORA · SOLO LAS PRIMERAS ${FOUNDER_PRICE.seats}`}
            </span>
            <p className="mt-4 flex items-end justify-center gap-1 leading-none">
              <span className="text-3xl font-bold text-white/80">$</span>
              <span className="allgo-gradient-text text-8xl font-extrabold">{FOUNDER_PRICE.monthly}</span>
              <span className="pb-3 text-lg font-semibold text-white/80">{en ? '/month' : '/mes'}</span>
            </p>
            <p className="mt-2 text-sm text-white/80">
              {en ? 'Regular price later: ' : 'Precio normal después: '}
              <span className="font-bold line-through decoration-orange-400 decoration-2">${REGULAR_PRICE.monthly}{en ? '/mo' : '/mes'}</span>
              <span className="ml-2 rounded-full bg-white/15 px-2 py-0.5 text-xs font-bold">{en ? `you save $${monthlySave} every month` : `ahorras $${monthlySave} cada mes`}</span>
            </p>
            <div className="mx-auto my-5 flex max-w-sm items-center gap-3 text-xs font-bold uppercase tracking-widest text-white/60">
              <span className="h-px flex-1 bg-white/25" />{en ? 'or' : 'o'}<span className="h-px flex-1 bg-white/25" />
            </div>
            <p className="text-2xl font-extrabold">
              ${FOUNDER_PRICE.yearly}<span className="text-base font-semibold text-white/80">{en ? '/year' : '/año'}</span>
              <span className="ml-2 text-sm font-semibold text-white/70">
                {en ? 'instead of ' : 'en vez de '}<span className="line-through decoration-orange-400 decoration-2">${REGULAR_PRICE.yearly}</span>
              </span>
            </p>
            <p className="mt-2 inline-block rounded-full bg-[#0D9488] px-3 py-1 text-xs font-extrabold">
              {en ? `Best deal: save $${yearlySave} a year` : `Mejor opción: ahorras $${yearlySave} al año`}
            </p>
            <ul className="mx-auto mt-6 max-w-sm space-y-2 text-left text-sm font-medium">
              {(en
                ? ['Your price stays locked while you stay subscribed', 'You get our email first, before the app opens to everyone', '7-day guarantee and cancel anytime']
                : ['Tu precio queda congelado mientras sigas suscrita', 'Recibes nuestro correo primero, antes de abrir al público', 'Garantía de 7 días y cancelas cuando quieras']
              ).map(x => (
                <li key={x} className="flex gap-2"><span className="font-extrabold text-orange-300">✓</span><span>{x}</span></li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* FORMULARIO */}
      <section id="lista" className="px-4 pt-6">
        <div className="mx-auto max-w-xl rounded-3xl bg-white p-6 shadow-xl" style={{ border: `3px solid ${TEAL}` }}>
          <h2 className="text-xl font-extrabold tracking-tight" style={{ color: TEAL_DARK }}>
            {en ? 'Reserve your founding spot on the list' : 'Reserva tu lugar en la lista de fundadoras'}
          </h2>
          <p className="mt-1 mb-4 text-sm text-gray-600">
            {en ? 'Free. No card needed. We will email you first when we open in April 2027.'
                : 'Gratis. Sin tarjeta. Te escribimos primero cuando abramos en abril de 2027.'}
          </p>
          <WaitlistForm en={en} source={src} locale={locale} />
        </div>
      </section>

      {/* CÓMO FUNCIONA */}
      <section className="px-4 pt-10">
        <h2 className="text-center text-2xl font-extrabold text-[#0E4E85]">{en ? 'How it works' : 'Cómo funciona'}</h2>
        <div className="mx-auto mt-5 grid max-w-3xl gap-4 sm:grid-cols-3">
          {steps.map(([n, t, d], i) => (
            <div key={n} style={{ animationDelay: `${i * 90}ms`, border: `2px solid ${TEAL_LIGHT}`, boxShadow: '0 4px 18px rgba(14,124,134,.08)' }} className="allgo-pop allgo-tap rounded-[18px] bg-white p-5 text-center">
              <span className="mx-auto flex h-10 w-10 items-center justify-center rounded-full text-lg font-extrabold text-white" style={{ backgroundColor: TEAL }}>{n}</span>
              <p className="mt-3 font-bold" style={{ color: TEAL_DARK }}>{t}</p>
              <p className="mt-1 text-sm text-gray-600">{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* QUÉ INCLUIRÁ (mismas tarjetas de color del panel) */}
      <section className="px-4 pt-10">
        <h2 className="text-center text-2xl font-extrabold text-[#0E4E85]">{en ? 'What the app will include' : 'Qué incluirá la app'}</h2>
        <div className="mx-auto mt-5 grid max-w-3xl grid-cols-2 gap-4 sm:grid-cols-3">
          {tiles.map((c, i) => (
            <div key={c.t} style={{ animationDelay: `${i * 90}ms` }} className={`allgo-pop allgo-tap group ${c.bg} flex flex-col gap-2 rounded-2xl p-5 text-white shadow`}>
              <span className="allgo-float inline-block text-3xl transition-transform duration-200 group-hover:scale-110" style={{ animationDelay: `${i * 250}ms` }}>{c.icon}</span>
              <span className="text-sm font-semibold leading-tight">{c.t}</span>
              <span className="text-xs leading-tight opacity-85">{c.d}</span>
            </div>
          ))}
        </div>
      </section>

      {/* PARA QUIÉN ES (mismo bloque de las páginas de producto) */}
      <section className="mt-10 px-4 py-8" style={{ backgroundColor: TEAL_LIGHT }}>
        <div className="mx-auto max-w-2xl">
          <h2 className="text-center text-2xl font-extrabold tracking-tight" style={{ color: TEAL_DARK }}>{en ? 'Who it is for' : 'Para quién es'}</h2>
          <ul className="mt-4 space-y-2 text-base font-medium text-[#1F2A2E]">
            {(en
              ? ['Traveling with my service dog', 'Using a wheelchair or with reduced mobility', 'With sensory needs or invisible conditions', 'Organizing the trip of an older adult']
              : ['Viajo con mi perro de servicio', 'Uso silla de ruedas o tengo movilidad reducida', 'Tengo necesidades sensoriales o condiciones invisibles', 'Organizo el viaje de una persona mayor']
            ).map(x => (<li key={x} className="flex gap-2"><span>🐾</span><span>{x}</span></li>))}
          </ul>
          <p className="mt-4 text-sm text-[#5B686D]">{en ? 'We are not a travel agency: we do not sell flights or bookings.' : 'No somos una agencia de viajes: no vendemos vuelos ni reservas.'}</p>
        </div>
      </section>

      {/* PREGUNTAS */}
      <section className="px-4 pt-10">
        <h2 className="text-center text-2xl font-extrabold text-[#0E4E85]">{en ? 'Quick questions' : 'Preguntas rápidas'}</h2>
        <div className="mx-auto mt-5 max-w-2xl space-y-3">
          {faq.map(([q, a]) => (
            <details key={q} className="rounded-2xl bg-white p-4 shadow">
              <summary className="cursor-pointer font-bold text-[#0E4E85]">{q}</summary>
              <p className="mt-2 text-sm text-gray-700">{a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* CIERRE */}
      <section className="px-4 pt-10 pb-6">
        <div className="allgo-aurora relative mx-auto max-w-2xl overflow-hidden rounded-3xl p-8 text-center text-white shadow-xl">
          <div className="allgo-orb-2 pointer-events-none absolute -bottom-12 -left-6 h-44 w-44 rounded-full bg-cyan-400/25 blur-2xl" />
          <h2 className="relative text-2xl font-extrabold">{en ? 'Do not be left on the ground' : 'Que nadie se quede en tierra'}</h2>
          <p className="relative mt-2 text-white/85">
            {en ? `Founding price: $${FOUNDER_PRICE.monthly}/month or $${FOUNDER_PRICE.yearly}/year, only for the first ${FOUNDER_PRICE.seats}.`
                : `Precio de fundadora: $${FOUNDER_PRICE.monthly}/mes o $${FOUNDER_PRICE.yearly}/año, solo para las primeras ${FOUNDER_PRICE.seats}.`}
          </p>
          <a href="#lista" className="allgo-tap allgo-cta relative mt-5 inline-block rounded-full px-8 py-4 text-base font-extrabold" style={{ backgroundColor: BUY, color: BUY_TEXT, boxShadow: BUY_SHADOW }}>
            {en ? 'Join the waitlist →' : 'Quiero mi lugar en la lista →'}
          </a>
        </div>
      </section>

      <footer className="px-5 pb-12 text-center">
        <p className="mx-auto max-w-xl text-xs text-gray-600">
          {en
            ? 'Every policy is checked against the airline’s or authority’s official source, with its date. Ali is an AI and can make mistakes: confirm important details with the official source. AllGo Travel App is not affiliated with any government, airline or cruise line, and it is not medical, legal or veterinary advice.'
            : 'Cada política se revisa en la fuente oficial de la aerolínea o la autoridad, con su fecha. Ali es una IA y puede equivocarse: confirma lo importante con la fuente oficial. AllGo Travel App no pertenece a ningún gobierno, aerolínea ni naviera, y no es asesoría médica, legal ni veterinaria.'}
        </p>
        <div className="mt-2 flex justify-center"><LegalLinks en={en} /></div>
      </footer>
      <StickyJoinBar en={en} price={FOUNDER_PRICE.monthly} />
    </main>
  )
}
