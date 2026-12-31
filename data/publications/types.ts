// 论文数据类型定义 — 被 data/publications.ts 和各论文文件共享。

export type PubType = 'journal' | 'conference' | 'preprint'

// 论文级别（可选）：
//   ccf:         CCF 推荐等级 'A' | 'B' | 'C'，参考中国计算机学会推荐目录
//   csrankings:  是否被 CSRankings 收录（仅统计顶级会议/期刊）
// 留空（不写）表示无级别收录。编辑时可按需调整。
export interface Publication {
  id: string
  title: string
  authors: string[]
  venue: string
  venueShort: string
  year: number
  type: PubType
  featured: boolean
  ccf?: 'A' | 'B' | 'C'
  csrankings?: boolean
  abstract?: string
  abstractZh?: string // 中文摘要（详情页按语言切换显示）
  highlights?: string[] // 核心贡献要点（详情页摘要下方展示，可选）
  highlightsZh?: string[]
  doi?: string
  pdf?: string
  code?: string
  dataset?: string // 数据集下载链接（外链，如网盘）
  teaser?: string // teaser image or GIF path, e.g. '/uploads/teasers/neat.gif'
  projectSlug?: string
  image?: string
  bibtex?: string // BibTeX 引用条目，详情页展示并支持一键复制
  showcaseSlug?: string // 关联演示页 /showcase/[slug]
  blogId?: string // 关联博文 /blog/[id]
  demoVideo?: DemoVideo // 详情页内嵌播放的演示视频（可选）
  figures?: PubFigure[] // 「主要结果」区块：论文截图/结果图（可选）
  formulas?: PubFormula[] // 「核心公式」区块：KaTeX 渲染的关键公式（可选）
}

// 主要结果配图：截图或结果图，配双语图注。
export interface PubFigure {
  src: string // 站内图片路径，如 '/uploads/figures/intratomo/results.png'
  caption?: string
  captionZh?: string
}

// 核心公式：latex 为 KaTeX display 模式源码，可选编号与双语说明。
export interface PubFormula {
  latex: string
  label?: string // 公式编号/名称，如 'Eq. (1)'
  caption?: string
  captionZh?: string
}

// 演示视频：详情页「演示视频」区块内嵌播放（站内 mp4，与论文一同展示）。
export interface DemoVideo {
  src: string // 站内视频路径，如 '/uploads/showcase/xxx.mp4'
  poster?: string // 封面帧，如 '/uploads/showcase/xxx-poster.jpg'
  caption?: string
  captionZh?: string
}

// 作者列表中 "admin" 代表本人 Rui Li
export const me = 'Rui Li'
