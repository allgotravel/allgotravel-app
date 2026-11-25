import { NextResponse } from 'next/server'
import { getSessionUser } from '@/lib/apiGuard'
import { getSupabaseAdmin } from '@/lib/supabase-admin'

// Borrar mi cuenta: borra los archivos de la bóveda y la cuenta. Al borrar la cuenta, la base borra
// en cascada el perfil (datos de salud), documentos, conversaciones con Alli, registro de medicinas,
// membresía y registros de uso. El usuario SIEMPRE sale de la sesión, nunca del body.
// No cancela el plan en Hotmart (eso lo hace la persona en Hotmart).
export async function POST() {
  const user = await getSessionUser()
  if (!user) return NextResponse.json({ error: 'auth_required' }, { status: 401 })

  let admin
  try {
    admin = getSupabaseAdmin()
  } catch {
    return NextResponse.json({ error: 'not_configured' }, { status: 500 })
  }

  // 1) Archivos de la bóveda: vault/<userId>/...
  try {
    for (let i = 0; i < 20; i++) {
      const { data: files, error } = await admin.storage.from('vault').list(user.id, { limit: 100 })
      if (error || !files || files.length === 0) break
      const paths = files.map(f => `${user.id}/${f.name}`)
      const { error: rmErr } = await admin.storage.from('vault').remove(paths)
      if (rmErr) break
    }
  } catch (e) {
    console.error('[account/delete] vault', String(e).slice(0, 120))
  }

  // 2) La cuenta (y en cascada todo lo demás).
  const { error } = await admin.auth.admin.deleteUser(user.id)
  if (error) {
    console.error('[account/delete] user', error.message)
    return NextResponse.json({ error: 'delete_failed' }, { status: 500 })
  }
  return NextResponse.json({ deleted: true })
}
