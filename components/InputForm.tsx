'use client'

import { useState } from 'react'
import { Platform, ContentType } from '@/lib/types'

const PLATFORMS: Platform[] = ['小红书', '抖音', 'B站', '视频号']
const CONTENT_TYPES: ContentType[] = ['视频', '图文', '产品广告', '教程', '观点贴']

interface InputFormProps {
  onGenerate: (topic: string, platform: Platform, contentType: ContentType) => void
  loading: boolean
}

export default function InputForm({ onGenerate, loading }: InputFormProps) {
  const [topic, setTopic] = useState('')
  const [platform, setPlatform] = useState<Platform>('小红书')
  const [contentType, setContentType] = useState<ContentType>('视频')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!topic.trim()) return
    onGenerate(topic.trim(), platform, contentType)
  }

  const isValid = topic.trim().length > 0

  return (
    <form onSubmit={handleSubmit} className="bg-cyber-surface border border-cyber-border rounded-lg p-4 space-y-3">
      <input
        type="text"
        value={topic}
        onChange={(e) => setTopic(e.target.value)}
        placeholder="输入主题，例如：AI写作、健身减脂、护肤..."
        maxLength={200}
        className="w-full bg-cyber-bg border border-cyber-border rounded px-3 py-2.5 text-cyber-text font-mono text-sm placeholder:text-cyber-muted focus:border-cyber-green focus:outline-none focus:ring-1 focus:ring-cyber-green/30 transition-colors"
      />
      <div className="flex gap-3 flex-col sm:flex-row">
        <select
          value={platform}
          onChange={(e) => setPlatform(e.target.value as Platform)}
          className="flex-1 bg-cyber-bg border border-cyber-border rounded px-3 py-2.5 text-cyber-text font-mono text-sm focus:border-cyber-green focus:outline-none cursor-pointer transition-colors"
        >
          {PLATFORMS.map((p) => (
            <option key={p} value={p}>{p}</option>
          ))}
        </select>
        <select
          value={contentType}
          onChange={(e) => setContentType(e.target.value as ContentType)}
          className="flex-1 bg-cyber-bg border border-cyber-border rounded px-3 py-2.5 text-cyber-text font-mono text-sm focus:border-cyber-green focus:outline-none cursor-pointer transition-colors"
        >
          {CONTENT_TYPES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>
      <button
        type="submit"
        disabled={!isValid || loading}
        className="w-full bg-cyber-green text-cyber-bg font-mono font-bold py-2.5 rounded text-sm disabled:opacity-30 disabled:cursor-not-allowed hover:bg-cyber-green/90 transition-all active:scale-[0.99]"
      >
        {loading ? '[GENERATING...]' : '[GENERATE 10 HOOKS]'}
      </button>
    </form>
  )
}
