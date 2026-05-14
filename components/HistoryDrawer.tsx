'use client'

import { HistoryRecord, Hook } from '@/lib/types'

interface HistoryDrawerProps {
  isOpen: boolean
  onClose: () => void
  history: HistoryRecord[]
  favorites: Hook[]
  onClearHistory: () => void
}

export default function HistoryDrawer({
  isOpen,
  onClose,
  history,
  favorites,
  onClearHistory,
}: HistoryDrawerProps) {
  if (!isOpen) return null

  return (
    <>
      <div className="fixed inset-0 bg-black/50 z-40" onClick={onClose} />
      <div className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-cyber-bg border-l border-cyber-border z-50 overflow-y-auto">
        <div className="p-4 border-b border-cyber-border flex items-center justify-between sticky top-0 bg-cyber-bg z-10">
          <h2 className="text-cyber-green font-mono text-sm">[HISTORY & FAVORITES]</h2>
          <button
            onClick={onClose}
            className="text-cyber-muted hover:text-white font-mono text-sm transition-colors"
          >
            [CLOSE]
          </button>
        </div>

        {/* Favorites section */}
        <div className="p-4 border-b border-cyber-border">
          <h3 className="text-cyber-green font-mono text-xs mb-3">
            收藏 ({favorites.length})
          </h3>
          {favorites.length === 0 ? (
            <p className="text-cyber-muted font-mono text-xs">暂无收藏</p>
          ) : (
            <div className="space-y-2">
              {favorites.map((h) => (
                <div
                  key={h.id}
                  className="bg-cyber-surface border border-cyber-border rounded p-2.5 text-xs"
                >
                  <p className="text-cyber-text mb-1">&ldquo;{h.text}&rdquo;</p>
                  <span className="text-cyber-green font-mono">
                    {h.style} · 点击欲 {h.score}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* History section */}
        <div className="p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-cyber-green font-mono text-xs">
              历史记录 ({history.length})
            </h3>
            {history.length > 0 && (
              <button
                onClick={onClearHistory}
                className="text-red-400 hover:text-red-300 font-mono text-[10px] transition-colors"
              >
                [CLEAR ALL]
              </button>
            )}
          </div>
          {history.length === 0 ? (
            <p className="text-cyber-muted font-mono text-xs">暂无历史</p>
          ) : (
            <div className="space-y-3">
              {history.slice().reverse().map((record) => (
                <div
                  key={record.id}
                  className="bg-cyber-surface border border-cyber-border rounded p-3"
                >
                  <div className="flex items-center gap-2 mb-2 flex-wrap">
                    <span className="text-cyber-green font-mono text-[10px]">
                      {record.platform}
                    </span>
                    <span className="text-cyber-muted text-[10px] select-none">|</span>
                    <span className="text-cyber-green font-mono text-[10px]">
                      {record.contentType}
                    </span>
                    <span className="text-cyber-muted text-[10px] ml-auto">
                      {new Date(record.createdAt).toLocaleDateString('zh-CN')}
                    </span>
                  </div>
                  <p className="text-cyber-muted font-mono text-[10px] mb-1.5">
                    主题: {record.topic}
                  </p>
                  <div className="text-cyber-text text-[11px] space-y-0.5">
                    {record.hooks.map((h) => (
                      <p key={h.id} className="truncate">
                        &ldquo;{h.text}&rdquo;
                      </p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  )
}
