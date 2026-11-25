import LegalPage from '@/components/LegalPage'
import { localizedMetadata } from '@/lib/seo'

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  return localizedMetadata(locale, '/terminos',
    { es: 'Términos y Condiciones | AllGo Travel App', en: 'Terms and Conditions | AllGo Travel App' },
    { es: 'Las reglas para usar AllGo Travel App: planes, cancelación, reembolsos, Alli y la tarjeta médica.', en: 'The rules for using AllGo Travel App: plans, cancellation, refunds, Alli and the medical card.' },
  )
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  return <LegalPage doc="terminos" locale={locale} />
}
