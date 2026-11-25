import { STATUS } from '@/lib/ui'
export default function StatusTag({ s }: { s: string }) {
  const [l, c] = STATUS[s] ?? [s, 'bg-slate-400']
  return <span className="inline-flex items-center gap-2 text-sm font-semibold"><i className={`h-2.5 w-2.5 rounded-full ${c}`} />{l}</span>
}
