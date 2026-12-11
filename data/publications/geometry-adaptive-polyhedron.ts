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
    'While Gaussian-based methods advance novel view synthesis, they struggle to capture the complex density fields and hard boundaries essential for computed tomography. We propose a reconstruction framework based on geometry-adaptive 3D convex polyhedral primitives: each primitive is parameterized by bounding planes and an associated density field, enabling flexible shape representation that models sharp boundaries and spiky shapes far better than Gaussians. A fast CUDA differentiable rasterizer tailored to X-ray physics simulates projections through an unordered convex density-accumulation strategy — unlike alpha-blending in RGB images. Experiments on diverse X-ray datasets show our method outperforms prior methods in novel view synthesis by 3.66 dB in PSNR and 1.40% in SSIM, with better geometric interpretability. († corresponding author)',
  abstractZh:
    '尽管基于高斯的方法推进了新视角合成，它们却难以刻画 CT 所必需的复杂密度场与硬边界。我们提出基于几何自适应三维凸多面体基元的重建框架：每个基元由包围平面与关联密度场参数化，能灵活表达高斯难以刻画的锐利边界与尖刺形状。针对 X-ray 物理成像设计的快速 CUDA 可微分光栅器，以无序凸密度累积策略模拟投影——区别于 RGB 图像的 alpha 混合。在多样化 X-ray 数据集上的实验表明，本方法在新视角合成上以 3.66 dB PSNR、1.40% SSIM 的优势超越既有方法，且具有更好的几何可解释性。（† 通讯作者）',
  teaser: '/uploads/teasers/geometry-adaptive-polyhedron.gif',
  // ICME 论文 PDF 为匿名投稿版，正式版到手后再接入
  // pdf: '/uploads/papers/geometry-adaptive-polyhedron.pdf',
  // code: 'https://github.com/arthurlirui/xxx',
  showcaseSlug: 'ct-tomography',
  blogId: 'polyhedron-sparse-view-ct',
  bibtex: `@inproceedings{xu2026polyhedron,
  title     = {Geometry-Adaptive 3D Convex Polyhedron for Tomographic Reconstruction},
  author    = {Xu, Yaojian and Li, Rui and Tang, Zhiye and Zou, Longhao and Wang, Xu},
  booktitle = {IEEE International Conference on Multimedia and Expo (ICME)},
  year      = {2026}
}`,
}

export default pub
