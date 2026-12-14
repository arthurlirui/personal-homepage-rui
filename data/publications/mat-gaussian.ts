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
  figures: [
    {
      src: '/uploads/figures/mat-gaussian/fig1.png',
      caption:
        'Dynamic X-ray novel-view synthesis on the Sugar scene at dissolution stages T = 0.1/0.5/0.9: sharper material interfaces, richer internal details, and projections closer to ground truth than baselines.',
      captionZh:
        'Sugar 场景溶解过程（T = 0.1/0.5/0.9）的动态 X 射线新视角合成：材料界面更锐利、内部细节更丰富，投影更贴近真值。',
    },
    {
      src: '/uploads/figures/mat-gaussian/fig2.png',
      caption:
        'Real crystal-sugar and lentils/lupin-seeds scans: 3D renderings at four moments plus sagittal-slice comparisons against X²-Gaussian — our side keeps evolving interfaces clean.',
      captionZh:
        '真实水晶糖与扁豆/羽扇豆扫描：四个时刻的三维渲染与矢状位切片对比（左：本方法，右：X²-Gaussian）——演化界面始终干净锐利。',
    },
  ],
  formulas: [
    {
      latex: 'h_i(t) = F_\\theta\\!\\left( \\gamma^{L_\\mu}(\\mu_i) \\,\\|\\, \\gamma^{L_t}(t) \\right), \\quad \\begin{aligned} \\Delta\\mu_i &= \\varphi_\\mu(h_i(t)), \\; \\Delta r_i = \\varphi_r(h_i(t)) \\\\ \\Delta s_i &= \\varphi_s(h_i(t)), \\; \\Delta\\rho_i = \\varphi_\\rho(h_i(t)) \\end{aligned}',
      label: 'Eq. 8–9',
      caption:
        'Continuous Gaussian Deformation Field: a shared MLP encodes Fourier features of the canonical center and timestamp, and four lightweight heads predict time-dependent position, rotation, scale, and density — one shared canonical field serves all timestamps.',
      captionZh:
        '连续高斯形变场：共享 MLP 编码规范中心与时间戳的傅里叶特征，四个轻量预测头分别输出随时间变化的位置、旋转、尺度与密度——一套规范场服务所有时刻。',
    },
    {
      latex: '\\bar{g}_i \\leftarrow \\beta\\, \\bar{g}_i + (1 - \\beta)\\, g_i(t), \\qquad \\bar{g}_i > \\tau_{\\text{mat}} \\Rightarrow \\text{densify}',
      label: 'Eq. 13',
      caption:
        'Temporal Material Interface Densification (TMID): local density contrast g_i over deformation-aware KNN neighborhoods is accumulated across updates with decay β; persistently high contrast (ḡ_i > τ_mat) marks moving material boundaries and triggers Gaussian splitting.',
      captionZh:
        '时序材料界面致密化（TMID）：在形变感知的 KNN 邻域上计算局部密度对比 g_i 并以衰减系数 β 跨更新累积；持续高对比（ḡ_i > τ_mat）标记运动中的材料边界并触发高斯分裂。',
    },
    {
      latex: '\\mathcal{L} = \\left\\| \\hat{I}^t - I^t \\right\\| + \\lambda_1 \\left( 1 - \\mathrm{SSIM}(\\hat{I}^t, I^t) \\right) + \\lambda_2 \\left\\| S(\\hat{I}^t) - S(I^t) \\right\\| + \\lambda_3\\, \\mathcal{L}_{\\text{DINOv3}}',
      label: 'Eq. 15',
      caption:
        'Projection-domain training without ground-truth dynamic volumes: pixel reconstruction, structural similarity, Sobel edge agreement, and DINOv3 perceptual features supervise the deformed Gaussians end-to-end.',
      captionZh:
        '无需动态体真值的投影域训练：像素重建、结构相似性、Sobel 边缘一致性与 DINOv3 感知特征共同端到端监督形变后高斯。',
    },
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
