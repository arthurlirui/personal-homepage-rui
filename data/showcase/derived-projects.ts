import type { Showcase, ShowcaseLink, ShowcaseSection } from './types'
import { projects } from '../projects'

// 为缺少独立 Showcase 页面的研究项目自动构建项目页（如 neural-3d-reconstruction、xgboost-geo）。

interface ResearchProjectConfig {
  keywords: string[]
  researchDirections: string[]
  cover: string
  coverCaption?: string
  coverCaptionZh?: string
  abstractZh?: string
}

const RESEARCH_PROJECT_CONFIG: Record<string, ResearchProjectConfig> = {
  'neural-3d-reconstruction': {
    keywords: [
      'Neural Rendering',
      'Differentiable Rendering',
      'Photorealistic 3D Reconstruction',
      'Novel View Synthesis',
      'Large-Scale Reconstruction',
    ],
    researchDirections: ['inside-out-reconstruction'],
    cover: '/uploads/showcase/neural-3d-reconstruction/cover.svg',
    coverCaption: 'Neural and differentiable rendering toolkit for large-scale 3D reconstruction.',
    coverCaptionZh: '面向大规模三维重建的神经与可微渲染工具链示意。',
    abstractZh:
      '面向高质量照片级真实三维重建与新视角合成的神经与可微渲染工具链，关注大规模高分辨率场景的计算效率与可扩展性，支持高效三维重建、城市场景重建以及三维本征分解与编辑。',
  },
  'xgboost-geo': {
    keywords: [
      'XGBoost',
      'Geospatial Prediction',
      'Machine Learning',
      'Competition Solution',
    ],
    researchDirections: [],
    cover: '/uploads/showcase/xgboost-geo/cover.svg',
    coverCaption: 'XGBoost pipeline for geospatial data prediction.',
    coverCaptionZh: '基于 XGBoost 的地理空间数据预测管线示意。',
    abstractZh:
      '第七届 KAUST-NVIDIA Workshop AI 竞赛的获奖方案与项目代码，使用 XGBoost 完成地理空间数据预测，取得竞赛排行榜第一名。',
  },
}

function buildResearchProjectShowcase(projectId: string): Showcase {
  const project = projects.find((p) => p.id === projectId)
  const cfg = RESEARCH_PROJECT_CONFIG[projectId]
  if (!project || !cfg) {
    throw new Error(`Missing research project showcase config for ${projectId}`)
  }

  const sections: ShowcaseSection[] = []
  if (project.highlights && project.highlights.length > 0) {
    sections.push({
      title: 'Project Highlights',
      titleZh: '项目亮点',
      blocks: [
        {
          type: 'bullets',
          items: project.highlights,
          itemsZh: project.highlights,
        },
      ],
    })
  }
  sections.push({
    title: 'Technical Scope',
    titleZh: '技术范围',
    blocks: [
      {
        type: 'paragraph',
        text: project.description,
        textZh: cfg.abstractZh ?? project.description,
      },
    ],
  })

  const links: ShowcaseLink[] = []
  if (project.externalUrl) {
    links.push({
      label: project.id === 'xgboost-geo' ? 'GitHub Repository' : 'External Link',
      href: project.externalUrl,
      icon: project.id === 'xgboost-geo' ? 'github' : 'external',
    })
  }

  return {
    id: project.id,
    category: 'engineering',
    kind: 'research-project',
    date: project.date,
    title: project.title,
    titleZh: project.title,
    tagline: project.summary,
    taglineZh: cfg.abstractZh ?? project.summary,
    abstract: project.description,
    abstractZh: cfg.abstractZh,
    keywords: cfg.keywords,
    researchDirections: cfg.researchDirections,
    cover: {
      type: 'image',
      src: cfg.cover,
      alt: cfg.coverCaption ?? project.title,
      altZh: cfg.coverCaptionZh ?? cfg.coverCaption ?? project.title,
      caption: cfg.coverCaption,
      captionZh: cfg.coverCaptionZh,
    },
    links,
    sections,
  }
}

export const derivedResearchProjectShowcases: Showcase[] = Object.keys(
  RESEARCH_PROJECT_CONFIG
).map(buildResearchProjectShowcase)
