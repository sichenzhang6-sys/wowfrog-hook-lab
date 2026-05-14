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
