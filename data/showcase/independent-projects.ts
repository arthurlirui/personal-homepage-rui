import type { Showcase, ShowcaseBlock, ShowcaseLink, ShowcaseSection } from './types'
import { startups } from '../startups'
import type { Startup } from '../startups'

// 独立项目合并项目页 — 汇总 SigTrading / AI for Education / Capmake / AIGC Studio
// 及其子项目，按类别整理为同一个 Project 页面；内容源保持 data/startups.ts，
// 原独立项目页（含 Paper Studio、AIforEducation 等）的详细内容一并合并于此。

function getStartup(id: string): Startup {
  const startup = startups.find((s) => s.id === id)
  if (!startup) throw new Error(`Missing startup ${id}`)
  return startup
}

/** 从一个 Startup 条目生成统一的项目内容块（描述 / 亮点 / 指标 / 技术栈 / 链接）。 */
function startupBlocks(id: string, extraLinks: ShowcaseLink[] = []): ShowcaseBlock[] {
  const s = getStartup(id)
  const active = s.status === 'active'
  const blocks: ShowcaseBlock[] = [
    {
      type: 'subheading',
      text: s.name,
      textZh: s.name,
      meta: `${s.role} · ${s.founded} · ${active ? 'Active' : 'Archived'}`,
      metaZh: `${s.role} · ${s.founded} · ${active ? '运营中' : '已归档'}`,
    },
    { type: 'paragraph', text: s.description, textZh: s.descriptionZh },
    { type: 'bullets', items: s.highlights, itemsZh: s.highlightsZh },
  ]

  if (s.metrics && s.metrics.length > 0) {
    blocks.push({ type: 'metrics', items: s.metrics })
  }

  blocks.push({
    type: 'paragraph',
    text: `Technology stack: ${s.techStack.join(', ')}`,
    textZh: `技术栈：${s.techStack.join('、')}`,
  })

  const links: ShowcaseLink[] = []
  if (s.website) links.push({ label: `${s.name} website`, href: s.website, icon: 'demo' })
  if (s.readmePath) links.push({ label: `${s.name} README`, href: `/projects/${s.id}`, icon: 'paper' })
  links.push(...extraLinks)
  if (links.length > 0) blocks.push({ type: 'links', items: links })

  return blocks
}

