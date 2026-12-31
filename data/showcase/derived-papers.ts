import type { Showcase, ShowcaseBlock, ShowcaseLink, ShowcaseMedia, ShowcaseSection } from './types'
import { publications } from '../publications'
import type { Publication } from '../publications/types'
import { blogPosts } from '../blog'
import type { BlogPost } from '../blog'

// 为缺少独立 Showcase 页面的论文自动构建统一项目页。
// 页面正文复用对应博文的双语章节与配图，并补充论文核心结果图与统一外链。
// 需要定制封面、关键词或研究方向时，在 PAPER_PROJECT_CONFIG 中补充配置。

interface PaperProjectConfig {
  keywords: string[]
  researchDirections: string[]
  cover: string
  coverCaption?: string
  coverCaptionZh?: string
  abstractZh?: string
  // 项目页中不展示的图片路径（封面、博文配图与 Key Results 图库均会过滤）
  excludeImages?: string[]
}

const PAPER_PROJECT_CONFIG: Record<string, PaperProjectConfig> = {
  'cwc-dnerf': {
    keywords: [
      'Dynamic NeRF',
      'Discrete Wavelet Transform',
      'Learnable Codebooks',
      'Compact Neural Representation',
      'Novel View Synthesis',
    ],
    researchDirections: ['inside-out-reconstruction'],
    cover: '/uploads/teasers/cwc-dnerf.png',
  },
  'haptic-twin-telecooperation': {
    keywords: [
      'Haptic Twin',
      'Teleoperation',
      'Internet of Robotic Things',
      'Multimodal Haptic Feedback',
      'Force Feedback',
    ],
    researchDirections: ['robotics'],
    cover: '/uploads/showcase/haptic-twin/cover.svg',
    coverCaption: 'Haptic-twin telecooperation over the Internet of Robotic Things.',
    coverCaptionZh: '机器人物联网上的触觉孪生远程协作示意。',
    abstractZh:
      '本文面向机器人物联网（IoRT）提出触觉孪生的实现方案并分析开放挑战：为远端机器人维护一个力与运动状态同步的数字对应体，以支撑沉浸式远程协作，并讨论时延、保真度与系统集成等问题。',
  },
  'adaptive-diff-grids-cryo-et': {
    keywords: [
      'Cryo-Electron Tomography',
      'Adaptive Differentiable Grids',
      'Joint Reconstruction and Denoising',
      'Missing-Wedge Reconstruction',
      '3D Regularization',
    ],
    researchDirections: ['inside-out-reconstruction', 'computational-imaging'],
    cover: '/uploads/figures/adaptive-diff-grids-cryo-et/fig1.png',
  },
  'neural-adaptive-scene-tracing': {
    keywords: [
      'Dynamic Scene Reconstruction',
      'Neural Adaptive Sampling',
      'Sparse Octree',
      'Differentiable Volume Rendering',
      'Temporal Representation',
    ],
    researchDirections: ['inside-out-reconstruction'],
    cover: '/uploads/figures/neural-adaptive-scene-tracing/fig2.png',
    excludeImages: ['/uploads/figures/neural-adaptive-scene-tracing/fig1.png'],
  },
  'shape-reflectance-diff-rendering': {
    keywords: [
      'Inverse Rendering',
      'Shape and Reflectance Reconstruction',
      'Differentiable Rendering',
      'Novel View Synthesis',
      'Uncontrolled Capture',
    ],
    researchDirections: ['inside-out-reconstruction'],
    cover: '/uploads/figures/shape-reflectance-diff-rendering/fig1.png',
  },
  intratomo: {
    keywords: [
      'Self-Supervised Tomography',
      'Limited-Angle CT',
      'Sparse-View CT',
      'Super-Resolution CT',
      'Sinogram Prediction',
    ],
    researchDirections: ['inside-out-reconstruction', 'computational-imaging'],
    cover: '/uploads/teasers/intratomo.png',
  },
  'reflection-separation': {
    keywords: [
      'Polarization Imaging',
      'Reflection Separation',
      'Multi-Bounce Polarization Tracing',
      'Computational Photography',
      'Image Formation',
    ],
    researchDirections: ['computational-imaging'],
    cover: '/uploads/teasers/reflection-sep.png',
  },
  'light-field-segmentation': {
    keywords: [
      'Light Field Segmentation',
      'Entropy-Rate Maximization',
      '4D Ray Graphs',
      'Submodular Optimization',
      'View-Invariant Segmentation',
    ],
    researchDirections: ['computational-imaging'],
    cover: '/uploads/teasers/ER-SA2019.png',
  },
  'cluster-sensing-superpixel': {
    keywords: [
      'Superpixel Segmentation',
      'Cluster Sensing',
      'Bipartite Graph Segmentation',
      'Low-Level Vision',
      'Microscopy Image Segmentation',
    ],
    researchDirections: ['computational-imaging'],
    cover: '/uploads/figures/cluster-sensing-superpixel/fig1.png',
  },
}

