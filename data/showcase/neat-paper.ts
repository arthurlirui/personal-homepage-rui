import type { Showcase } from './types'

// 【示例·论文介绍】NeAT: Neural Adaptive Tomography (SIGGRAPH 2022)
// 论文类演示页：侧重研究背景、方法图示、结果对比与视频讲解。
const showcase: Showcase = {
  id: 'neat-paper',
  category: 'paper',
  date: '2022-07',
  title: 'NeAT: Neural Adaptive Tomography',
  titleZh: 'NeAT：神经自适应层析成像',
  tagline: 'Learning-based adaptive acquisition for high-quality tomographic reconstruction.',
  taglineZh: '基于学习的自适应采集，实现高质量层析重建。',
  tags: ['SIGGRAPH', 'Computational Imaging', 'Neural Networks', 'Tomography'],
  cover: {
    // TODO: 替换为论文 teaser 图，如 /uploads/teasers/neat.gif
    type: 'image',
    src: '/uploads/showcase/placeholder-hero.svg',
    alt: 'NeAT teaser figure',
    altZh: 'NeAT 论文 teaser 图',
  },
  links: [
    { label: 'Paper PDF', href: 'https://example.com', icon: 'pdf' },
    { label: 'Project Page', href: 'https://example.com', icon: 'paper' },
    { label: 'Code', href: 'https://github.com/arthurlirui', icon: 'github' },
  ],
  sections: [
    {
      title: 'Abstract',
      titleZh: '摘要',
      blocks: [
        {
          type: 'paragraph',
          text: 'Tomographic reconstruction recovers volumetric samples from projection images, but classical approaches need a large number of projections to suppress noise and artifacts. We introduce NeAT, a neural framework that jointly optimizes the acquisition pattern and the reconstruction network, achieving comparable quality with a fraction of the measurements.',
          textZh: '层析重建从投影图像中恢复体积样本，但经典方法需要大量投影才能抑制噪声与伪影。我们提出 NeAT——一个联合优化采集模式与重建网络的神经框架，用远少于以往的测量数即可达到相当的重建质量。',
        },
      ],
    },
    {
      title: 'Method',
      titleZh: '方法',
      blocks: [
        {
          type: 'paragraph',
          text: 'NeAT alternates between two stages: an acquisition policy network selects the next best projection direction, and a reconstruction network conditioned on the measured sinogram produces the current volume estimate. The two networks are trained end-to-end in simulation and fine-tuned on real scan data.',
          textZh: 'NeAT 在两个阶段间交替：采集策略网络选择下一个最优投影方向，以当前测量为条件的重建网络输出体积估计。两个网络在仿真中端到端训练，并在真实扫描数据上微调。',
        },
        {
          type: 'image',
          media: {
            // TODO: 替换为方法概览图
            type: 'image',
            src: '/uploads/showcase/placeholder-arch.svg',
            alt: 'NeAT method overview',
            altZh: 'NeAT 方法概览图',
            caption: 'Overview of the adaptive acquisition-reconstruction loop.',
            captionZh: '自适应「采集-重建」闭环概览。',
          },
        },
      ],
    },
    {
      title: 'Results & Comparison',
      titleZh: '结果与对比',
      blocks: [
        {
          type: 'video',
          media: {
            // B站示例视频（BV 号），替换为论文讲解视频即可
            type: 'video',
            provider: 'bilibili',
            src: 'BV1GJ411x7h7',
            caption: 'Five-minute paper walkthrough presented at SIGGRAPH.',
            captionZh: 'SIGGRAPH 现场五分钟论文讲解。',
          },
        },
        {
          type: 'gallery',
          images: [
            {
              type: 'image',
              src: '/uploads/showcase/placeholder-1.svg',
              alt: 'Reconstruction comparison, 32 projections',
              altZh: '32 投影下的重建对比',
            },
            {
              type: 'image',
              src: '/uploads/showcase/placeholder-2.svg',
              alt: 'Reconstruction comparison, 64 projections',
              altZh: '64 投影下的重建对比',
            },
          ],
        },
        {
          type: 'metrics',
          items: [
            { label: '投影数减少', labelEn: 'Fewer Projections', value: '75%', valueEn: '75%' },
            { label: '重建误差', labelEn: 'Reconstruction Error', value: '-38%', valueEn: '-38%' },
            { label: '单次重建耗时', labelEn: 'Reconstruction Time', value: '0.9 s', valueEn: '0.9 s' },
          ],
        },
        {
          type: 'quote',
          text: 'The adaptive acquisition idea is clean, and the results on real μCT data are convincing.',
          textZh: '自适应采集的想法非常干净利落，在真实 μCT 数据上的结果也很有说服力。',
        },
      ],
    },
  ],
}

export default showcase
