import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'NeoCMS',
  description: 'Sistema de gestión de contenidos',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  )
}