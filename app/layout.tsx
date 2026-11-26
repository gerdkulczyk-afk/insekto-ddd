import './globals.css'
import type { Metadata } from 'next'
export const metadata: Metadata = { title: 'INSEKTO DDD', description: 'System monitoringu deratyzacyjnego' }
export default function Root({ children }: { children: React.ReactNode }) {
  return <html lang="pl"><body className="font-sans antialiased">{children}</body></html>
}
