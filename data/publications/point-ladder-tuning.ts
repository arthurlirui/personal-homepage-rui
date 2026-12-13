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
  teaser: '/uploads/teasers/point-ladder-tuning.png',
  pdf: '/uploads/papers/point-ladder-tuning.pdf',
  code: 'https://github.com/JunLinChang/ECCV2026-PLT',
  showcaseSlug: 'point-ladder-tuning',
}

export default pub
