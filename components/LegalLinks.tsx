// Enlaces a Términos y Privacidad. Sin hooks: sirve en componentes de servidor y de cliente.
export default function LegalLinks({ en, className = '' }: { en: boolean; className?: string }) {
  const l = en ? 'en' : 'es'
  return (
    <p className={`text-xs text-gray-500 ${className}`}>
      <a href={`/${l}/terminos`} className="underline hover:text-blue-700">{en ? 'Terms' : 'Términos'}</a>
      {' · '}
      <a href={`/${l}/privacidad`} className="underline hover:text-blue-700">{en ? 'Privacy' : 'Privacidad'}</a>
      {' · '}
      <a href="mailto:hola@allgotravel.app" className="underline hover:text-blue-700">hola@allgotravel.app</a>
    </p>
  )
}
