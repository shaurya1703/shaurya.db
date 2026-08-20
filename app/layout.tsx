import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Shaurya | Data Analyst & BI Portfolio',
  description: 'Professional portfolio of Shaurya — Data Analyst, Business Intelligence and AI Data Operations professional.'
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
