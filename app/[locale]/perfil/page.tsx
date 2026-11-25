import { redirect } from 'next/navigation'
import { useTranslations } from 'next-intl'
import { createSupabaseServer } from '@/lib/supabase-server'
import ProfileForm from '@/components/profile/ProfileForm'
import LanguageSwitcher from '@/components/LanguageSwitcher'
import { Link } from '@/i18n/navigation'
import { Profile } from '@/types/profile'
import DeleteAccount from '@/components/DeleteAccount'
import LegalLinks from '@/components/LegalLinks'
import { getLocale } from 'next-intl/server'

function ProfileHeader() {
  const t = useTranslations('profile')
  const tP = useTranslations('planner')
  const tD = useTranslations('destinations')
  const tDash = useTranslations('dashboard')
  return (
    <div className="max-w-2xl mx-auto mb-8 space-y-4">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-bold text-blue-700">{t('title')}</h1>
          <p className="text-gray-500 mt-1">{t('subtitle')}</p>
        </div>
        <LanguageSwitcher />
      </div>
      <div className="flex flex-wrap gap-3">
        <Link
          href="/planificador"
          className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition"
        >
          ✈️ {tP('plannerLink')}
        </Link>
        <Link
          href="/destinos"
          className="inline-flex items-center gap-2 bg-white hover:bg-blue-50 text-blue-700 border-2 border-blue-600 text-sm font-semibold px-5 py-2.5 rounded-xl transition"
        >
          🗺️ {tD('destinationsLink')}
        </Link>
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-2 bg-[#1B6FB5] hover:bg-blue-700 text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition"
        >
          🏠 {tDash('link')}
        </Link>
      </div>
    </div>
  )
}

export default async function PerfilPage() {
  const supabase = await createSupabaseServer()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')
  const en = (await getLocale()) === 'en'

  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single()

  const safeProfile: Profile = {
    id: user.id,
    email: user.email ?? '',
    full_name: profile?.full_name ?? '',
    avatar_url: profile?.avatar_url ?? null,
    disability_types: profile?.disability_types ?? [],
    chronic_conditions: profile?.chronic_conditions ?? null,
    invisible_needs: profile?.invisible_needs ?? null,
    allergies: profile?.allergies ?? null,
    medications: profile?.medications ?? [],
    timezone: profile?.timezone ?? 'America/Mexico_City',
    is_group_profile: profile?.is_group_profile ?? false,
    group_members: profile?.group_members ?? [],
    preferred_language: profile?.preferred_language ?? 'es',
    blood_type: profile?.blood_type ?? null,
    emergency_contact_name: profile?.emergency_contact_name ?? null,
    emergency_contact_phone: profile?.emergency_contact_phone ?? null,
    doctor_name: profile?.doctor_name ?? null,
    doctor_phone: profile?.doctor_phone ?? null,
    insurance_name: profile?.insurance_name ?? null,
    insurance_policy: profile?.insurance_policy ?? null,
    insurance_phone: profile?.insurance_phone ?? null,
    organ_donor: profile?.organ_donor ?? null,
    primary_language: profile?.primary_language ?? null,
    weight: profile?.weight ?? null,
    allergy_severity: profile?.allergy_severity ?? null,
    medical_devices: profile?.medical_devices ?? null,
    emergency_contact2_name: profile?.emergency_contact2_name ?? null,
    emergency_contact2_phone: profile?.emergency_contact2_phone ?? null,
    emergency_contact3_name: profile?.emergency_contact3_name ?? null,
    emergency_contact3_phone: profile?.emergency_contact3_phone ?? null,
    known_traveler_number: profile?.known_traveler_number ?? null,
    service_dog: profile?.service_dog ?? null,
    created_at: profile?.created_at ?? new Date().toISOString(),
    updated_at: profile?.updated_at ?? new Date().toISOString(),
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 py-10 px-4">
      <ProfileHeader />
      <ProfileForm profile={safeProfile} />
      <DeleteAccount en={en} />
      <LegalLinks en={en} className="max-w-2xl mx-auto mt-6 text-center" />
    </main>
  )
}
