import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { supabaseServer } from '@/lib/supabase/server'
import StatusTag from '@/components/StatusTag'
import { input, btn, card, fmtDate } from '@/lib/ui'
async function addDevice(fd: FormData) {
  'use server'
  const g = (k: string) => String(fd.get(k) ?? '').trim() || null
  const sb = await supabaseServer()
  const { error } = await sb.from('devices').insert({ facility_id: g('facility_id'), device_type_id: Number(g('type')), code: g('code'), zone: g('zone') })
  if (error) redirect('/devices?err=' + encodeURIComponent(error.code === '23505' ? 'Taki numer urządzenia już istnieje na tym obiekcie.' : error.message))
  revalidatePath('/devices'); redirect('/devices')
}
export default async function Devices({ searchParams }: { searchParams: Promise<{ err?: string }> }) {
  const { err } = await searchParams, sb = await supabaseServer()
  const [d, f, t] = await Promise.all([sb.from('devices').select('*, facilities(name), device_types(name)').order('code'),
    sb.from('facilities').select('id,name').eq('archived', false).order('name'), sb.from('device_types').select('id,name').order('id')])
  return <><h1 className="mb-4 text-2xl font-extrabold">Urządzenia</h1>
    {err && <p className="mb-3 rounded-lg bg-red-50 p-3 text-sm text-red-700">{err}</p>}
    <details className={card + ' mb-4'}><summary className="cursor-pointer font-bold text-brand">Dodaj urządzenie</summary>
      <form action={addDevice} className="mt-3 grid gap-3 md:grid-cols-4">
        <select name="facility_id" required className={input}><option value="">Obiekt…</option>{(f.data ?? []).map((x: any) => <option key={x.id} value={x.id}>{x.name}</option>)}</select>
        <select name="type" required className={input}>{(t.data ?? []).map((x: any) => <option key={x.id} value={x.id}>{x.name}</option>)}</select>
        <input name="code" required placeholder="Numer, np. D-001" className={input} /><input name="zone" placeholder="Strefa" className={input} />
        <button className={btn + ' md:col-span-4'}>Zapisz urządzenie</button></form>
      <p className="mt-2 text-xs text-slate-500">Kod QR powstaje automatycznie. Pozycję na planie ustawisz na mapie obiektu (kolejny etap).</p></details>
    <div className={card + ' overflow-x-auto'}><table className="w-full text-sm"><thead className="text-left text-slate-500"><tr><th>Nr</th><th>Rodzaj</th><th>Obiekt</th><th>Strefa</th><th>Status</th><th>Ostatnia kontrola</th></tr></thead><tbody>
      {(d.data ?? []).map((x: any) => <tr key={x.id} className="border-t"><td className="py-2 font-bold">{x.code}</td><td>{x.device_types?.name}</td><td>{x.facilities?.name}</td><td>{x.zone}</td><td><StatusTag s={x.current_status} /></td><td>{fmtDate(x.last_inspected_at)}</td></tr>)}</tbody></table></div></>
}
