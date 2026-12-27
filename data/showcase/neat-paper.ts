import type { Showcase } from './types'

// 【论文介绍】NeAT: Neural Adaptive Tomography (SIGGRAPH 2022)
// 图均截自论文 PDF（public/uploads/papers/neat.pdf），按图注位置裁剪，
// 存于 public/uploads/showcase/neat/；封面为论文 teaser（uploads/teasers/neat2.png）。
const showcase: Showcase = {
  id: 'neat-paper',
  category: 'paper',
  kind: "paper",
  abstract: "NeAT (Neural Adaptive Tomography) is the first adaptive, hierarchical neural rendering pipeline for tomographic reconstruction. It combines neural features with an adaptive sparse octree and a differentiable X-ray image formation model, reconstructing a full 3D cone-beam volume in about 45 minutes while outperforming optimization-based tomography solvers.",
  abstractZh: "NeAT（神经自适应层析）是面向层析重建的首个自适应、层次化神经渲染管线。它将神经特征与自适应稀疏八叉树及可微 X 射线成像模型相结合，在约 45 分钟内完成整块三维锥束重建，重建质量优于基于优化的层析求解器。",
  keywords: ["Neural Adaptive Tomography","Differentiable Volume Rendering","Sparse Octree","Self-Calibration","CT Reconstruction"],
  researchDirections: ["inside-out-reconstruction","computational-imaging"],
  date: '2022-07',
  title: 'NeAT: Neural Adaptive Tomography',
  titleZh: 'NeAT：神经自适应层析成像',
  tagline:
    'The first adaptive, hierarchical neural rendering pipeline for tomography: full 3D cone-beam reconstruction in ~45 minutes instead of NeRF’s ~24 hours.',
  taglineZh:
    '首个自适应、层次化的层析成像神经渲染管线：整块三维锥束重建约 45 分钟完成，而 NeRF 需要约 24 小时。',
  tags: ['SIGGRAPH 2022', 'Neural Rendering', 'CT Reconstruction', 'Octree', 'Differentiable Rendering'],
  cover: {
    type: 'image',
    src: '/uploads/teasers/neat2.png',
    alt: 'NeAT teaser: X-ray images and initial calibration, the neural adaptive tomography representation, and the reconstructed 3D geometry with optimized calibration',
    altZh: 'NeAT teaser：X-ray 图像与初始标定、神经自适应层析表征、重建出的三维几何与优化后标定',
  },
  links: [
    { label: 'Paper PDF', href: '/uploads/papers/neat.pdf', icon: 'pdf' },
    { label: 'ACM Digital Library', href: 'https://dl.acm.org/doi/10.1145/3528223.3530121', icon: 'paper' },
    { label: 'arXiv', href: 'https://arxiv.org/abs/2202.02171', icon: 'external' },
    { label: 'Code', href: 'https://github.com/darglein/NeAT', icon: 'github' },
  ],
  sections: [
    {
      title: 'Abstract',
      titleZh: '摘要',
      blocks: [
        {
          type: 'paragraph',
          text: 'We present Neural Adaptive Tomography (NeAT), the first adaptive, hierarchical neural rendering pipeline for multi-view inverse rendering. Through a combination of neural features with an adaptive explicit representation, we achieve reconstruction times far superior to existing neural inverse rendering methods. The adaptive explicit representation improves efficiency by facilitating empty space culling and concentrating samples in complex regions, while the neural features act as a neural regularizer for the 3D reconstruction. The NeAT framework is designed specifically for the tomographic setting, which consists only of semi-transparent volumetric scenes instead of opaque objects. In this setting, NeAT outperforms the quality of existing optimization-based tomography solvers while being substantially faster.',
          textZh:
            '我们提出 Neural Adaptive Tomography（NeAT），首个自适应、层次化的多视角逆渲染神经管线。通过将神经特征与自适应显式表征相结合，重建速度远超现有神经逆渲染方法：显式表征支持空白空间剔除、把采样集中到复杂区域，神经特征则充当三维重建的神经正则化器。NeAT 专为半透明体场景的断层成像设定而设计；在该设定下，其重建质量超越现有基于优化的断层重建求解器，同时速度快得多。（ACM Transactions on Graphics 41(4)，SIGGRAPH 2022）',
        },
      ],
    },
    {
      title: 'Motivation',
      titleZh: '研究动机',
      blocks: [
        {
          type: 'paragraph',
          text: 'Tomographic reconstruction estimates the 3D structure of a sample from its 2D X-ray projections. Filtered backprojection (FBP/FDK) is fast and accurate, but only when hundreds of uniformly spaced, low-noise projections are available. Once the problem becomes ill-posed (sparse views to cut X-ray dose, limited angular coverage, noisy detectors), analytic methods collapse, and iterative solvers with TV regularization take tens of minutes of carefully tuned CPU computation. Neural implicit representations (NeRF-style MLPs) improve quality but need hours of training, and prior works in tomography only handle 2D parallel-beam slices, not the full 3D cone-beam data used in real scanners.',
          textZh:
            '层析重建从一系列二维 X-ray 投影估计样品的三维结构。滤波反投影（FBP/FDK）快而准，但前提是有数百个均匀分布、低噪声的投影。一旦问题变成病态（为降低 X-ray 剂量而稀疏视角、角度覆盖受限、探测器噪声大），解析方法立刻失效；带 TV 正则的迭代求解器虽能撑住，却要几十分钟精调参数的 CPU 计算。NeRF 式的神经隐式表征能提升质量，但训练动辄数小时，且此前的层析工作只处理二维平行束切片，无法应对真实扫描仪的三维锥束数据。',
        },
        {
          type: 'bullets',
          items: [
            'Sparse-view & limited-angle CT: FDK produces heavy artifacts, iterative solvers are slow and hyper-parameter sensitive',
            'Neural implicit methods (COIL, IntraTomo-style): high quality, but hours of training and 2D slices only',
            'Goal: full 3D cone-beam reconstruction in minutes, with quality beyond optimization-based solvers',
          ],
          itemsZh: [
            '稀疏视角与有限角度 CT：FDK 伪影严重，迭代求解器又慢又依赖调参',
            '神经隐式方法（COIL、IntraTomo 一系）：质量高，但训练以小时计且仅限二维切片',
            '目标：分钟级完成整块三维锥束重建，质量超过基于优化的求解器',
          ],
        },
      ],
    },
    {
      title: 'Method',
      titleZh: '方法',
      blocks: [
        {
          type: 'paragraph',
          text: 'NeAT represents the scene as a sparse octree, where each leaf node holds a regular grid of 8-dimensional neural features. A shared, tiny decoder MLP (3 layers × 64 neurons, only 4,801 parameters) maps the trilinearly interpolated feature vector to a physically meaningful density value. Given the X-ray input images, the neural features are optimized by differentiable volume rendering based on a log-space Beer-Lambert line integral; during optimization the octree structure itself is refined and empty leaves are culled.',
          textZh:
            'NeAT 把场景表示为一棵稀疏八叉树：每个叶子节点内嵌一个 8 维神经特征的规则网格，由一个共享的微型解码器 MLP（3 层 × 64 神经元，仅 4,801 个参数）把三线性插值后的特征向量映射为物理上有意义的密度值。给定 X-ray 输入图像，神经特征通过对数域 Beer-Lambert 线积分的可微体渲染进行优化；优化过程中八叉树结构本身也在被细化，空白叶子被剔除。',
        },
        {
          type: 'image',
          media: {
            type: 'image',
            src: '/uploads/showcase/neat/fig2-pipeline.png',
            alt: 'NeAT pipeline overview: ray generation, ray-octree intersection, feature sampling, decoder, weighted integration, and photometric calibration (Figure 2 of the paper)',
            altZh: 'NeAT 管线概览：光线生成、光线-八叉树求交、特征采样、解码器、加权积分与光度标定（论文图 2）',
            caption: 'Pipeline overview. Green boxes are optimized during reconstruction: calibration, octree structure, neural feature volumes, and the decoder. (Fig. 2)',
            captionZh: '管线概览。绿色模块在重建中一并优化：标定参数、八叉树结构、神经特征体与解码器。（论文图 2）',
          },
        },
        {
          type: 'paragraph',
          text: 'Ray sampling follows the hierarchy: rays are intersected with the octree, and each segment receives a number of samples proportional to its relative length but independent of node size, so small, subdivided nodes in complex regions get a higher sample density. Integration weights use central differences (NeRF’s forward differences break across node boundaries). A custom indirect 3D grid-sampling kernel resolves variable sample counts per ray and node in one step, about 3× faster than a sort-and-batch implementation with standard operators.',
          textZh:
            '光线采样沿层级展开：先求光线与八叉树的交区间，每个区间的采样数与其相对长度成正比、与节点大小无关，细分到复杂区域的小节点因此获得更高的采样密度。积分权重采用中心差分（NeRF 的前向差分在节点边界处会断链）。自定义的间接三维网格采样算子一步完成「变长采样 + 节点索引」，比用标准算子做排序-批处理的实现快约 3 倍。',
        },
        {
          type: 'gallery',
          cols: 2,
          images: [
            {
              type: 'image',
              src: '/uploads/showcase/neat/fig3-sampling.png',
              alt: 'Ray-octree intersection, stratified sampling, and weight calculation (Figure 3 of the paper)',
              altZh: '光线-八叉树求交、分层采样与权重计算（论文图 3）',
              caption: 'Ray sampling of the sparse octree. (Fig. 3)',
              captionZh: '稀疏八叉树的光线采样。（论文图 3）',
            },
            {
              type: 'image',
              src: '/uploads/showcase/neat/fig4-treequery.png',
              alt: 'Octree node alignment and feature duplication at node boundaries (Figure 4 of the paper)',
              altZh: '八叉树节点对齐与节点边界处的特征复制（论文图 4）',
              caption: 'Feature grids inside nodes; duplicated & non-manifold features at boundaries. (Fig. 4)',
              captionZh: '节点内特征网格；边界处存在复制与非流形特征。（论文图 4）',
            },
          ],
        },
        {
          type: 'paragraph',
          text: 'The training loss combines the ray-integral reprojection error with two regularizers: a total-variation loss on the feature grids (computed directly on features, slightly better and faster than on decoded densities), and a boundary-consistency loss that smooths the transition between neighboring nodes, removing the block-like artifacts caused by duplicated boundary features in sparse-view settings.',
          textZh:
            '训练损失由三部分组成：光线积分的重投影误差、特征网格上的全变差（TV）正则（直接算在特征上比算在解码密度上略好且更快），以及边界一致性（BC）正则，后者平滑相邻节点间的过渡，消除稀疏视角下由边界复制特征造成的块状伪影。',
        },
        {
          type: 'image',
          media: {
            type: 'image',
            src: '/uploads/showcase/neat/fig6-bc.png',
            alt: 'Sparse-view reconstruction with the boundary consistency regularizer disabled versus enabled (Figure 6 of the paper)',
            altZh: '关闭与开启边界一致性正则的稀疏视角重建对比（论文图 6）',
            caption: 'With the BC regularizer enabled, sharp edges at node boundaries are removed. (Fig. 6)',
            captionZh: '开启 BC 正则后，节点边界处的锐利接缝被成功去除。（论文图 6）',
          },
        },
      ],
    },
    {
      title: 'Self-Calibration',
      titleZh: '自标定',
      blocks: [
        {
          type: 'paragraph',
          text: 'Because every step is differentiable, NeAT can refine the scanner itself during reconstruction. Geometric self-calibration back-propagates into camera poses, field of view, rotation-axis position and source/detector placement, recovering from heavily noised initial calibration (17.33 dB) to even slightly outperform the scanner’s baseline calibration (35.96 dB). Radiometric self-calibration jointly estimates the reference blank-scan image, per-view exposure, sensor bias map and response curve, which matters when the reference image is disturbed or the object is much thicker in one direction.',
          textZh:
            '因为全流程可微，NeAT 能在重建的同时「标定扫描仪本身」。几何自标定通过反向传播优化相机位姿、视场角、旋转轴位置与射线源/探测器安置，从被严重噪声污染的初始标定（17.33 dB）中恢复，甚至略超扫描仪出厂标定的效果（35.96 dB）。光度自标定则联合估计参考空白扫描图、逐视图曝光、传感器偏置图与响应曲线，当参考图失效、或物体某个方向厚得多时尤其有效。',
        },
        {
          type: 'gallery',
          cols: 2,
          images: [
            {
              type: 'image',
              src: '/uploads/showcase/neat/fig7-gsc.png',
              alt: 'Geometric self-calibration ablation: baseline, noised calibration, noised calibration plus GSC, and reference (Figure 7 of the paper)',
              altZh: '几何自标定消融：基线、加噪标定、加噪标定 + GSC 与参考（论文图 7）',
              caption: 'Geometric self-calibration recovers from noised calibration: 17.33 → 35.96 dB PSNR. (Fig. 7)',
              captionZh: '几何自标定从加噪标定中恢复：PSNR 17.33 → 35.96 dB。（论文图 7）',
            },
            {
              type: 'image',
              src: '/uploads/showcase/neat/fig8-radiometric.png',
              alt: 'Radiometric self-calibration ablation: baseline, exposure optimization, exposure plus response optimization (Figure 8 of the paper)',
              altZh: '光度自标定消融：基线、曝光优化、曝光 + 响应优化（论文图 8）',
              caption: 'Exposure and sensor response optimization push PSNR from 34.31 to 36.00. (Fig. 8)',
              captionZh: '曝光与传感器响应优化将 PSNR 从 34.31 提升至 36.00。（论文图 8）',
            },
          ],
        },
      ],
    },
    {
      title: 'Adaptive Octree Refinement',
      titleZh: '自适应八叉树细化',
      blocks: [
        {
          type: 'paragraph',
          text: 'The octree structure is updated every few epochs. From the 2D reprojection errors, NeAT estimates a per-node volumetric error by integrating the error along all rays through the node, weighted by the node’s maximum density. A mixed-integer program then finds the best tree configuration under a fixed leaf-node budget, splitting high-error nodes, merging low-error ones, and culling empty space. Resources are automatically concentrated on the difficult parts of the scene.',
          textZh:
            '八叉树结构每隔若干轮更新一次。NeAT 把二维重投影误差沿穿过节点的所有光线积分、并以节点最大密度加权，从而估计出每个节点的体积误差；再用混合整数规划在固定叶子预算下找出最优树形：分裂高误差节点、合并低误差节点、剔除空白空间，把资源自动集中到场景的困难区域。',
        },
        {
          type: 'image',
          media: {
            type: 'image',
            src: '/uploads/showcase/neat/fig11-octree.png',
            alt: 'Adaptive reconstruction of the pepper dataset with per-node error visualization and the training loss curve (Figure 11 of the paper)',
            altZh: 'Pepper 数据集的自适应重建：节点误差着色与训练损失曲线（论文图 11）',
            caption: 'Per-node error drives node split/merge; loss drops steeply at each structure optimization. (Fig. 11)',
            captionZh: '节点误差驱动分裂/合并；每次结构优化后损失出现陡降。（论文图 11）',
          },
        },
        {
          type: 'paragraph',
          text: 'An ablation on limited-angle tomography also shows why the neural decoder matters: with the same number of variables, the decoder variant reconstructs object silhouettes more accurately and acts as a neural regularizer under difficult conditions. A hybrid explicit-implicit design à la ACORN, by contrast, performs worse here (its implicit network amplifies the missing-wedge blur) while dramatically increasing training time and memory.',
          textZh:
            '在有限角度层析上的消融也说明了神经解码器的价值：在变量数相同的前提下，带解码器的版本对物体轮廓的重建更准确，在困难条件下起到神经正则的作用。相反，ACORN 式的显式加隐式混合设计在此表现更差：隐式网络会加剧缺失楔形（missing wedge）带来的模糊，同时大幅增加训练时间与显存开销。',
        },
        {
          type: 'image',
          media: {
            type: 'image',
            src: '/uploads/showcase/neat/fig9-decoder.png',
            alt: 'Limited-angle reconstruction without decoder, with decoder, and with decoder plus ACORN-style coordinate network (Figure 9 of the paper)',
            altZh: '有限角度重建：无解码器、带解码器、带解码器 + ACORN 式坐标网络（论文图 9）',
            caption: 'The decoder regularizes limited-angle reconstruction; ACORN-style hybrid models blur further. (Fig. 9)',
            captionZh: '解码器对有限角度重建起正则作用；ACORN 式混合模型反而更模糊。（论文图 9）',
          },
        },
      ],
    },
    {
      title: 'Results & Comparisons',
      titleZh: '实验结果与对比',
      blocks: [
        {
          type: 'metrics',
          items: [
            { label: '重建耗时', labelEn: 'Reconstruction Time', value: '~45 分钟 (A100)', valueEn: '~45 min (A100)' },
            { label: 'NeRF 对照训练', labelEn: 'NeRF Training', value: '~24 小时', valueEn: '~24 hours' },
            { label: 'Flower 稀疏视角 PSNR', labelEn: 'Flower Sparse-View PSNR', value: '34.65 dB', valueEn: '34.65 dB' },
            { label: '真实扫描数据集', labelEn: 'Real Datasets', value: '4 个', valueEn: '4' },
          ],
        },
        {
          type: 'paragraph',
          text: 'NeAT is compared against FDK, SART, PSART-TV, NeRF and Kilo-NeRF on sparse-view and limited-angle configurations of synthetic volumes (Flower, Orange) and four real datasets captured by a Nikon industrial CT scanner (Pomegranate, Pepper, Ceramic Coral, Wind-Up Teapot) using only 25-50 projections. On synthetic data, NeAT leads on the Flower dataset by almost 2 dB over the second-best method; on all real datasets it delivers the visually best reconstructions: nearly noise-free volumes, sharp edges, and fine details such as the pepper seeds.',
          textZh:
            '论文在合成体数据（Flower、Orange）与四组 Nikon 工业 CT 扫描的真实数据（石榴、辣椒、陶瓷珊瑚、发条茶壶，仅用 25-50 个投影）上，将 NeAT 与 FDK、SART、PSART-TV、NeRF、Kilo-NeRF 在稀疏视角与有限角度两种设定下对比。合成数据上，NeAT 在 Flower 数据集领先第二名近 2 dB；四组真实数据上全部取得视觉最佳：体数据几乎无噪、边缘锐利、辣椒籽等细节得以保留。',
        },
        {
          type: 'image',
          media: {
            type: 'image',
            src: '/uploads/showcase/neat/fig10-synthetic.png',
            alt: 'Sparse-view and limited-angle reconstructions on synthetic CT datasets comparing FDK, SART, PSART-TV, Kilo-NeRF, NeRF and NeAT against ground truth (Figure 10 of the paper)',
            altZh: '合成 CT 数据上的稀疏视角与有限角度重建：FDK、SART、PSART-TV、Kilo-NeRF、NeRF 与 NeAT 对比真值（论文图 10）',
            caption: 'Synthetic datasets: NeAT outperforms all baselines on both sparse-view (N=25) and limited-angle (80°) settings. (Fig. 10)',
            captionZh: '合成数据：稀疏视角（N=25）与有限角度（80°）两种设定下 NeAT 均全面领先。（论文图 10）',
          },
        },
        {
          type: 'image',
          media: {
            type: 'image',
            src: '/uploads/showcase/neat/fig12-real.png',
            alt: 'Sparse-view and limited-angle reconstructions on four real CT datasets comparing FDK, SART, PSART-TV, Kilo-NeRF, NeRF and NeAT (Figure 12 of the paper)',
            altZh: '四组真实 CT 数据上的稀疏视角与有限角度重建：FDK、SART、PSART-TV、Kilo-NeRF、NeRF 与 NeAT 对比（论文图 12）',
            caption: 'Real CT datasets: high-quality results across all objects and both configurations. (Fig. 12)',
            captionZh: '真实 CT 数据：所有物体、两种设定下均取得高质量结果。（论文图 12）',
          },
        },
        {
          type: 'image',
          media: {
            type: 'image',
            src: '/uploads/showcase/neat/fig5-real3d.png',
            alt: '3D volume renderings of the real datasets reconstructed by NeRF in ~24 hours versus NeRF in ~45 minutes and NeAT in ~45 minutes (Figure 5 of the paper)',
            altZh: '真实数据集的三维体渲染：NeRF 约 24 小时、NeRF 约 45 分钟与 NeAT 约 45 分钟的对比（论文图 5）',
            caption: '3D renderings of real reconstructions: NeAT matches a 24-hour NeRF in ~45 minutes. (Fig. 5)',
            captionZh: '真实重建的三维渲染：NeAT 用约 45 分钟追平 24 小时训练的 NeRF。（论文图 5）',
          },
        },
      ],
    },
    {
      title: 'Limitations & Takeaways',
      titleZh: '局限与启示',
      blocks: [
        {
          type: 'paragraph',
          text: 'The authors note an honest caveat: neural methods produce physically plausible artifacts that are harder to spot than the obvious streaks of classical solvers. For example, all limited-angle reconstructions of the teapot dataset hallucinate a topology change in one corner, and the neural completions look deceptively credible. NeAT is also currently restricted to order-independent (tomographic) image formation; opaque-surface scenes with front-to-back compositing would require additional bookkeeping in the octree.',
          textZh:
            '作者也坦率指出局限：神经方法产生的伪影「物理上貌似可信」，比经典求解器一眼可辨的条纹伪影更难察觉。例如茶壶数据集所有有限角度重建都在一角幻构出拓扑变化，神经补全看起来煞有介事。此外 NeAT 目前仅适用于与顺序无关的（断层）成像模型；不透明表面场景的前后向合成需要在八叉树中做额外的簿记。',
        },
        {
          type: 'quote',
          text: 'NeAT is the first neural rendering architecture to directly train an adaptive, hierarchical neural representation from images, with superior image quality and training time compared to other recent neural rendering methods, and better quality than traditional optimization-based tomography solvers at matched computational performance.',
          textZh:
            'NeAT 是首个直接从图像训练自适应、层次化神经表征的神经渲染架构：相比近年神经渲染方法，图像质量与训练时间俱佳；相比传统基于优化的断层求解器，在相当的计算耗时下取得更优的质量。',
        },
      ],
    },
  ],
}

export default showcase
