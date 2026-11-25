import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import { getSessionUser, checkRateLimit } from '@/lib/apiGuard'
import { hasPaidAccess } from '@/lib/access'

// Voz de Alli: Google Cloud Text-to-Speech, Chirp 3 HD "Aoede" (elegida por Yadi el 23-oct-2026).
// La clave va SOLO en Vercel (GOOGLE_TTS_API_KEY), nunca en el código. Sin clave, el app muestra
// Alli solo en texto (no se usa la voz robótica del navegador).
const VOICES = {
  es: { languageCode: 'es-US', name: 'es-US-Chirp3-HD-Aoede' },
  en: { languageCode: 'en-US', name: 'en-US-Chirp3-HD-Aoede' },
} as const

// Para no gastar de más: texto máximo por lectura y lecturas por hora por persona.
const MAX_CHARS = 1500
const PER_HOUR = 40

function apiKey(): string | undefined {
  const k = process.env.GOOGLE_TTS_API_KEY
  return k && k.trim() ? k.trim() : undefined
}

// GET: ¿hay voz? El chat lo consulta para mostrar o no el botón «Escuchar».
export async function GET() {
  return NextResponse.json({ enabled: Boolean(apiKey()) })
}

// Texto apto para leer en voz alta: sin formato, enlaces ni emojis; «Alli» se dice «Ali».
function speakable(text: string): string {
  return text
    .replace(/\*\*(.*?)\*\*/g, '$1')
    .replace(/\*(.*?)\*/g, '$1')
    .replace(/#{1,3} /g, '')
    .replace(/^\s*[-*] /gm, '')
    .replace(/https?:\/\/\S+/g, '')
    .replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}\u{200D}]/gu, '')
    .replace(/(?<![\p{L}\p{N}])alli(?![\p{L}\p{N}])/giu, 'Ali')
    .replace(/\s+\n/g, '\n')
    .trim()
    .slice(0, MAX_CHARS)
}

export async function POST(req: NextRequest) {
  const key = apiKey()
  if (!key) return NextResponse.json({ error: 'tts_unavailable' }, { status: 503 })

  const user = await getSessionUser()
  if (!user) return NextResponse.json({ error: 'auth_required' }, { status: 401 })

  // Igual que Alli: la voz es parte del plan. En desarrollo no se bloquea.
  if (process.env.NODE_ENV !== 'development') {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL
    const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY
    if (url && serviceKey) {
      const { data } = await createClient(url, serviceKey)
        .from('profiles')
        .select('subscription_status, subscription_expires_at')
        .eq('id', user.id)
        .maybeSingle()
      if (!hasPaidAccess(data) && process.env.ALLI_FREE_ACCESS !== 'true') {
        return NextResponse.json({ error: 'membership_required' }, { status: 403 })
      }
    }
  }

  if (!(await checkRateLimit(user.id, 'tts', PER_HOUR, 60 * 60 * 1000))) {
    return NextResponse.json({ error: 'rate_limited' }, { status: 429 })
  }

  let body: { text?: unknown; locale?: unknown }
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'bad_request' }, { status: 400 })
  }
  const text = typeof body.text === 'string' ? speakable(body.text) : ''
  if (!text) return NextResponse.json({ error: 'text_required' }, { status: 400 })
  const voice = body.locale === 'en' ? VOICES.en : VOICES.es

  try {
    const r = await fetch(`https://texttospeech.googleapis.com/v1/text:synthesize?key=${encodeURIComponent(key)}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        input: { text },
        voice,
        audioConfig: { audioEncoding: 'MP3' },
      }),
    })
    if (!r.ok) {
      console.error('[tts] Google respondió', r.status)
      return NextResponse.json({ error: 'tts_failed' }, { status: 502 })
    }
    const json = (await r.json()) as { audioContent?: string }
    if (!json.audioContent) return NextResponse.json({ error: 'tts_failed' }, { status: 502 })
    const audio = Buffer.from(json.audioContent, 'base64')
    return new NextResponse(audio, {
      status: 200,
      headers: { 'Content-Type': 'audio/mpeg', 'Cache-Control': 'private, no-store' },
    })
  } catch (e) {
    console.error('[tts]', String(e).slice(0, 120))
    return NextResponse.json({ error: 'tts_failed' }, { status: 502 })
  }
}
