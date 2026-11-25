import QRCode from 'qrcode'
import { supabaseServer } from '@/lib/supabase/server'
import PrintButton from '@/components/PrintButton'
export default async function QrSheet({ searchParams }: { searchParams: Promise<{ f?: string }> }) {
  const { f } = await searchParams, sb = await supabaseServer()
  let q = sb.from('devices').select('id,code,qr_token,facility_id,facilities(name)').neq('current_status', 'wycofane').order('code')
  if (f) q = q.eq('facility_id', f)
  const { data } = await q
  const base = process.env.NEXT_PUBLIC_APP_URL ?? ''
  // kod zawiera wyłącznie losowy token; trasa /k/[token] (formularz kontroli) powstanie w panelu technika
  const items = await Promise.all((data ?? []).map(async (d: any) => ({ ...d, svg: await QRCode.toString(`${base}/k/${d.qr_token}`, { type: 'svg', margin: 1 }) })))
  return <><div className="mb-4 flex items-center justify-between print:hidden"><h1 className="text-2xl font-extrabold">Kody QR urządzeń</h1><PrintButton /></div>
    <div className="grid grid-cols-3 gap-3 md:grid-cols-5 print:grid-cols-4">{items.map(i => <div key={i.id} className="break-inside-avoid rounded-lg border border-slate-300 bg-white p-2 text-center">
      <div dangerouslySetInnerHTML={{ __html: i.svg }} /><b>{i.code}</b><div className="text-[10px] text-slate-500">{i.facilities?.name}</div></div>)}</div></>
}
