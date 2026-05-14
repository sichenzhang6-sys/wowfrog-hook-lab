import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'WowFrog Hook Lab',
  description: 'AI-powered viral hook generator for Chinese social media',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body className="font-mono antialiased">{children}</body>
    </html>
  )
}
