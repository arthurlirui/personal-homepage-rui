import type { Showcase } from './types'

// 【开源项目】AIforEducation — 教育 + AI 生成 monorepo
const showcase: Showcase = {
  id: 'ai-for-education',
  category: 'opensource',
  date: '2026-11',
  title: 'AIforEducation',
  titleZh: 'AIforEducation · 教育 AI 生成工具集',
  tagline: 'A monorepo of seven independent education × AI projects — from dot-art generation and oil-painting revival to 3D painting immersion, history sandboxes and a painting gesture coach.',
  taglineZh: '七个独立子项目组成的「教育 + AI 生成」monorepo——波点艺术、油画动态化、名画三维沉浸、历史沙盘推演到绘画手势教练。',
  tags: ['AIGC', 'Education', 'Three.js', 'FastAPI', 'Vue 3'],
  cover: {
    type: 'image',
    src: '/uploads/showcase/aife-cover.jpg',
    alt: 'ArtRealm3D — immersive 3D painting tour',
    altZh: '艺境 ArtRealm3D · 名画三维沉浸导览',
    caption: 'ArtRealm3D: a classical painting deconstructed into layered 3D scenes with chapter-based camera tours.',
    captionZh: '艺境：名画解构为多层三维画层，章节式镜头导览。',
  },
  links: [
    { label: 'GitHub', href: 'https://github.com/arthurlirui/AIforEducation', icon: 'github' },
  ],
  sections: [
    {
      title: 'Seven Projects, One Mission',
      titleZh: '七个项目，一个使命',
      blocks: [
        {
          type: 'paragraph',
          text: 'AIforEducation turns generative AI into teaching tools for art and history classrooms. Each sub-project is independently installable and runnable, while a shared asset library (18 high-resolution classical paintings, model weights, IJCAI paper LaTeX) keeps them consistent.',
          textZh: 'AIforEducation 把生成式 AI 变成艺术与历史课堂的教学工具。每个子项目均可独立安装运行，共享素材库（18 张经典油画高清扫描、模型权重、IJCAI 论文 LaTeX）保证风格一致。',
        },
        {
          type: 'bullets',
          items: [
            'DotArtKit — 8 schools of dot art (pointillism, Ben-Day, op-art, phyllotaxis, Kusama…) with a desktop editor GUI',
            'OilPaintingStudio — LLM scripts → oil-painting keyframes → I2V shorts; single painting → YOLO segmentation + 3DGS → animated video',
            'ArtRealm3D — paintings deconstructed into multi-layer 3D scenes, procedural rendering, chapter tours and a quiz loop',
            'HistorySandbox — 4 scenarios × 6 acts of 3D historical sand-table rehearsal with an AI narrator and world-model interaction',
            'TechLearnStudio — docs/lecture notes → interactive web-slide learning platform (Python/Rust/Go/TS and signal/LLM courses)',
            'GestureCoach — MediaPipe hand tracking + improved DTW diagnosis + rule/LLM dual-channel feedback, with a Krita plugin',
          ],
          itemsZh: [
            'DotArtKit — 8 种流派波点艺术（点彩/Ben-Day/欧普/叶序/草间弥生…），含桌面波点编辑器 GUI',
            'OilPaintingStudio — LLM 剧本 → 油画关键帧 → I2V 短片；单画 → YOLO 分割 + 3DGS → 动态视频',
            'ArtRealm3D 艺境 — 名画解构为多层三维画层，程序化渲染零图片依赖，章节导览 + 测验闭环',
            'HistorySandbox 读史 — 4 剧本 × 6 幕历史三维沙盘推演，AI 讲解员 + 世界模型交互推演',
            'TechLearnStudio — 文档/讲义 → 可交互网页 PPT 学习平台（Python/Rust/Go/TS 与信号/大模型专业课）',
            'GestureCoach — MediaPipe 手部跟踪 + 改进 DTW 诊断 + 规则/LLM 双通道反馈，附 Krita 插件',
          ],
        },
      ],
    },
    {
      title: 'In the Classroom',
      titleZh: '课堂实拍',
      blocks: [
        {
          type: 'gallery',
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
              caption: 'A DotArtKit output — learnable dot mappings.',
              captionZh: 'DotArtKit 生成结果——可学习波点映射。',
            },
          ],
        },
        {
          type: 'image',
          media: {
            type: 'image',
            src: '/uploads/showcase/aife-pattern.jpg',
            alt: 'AIforChinesePatterns — Baoxiang flower pattern',
            altZh: 'AIforChinesePatterns · 宝相花纹',
            caption: 'From the sibling AIforChinesePatterns collection: a classic 宝相花纹 (treasured-flower) motif.',
            captionZh: '姊妹项目 AIforChinesePatterns 素材：经典宝相花纹。',
          },
        },
        {
          type: 'metrics',
          items: [
            { label: '子项目', labelEn: 'Sub-projects', value: '7 个', valueEn: '7' },
            { label: '共享名画素材', labelEn: 'Shared Paintings', value: '18 张', valueEn: '18' },
            { label: '近三月提交', labelEn: 'Commits (3 mo)', value: '31', valueEn: '31' },
            { label: '论文资产', labelEn: 'Paper Assets', value: 'IJCAI LaTeX', valueEn: 'IJCAI LaTeX' },
          ],
        },
      ],
    },
  ],
}

export default showcase
