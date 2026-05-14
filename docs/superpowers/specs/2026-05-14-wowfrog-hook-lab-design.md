# WowFrog Hook Lab — Design Spec

**Date:** 2026-05-14
**Status:** Approved

## Overview

WowFrog Hook Lab is a single-page AI copywriting tool. Users input a topic, select a platform and content type, and the AI generates 10 viral hook openers in different styles. Each result includes: hook text, style tag, click-bait score (0–100), and a recommendation reason.

## Tech Stack

- **Framework:** Next.js 14 App Router + TypeScript
- **Styling:** Tailwind CSS (Cyber Terminal theme: dark background `#0a0a0f`, neon green accent `#00ff88`, monospace fonts)
- **AI Provider:** DeepSeek API (OpenAI-compatible SDK)
- **Storage:** localStorage only (history + favorites)
- **Deployment:** Vercel

## Architecture

```
Browser → Next.js App Router → POST /api/generate → DeepSeek API
                                    ↳ DEEPSEEK_API_KEY from .env.local (server-only)
```

- Frontend: all `"use client"` components, no server-side rendering for interactive parts
- API layer: single POST route, no streaming (batch response for MVP)
- API key never exposed to browser

## Visual Design

- **Theme:** Cyber Terminal — dark background, neon green accent, monospace typography, terminal-inspired UI elements
- **Layout:** Top-down scroll — input form at top, results list below
- **Card Style:** Dense list rows — compact, high information density, easy to scan all 10 hooks

## Component Tree

```
page.tsx (server shell + metadata)
└── App.tsx ("use client")
    ├── Header             — Logo + history drawer toggle
    ├── InputForm          — Topic input + platform selector + content type selector + generate button
    ├── HookList           — 10 result rows
    │   └── HookCard × 10  — # | text | style | score | reason | [copy] [favorite]
    ├── ErrorBanner        — API key missing / network error / API error
    ├── HistoryDrawer      — Side drawer: history groups + favorites
    └── Toast              — Copy/favorite confirmation
```

State management: `useState` + `useCallback` in `App.tsx`, no external state library.

## Data Flow

### Generation

1. User fills topic + platform + content type → clicks Generate
2. `InputForm` calls `App.onGenerate(topic, platform, contentType)`
3. `App` sets `loading=true`, POSTs to `/api/generate`
4. API route constructs prompt → calls DeepSeek `chat.completions.create`
5. DeepSeek returns JSON → API route responds to frontend
6. `App` receives hooks, sets `loading=false`, auto-saves to `localStorage.history`
7. `HookList` renders all 10 rows

### Copy & Favorite

- **Copy:** `navigator.clipboard.writeText(hook.text)` → Toast "已复制"
- **Favorite:** toggle hook in `localStorage.favorites` → icon state changes
- **History:** auto-saved after each generation, viewable in drawer, supports clear all

### Prompt Strategy

- System prompt: role definition as viral copywriting expert
- Required output: pure JSON array (no markdown wrapping), each element: `{ text, style, score, reason }`
- Instruction: 10 hooks in genuinely different styles, honest scores
- User message: `topic`, `platform`, `contentType` injected as parameters

## localStorage Schema

```ts
interface StorageData {
  history: Array<{
    id: string
    topic: string
    platform: string
    contentType: string
    hooks: Hook[]
    createdAt: string  // ISO 8601
  }>
  favorites: Hook[]
}

interface Hook {
  id: string
  text: string
  style: string
  score: number  // 0–100
  reason: string
}
```

## Error Handling

| Scenario | User sees |
|---|---|
| `DEEPSEEK_API_KEY` not set | Banner: "API Key 未配置，请在 .env.local 中设置 DEEPSEEK_API_KEY" |
| API timeout (>30s) | Banner: "生成超时，请重试" with retry button |
| Malformed JSON response | Banner: "AI 返回格式异常，请重试" (log raw response to console) |
| Network failure | Banner: "网络连接失败，请检查网络后重试" |

## Edge Cases

| Case | Handling |
|---|---|
| Empty topic | Client-side validation, button disabled, placeholder guides user |
| Topic > 200 chars | Truncate or prompt user to shorten |
| Fewer than 10 hooks returned | Display however many were returned, don't fail |
| localStorage full | Fail silently, old records overwritten, core function unaffected |
| Mobile narrow viewport | Tags and buttons wrap, copy/favorite remain tappable |

## File Structure

```
wowfrog-hook-lab/
├── .env.local              # DEEPSEEK_API_KEY=sk-xxx (gitignored)
├── .env.local.example      # Template, safe to commit
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
├── package.json
├── app/
│   ├── layout.tsx          # Metadata + global styles
│   ├── page.tsx            # Server shell
│   ├── api/
│   │   └── generate/
│   │       └── route.ts    # POST handler → DeepSeek
│   └── globals.css         # Tailwind + Cyber Terminal CSS variables
├── components/
│   ├── App.tsx             # Main logic container
│   ├── Header.tsx
│   ├── InputForm.tsx
│   ├── HookList.tsx
│   ├── HookCard.tsx
│   ├── ErrorBanner.tsx
│   ├── HistoryDrawer.tsx
│   └── Toast.tsx
├── lib/
│   ├── deepseek.ts         # DeepSeek API wrapper
│   ├── storage.ts           # localStorage helpers
│   └── types.ts            # TypeScript type definitions
└── .gitignore
```

## Deployment

1. Push to GitHub
2. Import repo in Vercel (auto-detects Next.js)
3. Set `DEEPSEEK_API_KEY` in Vercel Environment Variables
4. Deploy, domain: `wowfrog.vercel.app` (or custom domain)

## Non-Scope (MVP)

- No authentication / user accounts
- No database
- No streaming generation
- No multi-model support (DeepSeek only)
- No server-side history persistence
