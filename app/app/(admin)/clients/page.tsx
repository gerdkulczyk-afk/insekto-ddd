import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { supabaseServer } from '@/lib/supabase/server'
import { input, btn, card } from '@/lib/ui'
async function addClient(fd: FormData) {
  'use server'
  const g = (k: string) => String(fd.get(k) ?? '').trim() || null
  const sb = await supabaseServer()
  const { error } = await sb.from('clients').insert({ name: g('name'), nip: g('nip'), address: g('address'), contact_name: g('contact_name'), phone: g('phone'), email: g('email') })
  if (error) redirect('/clients?err=' + encodeURIComponent(error.message))
  revalidatePath('/clients'); redirect('/clients')
}
export default async function Clients({ searchParams }: { searchParams: Promise<{ err?: string }> }) {
  const { err } = await searchParams, sb = await supabaseServer()
  const { data } = await sb.from('clients').select('*, facilities(count)').order('name')
  return <><h1 className="mb-4 text-2xl font-extrabold">Klienci</h1>
    {err && <p className="mb-3 rounded-lg bg-red-50 p-3 text-sm text-red-700">{err}</p>}
    <details className={card + ' mb-4'}><summary className="cursor-pointer font-bold text-brand">Dodaj klienta</summary>
      <form action={addClient} className="mt-3 grid gap-3 md:grid-cols-3">
        <input name="name" required placeholder="Nazwa firmy" className={input} /><input name="nip" placeholder="NIP (10 cyfr)" className={input} />
        <input name="address" placeholder="Adres siedziby" className={input} /><input name="contact_name" placeholder="Osoba kontaktowa" className={input} />
        <input name="phone" placeholder="Telefon" className={input} /><input name="email" type="email" placeholder="E-mail" className={input} />
        <button className={btn + ' md:col-span-3'}>Zapisz klienta</button></form></details>
    <div className={card + ' overflow-x-auto'}><table className="w-full text-sm"><thead className="text-left text-slate-500"><tr><th>Nazwa</th><th>NIP</th><th>Kontakt</th><th>Telefon</th><th>E-mail</th><th>Obiekty</th><th>Status</th></tr></thead><tbody>
      {(data ?? []).map((c: any) => <tr key={c.id} className="border-t"><td className="py-2 font-semibold">{c.name}</td><td>{c.nip}</td><td>{c.contact_name}</td><td>{c.phone}</td><td>{c.email}</td><td>{c.facilities?.[0]?.count ?? 0}</td><td>{c.status}</td></tr>)}</tbody></table></div></>
}
