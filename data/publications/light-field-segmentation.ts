import type { Publication } from './types'
import { me } from './types'

// Hierarchical and View-invariant Light Field Segmentation by Maximizing Entropy Rate on 4D Ray Graphs
const pub: Publication = {
  id: 'light-field-segmentation',
  title: 'Hierarchical and View-invariant Light Field Segmentation by Maximizing Entropy Rate on 4D Ray Graphs',
  authors: [me, 'Wolfgang Heidrich'],
  venue: 'ACM Transactions on Graphics (SIGGRAPH Asia)',
  venueShort: 'SIGGRAPH Asia 2019',
  year: 2019,
  type: 'journal',
  featured: true,
  ccf: 'A',
  csrankings: true,
  doi: 'https://doi.org/10.1145/3355089.3356521',
  abstract:
    'Image segmentation is an important first step of many image processing, computer graphics, and computer vision pipelines. Unfortunately, it remains difficult to automatically and robustly segment cluttered scenes, or scenes in which multiple objects have similar color and texture. In these scenarios, light fields offer much richer cues that can be used efficiently to drastically improve the quality and robustness of segmentations. In this paper we introduce a new light field segmentation method that respects texture appearance, depth consistency, as well as occlusion, and creates well-shaped segments that are robust under view point changes. Furthermore, our segmentation is hierarchical, i.e. with a single optimization, a whole hierarchy of segmentations with different numbers of regions is available. All this is achieved with a submodular objective function that allows for efficient greedy optimization. Finally, we introduce a new tree-array type data structure, i.e. a disjoint tree, to efficiently perform submodular optimization on very large graphs. This approach is of interest beyond our specific application of light field segmentation. We demonstrate the efficacy of our method on a number of synthetic and real data sets, and show how the obtained segmentations can be used for applications in image processing and graphics.',
  abstractZh:
    '图像分割是众多图像处理、计算机图形学与计算机视觉流程的第一步，但对杂乱场景、或多个物体颜色纹理相近的场景，自动且鲁棒的分割仍然困难。在这类场景下，光场提供了远比普通图像丰富的线索，可被高效利用以大幅提升分割质量与鲁棒性。本文提出一种新的光场分割方法：同时兼顾纹理外观、深度一致性与遮挡关系，生成形状良好、对视角变化鲁棒的分割区域。更进一步，我们的分割是层次化的——单次优化即可获得含不同区域数的完整分割层级。这一切由一个次模目标函数实现，可被高效的贪心算法优化；我们还提出一种新的树型数组数据结构（不相交树 disjoint tree），在超大图上高效完成次模优化——该结构的价值超越光场分割本身。我们在多个合成与真实数据集上验证了方法的有效性，并展示了所得分割在图像处理与图形学中的应用。',
  highlights: [
    'Expands traditional color and texture appearance terms to also account for depth consistency, aligning region boundaries with occlusion edges',
    'New prior on Epipolar Plane Images (EPIs) enforcing view consistency: the same object point stays in the same region as the viewpoint changes',
    'Formulates 4D light field segmentation as graph entropy rate maximization — one optimization yields a whole hierarchy of segmentations, with a ½ approximation bound via greedy optimization in O(N log N) time and O(N) memory',
    'Disjoint tree data structure enables submodular optimization on very large graphs, valuable beyond light field segmentation',
  ],
  highlightsZh: [
    '在传统颜色与纹理外观项之外引入深度一致性，让区域边界与遮挡边缘对齐',
    '基于极平面图像（EPI）的新先验强制视角一致性：视点变化时同一物点始终归属同一区域',
    '将 4D 光场分割表述为图熵率最大化——一次优化得到完整分割层级，贪心算法有 ½ 近似保证，时间 O(N log N)、内存 O(N)',
    '不相交树数据结构支撑超大图上的次模优化，其价值超越光场分割本身',
  ],
  pdf: '/uploads/papers/light-field-segmentation.pdf',
  bibtex: `@article{Li2019LightFieldSegmentation,
  author    = {Li, Rui and Heidrich, Wolfgang},
  title     = {Hierarchical and View-invariant Light Field Segmentation by Maximizing Entropy Rate on {4D} Ray Graphs},
  journal   = {ACM Transactions on Graphics},
  volume    = {38},
  number    = {6},
  articleno = {167},
  pages     = {167:1--167:15},
  year      = {2019},
  doi       = {10.1145/3355089.3356521}
}`,
}

export default pub
