import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'AI-SOC | Security Operations Center',
  description: 'AI-Powered Security Operations Center',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  )
}