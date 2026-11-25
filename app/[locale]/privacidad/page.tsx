import LegalPage from '@/components/LegalPage'
import { localizedMetadata } from '@/lib/seo'

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  return localizedMetadata(locale, '/privacidad',
    { es: 'Política de Privacidad | AllGo Travel App', en: 'Privacy Policy | AllGo Travel App' },
    { es: 'Qué datos guarda AllGo Travel App, para qué, con quién se comparten y cómo borrar tu cuenta.', en: 'What data AllGo Travel App keeps, why, who it is shared with and how to delete your account.' },
  )
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  return <LegalPage doc="privacidad" locale={locale} />
}
