import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { supabaseServer } from '@/lib/supabase/server'
import { input, btn, card, fmtDate } from '@/lib/ui'
async function addFacility(fd: FormData) {
  'use server'
  const g = (k: string) => String(fd.get(k) ?? '').trim() || null
  const sb = await supabaseServer()
  const { error } = await sb.from('facilities').insert({ name: g('name'), client_id: g('client_id'), address: g('address'), facility_type: g('facility_type'),
    area_m2: g('area_m2') ? Number(g('area_m2')) : null, responsible_person: g('responsible_person'),
    inspection_frequency_days: Number(g('freq')), monitoring_start_date: g('start') ?? undefined })
  if (error) redirect('/facilities?err=' + encodeURIComponent(error.message))
  revalidatePath('/facilities'); redirect('/facilities')
}
export default async function Facilities({ searchParams }: { searchParams: Promise<{ err?: string }> }) {
  const { err } = await searchParams, sb = await supabaseServer()
  const [f, c] = await Promise.all([sb.from('facilities').select('*, clients(name), inspection_schedules(next_due)').eq('archived', false).order('name'), sb.from('clients').select('id,name').order('name')])
  return <><h1 className="mb-4 text-2xl font-extrabold">Obiekty</h1>
    {err && <p className="mb-3 rounded-lg bg-red-50 p-3 text-sm text-red-700">{err}</p>}
    <details className={card + ' mb-4'}><summary className="cursor-pointer font-bold text-brand">Dodaj obiekt</summary>
      <form action={addFacility} className="mt-3 grid gap-3 md:grid-cols-3">
        <input name="name" required placeholder="Nazwa obiektu" className={input} />
        <select name="client_id" required className={input}><option value="">Klient…</option>{(c.data ?? []).map((x: any) => <option key={x.id} value={x.id}>{x.name}</option>)}</select>
        <input name="address" placeholder="Adres" className={input} /><input name="facility_type" placeholder="Typ obiektu" className={input} />
        <input name="area_m2" type="number" step="0.01" min="0" placeholder="Powierzchnia (m²)" className={input} /><input name="responsible_person" placeholder="Osoba odpowiedzialna" className={input} />
        <select name="freq" className={input} defaultValue="30">{[7, 14, 30, 60].map(d => <option key={d} value={d}>Kontrola co {d} dni</option>)}</select>
        <input name="start" type="date" className={input} />
        <button className={btn}>Zapisz obiekt</button></form></details>
    <div className={card + ' overflow-x-auto'}><table className="w-full text-sm"><thead className="text-left text-slate-500"><tr><th>Obiekt</th><th>Klient</th><th>Typ</th><th>m²</th><th>Częstotliwość</th><th>Następna kontrola</th></tr></thead><tbody>
      {(f.data ?? []).map((x: any) => <tr key={x.id} className="border-t"><td className="py-2 font-semibold">{x.name}<div className="text-xs font-normal text-slate-500">{x.address}</div></td><td>{x.clients?.name}</td><td>{x.facility_type}</td><td>{x.area_m2}</td><td>co {x.inspection_frequency_days} dni</td><td>{fmtDate(x.inspection_schedules?.next_due)}</td></tr>)}</tbody></table></div></>
}