const sections: ShowcaseSection[] = [
  {
    title: 'AI Systems & Quantitative Trading',
    titleZh: 'AI 系统与量化交易',
    blocks: [
      {
        type: 'paragraph',
        text: 'Real-time AI systems built for production: SigTrading turns deep learning and multiview reconstruction into a trading platform and on-chain digital assets, while Quant Trading System is its flagship multi-strategy, multi-core trading engine.',
        textZh:
          '面向生产环境的实时 AI 系统：SigTrading 把深度学习与多视角重建转化为交易平台与链上数字资产，Quant Trading System 则是其多策略、多核的旗舰交易引擎。',
      },
      ...startupBlocks('sigtrading'),
      ...startupBlocks('quant-trading', [
        { label: 'Quant Trading blog series', href: '/blog/quant-trading-system', icon: 'paper' },
      ]),
    ],
  },
  {
    title: 'AI for Education',
    titleZh: 'AI 与教育',
    blocks: [
      {
        type: 'paragraph',
        text: 'Process-oriented AI coaching for skill education: instead of grading only the final artifact, these systems analyze the learner process and close the loop from expert technique to actionable feedback. AIforEducation is the monorepo of nine education × AI projects, and GestureCoach for Painting is its flagship coaching system.',
        textZh:
          '面向技能教育的过程式 AI 教练：不只评价最终作品，而是分析学习者的创作过程，并从专家技法闭环到可执行的反馈。AIforEducation 是九个「教育 + AI」子项目的 monorepo，GestureCoach for Painting 是其旗舰教练系统。',
      },
      ...startupBlocks('ai-for-education', [
        { label: 'AIforEducation GitHub', href: 'https://github.com/arthurlirui/AIforEducation', icon: 'github' },
      ]),
      {
        type: 'subheading',
        text: 'Nine Projects, One Mission',
        textZh: '九个项目，一个使命',
      },
      {
        type: 'paragraph',
        text: 'AIforEducation turns generative AI into teaching tools for art and history classrooms. Nine sub-projects are independently installable and runnable, plus a dark-gallery portal that showcases them all with in-browser Three.js/Canvas demos. A shared asset library (18 high-resolution classical paintings, model weights, IJCAI paper LaTeX) keeps everything consistent.',
        textZh:
          'AIforEducation 把生成式 AI 变成艺术与历史课堂的教学工具。九个子项目均可独立安装运行，另加深色美术馆风的门户长廊（浏览器内 Three.js/Canvas 实时演示）。共享素材库（18 张经典油画高清扫描、模型权重、IJCAI 论文 LaTeX）保证风格一致。',
      },
      {
        type: 'bullets',
        items: [
          'DotArtKit: 8 schools of dot art (pointillism, Ben-Day, op-art, phyllotaxis, Kusama…) with a desktop editor GUI',
          'OilPaintingStudio: LLM scripts → oil-painting keyframes → I2V shorts; single painting → YOLO segmentation + 3DGS → animated video',
          'OilPaintingPlatform: a FastAPI + Vue 3 teaching site with 12 styles, 28 prompt templates, 6 vision models (incl. free Pollinations) and a gallery',
          'ArtRealm3D: paintings deconstructed into multi-layer 3D scenes, procedural rendering, chapter tours and a quiz loop',
          'HistorySandbox: 4 scenarios × 6 acts of 3D historical sand-table rehearsal with an AI narrator and world-model interaction',
          'TechLearnStudio: docs/lecture notes → interactive web-slide learning platform (Python/Rust/Go/TS and signal/LLM courses)',
          'GestureCoach: MediaPipe hand tracking + improved DTW diagnosis + rule/LLM dual-channel feedback, with a Krita plugin',
          'AlgoHub: an agent-embedded universal algorithm hub with Probe SDK observation plus plugin/skill/dynamic-code capability layers',
          'AIforChinesePatterns: traditional Chinese motifs via Fourier (EFD) descriptors; LLM-generated PatternSpec → rule solving + Fourier rendering',
          'Portal: the monorepo gateway, a bilingual dark-gallery homepage with live in-browser demos for all nine projects',
        ],
        itemsZh: [
          'DotArtKit：8 种流派波点艺术（点彩/Ben-Day/欧普/叶序/草间弥生…），含桌面波点编辑器 GUI',
          'OilPaintingStudio：LLM 剧本 → 油画关键帧 → I2V 短片；单画 → YOLO 分割 + 3DGS → 动态视频',
          'OilPaintingPlatform：FastAPI + Vue 3 教学网站，12 风格、28 提示词模板、6 个视觉大模型（含免费 Pollinations）+ 画廊',
          'ArtRealm3D 艺境：名画解构为多层三维画层，程序化渲染零图片依赖，章节导览 + 测验闭环',
          'HistorySandbox 读史：4 剧本 × 6 幕历史三维沙盘推演，AI 讲解员 + 世界模型交互推演',
          'TechLearnStudio：文档/讲义 → 可交互网页 PPT 学习平台（Python/Rust/Go/TS 与信号/大模型专业课）',
          'GestureCoach：MediaPipe 手部跟踪 + 改进 DTW 诊断 + 规则/LLM 双通道反馈，附 Krita 插件',
          'AlgoHub：Agent 驱动通用算法中台，Probe SDK 观测 API + 插件/Skill/动态代码三层能力',
          'AIforChinesePatterns：傅里叶椭圆描述子表达中国传统纹样，LLM 生成 PatternSpec → 规则求解 + 傅里叶渲染',
          'Portal：全仓门户，深色美术馆风双语主页，九个项目均有浏览器内实时演示',
        ],
      },
      {
        type: 'gallery',
        cols: 3,
        images: [
          {
            type: 'image',
            src: '/uploads/showcase/aife/portal-home.png',
            alt: 'Portal dark-gallery homepage',
            altZh: 'Portal 深色美术馆风主页',
            caption: 'Portal · the monorepo gateway.',
            captionZh: 'Portal · 全仓门户。',
          },
          {
            type: 'image',
            src: '/uploads/showcase/aife/demo-artrealm3d.png',
            alt: 'ArtRealm3D live demo',
            altZh: '艺境实时演示',
            caption: 'ArtRealm3D 艺境.',
            captionZh: '艺境。',
          },
          {
            type: 'image',
            src: '/uploads/showcase/aife/demo-historysandbox.png',
            alt: 'HistorySandbox sand-table demo',
            altZh: '读史沙盘演示',
            caption: 'HistorySandbox 读史.',
            captionZh: '读史。',
          },
          {
            type: 'image',
            src: '/uploads/showcase/aife/demo-oilpaintingstudio.png',
            alt: 'OilPaintingStudio demo',
            altZh: '油画动态化演示',
            caption: 'OilPaintingStudio.',
            captionZh: '油画动态化。',
          },
          {
            type: 'image',
            src: '/uploads/showcase/aife/demo-oilpaintingplatform.png',
            alt: 'OilPaintingPlatform teaching site',
            altZh: '油画教学平台',
            caption: 'OilPaintingPlatform.',
            captionZh: '油画教学平台。',
          },
          {
            type: 'image',
            src: '/uploads/showcase/aife/demo-techlearnstudio.png',
            alt: 'TechLearnStudio interactive slides',
            altZh: '可交互学习平台',
            caption: 'TechLearnStudio.',
            captionZh: '可交互学习平台。',
          },
          {
            type: 'image',
            src: '/uploads/showcase/aife/demo-gesturecoach.png',
            alt: 'GestureCoach coaching interface',
            altZh: '手势教练界面',
            caption: 'GestureCoach.',
            captionZh: '绘画手势教练。',
          },
          {
            type: 'image',
            src: '/uploads/showcase/aife/demo-dotartkit.png',
            alt: 'DotArtKit live demo',
            altZh: '波点艺术实时演示',
            caption: 'DotArtKit.',
            captionZh: '波点艺术生成器。',
          },
          {
            type: 'image',
            src: '/uploads/showcase/aife/demo-algohub.png',
            alt: 'AlgoHub agent hub demo',
            altZh: '算法中台演示',
            caption: 'AlgoHub.',
            captionZh: 'Agent 算法中台。',
          },
          {
            type: 'image',
            src: '/uploads/showcase/aife/demo-fcp.png',
            alt: 'AIforChinesePatterns demo',
            altZh: '中国纹样生成演示',
            caption: 'AIforChinesePatterns.',
            captionZh: '中国传统纹样生成。',
          },
        ],
      },
      {
        type: 'gallery',
        cols: 2,
        images: [
          {
            type: 'image',
            src: '/uploads/showcase/aife-tour2.jpg',
            alt: 'ArtRealm3D chapter tour, later chapter',
            altZh: '艺境后续章节导览',
            caption: 'ArtRealm3D guided tour in a later chapter.',
            captionZh: '艺境后续章节的镜头导览。',
          },
          {
            type: 'image',
            src: '/uploads/showcase/aife-quiz.jpg',
            alt: 'ArtRealm3D quiz result screen',
            altZh: '艺境测验结果页',
            caption: 'The built-in quiz loop closes the teaching cycle.',
            captionZh: '内置测验闭环，打通教学环节。',
          },
          {
            type: 'image',
            src: '/uploads/showcase/aife-gesture.jpg',
            alt: 'GestureCoach oil-painting stroke demo',
            altZh: '绘画手势教练笔触演示',
            caption: 'GestureCoach diagnosing oil-painting brush strokes.',
            captionZh: '手势教练对油画笔触的诊断演示。',
          },
          {
            type: 'image',
            src: '/uploads/showcase/aife-dotart.jpg',
            alt: 'DotArtKit generated dot-art output',
            altZh: 'DotArtKit 波点艺术生成结果',
            caption: 'A DotArtKit output with learnable dot mappings.',
            captionZh: 'DotArtKit 生成结果，可学习波点映射。',
          },
        ],
      },
      ...startupBlocks('gesture-coach'),
    ],
  },
  {
    title: 'Digital Art & Web3',
    titleZh: '数字艺术与 Web3',
    blocks: [
      {
        type: 'paragraph',
        text: 'Blockchain digital art rooted in real scene data: Capmake bridges computational photography, neural rendering and on-chain collectibles.',
        textZh: '基于真实场景数据的区块链数字艺术：Capmake 连接计算摄影、神经渲染与链上数字藏品。',
      },
      ...startupBlocks('capmake'),
    ],
  },
  {
    title: 'AIGC Studio',
    titleZh: 'AIGC 内容工作室',
    blocks: [
      {
        type: 'paragraph',
        text: 'An umbrella platform for AI-generated content across image, 3D, video, narrative and manga. AIGC Studio encompasses three sub-studios that carry research-grade rendering into creative workflows.',
        textZh:
          '覆盖图像、三维、视频、叙事与漫画的 AI 生成内容总平台。AIGC Studio 下辖三个子工作室，把科研级渲染能力带入创意生产工作流。',
      },
      ...startupBlocks('aigc-studio'),
      {
        type: 'gallery',
        cols: 3,
        images: [
          {
            type: 'image',
            src: '/uploads/showcase/paper-studio/cover.svg',
            alt: 'Paper Studio cover',
            altZh: 'Paper Studio 封面',
            caption: 'Paper Studio · multi-agent paper writing system.',
            captionZh: 'Paper Studio · 多智能体论文写作系统。',
          },
          {
            type: 'image',
            src: '/uploads/showcase/story-studio/cover.svg',
            alt: 'Story Studio cover',
            altZh: 'Story Studio 封面',
            caption: 'Story Studio · AI-assisted narrative creation.',
            captionZh: 'Story Studio · AI 辅助叙事创作。',
          },
          {
            type: 'image',
            src: '/uploads/showcase/cosmic-studio/cover.svg',
            alt: 'Cosmic Studio cover',
            altZh: 'Cosmic Studio 封面',
            caption: 'Cosmic Studio · manga and comic generation.',
            captionZh: 'Cosmic Studio · AI 漫画生成。',
          },
        ],
      },
      ...startupBlocks('paper-studio', [
        { label: 'Paper Studio blog post', href: '/blog/paper-studio-research-workbench', icon: 'paper' },
        { label: 'Paper Studio live workbench', href: 'https://research.arthurlirui.com', icon: 'demo' },
      ]),
      {
        type: 'subheading',
        text: 'From Idea to Submission',
        textZh: '从想法到投稿',
      },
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
      {
        type: 'subheading',
        text: 'The Paper Wiki Behind It',
        textZh: '背后的论文知识库',
      },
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
      {
        type: 'subheading',
        text: 'Web System',
        textZh: 'Web 系统',
      },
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
      ...startupBlocks('story-studio'),
      ...startupBlocks('cosmic-studio'),
    ],
  },
  {
    title: 'Technical Capabilities',
    titleZh: '技术能力',
    blocks: [
      {
        type: 'bullets',
        items: [
          'AI Systems Engineering: real-time deep learning inference, low-latency signal pipelines, mainstream framework integration',
          '3D Reconstruction & Rendering: multiview capture, neural rendering, photo-realistic 3D asset generation',
          'AIGC & Content Creation: multi-modal AI generation for images, 3D, video, and interactive storytelling',
          'Productization: from research prototype to production system and creative platform',
        ],
        itemsZh: [
          'AI 系统工程：实时深度学习推理、低延迟信号管线、主流框架集成',
          '三维重建与渲染：多视角采集、神经渲染、照片级真实三维资产生成',
          'AIGC 与内容创作：图像、三维、视频与交互叙事的跨模态 AI 生成',
          '产品化：从科研原型到生产系统与创意平台',
        ],
      },
    ],
  },
  {
    title: 'Project Timeline',
    titleZh: '项目时间线',
    blocks: [
      {
        type: 'bullets',
        items: [
          '2018-05 · SigTrading: launched the real-time AI quantitative trading system for crypto exchanges',
          '2021-03 · Capmake: explored blockchain digital art, turning real-scene data into on-chain collectibles',
          '2024-06 · AIGC Studio: launched the umbrella AIGC platform with Paper Studio, Story Studio, and Cosmic Studio as sub-projects',
          '2024-06 · Paper Studio: built the interactive visualization toolkit for academic papers',
          '2024-09 · Story Studio: launched the AI-assisted narrative and storytelling creation platform',
          '2025-01 · Cosmic Studio: developed the AI-powered manga and comic generation platform',
          '2025-06 · AI for Education: started the process-oriented AI coaching initiative with GestureCoach for Painting',
        ],
        itemsZh: [
          '2018-05 · SigTrading：上线面向加密货币交易所的实时 AI 量化交易系统',
          '2021-03 · Capmake：探索区块链数字艺术，把真实场景数据转化为链上藏品',
          '2024-06 · AIGC Studio：上线 AIGC 总平台，下辖 Paper Studio、Story Studio、Cosmic Studio 子项目',
          '2024-06 · Paper Studio：构建学术论文交互式可视化与展示工具',
          '2024-09 · Story Studio：上线 AI 辅助叙事与故事创作平台',
          '2025-01 · Cosmic Studio：开发 AI 驱动的漫画生成平台',
          '2025-06 · AI for Education：启动过程式 AI 教练计划，首个落地项目为 GestureCoach 绘画手势教练',
        ],
      },
    ],
  },
]

