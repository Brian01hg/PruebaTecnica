import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Star Wars Films',
  description: 'Aplicación de películas de Star Wars',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es">
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}