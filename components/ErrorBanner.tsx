'use client'

interface ErrorBannerProps {
  error: string | null
  onRetry?: () => void
}

export default function ErrorBanner({ error, onRetry }: ErrorBannerProps) {
  if (!error) return null

  return (
    <div className="bg-red-500/10 border border-red-500/30 text-red-400 px-4 py-3 rounded font-mono text-sm flex items-center justify-between gap-3">
      <span>[ERR] {error}</span>
      {onRetry && (
        <button
          onClick={onRetry}
          className="text-red-300 hover:text-red-200 font-mono text-xs border border-red-500/30 rounded px-2 py-1 flex-shrink-0 transition-colors"
        >
          [RETRY]
        </button>
      )}
    </div>
  )
}
