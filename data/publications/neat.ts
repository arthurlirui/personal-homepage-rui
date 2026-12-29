import type { Publication } from './types'
import { me } from './types'

// NeAT: Neural Adaptive Tomography
const pub: Publication = {
  id: 'neat',
  title: 'NeAT: Neural Adaptive Tomography',
  authors: ['Darius Rückert', 'Yuanhao Wang', me, 'Ramzi Idoughi', 'Wolfgang Heidrich'],
  venue: 'ACM Transactions on Graphics (SIGGRAPH)',
  venueShort: 'SIGGRAPH 2022',
  year: 2022,
  type: 'journal',
  featured: true,
  ccf: 'A',
  csrankings: true,
  abstract:
    'NeAT is the first adaptive, hierarchical neural rendering pipeline for tomography. It combines neural features with an adaptive explicit representation — a sparse octree with a neural feature grid in each leaf — to achieve reconstruction times far superior to existing neural inverse rendering methods. The adaptive explicit representation improves efficiency by facilitating empty space culling and concentrating samples in complex regions, while the neural features act as a neural regularizer for the 3D reconstruction. Designed specifically for the tomographic setting of semi-transparent volumetric scenes, NeAT outperforms the quality of existing optimization-based tomography solvers while being substantially faster.',
  abstractZh:
    'NeAT 是首个面向断层成像的自适应、层次化神经渲染管线。它将神经特征与自适应显式表征（稀疏八叉树，每个叶子节点内嵌神经特征网格）相结合，重建速度远超现有神经逆渲染方法：显式表征支持空白空间剔除、把采样集中到复杂区域，神经特征则充当三维重建的神经正则化器。NeAT 专为半透明体场景的断层成像设定而设计，在质量上超越现有基于优化的断层重建求解器，同时速度快得多。',
  highlights: [
    'First adaptive, hierarchical neural rendering pipeline for multi-view inverse rendering',
    'Sparse octree with neural feature grids plus a shared tiny decoder — explicit where it pays, neural where it regularizes',
    'Differentiable X-ray image formation enables geometric and radiometric self-calibration during reconstruction',
    'Full 3D cone-beam reconstruction in ~45 minutes on an A100, where NeRF takes ~24 hours',
  ],
  highlightsZh: [
    '首个自适应、层次化的多视角逆渲染神经管线',
    '稀疏八叉树 + 节点内神经特征网格 + 共享微型解码器——显式结构提效率，神经特征当正则',
    '可微 X-ray 成像模型让几何与光度自标定在重建中同步完成',
    'A100 上约 45 分钟完成整块三维锥束束重建，而 NeRF 需要约 24 小时',
  ],
  doi: '10.1145/3528223.3530121',
  pdf: '/uploads/papers/neat.pdf',
  // 动态 teaser：截自 ACM DL 论文 presentation 视频（0:00-0:04 旋转甜椒三维重建，ping-pong 循环）。
  teaser: '/uploads/teasers/neat.gif',
  code: 'https://github.com/darglein/NeAT',
  showcaseSlug: 'neat-paper',
  blogId: 'neat-neural-adaptive-tomography', // 博文：/blog/neat-neural-adaptive-tomography
  bibtex: `@article{Rueckert2022NeAT,
  author    = {R{\\\"u}ckert, Darius and Wang, Yuanhao and Li, Rui and Idoughi, Ramzi and Heidrich, Wolfgang},
  title     = {{NeAT}: Neural Adaptive Tomography},
  journal   = {ACM Transactions on Graphics},
  volume    = {41},
  number    = {4},
  articleno = {55},
  year      = {2022},
  doi       = {10.1145/3528223.3530121}
}`,
}

export default pub
