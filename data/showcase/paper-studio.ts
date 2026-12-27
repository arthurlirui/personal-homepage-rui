import type { Showcase } from './types'

// 【工程项目】Paper Studio — 高水平论文编写智能体集群
// 真实项目：D:\Code\paper-studio（PCL 鹏城云脑科研合伙人·论文工作室）。
// 内容取自项目 README.md / docs/WEB.md；metrics 为 wiki/ 知识库真实统计
// （notes 1,627 篇、pdfs 920 篇，2026-12 统计）。无 UI 截图素材，版式以文字为主。
const showcase: Showcase = {
  id: 'paper-studio',
  category: 'engineering',
  kind: "startup",
  abstract: "A multi-agent swarm that walks a research idea through systematic survey, literature collection, innovation refinement, style profiling, and a 7-gate writing pipeline to a submission-ready manuscript, backed by a web system with daily top-venue briefings and a searchable paper wiki.",
  abstractZh: "多智能体集群把一个研究想法推进成可投稿的完整论文：系统性调研、论文收集、综述、创新凝练、风格画像到 7-Gate 写作流水线，并配套顶会论文每日简报与可检索论文知识库的 Web 系统。",
  keywords: ["LLM Agents","Academic Writing","Retrieval-Augmented Generation","Multi-Agent Systems","Paper Knowledge Base"],
  researchDirections: [],
  date: '2026-08',
  title: 'Paper Studio: Multi-Agent Paper Writing System',
  titleZh: 'Paper Studio · 论文编写智能体集群',
  tagline:
    'A multi-agent swarm that walks a research idea through systematic survey, literature collection, innovation refinement, style profiling, and a 7-gate writing pipeline, all the way to a submission-ready manuscript. Backed by a web system with daily top-venue briefings and a searchable paper wiki.',
  taglineZh:
    '多智能体集群把一个研究想法推进成可投稿的完整论文：写作前系统性调研 → 论文收集 → 综述 → 创新凝练 → 风格画像 → 7-Gate 写作流水线。配套 Web 系统：顶会论文每日简报 + 可检索的论文知识库。',
  tags: ['LLM Agents', 'Academic Writing', 'RAG', 'FastAPI', 'Python'],
  cover: {
    type: 'image',
    src: '/uploads/showcase/paper-studio/cover.svg',
    alt: 'Paper Studio seven-gate writing pipeline overview',
    altZh: 'Paper Studio 七级写作流水线概览',
    caption: 'Paper Studio: survey, collect, synthesize, innovate, style, and a gated writing pipeline.',
    captionZh: 'Paper Studio：调研、收集、综述、创新凝练、风格画像与逐级写作流水线。',
  },
  links: [
    { label: 'README', href: '/projects/paper-studio', icon: 'paper' },
  ],
  sections: [
    {
      title: 'From Idea to Submission',
      titleZh: '从想法到投稿',
      blocks: [
        {
          type: 'paragraph',
          text: 'Paper Studio is a multi-agent creation team for academic papers: it takes a research idea (or existing experimental data, or a manuscript needing major revision) and drives it through the full publishing workflow, from survey, collection, synthesis, innovation distillation, and style profiling to a gated writing pipeline that ends with a structured, well-argued draft meeting top-venue standards.',
          textZh:
            'Paper Studio 是一支面向学术论文的多智能体创作团队：输入一个研究想法（或已有实验数据、或需要大修的稿件），系统驱动全流程，从调研、收集、综述、创新凝练、风格画像，到逐级 Gate 的写作流水线，产出结构严谨、论证有力、符合顶会/顶刊标准的完整初稿。',
        },
        {
          type: 'bullets',
          items: [
            'One command end-to-end: research → collect → synthesize → innovate → style → Gate 0..5',
            'Six CLI modules: search / kb / analyze / template / write / proofread / export',
            'Academic sources: DBLP, Semantic Scholar, Crossref, arXiv, plus web search via Doubao FeedCoop',
            'Proofread with reviewer persona (--review), reference-grounded revision (--refs), and style metrics (--style)',
            'Export to LaTeX / PDF / DOCX / Markdown',
          ],
          itemsZh: [
            '一条命令端到端：research → collect → synthesize → innovate → style → Gate 0..5',
            '六大 CLI 模块：search / kb / analyze / template / write / proofread / export',
            '学术源：DBLP、Semantic Scholar、Crossref、arXiv，外加豆包网络搜索',
            '校对闭环：审稿人视角（--review）、对照参考文献修订（--refs）、风格度量（--style）',
            '导出 LaTeX / PDF / DOCX / Markdown',
          ],
        },
      ],
    },
    {
      title: 'The Paper Wiki Behind It',
      titleZh: '背后的论文知识库',
      blocks: [
        {
          type: 'paragraph',
          text: 'Every collected paper becomes a structured Chinese analysis note with metadata, a one-line summary, inferred innovations, and knowledge points, feeding both the writing agents and the web system. The wiki also stores the original PDFs, so downstream agents can quote from the true source instead of hallucinating.',
          textZh:
            '每篇收录的论文都会生成结构化中文解读笔记，含元数据、一句话概括、创新点与知识点，同时供给写作智能体与 Web 系统。知识库同步存档原始 PDF，下游智能体引用真实原文而非凭空编造。',
        },
        {
          type: 'metrics',
          items: [
            { label: '知识库分析笔记', labelEn: 'Wiki analysis notes', value: '1,627 篇', valueEn: '1,627' },
            { label: '收录论文 PDF', labelEn: 'Archived PDFs', value: '920 篇', valueEn: '920' },
            { label: 'CLI 模块', labelEn: 'CLI modules', value: '6 个', valueEn: '6' },
            { label: '写作流水线', labelEn: 'Writing gates', value: '7 级', valueEn: '7' },
          ],
        },
      ],
    },
    {
      title: 'Web System',
      titleZh: 'Web 系统',
      blocks: [
        {
          type: 'paragraph',
          text: 'A full web stack wraps the agents for daily research operations: top-venue paper briefings generated every day, a browsable paper wiki, AI-assisted writing sessions, and community collaboration, with RSS / Feishu / WeChat push channels. FastAPI + PostgreSQL backend, responsive frontend with a dedicated mobile route.',
          textZh:
            '完整的 Web 系统把智能体包装成日常科研工具：顶会论文每日简报、可浏览的论文 Wiki、AI 辅助写作会话与社区协作，支持 RSS / 飞书 / 微信多渠道推送。后端 FastAPI + PostgreSQL，前端桌面/移动端双路由。',
        },
        {
          type: 'bullets',
          items: [
            'Daily briefings: curated top-venue papers with one-click "add to wiki" and auto-generated Chinese notes',
            'Paper wiki: fuzzy-searchable notes, categories, and supplements',
            'Writing sessions driven by the same 7-gate engine',
            'Push channels: RSS feed, Feishu, and WeChat (mobile-first route at /m)',
          ],
          itemsZh: [
            '每日简报：精选顶会论文，一键入库并自动生成中文解读笔记',
            '论文 Wiki：模糊检索、分类浏览、补充材料',
            '写作会话：与 CLI 同源的 7-Gate 引擎驱动',
            '推送渠道：RSS、飞书、微信（移动端专属路由 /m）',
          ],
        },
      ],
    },
  ],
}

export default showcase
