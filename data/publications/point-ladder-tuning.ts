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
  teaser: '/uploads/teasers/point-ladder-tuning.png',
  pdf: '/uploads/papers/point-ladder-tuning.pdf',
  code: 'https://github.com/JunLinChang/ECCV2026-PLT',
  showcaseSlug: 'point-ladder-tuning',
  bibtex: `@inproceedings{Chang2026PointLadderTuning,
  author    = {Chang, Junlin and Zou, Longhao and Li, Rui},
  title     = {Point Ladder Tuning: Parameter-Efficient Hierarchical Adaptation for {3D} Point Cloud Understanding},
  booktitle = {European Conference on Computer Vision (ECCV)},
  year      = {2026},
  note      = {arXiv:2607.19171}
}`,
}

export default pub
