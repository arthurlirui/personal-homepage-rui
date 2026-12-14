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
  pdf: '/uploads/papers/cluster-sensing-superpixel.pdf',
  bibtex: `@inproceedings{Li2016ClusterSensing,
  author    = {Li, Rui and Fang, Lu},
  title     = {Cluster Sensing Superpixel and Grouping},
  booktitle = {Proceedings of the IEEE Conference on Computer Vision and Pattern Recognition Workshops (CVPRW)},
  pages     = {1350--1358},
  year      = {2016}
}`,
}

export default pub
