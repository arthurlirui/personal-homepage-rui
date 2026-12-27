import type { Showcase, ShowcaseLink, ShowcaseMedia, ShowcaseSection } from './types'
import { startups } from '../startups'

// 为缺少独立 Showcase 页面的初创项目自动构建统一项目页。
// 页面内容复用 Startup 的简介、亮点、功能、指标与技术栈；需要定制封面或关键词时在配置中补充。

interface StartupProjectConfig {
  keywords: string[]
  researchDirections: string[]
  cover: string
  coverCaption?: string
  coverCaptionZh?: string
  titleZh?: string
  gallery?: ShowcaseMedia[]
}

const STARTUP_PROJECT_CONFIG: Record<string, StartupProjectConfig> = {
  sigtrading: {
    keywords: [
      'Real-Time Trading Systems',
      'Deep Learning',
      'Crypto Exchange Integration',
      '3D NFT',
      'Multi-View Reconstruction',
    ],
    researchDirections: ['inside-out-reconstruction', 'computational-imaging'],
    cover: '/uploads/showcase/sigtrading/cover.svg',
    coverCaption: 'Real-time AI trading and real-scene 3D NFT generation.',
    coverCaptionZh: '实时 AI 交易与真实场景三维 NFT 生成。',
    titleZh: 'SigTrading',
  },
  'quant-trading': {
    keywords: [
      'Multiprocessing',
      'Zero-Copy Ring Buffer',
      'LLM Market Regime Prediction',
      'Event-Driven Backtesting',
      'Walk-Forward Optimization',
    ],
    researchDirections: [],
    cover: '/uploads/showcase/quant-trading/cover.svg',
    coverCaption: 'Multi-strategy, multi-core, LLM-augmented quantitative trading engine.',
    coverCaptionZh: '多策略、多核、LLM 增强的量化交易引擎。',
    titleZh: 'Quant Trading System · 量化交易系统',
  },
  'gesture-coach': {
    keywords: [
      'Hand Gesture Recognition',
      'Process-Oriented Assessment',
      'Improved DTW',
      'ST-GCN',
      'Real-Time Coaching',
    ],
    researchDirections: [],
    cover: '/uploads/showcase/aife/demo-gesturecoach.png',
    coverCaption: 'GestureCoach: real-time painting process assessment and feedback.',
    coverCaptionZh: 'GestureCoach：实时绘画过程评估与反馈。',
    titleZh: 'GestureCoach · 绘画手势教练',
    gallery: [
      {
        type: 'image',
        src: '/uploads/showcase/aife-gesture.jpg',
        alt: 'GestureCoach oil-painting stroke demo',
        altZh: '绘画手势教练笔触演示',
        caption: 'GestureCoach diagnosing oil-painting brush strokes.',
        captionZh: '手势教练对油画笔触的诊断演示。',
      },
    ],
  },
  capmake: {
    keywords: [
      'Blockchain Digital Art',
      'Real-Scene Data',
      '3D NFT',
      'Computational Photography',
      'Web3',
    ],
    researchDirections: ['computational-imaging', 'inside-out-reconstruction'],
    cover: '/uploads/showcase/capmake/cover.svg',
    coverCaption: 'Digital art on blockchain from real-scene multiview capture.',
    coverCaptionZh: '基于真实场景多视角采集的链上数字艺术。',
    titleZh: 'Capmake',
  },
  'story-studio': {
    keywords: [
      'Large Language Models',
      'Narrative Generation',
      'Visual Storyboards',
      'Interactive Storytelling',
    ],
    researchDirections: [],
    cover: '/uploads/showcase/story-studio/cover.svg',
    coverCaption: 'LLM-assisted narrative and interactive storytelling platform.',
    coverCaptionZh: 'LLM 辅助的叙事与交互式故事创作平台。',
    titleZh: 'Story Studio · AI 故事创作',
  },
  'cosmic-studio': {
    keywords: [
      'Diffusion Models',
      'Manga Generation',
      'Character Consistency',
      'Panel Layout',
    ],
    researchDirections: [],
    cover: '/uploads/showcase/cosmic-studio/cover.svg',
    coverCaption: 'AI-powered manga and comic generation platform.',
    coverCaptionZh: 'AI 驱动的漫画生成平台。',
    titleZh: 'Cosmic Studio · AI 漫画生成',
  },
  'aigc-studio': {
    keywords: [
      'AIGC',
      'Diffusion Models',
      'Neural Rendering',
      '3D Asset Generation',
      'Video Synthesis',
    ],
    researchDirections: ['inside-out-reconstruction'],
    cover: '/uploads/showcase/aigc-studio/cover.svg',
    coverCaption: 'Umbrella platform for AI-generated image, 3D, video, and narrative content.',
    coverCaptionZh: '覆盖图像、三维、视频与叙事生成的多模态 AIGC 总平台。',
    titleZh: 'AIGC Studio · AI 生成内容平台',
    gallery: [
      {
        type: 'image',
        src: '/uploads/showcase/paper-studio/cover.svg',
        alt: 'Paper Studio, one of the AIGC Studio sub-studios',
        altZh: 'AIGC Studio 子工作室之一的 Paper Studio',
        caption: 'Paper Studio, one of the three sub-studios under AIGC Studio.',
        captionZh: 'Paper Studio，AIGC Studio 旗下三个子工作室之一。',
      },
    ],
  },
}

