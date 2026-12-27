import type { Showcase } from './types'

// 【论文项目】CT Tomography — 断层扫描重建研究集页
// 汇总两篇论文：MAT-Gaussian（AAAI 2027，动态连续时间 CT）与
// Geometry-Adaptive 3D Convex Polyhedron（ICME 2026，稀疏视角 CT）。
// teaser 视频压缩自两篇论文的 demo 素材（原 PPTX 内嵌视频，均压缩至 ≤620KB/3s）。
const showcase: Showcase = {
  id: 'ct-tomography',
  category: 'paper',
  kind: "research-project",
  abstract: "A research collection on ill-posed computed tomography: material-aware temporal Gaussians for continuous-time dynamic CT (AAAI 2027) and geometry-adaptive convex polyhedra for sparse-view CT (ICME 2026), with a broader line covering IntraTomo, NeAT, and cryo-electron tomography.",
  abstractZh: "面向病态计算机断层扫描的研究合集：材质感知时序高斯场攻克连续时间动态 CT（AAAI 2027），几何自适应凸多面体攻克稀疏视角 CT（ICME 2026），并串联 IntraTomo、NeAT 与冷冻电子层析等系列工作。",
  keywords: ["Tomographic Reconstruction","Dynamic CT","Sparse-View CT","Gaussian Splatting","Differentiable Rendering"],
  researchDirections: ["inside-out-reconstruction","computational-imaging"],
  date: '2026-12',
  title: 'CT Tomography Reconstruction',
  titleZh: 'CT 断层扫描重建',
  tagline:
    'Rebuilding the interior of objects from X-ray projections: a material-aware temporal Gaussian field for continuous-time dynamic CT (AAAI 2027) and geometry-adaptive convex polyhedra for sparse-view CT (ICME 2026).',
  taglineZh:
    '从 X-ray 投影重建物体内部结构：材质感知时序高斯场攻克连续时间动态 CT（AAAI 2027），几何自适应凸多面体攻克稀疏视角 CT（ICME 2026）。',
  tags: ['CT Reconstruction', 'X-ray Rendering', 'Gaussian Splatting', 'AAAI 2027', 'ICME 2026'],
  cover: {
    type: 'video',
    src: '/uploads/showcase/ct-rose-t10.mp4',
    autoplay: true,
    ratio: 'square',
    alt: 'Rose scene reconstructed as a 3D volume at T = 1.0',
    altZh: 'Rose 场景 T = 1.0 时刻的三维体重建',
    caption: 'Rose (T = 1.0) · dynamic CT reconstruction rendered as a 3D volume · MAT-Gaussian, AAAI 2027',
    captionZh: 'Rose（T = 1.0）· 动态 CT 重建的三维体渲染 · MAT-Gaussian，AAAI 2027',
  },
  links: [
    { label: 'MAT-Gaussian · AAAI 2027', href: '/publications/mat-gaussian', icon: 'paper' },
    { label: 'Convex Polyhedron · ICME 2026', href: '/publications/geometry-adaptive-polyhedron', icon: 'paper' },
  ],
  sections: [
    {
      title: 'Overview',
      titleZh: '项目概览',
      blocks: [
        {
          type: 'paragraph',
          text: 'CT tomography reconstructs the interior structure of an object from a sequence of X-ray projections. My work pushes neural tomographic reconstruction along two axes: continuous-time dynamic reconstruction, where the object deforms while being scanned, and structure-adaptive representations for sparse, degraded measurements. Both methods represent the volume with differentiable primitives, temporal Gaussians and convex polyhedra respectively, so reconstruction and X-ray rendering stay differentiable end to end.',
          textZh:
            'CT 断层扫描从一序列 X-ray 投影中重建物体内部结构。我的工作沿两条主线推进神经断层重建：一是连续时间动态重建，处理物体在扫描过程中持续形变的问题；二是面向稀疏、退化测量的结构自适应表征。两种方法均以可微分基元（时序高斯与凸多面体）表示体数据，使重建与 X-ray 渲染全程端到端可微。',
        },
        {
          type: 'metrics',
          items: [
            { label: '篇论文', labelEn: 'Papers', value: 'AAAI 2027 + ICME 2026', valueEn: 'AAAI 2027 + ICME 2026' },
            { label: '个动态真实场景', labelEn: 'Dynamic real-world scenes', value: '5', valueEn: '5' },
            { label: '个 CT 物体 · 三类', labelEn: 'CT objects · 3 categories', value: '15', valueEn: '15' },
            { label: '连续时刻查询', labelEn: 'Continuous-time queries', value: '任意 t', valueEn: 'any t' },
          ],
        },
      ],
    },
    {
      title: 'Dynamic CT: MAT-Gaussian (AAAI 2027)',
      titleZh: '动态 CT：MAT-Gaussian（AAAI 2027）',
      blocks: [
        {
          type: 'paragraph',
          text: 'MAT-Gaussian represents the scanned object as a material-aware temporal Gaussian field. Each Gaussian carries material-aware features so that attenuation at material interfaces stays physically consistent, while temporal Gaussians interpolate the object across the whole scan, recovering a high-quality volume at any continuous time from a streaming sequence of projections.',
          textZh:
            'MAT-Gaussian 将被扫描物体表示为材质感知的时序高斯场。每个高斯携带材质感知特征，保证材料界面处衰减的物理一致性；时序高斯在整个扫描时段内对物体插值，从连续到来的投影流中恢复任意时刻的高质量体数据。',
        },
        {
          type: 'bullets',
          items: [
            'Material-aware decomposition keeps attenuation physically consistent at material interfaces',
            'Temporal Gaussians support continuous-time queries, any t between scan start and end',
            'Evaluated on five real dynamic scenes (Rose, Fluid, Dough, Seeds, Sugar) with complex motion',
            'Renders both 3D volumes and 360° novel-view X-ray images',
          ],
          itemsZh: [
            '材质感知分解，保证材料界面处衰减的物理一致性',
            '时序高斯支持连续时间查询，扫描起止之间任意时刻 t 均可',
            '在五个包含复杂运动的真实动态场景上验证（Rose、Fluid、Dough、Seeds、Sugar）',
            '同时支持三维体渲染与 360° 新视角 X-ray 图像渲染',
          ],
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
              alt: 'Rose scene reconstructed at T = 0.1',
              altZh: 'Rose 场景 T = 0.1 时刻重建',
              caption: 'Rose · T = 0.1',
              captionZh: 'Rose · T = 0.1',
            },
            {
              type: 'video',
              src: '/uploads/showcase/ct-rose-t05.mp4',
              autoplay: true,
              ratio: 'square',
              alt: 'Rose scene reconstructed at T = 0.5',
              altZh: 'Rose 场景 T = 0.5 时刻重建',
              caption: 'Rose · T = 0.5',
              captionZh: 'Rose · T = 0.5',
            },
            {
              type: 'video',
              src: '/uploads/showcase/ct-rose-t10.mp4',
              autoplay: true,
              ratio: 'square',
              alt: 'Rose scene reconstructed at T = 1.0',
              altZh: 'Rose 场景 T = 1.0 时刻重建',
              caption: 'Rose · T = 1.0',
              captionZh: 'Rose · T = 1.0',
            },
          ],
        },
        {
          type: 'gallery',
          cols: 2,
          images: [
            {
              type: 'video',
              src: '/uploads/showcase/ct-fluid.mp4',
              autoplay: true,
              ratio: 'square',
              alt: 'Fluid scene reconstructed at T = 1.0',
              altZh: 'Fluid 场景 T = 1.0 时刻重建',
              caption: 'Fluid · T = 1.0',
              captionZh: 'Fluid · T = 1.0',
            },
            {
              type: 'video',
              src: '/uploads/showcase/ct-dough.mp4',
              autoplay: true,
              ratio: 'square',
              alt: 'Dough scene reconstructed at T = 1.0',
              altZh: 'Dough 场景 T = 1.0 时刻重建',
              caption: 'Dough · T = 1.0',
              captionZh: 'Dough · T = 1.0',
            },
            {
              type: 'video',
              src: '/uploads/showcase/ct-seeds.mp4',
              autoplay: true,
              ratio: 'square',
              alt: 'Seeds scene reconstructed at T = 1.0',
              altZh: 'Seeds 场景 T = 1.0 时刻重建',
              caption: 'Seeds · T = 1.0',
              captionZh: 'Seeds · T = 1.0',
            },
            {
              type: 'video',
              src: '/uploads/showcase/ct-sugar.mp4',
              autoplay: true,
              ratio: 'square',
              alt: 'Sugar scene reconstructed at T = 1.0',
              altZh: 'Sugar 场景 T = 1.0 时刻重建',
              caption: 'Sugar · T = 1.0',
              captionZh: 'Sugar · T = 1.0',
            },
          ],
        },
      ],
    },
    {
      title: 'Sparse-View CT: Geometry-Adaptive Convex Polyhedra (ICME 2026)',
      titleZh: '稀疏视角 CT：几何自适应凸多面体（ICME 2026）',
      blocks: [
        {
          type: 'paragraph',
          text: 'Instead of fixed voxels or ellipsoidal Gaussians, this work reconstructs the volume with geometry-adaptive 3D convex polyhedra whose shapes conform to object structure. A density-accumulation compositing rule follows the physical principles of X-ray imaging, which sharpens renderings and improves reconstruction quality under sparse and degraded measurements.',
          textZh:
            '不同于固定体素或椭球高斯，该工作用几何自适应的三维凸多面体重建体数据，多面体形状随物体结构自适应调整。密度累积合成规则遵循 X-ray 成像物理，渲染更锐利，在稀疏、退化测量下显著提升重建质量。',
        },
        {
          type: 'bullets',
          items: [
            'Convex polyhedra adapt their geometry to object structure, allocating capacity where it matters',
            'Density-accumulation compositing is consistent with X-ray imaging physics (unlike alpha blending)',
            'Validated on 15 CT objects: human organs, plants & animals, and artificial artifacts',
            'Reports CT-slice and 360° X-ray novel-view synthesis quality alongside training time',
          ],
          itemsZh: [
            '凸多面体几何随物体结构自适应，把表征容量分配到关键结构处',
            '密度累积合成符合 X-ray 成像物理（相对 alpha 混合更贴近物理）',
            '在 15 个 CT 物体上验证：人体器官、动植物与人造物三类',
            '同时报告 CT 切片、360° X-ray 新视角合成质量与训练时间',
          ],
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
              caption: 'Head · human organs dataset',
              captionZh: 'Head · 人体器官数据集',
            },
            {
              type: 'video',
              src: '/uploads/showcase/ct-bonsai.mp4',
              autoplay: true,
              ratio: 'square',
              alt: 'Bonsai CT reconstruction',
              altZh: '盆栽 CT 重建',
              caption: 'Bonsai · plants & animals dataset',
              captionZh: 'Bonsai · 动植物数据集',
            },
            {
              type: 'video',
              src: '/uploads/showcase/ct-engine.mp4',
              autoplay: true,
              ratio: 'square',
              alt: 'Engine CT reconstruction',
              altZh: '发动机 CT 重建',
              caption: 'Engine · artificial objects dataset',
              captionZh: 'Engine · 人造物数据集',
            },
          ],
        },
      ],
    },
  ],
}

export default showcase
