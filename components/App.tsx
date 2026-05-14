'use client'

import { useState, useCallback, useEffect } from 'react'
import { Hook, Platform, ContentType, HistoryRecord } from '@/lib/types'
import { loadHistory, saveHistory, loadFavorites, saveFavorites } from '@/lib/storage'
import Header from './Header'
import InputForm from './InputForm'
import HookList from './HookList'
import ErrorBanner from './ErrorBanner'
import HistoryDrawer from './HistoryDrawer'
import Toast from './Toast'

export default function App() {
  const [hooks, setHooks] = useState<Hook[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [history, setHistory] = useState<HistoryRecord[]>([])
  const [favorites, setFavorites] = useState<Hook[]>([])
  const [toast, setToast] = useState<string | null>(null)
  const [drawerOpen, setDrawerOpen] = useState(false)

  useEffect(() => {
    setHistory(loadHistory())
    setFavorites(loadFavorites())
  }, [])

  const showToast = (message: string) => {
    setToast(message)
    setTimeout(() => setToast(null), 2000)
  }

  const onGenerate = useCallback(
    async (topic: string, platform: Platform, contentType: ContentType) => {
      setLoading(true)
      setError(null)
      try {
        const res = await fetch('/api/generate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ topic, platform, contentType }),
        })

        const data = await res.json()

        if (!res.ok) {
          setError(data.error || '未知错误')
          return
        }

        const generatedHooks: Hook[] = data.hooks.map(
          (h: Omit<Hook, 'id'>) => ({
            ...h,
            id: Math.random().toString(36).substring(2, 10),
          })
        )

        setHooks(generatedHooks)

        const record: HistoryRecord = {
          id: Math.random().toString(36).substring(2, 10),
          topic,
          platform,
          contentType,
          hooks: generatedHooks,
          createdAt: new Date().toISOString(),
        }

        setHistory((prev) => {
          const next = [...prev, record]
          saveHistory(next)
          return next
        })
      } catch {
        setError('网络连接失败，请检查网络后重试')
      } finally {
        setLoading(false)
      }
    },
    []
  )

  const onCopy = useCallback(
    (text: string) => {
      navigator.clipboard.writeText(text).then(
        () => showToast('已复制'),
        () => showToast('复制失败')
      )
    },
    []
  )

  const onToggleFavorite = useCallback(
    (hook: Hook) => {
      setFavorites((prev) => {
        const exists = prev.find((f) => f.id === hook.id)
        const next = exists
          ? prev.filter((f) => f.id !== hook.id)
          : [...prev, hook]
        saveFavorites(next)
        showToast(exists ? '已取消收藏' : '已收藏')
        return next
      })
    },
    []
  )

  const onClearHistory = () => {
    setHistory([])
    saveHistory([])
  }

  return (
    <div className="min-h-screen bg-cyber-bg text-cyber-text">
      <Header onOpenHistory={() => setDrawerOpen(true)} />

      <main className="max-w-2xl mx-auto px-4 py-6 space-y-4">
        <ErrorBanner error={error} onRetry={() => setError(null)} />

        <InputForm onGenerate={onGenerate} loading={loading} />

        {hooks.length > 0 && (
          <HookList
            hooks={hooks}
            favorites={favorites}
            onCopy={onCopy}
            onToggleFavorite={onToggleFavorite}
          />
        )}
      </main>

      <HistoryDrawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        history={history}
        favorites={favorites}
        onClearHistory={onClearHistory}
      />

      <Toast message={toast} />
    </div>
  )
}