function buildStartupShowcase(startupId: string): Showcase {
  const startup = startups.find((s) => s.id === startupId)
  const cfg = STARTUP_PROJECT_CONFIG[startupId]
  if (!startup || !cfg) {
    throw new Error(`Missing startup showcase config for ${startupId}`)
  }

  const sections: ShowcaseSection[] = []

  if (startup.highlights.length > 0) {
    sections.push({
      title: 'Highlights',
      titleZh: '核心亮点',
      blocks: [
        {
          type: 'bullets',
          items: startup.highlights,
          itemsZh: startup.highlightsZh,
        },
      ],
    })
  }

  if (startup.features.length > 0) {
    sections.push({
      title: 'Core Features',
      titleZh: '核心功能',
      blocks: [
        {
          type: 'bullets',
          items: startup.features.map((f) => `${f.title}: ${f.desc}`),
          itemsZh: startup.featuresZh.map((f) => `${f.title}：${f.desc}`),
        },
      ],
    })
  }

  if (startup.metrics && startup.metrics.length > 0) {
    sections.push({
      title: 'At a Glance',
      titleZh: '项目概况',
      blocks: [{ type: 'metrics', items: startup.metrics }],
    })
  }

  if (startup.techStack.length > 0) {
    sections.push({
      title: 'Technology Stack',
      titleZh: '技术栈',
      blocks: [
        {
          type: 'paragraph',
          text: startup.techStack.join(', '),
          textZh: startup.techStack.join('、'),
        },
      ],
    })
  }

  if (cfg.gallery && cfg.gallery.length > 0) {
    sections.push({
      title: 'Gallery',
      titleZh: '项目图集',
      blocks: [{ type: 'gallery', cols: 2, images: cfg.gallery }],
    })
  }

  const links: ShowcaseLink[] = []
  if (startup.website) {
    links.push({ label: 'Website', href: startup.website, icon: 'demo' })
  }
  if (startup.readmePath) {
    links.push({ label: 'README', href: `/projects/${startup.id}`, icon: 'paper' })
  }

  const cover: ShowcaseMedia = {
    type: 'image',
    src: cfg.cover,
    alt: cfg.coverCaption ?? startup.name,
    altZh: cfg.coverCaptionZh ?? cfg.coverCaption ?? startup.name,
    caption: cfg.coverCaption,
    captionZh: cfg.coverCaptionZh,
  }

  return {
    id: startup.id,
    category: 'engineering',
    kind: 'startup',
    date: startup.founded,
    title: startup.name,
    titleZh: cfg.titleZh ?? startup.name,
    tagline: startup.tagline,
    taglineZh: startup.taglineZh,
    abstract: startup.description,
    abstractZh: startup.descriptionZh,
    keywords: cfg.keywords,
    researchDirections: cfg.researchDirections,
    cover,
    links,
    sections,
  }
}

export const derivedStartupShowcases: Showcase[] = Object.keys(STARTUP_PROJECT_CONFIG).map(
  buildStartupShowcase
)
