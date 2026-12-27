import type { Showcase } from './types'

// 【工程项目】RTGaussianPC — 实时高斯点云 / 相机阵列三维重建
const showcase: Showcase = {
  id: 'rtgaussian-pc',
  category: 'engineering',
  kind: "research-project",
  abstract: "A camera-array 3D reconstruction research platform built on 3D Gaussian Splatting, covering calibration, feed-forward reconstruction, an extensive point-cloud toolchain, and event-driven dynamic splatting.",
  abstractZh: "基于 3D Gaussian Splatting 的相机阵列三维重建研究平台，覆盖相机阵列标定、前馈式重建、点云工具链以及事件相机驱动的动态高斯泼溅。",
  keywords: ["3D Gaussian Splatting","Camera Array","Event-Driven Reconstruction","Point Cloud Processing","Real-Time Rendering"],
  researchDirections: ["inside-out-reconstruction","computational-imaging"],
  date: '2026-11',
  title: 'RTGaussianPC: Real-Time Gaussian Point Cloud',
  titleZh: 'RTGaussianPC · 实时高斯点云重建',
  tagline: 'A camera-array 3D reconstruction research platform built on 3D Gaussian Splatting, covering calibration, feed-forward reconstruction, and event-driven dynamic splatting.',
  taglineZh: '基于 3D Gaussian Splatting 的相机阵列三维重建研究平台，覆盖标定、前馈式重建与事件相机驱动的动态泼溅。',
  tags: ['3DGS', 'Camera Array', 'Event Camera', 'CUDA'],
  cover: {
    type: 'image',
    src: '/uploads/showcase/rtg-cover.jpg',
    alt: 'Reconstructed scene from camera-array capture',
    altZh: '相机阵列采集场景的重建结果',
    caption: 'A scene reconstructed from multi-camera capture.',
    captionZh: '多相机采集场景的重建结果。',
  },
  links: [
    { label: 'GitHub', href: 'https://github.com/arthurlirui/RTGaussianPC', icon: 'github' },
  ],
  sections: [
    {
      title: 'Project Overview',
      titleZh: '项目概览',
      blocks: [
        {
          type: 'paragraph',
          text: 'RTGaussianPC is a research platform for real-time point-cloud / camera-array 3D reconstruction, built on top of the native 3DGS training and rendering pipeline. It extends the framework with camera-array calibration, an extensive point-cloud toolchain (RGBD fusion, meshing, dust3r/monst3r feed-forward integration), and a new event-driven dynamic 3DGS module.',
          textZh: 'RTGaussianPC 是面向实时点云 / 相机阵列三维重建的研究平台，在原生 3DGS 训练渲染管线之上扩展了相机阵列标定、点云工具链（RGBD 融合、网格化、dust3r/monst3r 前馈集成），以及全新的事件相机驱动动态 3DGS 模块。',
        },
        {
          type: 'bullets',
          items: [
            'Camera-array calibration pipeline producing unified camera_info.json (intrinsics + extrinsics)',
            'Point-cloud toolchain: RGBD → point cloud, meshing, depth matching, feed-forward reconstruction demos',
            'Event-driven dynamic 3DGS: canonical static field + continuous-time deformation MLP, optimised with a differentiable event-generation loss',
            'Curated sub-modules: CudaLOD (level-of-detail splatting), GaussianCT, GaussianFF, ColorAdaptiveGaussianSplatting, MAT_Gaussian',
          ],
          itemsZh: [
            '相机阵列标定流水线，输出统一格式 camera_info.json（内参 + 外参）',
            '点云工具链：RGBD 转点云、网格化、深度匹配、前馈式重建 demo',
            '事件驱动动态 3DGS：静态规范场 + 连续时间形变 MLP，用可微事件生成损失优化',
            '精选子模块：CudaLOD（LOD 级联渲染）、GaussianCT、GaussianFF、色彩自适应高斯、MAT_Gaussian',
          ],
        },
        {
          type: 'image',
          media: {
            type: 'image',
            src: '/uploads/showcase/rtg-teaser.png',
            alt: 'Event-driven dynamic Gaussian splatting teaser',
            altZh: '事件驱动动态高斯泼溅 teaser 图',
            caption: 'Event-driven dynamic 3DGS: rendering at the event camera’s temporal resolution.',
            captionZh: '事件驱动动态 3DGS：以事件相机的时间分辨率进行渲染。',
          },
        },
      ],
    },
    {
      title: 'Sub-module Gallery',
      titleZh: '子模块图集',
      blocks: [
        {
          type: 'paragraph',
          text: 'The platform integrates several splatting research lines as sub-modules. CudaLOD contributes real-time level-of-detail rendering for large scenes, while the color-adaptive line improves radiance fidelity under varying illumination.',
          textZh: '平台将多条高斯泼溅研究线整合为子模块：CudaLOD 提供大场景实时 LOD 渲染，色彩自适应路线则改善变光照下的辐射保真度。',
        },
        {
          type: 'gallery',
          images: [
            {
              type: 'image',
              src: '/uploads/showcase/rtg-cudalod-cover.jpg',
              alt: 'CudaLOD large-scene rendering',
              altZh: 'CudaLOD 大场景渲染',
            },
            {
              type: 'image',
              src: '/uploads/showcase/rtg-cudalod-results.jpg',
              alt: 'CudaLOD quality comparison results',
              altZh: 'CudaLOD 质量对比结果',
              caption: 'Level-of-detail splatting quality across scales.',
              captionZh: '跨尺度的 LOD 泼溅质量对比。',
            },
          ],
        },
        {
          type: 'metrics',
          items: [
            { label: '总提交数', labelEn: 'Total Commits', value: '221', valueEn: '221' },
            { label: '近三月提交', labelEn: 'Commits (3 mo)', value: '54', valueEn: '54' },
            { label: '整合子模块', labelEn: 'Sub-modules', value: '5+', valueEn: '5+' },
            { label: '核心语言', labelEn: 'Core Stack', value: 'Python + CUDA', valueEn: 'Python + CUDA' },
          ],
        },
      ],
    },
  ],
}

export default showcase
