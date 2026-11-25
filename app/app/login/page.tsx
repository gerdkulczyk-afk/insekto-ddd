import { signIn } from './actions'
import { input, btn } from '@/lib/ui'
export default async function Login({ searchParams }: { searchParams: Promise<{ err?: string }> }) {
  const { err } = await searchParams
  return <main className="mx-auto mt-24 max-w-sm rounded-xl border border-slate-200 bg-white p-6">
    <img src="/logo.png" alt="INSEKTO DDD" className="mb-6 h-12" />
    <form action={signIn} className="space-y-3">
      <input name="email" type="email" required placeholder="E-mail" className={input} />
      <input name="password" type="password" required placeholder="Hasło" className={input} />
      {err && <p className="text-sm text-red-600">Nieprawidłowy e-mail lub hasło.</p>}
      <button className={btn + ' w-full'}>Zaloguj się</button>
    </form></main>
}
