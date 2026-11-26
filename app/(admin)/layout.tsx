import Link from 'next/link'
import { redirect } from 'next/navigation'
import { supabaseServer } from '@/lib/supabase/server'
import { signOut } from '../login/actions'
const NAV = [['/', 'Pulpit'], ['/clients', 'Klienci'], ['/facilities', 'Obiekty'], ['/devices', 'Urządzenia'], ['/devices/qr', 'Kody QR']]
export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const sb = await supabaseServer()
  const { data: { user } } = await sb.auth.getUser()
  if (!user) redirect('/login')
  const { data: p } = await sb.from('profiles').select('role,full_name').eq('id', user.id).single()
  if (p?.role !== 'admin') redirect('/login?err=1')   // panele technika i klienta: kolejne etapy
  return <div className="flex min-h-screen flex-col md:flex-row">
    <aside className="flex shrink-0 flex-row gap-1 overflow-x-auto border-b border-slate-200 bg-white p-3 print:hidden md:w-56 md:flex-col md:border-b-0 md:border-r">
      <img src="/logo.png" alt="INSEKTO DDD" className="mb-0 h-9 w-auto self-start md:mb-4 md:h-12" />
      {NAV.map(([h, l]) => <Link key={h} href={h} className="whitespace-nowrap rounded-lg px-3 py-2 text-sm font-semibold text-slate-600 hover:bg-brand-50">{l}</Link>)}
      <form action={signOut} className="md:mt-auto"><div className="px-3 text-xs text-slate-500">{p.full_name ?? 'Administrator'}</div>
        <button className="px-3 py-2 text-sm font-semibold text-slate-600">Wyloguj</button></form>
    </aside>
    <main className="min-w-0 flex-1 p-4 md:p-6">{children}</main></div>
}
