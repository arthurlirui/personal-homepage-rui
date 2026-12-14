import type { Publication } from './types'
import { me } from './types'

// CWC-DNERF: Compact Dynamic Neural Radiance Field VIA Discrete Wavelet Transform And Learnable Codebooks
const pub: Publication = {
  id: 'cwc-dnerf',
  title: 'CWC-DNERF: Compact Dynamic Neural Radiance Field VIA Discrete Wavelet Transform And Learnable Codebooks',
  authors: ['Yaojian Xu', me + '†', 'Qiudan Zhang', 'Longhao Zou', 'Qiong Liu', 'Xu Wang'],
  venue: 'IEEE International Conference on Image Processing (ICIP)',
  venueShort: 'ICIP 2025',
  year: 2025,
  type: 'conference',
  featured: true,
  ccf: 'C',
  abstract:
    'Neural radiance fields have significantly advanced dynamic scene reconstruction and novel view synthesis. However, relying on multiple implicit multi-layer perceptrons for reconstructing dynamic scenes is computationally expensive. Recent methods have alleviated this challenge by introducing explicit data structures, such as voxel grids and feature planes, but these significantly increase storage demands and complicate network transmission. We propose Cwc-DNeRF, a compact dynamic NeRF representation that leverages discrete wavelet transform (DWT) and learnable codebooks to achieve superior storage efficiency while maintaining competitive rendering quality compared to K-Planes. In Stage I, DWT and trainable masks are employed to optimize parameter efficiency, resulting in sparse space planes. In Stage II, learnable codebooks are introduced for the space-time planes to merge redundant spatio-temporal features, further reducing the storage demand. Additionally, a data compression pipeline is applied to compress both sparse space plane parameters and codebooks. Experimental results on D-NeRF and DyNeRF datasets show that our method achieves state-of-the-art rendering quality within a 10MB storage budget while retaining the benefits of explicit feature planes. († corresponding author)',
  abstractZh:
    '神经辐射场显著推动了动态场景重建与新视角合成，但依赖多个隐式多层感知机重建动态场景的计算开销高昂。近期方法通过引入体素网格、特征平面等显式数据结构缓解了这一问题，却大幅增加了存储负担、令网络传输变得复杂。我们提出 Cwc-DNeRF——一种紧凑的动态 NeRF 表征，利用离散小波变换（DWT）与可学习码本实现卓越的存储效率，同时保持与 K-Planes 相当的渲染质量。第一阶段以 DWT 与可训练掩码优化参数效率，得到稀疏空间平面；第二阶段为时空平面引入可学习码本，合并冗余的时空特征进一步降低存储需求；最后通过数据压缩管线（8 位量化、游程编码、Huffman 编码与 LZMA）压缩稀疏空间平面参数与码本。在 D-NeRF 与 DyNeRF 数据集上的实验表明：本方法在 10MB 存储预算内达到 SOTA 渲染质量，同时保留显式特征平面的优势。（† 通讯作者）',
  highlights: [
    'Two-stage compression: DWT with trainable binary masks zeroes over 90% of space-plane parameters without quality degradation',
    'Learnable codebooks replace space-time plane parameters, merging redundant spatio-temporal features unique to dynamic scenes',
    'Full data compression pipeline (8-bit casting, RLE, Huffman, LZMA) on top of learned sparsity',
    'State-of-the-art rendering quality within a 10MB storage budget on D-NeRF and DyNeRF — about 20× model size compression versus K-Planes',
  ],
  highlightsZh: [
    '两阶段压缩：DWT + 可训练二值掩码，在几乎不掉质量的前提下将空间平面参数置零超 90%',
    '可学习码本取代时空平面参数，合并动态场景特有的冗余时空特征',
    '在学习到的稀疏性之上叠加完整压缩管线（8 位量化、游程编码、Huffman、LZMA）',
    '在 D-NeRF 与 DyNeRF 上以 10MB 存储预算达到 SOTA 渲染质量——较 K-Planes 压缩约 20 倍',
  ],
  doi: 'https://doi.org/10.1109/ICIP55913.2025.11084343',
  teaser: '/uploads/teasers/cwc-dnerf.png',
  pdf: '/uploads/papers/cwc-dnerf.pdf',
  bibtex: `@inproceedings{Xu2025CwcDNeRF,
  author    = {Xu, Yaojian and Li, Rui and Zhang, Qiudan and Zou, Longhao and Liu, Qiong and Wang, Xu},
  title     = {{CWC-DNeRF}: Compact Dynamic Neural Radiance Field via Discrete Wavelet Transform and Learnable Codebooks},
  booktitle = {Proceedings of the IEEE International Conference on Image Processing (ICIP)},
  pages     = {331--336},
  year      = {2025},
  doi       = {10.1109/ICIP55913.2025.11084343}
}`,
}

export default pub
