# WowFrog Hook Lab — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a single-page AI copywriting tool (Cyber Terminal theme) where users input a topic + platform + content type and DeepSeek generates 10 viral hook openers with style tags, scores, and recommendations.

**Architecture:** Next.js 14 App Router + TypeScript + Tailwind CSS. Single POST API route proxies requests to DeepSeek (OpenAI-compatible SDK). All state and history live in localStorage. No auth, no database, no streaming.

**Tech Stack:** Next.js 14, React 18, TypeScript 5, Tailwind CSS 3.4, openai SDK, DeepSeek API

---

### Task 1: Project scaffolding

**Files:**
- Create: `package.json`, `tsconfig.json`, `next.config.js`, `postcss.config.js`, `tailwind.config.ts`, `.gitignore`, `.env.local.example`, `app/globals.css`, `app/layout.tsx`, `app/page.tsx`, `lib/types.ts`

- [ ] **Step 1: Create package.json**

```bash
cd /Users/sichen/webapp && npm init -y
```

- [ ] **Step 2: Install dependencies**

```bash
npm install next@14 react@18 react-dom@18 openai@4
npm install -D typescript@5 @types/react@18 @types/react-dom@18 @types/node@20 tailwindcss@3 postcss autoprefixer
```

- [ ] **Step 3: Write tsconfig.json**

```json
{
  "compilerOptions": {
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [{ "name": "next" }],
    "paths": { "@/*": ["./*"] }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}
```

- [ ] **Step 4: Write next.config.js**

```js
/** @type {import('next').NextConfig} */
const nextConfig = {}
module.exports = nextConfig
```

- [ ] **Step 5: Write postcss.config.js**

```js
module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}
```

- [ ] **Step 6: Write tailwind.config.ts**

```ts
import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        cyber: {
          bg: '#0a0a0f',
          surface: '#12121a',
          border: '#1e1e2e',
          green: '#00ff88',
          text: '#cdd6f4',
          muted: '#666666',
        },
      },
      fontFamily: {
        mono: ['JetBrains Mono', 'Fira Code', 'Menlo', 'monospace'],
      },
    },
  },
  plugins: [],
}
export default config
```

- [ ] **Step 7: Write .gitignore**

```
node_modules/
.next/
.env.local
out/
```

- [ ] **Step 8: Write .env.local.example**

```
DEEPSEEK_API_KEY=sk-your-key-here
```

- [ ] **Step 9: Write lib/types.ts**

```ts
export interface Hook {
  id: string
  text: string
  style: string
  score: number
  reason: string
}

export type Platform = '小红书' | '抖音' | 'B站' | '视频号'
export type ContentType = '视频' | '图文' | '产品广告' | '教程' | '观点贴'

export interface HistoryRecord {
  id: string
  topic: string
  platform: Platform
  contentType: ContentType
  hooks: Hook[]
  createdAt: string
}
```

- [ ] **Step 10: Fix package.json scripts**

Replace the scripts section in package.json:
```json
"scripts": {
  "dev": "next dev",
  "build": "next build",
  "start": "next start"
}
```

- [ ] **Step 11: Commit**

```bash
git init && git add -A && git commit -m "feat: scaffold Next.js + Tailwind + TypeScript project"
```

---

### Task 2: Theme & global styles

**Files:**
- Create: `app/globals.css`

- [ ] **Step 1: Write app/globals.css**

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

* {
  box-sizing: border-box;
}

body {
  background-color: #0a0a0f;
  color: #cdd6f4;
}

select {
  -webkit-appearance: none;
  -moz-appearance: none;
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath d='M6 8L1 3h10z' fill='%2300ff88'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 8px center;
  padding-right: 28px;
}

/* Scrollbar styling */
::-webkit-scrollbar {
  width: 6px;
}
::-webkit-scrollbar-track {
  background: #0a0a0f;
}
::-webkit-scrollbar-thumb {
  background: #1e1e2e;
  border-radius: 3px;
}
::-webkit-scrollbar-thumb:hover {
  background: #00ff8840;
}

/* Remove default focus outline, add custom */
*:focus-visible {
  outline: 1px solid #00ff8840;
}
```

- [ ] **Step 2: Commit**

```bash
git add app/globals.css && git commit -m "feat: add Cyber Terminal theme globals"
```

---

### Task 3: Layout & page shell

**Files:**
- Create: `app/layout.tsx`, `app/page.tsx`

- [ ] **Step 1: Write app/layout.tsx**

```tsx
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
```

- [ ] **Step 2: Write app/page.tsx**

```tsx
import App from '@/components/App'

