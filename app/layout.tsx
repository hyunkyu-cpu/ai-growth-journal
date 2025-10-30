import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'AI Growth Journal',
  description: 'Track your AI learning journey',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  )
}