const showcase: Showcase = {
  id: 'independent-projects',
  category: 'engineering',
  kind: 'startup',
  date: '2025-06',
  title: 'Independent Projects',
  titleZh: '独立项目',
  tagline:
    'From research to creative tools: AI systems, digital art, AI for education, and AIGC studios under one roof.',
  taglineZh: '从科研到创意工具：AI 系统、数字艺术、AI 教育与 AIGC 内容工作室汇总。',
  abstract:
    'Six independent initiatives spanning real-time AI trading, blockchain digital art, process-oriented AI coaching, and generative content studios, together with their sub-projects: SigTrading and Quant Trading System, AIforEducation and GestureCoach, Capmake, and AIGC Studio with Paper Studio, Story Studio, and Cosmic Studio. The page organizes them by discipline so their products, sub-studies, and milestones can be read in one place.',
  abstractZh:
    '六个独立项目，涵盖实时 AI 量化交易、区块链数字艺术、过程式 AI 教练与生成式内容工作室，及其子项目：SigTrading 与 Quant Trading System、AIforEducation 与 GestureCoach、Capmake，以及 AIGC Studio 旗下的 Paper Studio、Story Studio、Cosmic Studio。本页按方向整理，便于在一处浏览各项目产品、子研究与里程碑。',
  keywords: [
    'Independent Projects',
    'AI Systems',
    'Digital Art',
    'AI for Education',
    'AIGC Studio',
    'Creative Tools',
  ],
  researchDirections: ['inside-out-reconstruction', 'computational-imaging'],
  cover: {
    type: 'image',
    src: '/uploads/showcase/independent-projects/cover.svg',
    alt: 'Independent Projects overview: AI systems, AI for education, digital art, and AIGC Studio',
    altZh: '独立项目总览：AI 系统、AI 与教育、数字艺术与 AIGC Studio',
    caption: 'Independent projects grouped into four directions: AI systems, AI for education, digital art, and AIGC Studio.',
    captionZh: '独立项目按四大方向整理：AI 系统、AI 与教育、数字艺术与 AIGC Studio。',
  },
  links: [
    { label: 'SigTrading website', href: 'https://www.algotech.cc', icon: 'demo' },
    { label: 'Capmake website', href: 'https://www.capmake.com', icon: 'demo' },
    { label: 'AIforEducation GitHub', href: 'https://github.com/arthurlirui/AIforEducation', icon: 'github' },
  ],
  sections,
}

export default showcase
