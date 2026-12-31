// 演示页（Showcase）数据类型定义 — 被 data/showcase/index.ts 和各项目文件共享。
//
// 一个 Showcase 就是一个「项目介绍页」：三类工作（工程项目 / 开源项目 / 论文）
// 共用同一套版式，通过 category 自动选取主题配色；内容由 sections（章节）
// 与 blocks（内容块）组成，支持文字、要点、图片、图库、视频、引用与数据指标。

export type ShowcaseCategory = 'engineering' | 'opensource' | 'paper'

// 项目实体类型：全站统一项目页用 kind 区分论文、技术报告、初创项目与研究项目。
export type ShowcaseKind = 'paper' | 'technical-report' | 'startup' | 'research-project'

// 媒体素材：图片或视频，均为可选的双语 alt / caption。
//   图片:  src 为站内路径，如 '/uploads/showcase/foo.png'
//   视频:  由 provider 决定渲染方式（默认 'local'）
//     - 'local'    src 为站内视频路径，如 '/uploads/showcase/demo.mp4'（可配 poster 封面）
//     - 'bilibili' src 为 B站 BV 号，如 'BV1GJ411x7h7'
//     - 'youtube'  src 为 YouTube 视频 ID，如 'dQw4w9WgXcQ'
export interface ShowcaseMedia {
  type: 'image' | 'video'
  src: string
  provider?: 'local' | 'bilibili' | 'youtube'
  alt?: string
  altZh?: string
  caption?: string
  captionZh?: string
  poster?: string
  // 仅本地视频：autoplay 时静音循环自动播放（无控制条），适合短视频 teaser 墙；
  // ratio='square' 用 1:1 容器 + contain 展示近方形的 CT/扫描体渲染视频，避免 16:9 裁切。
  autoplay?: boolean
  ratio?: 'wide' | 'square'
}

// 视频矩阵行：行标（如时刻 T = 1.0）+ 该行各列的视频（数量须与矩阵列头一致）。
export interface ShowcaseMatrixRow {
  label: string
  labelZh: string
  videos: ShowcaseMedia[]
}

// 数据指标行（沿用 startups.ts 的双语惯例：label/labelEn + value/valueEn）
export interface ShowcaseMetric {
  label: string
  labelEn: string
  value: string
  valueEn: string
}

// 章节内容块：一个章节内按数组顺序渲染，可自由组合任意类型的块。
export type ShowcaseBlock =
  | { type: 'paragraph'; text: string; textZh: string }
  // 章节内的子标题（用于合并页在同一章节下组织多个项目），可附角色/时间等元信息
  | { type: 'subheading'; text: string; textZh: string; meta?: string; metaZh?: string }
  | { type: 'bullets'; items: string[]; itemsZh: string[] }
  // 章节内链接按钮组（外链或站内页），复用 ShowcaseLink 结构
  | { type: 'links'; items: ShowcaseLink[] }
  | { type: 'image'; media: ShowcaseMedia }
  | { type: 'gallery'; images: ShowcaseMedia[]; cols?: 2 | 3 }
  | { type: 'video'; media: ShowcaseMedia }
  // 实验结果视频矩阵：可选列头（场景/方法名，双语同文名可直接复用）+ 若干行。
  // 单元格视频进入视口才自动播放、离开即暂停，适合大量短视频的对比墙。
  // columns 省略时不渲染表头行（ICME 物体网格模式：每行物体不同，
  // 物体名写在各视频 media.caption，渲染为单元格下方小标签）。
  | {
      type: 'videoMatrix'
      columns?: string[]
      rows: ShowcaseMatrixRow[]
      caption?: string
      captionZh?: string
    }
  | { type: 'quote'; text: string; textZh: string }
  | { type: 'metrics'; items: ShowcaseMetric[] }

// 章节：标题 + 若干内容块
export interface ShowcaseSection {
  title: string
  titleZh: string
  blocks: ShowcaseBlock[]
}

// Hero 区外部链接按钮
export interface ShowcaseLink {
  label: string
  href: string
  icon?: 'github' | 'demo' | 'pdf' | 'paper' | 'dataset' | 'external'
}

export interface Showcase {
  id: string
  category: ShowcaseCategory
  kind?: ShowcaseKind // 项目实体类型，用于统一项目卡片与研究专题展示
  hidden?: boolean // 暂时隐藏：不进入列表/专题/sitemap，详情页返回 404，站内指向它的链接按钮自动隐藏
  date: string // 'YYYY-MM'，用于排序与展示
  title: string
  titleZh: string
  tagline: string
  taglineZh: string
  abstract?: string // 项目摘要（详情页与卡片展示）
  abstractZh?: string
  keywords?: string[] // 项目关键词（学术/技术标签）
  researchDirections?: string[] // 所属研究方向（ResearchTopic.id，可多个）
  tags?: string[]
  cover?: ShowcaseMedia // Hero 下方的封面大图或视频
  links?: ShowcaseLink[]
  sections: ShowcaseSection[]
}

// ─── 类别主题配色 ─────────────────────────────────────────
// 同一套版式、三套主题色（Tailwind 类字符串，沿用 startups.ts 的 accent 惯例）：
//   engineering  工程项目 → 天蓝 sky
//   opensource   开源项目 → 翠绿 emerald
//   paper        论文介绍 → 琥珀 amber
export interface ShowcaseTheme {
  tile: string // 图标底色
  badge: string // 类别徽章
  blobA: string // Hero 左侧模糊光斑
  blobB: string // Hero 右侧模糊光斑
  bar: string // 章节标题下划线
  text: string // 强调文字色（要点符号、指标数值、链接）
  hover: string // 链接悬停色
  softBg: string // 引用块 / 指标块底色
  softBorder: string // 同色系浅边框
  accentBorder: string // 引用块左侧竖线
  dot: string // 列表页筛选 tab 上的色点
}

export const showcaseThemes: Record<ShowcaseCategory, ShowcaseTheme> = {
  engineering: {
    tile: 'bg-sky-50 text-sky-700',
    badge: 'bg-sky-100 text-sky-800 ring-1 ring-sky-200',
    blobA: 'bg-sky-100/60',
    blobB: 'bg-blue-50',
    bar: 'bg-sky-500',
    text: 'text-sky-700',
    hover: 'hover:text-sky-600',
    softBg: 'bg-sky-50/70',
    softBorder: 'border-sky-100',
    accentBorder: 'border-sky-500',
    dot: 'bg-sky-500',
  },
  opensource: {
    tile: 'bg-emerald-50 text-emerald-700',
    badge: 'bg-emerald-100 text-emerald-800 ring-1 ring-emerald-200',
    blobA: 'bg-emerald-100/60',
    blobB: 'bg-teal-50',
    bar: 'bg-emerald-500',
    text: 'text-emerald-700',
    hover: 'hover:text-emerald-600',
    softBg: 'bg-emerald-50/70',
    softBorder: 'border-emerald-100',
    accentBorder: 'border-emerald-500',
    dot: 'bg-emerald-500',
  },
  paper: {
    tile: 'bg-amber-50 text-amber-700',
    badge: 'bg-amber-100 text-amber-800 ring-1 ring-amber-200',
    blobA: 'bg-amber-100/60',
    blobB: 'bg-orange-50',
    bar: 'bg-amber-500',
    text: 'text-amber-700',
    hover: 'hover:text-amber-600',
    softBg: 'bg-amber-50/70',
    softBorder: 'border-amber-100',
    accentBorder: 'border-amber-500',
    dot: 'bg-amber-500',
  },
}
