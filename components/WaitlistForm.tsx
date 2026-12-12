'use client'

import { useState } from 'react'

const BUY = '#F5A628'

// Formulario de la lista de espera. `source` viene de ?src= (ali, app, ig...) para saber de dónde llegó cada persona.
export default function WaitlistForm({ en, source, locale }: { en: boolean; source: string; locale: string }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [consent, setConsent] = useState(false)
  const [website, setWebsite] = useState('') // campo trampa
  const [state, setState] = useState<'idle' | 'sending' | 'done' | 'error'>('idle')
  const [msg, setMsg] = useState('')

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    setState('sending')
    setMsg('')
    try {
      const r = await fetch('/api/lista-espera', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, consent, source, locale, website }),
      })
      if (r.ok) { setState('done'); return }
      const d = await r.json().catch(() => ({}))
      setMsg(
        d.error === 'email' ? (en ? 'Check your email address.' : 'Revisa tu correo, parece que le falta algo.')
        : d.error === 'consent' ? (en ? 'Please check the box to join.' : 'Marca la casilla para apuntarte.')
        : d.error === 'rate' ? (en ? 'Too many tries. Wait a few minutes.' : 'Muchos intentos. Espera unos minutos.')
        : (en ? 'We could not save it. Try again in a moment.' : 'No pudimos guardarlo. Intenta de nuevo en un momento.'))
      setState('error')
    } catch {
      setMsg(en ? 'No connection. Try again.' : 'Sin conexión. Intenta de nuevo.')
      setState('error')
    }
  }

  if (state === 'done') {
    return (
      <div className="text-center py-4" role="status">
        <p className="text-xl font-extrabold text-[#0d9488]">{en ? 'You are on the list!' : '¡Listo, ya estás en la lista!'}</p>
        <p className="mt-2 text-sm text-gray-600">
          {en ? 'We will email you first, before the app opens to founding members in April 2027.'
              : 'Te escribiremos primero, antes de que la app abra a fundadoras en abril de 2027.'}
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={submit} noValidate>
      <label className="sr-only" htmlFor="wl-name">{en ? 'Your first name' : 'Tu nombre'}</label>
      <input id="wl-name" type="text" value={name} onChange={e => setName(e.target.value)} autoComplete="given-name"
        placeholder={en ? 'Your first name' : 'Tu nombre'}
        className="mb-3 w-full rounded-xl border-2 border-gray-200 bg-gray-50 px-4 py-3.5 text-base outline-none focus:border-orange-500 focus:bg-white" />
      <label className="sr-only" htmlFor="wl-email">{en ? 'Your email' : 'Tu correo'}</label>
      <input id="wl-email" type="email" required value={email} onChange={e => setEmail(e.target.value)} autoComplete="email"
        placeholder={en ? 'Your email' : 'Tu correo'}
        className="mb-3 w-full rounded-xl border-2 border-gray-200 bg-gray-50 px-4 py-3.5 text-base outline-none focus:border-orange-500 focus:bg-white" />
      {/* Campo trampa para robots */}
      <div aria-hidden="true" style={{ position: 'absolute', left: '-9999px', height: 0, overflow: 'hidden' }}>
        <input type="text" tabIndex={-1} autoComplete="off" value={website} onChange={e => setWebsite(e.target.value)} name="website" />
      </div>
      <label className="flex items-start gap-2 text-xs text-gray-600">
        <input type="checkbox" checked={consent} onChange={e => setConsent(e.target.checked)} className="mt-0.5 h-4 w-4" />
        <span>
          {en ? 'I agree to receive emails from AllGo Travel App about the launch. I can unsubscribe anytime. '
              : 'Acepto recibir correos de AllGo Travel App sobre el lanzamiento. Puedo darme de baja cuando quiera. '}
          <a href={`/${locale}/privacidad`} className="underline">{en ? 'Privacy' : 'Privacidad'}</a>
        </span>
      </label>
      {msg && <p className="mt-3 text-sm font-semibold text-red-600" role="alert">{msg}</p>}
      <button type="submit" disabled={state === 'sending'}
        className="allgo-tap allgo-cta mt-4 block w-full rounded-full py-4 text-center text-lg font-extrabold disabled:opacity-60"
        style={{ backgroundColor: BUY, color: '#3a2400', boxShadow: '0 6px 20px rgba(245,166,40,.4)' }}>
        {state === 'sending' ? (en ? 'Sending…' : 'Enviando…') : (en ? 'Join the waitlist' : 'Quiero entrar a la lista')}
      </button>
    </form>
  )
}
