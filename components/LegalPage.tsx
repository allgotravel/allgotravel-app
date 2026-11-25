import { LEGAL, LEGAL_UPDATED, type LegalDoc } from '@/lib/legal'

// Página de Términos o Privacidad (texto en lib/legal.ts). Sin píxel de publicidad (no está en
// la lista de páginas de marketing de lib/metaPixel.ts ni en las cabeceras de next.config.ts).
export default function LegalPage({ doc, locale }: { doc: keyof typeof LEGAL; locale: string }) {
  const en = locale === 'en'
  const d: LegalDoc = LEGAL[doc][en ? 'en' : 'es']
  const other = doc === 'terminos' ? 'privacidad' : 'terminos'
  return (
    <main className="min-h-screen bg-[#f5f8f8] px-4 py-10 text-[#16292b]">
      <article className="mx-auto max-w-2xl rounded-2xl bg-white p-6 shadow-sm sm:p-10">
        <p className="text-sm">
          <a href={`/${locale}`} className="text-blue-700 underline">AllGo Travel App</a>
          {' · '}
          <a href={`/${en ? 'es' : 'en'}/${doc}`} className="text-blue-700 underline">{en ? 'Español' : 'English'}</a>
        </p>
        <h1 className="mt-4 text-2xl font-extrabold text-[#1B6FB5] sm:text-3xl">{d.title}</h1>
        <p className="mt-2 text-sm text-gray-500">{en ? 'Effective date' : 'Vigente desde'}: {LEGAL_UPDATED[en ? 'en' : 'es']}</p>
        {d.intro.map((p, i) => (
          <p key={i} className="mt-4 leading-relaxed">{p}</p>
        ))}
        {d.sections.map((s) => (
          <section key={s.h} className="mt-8">
            <h2 className="text-lg font-bold text-[#0E4E85]">{s.h}</h2>
            {s.p?.map((p, i) => (
              <p key={i} className="mt-2 leading-relaxed">{p}</p>
            ))}
            {s.ul && (
              <ul className="mt-2 list-disc space-y-1.5 pl-5 leading-relaxed">
                {s.ul.map((li, i) => <li key={i}>{li}</li>)}
              </ul>
            )}
          </section>
        ))}
        <p className="mt-10 text-sm">
          <a href={`/${locale}/${other}`} className="font-semibold text-blue-700 underline">
            {other === 'privacidad' ? (en ? 'Read the Privacy Policy →' : 'Leer la Política de Privacidad →') : (en ? 'Read the Terms and Conditions →' : 'Leer los Términos y Condiciones →')}
          </a>
        </p>
      </article>
    </main>
  )
}
