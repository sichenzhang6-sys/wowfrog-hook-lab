'use client'

import { Hook } from '@/lib/types'
import HookCard from './HookCard'

interface HookListProps {
  hooks: Hook[]
  favorites: Hook[]
  onCopy: (text: string) => void
  onToggleFavorite: (hook: Hook) => void
}

export default function HookList({ hooks, favorites, onCopy, onToggleFavorite }: HookListProps) {
  const favoriteIds = new Set(favorites.map((f) => f.id))

  return (
    <div className="bg-cyber-surface border border-cyber-border rounded-lg overflow-hidden">
      <div className="px-4 py-2 border-b border-cyber-border text-cyber-muted font-mono text-xs">
        [RESULTS] {hooks.length} hooks generated
      </div>
      {hooks.map((hook, i) => (
        <HookCard
          key={hook.id}
          hook={hook}
          index={i}
          isFavorite={favoriteIds.has(hook.id)}
          onCopy={onCopy}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </div>
  )
}
