import type { Showcase } from './types'

// 【示例·开源项目】Paper Studio — 学术论文交互式可视化工具
const showcase: Showcase = {
  id: 'paper-studio',
  category: 'opensource',
  date: '2024-06',
  title: 'Paper Studio',
  titleZh: 'Paper Studio · 论文交互式可视化工具',
  tagline: 'An open-source toolkit that turns static paper figures into interactive, shareable web visuals.',
  taglineZh: '开源工具包：把论文里的静态图变成可交互、可分享的网页可视化。',
  tags: ['TypeScript', 'React', 'Data Viz', 'Open Source'],
  cover: {
    // TODO: 替换为项目主视觉图
    type: 'image',
    src: '/uploads/showcase/placeholder-hero.svg',
    alt: 'Paper Studio interface',
    altZh: 'Paper Studio 界面',
  },
  links: [
    { label: 'GitHub', href: 'https://github.com/arthurlirui', icon: 'github' },
    { label: 'Live Demo', href: 'https://example.com', icon: 'demo' },
  ],
  sections: [
    {
      title: 'Why This Project',
      titleZh: '项目动机',
      blocks: [
        {
          type: 'paragraph',
          text: 'Paper figures encode rich data, but once published they become frozen pixels. Paper Studio lets authors attach interactive versions of their figures — pan, zoom, toggle datasets — that readers can explore directly in the browser, no installation required.',
          textZh: '论文图表承载着丰富的数据，但一经发表就变成了“死像素”。Paper Studio 让作者为图表附上可交互版本——平移、缩放、切换数据集——读者在浏览器里即可直接探索，无需安装任何东西。',
        },
        {
          type: 'bullets',
          items: [
            'Declarative JSON schema: describe a figure once, render it anywhere',
            'First-class support for plots common in graphics & vision papers',
            'One-command export of a self-contained interactive HTML',
            'Embeddable widgets for project pages and blog posts',
          ],
          itemsZh: [
            '声明式 JSON Schema：一次描述图表，处处可渲染',
            '对图形学 / 视觉论文常见图型开箱即用',
            '一条命令导出自包含的交互式 HTML',
            '可嵌入项目主页与博客的组件',
          ],
        },
      ],
    },
    {
      title: 'Key Results in Action',
      titleZh: '效果演示',
      blocks: [
        {
          type: 'video',
          media: {
            // YouTube 示例（视频 ID），替换为你的项目视频即可
            type: 'video',
            provider: 'youtube',
            src: 'dQw4w9WgXcQ',
            caption: 'Turning a SIGGRAPH paper figure into an interactive widget in under two minutes.',
            captionZh: '两分钟内把一篇 SIGGRAPH 论文的图变成可交互组件。',
          },
        },
        {
          type: 'gallery',
          images: [
            {
              type: 'image',
              src: '/uploads/showcase/placeholder-1.svg',
              alt: 'Interactive ablation chart',
              altZh: '可交互消融实验图',
            },
            {
              type: 'image',
              src: '/uploads/showcase/placeholder-2.svg',
              alt: 'Comparison viewer',
              altZh: '对比结果查看器',
            },
          ],
        },
      ],
    },
    {
      title: 'Community & Impact',
      titleZh: '社区与影响',
      blocks: [
        {
          type: 'metrics',
          items: [
            { label: 'GitHub Stars', labelEn: 'GitHub Stars', value: '1.2k', valueEn: '1.2k' },
            { label: '下载量', labelEn: 'Downloads', value: '35k+', valueEn: '35k+' },
            { label: '贡献者', labelEn: 'Contributors', value: '28', valueEn: '28' },
            { label: '使用该工具的论文', labelEn: 'Papers Using It', value: '40+', valueEn: '40+' },
          ],
        },
        {
          type: 'quote',
          text: 'We shipped the interactive figure in an afternoon. Reviewers specifically mentioned it as a plus.',
          textZh: '我们一个下午就上线了交互式图表，审稿人还专门把它列为加分项。',
        },
      ],
    },
  ],
}

export default showcase
