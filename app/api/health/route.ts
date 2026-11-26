import { NextResponse } from 'next/server'
// Diagnostyka wdrożenia: pokazuje tylko tak/nie, nigdy wartości kluczy.
export async function GET() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL ?? ''
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? ''
  let supabase = 'nie sprawdzono'
  if (url && key) {
    try {
      const r = await fetch(`${url.replace(/\/$/, '')}/auth/v1/settings`, { headers: { apikey: key } })
      supabase = r.ok ? 'połączenie OK' : `błąd ${r.status} (zły adres lub klucz)`
    } catch { supabase = 'brak połączenia (zły adres projektu?)' }
  }
  return NextResponse.json({
    NEXT_PUBLIC_SUPABASE_URL: url ? (/^https:\/\/[a-z0-9-]+\.supabase\.co\/?$/.test(url) ? 'ustawiony, format OK' : 'ustawiony, ale format nietypowy') : 'BRAK',
    NEXT_PUBLIC_SUPABASE_ANON_KEY: key ? 'ustawiony' : 'BRAK',
    NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL ? 'ustawiony' : 'BRAK',
    supabase,
  })
}
