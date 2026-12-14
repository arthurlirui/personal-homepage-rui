import type { Publication } from './types'
import { me } from './types'

// IntraTomo: Self-supervised Learning-based Tomography via Sinogram Synthesis and Prediction
const pub: Publication = {
  id: 'intratomo',
  title: 'IntraTomo: Self-supervised Learning-based Tomography via Sinogram Synthesis and Prediction',
  authors: ['Guangming Zang', 'Ramzi Idoughi', me, 'Peter Wonka', 'Wolfgang Heidrich'],
  venue: 'International Conference on Computer Vision (ICCV)',
  venueShort: 'ICCV 2021',
  year: 2021,
  type: 'conference',
  featured: true,
  ccf: 'A',
  csrankings: true,
  abstract:
    'We propose IntraTomo, a powerful framework that combines the benefits of learning-based and model-based approaches for solving highly ill-posed inverse problems in the Computed Tomography (CT) context. IntraTomo is composed of two core modules: a novel sinogram prediction module, and a geometry refinement module, which are applied iteratively. In the first module, the unknown density field is represented as a continuous and differentiable function, parameterized by a deep neural network. This network is learned, in a self-supervised fashion, from the incomplete or/and degraded input sinogram. After getting estimated through the sinogram prediction module, the density field is consistently refined in the second module using local and non-local geometrical priors. With these two core modules, we show that IntraTomo significantly outperforms existing approaches on several ill-posed inverse problems, such as limited angle tomography with a range of 45 degrees, sparse view tomographic reconstruction with as few as eight views, or super-resolution tomography with eight times increased resolution. The experiments on simulated and real data show that our approach can achieve results of unprecedented quality.',
  abstractZh:
    '我们提出 IntraTomo——一个融合基于学习与基于模型两类方法优势的强大框架，用于求解计算机断层扫描（CT）中高度病态的逆问题。IntraTomo 由两个核心模块迭代组成：新颖的正弦图预测模块与几何细化模块。在第一个模块中，未知密度场被表示为由深度神经网络参数化的连续可微函数，并以自监督方式从不完整或/和退化的输入正弦图中学习；随后在第二个模块中，利用局部与非局部几何先验对估计出的密度场进行一致性细化。凭借这两个模块，IntraTomo 在多个病态逆问题上显著超越现有方法：45 度有限角断层重建、少至 8 个视角的稀疏视角重建，以及 8 倍超分辨率断层重建。模拟与真实数据上的实验表明，本方法能够取得前所未有的重建质量。',
  highlights: [
    'Novel self-supervised tomographic reconstruction framework that uses only the object’s own projections as training data — the first to combine learning-based and model-based approaches in a self-supervised fashion',
    'Coordinate-based network as a sinogram prediction prior, embedded in a forward-backward optimization with local (TV) and non-local geometric refinement',
    'State-of-the-art results on limited-angle (45°), sparse-view (as few as 8 views), and 8× super-resolution tomography, on 2D/3D simulated and real CT data',
    'Also solves inverse problems directly in projection space: sinogram extrapolation, inpainting, super-resolution, and denoising',
  ],
  highlightsZh: [
    '新颖的自监督断层重建框架——仅用物体自身投影作为训练数据，首个以自监督方式结合学习法与模型法的工作',
    '以坐标网络作为正弦图预测先验，嵌入含局部（TV）与非局部几何细化的前向-后向优化框架',
    '在 45° 有限角、少至 8 视角的稀疏采样与 8 倍超分辨率断层重建上达到 SOTA，覆盖 2D/3D 模拟与真实 CT 数据',
    '还能直接在投影域求解逆问题：正弦图外推、修补、超分辨率与去噪',
  ],
  pdf: '/uploads/papers/intratomo.pdf',
  code: 'https://github.com/vccimaging/intratomo',
  bibtex: `@inproceedings{Zang2021IntraTomo,
  author    = {Zang, Guangming and Idoughi, Ramzi and Li, Rui and Wonka, Peter and Heidrich, Wolfgang},
  title     = {{IntraTomo}: Self-supervised Learning-based Tomography via Sinogram Synthesis and Prediction},
  booktitle = {Proceedings of the IEEE/CVF International Conference on Computer Vision (ICCV)},
  pages     = {1960--1970},
  year      = {2021}
}`,
}

export default pub
