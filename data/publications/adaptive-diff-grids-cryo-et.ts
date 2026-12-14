import type { Publication } from './types'
import { me } from './types'

// Adaptive differentiable grids for cryo-electron tomography reconstruction and denoising
const pub: Publication = {
  id: 'adaptive-diff-grids-cryo-et',
  title: 'Adaptive differentiable grids for cryo-electron tomography reconstruction and denoising',
  authors: ['Yuanhao Wang', 'Ramzi Idoughi', 'Darius Rückert', me, 'Wolfgang Heidrich'],
  venue: 'Bioinformatics Advances',
  venueShort: 'Bioinform. Adv. 2023',
  year: 2023,
  type: 'journal',
  featured: true,
  ccf: 'C',
  abstract:
    'Tilt-series cryo-electron tomography is a powerful tool widely used in structural biology to study 3D structures of micro-organisms and macromolecular complexes, yet its reconstruction remains arduous due to missing-wedge acquisition, sample misalignment and motion, large data, and especially a low signal-to-noise ratio. Inspired by neural representations, we propose an adaptive learning-based representation of the sample density field: an octree structure in which each node represents a 3D density grid optimized from the captured projections during training. This optimization uses a loss that combines a differentiable image formation model with regularization terms — total variation, boundary consistency, and a cross-nodes non-local constraint — and the final reconstruction is obtained by interpolating the learned density grid at the desired voxel positions. Evaluation on captured data of viruses and cells shows that the proposed representation handles missing wedges well and improves the signal-to-noise ratio of the reconstructed tomogram, with reconstruction quality highly improved over state-of-the-art methods while using the lowest computing time footprint.',
  abstractZh:
    '倾转系列冷冻电子断层扫描（cryo-ET）是结构生物学研究微生物与生物大分子复合体三维结构的利器，但缺失楔形采集、样品错位与运动、海量数据以及极低信噪比让重建过程异常艰难。受神经表征启发，我们提出一种自适应的、基于学习的样品密度场表征：八叉树结构中每个节点表示一个三维密度网格，并在训练过程中从采集到的投影直接优化。该优化将可微图像成像模型与全变分、边界一致性、跨节点非局部约束等正则项结合在统一损失中，最终重建通过在学习到的密度网格上按目标体素位置插值得到。在病毒与细胞真实数据上的评估表明：该表征能很好应对缺失楔形，显著提升断层图的信噪比，重建质量大幅超越现有方法，同时计算开销最低。',
  highlights: [
    'Adaptive octree of differentiable 3D density grids, optimized directly from extremely low-SNR cryo-ET projections via a differentiable forward projector',
    'Joint reconstruction and denoising: multi-scale octree updates combined with TV, boundary-consistency, and cross-node non-local constraints',
    'Nodes split, merge, or disable during training, concentrating computation in feature-rich regions for the lowest computing-time footprint among compared methods',
    'Validated on real virus and cell datasets, with clear improvements in missing-wedge handling and tomogram SNR over state-of-the-art methods',
  ],
  highlightsZh: [
    '自适应八叉树 + 可微三维密度网格，通过可微前向投影直接从极低信噪比的 cryo-ET 投影优化',
    '重建与去噪联合进行：多尺度八叉树更新结合全变分、边界一致性与跨节点非局部约束',
    '训练中节点自适应分裂、合并或禁用，把算力集中到信息丰富区域，计算时间开销在对比方法中最低',
    '在病毒与细胞真实数据上验证，缺失楔形处理与断层图信噪比均明显优于 SOTA 方法',
  ],
  doi: 'https://doi.org/10.1093/bioadv/vbad131',
  pdf: '/uploads/papers/adaptive-diff-grids-cryo-et.pdf',
  code: 'https://github.com/yuanhaowang1213/adaptivediffgrid_ex',
  bibtex: `@article{Wang2023AdaptiveDiffGrid,
  author  = {Wang, Yuanhao and Idoughi, Ramzi and R{\\\"u}ckert, Darius and Li, Rui and Heidrich, Wolfgang},
  title   = {Adaptive differentiable grids for cryo-electron tomography reconstruction and denoising},
  journal = {Bioinformatics Advances},
  volume  = {3},
  number  = {1},
  pages   = {vbad131},
  year    = {2023},
  doi     = {10.1093/bioadv/vbad131}
}`,
}

export default pub
