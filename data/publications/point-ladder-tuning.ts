import type { Publication } from './types'
import { me } from './types'

// Point Ladder Tuning: Parameter-Efficient Hierarchical Adaptation for 3D Point Cloud Understanding
const pub: Publication = {
  id: 'point-ladder-tuning',
  title: 'Point Ladder Tuning: Parameter-Efficient Hierarchical Adaptation for 3D Point Cloud Understanding',
  authors: ['Junlin Chang', 'Longhao Zou', me + '†'],
  venue: 'European Conference on Computer Vision (ECCV)',
  venueShort: 'ECCV 2026',
  year: 2026,
  type: 'conference',
  featured: true,
  ccf: 'B',
  csrankings: true,
  abstract:
    'Aggressive tokenization in pre-trained point-cloud backbones discards fine-grained local geometry, limiting adaptation methods that modulate only coarsened tokens. Point Ladder Tuning (PLT) addresses this through two coupled pathways: a lightweight Hierarchical Ladder Network (HLN) constructs multi-resolution features directly from raw points, while Local–Global Fusion (LGF) integrates these local cues with intermediate pretrained representations. Dynamic Prompt Modulation (DPM) and Latent Semantic Prompting (LSP) then feed instance-aware and global structural cues back into the frozen backbone. PLT therefore follows a construct–fuse–feedback principle, preserving fine-grained geometry while adapting point-cloud models with a small number of trainable parameters. († corresponding author)',
  abstractZh:
    '预训练点云主干的大幅 token 化会丢失细粒度局部几何，限制了仅调制粗糙 token 的适配方法。Point Ladder Tuning（PLT）通过两条协作路径解决这一问题：轻量层次阶梯网络（HLN）直接从原始点云构建多分辨率特征，局部–全局融合（LGF）则将这些局部线索与主干的中间预训练表示相结合。随后，动态提示调制（DPM）与潜在语义提示（LSP）将实例感知信息和全局结构线索反馈给冻结主干。PLT 遵循“构建–融合–反馈”的思路，在保留细粒度几何的同时，以少量可训练参数完成点云模型适配。（† 通讯作者）',
  highlights: [
    'Locality-aware PEFT: a lightweight closed loop — HLN builds a multi-resolution local feature pyramid directly from raw points, bypassing the information loss of aggressive tokenization',
    'Local–Global Fusion aligns and merges local pyramids with intermediate backbone semantics, so local cues gain high-level context',
    'Dynamic Prompt Generator feeds instance-aware multi-scale prompts back into the frozen backbone, plus a lightweight upsampling segmentation head for dense prediction',
    'State of the art with only 2.71% trainable parameters for classification and 7.69% for dense prediction — scaling to merely 0.36% on PointGPT-L',
  ],
  highlightsZh: [
    '局部性感知的 PEFT 闭环：HLN 直接从原始点构建多分辨率局部特征金字塔，绕开激进 token 化的信息损失',
    '局部–全局融合（LGF）将局部金字塔与主干中间语义对齐合并，让局部线索获得高层上下文',
    '动态提示生成器把实例感知的多尺度提示反馈给冻结主干，另配轻量上采样分割头支撑稠密预测',
    '分类仅 2.71%、稠密预测仅 7.69% 可训练参数即达 SOTA——在 PointGPT-L 上更只需 0.36%',
  ],
  figures: [
    {
      src: '/uploads/figures/point-ladder-tuning/fig1.png',
      caption:
        'PLT framework: the frozen pre-trained backbone is wrapped by a closed loop — HLN constructs local pyramids from raw points, LGF fuses them with backbone semantics, and dynamic prompts feed the cues back into the transformer.',
      captionZh:
        'PLT 框架：冻结的预训练主干被一个闭环包裹——HLN 从原始点构建局部金字塔，LGF 与主干语义融合，动态提示再把线索反馈回 transformer。',
    },
    {
      src: '/uploads/figures/point-ladder-tuning/fig2.png',
      caption:
        't-SNE of test-set features on ScanObjectNN: PLT forms more compact and better-separated clusters than full fine-tuning and point-cloud PEFT baselines.',
      captionZh:
        'ScanObjectNN 测试集特征 t-SNE：相比全量微调与点云 PEFT 基线，PLT 的特征簇更紧凑、分离更彻底。',
    },
  ],
  formulas: [
    {
      latex: '\\hat{f}^j_{c_i} = \\varphi\\!\\left( f^j_{c_i};\\; (p_{c_i} - p^j_{c_i}) \\right), \\qquad f\'_{c_i} = f_{c_i} + \\rho\\!\\left( h_{\\Theta}\\left( [\\hat{f}^1_{c_i}; \\ldots; \\hat{f}^k_{c_i}] \\right) \\right)',
      label: 'Eq. 2–3',
      caption:
        'Hierarchical Ladder Network: PointNet-style aggregation over kNN neighborhoods builds multi-resolution local features directly from raw points — recovering the fine geometry discarded by the backbone’s tokenization.',
      captionZh:
        '层次阶梯网络：在 kNN 邻域上做 PointNet 式聚合，直接从原始点构建多分辨率局部特征——找回被主干 token 化丢弃的精细几何。',
    },
    {
      latex: 'p = \\gamma \\cdot \\frac{1}{n} \\sum_{i=1}^{n} F_o^i + \\beta,',
      label: 'Eq. 5',
      caption:
        'Dynamic Prompt Generation: the fused feature F_o is mean-pooled and modulated by learnable scale/shift (γ, β), producing instance-aware multi-scale prompts that reuse LGF weights for dimension alignment.',
      captionZh:
        '动态提示生成：融合特征 F_o 经均值池化与可学习缩放/平移（γ, β）调制，生成实例感知的多尺度提示，并复用 LGF 权重对齐维度。',
    },
    {
      latex: 'x_l = L_l\\left( [T_{\\mathrm{cls}};\\; P;\\; T_g] \\right)',
      label: 'Eq. 6',
      caption:
        'Prompt injection: multi-scale prompts P are concatenated with the original tokens at every transformer layer of the frozen backbone, conditioning global representations without altering the architecture.',
      captionZh:
        '提示注入：多尺度提示 P 在冻结主干的每层 transformer 与原 token 拼接，在不改动架构的前提下调制全局表征。',
    },
  ],
  teaser: '/uploads/teasers/point-ladder-tuning.png',
  pdf: '/uploads/papers/point-ladder-tuning.pdf',
  code: 'https://github.com/JunLinChang/ECCV2026-PLT',
  showcaseSlug: 'point-ladder-tuning',
  blogId: 'point-ladder-tuning', // 博文：/blog/point-ladder-tuning
  bibtex: `@inproceedings{Chang2026PointLadderTuning,
  author    = {Chang, Junlin and Zou, Longhao and Li, Rui},
  title     = {Point Ladder Tuning: Parameter-Efficient Hierarchical Adaptation for {3D} Point Cloud Understanding},
  booktitle = {European Conference on Computer Vision (ECCV)},
  year      = {2026},
  note      = {arXiv:2607.19171}
}`,
}

export default pub
