// 博客数据 — 研究博客文章
//
// 已发布（status: 'published'）的文章必须提供 sections（双语章节内容块），
// 由 /blog/[id] 详情页渲染；coming-soon 文章仅出现在列表页。
// 章节内容块复用 data/showcase 的类型（paragraph / bullets / image / gallery /
// video / quote / metrics），图片视频素材放 public/uploads/blog/。

import type { ShowcaseSection } from './showcase'
import { quantTradingPosts } from './blogQuantTrading'
import { jepaPosts } from './blogJepa'
import { aiForEducationPosts } from './blogAiForEducation'
import { citySandboxPosts } from './blogCitySandbox'

export interface BlogLink {
  href: string
  label: string
  labelZh: string
}

export type BlogCategoryId =
  | 'robotics'
  | 'physical-simulation'
  | 'digital-twin'
  | 'imaging'
  | 'jepa'
  | 'game'
  | 'ai-for-art'
  | 'ai-for-education'
  | 'ai-tools'
  | 'quant-trading'

export interface BlogCategory {
  id: BlogCategoryId
  label: string
  labelZh: string
  description: string
  descriptionZh: string
}

export type BlogSeriesIcon = 'globe' | 'book' | 'wrench' | 'sparkles' | 'scan' | 'trading' | 'brain' | 'palette'

export interface BlogSeries {
  id: string
  title: string
  titleZh: string
  tagline: string
  taglineZh: string
  cover?: string
  icon: BlogSeriesIcon
  postIds: string[]
  status: 'active' | 'upcoming'
}

// 博客分类 — 侧边栏按此顺序展示，每篇博文通过 category 字段归属其一。
export const blogCategories: BlogCategory[] = [
  {
    id: 'robotics',
    label: 'Robotics',
    labelZh: '机器人',
    description: 'Tracking, teleoperation and embodied systems in the physical world.',
    descriptionZh: '面向真实世界的目标跟踪、遥操作与具身系统。',
  },
  {
    id: 'physical-simulation',
    label: 'Physical Simulation',
    labelZh: '物理仿真',
    description: 'Real-time fluids, physics solvers and procedural worlds.',
    descriptionZh: '实时流体、物理求解器与程序化世界。',
  },
  {
    id: 'digital-twin',
    label: 'Digital Twin',
    labelZh: '数字孪生',
    description: 'Reconstructing, compressing and operating dynamic 3D scenes.',
    descriptionZh: '把动态场景重建、压缩并用于可交互的三维孪生。',
  },
  {
    id: 'imaging',
    label: 'Imaging & Reconstruction',
    labelZh: '成像与重建',
    description: 'Computational imaging, tomography and neural rendering inverse problems.',
    descriptionZh: '计算成像、层析重建与神经渲染逆问题。',
  },
  {
    id: 'jepa',
    label: 'JEPA',
    labelZh: 'JEPA',
    description: 'Joint-Embedding Predictive Architectures, latent world models and the open-source ecosystem around them.',
    descriptionZh: '联合嵌入预测架构、隐空间世界模型，以及围绕它们的开源生态。',
  },
  {
    id: 'game',
    label: 'Game',
    labelZh: '游戏',
    description: 'Gameplay systems, AI-driven game creation and interactive worlds.',
    descriptionZh: '玩法系统、AI 驱动的游戏创作与交互世界。',
  },
  {
    id: 'ai-for-art',
    label: 'AI for Art',
    labelZh: 'AI 艺术',
    description: 'Generative and computational approaches to visual art and creative tools.',
    descriptionZh: '面向视觉艺术与创意工具的生成式与计算式探索。',
  },
  {
    id: 'ai-for-education',
    label: 'AI for Education',
    labelZh: 'AI 教育',
    description: 'Immersive art history, history sandboxes and interactive learning tools.',
    descriptionZh: '沉浸式艺术史、历史沙盘与可交互的学习工具。',
  },
  {
    id: 'ai-tools',
    label: 'AI Tools',
    labelZh: 'AI 工具',
    description: 'Full-stack pipelines and agents that speed up research and document work.',
    descriptionZh: '加速研究与文档工作的全栈流水线与智能体。',
  },
  {
    id: 'quant-trading',
    label: 'Quant Trading',
    labelZh: '量化交易',
    description: 'Exchange plumbing, strategy engines, execution and risk for automated markets.',
    descriptionZh: '自动交易市场的交易所接入、策略引擎、执行与风控系统。',
  },
]

// 专题系列 — 把多篇博文串成长期连载的主线，列表页以大卡片栏目呈现。
export const blogSeries: BlogSeries[] = [
  {
    id: 'city-sandbox-engineering',
    title: 'City Sandbox Engineering Notes',
    titleZh: '城市沙盘工程手记',
    tagline:
      'Geography, procedural districts, detailed landmarks, water, light and a repeatable capture pipeline: six source-grounded walks through Interactive 3D City Sandbox.',
    taglineZh:
      '从地理数据到楼群与地标，从水面、灯光到可复现录制：六篇源码分析，拆解 Interactive 3D City Sandbox 的实现。',
    cover: '/uploads/blog/city-sandbox/nanshan-night-copper.jpg',
    icon: 'globe',
    postIds: [
      'city-sandbox-browser-architecture',
      'city-sandbox-geodata-to-geometry',
      'city-sandbox-buildings-landmarks',
      'city-sandbox-water-ecology-motion',
      'city-sandbox-lighting-reflections',
      'city-sandbox-navigation-performance-capture',
    ],
    status: 'active',
  },
  {
    id: 'art-code-education',
    title: 'Art, Code & Education',
    titleZh: '艺术、代码与教育',
    tagline:
      'Nine research projects from one lab: generating art with algorithms, reading the painting process, and teaching with interactive systems.',
    taglineZh:
      '一个实验室的九个研究项目：用算法生成艺术、读懂绘画过程，并用可交互系统把方法带进课堂。',
    cover: '/uploads/blog/ai-for-education/portal-home.jpg',
    icon: 'palette',
    postIds: [
      'art-code-education-overview',
      'dotartkit-polka-dot-styles',
      'oilpaintingstudio-canvas3d',
      'oilpaintingplatform-prompt-studio',
      'chinese-patterns-fourier',
      'artrealm3d-immersive-painting',
      'historysandbox-world-model',
      'techlearnstudio-hyperframes',
      'gesturecoach-painting-process',
      'artilus-algohub-platform',
    ],
    status: 'active',
  },
  {
    id: 'jepa-notes',
    title: 'JEPA Research Notes',
    titleZh: 'JEPA 研究手记',
    tagline:
      'From masked latent prediction to open-source world models: a running field guide to the JEPA family and the repositories worth running today.',
    taglineZh: '从掩码隐空间预测到开源世界模型：持续梳理 JEPA 家族与当下值得跑起来的开源仓库。',
    cover: '/uploads/blog/jepa/ebjepa-architecture.jpg',
    icon: 'brain',
    postIds: ['jepa-introduction-landscape'],
    status: 'active',
  },
  {
    id: 'quant-trading-system',
    title: 'Inside the Trading Machine',
    titleZh: '量化交易系统拆解',
    tagline: 'How a multi-exchange, multi-core, LLM-augmented trading system is designed, built and operated, module by module.',
    taglineZh: '一个多交易所、多核、LLM 增强的量化交易系统是如何设计、搭起来并跑起来的：逐模块拆解。',
    cover: '/uploads/blog/quant-trading/ui-terminal.png',
    icon: 'trading',
    postIds: [
      'quant-trading-architecture',
      'quant-trading-exchanges',
      'quant-trading-strategies',
      'quant-trading-execution',
      'quant-trading-intelligence',
      'quant-trading-backtest-optimizer',
      'quant-trading-multicore',
      'quant-trading-interfaces',
    ],
    status: 'active',
  },
  {
    id: 'world-simulation-notes',
    title: 'World Simulation Notes',
    titleZh: '世界模拟手记',
    tagline: 'From reconstruction to a living simulated world: fluids, dynamic CT, sparse-view geometry and what comes next.',
    taglineZh: '从真实场景重建到可交互的模拟世界：流体仿真、动态 CT、稀疏视角几何，以及接下来的实验。',
    cover: '/uploads/blog/intertidal/intertidal-inlet.jpg',
    icon: 'globe',
    postIds: [
      'tidal-light-webgpu-water',
      'mat-gaussian-dynamic-ct',
      'polyhedron-sparse-view-ct',
      'point-ladder-tuning',
    ],
    status: 'active',
  },
  {
    id: 'tomography-notes',
    title: 'Tomography Notes',
    titleZh: '层析成像手记',
    tagline:
      'Five papers on seeing inside: self-supervised priors, adaptive representations and continuous-time Gaussians for ill-posed CT.',
    taglineZh:
      '五篇论文串起透视内部的一条主线：自监督先验、自适应表征与连续时间高斯，求解病态 CT 逆问题。',
    cover: '/uploads/showcase/ct-rose-t10-poster.jpg',
    icon: 'scan',
    postIds: [
      'tomography-notes-overview',
      'intratomo-self-supervised-tomography',
      'neat-neural-adaptive-tomography',
      'adaptive-diff-grids-cryo-et',
      'polyhedron-sparse-view-ct',
      'mat-gaussian-dynamic-ct',
    ],
    status: 'active',
  },
  {
    id: 'paper-deep-dives',
    title: 'Paper Deep Dives',
    titleZh: '论文深读系列',
    tagline: 'Every paper told end to end: the problem, the core idea, the results and the limits.',
    taglineZh: '每篇论文都讲清来龙去脉：问题、核心想法、实验结果与局限。',
    cover: '/uploads/teasers/neat2.png',
    icon: 'book',
    postIds: [
      'mat-gaussian-dynamic-ct',
      'polyhedron-sparse-view-ct',
      'uav-long-term-following',
      'point-ladder-tuning',
      'cwc-dnerf-compact-dynamic-nerf',
      'haptic-twin-telecooperation',
      'adaptive-diff-grids-cryo-et',
      'neat-neural-adaptive-tomography',
      'neural-adaptive-scene-tracing',
      'shape-reflectance-diff-rendering',
      'intratomo-self-supervised-tomography',
      'reflection-separation-polarization',
      'light-field-entropy-rate-segmentation',
      'cluster-sensing-superpixel',
    ],
    status: 'active',
  },
  {
    id: 'ai-native-tools',
    title: 'AI Native Tools',
    titleZh: 'AI 原生工具',
    tagline: 'Document pipelines, research copilots and the tooling built around research work itself.',
    taglineZh: '文档转换流水线、科研助手，以及围绕研究工作本身打造的工具。',
    cover: '/uploads/blog/anydoc-converter/ui-formats.jpg',
    icon: 'wrench',
    postIds: ['anydoc-converter', 'paper-studio-research-workbench'],
    status: 'active',
  },
  {
    id: 'game-ai-art-lab',
    title: 'Game & AI Art Lab',
    titleZh: '游戏与 AI 艺术实验室',
    tagline: 'Playable worlds, generated art and experiments where simulation meets creative coding.',
    taglineZh: '可玩的模拟世界、生成艺术，以及模拟与创意编程交汇处的实验记录。',
    icon: 'sparkles',
    postIds: [],
    status: 'upcoming',
  },
]

export function getBlogCategory(id: BlogCategoryId): BlogCategory {
  return blogCategories.find((c) => c.id === id) ?? blogCategories[0]
}

export interface BlogPost {
  id: string
  title: string
  titleZh: string
  excerpt: string
  excerptZh: string
  date: string
  tags: string[]
  category: BlogCategoryId
  readTime: string
  status: 'published' | 'coming-soon'
  cover?: string
  sections?: ShowcaseSection[]
  links?: BlogLink[]
}

