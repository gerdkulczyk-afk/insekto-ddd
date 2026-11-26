import { signIn } from './actions'
import { input, btn } from '@/lib/ui'
import { envOk } from '@/lib/env'
export default async function Login({ searchParams }: { searchParams: Promise<{ err?: string }> }) {
  const { err } = await searchParams
  return <main className="mx-auto mt-24 max-w-sm rounded-xl border border-slate-200 bg-white p-6">
    <img src="/logo.png" alt="INSEKTO DDD" className="mb-6 h-12" />
    {!envOk ? <p className="rounded-lg bg-amber-50 p-3 text-sm text-amber-800">Brak konfiguracji Supabase. Uzupełnij zmienne środowiskowe w Vercel i zrób Redeploy. Diagnostyka: /api/health</p> :
    <form action={signIn} className="space-y-3">
      <input name="email" type="email" required placeholder="E-mail" className={input} />
      <input name="password" type="password" required placeholder="Hasło" className={input} />
      {err === '1' && <p className="text-sm text-red-600">Nieprawidłowy e-mail lub hasło albo konto nie ma roli administratora.</p>}
      {err === '2' && <p className="text-sm text-red-600">Nie można połączyć się z bazą. Sprawdź /api/health.</p>}
      <button className={btn + ' w-full'}>Zaloguj się</button>
    </form>}</main>
}
