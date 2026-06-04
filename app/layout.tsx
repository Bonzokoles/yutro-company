import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'yutro.ai — Automatyzacja e-commerce',
  description: 'Opisy produktów, chatboty i wideo w zasięgu jednego kliknięcia.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pl">
      <body className="bg-black text-zinc-100 antialiased">
        {children}
      </body>
    </html>
  )
}
