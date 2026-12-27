import type { Publication } from './types'
import { me } from './types'

// Cluster Sensing Superpixel and Grouping
const pub: Publication = {
  id: 'cluster-sensing-superpixel',
  title: 'Cluster Sensing Superpixel and Grouping',
  authors: [me + '*', 'Lu Fang'],
  venue: 'CVPR Workshop',
  venueShort: 'CVPRW 2016',
  year: 2016,
  showcaseSlug: 'cluster-sensing-superpixel',
  type: 'conference',
  featured: true,
  abstract:
    'Superpixel algorithms have shown significant potential in computer vision applications since they can be used to accelerate other computationally demanding algorithms. However, in contrast to the original purpose of superpixels, many upper layer methods still suffer from computational problems when incorporating superpixel for speedup. In this paper, we present a cluster sensing superpixel (CSS) method to efficiently generate superpixel bricks. Based on the insight of pixel density, cluster centers generally have properties of representativeness (i.e., local maximal pixel density) and isolation (i.e., large distance from other cluster centers). Our CSS method efficiently identifies ideal cluster centers via utilizing pixel density. We also integrate superpixel cues into a bipartite graph segmentation framework and apply it to microscopy image segmentation. Extensive experiments show that our CSS method achieves impressive efficiency, being approximately five times faster than the state-of-the-art methods and having comparable performance in terms of the standard metrics. Application on microscopy image segmentation also benefits from our efficient implementation.',
  abstractZh:
    '超像素算法能够加速许多计算密集型的视觉算法，因而在计算机视觉中潜力巨大。然而与超像素的初衷相悖，许多上层算法在引入超像素做加速时仍受计算问题困扰。本文提出聚类感知超像素（Cluster Sensing Superpixel, CSS）方法以高效生成超像素块。基于像素密度的洞察：理想聚类中心既具代表性（局部像素密度极大），又具孤立性（与其他聚类中心距离较远）。CSS 利用像素密度高效定位理想聚类中心，并进一步将超像素线索融入二部图分割框架，应用于显微图像分割。大量实验表明，CSS 在标准指标上与现有方法性能相当的同时，速度快约五倍；显微图像分割应用同样受益于这一高效实现。',
  highlights: [
    'Reveals pixel density as a powerful low-level metric that separates boundaries, smooth regions, textures, and noise in a single channel',
    'Cluster sensing: identifies superpixel centers by density peaks with representativeness and isolation, aggregating pixels via kernelized distance metrics',
    'Runs at approximately 60 fps on modest-size images — five times faster than the state of the art (20× faster than SLIC) with comparable standard metrics',
    'Integrates superpixel cues into a bipartite graph segmentation framework, applied to microscopy image segmentation',
  ],
  highlightsZh: [
    '揭示像素密度是强大的底层度量：单通道即可区分边界、平滑区域、纹理与噪声',
    '聚类感知：以密度峰值（代表性与孤立性）定位超像素中心，用核化距离度量聚合像素',
    '中等分辨率图像上约 60 fps——比当时最快方法快 5 倍（比 SLIC 快 20 倍），标准指标性能相当',
    '将超像素线索融入二部图分割框架，成功应用于显微图像分割',
  ],
  figures: [
    {
      src: '/uploads/figures/cluster-sensing-superpixel/fig1.png',
      caption:
        'Visual comparison with state-of-the-art superpixel methods (TP, SLIC, SEEDS, LSC) at 400/600/800/1000 superpixels (top to bottom): CSS produces regular, homogeneous bricks with boundary adherence.',
      captionZh:
        '与 SOTA 超像素方法（TP、SLIC、SEEDS、LSC）在 400/600/800/1000 超像素数下的视觉对比（自上而下）：CSS 生成的超像素块规则、均匀且贴合边界。',
    },
    {
      src: '/uploads/figures/cluster-sensing-superpixel/fig2.png',
      caption:
        'Application to microscopy image segmentation: CSS superpixels (columns 2–3) and bipartite-graph grouping results built on CSS cues (column 4).',
      captionZh:
        '显微图像分割应用：CSS 超像素结果（第 2–3 列），以及基于 CSS 线索的二部图分组结果（第 4 列）。',
    },
  ],
  formulas: [
    {
      latex: '\\rho(p) = \\sum_{q \\in N_p} \\delta(p, q)',
      label: 'Eq. 1',
      caption:
        'Pixel density: the accumulation of similarity δ between pixel p and its neighborhood N_p — a single channel that exposes smooth regions, textures, edges, and noise.',
      captionZh:
        '像素密度：像素 p 与邻域 N_p 相似度 δ 的累加——单一通道即可暴露平滑区域、纹理、边界与噪声。',
    },
    {
      latex: '\\delta_s(p,q) = e^{-\\frac{D_s(p,q)^2}{2\\delta_s^2}}, \\qquad \\delta_c(p,q) = e^{-\\frac{D_c(p,q)^2}{2\\delta_c^2}}',
      label: 'Eq. 2–3',
      caption:
        'Gaussian-kernel similarity over spatial and color distances, both mapped to [0, 1] so density has a consistent practical meaning.',
      captionZh:
        '空间与颜色距离的高斯核相似度，均映射到 [0, 1]，使密度具有一致的物理含义。',
    },
    {
      latex: 'd(p, q) = d_c(p, q) + \\lambda\\, d_s(p, q)',
      label: 'Eq. 5',
      caption:
        'Pixel aggregation distance: color term plus a weighted spatial term, where λ controls superpixel compactness — no k-means-style center adjustment needed.',
      captionZh:
        '像素聚合距离：颜色项 + 加权空间项，λ 控制超像素紧凑度——无需 k-means 式的聚类中心反复调整。',
    },
  ],
  pdf: '/uploads/papers/cluster-sensing-superpixel.pdf',
  blogId: 'cluster-sensing-superpixel', // 博文：/blog/cluster-sensing-superpixel
  bibtex: `@inproceedings{Li2016ClusterSensing,
  author    = {Li, Rui and Fang, Lu},
  title     = {Cluster Sensing Superpixel and Grouping},
  booktitle = {Proceedings of the IEEE Conference on Computer Vision and Pattern Recognition Workshops (CVPRW)},
  pages     = {1350--1358},
  year      = {2016}
}`,
}

export default pub
