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
