import type { Showcase } from './types'

// Point Ladder Tuning (ECCV 2026) — 论文原文图 1 展示整体架构与 LGF 模块。
const showcase: Showcase = {
  id: 'point-ladder-tuning',
  category: 'paper',
  kind: "paper",
  abstract: "A parameter-efficient hierarchical adaptation framework for 3D point-cloud understanding: a construct-fuse-feedback ladder network builds multi-resolution features from raw points, local-global fusion aligns them with frozen backbone features, and dynamic prompts modulate every transformer layer.",
  abstractZh: "面向三维点云理解的高效参数分层适配框架：构建-融合-反馈阶梯网络从原始点云构建多分辨率特征，局部-全局融合将其与冻结主干中间特征对齐，动态提示再调制每一层 transformer。",
  keywords: ["Parameter-Efficient Fine-Tuning","3D Point Clouds","Hierarchical Adaptation","Dynamic Prompts","3D Understanding"],
  researchDirections: ["inside-out-reconstruction","computational-imaging"],
  date: '2026-12',
  title: 'Point Ladder Tuning',
  titleZh: 'Point Ladder Tuning（PLT）',
  tagline:
    'Parameter-efficient adaptation for 3D point cloud understanding: reconstructing multi-resolution geometry and fusing it with frozen backbone features (ECCV 2026).',
  taglineZh:
    '面向三维点云理解的参数高效适配：重建多分辨率几何特征，并将其与冻结主干的全局表示融合（ECCV 2026）。',
  tags: ['ECCV 2026', 'Point Cloud', 'Parameter-Efficient Fine-Tuning', 'Hierarchical Features'],
  cover: {
    type: 'image',
    src: '/uploads/showcase/plt-overview.png',
    alt: 'PLT architecture with a frozen point-cloud backbone, trainable hierarchical ladder layers, and local-global fusion.',
    altZh: 'PLT 整体架构：冻结的点云 Transformer 主干、可训练的层次阶梯网络与局部-全局融合模块。',
    caption: 'Figure 1 of the paper: PLT overall architecture and Local-Global Fusion (LGF).',
    captionZh: '论文图 1：PLT 整体架构与局部-全局融合（LGF）模块。',
  },
  links: [
    { label: 'ECCV 2026 Paper', href: '/publications/point-ladder-tuning', icon: 'paper' },
    { label: 'Code', href: 'https://github.com/JunLinChang/ECCV2026-PLT', icon: 'github' },
  ],
  sections: [
    {
      title: 'Overview',
      titleZh: '项目概览',
      blocks: [
        {
          type: 'paragraph',
          text: 'Pre-trained point-cloud backbones aggressively tokenize and downsample raw points, for example from 2,048 points to 128 tokens. This preserves global semantics but discards fine-grained geometry needed for recognition and dense prediction. PLT introduces a locality-aware parameter-efficient fine-tuning framework that recovers multi-resolution geometric details from raw points while keeping the pre-trained backbone frozen.',
          textZh:
            '预训练点云主干会对原始点进行大规模的 token 化与降采样，例如将 2,048 个点压缩为 128 个 token。这一过程保留了全局语义，却丢失了识别与稠密预测所需的细粒度几何。PLT 提出面向局部几何的参数高效微调框架，在冻结预训练主干的同时，直接从原始点云恢复多分辨率几何细节。',
        },
        {
          type: 'metrics',
          items: [
            { label: 'ScanObjectNN 可训练参数', labelEn: 'ScanObjectNN trainable parameters', value: '1.01M', valueEn: '1.01M' },
            { label: 'HLN 尺度层级', labelEn: 'HLN resolution levels', value: '256 / 512 / 1024', valueEn: '256 / 512 / 1024' },
            { label: '主干参数', labelEn: 'Pre-trained backbone', value: '冻结', valueEn: 'Frozen' },
            { label: '实例级提示', labelEn: 'Instance-aware prompts', value: 'DPM + LSP', valueEn: 'DPM + LSP' },
          ],
        },
      ],
    },
    {
      title: 'Construct: Hierarchical Local Geometry',
      titleZh: '构建：层次化局部几何',
      blocks: [
        {
          type: 'paragraph',
          text: 'The Hierarchical Ladder Network (HLN) performs progressive set abstraction and feature propagation to build local representations at 256, 512, and 1,024 centroids. Geometries from every scale also supervise compact latent z vectors through a shared point encoder, retaining complementary details instead of relying on a single heavily downsampled representation.',
          textZh:
            '层次阶梯网络（HLN）通过逐级集合抽象与特征传播，构建质心数为 256、512 和 1,024 的局部表示。各尺度的几何特征还经共享点编码器监督紧凑的潜在向量 z，避免仅依赖单一的大幅降采样表示，从而保留互补的空间细节。',
        },
        {
          type: 'bullets',
          items: [
            'Construct multi-resolution point features directly from raw points',
            'Propagate features between adjacent ladder scales to connect local and coarse context',
            'Supervise compact latent representations at every resolution',
          ],
          itemsZh: [
            '直接从原始点云构建多分辨率的点特征',
            '在相邻阶梯尺度间传播特征，联结局部与粗糙粒度的上下文',
            '在各分辨率上监督紧凑的潜在表示',
          ],
        },
      ],
    },
    {
      title: 'Fuse & Feedback: Adapting the Frozen Backbone',
      titleZh: '融合与反馈：适配冻结主干',
      blocks: [
        {
          type: 'paragraph',
          text: 'Local-Global Fusion (LGF) combines projected global tokens with local tokens through adaptive aggregation. It enhances global descriptors gated by local ones and local descriptors gated by global ones, producing multi-scale tokens that retain both detailed geometry and backbone semantics.',
          textZh:
            '局部-全局融合（LGF）通过自适应聚合，将投影后的全局 token 与局部 token 相结合。它分别用局部描述符调制全局表示、用全局描述符调制局部表示，生成同时保留细粒度几何与主干语义的多尺度 token。',
        },
        {
          type: 'paragraph',
          text: 'Dynamic Prompt Modulation (DPM) transforms these fused tokens into instance-aware prompts injected into the frozen Transformer layers, modulating self-attention to guide global feature refinement. In parallel, Latent Semantic Prompting (LSP) introduces latent z vectors as explicit prompts for intermediate layers, improving training stability and adaptation efficiency. Together these pathways complete the construct-fuse-feedback loop.',
          textZh:
            '动态提示调制（DPM）将融合后的多尺度 token 转换为实例感知提示，注入冻结的 Transformer 层并调制自注意力，引导全局特征优化。与此同时，潜在语义提示（LSP）将潜在向量 z 作为显式提示引入中间层，提升训练稳定性与适配效率。两条路径共同完成“构建-融合-反馈”闭环。',
        },
        {
          type: 'image',
          media: {
            type: 'image',
            src: '/uploads/showcase/plt-overview.png',
            alt: 'The overall PLT architecture and the local-global fusion module, including global and local descriptors and multi-scale tokens.',
            altZh: 'PLT 整体架构及局部-全局融合模块，展示全局与局部描述符以及多尺度 token。',
            caption: 'The original method diagram: adaptive local-global fusion coupled with hierarchical adaptation.',
            captionZh: '论文原方法图：自适应局部-全局融合与层次化模型适配。',
          },
        },
      ],
    },
  ],
}

export default showcase
