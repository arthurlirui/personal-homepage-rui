import type { BlogPost } from './blog'

//
// 「JEPA 研究手记 / JEPA Research Notes」系列首篇
// 资料与配图来自 2023-2026 年公开论文与官方开源仓库（arXiv、GitHub、Hugging Face）。
// 图片目录：public/uploads/blog/jepa/
// GitHub star 数据截至 2026-12-30。
//

export const jepaPosts: BlogPost[] = [
  {
    id: 'jepa-introduction-landscape',
    title: 'JEPA: Predicting in Latent Space, and the Open-Source Ecosystem Worth Running',
    titleZh: 'JEPA：在隐空间里做预测，以及当下值得跑起来的开源生态',
    excerpt:
      'A practical tour of Joint-Embedding Predictive Architectures: how I-JEPA and V-JEPA grew into world models, why LeJEPA replaced EMA teachers with SIGReg, and which open-source repositories (EB-JEPA, LeWM, JEPA-WMs, INTACT, 360-JEPA, VLA-JEPA, JEPA-Anything and more) are worth running today. With diagrams, results and a map of the December 2026 stack.',
    excerptZh:
      '一份偏实用的 JEPA 导览：I-JEPA 与 V-JEPA 如何长成世界模型，LeJEPA 为什么用 SIGReg 取代 EMA 教师，以及当下值得上手的开源仓库（EB-JEPA、LeWM、JEPA-WMs、INTACT、360-JEPA、VLA-JEPA、JEPA-Anything 等）。附原理图、关键结果与 2026 年 12 月的开源生态地图。',
    date: '2026-12',
    tags: ['JEPA', 'Self-Supervised Learning', 'World Models', 'Representation Learning', 'Open Source'],
    category: 'jepa',
    readTime: '15 min',
    status: 'published',
    cover: '/uploads/blog/jepa/vjepa2-flowchart.jpg',
    sections: [
      {
        title: 'Why JEPA: Predict Representations, Not Pixels',
        titleZh: '为什么 JEPA：预测表征，而不是像素',
        blocks: [
          {
            type: 'paragraph',
            text: 'Most self-supervised image and video models either reconstruct masked pixels or tokens, or pull augmented views together and push everything else apart. Yann LeCun\'s 2022 position paper, "A Path Towards Autonomous Machine Intelligence", argued for a different target: an agent needs a world model that predicts in an abstract representation space, not in pixel space. A Joint-Embedding Predictive Architecture (JEPA) encodes a context x into s_x, encodes a target y into s_y, and trains a predictor to map s_x (plus an optional condition) to s_y. The loss is a distance between vectors. No pixel decoder is needed during pretraining.',
            textZh:
              '多数自监督图像与视频模型要么重建被遮住的像素或 token，要么把增强后的两个视角拉近并把其他样本推远。Yann LeCun 在 2022 年的立场文章《A Path Towards Autonomous Machine Intelligence》里提出了另一个目标：智能体需要一个在抽象表征空间里做预测的世界模型，而不是在像素空间里做预测。联合嵌入预测架构（JEPA）把上下文 x 编码为 s_x，把目标 y 编码为 s_y，再训练一个预测器把 s_x（可以附带条件）映射到 s_y。损失就是两个向量之间的距离，预训练阶段不需要像素解码器。',
          },
          {
            type: 'image',
            media: {
              type: 'image',
              src: '/uploads/blog/jepa/jepa-core.svg',
              alt: 'JEPA core architecture: context encoder and predictor guess the target encoder features, with a latent loss and anti-collapse notes',
              altZh: 'JEPA 核心架构：上下文编码器与预测器去猜目标编码器的特征，损失在隐空间计算，并列出反坍缩手段',
              caption: 'The core loop: predict the target encoder\'s features, compare only in latent space.',
              captionZh: '核心闭环：预测目标编码器的特征，只在隐空间里比较。',
            },
          },
          {
            type: 'paragraph',
            text: 'Why predict features instead of pixels? Predicting the exact grass texture behind a moving animal forces the model to spend capacity on noise that no downstream task needs. A latent target lets the encoder throw away unpredictable detail while keeping the structure that supports recognition, anticipation and planning. That is also why JEPA sits at the center of LeCun\'s proposal for autonomous intelligence: a compact latent state is the natural substrate for rolling a world forward under candidate actions.',
            textZh:
              '为什么预测特征而不是像素？让模型精确重建奔跑动物身后的每一片草叶，会把容量浪费在下游任务根本不需要的噪声上。隐空间目标允许编码器丢掉不可预测的细节，只保留支撑识别、预期与规划的结构。这正是 JEPA 位于 LeCun 自主智能蓝图的中心位置的原因：紧凑的隐状态天然适合在候选动作下把世界向前推进多步。',
          },
          {
            type: 'bullets',
            items: [
              'Context encoder fθ: turns the visible input into s_x. The predictor gφ maps s_x plus masks, positions or actions to a predicted target embedding ŝ_y.',
              'Target encoder: often an EMA copy of the context encoder with stop-gradient, or later a distribution-matching regularizer. It supplies the target s_y.',
              'Objective: distance between ŝ_y and s_y, plus a term that prevents every embedding from collapsing to one constant vector.',
              'Readout: freeze the encoder and train a small probe for recognition, or attach a predictor for action-conditioned planning.',
            ],
            itemsZh: [
              '上下文编码器 fθ：把可见输入变成 s_x。预测器 gφ 接收 s_x 以及遮码、位置或动作等条件，输出预测的目标嵌入 ŝ_y。',
              '目标编码器：早期是带 stop-gradient 的 EMA 副本，后来也出现了分布匹配正则化。它提供目标 s_y。',
              '目标函数：ŝ_y 与 s_y 的距离，加上一项防止所有嵌入坍缩到同一个常数向量的正则化。',
              '取用方式：冻结编码器训练小型 probe 做识别，或接上预测器做动作条件规划。',
            ],
          },
          {
            type: 'quote',
            text: 'A JEPA never asks its encoder to paint unpredictable grass. It asks only which latent features make the hidden patch or the next frame predictable.',
            textZh: 'JEPA 从不要求编码器去画出不可预测的草叶，它只关心哪些隐特征能让被遮住的块或下一帧变得可预测。',
          },
        ],
      },
      {
        title: 'The Canonical Line: I-JEPA, V-JEPA, V-JEPA 2 and 2.1',
        titleZh: '主线：从 I-JEPA 到 V-JEPA 2.1',
        blocks: [
          {
            type: 'paragraph',
            text: 'I-JEPA (Assran et al., CVPR 2023) applied the idea to images. One large context block predicts the representations of several target blocks, and a ViT predictor conditioned on positional tokens fills in the latent targets. Unlike masked autoencoders, it does not reconstruct pixels; unlike contrastive methods, it does not rely on hand-crafted augmentations. The target encoder is an EMA copy with stop-gradient, a simple asymmetry that blocks collapse. The official code and ViT-H/G checkpoints remain a compact reference implementation at facebookresearch/ijepa.',
            textZh:
              'I-JEPA（Assran 等，CVPR 2023）把这套想法用到图像上。一个大上下文块去预测若干目标块的表示，带位置 token 条件的 ViT 预测器在隐空间里补全目标。它不像掩码自编码器那样重建像素，也不像对比学习那样依赖手工设计的增强。目标编码器是带 stop-gradient 的 EMA 副本，用简单的非对称性阻止坍缩。官方代码与 ViT-H/G 权重仍在 facebookresearch/ijepa，是一份很紧凑的参考实现。',
          },
          {
            type: 'paragraph',
            text: 'V-JEPA (Bardes et al., ICLR 2025) moved from images to video. Spatiotemporal tubes are masked and the predictor recovers their features from the remaining context, so temporal dynamics have to live inside the representation. The video line then jumped in scale. V-JEPA 2 (Assran et al., June 2025) pretrains on more than one million hours of internet video and one million images, reaches strong frozen-feature results on motion understanding and action anticipation, and adds V-JEPA 2-AC, an action-conditioned variant post-trained on 62 hours of robot trajectories. On a Franka arm in new environments, V-JEPA 2-AC plans from image goals and reports 100 percent reach, 60 percent cup grasp, 20 percent box grasp, 80 percent cup pick-and-place and 50 percent box pick-and-place, while Octo and Cosmos stay near zero on most manipulation cells.',
            textZh:
              'V-JEPA（Bardes 等，ICLR 2025）把输入从图像换成视频。模型遮住时空管状区域，让预测器从剩余上下文恢复它们的特征，时间动态因此被迫留在表征里。随后视频主线在规模上大幅跃升。V-JEPA 2（Assran 等，2025 年 6 月）在超过一百万小时互联网视频与一百万张图像上预训练，冻结特征在运动理解与动作预期上表现很强；它还增加了 V-JEPA 2-AC，用 62 小时机器人轨迹对动作条件版本做后训练。在新环境的 Franka 机械臂上，V-JEPA 2-AC 从图像目标出发做规划，报告了 100% 到达、60% 抓杯、20% 抓盒、80% 杯子抓放与 50% 盒子抓放，而 Octo 与 Cosmos 在多数操作格子上接近零。',
          },
          {
            type: 'image',
            media: {
              type: 'image',
              src: '/uploads/blog/jepa/vjepa2-flowchart.jpg',
              alt: 'V-JEPA 2 pipeline: internet video pretraining, robot data post-training, and heads for understanding, prediction and planning',
              altZh: 'V-JEPA 2 流水线：互联网视频预训练、机器人数据后训练，以及理解、预测与规划三类下游任务',
              caption: 'V-JEPA 2 pipeline from the official repository: 1M hours of video plus 1M images, then 62 hours of robot data for the action-conditioned model.',
              captionZh: 'V-JEPA 2 官方仓库流水线：100 万小时视频加 100 万张图像，再用 62 小时机器人数据训练动作条件模型。',
            },
          },
          {
            type: 'metrics',
            items: [
              { label: '预训练视频', labelEn: 'Video pretraining', value: '100 万+ 小时', valueEn: '1M+ hours' },
              { label: '机器人后训练', labelEn: 'Robot post-training', value: '62 小时', valueEn: '62 hours' },
              { label: 'SSv2 probe', labelEn: 'SSv2 probe', value: '77.3%', valueEn: '77.3%' },
              { label: 'V-JEPA 2-AC 到达率', labelEn: 'V-JEPA 2-AC reach', value: '100%', valueEn: '100%' },
            ],
          },
          {
            type: 'image',
            media: {
              type: 'image',
              src: '/uploads/blog/jepa/vjepa21-architecture.jpg',
              alt: 'V-JEPA 2.1 architecture with dense predictive loss, deep self-supervision and multi-level predictor',
              altZh: 'V-JEPA 2.1 架构：稠密预测损失、深层自监督与多层级预测器',
              caption: 'V-JEPA 2.1 (March 2026) adds a dense predictive loss over all tokens, deep self-supervision and multimodal tokenizers.',
              captionZh: 'V-JEPA 2.1（2026 年 3 月）增加覆盖全部 token 的稠密预测损失、深层自监督与多模态 tokenizer。',
            },
          },
          {
            type: 'paragraph',
            text: 'V-JEPA 2.1 (Mur-Labadia et al., March 2026) fixes a weakness of masked-only training: global semantics improve while patch features stay blurry. It applies the predictive loss to every token, visible and masked, adds self-supervision at intermediate encoder layers, uses multimodal tokenizers for images and videos, and scales model and data. The result is temporally consistent dense features, which matters for segmentation, tracking and depth, and the team released ViT-B, ViT-L, ViT-g and ViT-G checkpoints at 384 resolution in facebookresearch/vjepa2.',
            textZh:
              'V-JEPA 2.1（Mur-Labadia 等，2026 年 3 月）修补了只训练遮码 token 的一个弱点：全局语义变强了，但 patch 特征仍然发糊。它把预测损失施加到可见与遮码的全部 token 上，在编码器中间层加入自监督，用多模态 tokenizer 同时处理图像与视频，并扩大模型与数据规模。结果是时间上一致的稠密特征，对分割、跟踪与深度任务更友好；团队在 facebookresearch/vjepa2 放出了 384 分辨率的 ViT-B、ViT-L、ViT-g 与 ViT-G 权重。',
          },
        ],
      },
      {
        title: 'LeJEPA: Turning Anti-Collapse into Theory',
        titleZh: 'LeJEPA：把反坍缩从技巧变成理论',
        blocks: [
          {
            type: 'paragraph',
            text: 'Every JEPA has a trivial failure mode: if both encoders output the same constant vector, the predictive loss drops to zero and the representation carries no information. I-JEPA and V-JEPA avoid this with EMA teachers, stop-gradient and careful schedules. LeJEPA (Balestriero and LeCun, November 2025) asks a sharper question: what distribution should the embeddings have in the first place? The paper argues that an isotropic Gaussian minimizes downstream prediction risk, then introduces SIGReg, a sketched test that pulls embeddings toward that distribution. It needs no EMA, no stop-gradient, no teacher-student pair and no hyperparameter schedule. The core code is roughly fifty lines.',
            textZh:
              '每个 JEPA 都有一个平凡的失败模式：如果两个编码器都输出同一个常数向量，预测损失就会掉到零，表征也不再携带信息。I-JEPA 与 V-JEPA 用 EMA 教师、stop-gradient 与精细的学习率计划绕开它。LeJEPA（Balestriero 与 LeCun，2025 年 11 月）问了一个更尖锐的问题：嵌入本身应该服从什么分布？论文论证各向同性高斯分布能最小化下游预测风险，并提出 SIGReg：一种把嵌入推向该分布的“草图化”统计检验。它不需要 EMA、stop-gradient、教师学生双网络，也不需要超参数日程表，核心代码大约五十行。',
          },
          {
            type: 'bullets',
            items: [
              'SIGReg projects the embedding batch onto many random one-dimensional directions, so a high-dimensional goodness-of-fit problem becomes a sum of cheap one-dimensional tests.',
              'Each projection is compared with a Gaussian using the Epps-Pulley characteristic-function statistic; the sum penalizes non-Gaussian shape, variance mismatch and dimensional collapse together.',
              'A single trade-off weight λ balances the predictive loss and SIGReg, instead of separate variance, covariance and teacher weights.',
              'Time and memory scale linearly with batch and embedding size, and the implementation works with ResNets, ConvNeXt and ViTs without architecture-specific tricks.',
            ],
            itemsZh: [
              'SIGReg 把一批嵌入投影到许多随机一维方向上，把一个高维拟合优度问题拆成一组便宜的一维检验之和。',
              '每条投影都用 Epps-Pulley 特征函数统计量和标准高斯比较；求和后的惩罚同时针对非高斯形状、方差失配与维度坍缩。',
              '预测损失与 SIGReg 之间只有一个权衡权重 λ，不再需要分别调节方差、协方差与教师网络的权重。',
              '时间与内存随批大小和嵌入维度线性增长，实现可直接用于 ResNet、ConvNeXt 与 ViT，不需要针对架构的特殊技巧。',
            ],
          },
          {
            type: 'gallery',
            cols: 2,
            images: [
              {
                type: 'image',
                src: '/uploads/blog/jepa/lejepa-example-original.png',
                alt: 'Original parrot image used in the LeJEPA PCA visualization',
                altZh: 'LeJEPA PCA 可视化使用的金刚鹦鹉原图',
                caption: 'Input image.',
                captionZh: '输入图像。',
              },
              {
                type: 'image',
                src: '/uploads/blog/jepa/lejepa-example-pca.png',
                alt: 'PCA visualization of LeJEPA features on the parrot image',
                altZh: 'LeJEPA 特征在金刚鹦鹉图像上的 PCA 可视化',
                caption: 'PCA of LeJEPA features. From the official LeJEPA repository.',
                captionZh: 'LeJEPA 特征的 PCA 可视化。来自 LeJEPA 官方仓库。',
              },
            ],
          },
          {
            type: 'paragraph',
            text: 'The empirical claim is pragmatic. In the official repository comparison, LeJEPA ViT-L (304M parameters, 100 pretraining epochs) reaches 79.5 average accuracy across eight downstream datasets with all shots, while I-JEPA ViT-H (632M parameters, 300 epochs) reaches 78.5. At 10 shots the averages are 60.95 and 60.51. The margins are small, but LeJEPA gets there with less than half the parameters and one third of the epochs, and its objective has one knob instead of a stack of heuristics. The code lives at galilai-group/lejepa, the regularizer is on PyPI as lejepa, and Lightly added LeJEPA support in May 2026.',
            textZh:
              '实验结论很务实。按官方仓库的对比表，LeJEPA ViT-L（304M 参数，预训练 100 个 epoch）在八个下游数据集的全样本平均准确率为 79.5，而 I-JEPA ViT-H（632M 参数，300 个 epoch）为 78.5；10 样本平均为 60.95 对 60.51。差距不大，但 LeJEPA 用不到一半的参数和三分之一的 epoch 达到同一水平，目标函数也只有一个旋钮，而不是一堆启发式规则。代码在 galilai-group/lejepa，正则项已作为 lejepa 发布到 PyPI，Lightly 也在 2026 年 5 月加入了 LeJEPA 支持。',
          },
        ],
      },
      {
        title: 'Toolboxes Built for Running JEPA: EB-JEPA, LeWM and stable-worldmodel',
        titleZh: '让人能直接跑起来的工具箱：EB-JEPA、LeWM 与 stable-worldmodel',
        blocks: [
          {
            type: 'paragraph',
            text: 'One criticism of JEPA research is that reproducing a result takes weeks of infrastructure work. Meta FAIR answered with EB-JEPA (Terver et al., February 2026), a lightweight library and tutorial that covers three cases in one repository: image JEPA on CIFAR-10, video JEPA on Moving MNIST, and action-conditioned video JEPA for planning in Two Rooms. Each example is self-contained and trains on a single GPU in a few hours. The reported numbers are 91 percent CIFAR-10 linear probing and 97 percent planning success in Two Rooms, and the ablations make clear that the regularization terms are what keep the representation from collapsing.',
            textZh:
              'JEPA 研究常被批评的一点是复现实验要搭好几周基础设施。Meta FAIR 用 EB-JEPA（Terver 等，2026 年 2 月）作出回应：一个轻量库加教程，在同一个仓库里覆盖三类例子，分别是 CIFAR-10 上的图像 JEPA、Moving MNIST 上的视频 JEPA，以及 Two Rooms 环境中用于规划的动作条件视频 JEPA。每个例子尽量自包含，单张 GPU 几小时能训完。报告结果是 CIFAR-10 线性探测 91%、Two Rooms 规划成功率 97%，消融也说明正则项确实是防止表征坍缩的关键。',
          },
          {
            type: 'image',
            media: {
              type: 'image',
              src: '/uploads/blog/jepa/ebjepa-architecture.jpg',
              alt: 'EB-JEPA four panels: image JEPA, video JEPA, action-conditioned video JEPA and planning',
              altZh: 'EB-JEPA 四联图：图像 JEPA、视频 JEPA、动作条件视频 JEPA 与规划',
              caption: 'EB-JEPA examples share one set of building blocks: encoder fθ, predictor gφ, cost C and an optimizer over actions. From the official repository.',
              captionZh: 'EB-JEPA 的例子共用一套积木：编码器 fθ、预测器 gφ、代价 C 与动作优化器。来自官方仓库。',
            },
          },
          {
            type: 'paragraph',
            text: 'LeWorldModel, or LeWM (Maes et al., March 2026), pushes the same simplicity into a full pixel-to-plan system. It trains end to end from raw pixels with two loss terms: next-embedding prediction and a SIGReg-style regularizer that keeps latents Gaussian. No EMA, no pretrained encoder, no auxiliary supervision, and one tunable loss weight where the only prior end-to-end alternative needed six. The model has about 15M parameters and trains on one GPU in a few hours. The authors report planning up to 48 times faster than foundation-model-based world models on 2D and 3D control tasks, plus latent probes that recover physical quantities and a surprise signal that flags physically implausible events.',
            textZh:
              'LeWorldModel（简称 LeWM，Maes 等，2026 年 3 月）把同样的简洁推进到完整的“从像素到规划”系统。它直接从原始像素端到端训练，只用两项损失：下一嵌入预测，以及把隐变量维持在高斯分布的 SIGReg 风格正则项。没有 EMA、没有预训练编码器、没有辅助监督，可调损失权重只有一个，而此前唯一的端到端方案需要六个。模型约 15M 参数，单张 GPU 几小时训完。作者报告在 2D 与 3D 控制任务上，规划速度最高比基于基础模型的世界模型快 48 倍；隐空间探针还能恢复物理量，惊讶度信号可以标出物理上不合理的事件。',
          },
          {
            type: 'metrics',
            items: [
              { label: 'CIFAR-10 线性探测', labelEn: 'CIFAR-10 probe', value: '91%', valueEn: '91%' },
              { label: 'Two Rooms 规划成功', labelEn: 'Two Rooms planning', value: '97%', valueEn: '97%' },
              { label: 'LeWM 参数量', labelEn: 'LeWM parameters', value: '约 15M', valueEn: '~15M' },
              { label: '规划加速', labelEn: 'Planning speedup', value: '最高 48x', valueEn: 'up to 48x' },
            ],
          },
          {
            type: 'paragraph',
            text: 'stable-worldmodel (Maes et al., May 2026) is the platform underneath LeWM. It gives one interface for the three stages of world-model work: collect data from standardized environments, train the model, and evaluate it with model-predictive control. It ships reference training scripts for LeWM and a DINO-WM reproduction (prejepa), CEM and other planning solvers, Lance and LeRobot dataset formats, and PyPI installation. If you want to compare two predictors on the same Push-T or Maze dataset without rewriting an evaluation loop, this is the stack to start from.',
            textZh:
              'stable-worldmodel（Maes 等，2026 年 5 月）是 LeWM 背后的平台。它为世界模型研究的三个阶段提供统一接口：从标准化环境采集数据、训练模型、用模型预测控制评估。仓库附带 LeWM 与 DINO-WM 复现（prejepa）的参考训练脚本、CEM 等规划求解器、Lance 与 LeRobot 数据集格式，并可直接从 PyPI 安装。如果你想在同一份 Push-T 或 Maze 数据上比较两个预测器，又不想重写评估循环，从这里起步最省事。',
          },
        ],
      },
      {
        title: 'World Models: Planning in Latent Space',
        titleZh: '世界模型：在隐空间里做规划',
        blocks: [
          {
            type: 'paragraph',
            text: 'A representation is useful for understanding, but JEPA was designed to close the loop with action. In a world-model setup the predictor is action-conditioned: it takes z_t and a candidate action a_t and outputs ẑ_{t+1}. A goal image is encoded once into z_g. Planning then becomes an optimization problem in latent space: sample action sequences, roll them forward for H steps, score the final predicted embedding against z_g, keep the best sequence, execute its first action, and re-plan. This is model-predictive control with CEM or MPPI, and it never needs a pixel decoder at plan time.',
            textZh:
              '表征对理解有用，但 JEPA 从设计上就想和动作形成闭环。在世界模型设置里，预测器以动作为条件：输入 z_t 与候选动作 a_t，输出 ẑ_{t+1}。目标图像只需编码一次得到 z_g。规划于是变成隐空间里的优化问题：采样动作序列，向前滚动 H 步，用最终预测嵌入与 z_g 的距离打分，保留最好的一组，执行第一个动作，再重新规划。这就是用 CEM 或 MPPI 做的模型预测控制，规划阶段不需要任何像素解码器。',
          },
          {
            type: 'image',
            media: {
              type: 'image',
              src: '/uploads/blog/jepa/jepa-world-model.svg',
              alt: 'JEPA world-model planning loop: encode start and goal, roll candidate actions through predictor, score cost and re-plan with CEM or MPC',
              altZh: 'JEPA 世界模型规划闭环：编码起点与目标，用预测器滚动候选动作，计算代价并用 CEM 或 MPC 重新规划',
              caption: 'Planning loop: encode once, roll candidate actions in latent space, score against the goal embedding, execute and re-plan.',
              captionZh: '规划闭环：编码一次，在隐空间滚动候选动作，与目标嵌入比较打分，执行并重新规划。',
            },
          },
          {
            type: 'paragraph',
            text: 'JEPA-WMs (Terver et al., December 2025) asks what actually drives success in this setup. The paper and repository sweep design choices that are usually buried in implementation details: which encoder to use (DINOv2 ViT-S/14, DINOv3 ViT-L/16 or V-JEPA 2 ViT-G/16), how deep the predictor should be, how many rollout steps to plan over, and how action conditioning is injected. It releases pretrained JEPA-WM weights for DROID and RoboCasa (256x256, DINOv3 ViT-L/16, depth 12), Metaworld, Push-T, PointMaze and Wall (DINOv2 ViT-S/14, depth 6), plus reproduced DINO-WM and fixed V-JEPA-2-AC baselines and optional decoder heads for rollout visualization. Everything is on Hugging Face under facebook/jepa-wms.',
            textZh:
              'JEPA-WMs（Terver 等，2025 年 12 月）追问在这套设置里到底是什么决定了规划成败。论文与仓库系统梳理了通常埋在实现细节里的设计选择：选哪种编码器（DINOv2 ViT-S/14、DINOv3 ViT-L/16 还是 V-JEPA 2 ViT-G/16）、预测器要多深、规划滚动多少步，以及动作条件以什么方式注入。它发布了多组预训练 JEPA-WM 权重：DROID 与 RoboCasa 用 256×256、DINOv3 ViT-L/16、深度 12；Metaworld、Push-T、PointMaze 与 Wall 用 DINOv2 ViT-S/14、深度 6。另外还复现了 DINO-WM 与修正版 V-JEPA-2-AC 基线，并提供可选的解码头用于可视化滚动结果，权重都在 Hugging Face 的 facebook/jepa-wms 合集中。',
          },
          {
            type: 'image',
            media: {
              type: 'image',
              src: '/uploads/blog/jepa/jepawms-schema.jpg',
              alt: 'JEPA-WM training and planning schema: teacher-forcing loss during training and action optimization at plan time',
              altZh: 'JEPA-WM 训练与规划示意：训练时用教师强制损失，规划时优化动作',
              caption: 'JEPA-WMs separates training (teacher-forcing the predictor) from planning (optimizing actions against a goal latent). From the official repository.',
              captionZh: 'JEPA-WMs 把训练（对预测器做教师强制）与规划（针对目标隐变量优化动作）分开。来自官方仓库。',
            },
          },
          {
            type: 'paragraph',
            text: 'Two directions make the planning loop cheaper or more capable. Hierarchical planning with latent world models (Zhang et al., April 2026) adds a slow high-level planner over macro-actions and a fast low-level planner over primitive actions; the first latent predicted by the high level becomes a subgoal for the low level, which improves long-horizon, non-greedy tasks across V-JEPA2, DINO-WM and PLDM while reducing planning compute. INTACT (Sun, Zhao and Zhang, July 2026) attacks a different cost: CEM and MPPI search over thousands of action samples at every step. INTACT trains an intent-to-action operator end to end so the conditional mean is a direct controller with zero search. Its task-specific E1 model reports 95.61 percent Official Direct macro success rate (96.58 percent with optional Guarded A) after one epoch on 9,000 sequences, with 3.9 to 4.8 milliseconds inference against 1.48 seconds for CEM 300x30, roughly a 300x planner latency reduction. A December 2026 SADL follow-up replaced the predictor regularizer and raised matched four-task Direct success from 28.2 percent to 95.6 percent across seeds.',
            textZh:
              '有两个方向让规划闭环更便宜或更强。隐世界模型层次化规划（Zhang 等，2026 年 4 月）在上面加一个优化宏动作的慢速高层规划器，以及一个优化原始动作的快速低层规划器；高层预测出的第一个隐状态作为低层子目标，在 V-JEPA2、DINO-WM 与 PLDM 上都改善了长程、非贪心任务，同时降低了规划计算量。INTACT（Sun、Zhao 与 Zhang，2026 年 7 月）针对另一种代价：CEM 与 MPPI 每一步都要在成千上万个动作样本上搜索。INTACT 端到端学习一个意图到动作的算子，使其条件均值直接充当零搜索控制器。它的任务专用 E1 模型在 9,000 条序列上只训 1 个 epoch，就报告 95.61% 官方 Direct 宏平均成功率（加上可选 Guarded A 为 96.58%），推理耗时 3.9 至 4.8 毫秒，而 CEM 300×30 需要 1.48 秒，规划延迟约降 300 倍。2026 年 12 月的 SADL 后续工作更换了预测器正则项，在匹配的四任务设置下把 Direct 成功率从 28.2% 提高到 95.6%。',
          },
          {
            type: 'image',
            media: {
              type: 'image',
              src: '/uploads/blog/jepa/intact-teaser.jpg',
              alt: 'INTACT teaser comparing CEM search with direct intent-to-action control and showing success rates and latency',
              altZh: 'INTACT 预告图：对比 CEM 搜索与直接的意图到动作控制，并展示成功率与延迟',
              caption: 'INTACT turns the action search into a learned intent-to-action readout. From the official repository.',
              captionZh: 'INTACT 把动作搜索变成学习到的意图到动作读出。来自官方仓库。',
            },
          },
        ],
      },
      {
        title: 'Beyond Video: Panoramas, Language, Medicine and Any World',
        titleZh: '走出视频：全景、语言、医学与跨域',
        blocks: [
          {
            type: 'paragraph',
            text: 'VLA-JEPA (Sun et al., February 2026, ECCV 2026) puts a JEPA world model inside a vision-language-action policy. A large language model with a vision encoder proposes a latent action, a V-JEPA 2 encoder supplies visual latents, and a latent world model predicts the next embedding. The objective aligns predicted and next-frame latents, with a second stage that fine-tunes on robot data and adds an action head. The dependency list is deliberately simple: Qwen3-VL-2B plus the V-JEPA 2 ViT-L encoder, evaluated on LIBERO, LIBERO-Plus and SimplerEnv. It is a good example of how JEPA is becoming a plug-in component rather than a whole separate model family.',
            textZh:
              'VLA-JEPA（Sun 等，2026 年 2 月，ECCV 2026）把 JEPA 世界模型放进视觉语言动作策略里。带视觉编码器的大语言模型提出隐动作，V-JEPA 2 编码器提供视觉隐状态，隐世界模型预测下一帧嵌入。目标函数对齐预测嵌入与下一帧嵌入，第二阶段在机器人数据上微调并加入动作头。依赖清单刻意保持简单：Qwen3-VL-2B 加 V-JEPA 2 ViT-L 编码器，在 LIBERO、LIBERO-Plus 与 SimplerEnv 上评估。它很能说明 JEPA 正在变成一个可插拔组件，而不是一套独立模型家族。',
          },
          {
            type: 'image',
            media: {
              type: 'image',
              src: '/uploads/blog/jepa/vlajepa-overview.jpg',
              alt: 'VLA-JEPA overview: human video pretraining and robot data fine-tuning with a latent world model',
              altZh: 'VLA-JEPA 总览：人类视频预训练与机器人数据微调，中间接隐世界模型',
              caption: 'VLA-JEPA trains a latent world model inside a VLA pipeline, first on human video and then on robot trajectories. From the official repository.',
              captionZh: 'VLA-JEPA 在 VLA 流水线中训练隐世界模型，先学人类视频，再用机器人轨迹微调。来自官方仓库。',
            },
          },
          {
            type: 'paragraph',
            text: '360-JEPA (Zhang et al., December 2026) uses rotation itself as the prediction signal. A student sees a masked, rotated 256x512 panorama; an EMA teacher sees the full upright panorama at 384x768. Known camera rotations map each student patch to its corresponding direction in the teacher view, without depth estimation, and both visible and hidden patches contribute to the loss weighted by solid angle. Two variants predict either normalized continuous embeddings (360-JEPA-C) or distributions over prototypes (360-JEPA-P). After one pass over 85K unlabeled panoramas, 360-JEPA-P improves rotated segmentation on a frozen DINOv3-L from 46.08 to 51.54 mIoU and polar segmentation from 19.72 to 46.78; 360-JEPA-C improves depth δ1 from 67.25 to 78.19 percent. The 360RepBench suite covers 14 tracks and the code is MIT licensed.',
            textZh:
              '360-JEPA（Zhang 等，2026 年 12 月）直接把旋转当作预测信号。学生看到一张被遮码并旋转过的 256×512 全景图，EMA 教师看到 384×768 的完整正立全景图。已知的相机旋转把每个学生 patch 映射到教师视图中对应的方向，不需要深度估计；可见与遮码 patch 都参与损失，并按立体角加权。两个变体分别预测归一化连续嵌入（360-JEPA-C）或原型上的分布（360-JEPA-P）。在 85K 张无标注全景图上训练一轮后，360-JEPA-P 让冻结 DINOv3-L 的旋转分割从 46.08 提升到 51.54 mIoU，极区分割从 19.72 提升到 46.78；360-JEPA-C 把深度 δ1 从 67.25% 提升到 78.19%。配套 360RepBench 含 14 条评测赛道，代码采用 MIT 许可。',
          },
          {
            type: 'image',
            media: {
              type: 'image',
              src: '/uploads/blog/jepa/360jepa-method.jpg',
              alt: '360-JEPA method: masked rotated context view and complete target view aligned by ray geometry',
              altZh: '360-JEPA 方法：被遮码并旋转的上下文视图，与完整目标视图通过射线几何对齐',
              caption: '360-JEPA aligns student patches with teacher positions using camera rotation, then predicts features under solid-angle weighting. From the official repository.',
              captionZh: '360-JEPA 用相机旋转对齐学生 patch 与教师位置，再按立体角加权预测特征。来自官方仓库。',
            },
          },
          {
            type: 'paragraph',
            text: 'LLM-JEPA (Huang et al., September 2025) brings the same objective into language model fine-tuning. Text and code are treated as two views of one problem: a linear predictor maps one view\'s hidden state to the other, and the extra JEPA loss is added on top of standard next-token training. It includes a Semantic Tube Prediction task, LoRA support, and an option to drop 75 percent of the JEPA loss at random, keeping performance while cutting extra compute to about 1.25x. One caveat: it is still a fine-tuning recipe, not a replacement for token-level next-token prediction, so its gains depend on the task and on how well the two views align.',
            textZh:
              'LLM-JEPA（Huang 等，2025 年 9 月）把同一套目标带进语言模型微调。文本与代码被当成同一个问题的两个视角：线性预测器把一个视角的隐状态映射到另一个，额外的 JEPA 损失加在标准下一 token 训练之上。它包含 Semantic Tube Prediction 任务、LoRA 支持，还可以随机丢掉 75% 的 JEPA 损失，在保持性能的同时把额外计算压到约 1.25 倍。需要注意，它仍是微调配方，不是对 token 级下一词预测的替代，收益取决于任务以及两个视角对齐得好不好。',
          },
          {
            type: 'paragraph',
            text: 'EchoJEPA (Munim et al., February 2026) is one of the strongest domain translations so far. It trains a latent predictive foundation model on 18 million echocardiograms from 300K patients, initialized from V-JEPA 2 or V-JEPA 2.1 backbones. With a frozen encoder and multi-view probing, it beats state-of-the-art baselines by about 20 percent on left ventricular ejection fraction and 17 percent on right ventricular systolic pressure. Sample efficiency is the eye-catching part: with 1 percent of labels it reaches 79 percent view classification accuracy, where the best baseline trained on 100 percent labels reaches 42 percent. Under physics-informed acoustic perturbations it degrades by 2 percent against 17 percent for competitors, and zero-shot pediatric performance surpasses fully fine-tuned baselines.',
            textZh:
              'EchoJEPA（Munim 等，2026 年 2 月）是目前最亮眼的领域迁移之一。它在来自 30 万病人的 1800 万段超声心动图上训练隐预测基础模型，从 V-JEPA 2 或 V-JEPA 2.1 主干初始化。冻结编码器配合多视角探测，在左心室射血分数上比最强基线高约 20%，在右心室收缩压上高 17%。更抓眼的是样本效率：只用 1% 标注数据就达到 79% 视图分类准确率，而最强基线用 100% 标注数据只有 42%。在物理启发的声学扰动下，它的性能只掉 2%，对比方法掉 17%；零样本儿科数据表现也超过了全量微调基线。',
          },
          {
            type: 'image',
            media: {
              type: 'image',
              src: '/uploads/blog/jepa/echojepa-fig1a.jpg',
              alt: 'EchoJEPA architecture: masked video frames through student encoder and full frames through EMA encoder, with L1 loss',
              altZh: 'EchoJEPA 架构：遮码视频帧走学生编码器，完整帧走 EMA 编码器，用 L1 损失',
              caption: 'EchoJEPA treats masked echo video frames as prediction targets and learns robust anatomical features. From the official repository.',
              captionZh: 'EchoJEPA 把遮码超声视频帧作为预测目标，学习稳健的解剖结构特征。来自官方仓库。',
            },
          },
          {
            type: 'paragraph',
            text: 'JEPA-Anything (Gen-Verse, September 2026) asks whether one predictive principle can cover many kinds of worlds. It argues that a single monolithic target embedding mixes multiple predictive modes, so it splits the latent state into complementary factors with dedicated prediction pathways, a design called Orthogonal Predictive Factorization (OPF). Different domains keep their own observation adapters and encoders but share the factorized predictive core and latent interface, with examples spanning vision, cells, molecules, physical fields, clinical trajectories and control. The repository includes a reusable core library, a design validator and a scaffold generator. RSI-Anything (October 2026) built on it a recursive self-improvement loop, propose, predict, select, evaluate, learn, applied to code repair, GUI tasks, laboratory planning, reaction optimization and immune science.',
            textZh:
              'JEPA-Anything（Gen-Verse，2026 年 9 月）在问：同一套预测原则能不能覆盖多种“世界”？它认为单个整块目标嵌入会混合多种预测模式，于是把隐状态拆成互补的预测因子，每个因子有专门的预测通路，这套设计叫正交预测分解（OPF）。不同领域保留各自的观测适配器与编码器，但共享因子化的预测核心与隐接口，示例覆盖视觉、细胞、分子、物理场、临床轨迹与控制。仓库提供可复用核心库、设计校验器与脚手架生成工具。RSI-Anything（2026 年 10 月）在它之上搭了一个递归自我改进闭环，提出、预测、选择、评估、学习，用于代码修复、GUI 任务、实验室规划、反应优化与免疫科学。',
          },
          {
            type: 'image',
            media: {
              type: 'image',
              src: '/uploads/blog/jepa/jepa-anything-overview.jpg',
              alt: 'JEPA-Anything framework comparing standard JEPA with orthogonal predictive factorization across domains',
              altZh: 'JEPA-Anything 框架：对比标准 JEPA 与跨领域的正交预测分解',
              caption: 'JEPA-Anything replaces one monolithic target with orthogonal predictive factors while keeping a shared core. From the official repository.',
              captionZh: 'JEPA-Anything 用正交预测因子替代单个整块目标，同时保留共享核心。来自官方仓库。',
            },
          },
          {
            type: 'bullets',
            items: [
              'Health and biosignals: Brain-JEPA for brain dynamics, S-JEPA for EEG, RadJEPA for chest X-rays, US-JEPA for ultrasound, JEPA-DNA for genomic sequences.',
              'Audio and speech: A-JEPA, Audio-JEPA and WavJEPA for audio representations on spectrograms or raw waveforms.',
              '3D and science: Point-JEPA, 3D-JEPA and Locate 3D (which includes a 3D-JEPA model) for point clouds and scenes, plus Polymer-JEPA for molecular graphs.',
              'Time series and recommendation: T-JEPA, MTS-JEPA, LaT-PFN and JEPA4Rec adapt latent prediction to forecasting, anomaly detection and sequential recommendation.',
            ],
            itemsZh: [
              '健康与生物信号：Brain-JEPA 处理脑动态，S-JEPA 处理 EEG，RadJEPA 处理胸片，US-JEPA 处理超声，JEPA-DNA 处理基因组序列。',
              '音频与语音：A-JEPA、Audio-JEPA 与 WavJEPA 在频谱或原始波形上学习音频表征。',
              '三维与科学：Point-JEPA、3D-JEPA 与包含 3D-JEPA 模型的 Locate 3D 面向点云与场景，Polymer-JEPA 面向分子图。',
              '时间序列与推荐：T-JEPA、MTS-JEPA、LaT-PFN 与 JEPA4Rec 把隐预测用于预测、异常检测与序列推荐。',
            ],
          },
        ],
      },
      {
        title: 'The Open-Source Map Today',
        titleZh: '当下的开源生态地图',
        blocks: [
          {
            type: 'paragraph',
            text: 'The repository map above is the part I would hand to someone who wants to start running JEPA this week. Three shifts are visible compared with 2024. First, official reference code now comes with pretrained weights and small-scale tutorials, not only a training script and a paper. Second, the action-oriented branch has its own stack: JEPA-WMs, LeWM, stable-worldmodel, PLDM and hierarchical planning, with reproducible planning evaluation finally getting attention. Third, domain repos have stopped waiting for a general recipe; 360-JEPA changes the masking geometry, EchoJEPA changes the modality, VLA-JEPA changes the host policy, and JEPA-Anything changes the target representation itself.',
            textZh:
              '上面这张仓库地图，是我会直接交给“这周就想把 JEPA 跑起来”的人的起点。和 2024 年相比能看到三个变化。第一，官方参考代码现在通常带预训练权重和小规模教程，不只是训练脚本加一篇论文。第二，面向动作的分支有了自己的技术栈：JEPA-WMs、LeWM、stable-worldmodel、PLDM 以及层次化规划，可复现的规划评测终于得到重视。第三，领域仓库不再等一个通用配方；360-JEPA 改造遮码几何，EchoJEPA 改造模态，VLA-JEPA 改造宿主策略，JEPA-Anything 直接改造目标表征。',
          },
          {
            type: 'image',
            media: {
              type: 'image',
              src: '/uploads/blog/jepa/jepa-open-source.svg',
              alt: 'Open-source JEPA map: pretraining repos, world-model planning repos, libraries and minimal builds, domain and multimodal repos with star counts',
              altZh: 'JEPA 开源生态地图：预训练仓库、世界模型规划仓库、轻量库与最小实现、领域与多模态仓库及 star 数',
              caption: 'The December 2026 open-source JEPA stack by layer, with GitHub stars recorded on 2026-12-30.',
              captionZh: '按层次划分的 2026 年 12 月 JEPA 开源技术栈，GitHub star 数记录于 2026-12-30。',
            },
          },
          {
            type: 'paragraph',
            text: 'Some practical notes before cloning. EB-JEPA and VLA-JEPA use Apache 2.0; 360-JEPA uses MIT; check the license of each upstream encoder because several models ship under their own terms. Most JEPA training code assumes CUDA and a recent PyTorch, while LeWM and EB-JEPA have the lowest hardware floor. LeJEPA is distributed as a pip package and can be dropped into an existing SSL loop as a loss function. The awesome-jepa list maintained by the community is a good index for papers and weights outside the main table, including audio, point clouds, graphs, medical imaging and Earth observation.',
            textZh:
              '克隆之前有几条实用提醒。EB-JEPA 与 VLA-JEPA 采用 Apache 2.0，360-JEPA 采用 MIT；上游编码器各有各的许可，使用前要逐个确认。多数 JEPA 训练代码默认 CUDA 与较新的 PyTorch，LeWM 与 EB-JEPA 的硬件门槛最低。LeJEPA 已打包成 pip 包，可以当作一个损失函数直接塞进现有 SSL 循环。社区维护的 awesome-jepa 列表是主表之外的好索引，音频、点云、图、医学影像与地球观测等工作都能在那里找到。',
          },
        ],
      },
      {
        title: 'Open Questions and What Comes Next',
        titleZh: '开放问题与接下来值得关注的',
        blocks: [
          {
            type: 'paragraph',
            text: 'This is the healthiest stage of JEPA as a research direction: there are multiple competing explanations, multiple working implementations, and at least some benchmarks that people are trying to standardize. The open questions are concrete rather than philosophical.',
            textZh:
              '作为研究方向，JEPA 正处于最健康的状态：有多种互相竞争的解释、多套能跑通的实现，也终于有一些大家试图统一标准的评测。开放问题都很具体，并不空泛。',
          },
          {
            type: 'bullets',
            items: [
              'Collapse theory: LeJEPA argues for isotropic Gaussian embeddings, while SADL frames collapse as a demand-supply geometry problem and community notes show failure modes even at global optima. There is no single settled theory yet.',
              'Scale versus small end-to-end models: V-JEPA 2 and 2.1 train on video at million-hour scale, while LeWM gets competitive control with 15M parameters and two loss terms. Which regime wins for which data budget is still open.',
              'Encoder and predictor design: JEPA-WMs shows that encoder choice, predictor depth, rollout length and action conditioning all matter, but the best combination still changes across environments. Hierarchy helps long-horizon tasks, yet adds a planner and more hyperparameters.',
              'Evaluation: linear probing is convenient but blind to dense features; V-JEPA 2.1 added dense loss for a reason. Planning success is also sensitive to data and controller, which is why stable-worldmodel and 360RepBench are valuable.',
              'Data for actions: V-JEPA 2-AC needed 62 hours of robot trajectories and most world-model repos still standardize on a handful of simulated tasks. Collecting diverse action-labeled data at low cost remains the bottleneck for real-world deployment.',
            ],
            itemsZh: [
              '坍缩理论：LeJEPA 论证各向同性高斯嵌入，SADL 把坍缩刻画为供需几何问题，社区也给出全局最优处仍可能失败的例子。目前还没有单一结论。',
              '规模与小型端到端模型：V-JEPA 2 与 2.1 在百万小时级视频上训练，LeWM 用 15M 参数与两项损失就在控制任务上有竞争力。不同数据预算下哪种路线更优，仍没有定论。',
              '编码器与预测器设计：JEPA-WMs 表明编码器选择、预测器深度、滚动步数与动作条件都会影响结果，但最优组合随环境变化。层次化规划能帮长程任务，代价是额外规划器与更多超参数。',
              '评测：线性探测方便，却看不出稠密特征质量；V-JEPA 2.1 加入稠密损失正是为此。规划成功率又受数据与控制器影响，stable-worldmodel 与 360RepBench 这类标准化工具因而很有价值。',
              '动作数据：V-JEPA 2-AC 用了 62 小时机器人轨迹，多数世界模型仓库仍只在少量仿真任务上做标准实验。低成本采集多样化的带动作数据，仍是真实部署的主要瓶颈。',
            ],
          },
          {
            type: 'paragraph',
            text: 'This post starts the JEPA Research Notes series. The next entries will go deeper into four areas: a close reading of SIGReg and LeJEPA with a minimal PyTorch implementation, hands-on experiments with LeWM and JEPA-WMs on planning tasks, a study of hierarchical and search-free planners such as PLDM, HWM and INTACT, and domain JEPAs in panoramas, medicine and multimodal models. The aim is to keep each note runnable, with code links, figures and the caveats that usually get left out of the abstract.',
            textZh:
              '本文是「JEPA 研究手记」系列的第一篇。接下来会深入四个方向：细读 SIGReg 与 LeJEPA 并配一份最小 PyTorch 实现；在规划任务上动手试 LeWM 与 JEPA-WMs；梳理 PLDM、HWM、INTACT 这类层次化与零搜索规划器；以及全景、医学与多模态中的领域 JEPA。每篇都会尽量保持“可跑起来”，附代码链接、图，以及摘要里通常不会写的注意事项。',
          },
          {
            type: 'quote',
            text: 'JEPA is no longer one paper or one model. It is an objective, a set of anti-collapse recipes, and a growing collection of repositories small enough to run on a single GPU.',
            textZh: 'JEPA 早已不只是一篇论文或一个模型。它是一套目标函数、一组反坍缩配方，以及一批单张 GPU 就足以跑起来的开源仓库。',
          },
        ],
      },
    ],
    links: [
      {
        href: 'https://github.com/facebookresearch/eb_jepa',
        label: 'EB-JEPA: single-GPU library and tutorials',
        labelZh: 'EB-JEPA：单卡库与教程',
      },
      {
        href: 'https://github.com/galilai-group/lejepa',
        label: 'LeJEPA: code and SIGReg',
        labelZh: 'LeJEPA：代码与 SIGReg',
      },
      {
        href: 'https://github.com/facebookresearch/jepa-wms',
        label: 'JEPA-WMs: pretrained world models and planning',
        labelZh: 'JEPA-WMs：预训练世界模型与规划',
      },
      {
        href: 'https://github.com/lucas-maes/le-wm',
        label: 'LeWorldModel: 15M-param end-to-end world model',
        labelZh: 'LeWorldModel：15M 参数的端到端世界模型',
      },
      {
        href: 'https://github.com/zju3dv/INTACT-JEPA',
        label: 'INTACT-JEPA: search-free intent-to-action control',
        labelZh: 'INTACT-JEPA：零搜索的意图到动作控制',
      },
      {
        href: 'https://github.com/DeepCybo-PhysAI/360-JEPA',
        label: '360-JEPA: panoramic representation learning',
        labelZh: '360-JEPA：全景表征学习',
      },
      {
        href: 'https://github.com/AbdelStark/awesome-jepa',
        label: 'Awesome JEPA: curated papers and code',
        labelZh: 'Awesome JEPA：论文与代码索引',
      },
    ],
  },
]
