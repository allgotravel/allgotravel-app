'use client'
import { useState } from 'react'
import { useLocale, useTranslations } from 'next-intl'
import { useRouter, Link } from '@/i18n/navigation'
import { createSupabaseBrowser } from '@/lib/supabase-browser'
import LanguageSwitcher from '@/components/LanguageSwitcher'
import { LEGAL_VERSION } from '@/lib/legalVersion'

export default function RegisterPage() {
  const t = useTranslations('register')
  const router = useRouter()
  const supabase = createSupabaseBrowser()
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [acceptTerms, setAcceptTerms] = useState(false)
  const [acceptHealth, setAcceptHealth] = useState(false)
  const locale = useLocale()
  const en = locale === 'en'

  async function handleRegister(e: React.FormEvent) {
    e.preventDefault()
    if (!acceptTerms || !acceptHealth) {
      setError(en ? 'Please check both boxes to create your account.' : 'Marca las dos casillas para crear tu cuenta.')
      return
    }
    setLoading(true)
    setError('')
    const acceptedAt = new Date().toISOString()
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName,
          // Prueba de aceptación (fecha y versión de los textos legales).
          terms_accepted_at: acceptedAt,
          terms_version: LEGAL_VERSION,
          health_consent_at: acceptedAt,
        },
      },
    })
    if (error) {
      setError(error.message)
      setLoading(false)
    } else {
      router.push('/onboarding')
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-blue-100 p-4">
      <div className="absolute top-4 right-4">
        <LanguageSwitcher />
      </div>
      <div className="bg-white rounded-2xl shadow-lg p-8 w-full max-w-md">
        <h1 className="text-2xl font-bold text-blue-700 mb-2">{t('title')}</h1>
        <p className="text-gray-500 mb-6 text-sm">{t('subtitle')}</p>

        <form onSubmit={handleRegister} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">{t('fullName')}</label>
            <input
              type="text"
              required
              value={fullName}
              onChange={e => setFullName(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">{t('email')}</label>
            <input
              type="email"
              required
              value={email}
              onChange={e => setEmail(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">{t('password')}</label>
            <input
              type="password"
              required
              minLength={8}
              value={password}
              onChange={e => setPassword(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <label className="flex items-start gap-3 text-sm text-gray-700">
            <input
              type="checkbox"
              required
              checked={acceptTerms}
              onChange={e => setAcceptTerms(e.target.checked)}
              className="mt-0.5 h-5 w-5 shrink-0 accent-blue-600"
            />
            <span>
              {en ? 'I am 18 or older and I accept the ' : 'Tengo 18 años o más y acepto los '}
              <a href={`/${locale}/terminos`} target="_blank" rel="noopener" className="text-blue-600 underline">{en ? 'Terms' : 'Términos'}</a>
              {en ? ' and the ' : ' y la '}
              <a href={`/${locale}/privacidad`} target="_blank" rel="noopener" className="text-blue-600 underline">{en ? 'Privacy Policy' : 'Privacidad'}</a>
              {en ? ' of AllGo Travel App.' : ' de AllGo Travel App.'}
            </span>
          </label>
          <label className="flex items-start gap-3 text-sm text-gray-700">
            <input
              type="checkbox"
              required
              checked={acceptHealth}
              onChange={e => setAcceptHealth(e.target.checked)}
              className="mt-0.5 h-5 w-5 shrink-0 accent-blue-600"
            />
            <span>
              {en
                ? 'I agree that AllGo Travel App stores the health data I choose to enter, only for my medical card, my reminders and my profile. It is never sold or used for ads.'
                : 'Acepto que AllGo Travel App guarde los datos de salud que yo decida cargar, solo para mi tarjeta médica, mis recordatorios y mi perfil. Nunca se venden ni se usan para publicidad.'}
            </span>
          </label>
          {error && <p className="text-red-500 text-sm">{error}</p>}
          <button
            type="submit"
            disabled={loading || !acceptTerms || !acceptHealth}
            className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-2 rounded-lg transition disabled:opacity-50"
          >
            {loading ? t('loading') : t('submit')}
          </button>
        </form>

        <p className="mt-4 text-center text-sm text-gray-500">
          {t('hasAccount')}{' '}
          <Link href="/login" className="text-blue-600 font-medium hover:underline">
            {t('login')}
          </Link>
        </p>
      </div>
    </main>
  )
}