export default function Page() {
  return <App />
}
```

- [ ] **Step 3: Verify dev server starts**

```bash
npm run dev
```

Visit http://localhost:3000 — should see a dark blank page with no errors.

- [ ] **Step 4: Commit**

```bash
git add app/layout.tsx app/page.tsx && git commit -m "feat: add layout and page shell"
```

---

### Task 4: localStorage helpers

**Files:**
- Create: `lib/storage.ts`

- [ ] **Step 1: Write lib/storage.ts**

```ts
import { HistoryRecord, Hook } from './types'

const HISTORY_KEY = 'wowfrog_history'
const FAVORITES_KEY = 'wowfrog_favorites'

export function loadHistory(): HistoryRecord[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = localStorage.getItem(HISTORY_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

export function saveHistory(history: HistoryRecord[]): void {
  if (typeof window === 'undefined') return
  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history))
  } catch {
    // localStorage full or unavailable — silently fail
  }
}

export function loadFavorites(): Hook[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = localStorage.getItem(FAVORITES_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

export function saveFavorites(favorites: Hook[]): void {
  if (typeof window === 'undefined') return
  try {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites))
  } catch {
    // localStorage full or unavailable — silently fail
  }
}
```

- [ ] **Step 2: Commit**

```bash
git add lib/storage.ts && git commit -m "feat: add localStorage helpers"
```

---

### Task 5: DeepSeek API wrapper

**Files:**
- Create: `lib/deepseek.ts`

- [ ] **Step 1: Write lib/deepseek.ts**

```ts
import OpenAI from 'openai'
import { Hook } from './types'

const SYSTEM_PROMPT = `You are a viral content copywriting expert specializing in Chinese social media. Generate 10 different hook openers (开头文案) for the given topic, platform, and content type.

Each hook must use a genuinely different creative angle. Possible angles include: 反常识, 悬念, 痛点直击, 情绪共鸣, 数据背书, 身份认同, 利益承诺, 制造焦虑, 故事开头, 互动提问.

Requirements:
- All text in Chinese
- Each hook must be a complete, usable opening line (1-3 sentences)
- Scores must be honest and varied (not all 90+), based on actual click-bait potential for the given platform
- Return ONLY a raw JSON array, no markdown wrapping, no code fences

Return format:
[
  {
    "text": "hook text here",
    "style": "风格标签",
    "score": 85,
    "reason": "推荐理由，解释为什么这个hook有效"
  }
]`

export async function generateHooks(
  topic: string,
  platform: string,
  contentType: string
): Promise<Omit<Hook, 'id'>[]> {
  const apiKey = process.env.DEEPSEEK_API_KEY
  if (!apiKey) {
    throw new Error('API_KEY_MISSING')
  }

  const client = new OpenAI({
    apiKey,
    baseURL: 'https://api.deepseek.com',
  })

  const response = await client.chat.completions.create({
    model: 'deepseek-chat',
    messages: [
      { role: 'system', content: SYSTEM_PROMPT },
      {
        role: 'user',
        content: `主题: ${topic}\n平台: ${platform}\n内容类型: ${contentType}`,
      },
    ],
    temperature: 0.9,
    max_tokens: 3000,
  })

  const content = response.choices[0]?.message?.content
  if (!content) {
    throw new Error('EMPTY_RESPONSE')
  }

  let cleaned = content.trim()
  cleaned = cleaned.replace(/^```json?\s*/i, '').replace(/\s*```$/, '')

  const hooks = JSON.parse(cleaned)
  if (!Array.isArray(hooks)) {
    throw new Error('INVALID_FORMAT')
  }

  return hooks
}
```

- [ ] **Step 2: Commit**

```bash
git add lib/deepseek.ts && git commit -m "feat: add DeepSeek API wrapper"
```

---

### Task 6: API route

**Files:**
- Create: `app/api/generate/route.ts`

- [ ] **Step 1: Write app/api/generate/route.ts**

```ts
import { NextRequest, NextResponse } from 'next/server'
import { generateHooks } from '@/lib/deepseek'

