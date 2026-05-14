'use client'

interface ToastProps {
  message: string | null
}

export default function Toast({ message }: ToastProps) {
  if (!message) return null

  return (
    <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 bg-cyber-surface border border-cyber-green/30 text-cyber-green px-4 py-2 rounded font-mono text-sm shadow-lg shadow-cyber-green/5 animate-pulse">
      [OK] {message}
    </div>
  )
}
