'use client'

interface HeaderProps {
  onOpenHistory: () => void
}

export default function Header({ onOpenHistory }: HeaderProps) {
  return (
    <header className="border-b border-cyber-border py-4 px-4 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <span className="text-cyber-green font-mono text-base sm:text-lg">~$</span>
        <h1 className="text-white font-mono text-base sm:text-lg font-bold">
          wowfrog hooklab
        </h1>
        <span className="text-cyber-muted font-mono text-[10px] ml-1 hidden sm:inline">
          v1.0
        </span>
      </div>
      <button
        onClick={onOpenHistory}
        className="text-cyber-muted hover:text-cyber-green font-mono text-xs sm:text-sm border border-cyber-border rounded px-3 py-1.5 transition-colors"
      >
        [HISTORY]
      </button>
    </header>
  )
}
