'use client'

import { Hook } from '@/lib/types'

interface HookCardProps {
  hook: Hook
  index: number
  isFavorite: boolean
  onCopy: (text: string) => void
  onToggleFavorite: (hook: Hook) => void
}

export default function HookCard({ hook, index, isFavorite, onCopy, onToggleFavorite }: HookCardProps) {
  return (
    <div className="flex items-start gap-3 py-3 px-3 sm:px-4 border-b border-cyber-border last:border-b-0 hover:bg-cyber-green/[0.03] transition-colors group">
      <span className="text-cyber-green font-mono text-xs min-w-[24px] text-right pt-0.5">
        {String(index + 1).padStart(2, '0')}
      </span>

      <div className="flex-1 min-w-0">
        <p className="text-cyber-text text-sm leading-relaxed mb-1.5">
          &ldquo;{hook.text}&rdquo;
        </p>
        <div className="flex items-center gap-2 flex-wrap text-[11px]">
          <span className="text-cyber-green font-mono">{hook.style}</span>
          <span className="text-cyber-muted select-none">|</span>
          <span className="text-cyber-green font-mono">点击欲 {hook.score}</span>
          <span className="text-cyber-muted select-none">|</span>
          <span className="text-cyber-muted truncate">{hook.reason}</span>
        </div>
      </div>

      <div className="flex gap-1.5 flex-shrink-0 md:opacity-0 md:group-hover:opacity-100 transition-opacity">
        <button
          onClick={() => onCopy(hook.text)}
          className="text-cyber-green font-mono text-[10px] border border-cyber-border rounded px-2 py-1 hover:bg-cyber-green/10 active:bg-cyber-green/20 transition-colors"
        >
          COPY
        </button>
        <button
          onClick={() => onToggleFavorite(hook)}
          className={`font-mono text-[10px] border rounded px-2 py-1 transition-colors ${
            isFavorite
              ? 'text-yellow-400 border-yellow-400/30 bg-yellow-400/10'
              : 'text-cyber-muted border-cyber-border hover:bg-cyber-green/10'
          }`}
        >
          {isFavorite ? 'SAVED' : 'SAVE'}
        </button>
      </div>
    </div>
  )
}
