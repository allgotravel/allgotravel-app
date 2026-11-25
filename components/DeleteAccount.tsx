'use client'

import { useState } from 'react'
import { createSupabaseBrowser } from '@/lib/supabase-browser'

// Botón «Borrar mi cuenta» (Perfil). Pide escribir BORRAR / DELETE para evitar toques por error.
export default function DeleteAccount({ en }: { en: boolean }) {
  const [open, setOpen] = useState(false)
  const [word, setWord] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const confirmWord = en ? 'DELETE' : 'BORRAR'

  async function handleDelete() {
    if (word.trim().toUpperCase() !== confirmWord) return
    setBusy(true)
    setError('')
    try {
      const res = await fetch('/api/account/delete', { method: 'POST' })
      if (!res.ok) throw new Error(String(res.status))
      await createSupabaseBrowser().auth.signOut().catch(() => {})
      window.location.href = `/${en ? 'en' : 'es'}`
    } catch {
      setError(en ? 'We could not delete your account. Write to hola@allgotravel.app and we will do it for you.' : 'No pudimos borrar tu cuenta. Escríbenos a hola@allgotravel.app y lo hacemos por ti.')
      setBusy(false)
    }
  }

  return (
    <section className="max-w-2xl mx-auto mt-10 rounded-2xl border-2 border-red-100 bg-white p-5">
      <h2 className="text-lg font-bold text-gray-900">{en ? 'Delete my account' : 'Borrar mi cuenta'}</h2>
      <p className="mt-1 text-sm text-gray-600">
        {en
          ? 'This deletes your account, your profile and health data, your vault documents and your conversations with Alli. It cannot be undone. It does not cancel your plan in Hotmart: cancel it there so you are not charged again.'
          : 'Se borran tu cuenta, tu perfil y tus datos de salud, los documentos de tu bóveda y tus conversaciones con Alli. No se puede deshacer. No cancela tu plan en Hotmart: cancélalo allí para que no se cobre de nuevo.'}
      </p>
      {!open ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="mt-4 min-h-[44px] rounded-xl border-2 border-red-300 px-5 text-sm font-semibold text-red-700 hover:bg-red-50"
        >
          {en ? 'Delete my account' : 'Borrar mi cuenta'}
        </button>
      ) : (
        <div className="mt-4 space-y-3">
          <label className="block text-sm text-gray-700">
            {en ? `To confirm, type ${confirmWord}:` : `Para confirmar, escribe ${confirmWord}:`}
            <input
              value={word}
              onChange={e => setWord(e.target.value)}
              autoCapitalize="characters"
              className="mt-1 w-full rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-400"
            />
          </label>
          {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={handleDelete}
              disabled={busy || word.trim().toUpperCase() !== confirmWord}
              className="min-h-[44px] rounded-xl bg-red-600 px-5 text-sm font-bold text-white hover:bg-red-700 disabled:opacity-40"
            >
              {busy ? '···' : (en ? 'Delete everything' : 'Borrar todo')}
            </button>
            <button
              type="button"
              onClick={() => { setOpen(false); setWord('') }}
              className="min-h-[44px] rounded-xl border border-gray-300 px-5 text-sm font-semibold text-gray-700 hover:bg-gray-50"
            >
              {en ? 'Cancel' : 'Cancelar'}
            </button>
          </div>
        </div>
      )}
    </section>
  )
}
