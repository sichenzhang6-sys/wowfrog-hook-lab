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
