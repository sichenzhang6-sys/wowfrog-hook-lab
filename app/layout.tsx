import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'WowFrog Hook Lab',
  description: 'AI Copywriting Hook Generator',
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
