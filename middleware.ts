import { createServerClient, type CookieOptions } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'
type CookieToSet = { name: string; value: string; options: CookieOptions }
export async function middleware(req: NextRequest) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL, key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  const p = req.nextUrl.pathname
  if (!url || !key || p.startsWith('/api/health')) return NextResponse.next()   // bez konfiguracji strona pokaże komunikat zamiast awarii
  let res = NextResponse.next({ request: req })
  try {
    const s = createServerClient(url, key, {
      cookies: {
        getAll: () => req.cookies.getAll(),
        setAll: (list: CookieToSet[]) => {
          list.forEach(({ name, value }) => req.cookies.set(name, value))
          res = NextResponse.next({ request: req })
          list.forEach(({ name, value, options }) => res.cookies.set(name, value, options))
        },
      },
    })
    const { data: { user } } = await s.auth.getUser()
    if (!user && !p.startsWith('/login')) return NextResponse.redirect(new URL('/login', req.url))
  } catch {
    if (!p.startsWith('/login')) return NextResponse.redirect(new URL('/login?err=2', req.url))
  }
  return res
}
export const config = { runtime: 'nodejs', matcher: ['/((?!_next/static|_next/image|favicon.ico|.*\\.(?:png|svg|jpg)$).*)'] }