export async function POST(request: NextRequest) {
  try {
    const { topic, platform, contentType } = await request.json()

    if (!topic || !platform || !contentType) {
      return NextResponse.json(
        { error: '缺少必填参数' },
        { status: 400 }
      )
    }

    const hooks = await generateHooks(topic, platform, contentType)
    return NextResponse.json({ hooks })
  } catch (error: unknown) {
    console.error('Generation error:', error)

    if (error instanceof Error && error.message === 'API_KEY_MISSING') {
      return NextResponse.json(
        { error: 'API Key 未配置，请在 .env.local 中设置 DEEPSEEK_API_KEY' },
        { status: 500 }
      )
    }

    return NextResponse.json(
      { error: 'AI 返回格式异常，请重试' },
      { status: 500 }
    )
  }
}
```

- [ ] **Step 2: Commit**

```bash
git add app/api/generate/route.ts && git commit -m "feat: add /api/generate POST route"
```

---

### Task 7: Toast component

**Files:**
- Create: `components/Toast.tsx`

- [ ] **Step 1: Write components/Toast.tsx**

```tsx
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
```

- [ ] **Step 2: Commit**

```bash
git add components/Toast.tsx && git commit -m "feat: add Toast component"
```

---

### Task 8: ErrorBanner component

**Files:**
- Create: `components/ErrorBanner.tsx`

- [ ] **Step 1: Write components/ErrorBanner.tsx**

```tsx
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
```

- [ ] **Step 2: Commit**

```bash
git add components/ErrorBanner.tsx && git commit -m "feat: add ErrorBanner component"
```

---

### Task 9: Header component

**Files:**
- Create: `components/Header.tsx`

- [ ] **Step 1: Write components/Header.tsx**

```tsx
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
```

- [ ] **Step 2: Commit**

```bash
git add components/Header.tsx && git commit -m "feat: add Header component"
```

---

### Task 10: InputForm component

**Files:**
- Create: `components/InputForm.tsx`

- [ ] **Step 1: Write components/InputForm.tsx**

```tsx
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
```

- [ ] **Step 2: Commit**

```bash
git add components/InputForm.tsx && git commit -m "feat: add InputForm component"
```

---

### Task 11: HookCard component

**Files:**
- Create: `components/HookCard.tsx`

- [ ] **Step 1: Write components/HookCard.tsx**

```tsx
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
```

- [ ] **Step 2: Commit**

```bash
git add components/HookCard.tsx && git commit -m "feat: add HookCard component"
```

---

### Task 12: HookList component

**Files:**
- Create: `components/HookList.tsx`

- [ ] **Step 1: Write components/HookList.tsx**

```tsx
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
```

- [ ] **Step 2: Commit**

```bash
git add components/HookList.tsx && git commit -m "feat: add HookList component"
```

---

### Task 13: HistoryDrawer component

**Files:**
- Create: `components/HistoryDrawer.tsx`

- [ ] **Step 1: Write components/HistoryDrawer.tsx**

```tsx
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
```

- [ ] **Step 2: Commit**

```bash
git add components/HistoryDrawer.tsx && git commit -m "feat: add HistoryDrawer component"
```

---

### Task 14: App.tsx (main logic container)

**Files:**
- Create: `components/App.tsx`

- [ ] **Step 1: Write components/App.tsx**

```tsx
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
```

- [ ] **Step 2: Verify the app builds**

```bash
npm run build
```

Should compile without errors. Fix any type errors before committing.

- [ ] **Step 3: Commit**

```bash
git add components/App.tsx && git commit -m "feat: add App main logic container"
```

---

### Task 15: End-to-end verification

- [ ] **Step 1: Create .env.local with a real API key**

```
DEEPSEEK_API_KEY=sk-your-real-key
```

- [ ] **Step 2: Run dev server and test the full flow**

```bash
npm run dev
```

Test checklist:
1. Open http://localhost:3000 — should see dark Cyber Terminal UI with header and form
2. Enter a topic, select platform and content type, click Generate
3. Wait for results — 10 hook rows should appear with style tags, scores, reasons
4. Click COPY — should copy hook text to clipboard, see toast
5. Click SAVE — button should turn yellow and say "SAVED"
6. Click HISTORY — drawer opens, shows the generation in history and the saved hook in favorites
7. Close drawer, refresh page — history and favorites should persist
8. Remove the API key from .env.local, refresh and generate — should see the clear error banner

- [ ] **Step 3: Test mobile responsiveness**

Resize browser to 375px width. Verify:
- Header logo and history button fit on one line
- Form inputs stack vertically
- Hook rows are readable, copy/save buttons always visible (not hover-only on mobile)
- History drawer takes full width

- [ ] **Step 4: Build for production**

```bash
npm run build
```

Must pass with zero errors and zero warnings.

- [ ] **Step 5: Commit**

```bash
git add -A && git commit -m "feat: complete WowFrog Hook Lab MVP"
```

---

### Task 16: Deploy to Vercel

- [ ] **Step 1: Create GitHub repo and push**

```bash
gh repo create wowfrog-hook-lab --public --source . --push
```

- [ ] **Step 2: Import in Vercel**

Go to https://vercel.com/import, select the repo. Vercel auto-detects Next.js.

- [ ] **Step 3: Set environment variable**

In Vercel dashboard → Settings → Environment Variables, add:
- Key: `DEEPSEEK_API_KEY`
- Value: `sk-your-real-key`

- [ ] **Step 4: Deploy and verify**

After deploy completes, open the production URL. Run through the same test checklist from Task 15. Also verify with browser DevTools Network tab that the API key never appears in any response or client-side bundle.
