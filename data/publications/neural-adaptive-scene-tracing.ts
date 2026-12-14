import type { Publication } from './types'
import { me } from './types'

// Neural Adaptive Scene Tracing (NAScenT)
const pub: Publication = {
  id: 'neural-adaptive-scene-tracing',
  title: 'Neural Adaptive Scene Tracing',
  authors: [me, 'Darius Rückert', 'Yuanhao Wang', 'Ramzi Idoughi', 'Wolfgang Heidrich'],
  venue: 'Symposium on Vision, Modeling, and Visualization (VMV)',
  venueShort: 'VMV 2022',
  year: 2022,
  type: 'conference',
  featured: true,
  ccf: 'C',
  abstract:
    'Neural rendering with implicit neural networks has recently emerged as an attractive proposition for scene reconstruction, achieving excellent quality albeit at high computational cost. While the most recent generation of such methods has made progress on the rendering (inference) times, very little progress has been made on improving the reconstruction (training) times. In this work we present Neural Adaptive Scene Tracing (NAScenT), the first neural rendering method based on directly training a hybrid explicit-implicit neural representation. NAScenT uses a hierarchical octree representation with one neural network per leaf node and combines this representation with a two-stage sampling process that concentrates ray samples where they matter most — near object surfaces. As a result, NAScenT is capable of reconstructing challenging scenes including both large, sparsely populated volumes like UAV captured outdoor environments, as well as small scenes with high geometric complexity. NAScenT outperforms existing neural rendering approaches in terms of both quality and training time.',
  abstractZh:
    '基于隐式神经网络的神经渲染近来成为场景重建的吸引力方案，质量出色但计算成本高昂；最新一代方法在渲染（推理）速度上有所突破，重建（训练）速度却鲜有进展。本工作提出 Neural Adaptive Scene Tracing（NAScenT）——首个直接训练混合显式-隐式神经表征的神经渲染方法。NAScenT 采用层次化八叉树表征，每个叶子节点挂载一个小型神经网络，并结合两阶段采样把光线样本集中到最关键的位置——物体表面附近。由此，NAScenT 既能重建大型稀疏场景（如无人机采集的户外环境），也能重建几何复杂度高的小型场景，在质量与训练时间上均超越现有神经渲染方法。',
  highlights: [
    'First neural rendering method that directly trains a hybrid explicit-implicit representation: an octree with a small coordinate-based network inside each active leaf node',
    'Two-stage importance sampling concentrates ray samples near object surfaces via node-based splatting, maximizing sample reuse across views',
    'Joint octree optimization solves representation and compute-allocation together — more nodes where the scene is more complex',
    'Handles extreme capture regimes from light-field-like directional coverage to UAV-view terrain scanning, outperforming prior neural rendering in quality and training time',
  ],
  highlightsZh: [
    '首个直接训练混合显式-隐式表征的神经渲染方法：八叉树 + 每个活跃叶子节点内嵌坐标网络',
    '两阶段重要性采样：基于节点 splatting 把光线样本集中到物体表面附近，跨视角最大化样本复用',
    '八叉树结构与表征联合优化——场景越复杂的区域分配越多节点，同时解决表征与算力分配问题',
    '覆盖从类光场方向采集到无人机地形扫描的极端拍摄条件，质量与训练时间双双领先',
  ],
  pdf: '/uploads/papers/neural-adaptive-scene-tracing.pdf',
  bibtex: `@inproceedings{Li2022NAScenT,
  author    = {Li, Rui and R{\\\"u}ckert, Darius and Wang, Yuanhao and Idoughi, Ramzi and Heidrich, Wolfgang},
  title     = {Neural Adaptive Scene Tracing},
  booktitle = {Vision, Modeling, and Visualization (VMV)},
  year      = {2022},
  note      = {arXiv:2202.13664}
}`,
}

export default pub
