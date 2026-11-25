export const input = 'w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm'
export const btn = 'rounded-lg bg-brand px-4 py-2 text-sm font-bold text-white hover:opacity-90'
export const card = 'rounded-xl border border-slate-200 bg-white p-4'
export const fmtDate = (d?: string | null) => d ? new Intl.DateTimeFormat('pl-PL', { day: '2-digit', month: '2-digit', year: 'numeric' }).format(new Date(d)) : '—'
export const STATUS: Record<string, [string, string]> = {
  nieskontrolowane: ['Nieskontrolowane', 'bg-slate-400'], brak_aktywnosci: ['Brak aktywności', 'bg-green-600'],
  aktywnosc: ['Aktywność szkodników', 'bg-orange-500'], pilna_interwencja: ['Pilna interwencja', 'bg-red-600'],
  wymaga_naprawy: ['Wymaga naprawy', 'bg-red-600'], uszkodzone: ['Uszkodzone', 'bg-red-600'], wycofane: ['Wycofane', 'bg-slate-400'] }
