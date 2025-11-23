import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Guide Claude Code - Assistant de Développement',
  description: 'Découvrez comment utiliser Claude Code pour vos projets de développement',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  )
}
