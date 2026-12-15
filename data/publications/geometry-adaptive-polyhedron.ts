import type { Publication } from './types'
import { me } from './types'

// Geometry-Adaptive 3D Convex Polyhedron for Tomographic Reconstruction
const pub: Publication = {
  id: 'geometry-adaptive-polyhedron',
  title: 'Geometry-Adaptive 3D Convex Polyhedron for Tomographic Reconstruction',
  authors: ['Yaojian Xu', me + '†', 'Zhiye Tang', 'Longhao Zou', 'Xu Wang'],
  venue: 'IEEE International Conference on Multimedia and Expo (ICME)',
  venueShort: 'ICME 2026',
  year: 2026,
  type: 'conference',
  featured: true,
  ccf: 'B',
  abstract:
    'While Gaussian-based methods advance novel view synthesis, they struggle to capture the complex density fields and hard boundaries essential for computed tomography. We propose a novel reconstruction framework based on geometry-adaptive 3D convex polyhedral primitives. Our method employs a set of deformable 3D convex polyhedral primitives that adaptively tailor spatial-varying density distributions in the tomographic scene. Each primitive is parameterized by bounding planes and an associated density field, enabling more flexible shape representation to model complex internal structures than Gaussian-based representations, such as sharp boundaries and spiky shapes, particularly suitable for computed tomography applications. For efficient optimization, we introduce a fast differentiable rasterizer tailored to X-ray physics imaging, simulating X-ray images through an unordered convex density-accumulation strategy, unlike alpha-blending in RGB images. Experiments on diverse X-ray datasets demonstrate our method outperforms prior methods in novel view synthesis by 3.66 dB in PSNR and 1.40% in SSIM, showing better geometric interpretability. († corresponding author)',
  abstractZh:
    '尽管基于高斯的方法不断推进新视角合成，它们却难以刻画 CT 所必需的复杂密度场与硬边界。我们提出一个基于几何自适应三维凸多面体基元的全新重建框架：方法采用一组可形变的三维凸多面体基元，自适应地贴合断层场景中空间变化的密度分布。每个基元由包围平面与关联密度场参数化，相比高斯表征能更灵活地建模复杂内部结构——如锐利边界与尖刺形状——尤其适用于 CT 场景。为实现高效优化，我们设计了贴合 X-ray 物理成像的快速可微分光栅器，以无序凸密度累积策略模拟 X-ray 图像，区别于 RGB 图像中的 alpha 混合。在多样化 X-ray 数据集上的实验表明，本方法在新视角合成上以 3.66 dB PSNR、1.40% SSIM 的优势超越既有方法，且具有更好的几何可解释性。（† 通讯作者）',
  highlights: [
    'A radiative 3D convex polyhedron representation for tomographic reconstruction — deformable primitives with learnable density, vertices, smoothness, and sharpness parameters that capture hard boundaries and spiky structures far better than Gaussians.',
    'A fast CUDA differentiable rasterizer tailored to X-ray physics, which simulates projections through an unordered convex density-accumulation strategy instead of alpha-blending — converging in 10 minutes with a 3.66 dB PSNR gain over R²-Gaussian.',
    'Validated on 15 X-ray cases across human organs, plants & animals, and artificial objects; the synthesized novel views further boost classical sparse-view CT solvers (FDK / SART / ASD-POCS) by up to 14.07 dB.',
  ],
  highlightsZh: [
    '提出面向断层重建的辐射三维凸多面体表征——可形变基元携带可学习的密度、顶点、平滑度与锐度参数，对硬边界与尖刺结构的刻画能力远超高斯。',
    '设计贴合 X-ray 物理成像的快速 CUDA 可微分光栅器，以无序凸密度累积策略替代 alpha 混合——10 分钟收敛，较 R²-Gaussian 提升 3.66 dB PSNR。',
    '在人体器官、动植物与人造物三类共 15 个 X-ray 案例上验证；合成的新视角图像注入经典稀疏视角 CT 求解器（FDK / SART / ASD-POCS）后，重建质量最高提升 14.07 dB。',
  ],
  teaser: '/uploads/teasers/geometry-adaptive-polyhedron.gif',
  pdf: '/uploads/papers/geometry-adaptive-polyhedron.pdf',
  // code: 'https://github.com/arthurlirui/xxx',
  showcaseSlug: 'geometry-adaptive-polyhedron',
  blogId: 'polyhedron-sparse-view-ct',
  bibtex: `@inproceedings{xu2026polyhedron,
  title     = {Geometry-Adaptive 3D Convex Polyhedron for Tomographic Reconstruction},
  author    = {Xu, Yaojian and Li, Rui and Tang, Zhiye and Zou, Longhao and Wang, Xu},
  booktitle = {IEEE International Conference on Multimedia and Expo (ICME)},
  year      = {2026}
}`,
}

export default pub