function firstSentence(text: string): string {
  const en = text.match(/[^.!?]+[.!?]/)
  return (en ? en[0] : text).trim()
}

function fallbackTaglineZh(pub: Publication, blog?: BlogPost): string {
  const source = blog?.excerptZh || pub.abstractZh || pub.abstract || pub.title
  const zh = source.match(/[^。！？]+[。！？]/)
  return (zh ? zh[0] : source).trim()
}

function buildPaperShowcase(pubId: string): Showcase {
  const pub = publications.find((p) => p.id === pubId)
  const cfg = PAPER_PROJECT_CONFIG[pubId]
  if (!pub || !cfg) {
    throw new Error(`Missing paper showcase config for ${pubId}`)
  }
  const blog = blogPosts.find((b) => b.id === pub.blogId)

  const excludeImages = new Set(cfg.excludeImages ?? [])
  const sections: ShowcaseSection[] = []
  if (blog?.sections && blog.sections.length > 0) {
    for (const section of blog.sections) {
      const blocks = section.blocks.flatMap((block): ShowcaseBlock[] => {
        if (block.type === 'image') {
          return excludeImages.has(block.media.src) ? [] : [block]
        }
        if (block.type === 'gallery') {
          const images = block.images.filter((img) => !excludeImages.has(img.src))
          return images.length > 0 ? [{ ...block, images }] : []
        }
        return [block]
      })
      if (blocks.length > 0) sections.push({ ...section, blocks })
    }
  }

  const figures = (pub.figures ?? []).filter((f) => !excludeImages.has(f.src))
  if (figures.length > 0) {
    sections.push({
      title: 'Key Results',
      titleZh: '主要结果',
      blocks: [
        {
          type: 'gallery',
          cols: 2,
          images: figures.map((f) => ({
            type: 'image',
            src: f.src,
            alt: f.caption ?? pub.title,
            altZh: f.captionZh ?? f.caption ?? pub.title,
            caption: f.caption,
            captionZh: f.captionZh,
          })),
        },
      ],
    })
  }

  if (sections.length === 0 && pub.highlights && pub.highlights.length > 0) {
    sections.push({
      title: 'Key Contributions',
      titleZh: '核心贡献',
      blocks: [
        {
          type: 'bullets',
          items: pub.highlights,
          itemsZh: pub.highlightsZh ?? pub.highlights,
        },
      ],
    })
  }

  if (pub.demoVideo) {
    sections.push({
      title: 'Demo Video',
      titleZh: '演示视频',
      blocks: [
        {
          type: 'video',
          media: {
            type: 'video',
            provider: 'local',
            src: pub.demoVideo.src,
            poster: pub.demoVideo.poster,
            caption: pub.demoVideo.caption,
            captionZh: pub.demoVideo.captionZh,
          },
        },
      ],
    })
  }

  const links: ShowcaseLink[] = [
    { label: 'Publication Page', href: `/publications/${pub.id}`, icon: 'paper' },
  ]
  if (pub.pdf) links.push({ label: 'Paper PDF', href: pub.pdf, icon: 'pdf' })
  if (pub.code) links.push({ label: 'Code', href: pub.code, icon: 'github' })
  if (pub.dataset) links.push({ label: 'Dataset', href: pub.dataset, icon: 'dataset' })
  if (pub.doi) links.push({ label: 'DOI', href: pub.doi, icon: 'external' })
  if (blog) links.push({ label: 'Blog Post', href: `/blog/${blog.id}`, icon: 'external' })

  const cover: ShowcaseMedia = {
    type: 'image',
    src: cfg.cover,
    alt: cfg.coverCaption ?? pub.title,
    altZh: cfg.coverCaptionZh ?? cfg.coverCaption ?? pub.title,
    caption: cfg.coverCaption,
    captionZh: cfg.coverCaptionZh,
  }

  return {
    id: pub.id,
    category: 'paper',
    kind: 'paper',
    date: blog?.date ?? `${pub.year}-01`,
    title: pub.title,
    titleZh: blog?.titleZh ?? pub.title,
    tagline: blog?.excerpt ? firstSentence(blog.excerpt) : firstSentence(pub.abstract ?? pub.title),
    taglineZh: fallbackTaglineZh(pub, blog),
    abstract: pub.abstract,
    abstractZh: cfg.abstractZh ?? pub.abstractZh,
    keywords: cfg.keywords,
    researchDirections: cfg.researchDirections,
    cover,
    links,
    sections,
  }
}

export const derivedPaperShowcases: Showcase[] = Object.keys(PAPER_PROJECT_CONFIG).map(buildPaperShowcase)
