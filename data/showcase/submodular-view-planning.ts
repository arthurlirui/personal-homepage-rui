import type { Showcase } from './types'

// 【论文介绍】Camera Trajectory Optimization — Submodular View Planning
const showcase: Showcase = {
  id: 'submodular-view-planning',
  category: 'paper',
  kind: "technical-report",
  abstract: "Active 3D reconstruction requires a moving camera to select trajectories that jointly maximize scene coverage and reconstruction fidelity while minimizing travel distance. This report presents a submodular trajectory planning framework: sample kinematically feasible motion primitives, assemble them into a library of executable 3D roaming trajectories, and greedily maximize a submodular coverage-and-confidence objective with a 1 - 1/e approximation guarantee.",
  abstractZh: "主动三维重建要求移动相机在最小化行进距离的同时，联合最大化场景覆盖与重建保真度。本报告提出次模轨迹规划框架：采样运动学可行的运动基元，组装为可执行的三维漫游轨迹库，并通过贪心最大化次模覆盖与置信度目标选出近似最优轨迹，具有 1 - 1/e 近似保证。",
  keywords: ["Camera Trajectory Optimization","Submodular Maximization","Active View Planning","Reconstruction Confidence","Multi-UAV Planning"],
  researchDirections: ["computational-imaging","inside-out-reconstruction","robotics"],
  date: '2026-11',
  title: 'Submodular View Planning for Active Camera Trajectory Optimization',
  titleZh: '主动相机轨迹优化的次模视角规划',
  tagline: 'Planning camera trajectories that maximize coverage and reconstruction quality under movement or energy budgets, with (1−1/e) greedy guarantees.',
  taglineZh: '在运动或能量预算下最大化覆盖与重建质量的相机轨迹规划，具备 (1−1/e) 贪心近似保证。',
  tags: ['CVPR 2027', 'IROS 2027', 'Submodular', '3DGS', 'View Planning'],
  cover: {
    type: 'image',
    src: '/uploads/showcase/cto-cover.png',
    alt: 'Interactive trajectory planning GUI',
    altZh: '交互式轨迹规划 GUI',
    caption: 'The interactive trajectory-planning GUI: viewpoints, planned path and live coverage estimate.',
    captionZh: '交互式轨迹规划 GUI：视点、规划路径与实时覆盖估计。',
  },
  links: [
    {
      label: 'Paper PDF',
      href: '/uploads/papers/camera-trajectory-optimization.pdf',
      icon: 'pdf',
    },
    {
      label: 'GitHub',
      href: 'https://github.com/arthurlirui/camera-trajectory-optimization',
      icon: 'github',
    },
    {
      label: 'Camera Systems Collection',
      href: '/showcase/camera-systems',
      icon: 'paper',
    },
  ],
  sections: [
    {
      title: 'Research Idea',
      titleZh: '研究思路',
      blocks: [
        {
          type: 'paragraph',
          text: 'How should a camera move through an unknown 3D environment to see as much as possible, as well as possible, within a movement or energy budget? We model coverage and reconstruction quality as monotone submodular functions over viewpoints and plan trajectories with a saturation + efficiency-ratio greedy that keeps the classical (1−1/e) approximation guarantee. The planner runs on pre-trained 3D Gaussian Splatting maps as well as on classic NeRF-style benchmarks.',
          textZh: '相机该如何在未知三维环境中运动，才能在运动或能量预算内「看得又多又好」？我们把覆盖与重建质量建模为视点上的单调次模函数，用「饱和 + 效率比」贪心规划轨迹，保留经典的 (1−1/e) 近似保证：既能在预训练 3DGS 地图上运行，也适配经典 NeRF 基准。',
        },
        {
          type: 'bullets',
          items: [
            'Receding-horizon greedy NBV with an exploration term, on a YOLO26-Depth backend (CVPR 2027 main draft, 26 pp)',
            'Communication-coupled CC-Greedy for energy-aware multi-UAV 3D search, with map exchange as the only coordination (IROS 2027, real results)',
            'Energy-aware ground-vehicle planning with speed-annotated viewpoints and a speed DP (IROS 2027, pre-registered protocol)',
            'A unified 15-method comparison framework: 3 classical + 10 learning-based surrogates + 2 variants of ours, over 23 scenes',
          ],
          itemsZh: [
            '滚动时域贪心 NBV + 探索项，YOLO26-Depth 后端（CVPR 2027 主稿，26 页）',
            '通信耦合 CC-Greedy：能量感知多无人机三维搜索，仅以地图交换作为协同（IROS 2027，含真实结果）',
            '能量感知地面车辆规划：速度标注视点 + 速度动态规划（IROS 2027，预注册协议）',
            '统一 15 方法对比框架：3 经典 + 10 学习代理 + 2 个本方法变体，覆盖 23 个场景',
          ],
        },
      ],
    },
    {
      title: 'Results',
      titleZh: '实验结果',
      blocks: [
        {
          type: 'image',
          media: {
            type: 'image',
            src: '/uploads/showcase/cto-15methods.jpg',
            alt: 'Coverage vs budget across 15 methods',
            altZh: '15 种方法的覆盖-预算对比曲线',
            caption: 'Coverage vs budget, all 15 methods on the unified benchmark.',
            captionZh: '统一基准下 15 种方法的覆盖-预算对比。',
          },
        },
        {
          type: 'gallery',
          images: [
            {
              type: 'image',
              src: '/uploads/showcase/cto-coverage.jpg',
              alt: 'Coverage curves across scenes',
              altZh: '各场景覆盖曲线',
              caption: 'Coverage curves across benchmark scenes.',
              captionZh: '基准场景上的覆盖增长曲线。',
            },
            {
              type: 'image',
              src: '/uploads/showcase/cto-budget.jpg',
              alt: 'Budget-quality tradeoff',
              altZh: '预算-质量权衡',
              caption: 'The budget-reconstruction-quality tradeoff.',
              captionZh: '预算与重建质量的权衡关系。',
            },
          ],
        },
        {
          type: 'metrics',
          items: [
            { label: '在投论文', labelEn: 'Papers Hosted', value: '4 篇', valueEn: '4' },
            { label: '对比方法', labelEn: 'Baselines', value: '15 种', valueEn: '15' },
            { label: '评测场景', labelEn: 'Eval Scenes', value: '23 个', valueEn: '23' },
            { label: '近似保证', labelEn: 'Guarantee', value: '1−1/e', valueEn: '1−1/e' },
          ],
        },
      ],
    },
  ],
}

export default showcase
