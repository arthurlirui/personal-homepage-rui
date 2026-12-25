import {
  TrendingUp,
  Palette,
  Boxes,
  Cpu,
  FileText,
  BookOpen,
  Globe,
  Sparkles,
  type LucideIcon,
} from 'lucide-react'

// Startup 卡片图标映射的唯一定义。
// 此前在 StartupHighlight / ProjectsPageClient / StartupPageClient /
// SubProjectReadmeClient 四处各有一份且互相不一致（box/cpu 被误映射为
// TrendingUp），新增图标时只改这里。
export const startupIconMap: Record<string, LucideIcon> = {
  'trending-up': TrendingUp,
  palette: Palette,
  box: Boxes,
  cpu: Cpu,
  'file-text': FileText,
  'book-open': BookOpen,
  globe: Globe,
  sparkles: Sparkles,
}

export function getStartupIcon(icon: string): LucideIcon {
  return startupIconMap[icon] ?? TrendingUp
}
