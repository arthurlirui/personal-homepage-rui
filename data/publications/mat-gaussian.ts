import type { Publication } from './types'
import { me } from './types'

// MAT-Gaussian: Material-Aware Temporal Gaussian Field for Continuous-Time Tomographic Reconstruction
const pub: Publication = {
  id: 'mat-gaussian',
  title:
    'MAT-Gaussian: Material-Aware Temporal Gaussian Field for Continuous-Time Tomographic Reconstruction',
  authors: ['Yaojian Xu', me + '†', 'Zhiye Tang', 'Longhao Zou', 'Qiudan Zhang', 'Xu Wang'],
  venue: 'AAAI Conference on Artificial Intelligence',
  venueShort: 'AAAI 2027',
  year: 2027,
  type: 'conference',
  featured: true,
  ccf: 'A',
  csrankings: true,
  abstract:
    'Dynamic CT reconstruction is challenged by the coupling of acquisition angle and time, the entanglement of geometric deformation and material density evolution, and the inherent depth ambiguity that blurs time-varying boundaries. We propose MAT-Gaussian, a continuous-time Gaussian framework that learns a shared canonical field with a deformation network to predict time-dependent position, rotation, scale, and density, enabling temporally consistent reconstruction at arbitrary time instants. A filtered coarse-volume initialization stabilizes the ill-posed optimization, and the proposed Temporal Material Interface Densification (TMID) adaptively allocates Gaussians to evolving attenuation boundaries. Trained entirely with projection-domain losses without ground-truth dynamic volumes, MAT-Gaussian achieves an average PSNR of 39.81 dB and 0.9657 SSIM on five aperiodic real-world scenes, surpassing the strongest competitor by 2.01 dB while requiring substantially less training time and storage. († corresponding author)',
  abstractZh:
    '动态 CT 重建面临三大难题：采集角度与时间的耦合、几何形变与材料密度演化的纠缠、以及模糊时变边界的固有深度歧义。我们提出 MAT-Gaussian——一个连续时间高斯框架，学习共享的规范场并借助形变网络预测随时间变化的位置、旋转、尺度与密度，从而在任意时刻实现时间一致的重建。滤波粗体初始化稳定了病态优化；时序材料界面致密化（TMID）将高斯自适应地分配到不断演进的衰减边界上。在完全不含动态体真值、仅用投影域损失训练的条件下，MAT-Gaussian 在五个非周期真实场景上取得平均 39.81 dB PSNR 与 0.9657 SSIM，超越最强对比方法 2.01 dB，且训练时间与存储开销大幅降低。（† 通讯作者）',
  highlights: [
    'Continuous-time Gaussian framework with a shared canonical field and deformation network, jointly modeling geometric deformation and material density evolution for aperiodic dynamic CT',
    'Temporal Material Interface Densification (TMID): accumulates deformation-aware density contrast over time and adaptively allocates Gaussians to evolving material boundaries',
    'Projection-domain training protocol (structural, edge, and perceptual losses) removes the need for ground-truth dynamic volumes',
    'State-of-the-art on five real-world aperiodic scenes (dissolution, fluid flow, etc.): 39.81 dB average PSNR, +2.01 dB over the strongest competitor, with substantially less training time and storage',
  ],
  highlightsZh: [
    '连续时间高斯框架：共享规范场 + 形变网络，联合建模几何形变与材料密度演化，面向非周期动态 CT',
    '时序材料界面致密化（TMID）：跨时间累积形变感知的密度对比证据，将高斯自适应分配到不断演进的材料边界',
    '投影域训练协议（结构、边缘与感知损失）彻底摆脱对动态体真值的依赖',
    '在五个非周期真实场景（溶解、流体等）上达到 SOTA：平均 PSNR 39.81 dB，超越最强对比方法 2.01 dB，训练时间与存储开销大幅降低',
  ],
  teaser: '/uploads/teasers/mat-gaussian.gif',
  pdf: '/uploads/papers/mat-gaussian.pdf',
  // code: 'https://github.com/arthurlirui/xxx',
  showcaseSlug: 'ct-tomography',
  blogId: 'mat-gaussian-dynamic-ct',
  bibtex: `@inproceedings{xu2027matgaussian,
  title     = {MAT-Gaussian: Material-Aware Temporal Gaussian Field for Continuous-Time Tomographic Reconstruction},
  author    = {Xu, Yaojian and Li, Rui and Tang, Zhiye and Zou, Longhao and Zhang, Qiudan and Wang, Xu},
  booktitle = {Proceedings of the AAAI Conference on Artificial Intelligence (AAAI)},
  year      = {2027}
}`,
}

export default pub