export const blogPosts: BlogPost[] = [
  ...citySandboxPosts,
  ...aiForEducationPosts,
  ...jepaPosts,
  ...quantTradingPosts,
  {
    id: 'anydoc-converter',
    title: 'AnyDocConverter: From PDF and Images to Editable Documents',
    titleZh: 'AnyDocConverter：从 PDF 与图片到可编辑文档',
    excerpt:
      'AnyDocConverter is a full-stack document conversion platform: eight target formats, built-in OCR, a Parse to DocumentModel to Generate pipeline, twelve PDF tools and a companion tool that turns pages into HTML/CSS. This post walks through the algorithms, with diagrams and a recorded demo.',
    excerptZh:
      'AnyDocConverter 是一个全栈文档转换平台：八种目标格式、内置 OCR、Parse 到 DocumentModel 再到 Generate 的三阶段流水线、十二个 PDF 工具，以及把版面转成 HTML/CSS 的配套工具。本文用示意图拆解算法，并附一段实录演示。',
    date: '2026-12',
    tags: ['Document AI', 'PDF', 'OCR', 'Layout Analysis', 'Full Stack'],
    category: 'ai-tools',
    readTime: '11 min',
    status: 'published',
    cover: '/uploads/blog/anydoc-converter/ui-formats.jpg',
    sections: [
      {
        title: 'What the Platform Converts',
        titleZh: '这个平台能转换什么',
        blocks: [
          {
            type: 'paragraph',
            text: 'AnyDocConverter converts PDFs and images into DOCX, PPTX, XLSX, HTML, JPG, PNG, Markdown and TXT from a browser. Digital PDFs keep their text layer and font metadata; scanned pages, photos and screenshots go through OCR. The same task system also runs twelve iLovePDF-style tools such as merge, split, compress, watermark and protect. A companion subproject, Vision2Code, turns a page layout into editable HTML/CSS.',
            textZh:
              'AnyDocConverter 在浏览器里把 PDF 和图片转换为 DOCX、PPTX、XLSX、HTML、JPG、PNG、Markdown 与 TXT。数字 PDF 保留文本层与字体元数据；扫描页、照片和截图走 OCR。同一套任务系统还提供十二个 iLovePDF 风格工具，例如合并、拆分、压缩、水印与加密。配套子项目 Vision2Code 则把页面版面转成可编辑的 HTML/CSS。',
          },
          {
            type: 'gallery',
            cols: 3,
            images: [
              {
                type: 'image',
                src: '/uploads/blog/anydoc-converter/ui-home.jpg',
                alt: 'AnyDocConverter home page with upload dropzone',
                altZh: 'AnyDocConverter 首页与文件上传区',
                caption: 'Home: drag a PDF or image into the dropzone.',
                captionZh: '首页：把 PDF 或图片拖进上传区。',
              },
              {
                type: 'image',
                src: '/uploads/blog/anydoc-converter/ui-formats.jpg',
                alt: 'Format grid after upload: Word, Excel, PowerPoint, HTML, Markdown and more',
                altZh: '上传后展示目标格式网格：Word、Excel、PowerPoint、HTML、Markdown 等',
                caption: 'After upload: pick a target format and tune OCR, layout and image parameters.',
                captionZh: '上传之后：选择目标格式，并调整 OCR、版面与图片参数。',
              },
              {
                type: 'image',
                src: '/uploads/blog/anydoc-converter/ui-result.jpg',
                alt: 'Conversion result page with summary and download button',
                altZh: '转换结果页：文件摘要与下载按钮',
                caption: 'Result page: task status, file summary and download.',
                captionZh: '结果页：任务状态、文件摘要与下载。',
              },
            ],
          },
          {
            type: 'metrics',
            items: [
              { label: '目标格式', labelEn: 'Target formats', value: '8 种', valueEn: '8' },
              { label: 'OCR 引擎', labelEn: 'OCR engines', value: '2 套', valueEn: '2' },
              { label: 'PDF 工具', labelEn: 'PDF tools', value: '12 个', valueEn: '12' },
              { label: '结构化阶段', labelEn: 'Structure stages', value: '3 段', valueEn: '3' },
            ],
          },
          {
            type: 'paragraph',
            text: 'The clip below was recorded from the local build at 1280 x 800. It uploads a two-page demo report, converts it to Word, then converts the same file to Markdown and shows the result page. The demo PDF deliberately contains a title, a paragraph, a bordered table, an embedded chart and a two-column section, so the layout pipeline has something to anchor on.',
            textZh:
              '下面这段视频录自本地构建，分辨率 1280 x 800。视频先上传一份两页演示报告并转成 Word，再把同一份文件转成 Markdown 并展示结果页。演示 PDF 里特意放了标题、段落、带边框表格、内嵌图表和双栏正文，让版面流水线每一步都有内容可处理。',
          },
          {
            type: 'video',
            media: {
              type: 'video',
              src: '/uploads/blog/anydoc-converter/anydoc-demo.mp4',
              poster: '/uploads/blog/anydoc-converter/anydoc-demo-poster.jpg',
              caption: 'Demo: upload a PDF, convert to DOCX and Markdown, open the download page.',
              captionZh: '演示：上传 PDF，转成 DOCX 与 Markdown，并打开下载页。',
            },
          },
          {
            type: 'gallery',
            cols: 2,
            images: [
              {
                type: 'image',
                src: '/uploads/blog/anydoc-converter/demo-source-p1.png',
                alt: 'Page 1 of the demo PDF with title, overview, bordered table and key takeaways',
                altZh: '演示 PDF 第 1 页：标题、概述、带边框表格与要点',
                caption: 'Demo PDF, page 1: title, paragraph, bordered table and bullets.',
                captionZh: '演示 PDF 第 1 页：标题、段落、带边框表格与要点。',
              },
              {
                type: 'image',
                src: '/uploads/blog/anydoc-converter/demo-source-p2.png',
                alt: 'Page 2 of the demo PDF with two-column text, embedded chart and caption',
                altZh: '演示 PDF 第 2 页：双栏正文、内嵌图表与图注',
                caption: 'Demo PDF, page 2: two-column text, an embedded chart and its caption.',
                captionZh: '演示 PDF 第 2 页：双栏正文、内嵌图表与图注。',
              },
            ],
          },
        ],
      },
      {
        title: 'Architecture and Task Pipeline',
        titleZh: '系统架构与任务流水线',
        blocks: [
          {
            type: 'paragraph',
            text: 'The platform is split into three layers that can scale independently. Nginx on port 80 routes / to a Next.js 14 single-page app and /api/* to a FastAPI service. FastAPI keeps task and file metadata in PostgreSQL through async SQLAlchemy, while source uploads and converted results live on the local filesystem under UUID-derived names. A Celery worker consumes conversions and tools queues from Redis and calls the algorithm package; PaddleOCR or Tesseract is invoked only when a page needs OCR.',
            textZh:
              '平台拆成三层，可以各自扩展。Nginx 监听 80 端口，把 / 路由到 Next.js 14 单页应用，把 /api/* 路由到 FastAPI 服务。FastAPI 通过异步 SQLAlchemy 把任务与文件元数据存进 PostgreSQL，上传源文件和转换结果则以 UUID 派生的文件名落在本地磁盘。Celery worker 从 Redis 消费 conversions 与 tools 两个队列并调用算法包；只有页面需要 OCR 时才会调用 PaddleOCR 或 Tesseract。',
          },
          {
            type: 'image',
            media: {
              type: 'image',
              src: '/uploads/blog/anydoc-converter/anydoc-architecture.svg',
              alt: 'Service architecture: Nginx, Next.js, FastAPI, Celery worker, Redis, PostgreSQL, local files and OCR engines',
              altZh: '服务架构：Nginx、Next.js、FastAPI、Celery worker、Redis、PostgreSQL、本地文件与 OCR 引擎',
              caption: 'Services: Nginx fronts the SPA and API; Celery owns the slow work.',
              captionZh: '服务关系：Nginx 在前，Celery 负责耗时的转换与工具任务。',
            },
          },
          {
            type: 'bullets',
            items: [
              'Upload returns a file_id; /convert creates a Task row, commits it, then dispatches perform_conversion.delay(...) so the worker can see the row.',
              'The worker runs algo.pipeline.convert, saves the result file, and updates status, progress and result paths; the frontend polls /tasks/{id} until completed or failed.',
              'GET /download/{id} accepts the Task id; result.file_id is intentionally the task id so one handle reaches the output.',
              '/convert/sync runs the same pipeline in-process, which is how local development works without Redis or Celery.',
            ],
            itemsZh: [
              '上传返回 file_id；/convert 先创建并提交 Task 行，再派发 perform_conversion.delay(...)，保证 worker 能查到这条记录。',
              'worker 执行 algo.pipeline.convert，保存结果文件，再更新 status、progress 与结果路径；前端轮询 /tasks/{id} 直到 completed 或 failed。',
              'GET /download/{id} 接受 Task id；result.file_id 故意返回任务 id，一个句柄就能取到产物。',
              '/convert/sync 在进程内跑同一条流水线，本地开发不启动 Redis 与 Celery 时用它。',
            ],
          },
          {
            type: 'paragraph',
            text: 'The stack is FastAPI with Pydantic v2 and SQLAlchemy 2.0, Celery with Redis, Next.js 14 with TailwindCSS and Zustand, and PyMuPDF, python-docx, python-pptx, openpyxl and pdf2docx on the algorithm side. The repository was built with a multi-agent workflow: six OpenClaw agents handled product, backend, frontend, algorithm, DevOps and review, while Claude Code implemented tasks and specialist agents reviewed diffs against a shared checklist.',
            textZh:
              '技术栈是 FastAPI 加 Pydantic v2 与 SQLAlchemy 2.0、Celery 加 Redis、Next.js 14 加 TailwindCSS 与 Zustand，算法侧使用 PyMuPDF、python-docx、python-pptx、openpyxl 与 pdf2docx。仓库由一个多智能体工作流搭建：六个 OpenClaw 智能体分别负责产品、后端、前端、算法、运维与评审，Claude Code 执行编码任务，专业智能体按统一清单审查改动。',
          },
          {
            type: 'quote',
            text: 'The REST layer is a thin shell around one function: algo.pipeline.convert(file_path, target_format, params, output_dir). Every converter is a stateless module-level function with the same signature.',
            textZh: 'REST 层只是一个薄壳，核心是一个函数：algo.pipeline.convert(file_path, target_format, params, output_dir)。每个转换器都是同签名的无状态模块级函数。',
          },
        ],
      },
      {
        title: 'Digital PDF Parsing and OCR',
        titleZh: '数字 PDF 解析与 OCR 分支',
        blocks: [
          {
            type: 'paragraph',
            text: 'The pipeline starts with a cheap probe. If the input is an image by extension, it goes to OCR. For a PDF, it samples up to the first three pages and checks whether get_text("text") returns more than ten characters. A text layer sends the file down the digital path with PyMuPDF; an empty result sends it down the OCR path. Params can also force OCR on a digital PDF. The chosen path matters because the two inputs carry different information: a digital PDF has exact glyph positions, fonts and line drawings, while a scan only has pixels.',
            textZh:
              '流水线先做一次开销很小的探测。输入扩展名是图片就走 OCR；是 PDF 就抽样前 3 页，看 get_text("text") 是否返回超过 10 个字符。有文本层就走 PyMuPDF 的数字 PDF 路径，返回为空就走 OCR 路径；参数也可以强制对数字 PDF 启用 OCR。路径之所以重要，是因为两类输入携带的信息不同：数字 PDF 有精确的字形位置、字体与线条矢量，扫描件只有像素。',
          },
          {
            type: 'image',
            media: {
              type: 'image',
              src: '/uploads/blog/anydoc-converter/anydoc-pipeline.svg',
              alt: 'Pipeline: input probe routes to Parse, DocumentModel, Generate or legacy converters',
              altZh: '流水线：输入探测后分别进入 Parse、DocumentModel、Generate 或旧转换器',
              caption: 'One entry point, two paths: structured generation for DOCX, PPTX, HTML and Markdown, legacy converters for the rest and as fallback.',
              captionZh: '一个入口、两条路径：DOCX、PPTX、HTML、Markdown 走结构化生成，其余格式与回退走旧转换器。',
            },
          },
          {
            type: 'paragraph',
            text: 'On the digital path PyMuPDF get_text("dict") gives blocks, lines and spans. Each span becomes a TextRun with text, font name, size, bold (by keywords such as bold, black, heavy or demibold) and color converted from PyMuPDF integer to #RRGGBB. Images are extracted through get_images(full=True), with a 150 DPI page crop as fallback. Headings are inferred purely from geometry: the median font size of text blocks is computed, and blocks above 1.8x, 1.5x or 1.2x that median become H1, H2 or H3. Blocks whose bottom edge lies in the top 10 percent of the page become headers, and blocks starting in the bottom 10 percent become footers.',
            textZh:
              '数字 PDF 路径里，PyMuPDF 的 get_text("dict") 给出 block、line 与 span。每个 span 变成一个 TextRun，记录文本、字体名、字号、是否粗体（按 bold、black、heavy、demibold 等关键词判断）以及由 PyMuPDF 整数转成的 #RRGGBB 颜色。图片通过 get_images(full=True) 提取，失败时用 150 DPI 页面裁剪兜底。标题层级完全由几何信息推断：先算文本块字号的中位数，超过中位数 1.8 倍、1.5 倍、1.2 倍的块分别标为 H1、H2、H3。底边落在页面顶部 10% 内的块标为页眉，顶边落在底部 10% 内的块标为页脚。',
          },
          {
            type: 'image',
            media: {
              type: 'image',
              src: '/uploads/blog/anydoc-converter/anydoc-layout-analysis.svg',
              alt: 'Three layout decisions: input probe, table geometry from clustered lines, heading ladder and reading order',
              altZh: '三项版面决策：输入探测、线条聚类检测表格、字号阶梯与阅读顺序',
              caption: 'Table detection clusters horizontal and vertical lines and rectangles on the page; reading order splits two columns at x = 0.5.',
              captionZh: '表格检测对页面上的横竖线条和矩形做聚类；阅读顺序在 x = 0.5 处拆开双栏。',
            },
          },
          {
            type: 'paragraph',
            text: 'Table detection is geometric rather than learned. It scans page.get_drawings(), collects every horizontal and vertical line plus the edges of rectangles, clusters coordinates within a 3 pt tolerance, and treats the sorted lines as a grid: rows equal |h_lines| - 1 and columns equal |v_lines| - 1. Each cell collects the text runs of any text block whose centre falls inside its bbox, and row 0 is marked as a header. Reading order is also geometric: with one column, blocks sort by top edge; when two text blocks overlap vertically but not horizontally, the page is split at x = 0.5 into left and right columns, each sorted by top edge. Headers and footers at the page margins stay in the IR as their own block types.',
            textZh:
              '表格检测走几何路线而不是学习模型。它扫描 page.get_drawings()，收集所有横线与竖线以及矩形的四条边，把容差 3 pt 内的坐标聚成一组，按排序后的线条切格子：行数等于 |h_lines| - 1，列数等于 |v_lines| - 1。每个格子收集中心点落在自身 bbox 内的文本块 runs，第 0 行标成表头。阅读顺序同样靠几何：单栏时按顶边排序；若两个文本块纵向重叠但横向不重叠，就在 x = 0.5 处拆成左右两栏，栏内再按顶边排序。页面边缘的页眉页脚以独立块类型留在 IR 里。',
          },
          {
            type: 'paragraph',
            text: 'The OCR path prefers PaddleOCR PP-Structure with layout, table and OCR enabled in one call. Each returned region has a bbox, a type and either OCR lines or table HTML. Titles become heading blocks, text becomes runs with a confidence filter, figures become image blocks, and table HTML is parsed with regular expressions into TableCell rows and columns, preserving colspan and rowspan and marking header rows. If PaddleOCR is not installed or raises, the parser falls back to PyMuPDF get_textpage_ocr, which is backed by Tesseract and returns plain text blocks only. A third adapter layer for text-oriented converters can preprocess hard images: EXIF transpose, LANCZOS upscale (at least 2x in hard mode), contrast and sharpness enhancement, grayscale autocontrast, median filtering and optional binarization at 170 or 180. Recognized boxes are grouped into lines by sorting on y / 12, merging boxes within 14 px of the running line centre, then sorting by x inside each line.',
            textZh:
              'OCR 路径优先用 PaddleOCR PP-Structure，一次调用同时开启版面、表格与 OCR。每个返回区域带 bbox、类型，以及 OCR 行或表格 HTML。标题变成标题块，文本变成带置信度过滤的 runs，图片变成图像块，表格 HTML 用正则解析成 TableCell 的行列结构，保留 colspan 与 rowspan 并标出表头行。PaddleOCR 未安装或报错时，解析器回退到 PyMuPDF 的 get_textpage_ocr（底层是 Tesseract），只返回纯文本块。面向文本类转换器的第三层适配器可以预处理困难图像：EXIF 方向修正、LANCZOS 放大（hard 模式至少 2 倍）、对比度与锐度增强、灰度自动对比度、中值滤波以及阈值 170 或 180 的可选二值化。识别框按 y / 12 排序分桶，把行中心 14 px 以内的框并成同一行，行内再按 x 排序。',
          },
          {
            type: 'image',
            media: {
              type: 'image',
              src: '/uploads/blog/anydoc-converter/anydoc-ocr.svg',
              alt: 'OCR path: PP-Structure regions map to DocumentModel blocks, with PyMuPDF OCR fallback and image preparation chain',
              altZh: 'OCR 路径：PP-Structure 区域映射到 DocumentModel 块，附 PyMuPDF OCR 回退与图像预处理链',
              caption: 'PP-Structure returns regions and table HTML; the parser maps them into the same block types as the digital path.',
              captionZh: 'PP-Structure 返回区域与表格 HTML，解析器把它们映射成与数字路径相同的块类型。',
            },
          },
        ],
      },
      {
        title: 'The Typed DocumentModel Layer',
        titleZh: '有类型的 DocumentModel 中间层',
        blocks: [
          {
            type: 'paragraph',
            text: 'The design borrows one idea from MinerU, Docling and SmolDocling: separate parsing from generation with a typed intermediate representation. DocumentModel is a Pydantic tree of pages and layout blocks. Every block carries a block type (text, title, list, table, image, formula, header, footer or caption), a normalized BBox with x0, y0, x1 and y1 in [0, 1], a reading_order index, plus runs or a table, image or formula payload. Because coordinates are normalized, the parser does not care about output DPI and the generator does not care about the source format. Reading order is a first-class field computed once during parsing; page.sorted_blocks simply sorts by it.',
            textZh:
              '设计借鉴了 MinerU、Docling 与 SmolDocling 的一个共识：用有类型的中间表示把解析与生成隔开。DocumentModel 是一棵由 Page 与版面块组成的 Pydantic 树。每个块带块类型（text、title、list、table、image、formula、header、footer、caption）、归一化到 [0, 1] 的 BBox、reading_order 索引，以及 runs 或表格、图片、公式载荷。坐标归一化之后，解析不关心输出 DPI，生成也不关心源格式。阅读顺序在解析阶段计算一次并作为一等字段保存，page.sorted_blocks 只按它排序。',
          },
          {
            type: 'image',
            media: {
              type: 'image',
              src: '/uploads/blog/anydoc-converter/anydoc-document-model.svg',
              alt: 'DocumentModel IR: page blocks, BBox, TextRun and TableBlock schema',
              altZh: 'DocumentModel 中间表示：页面块、BBox、TextRun 与 TableBlock 结构',
              caption: 'One page on the left, one schema on the right: normalized boxes, reading order, run-level font metadata and merged table cells.',
              captionZh: '左边是一页文档，右边是结构定义：归一化坐标、阅读顺序、run 级字体元数据与合并单元格。',
            },
          },
          {
            type: 'bullets',
            items: [
              'BBox is four floats in [0, 1] with width, height and centre helpers, so 595 x 842 pt and a 200 DPI raster share one coordinate system.',
              'TextRun keeps text, font_name, font_size, bold, italic, underline, color and a reserved baseline_offset for superscript or subscript.',
              'TableCell stores row, col, rowspan, colspan, runs and is_header; TableBlock.cell_at resolves merged coverage, so generators do not repeat merge math.',
              'ImageBlock holds raw bytes or a path plus format, and FormulaBlock keeps LaTeX plus an inline flag for future OMML conversion.',
            ],
            itemsZh: [
              'BBox 是 [0, 1] 内的四个浮点数，附带宽高与中心点计算，595 x 842 pt 页面和 200 DPI 位图因此共用一套坐标系。',
              'TextRun 保存 text、font_name、font_size、bold、italic、underline、color，并预留 baseline_offset 给上下标。',
              'TableCell 保存 row、col、rowspan、colspan、runs 与 is_header；TableBlock.cell_at 负责解析合并覆盖，生成器不用重复算合并。',
              'ImageBlock 保存原始字节或路径加格式，FormulaBlock 保存 LaTeX 与 inline 标志，为未来的 OMML 转换留位。',
            ],
          },
        ],
      },
      {
        title: 'Format-Specific Generation and Fallbacks',
        titleZh: '按格式本性的生成与回退',
        blocks: [
          {
            type: 'paragraph',
            text: 'The generator strategy follows the nature of each output. DOCX is reflowable, so it becomes a semantic flow: titles map to Word headings at their inferred level, text blocks become paragraphs with run-level font name, size, bold, italic, underline and color, and table blocks become Word tables with merged cells and bold headers. Images are inserted at a width scaled from the normalized bbox and clamped between 1.0 and 6.5 inches. When a page is detected as multi-column, a new section sets w:cols with a 720 twip gap; CJK text gets w:eastAsia set to the fallback font so Chinese does not render as boxes.',
            textZh:
              '生成策略顺着每种产物的本性来。DOCX 是可重排格式，所以走语义流：标题按推断层级映射成 Word Heading，文本块变成保留 run 级字体名、字号、粗体、斜体、下划线、颜色的段落，表格变成支持合并单元格与表头加粗的 Word 表格。图片按归一化 bbox 计算宽度插入，并限制在 1.0 到 6.5 英寸之间。检测到多列时，新建分节并用 OOXML 的 w:cols 设置 720 twip 栏间距；中文文本通过 w:eastAsia 指定回退字体，避免显示成方块。',
          },
          {
            type: 'image',
            media: {
              type: 'image',
              src: '/uploads/blog/anydoc-converter/anydoc-generators.svg',
              alt: 'Four generators: DOCX semantic flow, PPTX absolute canvas, HTML semantic with base64 images, Markdown plain text',
              altZh: '四个生成器：DOCX 语义流、PPTX 绝对定位画布、带 base64 图片的 HTML、纯文本 Markdown',
              caption: 'DOCX reflows, PPTX places, HTML packs into one file, Markdown stays diffable.',
              captionZh: 'DOCX 重排，PPTX 定位，HTML 打成单文件，Markdown 保持可 diff。',
            },
          },
          {
            type: 'bullets',
            items: [
              'PPTX is a fixed canvas: one slide per source page, slide size set from page points with 1 pt = 12,700 EMU, text boxes placed at the normalized bbox, tables positioned and merged, images placed at their original rectangle, run font size and color preserved.',
              'HTML outputs one section.page per page, semantic h1 to h6 and p tags, inline span styles for runs, tables with thead, tbody, rowspan and colspan, images embedded as data:image/png;base64, and CSS column-count for multi-column pages.',
              'Markdown skips headers and footers, emits # to ###### from heading_level, keeps bold and italic runs, flattens merged cells into GFM tables, writes images into a *_images folder and separates pages with a horizontal rule.',
              'XLSX still uses PyMuPDF find_tables: each detected table becomes a sheet named PageN_TableM under Excel’s 31-character limit; pages without tables fall back to one text line per cell.',
            ],
            itemsZh: [
              'PPTX 是固定画布：每个源页面一张幻灯片，尺寸按页面的 pt 乘 12,700 EMU 设置，文本框按归一化 bbox 放置，表格定位并合并单元格，图片按原始矩形放置，保留 run 级字号与颜色。',
              'HTML 每页输出一个 section.page，使用语义化 h1 到 h6 与 p 标签、行内 span 样式保留 runs、表格保留 thead、tbody、rowspan、colspan，图片以 data:image/png;base64 内嵌，多列页面用 CSS column-count。',
              'Markdown 跳过页眉页脚，按 heading_level 输出 # 到 ######，保留粗体与斜体 runs，把合并单元格展平成 GFM 表格，图片写入 *_images 目录，页面之间用分隔线隔开。',
              'XLSX 仍走 PyMuPDF find_tables：每张检测到的表格生成名为 PageN_TableM 的工作表（受 Excel 31 字符限制），没有表格的页面回退为每行文本一个单元格。',
            ],
          },
          {
            type: 'paragraph',
            text: 'JPG, PNG and TXT keep their legacy converters, and every structured format falls back to its old converter if anything raises. That includes the OCR path for scanned pages: to_docx_converter can write OCR lines as editable paragraphs, and to_html_converter can emit a minimal text HTML for image inputs. The fallback design is why the structured pipeline could replace the old path for DOCX, PPTX, HTML and Markdown without breaking existing API callers: same request shape, higher ceiling, graceful degradation.',
            textZh:
              'JPG、PNG、TXT 继续使用旧转换器，结构化路径一旦抛错也会回退到旧转换器。扫描页的 OCR 路径同理：to_docx_converter 能把 OCR 行写成可编辑段落，to_html_converter 能为图片输入输出最小文本 HTML。正是这层回退让结构化流水线可以替换 DOCX、PPTX、HTML、Markdown 的旧路径而不破坏现有调用方：请求形式不变，上限更高，失败时优雅降级。',
          },
        ],
      },
      {
        title: 'The PDF Tool Suite and Vision2Code',
        titleZh: 'PDF 工具集与 Vision2Code',
        blocks: [
          {
            type: 'paragraph',
            text: 'Around the conversion core sits a 12-tool PDF suite: merge, split, organize, remove-pages and rotate for page organization; compress and repair for optimization; page-numbers, watermark and crop for editing; unlock and protect for security. Protect supports AES-256 and a permission bitmask. Every tool takes ordered input paths, a typed Pydantic options object and an output directory, and returns one file: multi-output splits are zipped. Tool tasks reuse the same Task row, polling endpoint and download endpoint as conversions, with a non-null tool column telling the frontend to label them as tools. Password options travel only through the Celery message and are stripped from task.options before persistence.',
            textZh:
              '转换核心之外是一套 12 个工具的 PDF 工具集：页面整理有 merge、split、organize、remove-pages、rotate；优化有 compress、repair；编辑有 page-numbers、watermark、crop；安全有 unlock、protect。Protect 支持 AES-256 与权限位掩码。每个工具接收有序输入路径、有类型的 Pydantic 选项对象与输出目录，且永远返回单个文件，多输出的 split 会打包成 zip。工具任务复用与转换相同的 Task 行、轮询接口和下载接口，用非空的 tool 列告诉前端按工具文案展示。密码选项只经 Celery 消息传递，持久化 task.options 之前会被剥离。',
          },
          {
            type: 'image',
            media: {
              type: 'image',
              src: '/uploads/blog/anydoc-converter/anydoc-tools.svg',
              alt: 'Twelve PDF tools grouped as Organize, Optimize, Edit and Security',
              altZh: '十二个 PDF 工具按 Organize、Optimize、Edit、Security 分组',
              caption: 'Twelve tools in four categories, all sharing the same queued to processing to completed lifecycle.',
              captionZh: '四类共十二个工具，共用同一条 queued 到 processing 再到 completed 的任务生命周期。',
            },
          },
          {
            type: 'paragraph',
            text: 'Vision2Code is a separate subproject with its own FastAPI app and a single-file HTML frontend. parse_to_layout extracts a DocumentLayout of TextElement and ImageElement items with positions, fonts and colors. The static generator emits absolute-positioned HTML with inline CSS and base64 images, reproducing the page as a fixed canvas. The animated generator adds CSS keyframes in reading order, with a 0.08 s stagger per element, elastic easing on titles, hover effects and replay or pause controls. A refine loop then checks fidelity as a weighted score: text coverage 40 percent, image coverage 30 percent and position accuracy 30 percent at a 2 px tolerance. Missing elements trigger regeneration for up to two rounds, aiming for 95 percent; the UI shows a green, yellow or red badge.',
            textZh:
              'Vision2Code 是一个独立子项目，有自己的 FastAPI 应用与单文件 HTML 前端。parse_to_layout 提取由 TextElement 与 ImageElement 组成的 DocumentLayout，记录位置、字体与颜色。静态生成器输出绝对定位 HTML、内联 CSS 与 base64 图片，把页面复现成固定画布。动画生成器按阅读顺序加 CSS 关键帧，每个元素错开 0.08 秒，标题用弹性缓动，另有悬停效果与重播、暂停按钮。随后 refine 循环用加权分数检查保真度：文本覆盖率 40%、图片覆盖率 30%、位置精度 30%（容差 2 px）。发现缺失元素就重新生成，最多两轮，目标 95%；界面显示绿、黄、红三档徽章。',
          },
          {
            type: 'image',
            media: {
              type: 'image',
              src: '/uploads/blog/anydoc-converter/anydoc-vision2code.svg',
              alt: 'Vision2Code pipeline: parse layout, generate static or animated HTML, refine by fidelity score',
              altZh: 'Vision2Code 流水线：解析版面，生成静态或动画 HTML，按保真度分数迭代优化',
              caption: 'Vision2Code: parse once, generate static or animated HTML, then check fidelity and refine.',
              captionZh: 'Vision2Code：解析一次，生成静态或动画 HTML，再做保真度检查与优化。',
            },
          },
        ],
      },
      {
        title: 'What Works and Where Heuristics Break',
        titleZh: '已扎实的部分与启发式的边界',
        blocks: [
          {
            type: 'paragraph',
            text: 'The architecture is clean, but the layout algorithms are still basic geometric heuristics and some corners are visibly rough. Table detection clusters every horizontal line, vertical line and rectangle on a page into one grid, so a decorative frame or header band with a filled rectangle can produce a false table and swallow nearby text blocks. PyMuPDF may also return an entire table row as one text block; assigning that block by its centre puts the whole row in one cell. Our demo PDF avoids decorative rectangles for that reason, and table-heavy real documents still need a learned detector or a VLM pass.',
            textZh:
              '架构很干净，但版面算法仍是基础的几何启发式，有些角落明显粗糙。表格检测会把页面上所有横线、竖线与矩形聚成一张网格，所以装饰性边框或带填充矩形的页眉色带可能造出假表格，并把周围文本块吞进去。PyMuPDF 也可能把一整行表格返回成一个文本块，按中心点分配就会把整行塞进一个单元格。本文的演示 PDF 因此避开了装饰矩形；真正表格密集的文档仍需要学习型检测器或一层 VLM 解析。',
          },
          {
            type: 'bullets',
            items: [
              'The structured path is heuristic, not a learned layout model: multi-column detection is a pairwise overlap test, heading levels are font-size ratios and reading order splits at a fixed x = 0.5.',
              'The OCR path depends on PaddleOCR PP-Structure for layout and tables. The PyMuPDF OCR fallback returns text only, and the Tesseract adapter needs pytesseract uncommented in requirements before it can be selected.',
              'algo/parser and algo/reconstruct remain scaffolding; the wired structured pipeline lives in algo/parsers, algo/document_model and algo/generators.',
              'Operational gaps remain from the code review: no authentication, upload size not enforced server-side, no cleanup of orphaned files, free-form Task.status strings, no foreign key from Task to File, and no Alembic migration for the newer tool columns.',
            ],
            itemsZh: [
              '结构化路径是启发式而非学习型版面模型：多列检测靠两两重叠判断，标题层级靠字号比例，阅读顺序在固定 x = 0.5 处拆栏。',
              'OCR 路径的版面与表格依赖 PaddleOCR PP-Structure。PyMuPDF OCR 回退只返回文本，Tesseract 适配器需要先在 requirements 里取消 pytesseract 的注释才能选用。',
              'algo/parser 与 algo/reconstruct 仍是脚手架，真正接入流水线的是 algo/parsers、algo/document_model 与 algo/generators。',
              '代码审查留下的运维缺口仍在：没有任何鉴权，服务端未强制上传大小限制，失败任务不清理孤儿文件，Task.status 是自由字符串，Task 到 File 没有外键，较新的工具列也没有 Alembic 迁移。',
            ],
          },
          {
            type: 'paragraph',
            text: 'Three design choices are worth keeping. First, put a typed IR between parsing and rendering, because it turns one layout decision into four output formats without re-parsing. Second, pick the generation strategy from the format: DOCX and Markdown reflow, PPTX and HTML can place. Third, make every new path optional and fallback-safe, so OCR, structured generation and PDF tools can be added behind the same task lifecycle without breaking existing endpoints. The result is a practical document platform with obvious places to upgrade: a learned layout model for hard pages, OMML equations, font embedding, cross-page table merging and proper auth before public exposure.',
            textZh:
              '有三条设计选择值得保留。第一，在解析与渲染之间放一个有类型的 IR，让一次版面决策服务四种输出格式而不用重复解析。第二，按格式本性选生成策略：DOCX 与 Markdown 重排，PPTX 与 HTML 可以定位。第三，每条新路径都做成可选且可回退，OCR、结构化生成与 PDF 工具因此能挂在同一条任务生命周期后面，不破坏已有接口。最终得到的是一个实用的文档平台，升级方向也很清楚：面向复杂页面的学习型版面模型、OMML 公式、字体嵌入、跨页表格合并，以及公开部署前的正经鉴权。',
          },
        ],
      },
    ],
  },
  {
    id: 'tidal-light-webgpu-water',
    title: 'WebGPU Water Simulation: Waves, Foam and Caustics in Real Time',
    titleZh: 'WebGPU 实时水体模拟：海浪、白沫与焦散',
    excerpt:
      'Tidal Light simulates waves breaking on basalt in the browser: millions of liquid particles on a grid, a second population of trapped air for foam and spray, and a renderer that turns particles into a surface with caustics. This post follows one wave from the solver to the screen and includes a demo video.',
    excerptZh:
      'Tidal Light 在浏览器里实时模拟拍打玄武岩的海浪：数百万液体粒子在网格上求解，另有一群被困住的空气粒子负责白沫与飞溅，渲染器再把粒子变成带焦散的水面。本文跟着一道波浪从求解器走到屏幕，并附演示视频。',
    date: '2026-12',
    tags: ['WebGPU', 'Fluid Simulation', 'Real-time Rendering', 'Graphics'],
    category: 'physical-simulation',
    readTime: '12 min',
    status: 'published',
    cover: '/uploads/blog/intertidal/intertidal-inlet.jpg',
    sections: [
      {
        title: 'Interactive Shoreline Scenes on a Live Solver',
        titleZh: '实时求解器上的互动海岸场景',
        blocks: [
          {
            type: 'paragraph',
            text: 'Tidal Light is a real-time shoreline simulation that runs in the browser on WebGPU. Waves enter a small solver box through a band on two sides, run into a basalt inlet, wash over a shallow pebble cove, or stir a calm pool with a floating ring. Nothing is pre-baked: TypeScript schedules the compute passes, WGSL shaders move the liquid, generate foam and reconstruct the surface on the GPU, and the renderer shades water, rock, foam and spray in the same frame.',
            textZh:
              'Tidal Light 是一个跑在浏览器里的 WebGPU 实时海岸模拟。波浪从求解盒两侧的带状区域进入，冲进玄武岩峡湾、漫过浅水卵石湾，或者扰动一个带漂浮圈的水池。画面没有预烘焙动画：TypeScript 调度各个计算 pass，WGSL shader 在 GPU 上搬运液体、生成泡沫并重建水面，渲染器在同一帧里给水体、岩石、泡沫与飞沫着色。',
          },
          {
            type: 'paragraph',
            text: 'Three scenes ship with the demo: Inlet, Cove and Pool. Inlet drops a wave into a narrow rock channel. Cove brings the camera down to foam and bubbles over a pebble bed and turns on real-time caustics. Pool starts nearly calm; clicking the water creates a real impulse that travels through the simulated liquid, and the inflatable ring samples the reconstructed surface to ride its height and slope.',
            textZh:
              '演示里带了三个场景：Inlet、Cove 与 Pool。Inlet 让一道浪穿过狭窄岩道；Cove 把镜头压低到卵石滩上的泡沫与气泡，并开启实时焦散；Pool 开局近乎平静，点击水面会在模拟液体里产生真实冲量，充气泳圈则采样重建后的水面，跟随高度与坡度浮动。',
          },
          {
            type: 'gallery',
            cols: 2,
            images: [
              {
                type: 'image',
                src: '/uploads/blog/intertidal/intertidal-cove.jpg',
                alt: 'Foam and refracted sunlight over the pebble bed in Cove',
                altZh: 'Cove 场景中卵石滩上的泡沫与折射阳光',
                caption: 'Cove: foam and refracted sunlight over the pebble bed.',
                captionZh: 'Cove：卵石滩上的泡沫与折射阳光。',
              },
              {
                type: 'image',
                src: '/uploads/blog/intertidal/intertidal-pool.jpg',
                alt: 'Pool scene with a floating striped ring and caustic patterns on the pool floor',
                altZh: 'Pool 场景：条纹漂浮圈与池底焦散花纹',
                caption: 'Pool: a click creates a simulated ripple, and the ring samples the reconstructed surface.',
                captionZh: 'Pool：一次点击产生真实涟漪，泳圈跟随重建后的水面。',
              },
            ],
          },
        ],
      },
      {
        title: 'Liquid and Whitewater as Coupled Layers',
        titleZh: '液体与白水的双层耦合',
        blocks: [
          {
            type: 'paragraph',
            text: 'The simulation has two layers. The liquid carries the water: at High about 3.7 million particles store position, velocity and a velocity-gradient matrix. A second particle system, up to 2.0 million much smaller particles, stands for trapped air: foam on the surface, bubbles below it and droplets in the air. Whitewater is born where the liquid tumbles or collides, then it is carried by the flow, but it never pushes back on the liquid. Rendering reads only the shared state, so a second liquid solver (SPH) can replace the default PIC/APIC without changing waves, foam, surface or views.',
            textZh:
              '模拟分两层。液体负责水本身：High 档约 370 万个粒子，每个粒子存位置、速度和一个速度梯度矩阵。第二套粒子系统最多 200 万个更小的粒子，代表被困住的空气：水面上的泡沫、水下的气泡和空中的飞沫。白水在水体翻滚或撞击处生成，随后被水流带着走，但不会反过来推动液体。渲染只读取共享状态，因此第二套液体求解器（SPH）可以替换默认的 PIC/APIC，而波浪、白水、水面与视图代码不变。',
          },
          {
            type: 'image',
            media: {
              type: 'image',
              src: '/uploads/blog/intertidal/intertidal-pipeline.svg',
              alt: 'One time step and one frame: the liquid solver feeds shared state used by whitewater and rendering',
              altZh: '一个时间步与一帧渲染：液体求解器输出共享状态，白水与渲染只读这份状态',
              caption: 'One time step, and one frame. Whitewater and rendering never look inside the liquid solver.',
              captionZh: '一个时间步与一帧渲染。白水与渲染从不下探到液体求解器内部。',
            },
          },
          {
            type: 'quote',
            text: 'Two simulations, one feeding the other: the liquid moves the water, whitewater tracks the trapped air, and rendering turns both into a picture.',
            textZh: '两套模拟前后相接：液体搬运水，白水追踪被困的空气，渲染再把两者变成画面。',
          },
          {
            type: 'metrics',
            items: [
              {
                label: 'High 档液体粒子',
                labelEn: 'Liquid particles at High',
                value: '约 370 万',
                valueEn: '~3.7M',
              },
              {
                label: '白水粒子上限',
                labelEn: 'Whitewater cap',
                value: '200 万',
                valueEn: '2.0M',
              },
              { label: '液体求解器', labelEn: 'Liquid solvers', value: '2 套', valueEn: '2' },
              { label: '调试视图', labelEn: 'Debug views', value: '5 种', valueEn: '5' },
            ],
          },
        ],
      },
      {
        title: 'Particle-Grid and SPH Liquid Solvers',
        titleZh: '粒子网格法与 SPH 液体求解器',
        blocks: [
          {
            type: 'paragraph',
            text: 'Water at this scale is treated as incompressible and inviscid, so it follows the Euler equations. Each step splits them into three parts: advection (particles simply move), forces (gravity and incoming waves), and projection (find the pressure that removes divergence, then subtract its gradient). Particles are good at advection; a grid is good at projection. PIC/APIC is the hybrid that uses both.',
            textZh:
              '这个尺度下的水被当作不可压缩、无粘的流体，满足欧拉方程。每一步把方程拆成三部分：对流（粒子直接移动）、受力（重力与入射波）与投影（求出去除散度的压力，再减去其梯度）。粒子擅长对流，网格擅长投影，PIC/APIC 就是把两者接起来的混合方法。',
          },
          {
            type: 'paragraph',
            text: 'The grid is staggered (MAC): pressure sits at cell centers and each velocity component lives on the faces. A particle distributes its velocity to the eight nearest faces of each component with trilinear weights, and eight particles start in every cell. PIC keeps one velocity per particle and averages twice per step, which wipes out rotation and makes water behave like syrup. APIC adds a 3 x 3 affine matrix C per particle that records how velocity changes around it. During particle-to-grid, a face receives v + alpha C (x_i - x_p); after the pressure solve, v and C are read back from the grid. alpha = 0 is PIC, alpha = 1 is APIC and the default, and the slider applies at every step.',
            textZh:
              '网格采用交错布局（MAC）：压力在格子中心，速度分量在对应面上。粒子用三线性权重把速度分给每个分量最近的 8 个面，初始每格 8 个粒子。PIC 每个粒子只存一个速度，每步从网格取平均再交还平均，两次平均会抹掉旋转，水像糖浆。APIC 额外给每个粒子存一个 3 x 3 仿射矩阵 C，记录它周围速度怎么变化。粒子到网格时，每个面收到 v + alpha C (x_i - x_p)；压力求解后再从网格读回 v 与 C。alpha = 0 就是 PIC，alpha = 1 是 APIC（默认），滑块的效果每步都会累积。',
          },
          {
            type: 'gallery',
            cols: 2,
            images: [
              {
                type: 'image',
                src: '/uploads/blog/intertidal/intertidal-staggered-grid.svg',
                alt: 'Staggered MAC grid: pressure in cell centers, velocity on faces, trilinear weights of one particle',
                altZh: '交错 MAC 网格：压力在格子中心，速度在面上，一个粒子的三线性权重',
                caption: 'A staggered grid keeps divergence exact: pressure in the middle, velocities on the faces.',
                captionZh: '交错网格让散度精确：压力在中心，速度在面上。',
              },
              {
                type: 'image',
                src: '/uploads/blog/intertidal/intertidal-pic-apic.svg',
                alt: 'PIC stores one velocity per particle; APIC also stores the affine matrix of the local velocity gradient',
                altZh: 'PIC 每个粒子只存速度，APIC 还存局部速度梯度的仿射矩阵',
                caption: 'PIC remembers a velocity; APIC also remembers how velocity changes around the particle.',
                captionZh: 'PIC 记住速度；APIC 还记住粒子周围速度的变化方式。',
              },
            ],
          },
          {
            type: 'paragraph',
            text: 'On the GPU, millions of particles add into the same faces. Tidal Light multiplies weights and momenta by 65,536 and sums them with integer atomics, so the result does not depend on scheduling order. Every 12 steps a counting sort groups particles into 4 x 4 x 4 blocks; a workgroup of 256 particles adds into a private 8 x 8 x 8 window in shared memory and flushes it to the global grid once. Boundaries are handled on the grid: rock is a signed distance field, each face gets its open area fraction from corner distances, and water slips along slopes instead of climbing stairs. A ghost-fluid distance places zero pressure at the real free surface. A small drift correction injects divergence where cells have drifted from their target fill, so volume stays balanced instead of conserved exactly. Pressure is solved by red-black SOR (omega = 1.8) over packed active cells, and particles move with the midpoint rule and slide out of rock along its normal.',
            textZh:
              '在 GPU 上，数百万粒子会写入同一批网格面。Tidal Light 把权重和动量乘以 65536 后用整数原子加求和，结果不依赖 GPU 调度顺序。每 12 步做一次计数排序，按 4 x 4 x 4 块重排粒子；256 个粒子的 workgroup 先在共享内存里的私有 8 x 8 x 8 窗口累加，最后一次性写回全局网格。边界交给网格处理：岩石用有符号距离场表示，每个面按角点距离算开放面积比例，水沿斜坡滑动而不是爬台阶；ghost-fluid 距离把零压放在真实自由液面上；少量 drift correction 会故意注入散度，把偏离目标填充率的格子拉回来，体积保持平衡而不追求精确守恒。压力用红黑 SOR（omega = 1.8）在打包后的活跃格子上求解，粒子按中点法移动，靠岩石太近时沿法线推出。',
          },
          {
            type: 'paragraph',
            text: 'The default solver is an adaptive variant. About 80% of particles at Medium sit more than three cells below the surface where nobody sees them. Before each sort, light particles at least four cells from air are merged in groups of four; a heavy particle splits back into four at the corners of a small tetrahedron within three cells of air or rock. The offsets sum to zero, so mass and momentum survive the swap. Pressure sweeps also use a coarse 2 x 2 x 2 grid: two fine sweeps, 9 to 22 coarse sweeps, then four fine sweeps. At Medium this halves liquid particles from 1.5M to 0.8M; on an RTX 5090 the solver step drops from 1.39 ms to 1.11 ms and surface build from 0.55 ms to 0.48 ms, at the cost of pressure error rising from 0.6 to 3.2 mm/s, still under 1% of typical speed.',
            textZh:
              '默认求解器是这个方法的自适应版本。Medium 档约 80% 的粒子位于水面以下三格以外，根本看不见。每次排序前，距空气至少四格的轻粒子会四个一组并成一个重粒子；重粒子一旦进入距空气或岩石三格以内，就按小四面体的四个角分裂回四个。偏移量之和为零，质量和动量都保持不变。压力扫描也用 2 x 2 x 2 的粗网格：先两次细网格扫描，再 9 到 22 次粗网格扫描，最后四次细网格扫描。Medium 档液体粒子因此从 150 万降到 80 万；RTX 5090 上求解一步从 1.39 ms 降到 1.11 ms，水面重建从 0.55 ms 降到 0.48 ms，代价是压力误差从 0.6 mm/s 升到 3.2 mm/s，仍不到典型流速的 1%。',
          },
          {
            type: 'paragraph',
            text: 'SPH is the second solver. It keeps particles but drops the grid pressure solve: each particle reads density from neighbours within R = 0.8575 h (about 20 neighbours in still water), using two densities from Clavet et al. to stop particles clustering, then pushes neighbours along the line between them. Sound speed is 5 m/s, far below real water, so SPH water is compressible by about 13% under 30 cm and needs 5 to 9 substeps per step. It spreads particles more evenly and calms down between waves; PIC/APIC is about five times faster and keeps more foam alive. Both share the same output buffers.',
            textZh:
              'SPH 是第二套求解器。它保留粒子，但去掉网格压力求解：每个粒子从 R = 0.8575 h 内的邻居读密度（静水中约 20 个邻居），用 Clavet 等人的双密度公式防止粒子聚成对，再沿邻居连线互相推挤。声速设为 5 m/s，远低于真实水中声速，因此 SPH 的水在 30 厘米水深下会被压缩约 13%，每步需要 5 到 9 个子步。它的粒子分布更均匀，浪后更容易静下来；PIC/APIC 约快五倍，也能让泡沫停留更久。两者输出同一组缓冲区。',
          },
        ],
      },
      {
        title: 'How Foam, Bubbles and Spray Are Generated',
        titleZh: '泡沫、气泡与飞沫如何生成',
        blocks: [
          {
            type: 'paragraph',
            text: 'The liquid solver knows nothing about air, yet air is most of what makes water look real. Tidal Light uses one whitewater particle type whose kind is recomputed from the local fill fraction phi: buried particles become bubbles, particles in air become spray, and the rest are foam. The birth test runs for each liquid particle near open air in each step. Two signals from the affine matrix C decide whether the surface breaks: squeeze, the negative diagonal of C when water slams into rock or other water, and spin, the antisymmetric part of C measured as vorticity. The stronger signal is Omega = max(2|r|, 3.5|s|) sqrt(h / 0.012), and the release rate also needs enough speed. A second measure of crash strength decides how deep air is beaten under and how much fine spray appears.',
            textZh:
              '液体求解器完全不知道空气，但水看起来真实，大半靠空气。Tidal Light 只维护一种白水粒子，种类每步按局部填充率 phi 重新判定：埋在水下的变成气泡，位于空气里的变成飞沫，其余是泡沫。每步只有靠近开放空气的液体粒子才参加生成测试。APIC 的仿射矩阵 C 本来就要算，正好免费提供两个信号：水撞岩石或撞水时的挤压，取 C 的负对角线；翻滚时的旋转，取 C 的反对称部分即涡量。较强的一个记为 Omega = max(2|r|, 3.5|s|) sqrt(h / 0.012)，释放率还要通过速度门槛。另一项撞击强度决定空气被打入多深，以及细雾有多少。',
          },
          {
            type: 'image',
            media: {
              type: 'image',
              src: '/uploads/blog/intertidal/intertidal-foam-birth-anim.svg',
              alt: 'Animated diagram: foam birth rate rises with squeeze and spin, gated by flow speed',
              altZh: '动画示意图：泡沫生成率随挤压和旋转上升，并受流速门槛限制',
              caption: 'Squeeze and spin come almost for free from the APIC gradient; speed decides whether the surface actually breaks.',
              captionZh: '挤压与旋转几乎免费来自 APIC 梯度；流速决定水面是否真的破裂。',
            },
          },
          {
            type: 'paragraph',
            text: 'Foam does the most work. Its velocity is the liquid velocity plus five corrections: a surface term that steers it along the fill-fraction gradient to phi = 0.45; a swirl term from curl noise that draws lace in eddies smaller than a cell; a cohesion term minus the gradient of a potential U; small jitter; and an elbow-room push so bubbles do not overlap. Cohesion is computed on a 6 mm height grid instead of neighbour searches. The potential U has a contact term that makes specks close up to about half a layer and pushes crowds apart beyond that, plus a log term that gathers foam within about 10 cm. Between the two, foam separates into rafts about one layer thick with crisp edges and open water around them. A second 2 mm map makes bubbles share space according to radius. Each foam particle also remembers six bits of rest, so large clear bubbles only grow in quiet water and burst in a crash.',
            textZh:
              '泡沫最费功夫。它的速度是液体速度加五项修正：表面项沿填充率梯度把泡沫推向 phi = 0.45；旋转项用 curl noise 在小于格子的涡里拉出花边；聚拢项为势能 U 的负梯度；小幅随机抖动；以及防止气泡重叠的让位推挤。聚拢势 U 在 6 毫米高的网格上算，不需要邻居搜索：接触项让零散泡沫靠拢到约半层厚，超过半层又互相推开；对数项把四周约 10 厘米内的泡沫向中心收。两项平衡后，泡沫分成约一层厚、边缘清晰、周围是空水的浮筏。另一张 2 毫米地图按半径给粒子分配空间。每个泡沫粒子还用 6 位记录平静时间，所以大而透明的气泡只在平静水面长出，撞击时破裂。',
          },
          {
            type: 'gallery',
            cols: 2,
            images: [
              {
                type: 'image',
                src: '/uploads/blog/intertidal/intertidal-foam-cohesion.svg',
                alt: 'Foam cohesion potential on a height map: contact term holds specks together and crowds push apart',
                altZh: '高度图上的泡沫聚拢势：接触项让泡沫黏在一起，过密时又推开',
                caption: 'The cohesion potential balances contact and crowding, so foam forms rafts instead of spreading like dust.',
                captionZh: '聚拢势在接触与拥挤之间取平衡，泡沫因此结成浮筏，而不是散成灰尘。',
              },
              {
                type: 'image',
                src: '/uploads/blog/intertidal/intertidal-foam-rafts-anim.svg',
                alt: 'Animated diagram: foam gathers into rafts, large bubbles grow in quiet water and burst in a crash',
                altZh: '动画示意图：泡沫聚成浮筏，大气泡在静水中生长、撞击时破裂',
                caption: 'Foam gathers, crowds, clings and tears; large bubbles need quiet water before they grow.',
                captionZh: '泡沫聚集、拥挤、黏住又撕裂；大气泡要在安静的水里才长出来。',
              },
            ],
          },
          {
            type: 'paragraph',
            text: 'Foam disappears by a state-dependent decay rate: underwater bubbles spend 0.12 life per second, large drops 0.3, dense rafts 0.95, loose foam 1.9, and every extra layer above the first adds another 1.8. That feedback is deliberate. Where a sheet thins, cover drops, foam dies faster, and the hole grows; sheets tear into holes and threads instead of fading evenly. Bubbles rise at a speed drawn from 0.06 + 0.32 xi^2 m/s, slow ones common, fast ones rare; underwater they age slowly and turn into foam only when they reach the surface, which is why foam keeps welling up after a wave has passed. Large drops fly under gravity with per-drop linear drag. Fine spray has its own pool of 131,072 slots, follows the exact solution of linear drag and dies on contact with rock or water.',
            textZh:
              '泡沫消失采用与状态相关的消耗率：水下气泡每秒耗 0.12 生命，大飞沫 0.3，密实浮筏 0.95，松散泡沫 1.9，第一层之上的每多一层再加 1.8。这个反馈是故意设计的：薄片变薄后覆盖率下降，泡沫死得更快，孔洞随之扩大，于是泡沫片撕裂成孔和丝，而不是均匀淡出。气泡上升速度从 0.06 + 0.32 xi^2 m/s 里抽，慢的多、快的少；水下衰老很慢，浮到水面才变成泡沫，所以浪过去之后泡沫还会不断冒出来。大飞沫受重力与每个粒子独立的线性阻力飞行。细雾有自己独立的 131072 个槽位，按线性阻力的精确解下落，碰到岩石或水面就消失。',
          },
          {
            type: 'image',
            media: {
              type: 'image',
              src: '/uploads/blog/intertidal/intertidal-foam-bubbles.jpg',
              alt: 'Close view of Cove foam: larger caps sit in dense foam with fine bubbles along the edges',
              altZh: 'Cove 泡沫特写：较大的气泡帽嵌在密实泡沫里，边缘是细密小泡',
              caption: 'A close view of Cove: larger caps sit in dense foam, with fine bubbles along the edges.',
              captionZh: 'Cove 特写：较大的气泡帽嵌在密实泡沫里，边缘是细密小泡。',
            },
          },
        ],
      },
      {
        title: 'Building the Surface, Foam Rendering and Caustics',
        titleZh: '水面重建、泡沫渲染与焦散计算',
        blocks: [
          {
            type: 'paragraph',
            text: 'Rendering has no triangles for the water. Once per frame liquid particles are splatted into a density grid twice as fine as the solver grid with a poly6 kernel, W(d) = (1/9.97)(1 - d^2 / 2.5^2)^3 for d < 2.5. At rest one particle per fine cell keeps density at 1. Near rock, the missing half of the kernel is divided out; deep inside, density is pulled toward 1 so random gaps do not become holes; two smoothing passes mix each value with 60% of the mean of its six neighbours. The surface is the 0.36 isosurface, found per pixel by marching a ray through the grid and refining the crossing, skipping empty space with a coarse min/max grid. Millimetre ripples are too small for the grid and are added to the normal only, using the gravity-capillary dispersion relation.',
            textZh:
              '渲染水面时不用三角形网格。每帧把液体粒子用 poly6 核洒进一张比求解网格细两倍的密度场，W(d) = (1/9.97)(1 - d^2 / 2.5^2)^3，d < 2.5。静止时每个细格一个粒子，密度正好为 1。靠岩石时核缺了一半，就除以剩余比例；水体深处把密度向 1 拉，避免随机空隙变成洞；再做两遍平滑，每个值混入六个邻居均值的 60%。水面取 0.36 等值面，逐像素沿射线穿过网格并细化交点，用粗粒度 min/max 网格跳过空气。毫米级细纹网格分辨不了，只用重力-毛细波色散关系加到法线上，改变反射而不改变形状。',
          },
          {
            type: 'image',
            media: {
              type: 'image',
              src: '/uploads/blog/intertidal/intertidal-surface.svg',
              alt: 'From particles to a surface: density splatting, smoothing, isosurface extraction and normal refinement',
              altZh: '从粒子到水面：密度泼溅、平滑、等值面提取与法线修正',
              caption: 'Liquid particles splat into a density field; the water surface is the 0.36 isosurface.',
              captionZh: '液体粒子泼溅成密度场，水面就是 0.36 等值面。',
            },
          },
          {
            type: 'paragraph',
            text: 'Foam is white for a simple reason: nothing in it is white. It is water and air, and light that meets a bubble wall at a steep angle reflects completely; where thousands of rings merge, the eye sees white. Far away each foam particle adds a soft spot to a thickness image plus a tiny sharp dome for grain. Close up the shader draws the nine nearest fine bubbles of a patch and shows whichever reaches highest along the ray, pressing neighbours into straight walls; larger clear bubbles sit deep in the water and only a flat dome looks out. Underwater bubbles go into a 3D texture and add scattered teal light along the ray. Droplets stretch along their motion like a short exposure; fine spray draws as faint one-pixel streaks.',
            textZh:
              '泡沫是白的，原因并不神秘：里面没有任何东西是白的，只有水和空气。光线以足够大的角度碰到气泡壁会全反射，成千上万个亮环叠在一起，眼睛看到的就是白。远处每个泡沫粒子在一张厚度图上加一块柔和亮斑，再用一个很小的锐利圆顶保留颗粒感。近处 shader 画一簇里最近的九个细气泡，沿射线挑出最高的那个，把邻居压成直壁；较大的透明气泡沉在水面下，只露出一个扁平圆顶。水下气泡写进 3D 纹理，沿视线叠加散射的青绿色光。飞沫沿运动方向拉伸，像短曝光；细雾画成约一像素宽的淡条纹。',
          },
          {
            type: 'paragraph',
            text: 'Cove also computes caustics. A 192 x 160 light-field texture stores the first water surface seen from above: RGB is the normal, alpha is height. A vertex shader refracts parallel sun rays through that surface with an air-to-water index ratio of 0.75 and projects them onto a 384 x 320 grid over a light map of 1152 x 960. Each projected triangle carries its original grid coordinates; the fragment shader measures the area ratio with the determinant of the screen-space derivatives of those coordinates, so a halved footprint doubles intensity before shading. Overlapping folds add together, and a small depth-dependent red/blue offset gives the colored edge of a bright line. The light map is anchored to a plane 0.222 m above the simulation floor, near the tops of the pebbles, and the water shader projects rock hits onto it, so the pattern stays put when the camera moves. The single plane works best on the shallow bed; steep walls and deep water can show misplaced highlights.',
            textZh:
              'Cove 还计算焦散。一张 192 x 160 的光场纹理记录从上往下看到的第一层水面：RGB 是法线，alpha 是高度。顶点 shader 以 0.75 的空气到水折射率比把平行阳光穿过水面，投影到覆盖在 1152 x 960 光图上的 384 x 320 网格。每个投影三角形带着原始网格坐标；片元 shader 用这两个坐标的屏幕空间偏导数行列式测量面积比，面积减半，着色前强度就翻倍。折叠重叠的三角形会叠加，红蓝通道的小幅深度偏移给出亮线的彩色边缘。光图锚定在模拟地板上方 0.222 米、靠近卵石顶部的平面上，水体 shader 把岩石上的命中点投到光图上，因此镜头移动时花纹仍贴在原地。单投影平面在浅滩效果最好，陡壁和深水可能出现位置不对的高光。',
          },
          {
            type: 'gallery',
            cols: 2,
            images: [
              {
                type: 'image',
                src: '/uploads/blog/intertidal/intertidal-caustics-off.jpg',
                alt: 'Cove pebble bed with ordinary underwater shading and caustics off',
                altZh: 'Cove 卵石滩，焦散关闭，只有普通水下着色',
                caption: 'Caustics off: the same wave, pebble outlines and camera.',
                captionZh: '焦散关闭：同一道浪、同样的卵石轮廓与镜头。',
              },
              {
                type: 'image',
                src: '/uploads/blog/intertidal/intertidal-caustics-on.jpg',
                alt: 'Cove pebble bed with focused sunlight caustics on',
                altZh: 'Cove 卵石滩，开启焦散，阳光聚成亮线',
                caption: 'Caustics on: sunlight gathers into narrow curves across the submerged pebbles.',
                captionZh: '焦散开启：阳光在水下卵石上聚成细亮线。',
              },
            ],
          },
          {
            type: 'image',
            media: {
              type: 'image',
              src: '/uploads/blog/intertidal/intertidal-caustic-rays.svg',
              alt: 'Animated diagram: parallel rays bend at a moving surface and form bright patches where they converge',
              altZh: '动画示意图：平行光线在运动水面折射，汇聚处形成亮斑',
              caption: 'Snell refraction through the extracted surface: where rays converge, intensity rises.',
              captionZh: '阳光穿过提取出的水面按 Snell 定律折射：光线汇聚处强度升高。',
            },
          },
        ],
      },
      {
        title: 'Debug Views and the Recorded Demo',
        titleZh: '调试视图与实录演示',
        blocks: [
          {
            type: 'paragraph',
            text: 'Every scene can be inspected in five views, all showing the same simulated frame. Beauty is the finished picture. Clay replaces materials with one gray surface to judge shape. Particles draws the whitewater by kind: mint foam, blue bubbles, orange to yellow droplets. Wetness shows recently touched rock in orange and water depth from pale green to dark blue. Mesh draws one solver cell per square to show the true resolution. Press Space to freeze a wave, press 1 through 5 to switch, and drag the divider to compare any view with Beauty.',
            textZh:
              '每个场景都能用五种视图检查同一帧模拟。Beauty 是最终画面；Clay 把所有材质换成灰色，方便看形状；Particles 按种类画白水（薄荷色泡沫、蓝色气泡、橙色到黄色的飞沫）；Wetness 用橙色标出刚被水打湿的岩石，用浅绿到深蓝表示水深；Mesh 每格画一个求解单元，老老实实展示分辨率。按空格暂停，按 1 到 5 切换，拖动分隔线可以把任意视图和 Beauty 对照。',
          },
          {
            type: 'gallery',
            cols: 3,
            images: [
              {
                type: 'image',
                src: '/uploads/blog/intertidal/intertidal-view-beauty.jpg',
                alt: 'Beauty view: shaded water, foam and rock',
                altZh: 'Beauty 视图：带光照的水面、泡沫与岩石',
                caption: '1 · Beauty: the finished picture.',
                captionZh: '1 · Beauty：最终画面。',
              },
              {
                type: 'image',
                src: '/uploads/blog/intertidal/intertidal-view-clay.jpg',
                alt: 'Clay view: one gray material showing foam relief on the water',
                altZh: 'Clay 视图：单一灰色材质，展示水面上的泡沫起伏',
                caption: '2 · Clay: shape only, foam has a small height of its own.',
                captionZh: '2 · Clay：只看形状，泡沫自身有一点高度。',
              },
              {
                type: 'image',
                src: '/uploads/blog/intertidal/intertidal-view-particles.jpg',
                alt: 'Particles view: mint foam, blue bubbles and orange droplets over the water',
                altZh: 'Particles 视图：水面上薄荷色泡沫、蓝色气泡与橙色飞沫',
                caption: '3 · Particles: foam, bubbles and droplets by kind.',
                captionZh: '3 · Particles：按种类显示泡沫、气泡与飞沫。',
              },
              {
                type: 'image',
                src: '/uploads/blog/intertidal/intertidal-view-wetness.jpg',
                alt: 'Wetness view: recently wet rock in orange, water depth from pale green to dark blue',
                altZh: 'Wetness 视图：刚打湿的岩石为橙色，水深从浅绿到深蓝',
                caption: '4 · Wetness: recently wet rock and water depth.',
                captionZh: '4 · Wetness：刚被打湿的岩石与水深。',
              },
              {
                type: 'image',
                src: '/uploads/blog/intertidal/intertidal-view-mesh.jpg',
                alt: 'Mesh view: one solver cell per square showing surface resolution',
                altZh: 'Mesh 视图：每格一个求解单元，展示水面分辨率',
                caption: '5 · Mesh: one solver cell per square, an honest look at resolution.',
                captionZh: '5 · Mesh：每格一个求解单元，诚实展示分辨率。',
              },
            ],
          },
          {
            type: 'paragraph',
            text: 'The clip below was recorded from the WebGPU build at 1280 x 720: first Inlet with a slight orbit, then Cove foam over the pebble bed, and finally Pool where two clicks create ripples under the floating ring.',
            textZh:
              '下面这段视频录自 1280 x 720 的 WebGPU 构建：先是 Inlet 带一点环绕的峡湾浪，然后是 Cove 卵石滩上的泡沫，最后是 Pool 里两次点击在漂浮圈周围激起的涟漪。',
          },
          {
            type: 'video',
            media: {
              type: 'video',
              src: '/uploads/blog/intertidal-demo.mp4',
              poster: '/uploads/blog/intertidal-demo-poster.jpg',
              caption: 'Demo: Inlet wave, Cove foam over pebbles, and Pool ripples with the floating ring.',
              captionZh: '演示：Inlet 的峡湾浪、Cove 卵石滩上的泡沫，以及 Pool 点击涟漪与漂浮圈。',
            },
          },
        ],
      },
      {
        title: 'Simplifications, Performance and Known Limits',
        titleZh: '简化假设、性能取舍与已知局限',
        blocks: [
          {
            type: 'paragraph',
            text: 'Tidal Light is a real-time picture, not an engineering tool. Known shortcuts: water ignores whitewater; PIC/APIC has no surface tension or viscosity, so thin sheets break at grid scale; there is no air pressure; SPH water is compressible by about 13% under 30 cm; the pressure solve stops after a fixed number of sweeps and the drift correction adds small divergence on purpose; whitewater constants are tuned by eye against footage; foam cohesion uses a 2D height map so overhanging crests mix above and below; fine ripples are shading only.',
            textZh:
              'Tidal Light 是实时画面，不是工程工具。已知的简化有：水忽略白水，泡沫和气泡不会让水变慢变轻；PIC/APIC 没有表面张力与粘性，薄水片在网格尺度就破碎；没有空气压力；SPH 的水在 30 厘米水深下可压缩约 13%；压力求解只做固定次数扫描，drift correction 会故意留下少量散度；白水常数是对照实拍画面肉眼调的；泡沫聚拢用二维高度图，悬挑浪冠上下会算在一起；细纹只影响着色。',
          },
          {
            type: 'paragraph',
            text: 'Quality scales from Lite (20 mm cells, 0.45M liquid particles) to Ultra (8 mm, 6.0M); phones start on Lite and other devices on Medium, and an adaptive pacer shrinks resolution before slowing the water. Playback at 1x runs at half the physical rate because waves this small look hurried at real speed. Desktop playback targets up to 120 distinct water frames per second; between solver steps the renderer projects particles forward with their velocities for display only. At High, about 320,000 of 3.7 million cells take part in the pressure solve, which is why a browser can keep up at all.',
            textZh:
              '画质从 Lite（20 毫米格子、45 万液体粒子）到 Ultra（8 毫米、600 万）；手机默认 Lite，其他设备默认 Medium，自适应节流会先降分辨率再放慢水流。1x 播放只跑物理速度的一半，因为这么小的浪按真实速度看会显得太急。桌面播放目标是最多每秒 120 个不同水体帧；求解步之间渲染器用粒子速度向前外推位置，只影响显示。High 档 370 万个格子里约 32 万个参与压力求解，这也是浏览器能跑得动的原因。',
          },
          {
            type: 'paragraph',
            text: 'The result is a small living slice of coast: a solver you can pause, five honest views into the same frame, and a demo that runs entirely in the browser.',
            textZh:
              '最终得到一小块活着的海岸：可以暂停的求解器、五个观察同一帧的诚实视图，以及一个完全跑在浏览器里的演示。',
          },
        ],
      },
    ],
  },
  {
    id: 'paper-studio-research-workbench',
    title: 'Paper Studio: A Traceable Multi-Agent Workbench for Paper Writing',
    titleZh: 'Paper Studio：可追溯的多智能体论文写作工作台',
    excerpt:
      'Paper Studio turns a research idea into a traceable paper pipeline: seven writing gates, a six-source literature survey, a reusable paper wiki, and a web workbench for briefings, review scores, charts and export. This post walks through the pieces and ends with the deployed demo.',
    excerptZh:
      'Paper Studio 把一个研究想法接成可追溯的论文流水线：七道写作 Gate、六源文献调研、可复用的论文 Wiki，以及带每日简报、审稿评分、图表与导出的 Web 工作台。本文拆解各模块如何协作，文末附线上 Demo。',
    date: '2026-12',
    tags: ['Paper Studio', 'Research Agents', 'Academic Writing', 'Full Stack'],
    category: 'ai-tools',
    readTime: '9 min',
    status: 'published',
    cover: '/uploads/blog/paper-studio/paper-studio-home.jpg',
    links: [
      {
        href: 'https://research.arthurlirui.com',
        label: 'research.arthurlirui.com (live demo)',
        labelZh: 'research.arthurlirui.com（线上 Demo）',
      },
    ],
    sections: [
      {
        title: 'Why Paper Writing Needs a Pipeline, Not a Prompt',
        titleZh: '论文写作需要流水线而非单次提示词',
        blocks: [
          {
            type: 'paragraph',
            text: 'Most AI writing tools work as a single prompt: paste an idea, wait, get a long draft. Real papers are not produced that way. A paper moves through a research question, a literature map, a method and experiment section, a first draft, internal review, a revision, and a submission checklist. Each stage produces a different kind of artifact, and each artifact depends on the ones before it.',
            textZh:
              '多数 AI 写作工具的工作方式都是一次提示词：把想法贴进去，等一会儿，拿到一篇长稿。真实的论文不是这么写出来的。一篇论文要先钉住研究问题，再理清文献地图，接着是方法与实验、初稿、内部评审、修订和投稿清单。每个阶段产出不同性质的文档，后一阶段又依赖前一阶段的结果。',
          },
          {
            type: 'paragraph',
            text: 'Paper Studio is built around that structure. The core is a seven-gate writing pipeline driven by Markdown role cards: a principal investigator, research analyst, methods expert, editor and reviewer each have their own card and deliverables. On top of the pipeline sit an optional survey subsystem (six academic sources, pluggable web search, PDF reading, a deduplicated knowledge base) and a web workbench for briefings, search, wiki notes, writing projects and community discussion. The same engine is exposed through a human CLI, a JSON CLI for agents, and the web app.',
            textZh:
              'Paper Studio 就围绕这套结构搭建。核心是一条由 Markdown 角色卡驱动的七道 Gate 写作流水线：课题负责人、文献分析师、方法专家、编辑、审稿人各有自己的角色卡和交付物。流水线之上是可选的调研子系统（六源学术检索、可插拔网络搜索、PDF 阅读、去重知识库），再往上是 Web 工作台，覆盖每日简报、论文检索、Wiki 笔记、写作项目和社区讨论。同一套引擎同时暴露给人类 CLI、面向智能体的 JSON CLI 和 Web 应用。',
          },
        ],
      },
      {
        title: 'The Gated Writing Pipeline',
        titleZh: '分阶段 Gate 写作流水线',
        blocks: [
          {
            type: 'paragraph',
            text: 'The 7-Gate workflow is a file-based relay, not a group chat of agents. Every gate reads the workspace left by earlier gates, runs one role or a small set of roles, writes a named Markdown artifact, and records its state in a checkpoint. You can run a single gate, a range, or the full pipeline. Interrupted runs resume from the last completed gate, and in the web app the same progress streams to the browser over Server-Sent Events.',
            textZh:
              '7-Gate 工作流是一场基于文件的接力，不是几个智能体围坐聊天。每道 Gate 读取前序 Gate 留下的工作区，调用一个或少数几个角色，写出固定命名的 Markdown 产物，并把状态记进 checkpoint。可以只跑一道 Gate，也可以跑一段区间或者全流程。中断之后从最后完成的 Gate 继续，Web 端则用 Server-Sent Events 把同一份进度实时推到浏览器。',
          },
          {
            type: 'bullets',
            items: [
              'Gate 0, Topic Fit: the PI reviews the brief and fixes the core claim in 00_brief_reviewed.md.',
              'Gate 1, Literature Scan: the analyst maps related work and gaps into 01_literature_review.md.',
              'Gate 2, Methods and Experiments: the methods expert writes the technical plan and experiment design into 02_methodology.md.',
              'Gate 3, Drafting: the editor turns outline, method and survey context into 04_paper_draft_v1.md.',
              'Gate 4, Peer Review: the reviewer produces five-dimension comments in 05_review_comments.md.',
              'Gate 5, Revision: the editor addresses the review and writes 06_paper_draft_v2.md.',
              'Gate 6, Delivery Prep: the production manager compiles 07_submission_checklist.md.',
            ],
            itemsZh: [
              'Gate 0 选题契合：PI 审阅简报、钉死核心论点，产出 00_brief_reviewed.md。',
              'Gate 1 文献定位：分析师梳理相关工作与研究空白，产出 01_literature_review.md。',
              'Gate 2 方法与实验：方法专家写出技术方案与实验设计，产出 02_methodology.md。',
              'Gate 3 初稿撰写：编辑把大纲、方法与调研上下文组织成 04_paper_draft_v1.md。',
              'Gate 4 模拟审稿：审稿人给出五维评审意见，产出 05_review_comments.md。',
              'Gate 5 修订定稿：编辑逐条回应审稿意见，产出 06_paper_draft_v2.md。',
              'Gate 6 交付准备：制作统筹汇总投稿检查清单，产出 07_submission_checklist.md。',
            ],
          },
          {
            type: 'paragraph',
            text: 'Cost control is part of the pipeline too. Gates that need judgment (topic fit, methods, review, revision) call the strong model tier, drafting uses the standard tier, and delivery checks use the cheap tier. In the web app the artifacts stay editable in place, and a project can be imported from a LaTeX source or exported back to Markdown, LaTeX, PDF or DOCX.',
            textZh:
              '成本控制也写进了流水线：需要判断的 Gate（选题、方法、审稿、修订）走强模型档，初稿用标准档，交付检查用便宜档。Web 端里这些产物可以直接在页面上修改，项目也能从 LaTeX 源码导入，再导出为 Markdown、LaTeX、PDF 或 DOCX。',
          },
          {
            type: 'image',
            media: {
              type: 'image',
              src: '/uploads/blog/paper-studio/paper-studio-write-tutorial.jpg',
              alt: 'Paper Studio tutorial page for the 7-Gate writing pipeline',
              altZh: 'Paper Studio 教程中心的 7-Gate 写作流程页面',
              caption:
                'Tutorial center: create a project, sketch the innovation design, then run the seven gates from one workbench.',
              captionZh:
                '教程中心：创建写作项目、填写创新点设计，然后在工作台一键跑完七道 Gate。',
            },
          },
          {
            type: 'metrics',
            items: [
              { label: '写作 Gate', labelEn: 'Writing gates', value: '7 道', valueEn: '7' },
              { label: '角色卡', labelEn: 'Role cards', value: '10 个', valueEn: '10' },
              { label: '学术检索源', labelEn: 'Academic sources', value: '6 个', valueEn: '6' },
              {
                label: '使用入口',
                labelEn: 'Interfaces',
                value: 'CLI / Agent / Web',
                valueEn: 'CLI / Agent / Web',
              },
            ],
          },
        ],
      },
      {
        title: 'Literature Survey and Evidence Collection',
        titleZh: '先调研：文献检索与证据收集',
        blocks: [
          {
            type: 'paragraph',
            text: 'A writing pipeline is only as good as the evidence it reads. The survey subsystem is optional, so the gate workflow still runs without it, but once enabled its output flows into Gate 1 and Gate 3 as context. The collect step searches six academic sources (DBLP, Semantic Scholar, Crossref, arXiv, DOAJ and Europe PMC), filters by CCF or CSRankings venue lists, downloads open PDFs, extracts text with pypdf, and asks the LLM to write structured knowledge notes. Sources are deduplicated by SHA-256, normalized title plus year, and URL, so repeated runs build a reusable local library instead of duplicates.',
            textZh:
              '写作流水线的上限取决于它读到的证据。调研子系统是可选的，不启用时 Gate 流程照常运行，启用后它的产物会作为 Gate 1 与 Gate 3 的上下文注入。collect 步骤检索六个学术源（DBLP、Semantic Scholar、Crossref、arXiv、DOAJ、Europe PMC），按 CCF 或 CSRankings 会议列表过滤，下载开放获取 PDF，用 pypdf 抽取正文，再让 LLM 整理成结构化知识笔记。来源按 SHA-256、规范化标题加年份、URL 三重去重，反复运行会积累出可复用的本地库，而不是重复条目。',
          },
          {
            type: 'paragraph',
            text: 'PDF acquisition follows a five-layer fallback chain: candidate URLs from metadata with arXiv, DOI and CVF normalization, then Unpaywall by DOI, then Semantic Scholar openAccessPdf, then conference open-access indexes such as CVF Open Access and the Ke-Sen SIGGRAPH page, and finally an arXiv title search. When a PDF still cannot be reached, the pipeline degrades to abstract and metadata analysis and marks the source, instead of pretending it read the full text. Web research uses a pluggable provider: Doubao FeedCoop by default, DuckDuckGo as the offline fallback, and a mock provider for tests. It can target arXiv, IEEE, ACM, Zhihu and GitHub, write a cross-source research_notes.md and references.bib, and attach Chinese interpretation links from the 23,000+ Paper-Notes index.',
            textZh:
              'PDF 获取走五层回退链：先试元数据里的候选链接（对 arXiv、DOI 与 CVF 做归一化），再按 DOI 查 Unpaywall，再查 Semantic Scholar 的 openAccessPdf，然后看会议开放获取索引，例如 CVF Open Access 与 Ke-Sen 的 SIGGRAPH 页面，最后按标题去 arXiv 找预印本。如果仍然拿不到 PDF，流水线会降级到摘要与元数据分析并明确标出，而不是假装读过全文。网络搜索采用可插拔 provider：默认豆包 FeedCoop，离线降级 DuckDuckGo，测试用 mock。调研可以覆盖 arXiv、IEEE、ACM、知乎与 GitHub，汇总出跨来源的 research_notes.md 与 references.bib，并附上 Paper-Notes 两万三千多篇中文解读的链接。',
          },
          {
            type: 'paragraph',
            text: 'Two smaller tools round out the research side. reviewrag builds an index over downloaded papers and recent arXiv work, reads full text and repositories, and drafts a LaTeX survey with BibTeX. Paper2Agent turns a runnable research repository into an MCP server: it scans the repo, runs reference commands for real, writes thin tool wrappers, verifies them in a fresh session, and packages a zip with USAGE.md. A computational paper can then answer questions through an MCP client instead of staying a static PDF.',
            textZh:
              '调研一侧还有两个小工具。reviewrag 对已下载论文和近期 arXiv 工作建索引，阅读全文与代码仓库，再起草带 BibTeX 的 LaTeX 综述。Paper2Agent 把一个可运行的研究仓库转成 MCP server：扫描仓库、真实执行参考命令、生成薄工具封装、在独立会话里验证，最后打包出带 USAGE.md 的 zip。这样一篇计算型论文可以通过 MCP 客户端回答问题，而不只是一份静态 PDF。',
          },
        ],
      },
      {
        title: 'The Web Workbench and Deployment',
        titleZh: 'Web 工作台与线上部署',
        blocks: [
          {
            type: 'paragraph',
            text: 'The front end is a Next.js 14 App Router app with Tailwind and SWR, talking to a FastAPI backend over REST plus SSE. Data lives in Postgres through asyncpg, with project artifacts on the filesystem. Auth uses a signed session cookie, bcrypt plus pepper password hashing, CSRF checks on writes, and optional Feishu or WeChat OAuth. The interface ships in English and Chinese and has a separate mobile layout.',
            textZh:
              '前端是 Next.js 14 App Router 加 Tailwind 与 SWR，通过 REST 与 SSE 连接 FastAPI 后端。数据存在 Postgres（asyncpg），项目产物落在文件系统。鉴权用签名 session cookie、bcrypt 加 pepper 的密码哈希、写操作的 CSRF 校验，另可选飞书或微信 OAuth。界面提供中英文两套文案，并单独做了移动端布局。',
          },
          {
            type: 'image',
            media: {
              type: 'image',
              src: '/uploads/blog/paper-studio/paper-studio-features.jpg',
              alt: 'Paper Studio workbench feature matrix and the seven-gate writing pipeline',
              altZh: 'Paper Studio 工作台功能矩阵与七道 Gate 写作流水线',
              caption:
                'Landing page: the workbench matrix and the seven-gate pipeline at a glance.',
              captionZh: '首页：工作台功能矩阵与七道 Gate 写作流水线一览。',
            },
          },
          {
            type: 'bullets',
            items: [
              'Briefings: subscriptions by topic and venue rank, daily search and LLM innovation analysis, optional Zhihu discussion, plus RSS, webhook, Feishu and WeCom bot delivery.',
              'Search and Wiki: multi-source online search, fuzzy search over the local library, one-click add to Wiki with SSE progress, five-dimension scoring, comments and co-editing.',
              'Writing: project workbench, live gate progress, pipeline logs, paragraph polishing with preview, ECharts charts from plain text, an experiment-code iteration loop, and LaTeX, PDF, Word and Markdown export.',
              'Community: public work pages, real-name discussion groups, replies, and a tutorial center that walks through each module step by step.',
            ],
            itemsZh: [
              '每日简报：按主题与会议等级订阅，每天自动检索并让 LLM 分析创新点，可选知乎讨论，支持 RSS、Webhook、飞书与企微机器人推送。',
              '检索与 Wiki：多源在线检索、本地库模糊搜索，一键加入 Wiki 并看 SSE 进度，配五维评分、留言与协作编辑。',
              '论文写作：项目工作台、Gate 实时进度、流水线日志、分段润色与预览、自然语言生成 ECharts 图表、实验代码迭代循环，以及 LaTeX、PDF、Word、Markdown 导出。',
              '社区：公开作品介绍页、实名讨论组与回复，另有教程中心，把每个模块拆成上手步骤。',
            ],
          },
          {
            type: 'image',
            media: {
              type: 'image',
              src: '/uploads/blog/paper-studio/paper-studio-tutorial.jpg',
              alt: 'Paper Studio Tutorial Center with the module sidebar and step-by-step onboarding',
              altZh: 'Paper Studio 教程中心：左侧模块目录与分步上手指引',
              caption:
                'The tutorial center turns each module into a short step-by-step track, from account setup to briefings, search, wiki and writing.',
              captionZh: '教程中心把每个模块拆成几步操作，从注册到简报、检索、Wiki 与写作逐项走通。',
            },
          },
          {
            type: 'paragraph',
            text: 'The production deployment is a single Fly.io app in Tokyo: Next.js and FastAPI run in one container under supervisord, with Fly Postgres for accounts, tasks and briefings, and a Fly volume for project files, wiki PDFs and briefings. The public domain is research.arthurlirui.com.',
            textZh:
              '线上部署是一个放在东京的 Fly.io 单 app：Next.js 与 FastAPI 在同一容器里由 supervisord 管理，Fly Postgres 存账号、任务与简报，Fly volume 挂项目文件、Wiki PDF 与简报。公网域名是 research.arthurlirui.com。',
          },
        ],
      },
      {
        title: 'Known Limits and the Live Demo',
        titleZh: '已知边界与线上 Demo',
        blocks: [
          {
            type: 'paragraph',
            text: 'A few limits are worth stating clearly. The simulated review in Gate 4 is an assistive five-dimension critique, not real peer review. When a paywalled paper cannot be downloaded, its note is built from abstract or snippet and should be read that way. Experiment code generated in the iteration loop runs in a restricted process, not an operating-system sandbox, and every result still needs a human to accept it. The web app is built as a single-team research workbench, not a multi-tenant enterprise platform.',
            textZh:
              '有几条边界值得说清楚。Gate 4 的模拟审稿是辅助性的五维批评，不等同于真实同行评审。付费论文下载不到时，笔记只能基于摘要或片段生成，阅读时要记住这一点。迭代循环里生成的实验代码运行在受限进程中，不是操作系统级沙箱，结果也需要人确认后再采纳。Web 应用定位是单团队科研工作台，不是多租户企业平台。',
          },
          {
            type: 'paragraph',
            text: 'Paper Studio is live as PCL CloudBrain Research Copilot: daily top-venue briefings, paper search, Wiki notes, a writing workbench and a community. You can register and follow the tutorial without deploying anything. The link is below.',
            textZh:
              'Paper Studio 以「鹏城云脑 科研合伙人」的形态上线：每日顶会简报、论文检索、Wiki 笔记、写作工作台与社区。无需自行部署，注册后跟着教程就能走通全流程。链接在下方。',
          },
        ],
      },
    ],
  },
  {
    id: 'tomography-notes-overview',
    title: 'Tomography Notes: A Reading Map for Ill-Posed CT Reconstruction',
    titleZh: '层析成像手记：病态 CT 重建阅读地图',
    excerpt:
      'Tomographic reconstruction turns X-ray projections into a 3D density field, and becomes brutally ill-posed when views are sparse, angles are narrow, noise dominates or the sample moves. This guide pulls five papers from ICCV 2021 to AAAI 2027 into one map: the problem variants, the shared ideas, the numbers and the open questions.',
    excerptZh:
      '层析重建把一序列 X-ray 投影变成三维密度场，一旦视角稀疏、角度受限、噪声主导或样品在扫描中运动，问题就变得高度病态。本文把从 ICCV 2021 到 AAAI 2027 的五篇论文收进一张地图：问题变体、共享思路、关键数字与仍未解决的问题。',
    date: '2026-12',
    tags: ['Tomography', 'CT Reconstruction', 'Inverse Problems', 'Research Map'],
    category: 'imaging',
    readTime: '9 min',
    status: 'published',
    cover: '/uploads/showcase/ct-rose-t10-poster.jpg',
    links: [
      {
        href: '/showcase/ct-tomography',
        label: 'CT Tomography collection page',
        labelZh: 'CT 断层扫描项目合集页',
      },
      {
        href: '/research/inside-out-reconstruction',
        label: 'Research direction: Inside-Out 3D Reconstruction',
        labelZh: '研究方向：三维重建，由外而内透视万物',
      },
      {
        href: '/publications',
        label: 'All publications',
        labelZh: '全部论文',
      },
    ],
    sections: [
      {
        title: 'The Same Inverse Problem Under Different Scarcity Regimes',
        titleZh: '不同缺失条件下的同一个逆问题',
        blocks: [
          {
            type: 'paragraph',
            text: 'Every paper in this line solves the same equation: detector readings are line integrals of an unknown attenuation field along X-rays, plus noise. With a full rotation, fine angular steps and plenty of dose, filtered backprojection inverts that equation in milliseconds. The interesting cases are the ones where measurements are not enough: a 45° angular range, eight views instead of hundreds, a cryo-ET tilt series buried in noise with a missing wedge of angles, or a specimen that deforms while the gantry turns.',
            textZh:
              '这条研究线上的每篇论文都在解同一个方程：探测器读数等于未知衰减场沿 X 射线的线积分，再叠加噪声。投影覆盖完整旋转、角度步进足够密、剂量充足时，滤波反投影几毫秒就能完成反演。真正有意思的是测量不够的情况：45° 的角度范围，八个而不是几百个视角，被噪声淹没且缺少楔形角度的 cryo-ET 倾斜序列，以及扫描旋转过程中持续形变的样品。',
          },
          {
            type: 'bullets',
            items: [
              'Limited angle: a 45° scan leaves a wide missing wedge, and boundaries and high-frequency structure are the first to go (IntraTomo).',
              'Sparse view: as few as 8 projections over 180°, where FBP collapses and TV-regularized solvers smear fine detail (IntraTomo, convex polyhedra).',
              'Low-dose cryo-ET: missing wedge, sample drift and extreme noise force reconstruction and denoising to be solved together (adaptive differentiable grids).',
              'Dynamic CT: acquisition angle and time are coupled, and geometric deformation entangles with material density evolution (MAT-Gaussian).',
            ],
            itemsZh: [
              '有限角度：45° 扫描留下宽阔的缺失楔形，边界与高频结构最先丢失（IntraTomo）。',
              '稀疏视角：180° 内只有最少 8 个投影，FBP 直接崩坏，TV 正则求解器把细节抹平（IntraTomo、凸多面体）。',
              '低剂量 cryo-ET：缺失楔形、样品漂移与极端噪声，迫使重建与去噪同时求解（可微自适应网格）。',
              '动态 CT：采集角度与时间耦合，几何形变又与材料密度演化纠缠在一起（MAT-Gaussian）。',
            ],
          },
          {
            type: 'metrics',
            items: [
              { label: '篇论文', labelEn: 'Papers', value: '5 篇', valueEn: '5' },
              { label: '年份跨度', labelEn: 'Years', value: '2021 → 2027', valueEn: '2021 → 2027' },
              { label: '动态场景 PSNR', labelEn: 'Dynamic-scene PSNR', value: '39.81 dB', valueEn: '39.81 dB' },
              { label: '整块三维锥束重建', labelEn: 'Full 3D cone-beam recon', value: '约 45 分钟', valueEn: '~45 min' },
            ],
          },
        ],
      },
      {
        title: 'From Coordinate Fields to Explicit Primitives',
        titleZh: '从坐标场到显式基元',
        blocks: [
          {
            type: 'paragraph',
            text: 'The papers fall into two movements. The first three turn tomography into a differentiable optimization problem and make the representation efficient: a self-supervised coordinate field (IntraTomo), an octree of neural features with an explicit rendering engine (NeAT), and an octree of differentiable density grids for noisy biological data (cryo-ET). The two recent papers redesign the primitive itself: convex polyhedra for hard boundaries in sparse-view CT, and temporal Gaussians for continuous-time dynamic CT.',
            textZh:
              '五篇论文可以分成两步。前三篇把层析变成可微优化问题并让表征更高效：自监督坐标场（IntraTomo）、八叉树神经特征加显式渲染引擎（NeAT）、面向高噪声生物数据的八叉树可微密度网格（cryo-ET）。最近两篇则重做基元本身：用凸多面体刻画稀疏视角 CT 的硬边界，用时间高斯处理连续时间动态 CT。',
          },
          {
            type: 'bullets',
            items: [
              'IntraTomo (ICCV 2021). A coordinate network acts as a sinogram prediction prior and is trained self-supervised on the object’s own incomplete projections, iterated with a geometry refinement solver that adds local (TV) and non-local geometric priors. Reaches state of the art on 45° limited angle, 8-view sparse and 8× super-resolution CT, and also handles sinogram extrapolation, inpainting and denoising directly in projection space.',
              'NeAT (SIGGRAPH 2022). A sparse octree whose leaves hold 8-dimensional neural feature grids, decoded by a shared 4,801-parameter MLP. Differentiable log-space Beer-Lambert rendering drives the optimization, and geometric plus radiometric self-calibration is solved inside reconstruction. Full 3D cone-beam reconstruction finishes in about 45 minutes on an A100; NeRF-style training on the same problem takes about 24 hours.',
              'Adaptive differentiable grids (Bioinformatics Advances 2023). An octree of differentiable 3D density grids optimized directly from cryo-ET projections, combining data fidelity with TV, boundary consistency and a cross-node non-local constraint. Nodes split, merge or disable during training, concentrating compute in feature-rich regions. Validated on real SARS-CoV-2, HIV-1 and yeast data with the lowest computing time among the compared methods.',
              'Geometry-adaptive 3D convex polyhedra (ICME 2026). Deformable convex primitives parameterized by bounding planes, density, smoothness and sharpness, rendered by an unordered convex density-accumulation rasterizer instead of alpha blending. Across 15 CT objects in three categories it gains 3.66 dB PSNR and 1.40% SSIM over prior novel-view methods, converges in about 10 minutes, and its synthesized views lift FDK, SART and ASD-POCS by up to 14.07 dB.',
              'MAT-Gaussian (AAAI 2027). A shared canonical Gaussian field plus a deformation network that predicts position, rotation, scale and density at any timestamp t. Filtered coarse-volume initialization stabilizes the ill-posed optimization, and Temporal Material Interface Densification (TMID) moves Gaussians onto evolving attenuation boundaries. Trained only with projection-domain losses, it reaches 39.81 dB PSNR and 0.9657 SSIM on five real dynamic scenes, 2.01 dB above the strongest competitor, with much less training time and storage.',
            ],
            itemsZh: [
              'IntraTomo（ICCV 2021）：坐标网络充当正弦图预测先验，只靠物体自身的不完整投影自监督训练，再与几何细化求解器交替迭代，加入局部（TV）与非局部几何先验。在 45° 有限角、8 视角稀疏与 8 倍超分辨率 CT 上达到 SOTA，还能直接在投影域做正弦图外推、修补与去噪。',
              'NeAT（SIGGRAPH 2022）：稀疏八叉树的叶子节点内嵌 8 维神经特征网格，由共享的 4,801 参数微型 MLP 解码。可微的对数域 Beer-Lambert 渲染驱动优化，几何与光度自标定一并纳入重建求解。A100 上约 45 分钟完成整块三维锥束重建，NeRF 式训练在同一问题上要 24 小时左右。',
              '可微自适应网格（Bioinformatics Advances 2023）：八叉树结构的三维密度网格直接从 cryo-ET 投影优化，数据保真项与 TV、边界一致性、跨节点非局部约束联合求解。训练中节点自适应分裂、合并或禁用，把算力集中到结构丰富的区域。在真实 SARS-CoV-2、HIV-1 与酵母数据上验证，计算时间在对比方法中最低。',
              '几何自适应三维凸多面体（ICME 2026）：可形变凸基元由包围平面、密度、平滑度与锐度参数化，用无序凸密度累积光栅器替代 alpha 混合。在人体器官、动植物与人造物三类共 15 个 CT 物体上，比既有新视角方法高 3.66 dB PSNR 与 1.40% SSIM，约 10 分钟收敛；合成的新视角还能把 FDK、SART、ASD-POCS 的稀疏视角重建最多提升 14.07 dB。',
              'MAT-Gaussian（AAAI 2027）：共享规范高斯场加一个形变网络，预测任意时刻 t 的位置、旋转、尺度与密度。滤波粗体初始化稳住病态优化，时序材料界面致密化（TMID）把高斯搬到不断演化的衰减边界上。仅用投影域损失训练，在五个真实动态场景上取得 39.81 dB PSNR 与 0.9657 SSIM，比最强对比方法高 2.01 dB，训练时间与存储大幅降低。',
            ],
          },
          {
            type: 'gallery',
            cols: 3,
            images: [
              {
                type: 'image',
                src: '/uploads/teasers/intratomo.png',
                alt: 'IntraTomo sparse-view CT reconstruction figure',
                altZh: 'IntraTomo 稀疏视角 CT 重建结果图',
                caption: 'IntraTomo: sparse-view reconstruction with 8 to 20 views over 180°.',
                captionZh: 'IntraTomo：180° 内 8 到 20 个视角的稀疏重建。',
              },
              {
                type: 'image',
                src: '/uploads/teasers/neat2.png',
                alt: 'NeAT pipeline: X-ray images, neural adaptive tomography octree, optimized 3D geometry',
                altZh: 'NeAT 管线：X-ray 图像、神经自适应层析八叉树与优化后的三维几何',
                caption: 'NeAT: from X-ray images to an adaptive octree and a 3D volume with optimized calibration.',
                captionZh: 'NeAT：从 X-ray 图像到自适应八叉树，再到优化标定后的三维体。',
              },
              {
                type: 'image',
                src: '/uploads/figures/adaptive-diff-grids-cryo-et/fig1.png',
                alt: 'Cryo-ET reconstruction comparison on SARS-CoV-2, HIV-1 and yeast cell data',
                altZh: 'SARS-CoV-2、HIV-1 与酵母细胞 cryo-ET 数据的重建对比',
                caption: 'Cryo-ET: reconstruction comparison on SARS-CoV-2, HIV-1 and yeast cell data.',
                captionZh: 'cryo-ET：SARS-CoV-2、HIV-1 与酵母细胞数据上的重建对比。',
              },
              {
                type: 'image',
                src: '/uploads/blog/polyhedron-pepper.jpg',
                alt: 'Convex polyhedra 25-view pepper reconstruction compared with SAX-NeRF',
                altZh: '凸多面体 25 视角甜椒重建与 SAX-NeRF 对比',
                caption: 'Convex polyhedra: 25-view pepper at 34.30 dB in 10 minutes, against SAX-NeRF at 31.04 dB in 4 h 40 min.',
                captionZh: '凸多面体：25 视角甜椒 10 分钟达到 34.30 dB，SAX-NeRF 用 4 小时 40 分钟才到 31.04 dB。',
              },
              {
                type: 'image',
                src: '/uploads/blog/mat-gaussian-recon.jpg',
                alt: 'MAT-Gaussian dynamic CT: crystal sugar and lentils reconstructed at four timestamps',
                altZh: 'MAT-Gaussian 动态 CT：水晶糖与扁豆在四个时刻的重建结果',
                caption: 'MAT-Gaussian: crystal sugar and lentils at four timestamps, volume renderings and X-ray slices.',
                captionZh: 'MAT-Gaussian：水晶糖与扁豆在四个时刻的体渲染与 X-ray 切片。',
              },
            ],
          },
        ],
      },
      {
        title: 'Shared Design Principles Across the Series',
        titleZh: '贯穿全线的共同设计原则',
        blocks: [
          {
            type: 'paragraph',
            text: 'The papers change problems, datasets and primitives, but three design choices recur in all of them.',
            textZh: '五篇论文换了问题、数据集与基元，但三个设计选择反复出现。',
          },
          {
            type: 'bullets',
            items: [
              'Learn from the projections themselves. None of these methods needs a ground-truth volume. IntraTomo trains a coordinate network on the incomplete sinogram, while NeAT, the cryo-ET grids, convex polyhedra and MAT-Gaussian put measured projections at the center of the loss. Ground truth is replaced by physics: a differentiable X-ray forward model.',
              'Put representation capacity where the object has structure. The line moves from a coordinate MLP, to octrees of neural feature grids and differentiable density grids, to convex polyhedra that deform to boundaries, to temporal Gaussians that densify at moving material interfaces. Explicit structure culls empty space; the learned part regularizes whatever remains.',
              'Keep X-ray physics inside the renderer. Log-space Beer-Lambert integration in NeAT, density accumulation instead of alpha blending in the polyhedron rasterizer and material-aware attenuation in MAT-Gaussian all depart from RGB NeRF practice. The closer the renderer stays to X-ray imaging, the less the optimizer has to invent.',
            ],
            itemsZh: [
              '只从投影本身学习。这些方法都不需要体数据真值。IntraTomo 在不完整的正弦图上训练坐标网络；NeAT、cryo-ET 网格、凸多面体与 MAT-Gaussian 都把实测投影放在损失函数的中心。真值的位置由物理填补：一个可微的 X 射线正向模型。',
              '把表征容量放在物体有结构的地方。这条线从坐标 MLP，走到神经特征网格与可微密度网格构成的八叉树，再走到贴合边界的凸多面体，以及向运动材料界面聚集的时间高斯。显式结构剔除空白，学习到的部分负责正则。',
              '把 X 射线物理留在渲染器里。NeAT 的对数域 Beer-Lambert 积分、多面体光栅器的密度累积替代 alpha 混合、MAT-Gaussian 的材质感知衰减，都不同于 RGB NeRF 的惯例。渲染器越贴近 X 射线成像，优化器就越不需要凭空编造。',
            ],
          },
          {
            type: 'quote',
            text: 'The projection is the only ground truth a CT scan has. Everything else has to come from representation and physics.',
            textZh: '投影就是一次 CT 扫描唯一的真值，其余一切只能来自表征与物理。',
          },
        ],
      },
      {
        title: 'Headline Results Side by Side',
        titleZh: '核心结果对照',
        blocks: [
          {
            type: 'paragraph',
            text: 'A quick reference for the headline results, so the five posts can be read against each other.',
            textZh: '把核心结果放在一处对照，方便五篇文章互相参照。',
          },
          {
            type: 'bullets',
            items: [
              'IntraTomo: 45° limited-angle, 8-view sparse and 8× super-resolution CT on simulated and real 2D/3D data.',
              'NeAT: full 3D cone-beam volume in about 45 minutes on an A100, where NeRF needs about 24 hours.',
              'Adaptive differentiable grids: joint reconstruction and denoising on real SARS-CoV-2, HIV-1 and yeast cryo-ET data, with the lowest computing time among compared methods.',
              'Convex polyhedra: +3.66 dB PSNR and +1.40% SSIM over prior novel-view methods, 10-minute convergence, and up to +14.07 dB for classical sparse-view solvers across 15 CT objects.',
              'MAT-Gaussian: 39.81 dB PSNR and 0.9657 SSIM on five real dynamic scenes, +2.01 dB over the strongest competitor, at about 1/19 of the storage.',
            ],
            itemsZh: [
              'IntraTomo：在模拟与真实 2D/3D 数据上完成 45° 有限角、8 视角稀疏与 8 倍超分辨率 CT。',
              'NeAT：A100 上约 45 分钟重建整块三维锥束体，NeRF 需要约 24 小时。',
              '可微自适应网格：在真实 SARS-CoV-2、HIV-1 与酵母 cryo-ET 数据上联合重建与去噪，计算时间在对比方法中最低。',
              '凸多面体：较既有新视角方法 +3.66 dB PSNR、+1.40% SSIM，10 分钟收敛，15 个 CT 物体上让经典稀疏视角求解器最高提升 14.07 dB。',
              'MAT-Gaussian：五个真实动态场景上 39.81 dB PSNR、0.9657 SSIM，比最强对比方法高 2.01 dB，存储约 1/19。',
            ],
          },
        ],
      },
      {
        title: 'Open Questions for Dynamic and Hybrid CT',
        titleZh: '动态与混合 CT 的开放问题',
        blocks: [
          {
            type: 'paragraph',
            text: 'In the well-sampled regime tomography is a textbook inversion. These papers make the ill-posed regime programmable, but several questions are still open.',
            textZh: '在测量充足的区间，层析重建是教科书里的反演问题。这批论文让病态区间变得可编程，但仍有几个问题悬而未决。',
          },
          {
            type: 'bullets',
            items: [
              'Evaluating dynamic CT without dynamic ground truth. Projection losses remove the need for a ground-truth volume during training, yet evaluation still needs a reference, and what counts as a fair reference for a deforming sample is unsettled.',
              'Hard boundaries and motion in one primitive. Convex polyhedra target sharp interfaces in static volumes; temporal Gaussians handle motion but inherit some smoothing. A temporal polyhedron or a hybrid field is an open design space.',
              'Calibration under deformation. NeAT folds geometric and radiometric calibration into static reconstruction; dynamic scans add per-view pose drift that is not yet modeled jointly.',
              'Scaling to clinical and streaming settings. Current scenes are small; clinical cone-beam volumes, real-time guidance and memory budgets will demand coarser representations and faster solvers.',
              'Noisy biological regimes. Cryo-ET still lives at low SNR and missing wedges, and learned priors beyond TV and non-local regularization are only starting to be explored.',
            ],
            itemsZh: [
              '没有动态真值时如何评估动态 CT。投影域损失让训练不再依赖动态体真值，但评估仍需要参照；对一个持续形变的样品，什么算公平的参照还没有定论。',
              '把硬边界与运动放进同一个基元。凸多面体解决静态体数据里的锐利界面，时间高斯能处理运动却继承了一定的平滑性。时序多面体或混合场仍是一片待探索的设计空间。',
              '形变下的联合标定。NeAT 把几何与光度标定纳入静态重建；动态扫描还叠加了逐视角的位姿漂移，目前尚未联合建模。',
              '走向临床与流式场景。现有场景规模不大；临床锥束体数据、实时引导与内存预算会要求更粗的表征与更快的求解器。',
              '高噪声生物场景。cryo-ET 仍处在低信噪比与缺失楔形之中，超出 TV 与非局部正则的学习式先验才刚开始被探索。',
            ],
          },
        ],
      },
      {
        title: 'Reading Path Through the Series',
        titleZh: '系列阅读路线',
        blocks: [
          {
            type: 'paragraph',
            text: 'Each paper has its own deep-dive post, placed in publication order after this map. Start with IntraTomo for the self-supervised core, continue with NeAT for the rendering engine, then read the cryo-ET grid paper for the noisy biological end of the spectrum, the polyhedron paper for the representation argument, and MAT-Gaussian for the move into time. The CT Tomography collection page keeps the demo videos of the two latest works in one place.',
            textZh:
              '每篇论文都有一篇独立的深读文章，在本导览之后按发表顺序排列。建议从 IntraTomo 看自监督内核，接着读 NeAT 看渲染引擎，然后读 cryo-ET 网格那篇了解最嘈杂的生物数据场景，读凸多面体理解对表征的辩论，最后读 MAT-Gaussian 进入时间维度。站内的 CT 断层扫描项目合集页还把最新两项工作的演示视频集中放在一处。',
          },
        ],
      },
    ],
  },
  {
    id: 'mat-gaussian-dynamic-ct',
    title: 'MAT-Gaussian: Continuous-Time Dynamic CT Reconstruction',
    titleZh: 'MAT-Gaussian：连续时间动态 CT 重建',
    excerpt:
      'When the object deforms while being scanned, no static volume can explain the projections. Our AAAI 2027 paper decouples motion from material density with a temporal Gaussian field, reaching 39.81 dB on five real dynamic scenes, 2.01 dB above the strongest prior method, with 1/19th the storage.',
    excerptZh:
      '物体在扫描中持续形变时，任何静态体都无法解释全部投影。我们的 AAAI 2027 论文用时序高斯场把运动与材料密度解耦，在五个真实动态场景上取得 39.81 dB，比最强已有方法高 2.01 dB，存储仅需 1/19。',
    date: '2026-12',
    tags: ['Dynamic CT', 'Gaussian Splatting', 'AAAI 2027'],
    category: 'digital-twin',
    readTime: '10 min',
    status: 'published',
    cover: '/uploads/blog/mat-gaussian-recon.jpg',
    sections: [
      {
        title: 'Why Dynamic CT Breaks Static Assumptions',
        titleZh: '动态 CT 为什么会击穿静态假设',
        blocks: [
          {
            type: 'paragraph',
            text: 'Static CT assumes the object never moves: every projection, from every angle, describes one and the same attenuation volume. The moment the object changes during the scan, that assumption breaks. Each projection records a different instantaneous state. Imagine CT-scanning a continuously rising dough, where every view catches a different geometric configuration. Reconstructing independent volumes from such data introduces severe motion artifacts and temporal blurring, and makes the inverse problem badly ill-posed.',
            textZh:
              '静态 CT 假设物体纹丝不动：所有角度的投影描述同一个衰减体。一旦物体在扫描过程中发生变化，这个假设就崩塌了，每张投影记录的都是不同的瞬时状态。想象给一团持续发酵膨胀的面团做 CT，每个视角捕捉到的几何构型都不一样。对这样的数据独立重建各帧体数据，会带来严重的运动伪影与时间模糊，反问题也变得高度病态。',
          },
          {
            type: 'paragraph',
            text: 'Three difficulties compound each other. First, acquisition angle and time are coupled, so no multi-view set corresponds to a single instant. Second, the attenuation coefficient entangles geometry and material: a wilting rose shrinks its petals (geometry) while losing cellular water (density), and the two effects are indistinguishable from attenuation alone. Third, X-ray projections are line integrals without depth or texture, so boundaries arise purely from density discontinuities, and in dynamic scenes those material interfaces keep moving.',
            textZh:
              '三重困难相互叠加。其一，采集角度与时间耦合，不存在对应同一时刻的多视角投影组。其二，衰减系数同时编码几何与材料：一朵枯萎的玫瑰，花瓣收缩是几何变化，细胞失水是密度变化，仅凭衰减信号二者无法区分。其三，X-ray 投影是没有深度、没有纹理的线积分，边界只能来自密度突变，而动态场景中这些材料界面还在不断移动。',
          },
          {
            type: 'image',
            media: {
              type: 'image',
              src: '/uploads/blog/mat-gaussian-geometry.jpg',
              alt: 'Cone-beam CT geometry and X-ray projection simulation',
              altZh: '锥束 CT 扫描几何与 X-ray 投影模拟',
              caption: 'Fig. 1. Cone-beam CT geometry: each detector pixel integrates attenuation along one ray.',
              captionZh: '图 1：锥束 CT 几何，每个探测器像素沿一条射线积分衰减。',
            },
          },
          {
            type: 'paragraph',
            text: 'We specifically target aperiodic dynamics, where the change never repeats and cannot be binned into phases like cardiac motion. The ST-tomography benchmark provides five real scenes: a rose wilting over 9.5 hours, viscous fluid flowing for 2h12m, dough rising for 4h27m with an embedded hazelnut, lentil and lupin seeds swelling for 5h12m, and sugar crystals dissolving in 43 minutes.',
            textZh:
              '我们特别关注非周期动态：变化永不重复，无法像心脏运动那样按相位分桶。ST-tomography 基准提供了五个真实场景：9.5 小时内逐渐枯萎的玫瑰、流动 2 小时 12 分的高粘度流体（内嵌气泡移动破裂）、4 小时 27 分内持续膨胀的面团（内嵌一颗榛子）、5 小时 12 分内吸水膨胀的扁豆与羽扇豆种子、以及 43 分钟内逐渐溶解的糖晶体。',
          },
        ],
      },
      {
        title: 'Material-Aware Temporal Gaussians',
        titleZh: '材质感知的时序高斯场',
        blocks: [
          {
            type: 'paragraph',
            text: 'MAT-Gaussian represents the scene as a material-aware temporal Gaussian field. One shared canonical set of 3D Gaussians is learned, and a Continuous Gaussian Deformation Field (CGDF) predicts each Gaussian’s position, rotation, scale, and density at any timestamp t. The reconstruction can therefore be queried continuously, instead of storing an independent volume per frame.',
            textZh:
              'MAT-Gaussian 把场景表示为材质感知的时序高斯场：学习一组共享的规范 3D 高斯，再由连续高斯形变场（CGDF）预测任意时刻 t 每个高斯的位置、旋转、尺度与密度，重建因此可以连续查询，不必为每帧存储一份独立体数据。',
          },
          {
            type: 'image',
            media: {
              type: 'image',
              src: '/uploads/blog/mat-gaussian-overview.jpg',
              alt: 'MAT-Gaussian method overview: initialization, deformation field, TMID, and projection-domain optimization',
              altZh: 'MAT-Gaussian 方法总览：初始化、形变场、TMID 与投影域优化',
              caption: 'Fig. 3. Overview: (a) filtered coarse-volume initialization, (b) continuous Gaussian deformation, (c) temporal material interface densification, (d) projection-domain optimization.',
              captionZh: '图 3：方法总览。(a) 滤波粗体初始化，(b) 连续高斯形变，(c) 时序材料界面致密化，(d) 投影域优化。',
            },
          },
          {
            type: 'bullets',
            items: [
              'FCV-GI: a SART coarse volume from the first 10 temporally adjacent projections, filtered and sampled into canonical Gaussians, gives the ill-posed optimization a stable geometric and densitometric prior.',
              'CGDF: a shared MLP with four lightweight heads predicts per-timestamp offsets of position, rotation, scale, and density from frequency-encoded (center, t) pairs.',
              'TMID: instead of densifying where rendering gradients are large, we accumulate local density contrast in deformed KNN neighborhoods and split Gaussians that persistently sit on material boundaries.',
              'Projection-domain supervision: L1 + SSIM + Sobel edge loss + frozen DINOv3 feature loss; no ground-truth dynamic volumes are ever needed.',
            ],
            itemsZh: [
              'FCV-GI：用前 10 张时间相邻投影做 SART 粗重建，滤波后采样为规范高斯，为病态优化提供稳定的几何与密度先验。',
              'CGDF：共享 MLP 加四个轻量头，从频率编码的（中心， t）预测位置、旋转、尺度、密度的逐时刻偏移。',
              'TMID：不再按渲染梯度大小致密化，而是在形变后的 KNN 邻域内累积局部密度对比，分裂持续处于材料边界上的高斯。',
              '投影域监督：L1 + SSIM + Sobel 边缘损失 + 冻结 DINOv3 特征损失，全程不需要动态体真值。',
            ],
          },
          {
            type: 'image',
            media: {
              type: 'image',
              src: '/uploads/blog/mat-gaussian-init.jpg',
              alt: 'Comparison of Gaussian initialization strategies on the Rose scene',
              altZh: 'Rose 场景上不同高斯初始化策略的对比',
              caption: 'Fig. 2. FCV-GI initialization matches object geometry far better than random or FDK-based initialization.',
              captionZh: '图 2：FCV-GI 初始化比随机初始化与 FDK 初始化更贴合物体几何。',
            },
          },
        ],
      },
      {
        title: 'Sharper Boundaries at a Fraction of the Storage',
        titleZh: '更锐的边界，更小的存储',
        blocks: [
          {
            type: 'paragraph',
            text: 'On held-out X-ray projections of the five scenes, MAT-Gaussian reaches 39.81 dB PSNR and 0.9657 SSIM on average, best on every scene, 2.01 dB above the strongest baseline X2-Gaussian, and 3.08 dB above STNF4D on the challenging Fluid scene. Ablations confirm the design: the deformation field alone lifts a static baseline from 29.23 to 38.78 dB, TMID adds another 0.69 dB, and edge-perceptual regularization brings it to 39.81 dB.',
            textZh:
              '在五个场景的留出 X-ray 投影上，MAT-Gaussian 平均达到 39.81 dB PSNR 与 0.9657 SSIM，每个场景都是最优，比最强基线 X2-Gaussian 高 2.01 dB，在最具挑战的 Fluid 场景上比 STNF4D 高 3.08 dB。消融实验印证了设计：仅形变场就把静态基线从 29.23 dB 拉到 38.78 dB，TMID 再加 0.69 dB，边缘感知正则最终带到 39.81 dB。',
          },
          {
            type: 'metrics',
            items: [
              { label: '平均 PSNR', labelEn: 'Avg PSNR', value: '39.81 dB', valueEn: '39.81 dB' },
              { label: '对比最强基线', labelEn: 'vs strongest baseline', value: '+2.01 dB', valueEn: '+2.01 dB' },
              { label: '训练时间', labelEn: 'Training time', value: '70 分钟（−31.4%）', valueEn: '70 min (−31.4%)' },
              { label: '模型存储', labelEn: 'Model storage', value: '9.89 MB（1/19）', valueEn: '9.89 MB (1/19th)' },
            ],
          },
          {
            type: 'image',
            media: {
              type: 'image',
              src: '/uploads/blog/mat-gaussian-sugar-nvs.jpg',
              alt: 'Qualitative comparison of dynamic X-ray novel-view synthesis on the Sugar dataset',
              altZh: 'Sugar 数据集上动态 X-ray 新视角合成的定性对比',
              caption: 'Fig. 4. Sugar dissolution at T = 0.1 / 0.5 / 0.9: MAT-Gaussian tracks the receding solid-liquid interface while baselines over-smooth it.',
              captionZh: '图 4：T = 0.1 / 0.5 / 0.9 的糖溶解过程，MAT-Gaussian 准确跟踪不断后退的固液界面，基线方法则过度平滑。',
            },
          },
          {
            type: 'paragraph',
            text: 'In the reconstructed volumes, the differences become structural. For dissolving sugar, our sagittal slices show sharper solid-liquid boundaries and clearer separation between adjacent crystals; for swelling seeds, individual contours stay distinguishable even in densely packed regions, where X2-Gaussian merges neighboring structures. Efficiency matters too: our compact MLP deformation costs 1.94 MB where X2-Gaussian’s multi-plane encoding costs 182 MB, so the total model drops from 189.85 MB to 9.89 MB, and training on a single RTX 4090 from 102 to 70 minutes.',
            textZh:
              '在重建体数据上，差异体现在结构层面：溶解糖的矢状面切片里，我们的固液边界更锐利、相邻晶体分离更清晰；膨胀种子里，即使密集堆叠区域也能分辨单颗轮廓，而 X2-Gaussian 会把相邻结构粘连在一起。效率同样重要：我们紧凑的 MLP 形变仅 1.94 MB，X2-Gaussian 的多平面编码却要 182 MB；总模型从 189.85 MB 降到 9.89 MB，单张 RTX 4090 上训练时间从 102 分钟降到 70 分钟。',
          },
          {
            type: 'image',
            media: {
              type: 'image',
              src: '/uploads/blog/mat-gaussian-recon.jpg',
              alt: 'Reconstructed CT volumes of the Sugar and Seeds scenes at four timestamps',
              altZh: 'Sugar 与 Seeds 场景四个时刻的重建 CT 体',
              caption: 'Fig. 5. 3D renderings and sagittal slices of Sugar (dissolution) and Seeds (swelling) at four moments.',
              captionZh: '图 5：Sugar（溶解）与 Seeds（膨胀）四个时刻的三维渲染与矢状面切片。',
            },
          },
          {
            type: 'gallery',
            cols: 3,
            images: [
              {
                type: 'video',
                src: '/uploads/showcase/ct-rose-t01.mp4',
                autoplay: true,
                ratio: 'square',
                alt: 'Rose reconstructed at T = 0.1',
                altZh: 'Rose 场景 T = 0.1 时刻重建',
                caption: 'Rose · T = 0.1',
                captionZh: 'Rose · T = 0.1',
              },
              {
                type: 'video',
                src: '/uploads/showcase/ct-rose-t05.mp4',
                autoplay: true,
                ratio: 'square',
                alt: 'Rose reconstructed at T = 0.5',
                altZh: 'Rose 场景 T = 0.5 时刻重建',
                caption: 'Rose · T = 0.5',
                captionZh: 'Rose · T = 0.5',
              },
              {
                type: 'video',
                src: '/uploads/showcase/ct-rose-t10.mp4',
                autoplay: true,
                ratio: 'square',
                alt: 'Rose reconstructed at T = 1.0',
                altZh: 'Rose 场景 T = 1.0 时刻重建',
                caption: 'Rose · T = 1.0',
                captionZh: 'Rose · T = 1.0',
              },
            ],
          },
        ],
      },
      {
        title: 'What Makes Aperiodic 4D CT Work',
        titleZh: '非周期 4D CT 成立的关键',
        blocks: [
          {
            type: 'bullets',
            items: [
              'Explicitly decoupling motion from material density is what makes aperiodic 4D CT work; a static representation is off by 10.58 dB.',
              'Densification should follow physics rather than photometry: persistent density gaps locate material interfaces far more reliably than rendering gradients.',
              'Continuous-time queries cost almost nothing extra: one shared canonical field plus a 1.94 MB deformation MLP replaces 182 MB of multi-plane features.',
            ],
            itemsZh: [
              '显式解耦运动与材料密度，是非周期 4D CT 的关键；静态表示要差 10.58 dB。',
              '致密化应该听物理的，而不是光度信号的：用持续密度间隙定位材料界面，比渲染梯度可靠得多。',
              '连续时间查询几乎是白送的：一组共享规范场加 1.94 MB 的形变 MLP，就顶替了 182 MB 的多平面特征。',
            ],
          },
          {
            type: 'paragraph',
            text: 'MAT-Gaussian appears at AAAI 2027. The full paper, project gallery, and the companion ICME 2026 work on convex polyhedral primitives are linked from the publication page.',
            textZh:
              'MAT-Gaussian 发表于 AAAI 2027。论文全文、项目演示页以及姊妹工作（ICME 2026 的凸多面体基元）都可以从论文详情页直达。',
          },
        ],
      },
    ],
  },
  {
    id: 'polyhedron-sparse-view-ct',
    title: 'Convex Polyhedra for Sparse-View CT Reconstruction',
    titleZh: '用凸多面体重建稀疏视角 CT',
    excerpt:
      'Gaussians blur exactly what CT needs most: hard boundaries. Our ICME 2026 paper swaps ellipsoidal primitives for radiative 3D convex polyhedra with a physics-correct density-accumulation rasterizer, gaining 3.66 dB over R2-Gaussian while training 28× faster than SAX-NeRF.',
    excerptZh:
      '高斯模糊的恰恰是 CT 最需要的硬边界。我们的 ICME 2026 论文把椭球基元换成辐射三维凸多面体，配合符合物理的密度累积光栅器，比 R2-Gaussian 高 3.66 dB，训练比 SAX-NeRF 快 28 倍。',
    date: '2026-12',
    tags: ['Sparse-View CT', 'Convex Polyhedron', 'ICME 2026'],
    category: 'imaging',
    readTime: '8 min',
    status: 'published',
    cover: '/uploads/blog/polyhedron-pepper.jpg',
    sections: [
      {
        title: 'Why Ellipsoidal Gaussians Blur CT Boundaries',
        titleZh: '椭球高斯为何会抹糊 CT 边界',
        blocks: [
          {
            type: 'paragraph',
            text: 'Gaussian-based CT methods inherit two structural weaknesses from 3DGS. The quality-primitive trade-off demands a huge number of ellipsoids to capture fine anatomical detail, and isotropic basis functions inherently blur sharp boundaries and spiky structures, precisely the features a radiologist reads first. Biology offers a different metaphor: organs and tissues are assemblies of compact functional units with well-defined shapes. That observation motivates replacing Gaussians with deformable 3D convex polyhedra as the atom of tomographic representation.',
            textZh:
              '基于高斯的 CT 方法从 3DGS 继承了两个结构性弱点：质量与基元数量的取舍需要海量椭球才能刻画细微解剖结构；各向同性基函数天然模糊锐利边界与尖刺形状，而这恰恰是影像科医生最先看的地方。生物学提供了另一种隐喻：器官与组织是由形状明确的紧凑功能单元组装而成的。这个观察促使我们用可变形三维凸多面体取代高斯，作为断层表示的原子。',
          },
          {
            type: 'image',
            media: {
              type: 'image',
              src: '/uploads/blog/polyhedron-pepper.jpg',
              alt: 'Reconstruction of the pepper case compared with SAX-NeRF',
              altZh: 'Pepper 案例与 SAX-NeRF 的重建对比',
              caption: 'Fig. 1. Pepper reconstruction: sharper edges and faster convergence than SAX-NeRF under sparse views.',
              captionZh: '图 1：Pepper 重建，稀疏视角下边缘比 SAX-NeRF 更锐利，收敛也更快。',
            },
          },
        ],
      },
      {
        title: 'Radiative Convex Polyhedra and Unordered Density Accumulation',
        titleZh: '辐射凸多面体与无序密度累积',
        blocks: [
          {
            type: 'paragraph',
            text: 'Each primitive is the intersection of J half-spaces, softened into a differentiable polyhedral SDF by a LogSumExp approximation: a smoothness parameter δ controls how hard the edges are, a sharpness parameter σ controls the boundary transition, and a central density ρ encodes the material’s attenuation. The key property is that this is a radiative primitive: X-ray attenuation is isotropic, so view-dependent spherical harmonics and alpha-blending opacity are replaced by a single physical density, consistent with Beer-Lambert attenuation.',
            textZh:
              '每个基元是 J 个半空间的交集，经 LogSumExp 近似软化成可微分的 polyhedral SDF：平滑参数 δ 控制边缘硬度，锐度参数 σ 控制边界过渡，中心密度 ρ 编码材料衰减。关键在于这是一个「辐射」基元：X-ray 衰减是各向同性的，视角相关的球谐函数与 alpha 混合不透明度被单一物理密度取代，与 Beer-Lambert 衰减一致。',
          },
          {
            type: 'image',
            media: {
              type: 'image',
              src: '/uploads/blog/polyhedron-overview.jpg',
              alt: 'System overview: from multi-view X-ray images to radiative convex polyhedra',
              altZh: '系统总览：从多视角 X-ray 图像到辐射凸多面体',
              caption: 'Fig. 3. Overview: vertices are projected to the image plane, convex hulls rasterized, and X-ray images rendered by Beer’s law.',
              captionZh: '图 3：总览。顶点投影到像平面，构建凸包光栅化，按 Beer 定律渲染 X-ray 图像。',
            },
          },
          {
            type: 'paragraph',
            text: 'Rendering has to follow the physics. RGB pipelines alpha-blend sorted surfaces; X-rays instead accumulate attenuation along each ray regardless of ordering. Our CUDA rasterizer therefore skips depth sorting entirely and directly accumulates each projected polyhedron’s density contribution per pixel. This unordered density-accumulation strategy mirrors Eq. 1 of the imaging model and is fully parallelized for both forward and backward passes.',
            textZh:
              '渲染环节必须让物理说了算。RGB 管线对排序后的表面做 alpha 混合；X-ray 则是沿每条射线累积衰减、与顺序无关。因此我们的 CUDA 光栅器完全跳过深度排序，直接累积每个多面体投影到像素上的密度贡献。这一「无序密度累积」策略与成像模型的线积分公式一致，前向与反向均全并行。',
          },
        ],
      },
      {
        title: 'Accuracy Across Human, Natural and Man-Made Scans',
        titleZh: '人体、动植物与人造物扫描上的重建精度',
        blocks: [
          {
            type: 'paragraph',
            text: 'Across 15 X-ray cases in three categories (human organs: chest, foot, head, jaw, pancreas; plants and animals: beetle, bonsai, broccoli, kingsnake, pepper; artificial objects: backpack, engine, mount, present, teapot), the method averages 49.98 dB PSNR and 0.9960 SSIM in novel-view synthesis with 25 training views. That is 3.66 dB above R2-Gaussian and 4.78 dB above SAX-NeRF, while a single scene trains in 10 minutes on one RTX 4090 versus SAX-NeRF’s 4 hours 40 minutes.',
            textZh:
              '在三类共 15 个 X-ray 案例上（人体器官：胸、足、头、下颌、胰腺；动植物：甲虫、盆栽、西兰花、王蛇、辣椒；人造物：背包、发动机、山、礼盒、茶壶），该方法以 25 个训练视角在新视角合成中平均达到 49.98 dB PSNR 与 0.9960 SSIM，比 R2-Gaussian 高 3.66 dB、比 SAX-NeRF 高 4.78 dB；单场景在一张 RTX 4090 上训练 10 分钟，而 SAX-NeRF 需要 4 小时 40 分。',
          },
          {
            type: 'metrics',
            items: [
              { label: '平均 PSNR', labelEn: 'Avg PSNR', value: '49.98 dB', valueEn: '49.98 dB' },
              { label: '对比 R2-Gaussian', labelEn: 'vs R2-Gaussian', value: '+3.66 dB', valueEn: '+3.66 dB' },
              { label: '单场景训练', labelEn: 'Training per scene', value: '10 分钟', valueEn: '10 min' },
              { label: '稀疏视角 ASD-POCS 增益', labelEn: 'ASD-POCS gain in sparse-view CT', value: '+14.07 dB', valueEn: '+14.07 dB' },
            ],
          },
          {
            type: 'image',
            media: {
              type: 'image',
              src: '/uploads/blog/polyhedron-jawfoot.jpg',
              alt: 'Qualitative comparison on the jaw and foot scenes',
              altZh: '下颌与足部场景的定性对比',
              caption: 'Fig. 4. Jaw and foot: our method resolves sharp structures such as teeth that baselines blur.',
              captionZh: '图 4：下颌与足部。牙齿等锐利结构在我们的方法里清晰可辨，基线则一片模糊。',
            },
          },
          {
            type: 'paragraph',
            text: 'For sparse-view CT reconstruction, we feed 5 original plus 95 synthesized views into classical algorithms: FDK, SART, and ASD-POCS gain +12.41, +13.72, and +14.07 dB respectively over their 5-view baselines, which shows the convex representation produces physically reliable novel views, not just plausible images. Convergence is just as fast: within 180 seconds the ribs and blood vessels of the chest case are already crisp, where NAF is still noisy.',
            textZh:
              '在稀疏视角 CT 重建中，我们把 5 张原始视图加上 95 张合成视图喂给经典算法：FDK、SART、ASD-POCS 分别比 5 视角基线提升 +12.41、+13.72、+14.07 dB，说明凸多面体表征产出的是物理上可靠的新视角，而不只是「看起来像」。收敛同样干脆：180 秒内胸部案例的肋骨与血管已经清晰，NAF 还是一片噪声。',
          },
          {
            type: 'image',
            media: {
              type: 'image',
              src: '/uploads/blog/polyhedron-convergence.jpg',
              alt: 'Convergence comparison with NAF at 10, 60, and 180 seconds',
              altZh: '与 NAF 在 10 / 60 / 180 秒的收敛对比',
              caption: 'Fig. 5. Convergence on the chest case at 10 s / 60 s / 180 s, versus NAF.',
              captionZh: '图 5：胸部案例在 10 / 60 / 180 秒的收敛对比（vs NAF）。',
            },
          },
          {
            type: 'gallery',
            cols: 3,
            images: [
              {
                type: 'video',
                src: '/uploads/showcase/ct-head.mp4',
                autoplay: true,
                ratio: 'square',
                alt: 'Human head CT reconstruction',
                altZh: '人体头部 CT 重建',
                caption: 'Head · human organs',
                captionZh: 'Head · 人体器官',
              },
              {
                type: 'video',
                src: '/uploads/showcase/ct-bonsai.mp4',
                autoplay: true,
                ratio: 'square',
                alt: 'Bonsai CT reconstruction',
                altZh: '盆栽 CT 重建',
                caption: 'Bonsai · plants & animals',
                captionZh: 'Bonsai · 动植物',
              },
              {
                type: 'video',
                src: '/uploads/showcase/ct-engine.mp4',
                autoplay: true,
                ratio: 'square',
                alt: 'Engine CT reconstruction',
                altZh: '发动机 CT 重建',
                caption: 'Engine · artificial objects',
                captionZh: 'Engine · 人造物',
              },
            ],
          },
        ],
      },
      {
        title: 'What Representation Choice Teaches About CT',
        titleZh: '表征选择对 CT 重建意味着什么',
        blocks: [
          {
            type: 'bullets',
            items: [
              'Representation shape matters: convex polyhedra model hard boundaries and spiculated surfaces that ellipsoidal Gaussians fundamentally blur.',
              'Match the compositing rule to the physics: with unordered density accumulation instead of alpha blending, X-ray rendering becomes both simpler and more accurate.',
              'Explicit primitives are fast: 10 minutes per scene, and synthesized views measurably improve downstream FDK/SART/ASD-POCS reconstruction.',
            ],
            itemsZh: [
              '表征的形状很重要：凸多面体天然刻画硬边界与尖刺表面，这是椭球高斯从根本上难以表达的。',
              '合成规则要与物理匹配：用无序密度累积而非 alpha 混合，X-ray 渲染既更简单也更准确。',
              '显式基元速度占优：单场景 10 分钟，且合成视图可实测地提升下游 FDK/SART/ASD-POCS 重建。',
            ],
          },
          {
            type: 'paragraph',
            text: 'This work appears at ICME 2026. Together with MAT-Gaussian (AAAI 2027), it sketches our broader agenda: picking the representation primitive that matches each imaging physics, convex polyhedra for static sparse-view CT and temporal Gaussians for continuous-time dynamics.',
            textZh:
              '本工作发表于 ICME 2026。它与 MAT-Gaussian（AAAI 2027）一起勾勒出我们更大的研究图景：为每种成像物理选择匹配的表征基元，静态稀疏视角用凸多面体，连续时间动态用时序高斯。',
          },
        ],
      },
    ],
  },
  {
    id: 'uav-long-term-following',
    title: 'FAST: Real-Time Long-Term Target Following on UAVs',
    titleZh: 'FAST：无人机上的实时长期目标跟随',
    excerpt:
      'Making a consumer quadrotor follow one person for minutes, not seconds. Our CVPRW 2016 work couples a frequency-domain tracker with a spatial detector, so redetection after full occlusion costs no extra classifier and no exhaustive search, and everything runs in real time onboard the drone.',
    excerptZh:
      '让消费级四旋翼跟随一个人长达数分钟而非数秒。我们的 CVPRW 2016 工作把频率域跟踪器和空间域检测器结合起来：完全遮挡后的重检测不再需要额外分类器与穷举搜索，全部在机上实时运行。',
    date: '2026-12',
    tags: ['Visual Tracking', 'UAV', 'CVPRW 2016'],
    category: 'robotics',
    readTime: '6 min',
    status: 'published',
    cover: '/uploads/blog/uav-tracking-cover.jpg',
    sections: [
      {
        title: 'Why Short-Term Trackers Fail Over Minutes',
        titleZh: '短期跟踪器为何撑不过几分钟',
        blocks: [
          {
            type: 'paragraph',
            text: 'Short-term trackers, the correlation-filter family that dominated benchmarks back then, are excellent for a few hundred frames: they are fast, and as long as the target stays visible and roughly stable, they lock on tightly. The word "long-term" is where everything breaks down. Over minutes of flight, a person walks behind a pillar, leaves the frame entirely, changes scale from a distant dot to a half-frame figure, and their appearance slowly drifts under changing illumination. A tracker that never verifies itself simply drifts onto the background and never comes back.',
            textZh:
              '以相关滤波为代表的短期跟踪器当年统治了各类基准，在几百帧内表现极佳：速度快，只要目标始终可见、外观大致稳定，就能死死咬住。问题出在“长期”二字。在数分钟的飞行中，行人会走到立柱后面、完全出画、从远处的一个小点变成占半幅画面的身影，外观也随光照缓慢漂移。一个从不自我校验的跟踪器会悄悄漂移到背景上，再也回不来。',
          },
          {
            type: 'paragraph',
            text: 'On a UAV, the difficulty is compounded by the platform itself. Every millisecond of latency turns into control overshoot; every watt spent on a heavy detection pipeline comes out of flight time. The classical fix, pairing the tracker with a separately trained detector plus an exhaustive search over position and scale, is exactly the kind of luxury a low-cost quadrotor cannot afford.',
            textZh:
              '在无人机上，平台本身又叠加了一层难度：每毫秒的延迟都会变成控制过冲；检测管线每多耗一瓦，续航就少一截。经典方案是给跟踪器配一个单独训练的检测器，再对位置与尺度做穷举搜索，这恰恰是低成本四旋翼负担不起的奢侈品。',
          },
        ],
      },
      {
        title: 'From Frequency Tracker to Spatial Detector',
        titleZh: '从频率域跟踪器到空间域检测器',
        blocks: [
          {
            type: 'paragraph',
            text: 'Our key observation is that a correlation-filter tracker and a sliding-window detector are two views of the same correlation operation, one computed in the frequency domain and the other in the spatial domain. The tracker naturally accumulates the temporal variance of the target; the detector covers the temporal invariance. FAST (Frequency tracker And Spatial detector) exploits this correlation: by transforming the frequency tracker into a spatial detector, we obtain a comprehensive detector that covers both, at essentially no extra cost.',
            textZh:
              '我们的关键观察是：相关滤波跟踪器与滑动窗口检测器本质上是同一个相关运算的两种视角，一个在频率域计算，一个在空间域计算。跟踪器天然积累目标的时变信息，检测器则覆盖时不变信息。FAST（Frequency tracker And Spatial detector）正是利用了这种相关性：把频率跟踪器变换为空间检测器，就顺手得到了一个覆盖两方面的完整检测器。',
          },
          {
            type: 'paragraph',
            text: 'Redetection then becomes a coarse-to-fine scheme: a cheap coarse pass locates candidate regions, and only those are refined. There is no extra classifier to train and no exhaustive search over location and scale. The robustness-efficiency trade-off finally tips in favor of the drone: FAST survives occlusions and out-of-view events while still running in real time on the onboard computer.',
            textZh:
              '重检测因此变成一个由粗到细的过程：廉价的粗筛先定位候选区域，仅对这些区域做细化，既不用训练额外分类器，也不用对位置和尺度做穷举搜索。鲁棒性与效率的天平终于倒向无人机一侧：FAST 能扛住遮挡与目标出画，同时仍在机载计算机上实时运行。',
          },
          {
            type: 'metrics',
            items: [
              { label: '算法', labelEn: 'Algorithm', value: 'FAST', valueEn: 'FAST' },
              { label: '平台', labelEn: 'Platform', value: '四旋翼无人机', valueEn: 'Quadrotor UAV' },
              { label: '场景', labelEn: 'Scenarios', value: '室内 + 室外', valueEn: 'Indoor + Outdoor' },
              { label: '运行方式', labelEn: 'Operation', value: '机载实时', valueEn: 'Onboard real-time' },
            ],
          },
        ],
      },
      {
        title: 'Onboard Following in Indoor and Outdoor Flights',
        titleZh: '室内外飞行中的机载跟随演示',
        blocks: [
          {
            type: 'paragraph',
            text: 'The recording below is the full onboard demo: the quadrotor follows a walking person through indoor corridors and open outdoor areas. Watch what happens each time the target is fully occluded or leaves the field of view: the coarse-to-fine redetection recaptures the person and following resumes automatically, with no manual re-initialization at any point.',
            textZh:
              '下面是完整的机载演示录像：四旋翼跟随一名行人穿过室内走廊与开阔的室外区域。注意每次目标被完全遮挡或出画后发生了什么：由粗到细的重检测重新捕获行人，跟随自动恢复，全程无需人工重新初始化。',
          },
          {
            type: 'video',
            media: {
              type: 'video',
              provider: 'local',
              src: '/uploads/blog/uav-tracking-demo.mp4',
              poster: '/uploads/blog/uav-tracking-cover.jpg',
              caption: 'Full demo recording: real-time, automatic, smooth, long-term target following on a quadrotor.',
              captionZh: '完整演示记录：四旋翼上实时、自动、平滑的长期目标跟随。',
            },
          },
        ],
      },
      {
        title: 'From DJI Internship to Consumer Drones',
        titleZh: '从大疆实习到消费级无人机',
        blocks: [
          {
            type: 'paragraph',
            text: 'This line of work started during my internship at DJI and continued at HKUST, where the whole onboard pipeline of tracking, redetection, and the smooth following controller came together on the quadrotor. The same recipe of coupling fast correlation-based tracking with cheap redetection later fed into the first generation of active tracking shipped on consumer drones such as the Phantom 4 and the Mavic series: tap a person on the screen, and the drone takes over the rest.',
            textZh:
              '这条研究线始于我在大疆的实习，随后在香港科技大学继续推进，跟踪、重检测与平滑跟随控制器这套机载链路在四旋翼上跑通。这套“快速相关跟踪加廉价重检测”的组合方案，后来融入了 Phantom 4、Mavic 系列等消费级无人机上的第一代主动跟踪功能：在屏幕上点一下人，剩下的交给飞机。',
          },
          {
            type: 'quote',
            text: 'Achieving real-time, automatic, smooth, and long-term target following on UAVs in practical scenarios.',
            textZh: '在实际场景中实现无人机上实时、自动、平滑且长期的目标跟随。',
          },
        ],
      },
    ],
  },
  {
    id: 'point-ladder-tuning',
    title: 'Point Ladder Tuning: Parameter-Efficient Adaptation for Point Cloud Models',
    titleZh: 'Point Ladder Tuning：点云大模型的高效参数适配',
    excerpt:
      'Pre-trained 3D backbones tokenize away exactly what makes point clouds valuable: local geometry. Our ECCV 2026 paper wraps a frozen backbone in a construct-fuse-feedback loop that rebuilds multi-resolution local features from raw points, reaching state of the art with 2.71% trainable parameters for classification, and only 0.36% on PointGPT-L.',
    excerptZh:
      '预训练三维主干做的激进 token 化，丢掉的恰恰是点云最珍贵的东西：局部几何。我们的 ECCV 2026 论文给冻结主干包上一层「构建-融合-反馈」闭环，直接从原始点重建多分辨率局部特征，分类只用 2.71% 可训练参数达到 SOTA，在 PointGPT-L 上更是只需 0.36%。',
    date: '2026-12',
    tags: ['Point Cloud', 'PEFT', 'ECCV 2026'],
    category: 'imaging',
    readTime: '8 min',
    status: 'published',
    cover: '/uploads/teasers/point-ladder-tuning.png',
    sections: [
      {
        title: 'What Aggressive Tokenization Loses in Point Clouds',
        titleZh: '激进 token 化在点云里丢掉了什么',
        blocks: [
          {
            type: 'paragraph',
            text: 'Point-cloud foundation models follow a familiar recipe: patchify raw points into tokens, pre-train a transformer, then adapt it downstream. Prompt tuning, adapters, and LoRA-style updates all modulate the transformer’s token stream. But tokens are a lossy summary. The sharp crease along a roof edge or the smooth curvature of a car panel lives at raw-point resolution, and aggressive tokenization blurs it before adaptation even begins. PEFT methods built on top inherit that blur, no matter how cleverly they tune.',
            textZh:
              '点云基础模型走的都是熟悉的路子：把原始点切成 token，预训练一个 transformer，再做下游适配。提示学习、adapter、LoRA 一类方法调制的都是 transformer 的 token 流。但 token 是有损摘要：屋顶棱线那种锐利折痕、车身面板那种平滑曲率，都活在原始点分辨率上，激进 token 化在适配开始之前就把它们抹平了。建在其上的 PEFT 方法无论调得多巧，继承的都是这份模糊。',
          },
          {
            type: 'paragraph',
            text: 'So we asked a direct question: can a frozen backbone recover fine-grained local geometry during adaptation, without retraining the backbone and without bolting on heavy trainable modules?',
            textZh:
              '于是我们问了一个直接的问题：能不能让冻结主干在适配期间重新找回细粒度局部几何，既不用重训主干，也不外挂笨重的可训练模块？',
          },
        ],
      },
      {
        title: 'Rebuilding Local Geometry Around a Frozen Backbone',
        titleZh: '在冻结主干外围重建局部几何',
        blocks: [
          {
            type: 'paragraph',
            text: 'Point Ladder Tuning (PLT) wraps the frozen backbone in a closed loop. A lightweight Hierarchical Ladder Network (HLN) aggregates kNN neighborhoods of the raw points into a multi-resolution local pyramid, rebuilding exactly what tokenization discarded. Local-Global Fusion (LGF) then aligns and merges each pyramid level with the corresponding intermediate representation of the backbone, so local cues gain high-level semantics. Finally, a Dynamic Prompt Generator mean-pools the fused features, modulates them with learnable scale and shift, and injects the resulting multi-scale prompts into every transformer layer alongside the original tokens; Latent Semantic Prompting adds global structural cues. A tiny upsampling head extends the whole loop to dense prediction.',
            textZh:
              'Point Ladder Tuning（PLT）给冻结主干包上一个闭环。轻量的层次阶梯网络（HLN）在原始点的 kNN 邻域上做聚合，搭出多分辨率局部金字塔，把 token 化丢掉的东西原样找回来。局部-全局融合（LGF）再把每级金字塔与主干对应的中间表示对齐合并，让局部线索获得高层语义。最后，动态提示生成器把融合特征做均值池化，经可学习的缩放与平移调制，生成实例感知的多尺度提示，逐层与原 token 拼接注入 transformer；潜在语义提示（LSP）补充全局结构线索。一个轻量上采样头把整套能力延伸到稠密预测。',
          },
          {
            type: 'image',
            media: {
              type: 'image',
              src: '/uploads/figures/point-ladder-tuning/fig1.png',
              alt: 'PLT framework: HLN constructs local pyramids from raw points, LGF fuses them with backbone semantics, and dynamic prompts feed the cues back into the frozen transformer',
              altZh: 'PLT 框架：HLN 从原始点构建局部金字塔，LGF 与主干语义融合，动态提示再把线索反馈回冻结 transformer',
              caption: 'The PLT closed loop around a frozen pre-trained backbone: construct, fuse, feedback.',
              captionZh: '围绕冻结预训练主干的 PLT 闭环：构建、融合、反馈。',
            },
          },
          {
            type: 'bullets',
            items: [
              'HLN: PointNet-style aggregation over kNN neighborhoods, recovering the fine geometry discarded by tokenization',
              'LGF: local pyramids aligned and merged with intermediate backbone semantics, so local cues gain context',
              'DPM + LSP: instance-aware multi-scale prompts plus global structural cues, injected at every transformer layer',
              'A lightweight upsampling segmentation head covers dense prediction without touching the backbone',
            ],
            itemsZh: [
              'HLN：在 kNN 邻域上做 PointNet 式聚合，找回被 token 化丢弃的精细几何',
              'LGF：局部金字塔与主干中间语义对齐合并，让局部线索获得上下文',
              'DPM + LSP：实例感知的多尺度提示加全局结构线索，逐层注入 transformer',
              '轻量上采样分割头支撑稠密预测，主干分毫不动',
            ],
          },
        ],
      },
      {
        title: 'Strong Adaptation with Very Few Trainable Parameters',
        titleZh: '极少可训练参数下的强适配效果',
        blocks: [
          {
            type: 'paragraph',
            text: 'On ScanObjectNN classification and part segmentation benchmarks, PLT reaches state of the art with 2.71% trainable parameters for classification and 7.69% for dense prediction. On the largest backbone we tested, PointGPT-L, the trainable share drops to 0.36%. The t-SNE plots tell the same story from the feature side: PLT’s clusters are more compact and better separated than both full fine-tuning and prior point-cloud PEFT baselines.',
            textZh:
              '在 ScanObjectNN 分类与部件分割基准上，PLT 以 2.71%（分类）与 7.69%（稠密预测）的可训练参数达到 SOTA。在我们测试的最大主干 PointGPT-L 上，可训练占比进一步降到 0.36%。t-SNE 从特征一侧讲了同一个故事：无论对比全量微调还是已有 PEFT 基线，PLT 的特征簇都更紧凑、分离更彻底。',
          },
          {
            type: 'metrics',
            items: [
              { label: '分类可训练参数', labelEn: 'Trainable params, classification', value: '2.71%', valueEn: '2.71%' },
              { label: '稠密预测可训练参数', labelEn: 'Trainable params, dense prediction', value: '7.69%', valueEn: '7.69%' },
              { label: 'PointGPT-L 上', labelEn: 'On PointGPT-L', value: '0.36%', valueEn: '0.36%' },
              { label: '适配原则', labelEn: 'Design principle', value: '构建-融合-反馈', valueEn: 'Construct-fuse-feedback' },
            ],
          },
          {
            type: 'image',
            media: {
              type: 'image',
              src: '/uploads/figures/point-ladder-tuning/fig2.png',
              alt: 't-SNE of test-set features on ScanObjectNN: PLT clusters are more compact and better separated than baselines',
              altZh: 'ScanObjectNN 测试集特征的 t-SNE：PLT 的特征簇比各基线更紧凑、分离更彻底',
              caption: 't-SNE on ScanObjectNN: PLT versus full fine-tuning and PEFT baselines.',
              captionZh: 'ScanObjectNN 上的 t-SNE：PLT 对比全量微调与 PEFT 基线。',
            },
          },
        ],
      },
      {
        title: 'Why Locality Must Be Rebuilt, Not Assumed',
        titleZh: '为什么局部性必须重建而非假定',
        blocks: [
          {
            type: 'bullets',
            items: [
              'Locality must be rebuilt, not wished for: adapters that only see coarsened tokens cannot recover what tokenization already discarded.',
              'A closed loop beats a one-way adapter: constructing, fusing, and feeding back local cues lets a frozen backbone behave as if it had been fine-tuned.',
              'Parameter budgets scale down as models scale up: 2.71% on standard backbones, 0.36% on PointGPT-L.',
            ],
            itemsZh: [
              '局部性要靠重建，不能靠许愿：只看粗糙 token 的 adapter，找不回 token 化已经丢掉的信息。',
              '闭环胜过单向 adapter：构建、融合再反馈局部线索，冻结主干的表现堪比全量微调。',
              '模型越大，参数占比越低：标准主干 2.71%，PointGPT-L 降到 0.36%。',
            ],
          },
          {
            type: 'paragraph',
            text: 'PLT appears at ECCV 2026. The code repository and the full paper are linked from the publication page.',
            textZh: 'PLT 发表于 ECCV 2026。代码仓库与论文全文可从论文详情页直达。',
          },
        ],
      },
    ],
  },
  {
    id: 'cwc-dnerf-compact-dynamic-nerf',
    title: 'Cwc-DNeRF: Compact Dynamic Neural Radiance Fields',
    titleZh: 'Cwc-DNeRF：紧凑动态神经辐射场',
    excerpt:
      'Explicit feature planes made dynamic NeRFs fast, and made them enormous. Our ICIP 2025 paper pairs a discrete wavelet transform with trainable masks to zero over 90% of space-plane parameters, then replaces space-time plane features with learnable codebooks. The result: state-of-the-art rendering quality on D-NeRF and DyNeRF within a 10MB budget, about 20 times smaller than K-Planes.',
    excerptZh:
      '显式特征平面让动态 NeRF 快了起来，也让它大得离谱。我们的 ICIP 2025 论文先用离散小波变换加可训练掩码把空间平面参数置零超 90%，再用可学习码本取代时空平面特征。结果：在 D-NeRF 与 DyNeRF 上以 10MB 预算达到 SOTA 渲染质量，比 K-Planes 小约 20 倍。',
    date: '2026-12',
    tags: ['Dynamic NeRF', 'Model Compression', 'ICIP 2025'],
    category: 'digital-twin',
    readTime: '7 min',
    status: 'published',
    cover: '/uploads/teasers/cwc-dnerf.png',
    sections: [
      {
        title: 'Why Explicit Dynamic NeRFs Are So Heavy',
        titleZh: '显式动态 NeRF 为什么如此占存储',
        blocks: [
          {
            type: 'paragraph',
            text: 'Dynamic NeRF began with stacks of MLPs: high quality, painfully slow. Explicit structures like voxel grids and feature planes fixed the speed, at the price of storage that balloons to hundreds of megabytes per scene. That is fine for a demo on one GPU, and useless the moment scenes need to travel. Streaming a dynamic scene over a network, or shipping a library of them, turns model size into the first-order constraint.',
            textZh:
              '动态 NeRF 最初靠一摞 MLP：质量高，速度慢得难受。体素网格、特征平面这类显式结构把速度问题解决了，代价是单场景存储膨胀到几百 MB。在一张 GPU 上跑 demo 没问题，可一旦场景需要「出门」就全变了：要在网络上流式传输动态场景，或者打包一整个场景库，模型体积就成了第一约束。',
          },
          {
            type: 'paragraph',
            text: 'Our target was blunt: keep the rendering quality of explicit feature planes, and fit an entire dynamic scene into 10MB.',
            textZh: '我们的目标很直白：保住显式特征平面的渲染质量，同时把整个动态场景塞进 10MB。',
          },
        ],
      },
      {
        title: 'Learned Sparsity in Space and Time',
        titleZh: '空间与时序平面上的可学习稀疏化',
        blocks: [
          {
            type: 'paragraph',
            text: 'Stage I attacks the space planes. A single discrete wavelet transform along the feature channels concentrates most energy into a few low-frequency coefficients; element-wise trainable masks, binarized through a sigmoid with straight-through estimation, then learn which coefficients matter. Over 90% of space-plane parameters end up zeroed, with no quality collapse.',
            textZh:
              '第一阶段对空间平面动手。沿特征通道做一次离散小波变换，能量集中到少数低频系数上；再由逐元素可训练掩码（sigmoid 二值化加直通估计）学习哪些系数重要。最终超过 90% 的空间平面参数被置零，质量几乎不掉。',
          },
          {
            type: 'paragraph',
            text: 'Stage II attacks the space-time planes, where dynamic scenes hide most of their redundancy: neighboring timestamps repeat almost the same features. Learnable codebooks replace raw plane parameters, merging redundant spatio-temporal features into shared entries. On top of the learned sparsity, a classic compression pipeline (8-bit casting, run-length coding, Huffman coding, LZMA) squeezes the remaining parameters and codebooks further.',
            textZh:
              '第二阶段轮到时空平面，动态场景的冗余大多藏在这里：相邻时间步的特征几乎一样。可学习码本取代原始平面参数，把冗余的时空特征合并到共享码字上。在学习到的稀疏性之上，再叠一条经典压缩管线（8 位量化、游程编码、Huffman 编码、LZMA），把剩余参数与码本进一步压实。',
          },
        ],
      },
      {
        title: 'High-Quality Rendering Under a Tight Storage Budget',
        titleZh: '紧凑存储预算下的高质量渲染',
        blocks: [
          {
            type: 'paragraph',
            text: 'On the D-NeRF and DyNeRF benchmarks, Cwc-DNeRF delivers state-of-the-art rendering quality within a 10MB budget, roughly 20 times smaller than K-Planes while staying competitive in PSNR. The rate-distortion behavior is adjustable: mask sparsity and codebook size trace a smooth size-quality curve, so one method serves both a tight mobile scenario and a quality-first scenario.',
            textZh:
              '在 D-NeRF 与 DyNeRF 基准上，Cwc-DNeRF 在 10MB 预算内给出 SOTA 渲染质量，模型比 K-Planes 小约 20 倍，PSNR 仍具竞争力。率失真行为可调：掩码稀疏度与码本大小能勾出平滑的体积-质量曲线，同一套方法既服务抠门的移动端场景，也服务质量优先的场景。',
          },
          {
            type: 'metrics',
            items: [
              { label: '存储预算', labelEn: 'Storage budget', value: '10MB', valueEn: '10MB' },
              { label: '对比 K-Planes', labelEn: 'vs K-Planes', value: '约 20× 压缩', valueEn: '~20× smaller' },
              { label: '空间平面置零', labelEn: 'Space-plane params zeroed', value: '超 90%', valueEn: '>90%' },
              { label: '基准数据集', labelEn: 'Benchmarks', value: 'D-NeRF + DyNeRF', valueEn: 'D-NeRF + DyNeRF' },
            ],
          },
          {
            type: 'image',
            media: {
              type: 'image',
              src: '/uploads/figures/cwc-dnerf/fig1.png',
              alt: 'Qualitative comparison on DyNeRF: Cwc-DNeRF preserves rendering quality against uncompressed baselines within 10MB',
              altZh: 'DyNeRF 上的定性对比：Cwc-DNeRF 在 10MB 预算内保持与未压缩基线相当的渲染质量',
              caption: 'DyNeRF: Cwc-DNeRF holds rendering quality against uncompressed baselines at a fraction of the size.',
              captionZh: 'DyNeRF：Cwc-DNeRF 以零头的体积保住与未压缩基线相当的渲染质量。',
            },
          },
          {
            type: 'image',
            media: {
              type: 'image',
              src: '/uploads/figures/cwc-dnerf/fig2.png',
              alt: 'Rate-distortion curves on D-NeRF as mask sparsity and codebook size vary',
              altZh: 'D-NeRF 上随掩码稀疏度与码本大小变化的率失真曲线',
              caption: 'Rate-distortion curves: adjusting mask sparsity and codebook size traces a favorable size-quality trade-off.',
              captionZh: '率失真曲线：调整掩码稀疏度与码本大小，勾勒出优越的体积-质量权衡。',
            },
          },
        ],
      },
      {
        title: 'Designing Compression Around Scene Redundancy',
        titleZh: '围绕场景冗余设计压缩',
        blocks: [
          {
            type: 'bullets',
            items: [
              'Compress what the scene itself makes redundant: wavelets expose it in space, codebooks expose it in time.',
              'Learned sparsity first, entropy coding second: quantize and encode after the network has decided what to throw away.',
              '10MB is a threshold, not a trophy: at this size dynamic scenes become transmissible assets rather than GPU residents.',
            ],
            itemsZh: [
              '压缩场景自带的冗余：小波在空间里暴露它，码本在时间里暴露它。',
              '先学稀疏，再做熵编码：等网络自己决定丢什么之后，再量化与编码。',
              '10MB 是门槛不是奖杯：到了这个体积，动态场景才是可传输的资产，而不是 GPU 上的住户。',
            ],
          },
          {
            type: 'paragraph',
            text: 'This work appears at ICIP 2025; the full paper is linked from the publication page.',
            textZh: '本工作发表于 ICIP 2025，论文全文可从论文详情页直达。',
          },
        ],
      },
    ],
  },
  {
    id: 'haptic-twin-telecooperation',
    title: 'Haptic Twins: Touch-Enabled Telecooperation for the Internet of Robotic Things',
    titleZh: '触觉数字孪生：面向机器人物联网的远程触觉协作',
    excerpt:
      'Vision and audio already cross between the physical and virtual worlds; touch does not. Our IEEE IoT Journal 2024 paper builds haptic gloves and their haptic twin entities, and deploys a full testbed that captures, transmits, reconstructs and renders touch, friction and virtual gravity over wireless networks, outperforming the HTC Vive Controller on hand-posture fidelity.',
    excerptZh:
      '视觉与听觉早已在物理世界与虚拟世界之间自由通行，触觉还没有。我们在 IEEE IoT Journal 2024 的论文里构建了数据手套及其触觉数字孪生体，部署了一整套在无线网络上采集、传输、重建并渲染触觉、摩擦与虚拟重力的实验系统，在手部姿态保真度上胜过 HTC Vive Controller。',
    date: '2026-12',
    tags: ['Haptic Twin', 'Telecooperation', 'IoTJ 2024'],
    category: 'digital-twin',
    readTime: '6 min',
    status: 'published',
    sections: [
      {
        title: 'Touch as the Missing Channel in Robotic Telecooperation',
        titleZh: '远程机器人协作中缺失的触觉通道',
        blocks: [
          {
            type: 'paragraph',
            text: 'The Internet of Robotic Things (IoRT) connects robots, sensors and controllers across the tangible and virtual domains, and it is the bridge over which immersive technologies like XR, holographic communication and the metaverse will have to travel. Vision and audio cross that bridge today; touch does not. Yet in real telecooperation, a handshake, the grip on a tool, or the resistance of an object carries information no camera can deliver. Without force feedback, virtual collaboration stays a spectator sport.',
            textZh:
              '机器人物联网（IoRT）把机器人、传感器与控制器连进同一张虚实交融的网络，它也是 XR、全息通信、元宇宙这些沉浸式技术必须通过的桥。如今走上这座桥的有视觉与听觉，唯独没有触觉。而在真实的远程协作里，一次握手、握住工具的手感、物体的阻力，都携带摄像头给不了的信息。没有力反馈，虚拟协作就永远只是旁观。',
          },
          {
            type: 'paragraph',
            text: 'The paper’s goal reads plainly: construct haptic glove devices and their haptic twin entities, centered on virtual collaborations such as virtual handshakes and collaborative tasks, and deploy an experimental system for the acquisition, processing, transmission, reconstruction and interaction of multisensory data over wireless networks.',
            textZh:
              '论文的目标写得很直白：构建数据手套设备及其触觉数字孪生体，围绕虚拟握手、协作任务这类虚拟协作场景，部署一套覆盖多模态数据采集、处理、传输、重建与交互的无线实验系统。',
          },
        ],
      },
      {
        title: 'Haptic Gloves and the Twin Testbed',
        titleZh: '数据手套与触觉孪生实验系统',
        blocks: [
          {
            type: 'paragraph',
            text: 'The haptic-twin-enhanced telecooperation system (HTTS) maintains a synchronized digital counterpart of the remote device’s force and motion state. On the testbed we simulate and demonstrate three fundamental sensations: touch (contact events), friction (sliding interaction), and virtual gravity (the weight and inertia of manipulated objects). Each is captured by the glove’s sensing layer, transported over the wireless network, reconstructed at the twin, and rendered back to the user’s hand.',
            textZh:
              '触觉孪生增强的远程协作系统（HTTS）为远端设备维护一个力与运动状态同步的数字对应体。在这套测试平台上，我们模拟并演示了三种基础触感：触觉（接触事件）、摩擦（滑动交互）与虚拟重力（被操作物体的重量与惯性）。三者都由手套的传感层采集，经无线网络传输，在孪生体端重建，再渲染回用户手上。',
          },
          {
            type: 'metrics',
            items: [
              { label: '系统', labelEn: 'System', value: 'HTTS', valueEn: 'HTTS' },
              { label: '硬件', labelEn: 'Hardware', value: '数据手套 + 触觉孪生体', valueEn: 'Haptic gloves + twin entity' },
              { label: '演示触感', labelEn: 'Demonstrated sensations', value: '触觉 · 摩擦 · 虚拟重力', valueEn: 'Touch · friction · virtual gravity' },
              { label: '对比基线', labelEn: 'Baseline', value: 'HTC Vive Controller', valueEn: 'HTC Vive Controller' },
            ],
          },
        ],
      },
      {
        title: 'Hand-Posture Fidelity Against a Consumer Controller',
        titleZh: '与消费级手柄的手部姿态保真度对比',
        blocks: [
          {
            type: 'paragraph',
            text: 'The reference comparison is the HTC Vive Controller, the de facto consumer haptic device. Measured on the fidelity of the simulated human hand posture, our gloves construct the haptic twin entity more reliably and precisely. That difference shows up directly in virtual control and collaboration: the feedback the twin computes is the feedback the hand feels, consistently. Adaptive haptic effects make long sessions far friendlier than a single vibration motor ever can.',
            textZh:
              '参照物选的是 HTC Vive Controller，事实上的消费级触觉设备。以模拟人手姿态的保真度衡量，我们自研的手套对触觉孪生体的构建更可靠、更精确。这个差异直接体现在虚拟控制与协作中：孪生体算出的反馈，就是手感受到的反馈，始终一致。自适应触觉效果也让长时间使用比一颗振动马达友好得多。',
          },
          {
            type: 'quote',
            text: 'A more user-friendly and immersive experience with adaptive haptic effects, paving the way for novel telecooperation applications in the future IoRT.',
            textZh: '以自适应触觉效果带来更友好、更沉浸的体验，为未来 IoRT 的新型远程协作应用铺路。',
          },
        ],
      },
      {
        title: 'Latency and Fidelity Challenges in Wireless Haptics',
        titleZh: '无线触觉的延迟与保真度挑战',
        blocks: [
          {
            type: 'bullets',
            items: [
              'Latency: the haptic loop is the tightest real-time constraint in the whole pipeline, and wireless networks are exactly where it is hardest to keep.',
              'Fidelity: a twin must reproduce force signals faithfully enough that the user’s hand believes them.',
              'Integration: gloves, twins, networks and robots come from different ecosystems; making them agree on state is engineering work of its own.',
            ],
            itemsZh: [
              '延迟：触觉闭环是整条管线里最紧的实时约束，而无线网络恰恰是最难守住它的地方。',
              '保真度：孪生体对力信号的还原要真实到让用户的手「相信」。',
              '集成：手套、孪生体、网络与机器人来自不同生态，让它们对齐状态本身就是一类工程。',
            ],
          },
          {
            type: 'paragraph',
            text: 'This work appears in IEEE Internet of Things Journal, 11(20), 2024. The full reference lives on the publication page.',
            textZh: '本工作发表于 IEEE Internet of Things Journal 第 11 卷第 20 期（2024）。完整引用见论文详情页。',
          },
        ],
      },
    ],
  },
  {
    id: 'adaptive-diff-grids-cryo-et',
    title: 'Adaptive Differentiable Grids for Cryo-ET Reconstruction',
    titleZh: '面向冷冻电子断层的自适应可微网格重建',
    excerpt:
      'Cryo-ET images viruses and cells in their native state, and pays for it with missing wedges, sample drift and brutally low signal-to-noise. Our Bioinformatics Advances 2023 paper represents the density field as an octree of differentiable 3D grids, optimized directly from the captured projections with TV, boundary-consistency and cross-node non-local regularizers, and beats state of the art on real SARS-CoV-2, HIV-1 and yeast data with the lowest computing time.',
    excerptZh:
      '冷冻电子断层能在天然状态下观察病毒与细胞，代价是缺失楔形、样品漂移与极低信噪比。我们在 Bioinformatics Advances 2023 的论文把密度场表示为一棵可微三维网格组成的八叉树，直接从实测投影优化，配以全变分、边界一致性与跨节点非局部正则，在 SARS-CoV-2、HIV-1 与酵母真实数据上超越 SOTA，计算开销还最低。',
    date: '2026-12',
    tags: ['Cryo-ET', 'Neural Representation', 'Bioinform. Adv. 2023'],
    category: 'imaging',
    readTime: '9 min',
    status: 'published',
    cover: '/uploads/figures/adaptive-diff-grids-cryo-et/fig1.png',
    sections: [
      {
        title: 'Why Cryo-ET Is the Hardest Tomography Setting',
        titleZh: '冷冻电子断层为何是最苛刻的断层成像场景',
        blocks: [
          {
            type: 'paragraph',
            text: 'Tilt-series cryo-electron tomography images viruses and cells in their native state, and pays for it with the worst acquisition conditions in tomography. The sample stage tilts only so far, leaving a missing wedge of angles that classical backprojection fills with artifacts. Electrons damage biological material, so the dose stays brutally low and projections drown in noise; individual frames are often nearly uninterpretable. Add sample misalignment and motion during acquisition, plus data volumes that stress any workstation, and reconstruction becomes as much an art as a computation.',
            textZh:
              '倾转系列冷冻电子断层扫描能在天然状态下观察病毒与细胞，代价是断层成像里最恶劣的采集条件。样品台倾转角度有限，角度覆盖留下一个缺失楔形，经典反投影只能用伪影去填。电子束会损伤生物样品，剂量必须压到极低，投影几乎全泡在噪声里，单帧常常难辨轮廓。再加上采集过程中的样品错位与运动，以及足以压垮工作站的数据量，重建这门活儿，一半是计算，一半是手艺。',
          },
          {
            type: 'paragraph',
            text: 'Our answer is to make the representation itself adaptive: an octree whose nodes are 3D density grids, optimized directly from the captured projections.',
            textZh: '我们的答案是让表征本身自适应：一棵八叉树，节点即三维密度网格，直接从采集到的投影优化而来。',
          },
        ],
      },
      {
        title: 'An Adaptive Octree of Differentiable Density Grids',
        titleZh: '由可微密度网格组成的自适应八叉树',
        blocks: [
          {
            type: 'paragraph',
            text: 'Each octree node holds a small 3D density grid. A differentiable forward projector renders the current grids along sampled rays and compares against the captured projections; gradients flow back into the grids, so the whole representation is optimized end-to-end without any ground-truth volume. The loss combines data fidelity with three regularizers: total variation suppresses noise, boundary consistency keeps density continuous across neighboring nodes, and a cross-node non-local constraint (CNLC) enforces consistency between similar structures that happen to land in different nodes.',
            textZh:
              '每个八叉树节点装一块小三维密度网格。可微前向投影沿采样光线渲染当前网格，与实测投影比对，梯度一路回传到网格里，整个表征端到端优化，全程不需要任何体数据真值。损失在数据保真之外加了三个正则项：全变分压制噪声，边界一致性保证相邻节点密度连续，跨节点非局部约束（CNLC）让碰巧落在不同节点里的相似结构保持一致。',
          },
          {
            type: 'paragraph',
            text: 'The octree is not fixed. During training, nodes split where the data is rich, merge where it is simple, and disable where the sample is empty, so computation concentrates exactly where the information is. The final tomogram is read out by interpolating the learned grids at any desired voxel position.',
            textZh:
              '八叉树不是固定的。训练中，节点在信息丰富处分裂、简单处合并、空旷处直接禁用，算力精确集中在有信息的地方。最终断层图只需在学习好的网格上按目标体素位置插值即可读出。',
          },
        ],
      },
      {
        title: 'Reconstructing Real Viruses and Cells',
        titleZh: '真实病毒与细胞数据上的重建效果',
        blocks: [
          {
            type: 'paragraph',
            text: 'We evaluated on three real datasets: SARS-CoV-2 virions (EMPIAR 10643-51), HIV-1 particles (EMPIAR 10643), and ER-mitochondria encounter structures in cryo-FIB milled yeast cells (EMPIAR 11462). The adaptive grids handle the missing wedge visibly better than competing methods, and the reconstructed tomograms show cleaner, sharper density transitions, as the intensity profiles across the SARS-CoV-2 spike region demonstrate. They do so with the lowest computing-time footprint among all compared approaches.',
            textZh:
              '我们在三个真实数据集上评估：SARS-CoV-2 病毒颗粒（EMPIAR 10643-51）、HIV-1 颗粒（EMPIAR 10643），以及冷冻 FIB 铣切酵母细胞中的内质网-线粒体接触结构（EMPIAR 11462）。自适应网格对缺失楔形的处理肉眼可见地好于对比方法，重建断层图的密度过渡更干净、更锐利，SARS-CoV-2 刺突区域的强度剖面曲线就是直接证据。同时，它的计算时间开销在所有对比方法中最低。',
          },
          {
            type: 'metrics',
            items: [
              { label: '发表期刊', labelEn: 'Journal', value: 'Bioinformatics Advances', valueEn: 'Bioinformatics Advances' },
              { label: '真实数据', labelEn: 'Real data', value: 'SARS-CoV-2 · HIV-1 · 酵母', valueEn: 'SARS-CoV-2 · HIV-1 · yeast' },
              { label: '重建与去噪', labelEn: 'Reconstruction + denoising', value: '联合完成', valueEn: 'Joint' },
              { label: '计算开销', labelEn: 'Computing time', value: '对比方法中最低', valueEn: 'Lowest among compared' },
            ],
          },
          {
            type: 'image',
            media: {
              type: 'image',
              src: '/uploads/figures/adaptive-diff-grids-cryo-et/fig1.png',
              alt: 'Reconstruction comparison on real cryo-ET data: SARS-CoV-2, HIV-1, and ER-mitochondria encounter structures',
              altZh: '真实 cryo-ET 数据重建对比：SARS-CoV-2、HIV-1 与内质网-线粒体接触结构',
              caption: 'Real cryo-ET data with zoomed details: SARS-CoV-2, HIV-1, and ER-mitochondria encounter structures in yeast.',
              captionZh: '真实 cryo-ET 数据（含局部放大）：SARS-CoV-2、HIV-1 与酵母中的内质网-线粒体接触结构。',
            },
          },
          {
            type: 'image',
            media: {
              type: 'image',
              src: '/uploads/figures/adaptive-diff-grids-cryo-et/fig2.png',
              alt: 'Reconstruction and intensity-profile analysis of the SARS-CoV-2 spike region on EMPIAR 10643-40',
              altZh: 'EMPIAR 10643-40 上 SARS-CoV-2 刺突区域的重建与强度剖面分析',
              caption: 'Intensity profiles across the SARS-CoV-2 spike region: sharper, cleaner density transitions than competing methods.',
              captionZh: 'SARS-CoV-2 刺突区域的强度剖面：密度过渡比对比方法更锐利、更干净。',
            },
          },
        ],
      },
      {
        title: 'Why Adaptivity and Differentiable Physics Help',
        titleZh: '自适应表征与可微物理为何有效',
        blocks: [
          {
            type: 'bullets',
            items: [
              'Adaptivity pays twice: better quality where the structure lives, less compute where it does not.',
              'Differentiable physics replaces missing ground truth: optimizing against the captured projections is enough.',
              'Regularization is where biology leaks in: TV, boundary consistency and non-local terms encode what we know about biological density fields.',
            ],
            itemsZh: [
              '自适应两头赚：结构所在处质量更高，空旷处算力更省。',
              '可微物理顶替缺失的真值：对着实测投影优化就足够了。',
              '正则项是生物学知识的入口：全变分、边界一致性与非局部项，编码了我们对生物密度场的先验认知。',
            ],
          },
          {
            type: 'paragraph',
            text: 'The paper, code repository and DOI are linked from the publication page.',
            textZh: '论文全文、代码仓库与 DOI 可从论文详情页直达。',
          },
        ],
      },
    ],
  },
  {
    id: 'neat-neural-adaptive-tomography',
    title: 'NeAT: Fast Full-Volume Cone-Beam CT Reconstruction',
    titleZh: 'NeAT：快速全容积三维锥束 CT 重建',
    excerpt:
      'When projections get sparse or angles get narrow, FDK collapses, iterative solvers crawl, and NeRF trains for a day. Our SIGGRAPH 2022 paper combines a sparse octree of neural feature grids with a 4,801-parameter decoder, adds differentiable geometric and radiometric self-calibration, and finishes full 3D cone-beam reconstruction in about 45 minutes where NeRF needs 24 hours.',
    excerptZh:
      '投影一稀疏、角度一受限，FDK 就崩，迭代求解器就爬，NeRF 更是要训上一整天。我们的 SIGGRAPH 2022 论文把稀疏八叉树神经特征网格与一个 4,801 参数的解码器结合，加上可微的几何与光度自标定，约 45 分钟完成整块三维锥束重建，而 NeRF 需要 24 小时。',
    date: '2026-12',
    tags: ['Neural Rendering', 'CT Reconstruction', 'SIGGRAPH 2022'],
    category: 'imaging',
    readTime: '10 min',
    status: 'published',
    cover: '/uploads/teasers/neat2.png',
    sections: [
      {
        title: 'Why Ill-Posed CT Becomes a Compute Problem',
        titleZh: '病态 CT 为何会变成算力问题',
        blocks: [
          {
            type: 'paragraph',
            text: 'Filtered backprojection (FBP/FDK) is fast and accurate, but only when hundreds of uniformly spaced, low-noise projections are available. The moment the problem turns ill-posed, fewer views to cut X-ray dose, narrower angular coverage, noisy detectors, analytic methods collapse, and iterative solvers with TV regularization take tens of minutes of carefully tuned CPU time. Neural implicit representations push quality further, but they train for hours, and prior neural tomography work only handled 2D parallel-beam slices, never the full 3D cone-beam geometry of real scanners.',
            textZh:
              '滤波反投影（FBP/FDK）快而准，但前提是有数百个均匀分布、低噪声的投影。一旦问题变病态，视角变少以压低 X-ray 剂量、角度覆盖变窄、探测器噪声变大，解析方法立刻失效；带 TV 正则的迭代求解器能撑住，却要几十分钟精调参数的 CPU 计算。神经隐式表征把质量再推一步，但训练以小时计，而且此前的神经断层工作只处理二维平行束切片，从未应对真实扫描仪的三维锥束几何。',
          },
          {
            type: 'bullets',
            items: [
              'Sparse-view and limited-angle CT: FDK produces heavy artifacts; iterative solvers are slow and hyper-parameter sensitive',
              'Neural implicit methods: high quality, but hours of training and 2D slices only',
              'Goal: full 3D cone-beam reconstruction in minutes, at quality beyond optimization-based solvers',
            ],
            itemsZh: [
              '稀疏视角与有限角度 CT：FDK 伪影严重，迭代求解器又慢又依赖调参',
              '神经隐式方法：质量高，但训练以小时计且仅限二维切片',
              '目标：分钟级完成整块三维锥束重建，质量超过基于优化的求解器',
            ],
          },
        ],
      },
      {
        title: 'Neural Features in a Sparse Octree',
        titleZh: '稀疏八叉树中的神经特征网格',
        blocks: [
          {
            type: 'paragraph',
            text: 'NeAT represents the scene as a sparse octree in which every leaf node holds a regular grid of 8-dimensional neural features. A shared, tiny decoder MLP (3 layers of 64 neurons, 4,801 parameters in total) maps the trilinearly interpolated feature vector to a physically meaningful density. Given the X-ray input images, the features are optimized through differentiable volume rendering based on a log-space Beer-Lambert line integral, and during optimization the octree structure itself is refined while empty leaves are culled.',
            textZh:
              'NeAT 把场景表示为一棵稀疏八叉树：每个叶子节点内嵌一个 8 维神经特征的规则网格，由一个共享的微型解码器 MLP（3 层 × 64 神经元，共 4,801 个参数）把三线性插值后的特征向量映射为物理上有意义的密度值。给定 X-ray 输入图像，特征通过对数域 Beer-Lambert 线积分的可微体渲染优化；优化过程中八叉树结构本身也在被细化，空白叶子被剔除。',
          },
          {
            type: 'image',
            media: {
              type: 'image',
              src: '/uploads/showcase/neat/fig2-pipeline.png',
              alt: 'NeAT pipeline: ray generation, octree intersection, feature sampling, decoder, integration, and calibration',
              altZh: 'NeAT 管线：光线生成、八叉树求交、特征采样、解码器、积分与标定',
              caption: 'Pipeline overview. Green boxes are optimized during reconstruction: calibration, octree structure, feature volumes, and the decoder. (Fig. 2)',
              captionZh: '管线概览。绿色模块在重建中一并优化：标定参数、八叉树结构、特征体与解码器。（论文图 2）',
            },
          },
          {
            type: 'paragraph',
            text: 'Two implementation details matter. First, integration weights use central differences, because NeRF’s forward differences break across node boundaries. Second, a custom indirect 3D grid-sampling kernel resolves variable sample counts per ray and node in a single step, about 3× faster than a sort-and-batch implementation built from standard operators. Ray sampling follows the octree hierarchy: each segment receives samples proportional to its relative length but independent of node size, so subdivided nodes in complex regions get a higher sample density for free.',
            textZh:
              '两个实现细节值得一提。其一，积分权重采用中心差分，因为 NeRF 的前向差分在节点边界处会断链。其二，自定义的间接三维网格采样算子一步完成「变长采样 + 节点索引」，比用标准算子拼出的排序-批处理实现快约 3 倍。光线采样沿八叉树层级展开：每个区间的采样数与其相对长度成正比、与节点大小无关，细分到复杂区域的小节点天然获得更高的采样密度。',
          },
          {
            type: 'gallery',
            cols: 2,
            images: [
              {
                type: 'image',
                src: '/uploads/showcase/neat/fig3-sampling.png',
                alt: 'Ray sampling of the sparse octree',
                altZh: '稀疏八叉树的光线采样',
                caption: 'Ray sampling of the sparse octree. (Fig. 3)',
                captionZh: '稀疏八叉树的光线采样。（论文图 3）',
              },
              {
                type: 'image',
                src: '/uploads/showcase/neat/fig6-bc.png',
                alt: 'The boundary-consistency regularizer removes sharp seams at node boundaries',
                altZh: '边界一致性正则去除节点边界处的锐利接缝',
                caption: 'With the BC regularizer, sharp seams at node boundaries disappear. (Fig. 6)',
                captionZh: '开启 BC 正则后，节点边界处的锐利接缝被成功去除。（论文图 6）',
              },
            ],
          },
        ],
      },
      {
        title: 'Joint Reconstruction and Self-Calibration',
        titleZh: '把标定并入联合重建',
        blocks: [
          {
            type: 'paragraph',
            text: 'Because the forward model is differentiable, NeAT can treat calibration errors as parameters and optimize them jointly with the reconstruction. Geometric self-calibration recovers a reconstruction from a noised calibration, lifting PSNR from 17.33 to 35.96 dB; radiometric optimization of exposure and sensor response adds another jump, from 34.31 to 36.00 dB. Scanner geometry stops being a fragile precondition and becomes part of the solution.',
            textZh:
              '前向模型可微，NeAT 便能把标定误差当作参数，与重建一起联合优化。几何自标定能从加噪标定中把重建救回来，PSNR 从 17.33 拉到 35.96 dB；曝光与传感器响应的光度优化再加一跳，从 34.31 到 36.00 dB。扫描仪几何从脆弱的前提条件，变成了解的一部分。',
          },
          {
            type: 'gallery',
            cols: 2,
            images: [
              {
                type: 'image',
                src: '/uploads/showcase/neat/fig7-gsc.png',
                alt: 'Geometric self-calibration recovers from noised calibration: 17.33 to 35.96 dB',
                altZh: '几何自标定从加噪标定中恢复：17.33 到 35.96 dB',
                caption: 'Geometric self-calibration: 17.33 → 35.96 dB PSNR. (Fig. 7)',
                captionZh: '几何自标定：PSNR 17.33 → 35.96 dB。（论文图 7）',
              },
              {
                type: 'image',
                src: '/uploads/showcase/neat/fig8-radiometric.png',
                alt: 'Exposure and sensor response optimization push PSNR from 34.31 to 36.00',
                altZh: '曝光与传感器响应优化将 PSNR 从 34.31 提升至 36.00',
                caption: 'Radiometric calibration: 34.31 → 36.00 dB. (Fig. 8)',
                captionZh: '光度标定：34.31 → 36.00 dB。（论文图 8）',
              },
            ],
          },
        ],
      },
      {
        title: 'Quality and Speed on Synthetic and Real Scans',
        titleZh: '合成与真实扫描上的质量与速度',
        blocks: [
          {
            type: 'paragraph',
            text: 'On synthetic datasets, NeAT outperforms all baselines in both sparse-view (25 views) and limited-angle (80°) settings. On real CT datasets it delivers high quality across all objects and configurations, and the 3D renderings tell the headline story: NeAT matches a NeRF trained for about 24 hours in roughly 45 minutes on an A100, with the octree structure refined by per-node error driving splits and merges throughout.',
            textZh:
              '在合成数据上，NeAT 于稀疏视角（25 视角）与有限角度（80°）两种设定下全面领先各基线。在真实 CT 数据上，它在所有物体、所有配置下都给出高质量结果。三维渲染图讲的正是标题那个故事：NeAT 在 A100 上用约 45 分钟追平训练约 24 小时的 NeRF，期间八叉树结构一直由节点误差驱动着分裂与合并。',
          },
          {
            type: 'metrics',
            items: [
              { label: '三维锥束重建', labelEn: '3D cone-beam recon', value: '约 45 分钟', valueEn: '~45 min' },
              { label: '对比 NeRF', labelEn: 'vs NeRF', value: '约 24 小时', valueEn: '~24 hours' },
              { label: '解码器参数', labelEn: 'Decoder params', value: '4,801', valueEn: '4,801' },
              { label: '采样算子加速', labelEn: 'Sampling kernel', value: '约 3×', valueEn: '~3×' },
            ],
          },
          {
            type: 'image',
            media: {
              type: 'image',
              src: '/uploads/showcase/neat/fig10-synthetic.png',
              alt: 'Synthetic datasets: NeAT outperforms baselines on sparse-view and limited-angle settings',
              altZh: '合成数据：NeAT 在稀疏视角与有限角度设定下均领先基线',
              caption: 'Synthetic datasets: sparse-view (N=25) and limited-angle (80°). (Fig. 10)',
              captionZh: '合成数据：稀疏视角（N=25）与有限角度（80°）。（论文图 10）',
            },
          },
          {
            type: 'image',
            media: {
              type: 'image',
              src: '/uploads/showcase/neat/fig5-real3d.png',
              alt: '3D renderings of real reconstructions: NeAT matches a 24-hour NeRF in about 45 minutes',
              altZh: '真实重建的三维渲染：NeAT 用约 45 分钟追平 24 小时的 NeRF',
              caption: '3D renderings of real reconstructions: NeAT in ~45 min versus NeRF in ~24 h. (Fig. 5)',
              captionZh: '真实重建的三维渲染：NeAT 约 45 分钟对比 NeRF 约 24 小时。（论文图 5）',
            },
          },
        ],
      },
      {
        title: 'Explicit Structure, Neural Features and Calibration Together',
        titleZh: '显式结构、神经特征与标定协同',
        blocks: [
          {
            type: 'bullets',
            items: [
              'Explicit structure for speed, neural features for quality: let each part do what it is good at.',
              'Calibration is part of reconstruction, not a preprocessing step.',
              '45 minutes changes who can use the method: reconstruction becomes an interactive tool rather than an overnight batch job.',
            ],
            itemsZh: [
              '显式结构管速度，神经特征管质量：让各部分干各自擅长的事。',
              '标定是重建的一部分，不是预处理步骤。',
              '45 分钟改变了谁能用它：重建成了可交互的工具，而不是过夜的批处理任务。',
            ],
          },
          {
            type: 'paragraph',
            text: 'NeAT appears in ACM Transactions on Graphics 41(4), SIGGRAPH 2022. The paper, code and project gallery are linked from the publication page.',
            textZh: 'NeAT 发表于 ACM Transactions on Graphics 41(4)，SIGGRAPH 2022。论文、代码与项目演示页可从论文详情页直达。',
          },
        ],
      },
    ],
  },
  {
    id: 'neural-adaptive-scene-tracing',
    title: 'NAScenT: Direct Training of Hybrid Neural Scene Representations',
    titleZh: 'NAScenT：直接训练混合神经场景表征',
    excerpt:
      'Neural rendering got fast at inference, but training a NeRF still takes hours. Our VMV 2022 paper trains a hybrid explicit-implicit representation directly: a hierarchical octree with one small coordinate network per leaf, plus two-stage importance sampling that concentrates rays near surfaces. It reconstructs everything from UAV-captured terrain to intricate close-ups, beating NeRF, KiloNeRF and Mip-NeRF in quality and training time.',
    excerptZh:
      '神经渲染的推理速度上去了，训练一个 NeRF 却仍然要以小时计。我们的 VMV 2022 论文直接训练混合显式-隐式表征：层次化八叉树，每个叶子挂一个小型坐标网络，再用两阶段重要性采样把光线集中到表面附近。从无人机航拍地形到高复杂度近景都能重建，质量与训练时间双双胜过 NeRF、KiloNeRF 与 Mip-NeRF。',
    date: '2026-12',
    tags: ['Neural Rendering', 'Hybrid Representation', 'VMV 2022'],
    category: 'imaging',
    readTime: '8 min',
    status: 'published',
    cover: '/uploads/figures/neural-adaptive-scene-tracing/fig1.png',
    sections: [
      {
        title: 'Why Training Still Takes Hours',
        titleZh: '为什么训练时间仍是瓶颈',
        blocks: [
          {
            type: 'paragraph',
            text: 'The latest generation of neural rendering made inference fast: hybrid explicit-implicit models like KiloNeRF’s many tiny networks or feature-grid variants render in real time. But almost all of them are trained indirectly: first optimize a full NeRF for hours, then distill it into the hybrid representation. Very little progress touched the reconstruction (training) time itself. We asked whether a hybrid representation could be trained directly, from scratch, and stay fast.',
            textZh:
              '最新一代神经渲染把推理做快了：KiloNeRF 的海量小网络、特征网格变体这类混合显式-隐式模型都能实时渲染。但它们几乎都是间接训练的：先花几小时优化一个完整 NeRF，再蒸馏进混合表征。训练（重建）时间本身鲜有进展。我们想问的是：混合表征能不能从零开始直接训练，还保持快？',
          },
          {
            type: 'paragraph',
            text: 'NAScenT (Neural Adaptive Scene Tracing) is our answer: the first neural rendering method that directly trains a hybrid explicit-implicit representation, an octree with a small coordinate-based network inside each active leaf node.',
            textZh:
              'NAScenT（Neural Adaptive Scene Tracing）就是我们的回答：首个直接训练混合显式-隐式表征的神经渲染方法，一棵八叉树，每个活跃叶子节点内嵌一个小型坐标网络。',
          },
        ],
      },
      {
        title: 'Importance Sampling and Octree Splatting',
        titleZh: '重要性采样与八叉树 Splatting',
        blocks: [
          {
            type: 'paragraph',
            text: 'Each octree leaf holds a lightweight network that maps position and view direction to view-dependent color and view-independent density. Rendering is the usual front-to-back differentiable volume rendering, with one twist that matters for speed: the cumulative transparency lets us cull samples behind opaque surfaces, since they contribute neither to the pixel nor to the gradient. A global sorting key derived from ray ID and depth orders all samples in one parallel sort.',
            textZh:
              '每个八叉树叶子装一个轻量网络，把空间坐标与视角方向映射为视角相关的颜色与视角无关的密度。渲染就是标准的前向-后向可微体渲染，但有一处对速度至关重要的改动：累积透明度让不透明表面之后的样本可以直接剔除，它们对像素值和梯度都没有贡献。由光线 ID 与深度合成的全局排序键，一次并行排序就完成全部样本的按光线、按深度排序。',
          },
          {
            type: 'paragraph',
            text: 'The real acceleration comes from a two-stage importance sampling process. A first pass splats octree nodes onto the image to find where geometry actually lies; a second pass concentrates ray samples near those object surfaces instead of marching blindly through empty space, and the splatting maximizes sample reuse across views. On top of that, the octree is optimized jointly with the representation: more nodes where the scene is complex, fewer where it is simple, so representation and compute allocation are solved together.',
            textZh:
              '真正的加速来自两阶段重要性采样。第一步先把八叉树节点 splatting 到图像上，找出几何真正所在；第二步把光线样本集中到这些物体表面附近，而不是在空白空间里盲目行进，splatting 同时让样本跨视角复用最大化。在此之上，八叉树与表征联合优化：场景复杂的区域多给节点，简单的少给，表征与算力分配一并解决。',
          },
          {
            type: 'bullets',
            items: [
              'Octree with one small coordinate network per active leaf: explicit structure for speed, implicit networks for quality',
              'Node-based splatting finds surfaces first; samples then concentrate there instead of in empty space',
              'Per-node complexity drives the octree split-and-merge decisions during training',
              'Transparency-based culling and a one-pass parallel sort keep rendering cheap',
            ],
            itemsZh: [
              '八叉树 + 每个活跃叶子一个坐标网络：显式结构管速度，隐式网络管质量',
              '先按节点 splatting 找到表面，再把样本集中过去，不浪费在空白处',
              '节点复杂度在训练中驱动八叉树的分裂与合并',
              '基于透明度的剔除与一次并行排序，让渲染保持廉价',
            ],
          },
        ],
      },
      {
        title: 'Outdoor Terrain and Complex Close-Ups',
        titleZh: '户外地形与高复杂度近景上的表现',
        blocks: [
          {
            type: 'paragraph',
            text: 'NAScenT handles two regimes that usually break neural rendering: large, sparsely populated volumes like UAV-captured outdoor terrain, and small scenes with high geometric complexity. On real UAV data, novel-view re-renderings are cleaner than NeRF, KiloNeRF and Mip-NeRF; on synthetic scenes it preserves fine geometric detail while training much faster than all of them.',
            textZh:
              'NAScenT 扛得住通常会让神经渲染翻车的两种场景：大型稀疏体数据（比如无人机采集的户外地形），以及几何复杂度高的小型场景。在真实无人机数据上，新视角重渲染比 NeRF、KiloNeRF、Mip-NeRF 都干净；合成场景里，它在训练速度大幅领先的同时保留细粒度几何细节。',
          },
          {
            type: 'image',
            media: {
              type: 'image',
              src: '/uploads/figures/neural-adaptive-scene-tracing/fig1.png',
              alt: 'Ground-scene reconstruction from real UAV data: NAScenT versus NeRF, KiloNeRF and Mip-NeRF',
              altZh: '真实无人机数据的地面场景重建：NAScenT 对比 NeRF、KiloNeRF 与 Mip-NeRF',
              caption: 'Real UAV data: novel-view re-renderings against NeRF, KiloNeRF and Mip-NeRF.',
              captionZh: '真实无人机数据：与 NeRF、KiloNeRF、Mip-NeRF 的新视角重渲染对比。',
            },
          },
          {
            type: 'image',
            media: {
              type: 'image',
              src: '/uploads/figures/neural-adaptive-scene-tracing/fig2.png',
              alt: 'Novel view comparison on the synthetic dataset: NAScenT preserves fine geometric detail',
              altZh: '合成数据集上的新视角对比：NAScenT 保留细粒度几何细节',
              caption: 'Synthetic scenes: fine geometric detail preserved, with training time far below prior approaches.',
              captionZh: '合成场景：细粒度几何细节得以保留，训练时间远低于已有方法。',
            },
          },
        ],
      },
      {
        title: 'Direct Hybrid Training Without a NeRF Teacher',
        titleZh: '无需 NeRF 教师信号的混合表征直接训练',
        blocks: [
          {
            type: 'bullets',
            items: [
              'Hybrid representations do not need a NeRF teacher: with the right sampling, they train directly and quickly.',
              'Spend samples where the geometry is: splatting-based importance sampling beats uniform marching by a wide margin.',
              'Structure and representation should be optimized together: the octree is part of the model, not scaffolding.',
            ],
            itemsZh: [
              '混合表征不需要 NeRF 老师：采样做对了，直接训练又快又好。',
              '样本要花在几何所在之处：基于 splatting 的重要性采样远胜均匀行进。',
              '结构与表征应当一起优化：八叉树是模型的一部分，不是脚手架。',
            ],
          },
          {
            type: 'paragraph',
            text: 'NAScenT appears at VMV 2022; the paper PDF is linked from the publication page.',
            textZh: 'NAScenT 发表于 VMV 2022，论文全文可从论文详情页直达。',
          },
        ],
      },
    ],
  },
  {
    id: 'shape-reflectance-diff-rendering',
    title: 'Shape and Reflectance Reconstruction from Hand-Held Photos',
    titleZh: '从手持多视角照片重建形状与反射率',
    excerpt:
      'Most inverse rendering needs a light stage or a tripod. Our method takes uncontrolled multi-view photos from a hand-held camera, builds a virtual scene in a differentiable renderer, and jointly optimizes geometry, diffuse and specular reflectance, camera pose and environment lighting with alternating stochastic updates. Novel views come out photo-realistic, beating NeRF, COLMAP and pixelNeRF under uncontrolled lighting.',
    excerptZh:
      '大多数逆渲染离不开灯箱或三脚架。我们的方法只要手持相机的非受控多视角照片：在可微渲染器里搭一个虚拟场景，用交替且随机的更新联合优化几何、漫反射与镜面反射率、相机位姿与环境光照。新视角照片级真实，非受控光照下胜过 NeRF、COLMAP 与 pixelNeRF。',
    date: '2026-12',
    tags: ['Differentiable Rendering', 'Inverse Rendering', 'Preprint 2022'],
    category: 'imaging',
    readTime: '8 min',
    status: 'published',
    cover: '/uploads/figures/shape-reflectance-diff-rendering/fig1.png',
    sections: [
      {
        title: 'Why Uncontrolled Capture Breaks Inverse Rendering',
        titleZh: '非受控拍摄为何会让逆渲染失效',
        blocks: [
          {
            type: 'paragraph',
            text: 'Reconstructing geometry and reflectance simultaneously is a classic chicken-and-egg problem: shape explains shading, shading hints at shape. Existing methods mostly resolve it by controlling the environment, studio lighting, known capture rigs, calibrated poses. Take the camera off the tripod, walk outside, and every assumption wobbles: illumination becomes an unknown environment map, poses drift, materials range from matte paint to polished metal. Meanwhile NeRF-style approaches fit view-dependent appearance beautifully but bake lighting into the scene, so you cannot edit the light or reuse the material.',
            textZh:
              '同时重建几何与反射率是经典的鸡生蛋问题：形状解释明暗，明暗又提示形状。现有方法大多靠控制环境来解开这个结：影棚灯光、已知采集装置、标定好的位姿。一旦相机离开三脚架走到户外，所有假设都开始晃：光照变成未知的环境贴图，位姿漂移，材质从哑光漆一路铺到抛光金属。NeRF 一类方法倒是把视角相关的外观拟合得很漂亮，却把光照烤死进了场景，既改不了光，也复用不了材质。',
          },
        ],
      },
      {
        title: 'Joint Optimization of Geometry, Materials and Lighting',
        titleZh: '几何、材质与光照的联合优化',
        blocks: [
          {
            type: 'paragraph',
            text: 'Our pipeline builds a virtual scene inside a differentiable rendering system whose parameters roughly match the real one, then optimizes those parameters by minimizing photometric objectives, alternatingly and stochastically. The parameter set is deliberately general: geometry, diffuse albedo, a Cook-Torrance microfacet specular model (distribution, shadowing, Fresnel), camera poses, and the environment lighting, all optimized end-to-end through a memory-efficient differentiable forward renderer.',
            textZh:
              '我们的管线在可微渲染系统里搭一个参数与现实大致吻合的虚拟场景，然后交替且随机地最小化光度目标来优化这些参数。参数集刻意保持通用：几何、漫反射反照率、Cook-Torrance 微facet 镜面模型（分布函数、遮蔽项、菲涅尔项）、相机位姿与环境光照，全部经内存高效的可微前向渲染器端到端优化。',
          },
          {
            type: 'bullets',
            items: [
              'Joint estimation: geometry, diffuse and specular reflectance, camera pose, and environmental lighting in one optimization',
              'General appearance: Cook-Torrance with microfacet distributions covers everyday materials from matte to glossy',
              'Alternating, stochastic optimization keeps the coupled problem tractable without a controlled capture setup',
              'Because lighting is a parameter, the recovered scene supports photo-realistic novel views and environment light editing',
            ],
            itemsZh: [
              '联合估计：几何、漫反射与镜面反射率、相机位姿、环境光照，一次优化全搞定',
              '通用外观模型：Cook-Torrance 加微facet 分布，覆盖从哑光到高光的日常材质',
              '交替且随机的优化策略，让耦合问题在非受控采集下依然可解',
              '光照是参数，所以恢复出的场景既能合成照片级新视角，也能编辑环境光',
            ],
          },
        ],
      },
      {
        title: 'Photo-Realistic Novel Views Under Unknown Lighting',
        titleZh: '未知光照下的照片级新视角合成',
        blocks: [
          {
            type: 'paragraph',
            text: 'We captured scenes with complex geometry and a wide range of reflection types using nothing but a hand-held camera. Re-rendered virtual views line up with the real photographs, and synthesized novel views at unseen angles and distances stay photo-realistic. Against NeRF, COLMAP and pixelNeRF, our method produces sharper geometry and more faithful reflections under uncontrolled lighting, both visually and in quantitative metrics.',
            textZh:
              '我们仅用手持相机采集了几何复杂、反射类型多样的场景。重渲染的虚拟视角与实拍照片对得上号，未见过的角度与距离合成出的新视角依然照片级真实。与 NeRF、COLMAP、pixelNeRF 相比，无论定性还是定量，本方法在非受控光照下都给出更锐利的几何与更忠实的反射。',
          },
          {
            type: 'image',
            media: {
              type: 'image',
              src: '/uploads/figures/shape-reflectance-diff-rendering/fig1.png',
              alt: 'Full scene reconstruction: real captures versus re-rendered virtual views and photo-realistic novel views',
              altZh: '完整场景重建：实拍与重渲染虚拟视角对照，以及照片级新视角合成',
              caption: 'Full scenes (Fruit, Table 2): real captures, re-rendered virtual views, and novel views from optimized parameters.',
              captionZh: '完整场景（Fruit、Table 2）：实拍图像、重渲染虚拟视角与优化后参数合成的新视角。',
            },
          },
          {
            type: 'image',
            media: {
              type: 'image',
              src: '/uploads/figures/shape-reflectance-diff-rendering/fig2.png',
              alt: 'Viewpoint synthesis compared with NeRF, COLMAP and pixelNeRF under uncontrolled lighting',
              altZh: '非受控光照下与 NeRF、COLMAP、pixelNeRF 的新视角合成对比',
              caption: 'Novel views across poses and distances: sharper geometry and reflections than NeRF, COLMAP and pixelNeRF.',
              captionZh: '不同位姿与距离下的新视角：几何与反射比 NeRF、COLMAP、pixelNeRF 更锐利。',
            },
          },
        ],
      },
      {
        title: 'Physics-Based Appearance Over Baked Radiance',
        titleZh: '用基于物理的外观替代烘焙辐射',
        blocks: [
          {
            type: 'bullets',
            items: [
              'Physically-based appearance beats baked-in radiance: editable lighting and reusable materials come for free.',
              'Alternating and stochastic optimization tames the coupled shape-reflectance problem without controlled capture.',
              'Hand-held photos are enough: the bar for high-quality inverse rendering drops from studio to street.',
            ],
            itemsZh: [
              '基于物理的外观胜过烤死的辐射：可编辑光照与可复用材质都是白送的。',
              '交替且随机的优化，让耦合的形状-反射率问题在没有受控采集时依然可解。',
              '手持照片就够了：高质量逆渲染的门槛，从影棚降到了街头。',
            ],
          },
          {
            type: 'paragraph',
            text: 'The paper (arXiv:2110.12975) and the full PDF are linked from the publication page.',
            textZh: '论文（arXiv:2110.12975）与全文 PDF 可从论文详情页直达。',
          },
        ],
      },
    ],
  },
  {
    id: 'intratomo-self-supervised-tomography',
    title: 'IntraTomo: Self-Supervised Reconstruction for Severely Ill-Posed CT',
    titleZh: 'IntraTomo：面向严重病态 CT 的自监督重建',
    excerpt:
      '45 degrees of angular range, as few as 8 views, 8× super-resolution: inverse problems this ill-posed normally demand training data that does not exist. Our ICCV 2021 paper learns everything from the object’s own projections: a coordinate network serves as a sinogram prediction prior, and local plus non-local geometric refinement polishes the result, achieving unprecedented quality on simulated and real 2D/3D CT data.',
    excerptZh:
      '45 度角度范围、少至 8 个视角、8 倍超分辨率：这么病态的逆问题，通常需要的训练数据根本不存在。我们的 ICCV 2021 论文只从物体自身的投影学习：坐标网络充当正弦图预测先验，局部加非局部几何细化收尾，在模拟与真实 2D/3D CT 数据上取得前所未有的质量。',
    date: '2026-12',
    tags: ['CT Reconstruction', 'Self-supervised Learning', 'ICCV 2021'],
    category: 'imaging',
    readTime: '9 min',
    status: 'published',
    cover: '/uploads/teasers/intratomo.png',
    sections: [
      {
        title: 'Why Supervised Learning Cannot Handle Severe Ill-Posedness',
        titleZh: '为什么监督学习解决不了严重病态问题',
        blocks: [
          {
            type: 'paragraph',
            text: 'Cut the angular range to 45 degrees, or the view count to eight, and CT reconstruction loses most of the information a valid solution requires. Deep learning offered hope, but supervised networks need ground-truth volumes, and for genuinely ill-posed acquisitions those ground truths do not exist: you cannot photograph the answer to a scan that was never fully performed. Model-based methods (TV-regularized iterative solvers) survive but blur fine structure and demand patient, well-tuned iteration.',
            textZh:
              '把角度范围砍到 45 度，或者视角数砍到 8 个，CT 重建就丢掉了一个合法解所需的大部分信息。深度学习带来过希望，但监督网络需要体数据真值，而真正病态的采集根本不存在真值：你拍不出一次从未完整执行的扫描的答案。模型方法（TV 正则的迭代求解器）能活下来，却会把精细结构抹糊，还要求耐心细致的调参。',
          },
          {
            type: 'paragraph',
            text: 'IntraTomo takes the third road: self-supervised learning that uses only the object’s own projections, combined with model-based geometric refinement. To our knowledge it is the first work to merge learning-based and model-based approaches in a self-supervised fashion for tomography.',
            textZh:
              'IntraTomo 走的是第三条路：只用物体自身投影的自监督学习，配上基于模型的几何细化。据我们所知，这是首个以自监督方式为断层成像融合学习法与模型法的工作。',
          },
        ],
      },
      {
        title: 'Sinogram Prediction and Geometric Refinement',
        titleZh: '正弦图预测与几何细化交替迭代',
        blocks: [
          {
            type: 'paragraph',
            text: 'The first module, sinogram prediction, represents the unknown density field as a continuous, differentiable function of coordinates, parameterized by an MLP over Gaussian random Fourier features. The high-dimensional feature mapping lets this small network recover high-frequency detail that plain coordinate MLPs miss. Trained self-supervised against the incomplete input sinogram, the network learns to synthesize the projections that were never captured.',
            textZh:
              '第一个模块是正弦图预测：把未知密度场表示为坐标的连续可微函数，由高斯随机傅里叶特征上的 MLP 参数化。高维特征映射让这个小网络也能找回普通坐标 MLP 会漏掉的高频细节。它以自监督方式对着不完整的输入正弦图训练，学会合成那些从未被采集的投影。',
          },
          {
            type: 'paragraph',
            text: 'The second module, geometry refinement, treats the estimate with model-based care: a forward-backward splitting solver iteratively refines the density field with local (TV) and non-local (NLM) geometric priors. Data fidelity is confidence-weighted, combining the captured sinogram with the novel projections synthesized by module one, so the network’s imagination is anchored by real measurements at every step.',
            textZh:
              '第二个模块是几何细化，用模型方法的严谨对待估计结果：前向-后向分裂求解器以局部（TV）与非局部（NLM）几何先验迭代精炼密度场。数据保真按置信度加权，实测正弦图与模块一合成的新投影共同约束求解，网络的想象力每一步都被真实测量锚住。',
          },
          {
            type: 'metrics',
            items: [
              { label: '有限角重建', labelEn: 'Limited angle', value: '45°', valueEn: '45°' },
              { label: '稀疏视角重建', labelEn: 'Sparse views', value: '少至 8 个', valueEn: 'as few as 8' },
              { label: '超分辨率', labelEn: 'Super-resolution', value: '8×', valueEn: '8×' },
              { label: '训练数据', labelEn: 'Training data', value: '仅自身投影', valueEn: 'own projections only' },
            ],
          },
        ],
      },
      {
        title: 'Restoring Detail in Sparse-View and Limited-Angle CT',
        titleZh: '稀疏视角与有限角度 CT 的细节恢复',
        blocks: [
          {
            type: 'paragraph',
            text: 'On sparse-view reconstruction with 8 to 20 views over 180 degrees, IntraTomo restores fine details on Shepp-Logan, BrainWeb, ATLAS and Covid-19 data where FBP, SART, TV and deep-prior baselines fail. Under limited angles as narrow as 45 degrees, it retrieves both the field boundary and the high-frequency structure that stochastic model-based and deep-prior approaches miss. Beyond reconstruction, the same framework solves inverse problems directly in projection space: sinogram extrapolation, inpainting, super-resolution, and denoising.',
            textZh:
              '在 180 度内仅 8 到 20 个视角的稀疏视角重建中，IntraTomo 在 Shepp-Logan、BrainWeb、ATLAS 与 Covid-19 数据上恢复了 FBP、SART、TV 与深度先验基线束手无策的精细细节。角度范围窄至 45 度时，它仍能找回随机模型法与深度先验法丢失的场边界与高频结构。不止重建，同一框架还能直接在投影域求解逆问题：正弦图外推、修补、超分辨率与去噪。',
          },
          {
            type: 'image',
            media: {
              type: 'image',
              src: '/uploads/figures/intratomo/fig1.png',
              alt: 'Sparse-view reconstruction on Shepp-Logan, BrainWeb, ATLAS and Covid-19 data with 8 to 20 views',
              altZh: 'Shepp-Logan、BrainWeb、ATLAS 与 Covid-19 数据上 8 到 20 视角的稀疏视角重建',
              caption: 'Sparse-view tomography (8–20 views over 180°): details survive where baselines collapse. PSNR/SSIM per method.',
              captionZh: '稀疏视角断层（180° 内 8–20 视角）：基线崩塌之处细节得以保留。各方法附 PSNR/SSIM。',
            },
          },
          {
            type: 'image',
            media: {
              type: 'image',
              src: '/uploads/figures/intratomo/fig2.png',
              alt: 'Limited-angle tomography with input angles as narrow as 45 degrees',
              altZh: '输入角度窄至 45 度的有限角断层重建',
              caption: 'Limited-angle tomography at 45°: boundaries and high-frequency structure retrieved.',
              captionZh: '45° 有限角断层：场边界与高频结构均被找回。',
            },
          },
        ],
      },
      {
        title: 'Self-Supervision and Model-Based Refinement Together',
        titleZh: '自监督学习与模型方法互补',
        blocks: [
          {
            type: 'bullets',
            items: [
              'Self-supervision fits ill-posed problems best: the only trustworthy data is the object’s own projections.',
              'A learned prior and model-based refinement are complements, not competitors: synthesis fills the gap, geometry keeps it honest.',
              'One framework, many inverse problems: the same two modules handle reconstruction and projection-space restoration alike.',
            ],
            itemsZh: [
              '自监督最配病态问题：唯一可信的数据就是物体自己的投影。',
              '学习先验与模型法是互补不是竞争：合成模块填空，几何模块把关。',
              '一套框架解一族逆问题：同样两个模块，重建与投影域修复通吃。',
            ],
          },
          {
            type: 'paragraph',
            text: 'IntraTomo appears at ICCV 2021. The paper, code repository and teaser are linked from the publication page.',
            textZh: 'IntraTomo 发表于 ICCV 2021。论文、代码仓库与演示素材可从论文详情页直达。',
          },
        ],
      },
    ],
  },
  {
    id: 'reflection-separation-polarization',
    title: 'Reflection Removal by Tracing Polarized Light',
    titleZh: '追踪偏振光分离玻璃反射',
    excerpt:
      'Every photo shot through a window mixes two worlds, and single-image methods cannot tell them apart. Our ECCV 2020 paper replaces the ordinary sensor with a polarization camera that captures four linearly polarized photos at once, and trains a network supervised by a differentiable multi-bounce polarization model. The result: reflection removal of unprecedented quality, on real and synthetic data, with a dataset released.',
    excerptZh:
      '隔着玻璃拍的每张照片都混着两个世界，单图方法分不开它们。我们的 ECCV 2020 论文把普通传感器换成偏振相机，一次拍摄同时得到四张线偏振照片，再用可微的多反弹偏振模型监督网络。结果：真实与合成数据上前所未有的反射去除质量，并发布了数据集。',
    date: '2026-12',
    tags: ['Computational Photography', 'Polarization', 'ECCV 2020'],
    category: 'imaging',
    readTime: '8 min',
    status: 'published',
    cover: '/uploads/teasers/reflection-sep.png',
    sections: [
      {
        title: 'Why Reflections Are Ambiguous in a Single Photo',
        titleZh: '单张照片中的反射为何难以分离',
        blocks: [
          {
            type: 'paragraph',
            text: 'Shoot through a window, a windshield, a display case, and the photograph superimposes the scene behind the glass on the scene reflected by it. Separating the two matters for computational photography and for any vision system that has to look through glass. Traditional work framed it as single reflection removal under tightly controlled scenarios; real photographs, with strong reflections, curved glass, and thick panes, stayed out of reach.',
            textZh:
              '隔着窗户、挡风玻璃、展柜拍照，照片会把玻璃后的场景与玻璃反射的场景叠在一起。分离这两者，对计算摄影和一切需要透过玻璃看的视觉系统都很关键。传统工作把它限定在严格受控场景下的单次反射去除；真实照片里的强反射、曲面玻璃与厚玻璃板，始终无人能解。',
          },
          {
            type: 'paragraph',
            text: 'Our bet: polarization carries the missing signal. Light reflected by glass and light transmitted through it are polarized differently, and a sensor that sees polarization can tell the two apart at capture time.',
            textZh: '我们的判断是：偏振携带了缺失的信号。玻璃反射的光与穿透玻璃的光偏振态不同，看得见偏振的传感器在拍摄瞬间就能把二者区分开。',
          },
        ],
      },
      {
        title: 'Polarization Capture and Multi-Bounce Physics',
        titleZh: '偏振采集与多反弹物理模型',
        blocks: [
          {
            type: 'paragraph',
            text: 'A polarization sensor replaces the conventional one and captures four linearly polarized photos of the scene in the same image, at the same instant. On top of it sits a full multi-bounce reflection model: at every surface bounce, the polarization state is traced through Mueller matrices and Fresnel coefficients, with Snell’s law linking incident and transmitted angles. The model even explains the weak ghost images that thick glass produces: each internal bounce shifts the ghost by an offset determined by the pane’s thickness.',
            textZh:
              '偏振传感器取代传统传感器，在同一张图里、同一瞬间捕捉场景的四张不同线偏振照片。在此之上是一个完整的多反弹反射模型：每一次表面反弹，偏振态都经 Mueller 矩阵与菲涅尔系数追踪，斯涅尔定律联系入射角与透射角。这个模型甚至解释了厚玻璃产生的微弱重影：每次内部反弹让重影偏移一段由玻璃厚度决定的位置。',
          },
          {
            type: 'paragraph',
            text: 'Training uses a mixed architecture. A learnable forward network performs the actual separation, inferring reflection and transmission from the four polarization channels. A physically-based backward simulation then re-renders the network’s output through the differentiable polarization engine and penalizes any disagreement with the measured Stokes vectors: the physics model verifies and refines what the network proposes, end to end.',
            textZh:
              '训练采用混合架构。可学习的前向网络负责真正的分离，从四通道偏振图推断反射与透射分量。随后物理后向仿真通过可微偏振引擎重新渲染网络输出，惩罚其与实测 Stokes 向量的任何偏差：物理模型负责校验并精炼网络的提议，全程端到端。',
          },
          {
            type: 'bullets',
            items: [
              'Polarization sensor: four linearly polarized photos captured simultaneously in one image',
              'Multi-bounce Mueller/Fresnel tracing models every reflection path, including thick-glass ghosting',
              'Forward network separates; backward physics loss verifies and refines, trained end-to-end',
              'A real-world polarized reflection dataset is released with the paper',
            ],
            itemsZh: [
              '偏振传感器：同一张图里同时捕捉四张线偏振照片',
              '多反弹 Mueller/菲涅尔追踪建模每一条反射路径，含厚玻璃重影',
              '前向网络做分离，后向物理损失做校验与精炼，端到端训练',
              '随论文发布了真实场景的偏振反射数据集',
            ],
          },
        ],
      },
      {
        title: 'Cleaner Transmission on Real and Synthetic Reflections',
        titleZh: '真实与合成数据上的反射分离效果',
        blocks: [
          {
            type: 'paragraph',
            text: 'On our polarization dataset (pyramid, wood, DNA, bird), the method suppresses complex reflections and thick-glass ghosting that previous reflection-removal methods leave behind. Against polarization-based approaches (ReflectNet, Lyu et al.) on real scenes (violin, paint, library, tea), the recovered transmitted images keep faithful colors with reflections cleanly removed. Both real and synthetic experiments show reconstruction quality beyond what prior art achieved.',
            textZh:
              '在我们的偏振数据集（pyramid、wood、DNA、bird）上，该方法压制了既有反射去除方法处理不了的复杂反射与厚玻璃重影。在真实场景（violin、paint、library、tea）上与偏振类方法（ReflectNet、Lyu et al.）对比，恢复的透射图像色彩忠实、反射去除干净。真实与合成实验都显示出超越既有工作的重建质量。',
          },
          {
            type: 'image',
            media: {
              type: 'image',
              src: '/uploads/figures/reflection-separation/fig1.png',
              alt: 'Comparison with previous reflection-removal methods on the polarization dataset',
              altZh: '偏振数据集上与既有反射去除方法的对比',
              caption: 'Against previous methods (pyramid, wood, DNA, bird): complex reflections and thick-glass ghosting suppressed.',
              captionZh: '与既有方法对比（pyramid、wood、DNA、bird）：复杂反射与厚玻璃重影均被压制。',
            },
          },
          {
            type: 'image',
            media: {
              type: 'image',
              src: '/uploads/figures/reflection-separation/fig2.png',
              alt: 'Comparison with polarization-based approaches on real scenes',
              altZh: '真实场景上与偏振类方法的对比',
              caption: 'Against polarization-based methods (violin, paint, library, tea): faithful colors, reflections cleanly removed.',
              captionZh: '与偏振类方法对比（violin、paint、library、tea）：色彩忠实，反射去除干净。',
            },
          },
        ],
      },
      {
        title: 'Changing the Sensor and Putting Physics in the Loss',
        titleZh: '换传感器并把物理写进损失函数',
        blocks: [
          {
            type: 'bullets',
            items: [
              'When the image is ambiguous, change the sensor: polarization turns an ill-posed separation into a well-posed one.',
              'Physics belongs in the loss, not just the paper: a differentiable multi-bounce model supervises better than heuristics.',
              'Ghosts are features: glass thickness leaves a measurable signature the model can exploit instead of ignoring.',
            ],
            itemsZh: [
              '图像本身有歧义时，换传感器：偏振把病态分离变成良态问题。',
              '物理该进损失函数，不只是写进论文：可微多反弹模型的监督胜过启发式。',
              '重影也是线索：玻璃厚度留下了可测量的痕迹，模型可以拿来用而不是当作噪声。',
            ],
          },
          {
            type: 'paragraph',
            text: 'This work appears at ECCV 2020. The paper and dataset are linked from the publication page.',
            textZh: '本工作发表于 ECCV 2020。论文与数据集可从论文详情页直达。',
          },
        ],
      },
    ],
  },
  {
    id: 'light-field-entropy-rate-segmentation',
    title: 'Light Field Segmentation with 4D Ray Graphs',
    titleZh: '用四维光线图做光场分割',
    excerpt:
      'When objects share color and texture, a single image cannot segment them apart. Our SIGGRAPH Asia 2019 paper builds a graph over all 4D light-field rays and maximizes an entropy rate that rewards depth consistency, occlusion-aware appearance and view consistency. One greedy optimization, with a ½ approximation bound, yields an entire hierarchy of segmentations, powered by a disjoint-tree data structure that scales submodular optimization to very large graphs.',
    excerptZh:
      '当物体颜色纹理相近时，单张图像根本分不开它们。我们的 SIGGRAPH Asia 2019 论文在全部四维光场光线上建图，最大化一个同时奖励深度一致、遮挡感知外观与视角一致性的熵率。一次带 ½ 近似保证的贪心优化产出完整的分割层级，背后的不相交树数据结构把次模优化扩到超大图。',
    date: '2026-12',
    tags: ['Light Field', 'Graph Optimization', 'SIGGRAPH Asia 2019'],
    category: 'imaging',
    readTime: '10 min',
    status: 'published',
    cover: '/uploads/teasers/ER-SA2019.png',
    sections: [
      {
        title: 'Why Single Images Fail on Similar Colors and Occlusions',
        titleZh: '单张图像为何搞不定相近颜色与遮挡',
        blocks: [
          {
            type: 'paragraph',
            text: 'Segmentation is the first step of many pipelines, and it breaks precisely where it matters: cluttered scenes, objects sharing color and texture, boundaries hiding behind occlusions. A single photograph simply lacks the evidence. A light field, dozens of views of the same scene from slightly shifted positions, carries exactly the missing cues: disparity gives depth, occlusions reveal layering, and every object point is observed many times over. The question is how to use all of it without drowning in it.',
            textZh:
              '分割是许多流程的第一步，也恰恰在最要紧的地方掉链子：杂乱场景、颜色纹理相近的物体、藏在遮挡后面的边界。单张照片就是缺证据。光场，从略微错开的位置对同一场景拍的几十张视角，携带的正是缺失的线索：视差给出深度，遮挡揭示层次，每个物点都被反复观察。问题在于怎么把这些全用上，又不被淹没。',
          },
        ],
      },
      {
        title: 'Entropy Rate over the 4D Ray Graph',
        titleZh: '四维光线图上的熵率目标',
        blocks: [
          {
            type: 'paragraph',
            text: 'We represent the light field as a graph whose vertices are 4D rays and formulate segmentation as selecting a subset of edges that maximizes an entropy rate. The objective respects four things at once: an appearance term that aligns region boundaries with occlusion edges using per-ray color features and supporting-ray histograms; a view-consistency prior built on epipolar plane images (EPIs), requiring that the same object point stays in the same region as the viewpoint changes, modeled as an entropy over each region’s distribution of 2D slices across views; a spatial shape regularizer; and a cluster-balance term.',
            textZh:
              '我们把光场表示成一张以四维光线为顶点的图，把分割表述为选取一个边子集来最大化熵率。这个目标同时照顾四件事：外观项用逐光线颜色特征加支撑光线直方图，让区域边界与遮挡边缘对齐；视角一致性先验建在极平面图像（EPI）上，要求视点变化时同一物点始终归属同一区域，建模为各区域二维切片跨视点分布的熵；再加空间形状正则项与簇均衡项。',
          },
          {
            type: 'paragraph',
            text: 'Two properties make this practical. The objective is submodular, so greedy optimization comes with a ½ approximation bound and runs in O(N log N) time with O(N) memory. And it is hierarchical: a single optimization yields a whole ladder of segmentations at different region counts, so the user never re-runs anything to change granularity.',
            textZh:
              '两个性质让它实用。目标函数是次模的，贪心优化自带 ½ 近似保证，时间 O(N log N)、内存 O(N)。而且它是层次化的：单次优化直接产出不同区域数的一整排分割结果，想换粒度不用重跑。',
          },
          {
            type: 'paragraph',
            text: 'To scale, we introduce a new tree-array data structure, the disjoint tree, that performs submodular optimization on very large graphs efficiently. It is a contribution beyond light fields: any application built on graph entropy rate maximization can borrow it.',
            textZh:
              '为了跑得动，我们提出一种新的树型数组数据结构「不相交树」，在超大图上高效完成次模优化。它的价值不止于光场：任何建立在图熵率最大化之上的应用都能直接借用。',
          },
        ],
      },
      {
        title: 'Boundary Accuracy and View Consistency',
        titleZh: '边界精度与视角一致性',
        blocks: [
          {
            type: 'paragraph',
            text: 'Against SLIC, LFSP, Super-Rays and VideoSeg, our segmentation leads on Boundary Recall, Under-Segmentation Error, Achievable Segmentation Accuracy, and a new View Similarity metric we introduce for light fields, across region counts. Visually, EPI slices along scanlines show the difference: our segments stay consistent as the viewpoint moves, while competing methods flicker across views.',
            textZh:
              '与 SLIC、LFSP、Super-Rays、VideoSeg 相比，我们的分割在边界召回率、欠分割误差、可实现分割精度，以及我们为光场引入的新指标「视角相似度」上，随区域数变化全面领先。视觉上，沿扫描线的 EPI 切片给出了直观差异：视点移动时我们的分割区域保持稳定，对比方法则随视角抖动。',
          },
          {
            type: 'image',
            media: {
              type: 'image',
              src: '/uploads/figures/light-field-segmentation/fig1.png',
              alt: 'Quantitative comparison with SLIC, LFSP, Super-Rays and VideoSeg across region counts',
              altZh: '与 SLIC、LFSP、Super-Rays、VideoSeg 在不同区域数下的定量对比',
              caption: 'Quantitative comparison: Boundary Recall, Under-Segmentation Error, Achievable Segmentation Accuracy, and the proposed View Similarity metric.',
              captionZh: '定量对比：边界召回率、欠分割误差、可实现分割精度与本文提出的视角相似度指标。',
            },
          },
          {
            type: 'image',
            media: {
              type: 'image',
              src: '/uploads/figures/light-field-segmentation/fig2.png',
              alt: 'Visual comparison on real scenes with EPI slices showing view consistency',
              altZh: '真实场景视觉对比，EPI 切片展示视角一致性',
              caption: 'Real scenes (~100 regions): EPI slices show our segments stay view-consistent where others flicker.',
              captionZh: '真实场景（约 100 区域）：EPI 切片显示我们的分割保持视角一致，对比方法随视点抖动。',
            },
          },
        ],
      },
      {
        title: 'What Light Fields Add to Segmentation',
        titleZh: '光场为分割带来了什么',
        blocks: [
          {
            type: 'bullets',
            items: [
              'Light fields are segmentation fuel: depth, occlusion and view consistency come free with the extra angular samples.',
              'Submodularity buys guarantees: greedy optimization with a ½ bound, no fragile hyper-parameter rituals.',
              'One optimization, a whole hierarchy: granularity becomes a viewing choice, not a re-run.',
              'Data structures are research too: the disjoint tree serves any entropy-rate maximization on large graphs.',
            ],
            itemsZh: [
              '光场是分割的燃料：深度、遮挡与视角一致性都随角度采样白送。',
              '次模性换来保证：贪心优化带 ½ 近似界，没有脆弱的调参玄学。',
              '一次优化，一整排层级：粒度成了浏览选项，不用重新跑。',
              '数据结构也是研究：不相交树服务一切大图上的熵率最大化。',
            ],
          },
          {
            type: 'paragraph',
            text: 'This work appears in ACM Transactions on Graphics 38(6), SIGGRAPH Asia 2019. The paper is linked from the publication page.',
            textZh: '本工作发表于 ACM Transactions on Graphics 38(6)，SIGGRAPH Asia 2019。论文可从论文详情页直达。',
          },
        ],
      },
    ],
  },
  {
    id: 'cluster-sensing-superpixel',
    title: 'Cluster Sensing Superpixels: Fast Superpixels Without k-means',
    titleZh: '聚类感知超像素：无需 k-means 的快速超像素',
    excerpt:
      'Superpixels exist to speed other algorithms up, yet generating them cost more than the savings. Our CVPRW 2016 paper senses cluster centers from pixel density instead of iterating k-means: roughly 60 fps on modest-size images, five times faster than the state of the art and twenty times faster than SLIC, with comparable standard metrics, plus a bipartite-graph microscopy segmentation application.',
    excerptZh:
      '超像素本该为上层算法提速，生成它却比省下的还贵。我们的 CVPRW 2016 论文不再迭代 k-means，而是从像素密度直接感知聚类中心：中等分辨率图像约 60 fps，比当时 SOTA 快 5 倍、比 SLIC 快 20 倍，标准指标性能相当，还配上了二部图显微图像分割应用。',
    date: '2026-12',
    tags: ['Superpixel', 'Computer Vision', 'CVPRW 2016'],
    category: 'imaging',
    readTime: '6 min',
    status: 'published',
    cover: '/uploads/figures/cluster-sensing-superpixel/fig1.png',
    sections: [
      {
        title: 'When Generating Superpixels Costs More Than It Saves',
        titleZh: '生成超像素为何反而成了负担',
        blocks: [
          {
            type: 'paragraph',
            text: 'Superpixels exist to make other algorithms faster: group pixels into small perceptual bricks first, then run the expensive pipeline on bricks instead of pixels. The irony of 2016 was that many upper-layer algorithms still struggled once superpixels were in the loop, because generating the superpixels themselves cost more than the savings. Methods like SLIC iterated k-means-style center updates over every pixel; speed and quality seemed locked in trade-off.',
            textZh:
              '超像素的存在就是为了让别的算法更快：先把像素聚成小的感知块，再让昂贵的上层流程跑在块上而不是像素上。2016 年的讽刺在于，很多上层算法引入超像素后依然吃力，因为生成超像素本身就比省下的还贵。SLIC 一类方法对每个像素迭代 k-means 式的聚类中心更新；速度与质量像被锁死在跷跷板两端。',
          },
        ],
      },
      {
        title: 'Sensing Cluster Centers from Pixel Density',
        titleZh: '从像素密度直接感知聚类中心',
        blocks: [
          {
            type: 'paragraph',
            text: 'Our key insight is that pixel density, the accumulation of similarity between a pixel and its neighborhood, is a single low-level channel that simultaneously exposes smooth regions, textures, edges, and noise. Ideal cluster centers then have two measurable properties: representativeness (they sit at local maxima of pixel density) and isolation (they keep large distances from other cluster centers). Cluster Sensing Superpixel (CSS) finds those density peaks directly and aggregates pixels with a kernelized distance: a color term plus a weighted spatial term, where one compactness weight controls brick shape.',
            textZh:
              '我们的关键洞察是：像素密度，即一个像素与其邻域相似度的累加，是一个同时暴露平滑区域、纹理、边界与噪声的单一底层通道。理想聚类中心于是有两个可测量的性质：代表性（处在像素密度的局部极大值上）与孤立性（与其他聚类中心保持较远距离）。聚类感知超像素（CSS）直接寻找这些密度峰值，再用核化距离聚合像素：颜色项加加权空间项，一个紧凑度权重控制超像素块的形状。',
          },
          {
            type: 'paragraph',
            text: 'Notice what is missing: no k-means-style iterative center adjustment. Centers are sensed, not refined, which is exactly where the speed comes from.',
            textZh: '注意缺了什么：没有 k-means 式的聚类中心反复调整。中心是「感知」出来的，不是迭代磨出来的，速度正是从这来的。',
          },
        ],
      },
      {
        title: 'Speed, Quality and Microscopy Segmentation',
        titleZh: '速度、质量与显微图像分割应用',
        blocks: [
          {
            type: 'paragraph',
            text: 'CSS runs at roughly 60 fps on modest-size images, about five times faster than the fastest state-of-the-art methods and twenty times faster than SLIC, with comparable performance on the standard metrics. Visual comparisons confirm it: regular, homogeneous bricks that still adhere to boundaries, at 400 to 1000 superpixels. We also integrated CSS cues into a bipartite graph segmentation framework and applied it to microscopy image segmentation, where the efficient implementation pays off directly.',
            textZh:
              'CSS 在中等分辨率图像上跑到约 60 fps，比当时最快的 SOTA 方法快约 5 倍、比 SLIC 快 20 倍，标准指标性能相当。视觉对比也印证了这一点：规则、均匀的超像素块，仍然贴合边界，从 400 到 1000 超像素数都成立。我们还将 CSS 线索融入二部图分割框架，应用于显微图像分割，高效实现在这里直接兑现。',
          },
          {
            type: 'metrics',
            items: [
              { label: '运行速度', labelEn: 'Speed', value: '约 60 fps', valueEn: '~60 fps' },
              { label: '对比当时 SOTA', labelEn: 'vs state of the art', value: '快约 5 倍', valueEn: '~5× faster' },
              { label: '对比 SLIC', labelEn: 'vs SLIC', value: '快约 20 倍', valueEn: '~20× faster' },
              { label: '下游应用', labelEn: 'Application', value: '显微图像分割', valueEn: 'Microscopy segmentation' },
            ],
          },
          {
            type: 'image',
            media: {
              type: 'image',
              src: '/uploads/figures/cluster-sensing-superpixel/fig1.png',
              alt: 'Visual comparison with TP, SLIC, SEEDS and LSC at 400 to 1000 superpixels',
              altZh: '与 TP、SLIC、SEEDS、LSC 在 400 到 1000 超像素数下的视觉对比',
              caption: 'Against TP, SLIC, SEEDS and LSC (400/600/800/1000 superpixels): regular, homogeneous, boundary-adherent bricks.',
              captionZh: '与 TP、SLIC、SEEDS、LSC 对比（400/600/800/1000 超像素）：规则、均匀、贴合边界的超像素块。',
            },
          },
          {
            type: 'image',
            media: {
              type: 'image',
              src: '/uploads/figures/cluster-sensing-superpixel/fig2.png',
              alt: 'Application to microscopy image segmentation with bipartite-graph grouping',
              altZh: '结合二部图分组的显微图像分割应用',
              caption: 'Microscopy segmentation: CSS superpixels (columns 2–3) and bipartite-graph grouping on CSS cues (column 4).',
              captionZh: '显微图像分割：CSS 超像素（第 2–3 列）与基于 CSS 线索的二部图分组（第 4 列）。',
            },
          },
        ],
      },
      {
        title: 'Why Sensing Beats Iterating',
        titleZh: '为什么感知优于迭代',
        blocks: [
          {
            type: 'bullets',
            items: [
              'Pixel density is an underrated primitive: one cheap channel separates structure from noise before any clustering starts.',
              'Sensing beats iterating: finding density peaks removes the k-means loop entirely, and the fps follow.',
              'A superpixel method earns its keep downstream: the bipartite-graph microscopy pipeline shows the savings compounding.',
            ],
            itemsZh: [
              '像素密度是被低估的原语：一条廉价通道，在任何聚类开始之前就分开了结构与噪声。',
              '感知胜过迭代：找到密度峰值就彻底删掉了 k-means 循环，帧率随之而来。',
              '超像素的价值在下游兑现：二部图显微分割管线展示了省下的算力如何复利。',
            ],
          },
          {
            type: 'paragraph',
            text: 'This was my first first-author paper, presented at the CVPR Workshops 2016. The PDF is linked from the publication page.',
            textZh: '这是我的第一篇一作论文，发表于 CVPR Workshops 2016。PDF 可从论文详情页直达。',
          },
        ],
      },
    ],
  },
]
