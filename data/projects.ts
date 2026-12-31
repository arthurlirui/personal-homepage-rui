// 科研项目数据 — 来源: resume-academic/content/project/**

import type { ShowcaseMedia } from './showcase/types'
import { dynamicGsDemos } from './showcase/dynamic-gs'

// 项目类别：科研项目（默认）vs 独立项目（合并为独立项目项目页的入口）
export type ProjectCategory = 'research' | 'independent'

export interface Project {
  id: string
  title: string
  summary: string
  description: string
  tags: string[]
  date: string
  featured: boolean
  category?: ProjectCategory // 省略时归入 research
  hidden?: boolean // 暂时隐藏项目卡片（与 Showcase hidden 同步）
  externalUrl?: string
  image?: string
  highlights?: string[]
  // 卡片内嵌的点击播放 demo 视频（封面帧 + 播放按钮），渲染于描述之后
  demoVideos?: ShowcaseMedia[]
  // 站内详情页链接（如项目演示页 /showcase/[id]）
  detailUrl?: string
}

export const projects: Project[] = [
  {
    id: 'dynamic-gs',
    title: 'Dynamic 3D Reconstruction',
    summary: 'Real-time Gaussian splatting reconstruction of dynamic scenes from real multi-camera captures.',
    description:
      'A real-time dynamic 3D reconstruction system built on 3D Gaussian Splatting. Multi-view cameras capture a moving scene, and the system updates the Gaussian representation on the fly so the reconstructed 3D scene follows the motion as it happens. The demo video below shows live reconstruction on real captured data; click to play.',
    tags: ['3DGS', 'Dynamic Scene', 'Real-time', 'CUDA'],
    date: '2026-12',
    featured: true,
    highlights: [
      'Real-data capture: reconstruction runs directly on real multi-camera footage, not synthetic benchmarks',
      'Real-time splatting: the Gaussian representation is updated on the fly as the scene changes',
      'Dynamic scenes: moving objects stay sharp without per-frame optimization from scratch',
    ],
    demoVideos: dynamicGsDemos,
    detailUrl: '/showcase/dynamic-gs',
  },
  {
    id: 'ct-tomography',
    title: 'Computed Tomography Reconstruction',
    summary:
      'A five-paper line of work on ill-posed CT: from self-supervised IntraTomo (ICCV 2021) and NeAT (SIGGRAPH 2022) to continuous-time dynamic CT with MAT-Gaussian (AAAI 2027).',
    description:
      'Computed Tomography reconstructs the interior of an object from X-ray projections, and it turns ill-posed the moment measurements become sparse, limited-angle, or the object moves during the scan. My work on this topic unifies learning-based and model-based priors through differentiable rendering. IntraTomo (ICCV 2021) represents the density field as a continuous network trained self-supervised from the incomplete sinogram itself, recovering volumes from 45° limited-angle, as few as 8 views, and 8× super-resolution scans without any ground-truth training data. NeAT (SIGGRAPH 2022) generalizes the idea into neural adaptive tomography: a physically grounded differentiable forward model plus a learned adaptive sampling strategy, reaching state-of-the-art quality across cone-beam, propagation-based, and heavily sparse setups. Adaptive differentiable grids (Bioinformatics Advances 2023) bring joint reconstruction and denoising to cryo-electron tomography at extreme noise levels. Two recent works renew the representation itself: geometry-adaptive 3D convex polyhedra (ICME 2026) conform their shape to object structure for sparse-view CT, and MAT-Gaussian (AAAI 2027) models the object as a material-aware temporal Gaussian field, reconstructing any continuous moment of a deforming specimen from a streaming projection sequence. The demo videos below show reconstructed volumes; the full collection lives on the CT Tomography showcase page.',
    tags: ['CT Reconstruction', 'Inverse Problems', 'Differentiable Rendering', 'Sparse-view CT', 'Dynamic CT'],
    date: '2026-12',
    featured: true,
    highlights: [
      'IntraTomo (ICCV 2021): self-supervised reconstruction from 45° limited-angle, 8-view, and 8× super-resolution scans',
      'NeAT (SIGGRAPH 2022): differentiable volume rendering with learned adaptive sampling, state of the art across sparse and unconventional CT setups',
      'Cryo-ET (Bioinformatics Advances 2023): joint reconstruction and denoising on adaptive differentiable grids at very low SNR',
      'Sparse-view CT (ICME 2026): geometry-adaptive convex polyhedra concentrate representational capacity on object structure',
      'Dynamic CT (AAAI 2027): material-aware temporal Gaussians recover any continuous moment of a deforming object',
    ],
    demoVideos: [
      {
        type: 'video',
        src: '/uploads/showcase/ct-rose-t10.mp4',
        poster: '/uploads/showcase/ct-rose-t10-poster.jpg',
        alt: 'Rose scene reconstructed as a 3D volume at T = 1.0 by continuous-time dynamic CT',
        altZh: 'Rose 场景 T = 1.0 时刻的动态 CT 三维体重建',
        caption: 'Rose (T = 1.0) · continuous-time dynamic CT · MAT-Gaussian, AAAI 2027',
        captionZh: 'Rose（T = 1.0）· 连续时间动态 CT · MAT-Gaussian，AAAI 2027',
      },
      {
        type: 'video',
        src: '/uploads/showcase/ct-head.mp4',
        poster: '/uploads/showcase/ct-head-poster.jpg',
        alt: 'Human head CT volume reconstructed from sparse views with geometry-adaptive convex polyhedra',
        altZh: '几何自适应凸多面体稀疏视角 CT 重建的人体头部体数据',
        caption: 'Head · sparse-view CT with convex polyhedra · ICME 2026',
        captionZh: 'Head · 凸多面体稀疏视角 CT · ICME 2026',
      },
    ],
    detailUrl: '/showcase/ct-tomography',
  },
  {
    id: 'camera-systems',
    title: 'Camera Systems for 3D Reconstruction',
    summary:
      'Three technical reports on the capture, layout, and planning stages of camera systems: photon filling for high-speed global-shutter cameras, camera array design, and camera trajectory optimization.',
    description:
      'This project collects three technical reports that cover the capture-to-planning stack of camera systems for 3D reconstruction. The first report treats the photon deficit of global-shutter high-speed CMOS sensors as a calibration problem, inverting position-dependent loss and recovering the remaining architectural deficit through radiometric temporal fusion. The second formulates fixed multi-camera array layout as entropy-rate submodular maximization on a quality-aware viewpoint graph. The third plans active camera trajectories with a receding-horizon submodular coverage-and-confidence objective that carries a 1 - 1/e approximation guarantee. Full PDFs and open-source code are linked from the project page.',
    tags: [
      'Technical Reports',
      'Computational Imaging',
      'High-Speed Camera',
      'Camera Array',
      'Trajectory Optimization',
    ],
    date: '2026-12',
    featured: true,
    hidden: true, // 暂时不可见；恢复可见时删除此行
    detailUrl: '/showcase/camera-systems',
  },
  {
    id: 'neural-3d-reconstruction',
    title: 'Neural 3D Reconstruction and Rendering',
    summary: 'Neural / differentiable rendering toolkit for high-quality photorealistic 3D reconstruction and novel viewpoint synthesis.',
    description:
      'A neural and differentiable rendering toolkit for high-quality photorealistic 3D reconstruction and novel viewpoint synthesis. Addresses computational efficiency and scalability for large-scale, high-resolution scenes. Enables efficient large-scale photorealistic 3D reconstruction, urban reconstruction, and 3D intrinsic decomposition and editing.',
    tags: ['Neural Rendering', '3D Reconstruction', 'Differentiable Rendering'],
    date: '2021-10',
    featured: true,
    highlights: [
      'Efficient high-resolution depth rendering (4032×3024, <1 min, 1 GPU)',
      'Multi-GPU training and rendering',
      'Adaptive sampling: uniform, importance, random, selective (loss/density-guided)',
      'Supports COLMAP, 7-Scenes, ScanNet, FalconViz UAV datasets',
    ],
    detailUrl: '/showcase/neural-3d-reconstruction',
  },
  {
    id: 'reflection-separation',
    title: 'Reflection Separation and Removal',
    summary: 'ECCV 2020 — Reflection Separation via Multi-bounce Polarization State Tracing.',
    description:
      'Generalizes reflection removal to real-world complex light interactions. A polarization sensor captures 4 linearly polarized photos simultaneously; a polarization-guided image formation model plus supervised learning for the ray-tracing model yield unprecedented reconstruction quality on real and synthetic data.',
    tags: ['Computational Photography', 'Polarization', 'Reflection Removal'],
    // ECCV 2020（2020-08）发表；此前误用 2016-04 占位日期
    date: '2020-08',
    featured: true,
    detailUrl: '/showcase/reflection-separation',
  },
  {
    id: 'light-field-segmentation',
    title: 'Light Field Segmentation & Depth Refinement',
    summary: 'SIGGRAPH Asia 2019 — Hierarchical and View-invariant Light Field Segmentation on 4D Ray Graphs.',
    description:
      'A new light field segmentation method respecting texture appearance, depth consistency, and occlusion, producing well-shaped segments robust to viewpoint changes. Hierarchical — a single optimization yields a whole hierarchy of segmentations. Introduces a "disjoint tree" data structure for efficient submodular optimization on very large graphs.',
    tags: ['Light Field', 'Segmentation', 'Depth', 'Submodular Function'],
    // SIGGRAPH Asia 2019（2019-11）发表；此前误用 2016-04 占位日期
    date: '2019-11',
    featured: true,
    detailUrl: '/showcase/light-field-segmentation',
  },
  {
    id: 'uav-tracking',
    title: 'UAVs Visual Tracking',
    summary: 'Monocular Long-term Target Following on UAVs — FAST algorithm on quadrotors.',
    description:
      'Long-term visual tracking on UAVs. Exploits correlation between a frequency tracker and a spatial detector; the novel FAST algorithm achieves robustness (temporal variance/invariance coverage) and efficiency (coarse-to-fine redetection without extra classifier or exhaustive search). Implemented on a quadrotor for indoor/outdoor real-time automatic smooth long-term target following.',
    tags: ['UAV', 'Visual Tracking'],
    date: '2016-04',
    featured: true,
    externalUrl: 'https://youtu.be/akBddFrw6Nk',
    detailUrl: '/showcase/uav-tracking',
  },
  {
    id: 'cluster-sensing-superpixel',
    title: 'Efficient Superpixel and Grouping',
    summary: 'Cluster Sensing Superpixel (CSS) — ~5× faster than SOTA with comparable performance.',
    description:
      'Cluster Sensing Superpixel (CSS) method where cluster centers have representativeness (local max pixel density) and isolation. CSS identifies centers via pixel density, then integrates superpixel cues into a bipartite graph segmentation framework, applied to microscopy image segmentation. Roughly 5× faster than SOTA with comparable performance.',
    tags: ['Computer Vision', 'Segmentation', 'Grouping'],
    date: '2016-04',
    featured: true,
    detailUrl: '/showcase/cluster-sensing-superpixel',
  },
  {
    id: 'xgboost-geo',
    title: 'XGBoost for Geo Data Prediction',
    summary: 'Winner code for the 7th KAUST-NVIDIA Workshop AI Competition.',
    description:
      'Solution and project code for the 7th KAUST-NVIDIA Workshop AI competition, using XGBoost for geospatial data prediction. Won the competition leaderboard.',
    tags: ['XGBoost', 'Geospatial', 'Machine Learning'],
    date: '2021-09',
    featured: true,
    externalUrl: 'https://github.com/arthurlirui/KAUST-Nvidia-Geo',
    detailUrl: '/showcase/xgboost-geo',
  },
  {
    id: 'independent-projects',
    title: 'Independent Projects',
    summary:
      'Six independent ventures and studios spanning real-time AI trading, digital art, AI for education, and AIGC content creation.',
    description:
      'A collection of independent projects built alongside research: SigTrading and its Quant Trading System, AIforEducation with GestureCoach for Painting, Capmake, and AIGC Studio with Paper Studio, Story Studio, and Cosmic Studio. The merged project page organizes all of them by discipline, collecting their products, sub-projects, technical capabilities, and timeline in one place.',
    tags: ['Independent Projects', 'AI Systems', 'Digital Art', 'AI for Education', 'AIGC'],
    date: '2025-06',
    featured: true,
    category: 'independent',
    highlights: [
      'AI Systems & Quantitative Trading: SigTrading and Quant Trading System',
      'AI for Education: AIforEducation monorepo and GestureCoach for Painting',
      'Digital Art & Web3: Capmake',
      'AIGC Studio: Paper Studio, Story Studio, and Cosmic Studio',
    ],
    detailUrl: '/showcase/independent-projects',
  },
]
