import { supabaseServer } from '@/lib/supabase/server'
import { card, fmtDate } from '@/lib/ui'
export default async function Dashboard() {
  const sb = await supabaseServer(), h = { count: 'exact' as const, head: true }
  const m = new Date(); m.setDate(1); m.setHours(0, 0, 0, 0)
  const [cl, fa, de, ac, iv, mo, rec] = await Promise.all([
    sb.from('clients').select('*', h), sb.from('facilities').select('*', h).eq('archived', false), sb.from('devices').select('*', h),
    sb.from('devices').select('*', h).in('current_status', ['aktywnosc', 'pilna_interwencja']),
    sb.from('devices').select('*', h).in('current_status', ['pilna_interwencja', 'wymaga_naprawy', 'uszkodzone']),
    sb.from('inspections').select('*', h).gte('inspected_at', m.toISOString()),
    sb.from('inspections').select('id,inspected_at,facilities(name),profiles!technician_id(full_name)').order('inspected_at', { ascending: false }).limit(8)])
  const K: [string, number | null][] = [['Klienci', cl.count], ['Obiekty', fa.count], ['Urządzenia', de.count], ['Kontrole w tym miesiącu', mo.count],
    ['Urządzenia z aktywnością', ac.count], ['Wymagają interwencji', iv.count]]
  return <><h1 className="mb-4 text-2xl font-extrabold">Pulpit administratora</h1>
    <div className="mb-4 grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">{K.map(([l, v]) => <div key={l} className={card}><b className="text-3xl">{v ?? 0}</b><div className="text-sm text-slate-500">{l}</div></div>)}</div>
    <div className={card}><h2 className="mb-2 font-bold">Ostatnie kontrole</h2><table className="w-full text-sm"><tbody>
      {(rec.data ?? []).map((r: any) => <tr key={r.id} className="border-t"><td className="py-2">{fmtDate(r.inspected_at)}</td><td>{r.facilities?.name}</td><td>{r.profiles?.full_name}</td></tr>)}
      {!rec.data?.length && <tr><td className="py-2 text-slate-500">Brak kontroli.</td></tr>}</tbody></table></div></>
}
