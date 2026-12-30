// 博客数据 — 研究博客文章
//
// 已发布（status: 'published'）的文章必须提供 sections（双语章节内容块），
// 由 /blog/[id] 详情页渲染；coming-soon 文章仅出现在列表页。
// 章节内容块复用 data/showcase 的类型（paragraph / bullets / image / gallery /
// video / quote / metrics），图片视频素材放 public/uploads/blog/。

import type { ShowcaseSection } from './showcase'

export interface BlogPost {
  id: string
  title: string
  titleZh: string
  excerpt: string
  excerptZh: string
  date: string
  tags: string[]
  readTime: string
  status: 'published' | 'coming-soon'
  cover?: string
  sections?: ShowcaseSection[]
}

export const blogPosts: BlogPost[] = [
  {
    id: 'anydoc-converter',
    title: 'AnyDocConverter: One Pipeline from PDF and Images to Editable Documents',
    titleZh: 'AnyDocConverter：从 PDF 和图片到可编辑文档的统一转换流水线',
    excerpt:
      'AnyDocConverter is a full-stack document conversion platform: eight target formats, built-in OCR, a Parse to DocumentModel to Generate pipeline, twelve PDF tools and a companion tool that turns pages into HTML/CSS. This post walks through the algorithms, with diagrams and a recorded demo.',
    excerptZh:
      'AnyDocConverter 是一个全栈文档转换平台：八种目标格式、内置 OCR、Parse 到 DocumentModel 再到 Generate 的三阶段流水线、十二个 PDF 工具，以及把版面转成 HTML/CSS 的配套工具。本文用示意图拆解算法，并附一段实录演示。',
    date: '2026-12',
    tags: ['Document AI', 'PDF', 'OCR', 'Layout Analysis', 'Full Stack'],
    readTime: '11 min',
    status: 'published',
    cover: '/uploads/blog/anydoc-converter/ui-formats.jpg',
    sections: [
      {
        title: 'What AnyDocConverter Does',
        titleZh: 'AnyDocConverter 做什么',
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
        title: 'Inside the Stack',
        titleZh: '系统架构',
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
        title: 'Two Parsing Paths',
        titleZh: '两条解析路径',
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
        title: 'The Middle: DocumentModel',
        titleZh: '中间层：DocumentModel',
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
        title: 'Generating Four Formats',
        titleZh: '生成四种格式',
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
        title: 'PDF Tools and Vision2Code',
        titleZh: 'PDF 工具与 Vision2Code',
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
        title: 'What Is Solid and What Is Still Rough',
        titleZh: '哪些已经扎实，哪些还粗糙',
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
    id: 'mat-gaussian-dynamic-ct',
    title: 'Continuous-Time Dynamic CT Reconstruction with MAT-Gaussian',
    titleZh: '用 MAT-Gaussian 做连续时间动态 CT 重建',
    excerpt:
      'When the object deforms while being scanned, no static volume can explain the projections. Our AAAI 2027 paper decouples motion from material density with a temporal Gaussian field, reaching 39.81 dB on five real dynamic scenes, 2.01 dB above the strongest prior method, with 1/19th the storage.',
    excerptZh:
      '物体在扫描中持续形变时，任何静态体都无法解释全部投影。我们的 AAAI 2027 论文用时序高斯场把运动与材料密度解耦，在五个真实动态场景上取得 39.81 dB，比最强已有方法高 2.01 dB，存储仅需 1/19。',
    date: '2026-12',
    tags: ['Dynamic CT', 'Gaussian Splatting', 'AAAI 2027'],
    readTime: '10 min',
    status: 'published',
    cover: '/uploads/blog/mat-gaussian-recon.jpg',
    sections: [
      {
        title: 'Why Dynamic CT Is Hard',
        titleZh: '动态 CT 为什么难',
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
        title: 'The MAT-Gaussian Recipe',
        titleZh: 'MAT-Gaussian 方法拆解',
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
        title: 'Results: Sharper Boundaries, Smaller Footprint',
        titleZh: '实验结果：边界更锐，体量更小',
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
        title: 'Takeaways',
        titleZh: '几点 takeaway',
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
    title: 'Beyond Gaussians: Convex Polyhedra for Sparse-View CT',
    titleZh: '超越高斯：用凸多面体做稀疏视角 CT 重建',
    excerpt:
      'Gaussians blur exactly what CT needs most: hard boundaries. Our ICME 2026 paper swaps ellipsoidal primitives for radiative 3D convex polyhedra with a physics-correct density-accumulation rasterizer, gaining 3.66 dB over R2-Gaussian while training 28× faster than SAX-NeRF.',
    excerptZh:
      '高斯模糊的恰恰是 CT 最需要的硬边界。我们的 ICME 2026 论文把椭球基元换成辐射三维凸多面体，配合符合物理的密度累积光栅器，比 R2-Gaussian 高 3.66 dB，训练比 SAX-NeRF 快 28 倍。',
    date: '2026-12',
    tags: ['Sparse-View CT', 'Convex Polyhedron', 'ICME 2026'],
    readTime: '8 min',
    status: 'published',
    cover: '/uploads/blog/polyhedron-pepper.jpg',
    sections: [
      {
        title: 'The Case Against Gaussians',
        titleZh: '高斯基元的局限',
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
        title: 'Radiative Convex Polyhedra',
        titleZh: '辐射凸多面体',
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
        title: 'Results',
        titleZh: '实验结果',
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
        title: 'Takeaways',
        titleZh: '几点 takeaway',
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
    title: 'Long-term Target Following on UAVs: The FAST Tracker (CVPRW 2016)',
    titleZh: '无人机长期目标跟随：FAST 跟踪器（CVPRW 2016）',
    excerpt:
      'Making a consumer quadrotor follow one person for minutes, not seconds. Our CVPRW 2016 work couples a frequency-domain tracker with a spatial detector, so redetection after full occlusion costs no extra classifier and no exhaustive search, and everything runs in real time onboard the drone.',
    excerptZh:
      '让消费级四旋翼跟随一个人长达数分钟而非数秒。我们的 CVPRW 2016 工作把频率域跟踪器和空间域检测器结合起来：完全遮挡后的重检测不再需要额外分类器与穷举搜索，全部在机上实时运行。',
    date: '2026-12',
    tags: ['Visual Tracking', 'UAV', 'CVPRW 2016'],
    readTime: '6 min',
    status: 'published',
    cover: '/uploads/blog/uav-tracking-cover.jpg',
    sections: [
      {
        title: 'Why Long-Term Following Is Hard',
        titleZh: '长期跟随为什么难',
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
        title: 'FAST: A Frequency Tracker That Doubles as a Detector',
        titleZh: 'FAST：会兼职当检测器的频率跟踪器',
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
        title: 'The Demo',
        titleZh: '实机演示',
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
        title: 'From Lab to Product',
        titleZh: '从实验室到产品',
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
    title: 'Point Ladder Tuning: Adapting Point Cloud Models with 0.36% of the Parameters',
    titleZh: 'Point Ladder Tuning：只调 0.36% 参数适配点云大模型',
    excerpt:
      'Pre-trained 3D backbones tokenize away exactly what makes point clouds valuable: local geometry. Our ECCV 2026 paper wraps a frozen backbone in a construct-fuse-feedback loop that rebuilds multi-resolution local features from raw points, reaching state of the art with 2.71% trainable parameters for classification, and only 0.36% on PointGPT-L.',
    excerptZh:
      '预训练三维主干做的激进 token 化，丢掉的恰恰是点云最珍贵的东西：局部几何。我们的 ECCV 2026 论文给冻结主干包上一层「构建-融合-反馈」闭环，直接从原始点重建多分辨率局部特征，分类只用 2.71% 可训练参数达到 SOTA，在 PointGPT-L 上更是只需 0.36%。',
    date: '2026-12',
    tags: ['Point Cloud', 'PEFT', 'ECCV 2026'],
    readTime: '8 min',
    status: 'published',
    cover: '/uploads/teasers/point-ladder-tuning.png',
    sections: [
      {
        title: 'What Tokenization Throws Away',
        titleZh: 'Token 化丢掉了什么',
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
        title: 'Construct, Fuse, Feedback',
        titleZh: '构建、融合、反馈',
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
        title: 'Results',
        titleZh: '实验结果',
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
        title: 'Takeaways',
        titleZh: '几点 takeaway',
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
    title: 'Cwc-DNeRF: Squeezing a Dynamic Scene into 10MB',
    titleZh: 'Cwc-DNeRF：把动态场景塞进 10MB',
    excerpt:
      'Explicit feature planes made dynamic NeRFs fast, and made them enormous. Our ICIP 2025 paper pairs a discrete wavelet transform with trainable masks to zero over 90% of space-plane parameters, then replaces space-time plane features with learnable codebooks. The result: state-of-the-art rendering quality on D-NeRF and DyNeRF within a 10MB budget, about 20 times smaller than K-Planes.',
    excerptZh:
      '显式特征平面让动态 NeRF 快了起来，也让它大得离谱。我们的 ICIP 2025 论文先用离散小波变换加可训练掩码把空间平面参数置零超 90%，再用可学习码本取代时空平面特征。结果：在 D-NeRF 与 DyNeRF 上以 10MB 预算达到 SOTA 渲染质量，比 K-Planes 小约 20 倍。',
    date: '2026-12',
    tags: ['Dynamic NeRF', 'Model Compression', 'ICIP 2025'],
    readTime: '7 min',
    status: 'published',
    cover: '/uploads/teasers/cwc-dnerf.png',
    sections: [
      {
        title: 'The Storage Problem Nobody Solved',
        titleZh: '没人认真解决的存储问题',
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
        title: 'Two Stages of Learned Sparsity',
        titleZh: '两阶段学出来的稀疏',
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
        title: 'Results',
        titleZh: '实验结果',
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
        title: 'Takeaways',
        titleZh: '几点 takeaway',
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
    title: 'Haptic Twins: Giving the Internet of Robotic Things a Sense of Touch',
    titleZh: '触觉数字孪生：给机器人物联网装上触觉',
    excerpt:
      'Vision and audio already cross between the physical and virtual worlds; touch does not. Our IEEE IoT Journal 2024 paper builds haptic gloves and their haptic twin entities, and deploys a full testbed that captures, transmits, reconstructs and renders touch, friction and virtual gravity over wireless networks, outperforming the HTC Vive Controller on hand-posture fidelity.',
    excerptZh:
      '视觉与听觉早已在物理世界与虚拟世界之间自由通行，触觉还没有。我们在 IEEE IoT Journal 2024 的论文里构建了数据手套及其触觉数字孪生体，部署了一整套在无线网络上采集、传输、重建并渲染触觉、摩擦与虚拟重力的实验系统，在手部姿态保真度上胜过 HTC Vive Controller。',
    date: '2026-12',
    tags: ['Haptic Twin', 'Telecooperation', 'IoTJ 2024'],
    readTime: '6 min',
    status: 'published',
    sections: [
      {
        title: 'Touch Is the Missing Channel',
        titleZh: '触觉是缺失的那条通道',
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
        title: 'The HTTS Testbed',
        titleZh: 'HTTS 实验系统',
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
        title: 'Why It Beats a Game Controller',
        titleZh: '为什么比游戏手柄强',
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
        title: 'Open Challenges',
        titleZh: '开放的挑战',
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
    title: 'Adaptive Differentiable Grids for Cryo-ET Reconstruction and Denoising',
    titleZh: '自适应可微网格：冷冻电子断层的重建与去噪',
    excerpt:
      'Cryo-ET images viruses and cells in their native state, and pays for it with missing wedges, sample drift and brutally low signal-to-noise. Our Bioinformatics Advances 2023 paper represents the density field as an octree of differentiable 3D grids, optimized directly from the captured projections with TV, boundary-consistency and cross-node non-local regularizers, and beats state of the art on real SARS-CoV-2, HIV-1 and yeast data with the lowest computing time.',
    excerptZh:
      '冷冻电子断层能在天然状态下观察病毒与细胞，代价是缺失楔形、样品漂移与极低信噪比。我们在 Bioinformatics Advances 2023 的论文把密度场表示为一棵可微三维网格组成的八叉树，直接从实测投影优化，配以全变分、边界一致性与跨节点非局部正则，在 SARS-CoV-2、HIV-1 与酵母真实数据上超越 SOTA，计算开销还最低。',
    date: '2026-12',
    tags: ['Cryo-ET', 'Neural Representation', 'Bioinform. Adv. 2023'],
    readTime: '9 min',
    status: 'published',
    cover: '/uploads/figures/adaptive-diff-grids-cryo-et/fig1.png',
    sections: [
      {
        title: 'Cryo-ET: Tomography at Its Most Hostile',
        titleZh: 'Cryo-ET：最恶劣条件下的断层成像',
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
        title: 'An Octree of Differentiable Grids',
        titleZh: '可微网格组成的八叉树',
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
        title: 'Results on Real Virus and Cell Data',
        titleZh: '真实病毒与细胞数据上的结果',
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
        title: 'Takeaways',
        titleZh: '几点 takeaway',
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
    title: 'NeAT: Full 3D Cone-Beam Reconstruction in 45 Minutes',
    titleZh: 'NeAT：45 分钟完成整块三维锥束重建',
    excerpt:
      'When projections get sparse or angles get narrow, FDK collapses, iterative solvers crawl, and NeRF trains for a day. Our SIGGRAPH 2022 paper combines a sparse octree of neural feature grids with a 4,801-parameter decoder, adds differentiable geometric and radiometric self-calibration, and finishes full 3D cone-beam reconstruction in about 45 minutes where NeRF needs 24 hours.',
    excerptZh:
      '投影一稀疏、角度一受限，FDK 就崩，迭代求解器就爬，NeRF 更是要训上一整天。我们的 SIGGRAPH 2022 论文把稀疏八叉树神经特征网格与一个 4,801 参数的解码器结合，加上可微的几何与光度自标定，约 45 分钟完成整块三维锥束重建，而 NeRF 需要 24 小时。',
    date: '2026-12',
    tags: ['Neural Rendering', 'CT Reconstruction', 'SIGGRAPH 2022'],
    readTime: '10 min',
    status: 'published',
    cover: '/uploads/teasers/neat2.png',
    sections: [
      {
        title: 'Tomography’s Efficiency Problem',
        titleZh: '断层成像的效率问题',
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
        title: 'Sparse Octree, Tiny Decoder',
        titleZh: '稀疏八叉树与微型解码器',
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
        title: 'Calibration as Part of Reconstruction',
        titleZh: '把标定做进重建里',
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
        title: 'Results',
        titleZh: '实验结果',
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
        title: 'Takeaways',
        titleZh: '几点 takeaway',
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
    title: 'NAScenT: An Octree Full of Tiny Networks',
    titleZh: 'NAScenT：八叉树里挂满小网络的神经渲染',
    excerpt:
      'Neural rendering got fast at inference, but training a NeRF still takes hours. Our VMV 2022 paper trains a hybrid explicit-implicit representation directly: a hierarchical octree with one small coordinate network per leaf, plus two-stage importance sampling that concentrates rays near surfaces. It reconstructs everything from UAV-captured terrain to intricate close-ups, beating NeRF, KiloNeRF and Mip-NeRF in quality and training time.',
    excerptZh:
      '神经渲染的推理速度上去了，训练一个 NeRF 却仍然要以小时计。我们的 VMV 2022 论文直接训练混合显式-隐式表征：层次化八叉树，每个叶子挂一个小型坐标网络，再用两阶段重要性采样把光线集中到表面附近。从无人机航拍地形到高复杂度近景都能重建，质量与训练时间双双胜过 NeRF、KiloNeRF 与 Mip-NeRF。',
    date: '2026-12',
    tags: ['Neural Rendering', 'Hybrid Representation', 'VMV 2022'],
    readTime: '8 min',
    status: 'published',
    cover: '/uploads/figures/neural-adaptive-scene-tracing/fig1.png',
    sections: [
      {
        title: 'Training Time Is the Real Bottleneck',
        titleZh: '训练时间才是真瓶颈',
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
        title: 'Sampling Where It Matters',
        titleZh: '把采样花在刀刃上',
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
        title: 'Results',
        titleZh: '实验结果',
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
        title: 'Takeaways',
        titleZh: '几点 takeaway',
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
    title: 'Shape and Reflectance from Hand-Held Photos, in the Wild',
    titleZh: '野外手持照片，同时重建形状与反射率',
    excerpt:
      'Most inverse rendering needs a light stage or a tripod. Our method takes uncontrolled multi-view photos from a hand-held camera, builds a virtual scene in a differentiable renderer, and jointly optimizes geometry, diffuse and specular reflectance, camera pose and environment lighting with alternating stochastic updates. Novel views come out photo-realistic, beating NeRF, COLMAP and pixelNeRF under uncontrolled lighting.',
    excerptZh:
      '大多数逆渲染离不开灯箱或三脚架。我们的方法只要手持相机的非受控多视角照片：在可微渲染器里搭一个虚拟场景，用交替且随机的更新联合优化几何、漫反射与镜面反射率、相机位姿与环境光照。新视角照片级真实，非受控光照下胜过 NeRF、COLMAP 与 pixelNeRF。',
    date: '2026-12',
    tags: ['Differentiable Rendering', 'Inverse Rendering', 'Preprint 2022'],
    readTime: '8 min',
    status: 'published',
    cover: '/uploads/figures/shape-reflectance-diff-rendering/fig1.png',
    sections: [
      {
        title: 'The Trouble with Uncontrolled Environments',
        titleZh: '非受控环境的麻烦',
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
        title: 'A Virtual Scene, Optimized Against Reality',
        titleZh: '用虚拟场景去逼近现实',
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
        title: 'Results',
        titleZh: '实验结果',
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
        title: 'Takeaways',
        titleZh: '几点 takeaway',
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
    title: 'IntraTomo: Self-supervised Learning for the Most Ill-posed CT Problems',
    titleZh: 'IntraTomo：自监督学习攻最病态的 CT 逆问题',
    excerpt:
      '45 degrees of angular range, as few as 8 views, 8× super-resolution: inverse problems this ill-posed normally demand training data that does not exist. Our ICCV 2021 paper learns everything from the object’s own projections: a coordinate network serves as a sinogram prediction prior, and local plus non-local geometric refinement polishes the result, achieving unprecedented quality on simulated and real 2D/3D CT data.',
    excerptZh:
      '45 度角度范围、少至 8 个视角、8 倍超分辨率：这么病态的逆问题，通常需要的训练数据根本不存在。我们的 ICCV 2021 论文只从物体自身的投影学习：坐标网络充当正弦图预测先验，局部加非局部几何细化收尾，在模拟与真实 2D/3D CT 数据上取得前所未有的质量。',
    date: '2026-12',
    tags: ['CT Reconstruction', 'Self-supervised Learning', 'ICCV 2021'],
    readTime: '9 min',
    status: 'published',
    cover: '/uploads/teasers/intratomo.png',
    sections: [
      {
        title: 'When the Problem Is Too Sick for Supervision',
        titleZh: '病态到没法监督学习',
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
        title: 'Two Modules, Iterated',
        titleZh: '两个模块，迭代往复',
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
        title: 'Results',
        titleZh: '实验结果',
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
        title: 'Takeaways',
        titleZh: '几点 takeaway',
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
    title: 'Removing Reflections by Tracing Polarized Light',
    titleZh: '追踪偏振光，去掉玻璃上的反射',
    excerpt:
      'Every photo shot through a window mixes two worlds, and single-image methods cannot tell them apart. Our ECCV 2020 paper replaces the ordinary sensor with a polarization camera that captures four linearly polarized photos at once, and trains a network supervised by a differentiable multi-bounce polarization model. The result: reflection removal of unprecedented quality, on real and synthetic data, with a dataset released.',
    excerptZh:
      '隔着玻璃拍的每张照片都混着两个世界，单图方法分不开它们。我们的 ECCV 2020 论文把普通传感器换成偏振相机，一次拍摄同时得到四张线偏振照片，再用可微的多反弹偏振模型监督网络。结果：真实与合成数据上前所未有的反射去除质量，并发布了数据集。',
    date: '2026-12',
    tags: ['Computational Photography', 'Polarization', 'ECCV 2020'],
    readTime: '8 min',
    status: 'published',
    cover: '/uploads/teasers/reflection-sep.png',
    sections: [
      {
        title: 'Two Worlds in One Photograph',
        titleZh: '一张照片里的两个世界',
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
        title: 'Four Polarized Photos, One Shutter Click',
        titleZh: '一次快门，四张偏振照片',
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
        title: 'Results',
        titleZh: '实验结果',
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
        title: 'Takeaways',
        titleZh: '几点 takeaway',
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
    title: 'Light Field Segmentation by Maximizing Entropy Rate on 4D Ray Graphs',
    titleZh: '在四维光线图上最大化熵率，做光场分割',
    excerpt:
      'When objects share color and texture, a single image cannot segment them apart. Our SIGGRAPH Asia 2019 paper builds a graph over all 4D light-field rays and maximizes an entropy rate that rewards depth consistency, occlusion-aware appearance and view consistency. One greedy optimization, with a ½ approximation bound, yields an entire hierarchy of segmentations, powered by a disjoint-tree data structure that scales submodular optimization to very large graphs.',
    excerptZh:
      '当物体颜色纹理相近时，单张图像根本分不开它们。我们的 SIGGRAPH Asia 2019 论文在全部四维光场光线上建图，最大化一个同时奖励深度一致、遮挡感知外观与视角一致性的熵率。一次带 ½ 近似保证的贪心优化产出完整的分割层级，背后的不相交树数据结构把次模优化扩到超大图。',
    date: '2026-12',
    tags: ['Light Field', 'Graph Optimization', 'SIGGRAPH Asia 2019'],
    readTime: '10 min',
    status: 'published',
    cover: '/uploads/teasers/ER-SA2019.png',
    sections: [
      {
        title: 'Where Single Images Give Up',
        titleZh: '单张图像认输的地方',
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
        title: 'One Graph over All Rays',
        titleZh: '把所有光线装进一张图',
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
        title: 'Results',
        titleZh: '实验结果',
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
        title: 'Takeaways',
        titleZh: '几点 takeaway',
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
    title: 'Cluster Sensing Superpixels: 60 fps Without k-means',
    titleZh: '聚类感知超像素：不用 k-means，跑出 60 fps',
    excerpt:
      'Superpixels exist to speed other algorithms up, yet generating them cost more than the savings. Our CVPRW 2016 paper senses cluster centers from pixel density instead of iterating k-means: roughly 60 fps on modest-size images, five times faster than the state of the art and twenty times faster than SLIC, with comparable standard metrics, plus a bipartite-graph microscopy segmentation application.',
    excerptZh:
      '超像素本该为上层算法提速，生成它却比省下的还贵。我们的 CVPRW 2016 论文不再迭代 k-means，而是从像素密度直接感知聚类中心：中等分辨率图像约 60 fps，比当时 SOTA 快 5 倍、比 SLIC 快 20 倍，标准指标性能相当，还配上了二部图显微图像分割应用。',
    date: '2026-12',
    tags: ['Superpixel', 'Computer Vision', 'CVPRW 2016'],
    readTime: '6 min',
    status: 'published',
    cover: '/uploads/figures/cluster-sensing-superpixel/fig1.png',
    sections: [
      {
        title: 'Superpixels Were Supposed to Speed Things Up',
        titleZh: '超像素本该是用来加速的',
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
        title: 'Density Knows Where the Centers Are',
        titleZh: '密度知道中心在哪',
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
        title: 'Results and an Application',
        titleZh: '结果与应用',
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
        title: 'Takeaways',
        titleZh: '几点 takeaway',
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
