import type { Showcase } from './types'

// 【论文】Submodular View Planning for Active Camera Trajectory Optimization (CVPR 2027 submission)
const showcase: Showcase = {
  id: 'submodular-view-planning',
  category: 'paper',
  kind: 'paper',
  abstract:
    'Active 3D reconstruction and exploration require a moving camera to select trajectories that jointly maximize scene coverage and reconstruction fidelity while minimizing travel distance. We present a submodular trajectory planning framework that avoids exhaustive search in three stages: (i) sampling kinematically feasible motion primitives in a physically constrained motion space; (ii) assembling them into a finite library of executable 3D roaming trajectories via smoothing and budget-constrained chaining; and (iii) selecting a near-optimal trajectory by greedily maximizing a submodular coverage-and-confidence objective, which provides a (1−1/e) approximation guarantee for the NP-hard selection problem. The reconstruction utility of scene elements observed along a trajectory exhibits diminishing returns: the marginal information gain of a new viewpoint decreases as the observed set grows. This structure allows an online, computationally lightweight greedy planner to operate directly on the evolving reconstruction without prior scene models or offline computation. Experiments on public benchmarks and a self-collected real-world dataset show superior viewpoint coverage and reconstruction quality with a provable bound on the approximation error.',
  abstractZh:
    '主动三维重建与探索要求移动相机在最小化行进距离的同时，选出能联合最大化场景覆盖与重建保真度的轨迹。这些目标通过相机运动与可见性几何相互耦合，使轨迹优化成为 NP 难问题，穷举可行轨迹不可行。本论文提出一个次模轨迹规划框架，分三个阶段避免穷举搜索：(i) 在受物理约束的运动空间中采样运动学可行的运动基元；(ii) 通过平滑与预算受限的串联，将它们组装为有限的可执行三维漫游轨迹库；(iii) 通过贪心最大化次模覆盖与置信度目标选出近似最优轨迹，为该 NP 难选择问题提供 (1−1/e) 近似保证。沿轨迹观察到的场景元素，其重建效用呈现边际收益递减：随着已观察集合扩大，新视点带来的边际信息增益下降。这一结构使在线、计算轻量的贪心规划器能够直接作用于持续更新的重建结果，无需先验场景模型或离线计算。在公开数据集与自采真实场景数据集上的实验表明，该方法在视点覆盖与重建质量上优于基线，同时给出可证明的近似误差理论界。',
  keywords: [
    'Camera Trajectory Optimization',
    'Submodular Maximization',
    'Active View Planning',
    'Reconstruction Confidence',
    '3D Gaussian Splatting',
  ],
  researchDirections: ['computational-imaging', 'inside-out-reconstruction', 'robotics'],
  date: '2026-11',
  title: 'Submodular View Planning for Active Camera Trajectory Optimization',
  titleZh: '主动相机轨迹优化的次模视角规划',
  tagline:
    'Online camera trajectory planning for 3D Gaussian Splatting reconstruction: a receding-horizon greedy planner maximizes a monotone submodular coverage-and-confidence objective with a (1−1/e) approximation guarantee.',
  taglineZh:
    '面向三维高斯泼溅重建的在线相机轨迹规划：滚动时域贪心规划器最大化单调次模的覆盖与置信度目标，并具有 (1−1/e) 近似保证。',
  tags: ['CVPR 2027', 'Submodular', '3DGS', 'View Planning', 'Trajectory Optimization'],
  cover: {
    type: 'image',
    src: '/uploads/showcase/cto/teaser.png',
    alt: 'Teaser: passive capture versus submodular view planning under the same path budget on the flowers scene',
    altZh: '对比图：同一路径预算下被动采集与次模视角规划在 flowers 场景上的覆盖差异',
    caption:
      'Under an equal path budget, submodular view planning raises coverage from 9.4% (random walk) to 21.9% (ours) on the flowers scene; the objective scores diminishing returns directly on the 3D Gaussian map.',
    captionZh:
      '相同路径预算下，次模视角规划把 flowers 场景的覆盖率从随机漫步的 9.4% 提升到本方法的 21.9%；目标函数直接在三维高斯地图上刻画边际收益递减。',
  },
  links: [
    {
      label: 'Paper PDF',
      href: '/uploads/papers/camera-trajectory-optimization.pdf',
      icon: 'pdf',
    },
    {
      label: 'Supplementary PDF',
      href: '/uploads/papers/camera-trajectory-optimization-suppl.pdf',
      icon: 'pdf',
    },
    {
      label: 'GitHub',
      href: 'https://github.com/arthurlirui/camera-trajectory-optimization',
      icon: 'github',
    },
    {
      label: 'Camera Systems Collection',
      href: '/showcase/camera-systems',
      icon: 'paper',
    },
  ],
  sections: [
    {
      title: 'Overview',
      titleZh: '项目概览',
      blocks: [
        {
          type: 'paragraph',
          text: 'High-quality 3D reconstruction depends not only on the reconstruction algorithm but on the viewpoints from which the scene is observed. 3D Gaussian Splatting delivers photorealistic novel views in real time, yet sparse or poorly distributed camera paths leave unobserved regions with blurry geometry, floaters, and large photometric error. This paper studies online camera trajectory planning for 3D reconstruction and exploration in unknown environments, where a mobile camera must balance travel distance, reconstruction fidelity, and viewpoint coverage. Planning objectives are usually defined on proxy maps rather than on the reconstruction itself, and most existing planners require a prior scene model or offline computation; this work builds both the objective and the planner directly on the evolving Gaussian map.',
          textZh:
            '高质量三维重建不仅取决于重建算法，也取决于从哪些视点观察场景。三维高斯泼溅能够实时合成照片级新视角，但稀疏或分布不均的相机路径会让未观测区域出现模糊几何、漂浮物与较大的光度误差。本论文研究未知环境下面向三维重建与探索的在线相机轨迹规划：移动相机需要在行进距离、重建保真度与视点覆盖之间取得平衡。现有规划目标通常定义在体素、占据栅格或位姿图等代理表示上，且多数规划器需要先验场景模型或离线计算；本工作在持续更新的高斯地图上同时构建目标和规划器。',
        },
        {
          type: 'bullets',
          items: [
            'A submodular objective that captures the diminishing returns of trajectory design for reconstruction, jointly scoring coverage and confidence utilities; greedy maximization yields a (1−1/e) approximation guarantee for the NP-hard selection problem.',
            'A receding-horizon greedy planner that makes the objective practical online, without a prior scene model or offline computation: candidates are kinematically feasible motion primitives, and visibility is predicted by splatting the current map into each candidate frustum with feed-forward confidence.',
            'Evaluation against 3 classical heuristics and 6 adapted learning-based baselines under equal path budgets on public benchmarks and a self-collected real-world dataset.',
          ],
          itemsZh: [
            '刻画重建轨迹设计中边际收益递减的次模目标，联合衡量覆盖效用与置信度效用；对该 NP 难选择问题，贪心最大化具有 (1−1/e) 近似保证。',
            '滚动时域贪心规划器使目标可在线落地，无需先验场景模型或离线计算：候选为运动学可行的运动基元，可见性通过将当前地图泼溅到候选视锥并结合前馈置信度进行预测。',
            '在公开基准与自采真实场景数据集上，以相同路径预算对比 3 种经典启发式与 6 种适配的学习型基线。',
          ],
        },
        {
          type: 'image',
          media: {
            type: 'image',
            src: '/uploads/showcase/cto/system-overview.png',
            alt: 'System overview: motion primitives, visibility prediction, submodular objective, efficiency-ratio selection, and receding-horizon map update',
            altZh: '系统总览：运动基元采样、可见性预测、次模目标、效率比选择与滚动时域地图更新',
            caption:
              'System overview. At each step the planner samples kinematically feasible motion primitives, predicts the visible Gaussians for each candidate by splatting the current map, and scores candidates by the marginal gain of F = f + λ d per unit travel distance; it executes the best candidate, captures an image, and updates the map, closing the receding-horizon loop on the same Gaussian representation that drives rendering.',
            captionZh:
              '系统总览。每个规划步中，规划器采样运动学可行的运动基元，通过把当前高斯地图泼溅到候选视锥来预测可见高斯，并按 F = f + λ d 的单位行进距离边际增益为候选打分；随后执行最优候选、采集图像并更新地图，在驱动渲染的同一高斯表示上构成滚动时域闭环。',
          },
        },
      ],
    },
    {
      title: 'Method',
      titleZh: '方法',
      blocks: [
        {
          type: 'paragraph',
          text: 'At time t the camera has state x_t in SE(3) and incrementally builds a map M_t from sensor observations. The formulation only assumes that M_t provides a set of scene elements G_t (Gaussians, points, or voxels) and a visibility relation, so it does not depend on a specific representation. The coverage utility f(S) sums a concave saturation φ(n_g) over scene elements, where n_g is the number of selected viewpoints from which g is visible, so the first observation carries most of the gain and re-observing the same geometry cannot inflate the score. The confidence utility d(S) scores a voxel grid X with side length δ_vox and keeps the best per-voxel prediction along the trajectory, where each viewpoint carries an independent feed-forward confidence prediction c_v(x) in [0,1] and the weight 1 − C_x(M_t) is the current confidence deficit of the voxel. Both terms are monotone and submodular, and their non-negative weighted sum F(S) = f(S) + λ d(S) is also monotone submodular. Under a path budget B, the planner selects v_t* = argmax_v ΔF(v | S_t) / c(x_t, v), the candidate with the largest marginal gain per unit travel distance, and applies this rule in a receding-horizon loop.',
          textZh:
            '在时刻 t，相机状态为 SE(3) 中的 x_t，并根据传感器观测增量式构建地图 M_t。该表述只要求 M_t 提供场景元素集合 G_t（高斯、点或体素）及可见性关系，因此不依赖具体表示。覆盖效用 f(S) 对场景元素累加凹饱和函数 φ(n_g)，其中 n_g 是选中视点中能看到 g 的数量：首次观测贡献主要增益，重复观测同一几何不会抬高得分。置信度效用 d(S) 在边长为 δ_vox 的三维体素网格 X 上评分，并保留轨迹上每个体素的最佳预测；每个视点带有独立的前馈置信度预测 c_v(x) ∈ [0,1]，权重 1 − C_x(M_t) 表示该体素当前的置信度亏缺。两项均为单调次模函数，其非负加权和 F(S) = f(S) + λ d(S) 同样单调次模。在路径预算 B 下，规划器选择 v_t* = argmax_v ΔF(v | S_t) / c(x_t, v)，即单位行进距离边际增益最大的候选，并在滚动时域循环中反复执行该规则。',
        },
        {
          type: 'bullets',
          items: [
            'Coverage utility: f(S) = Σ_g w_g φ(n_g(S)) with φ concave and φ(0) = 0. The implementation sets w_g ≡ 1 and a large κ, so φ approaches the hard cap min(1, n) and each Gaussian is counted at most once.',
            'Confidence utility: d(S) = (1/|X|) Σ_x (1 − C_x(M_t)) · max_{v∈S} c_v(x). A candidate gains only where the voxel is currently unreliable and the predicted observation exceeds the cached maximum; exact repeats earn nothing.',
            'Receding-horizon planning over m = 20 kinematically feasible motion primitives per step (rotate-in-place, straight, curved arcs), visibility predicted by EWA-splatting the current map into each candidate frustum without transmittance tests.',
            'Interchangeable feed-forward confidence backend: a monocular depth model such as YOLO26-Depth or Depth-Anything, run on a single rendered image per candidate; the planner runs at about 150 ms per step.',
          ],
          itemsZh: [
            '覆盖效用：f(S) = Σ_g w_g φ(n_g(S))，φ 为凹函数且 φ(0) = 0。实现中取 w_g ≡ 1 与较大的 κ，使 φ 逼近硬上限 min(1, n)，每个高斯至多计一次。',
            '置信度效用：d(S) = (1/|X|) Σ_x (1 − C_x(M_t)) · max_{v∈S} c_v(x)。只有当前体素不可靠且候选预测高于缓存最大值时才有增益，完全重复的观测收益为零。',
            '滚动时域规划每步生成 m = 20 个运动学可行的运动基元（原地旋转、直线、弧线），可见性通过把当前地图 EWA 泼溅到候选视锥预测，省略透射率测试。',
            '可替换的前馈置信度后端：YOLO26-Depth 或 Depth-Anything 等单目深度模型，只需每候选渲染一张 RGB 图像；规划器约 150 ms/步。',
          ],
        },
        {
          type: 'image',
          media: {
            type: 'image',
            src: '/uploads/showcase/cto/candidate-sampling.png',
            alt: 'Per-step candidate sampling and marginal-gain bars',
            altZh: '每步候选采样与边际增益柱状图',
            caption:
              'Per-step candidate sampling and marginal-gain selection (top-down). The planner samples m = 20 kinematically feasible primitives from the current pose x_t (eight representative candidates shown). Trajectories are color-coded by predicted marginal gain: candidates pointing into the under-observed sector score high, while candidates that revisit covered regions suffer diminishing returns; the planner executes the candidate with the largest gain per unit travel cost ΔF(v)/d(v).',
            captionZh:
              '每步候选采样与边际增益选择（俯视图）。规划器从当前位姿 x_t 采样 m = 20 个运动学可行的运动基元（图示为 8 个代表性候选）。轨迹颜色表示预测边际增益：指向观测不足扇区的候选得分高，重复访问已覆盖区域的候选受边际收益递减影响；规划器执行单位行进距离增益 ΔF(v)/d(v) 最大的候选。',
          },
        },
      ],
    },
    {
      title: 'Experiments',
      titleZh: '实验结果',
      blocks: [
        {
          type: 'paragraph',
          text: 'Experiments use 36 real-world 3DGS scenes: 14 Tanks and Temples scenes, 9 Mip-NeRF 360 scenes, and 13 self-collected scenes captured with an XGridP1 backpack scanner, with 0.3 to 10 million Gaussians per scene. Each scene is a pre-trained 3DGS model, and all methods share an equal path budget of D times the camera-capture-region extent (headline numbers at D = 4, with D in {1, 2, 4} swept). The baseline set contains 3 classical heuristics (Random Walk, Lawnmower, Frontier-Based) and 6 adapted learning-based methods (FisherRF, ActiveGAMER, TRACE, POp-GS, NARUTO, Active3D), compared with two variants of ours: Our-Cov (λ = 0, coverage-focused) and Our-Rec (λ = 0.5, reconstruction-focused). Primary metrics are coverage (fraction of reference Gaussians observed at least once), path length, and mean inter-viewpoint baseline.',
          textZh:
            '实验使用 36 个真实三维高斯场景：14 个 Tanks and Temples 场景、9 个 Mip-NeRF 360 场景，以及 13 个用 XGridP1 背包扫描仪采集的自采场景，每个场景约 0.3 至 10 百万高斯。所有场景均为预训练的 3DGS 模型，各方法共享相同路径预算，即相机采集区域范围的 D 倍（主表取 D = 4，并扫描 D ∈ {1, 2, 4}）。基线包括 3 种经典启发式（Random Walk、Lawnmower、Frontier-Based）与 6 种适配的学习型方法（FisherRF、ActiveGAMER、TRACE、POp-GS、NARUTO、Active3D），对比本方法的两个变体：聚焦覆盖的 Our-Cov（λ = 0）与聚焦重建的 Our-Rec（λ = 0.5）。主要指标为覆盖率（至少被观测一次的参考高斯比例）、路径长度与平均视点基线。',
        },
        {
          type: 'image',
          media: {
            type: 'image',
            src: '/uploads/showcase/cto/coverage-vs-budget.png',
            alt: 'Coverage versus travelled distance curves for 11 methods on three datasets',
            altZh: '三个数据集上 11 种方法的覆盖率随行进距离变化曲线',
            caption:
              'Coverage C(D) versus travelled distance on Tanks and Temples, Mip-NeRF 360, and the self-collected dataset for all 11 methods. Curves are means over scenes and 3 seeds; shaded bands on our two variants are ±1 std. Our-Cov leads at every budget on Mip-NeRF 360 and from mid-budget onward on Tanks and Temples (96.8% and 96.6% at the largest budget), and leads at every budget beyond the first on the self-collected dataset.',
            captionZh:
              'Tanks and Temples、Mip-NeRF 360 与自采数据集上全部 11 种方法的覆盖率 C(D) 随行进距离变化曲线。曲线为各场景与 3 个随机种子的均值，本方法两个变体的阴影带为 ±1 标准差。Our-Cov 在 Mip-NeRF 360 上全程领先，在 Tanks and Temples 上从中段预算起领先（最大预算时分别为 96.8% 与 96.6%），在自采数据集上除初始阶段外全程领先。',
          },
        },
        {
          type: 'bullets',
          items: [
            'Our-Cov attains the highest mean coverage at the largest budget: 96.8% ± 2.9 on Tanks and Temples (ahead of 95.4% for the strongest adapted surrogates) and 96.6% ± 7.6 on Mip-NeRF 360 (edging out TRACE at 96.4%). On the self-collected dataset it reaches 98.9% at the largest budget with the best AUC (0.968); the full objective reaches 97.3%.',
            'The theoretical guarantee separates the method from adapted surrogates: submodularity of the coverage-and-confidence objective gives a (1−1/e) approximation to the optimal trajectory, while CELF lazy evaluation keeps greedy selection tractable at about 150 ms per step.',
            'Ablation (full-map protocol): coverage saturates for every λ in a 9-point sweep from 0 to 2.0 (97.7% to 99.4% on Tanks and Temples, 96.8% to 98.3% on Mip-NeRF 360, 100% on NeRF-Synthetic, and 99.0% on the self-collected scans). Coverage-only (λ = 0) is the strongest setting on the two public benchmarks; λ = 0.5 is retained because the confidence term is behaviourally inert under a full map and the sum remains monotone submodular.',
            'Partial-map online protocol: the blind coverage-only planner performs like random walk (85.5%), the confidence term with an oracle backend lifts coverage to 96.5%, and a feed-forward YOLO26-Depth backend reaches 95.4% mean true coverage without oracle knowledge, improving over the blind planner on all six scenes.',
          ],
          itemsZh: [
            'Our-Cov 在最大预算下取得最高平均覆盖率：Tanks and Temples 上为 96.8% ± 2.9（高于最强适配代理基线的 95.4%），Mip-NeRF 360 上为 96.6% ± 7.6（略高于 TRACE 的 96.4%）；在自采数据集上以 98.9% 的最高覆盖率与最佳 AUC（0.968）领先，完整目标达到 97.3%。',
            '理论保证是本方法与适配代理基线的关键区别：覆盖与置信度目标的次模性给出 (1−1/e) 的近似保证，CELF 惰性评估使贪心选择保持在约 150 ms/步。',
            '消融（完整地图协议）：在 λ 从 0 到 2.0 的 9 点扫描中覆盖率均接近饱和（Tanks and Temples 为 97.7% 至 99.4%，Mip-NeRF 360 为 96.8% 至 98.3%，NeRF-Synthetic 为 100%，自采扫描为 99.0%）。仅覆盖（λ = 0）在两个公开基准上最强；保留 λ = 0.5 是因为完整地图下置信度项几乎不改变行为，且加权和仍保持单调次模。',
            '部分地图在线协议：盲目的仅覆盖规划器表现与随机漫步相当（85.5%），置信度项配合 oracle 后端可将覆盖率提高到 96.5%，前馈 YOLO26-Depth 后端无需 oracle 知识即可达到 95.4% 平均真实覆盖率，并在全部 6 个场景上优于盲目规划器。',
          ],
        },
        {
          type: 'image',
          media: {
            type: 'image',
            src: '/uploads/showcase/cto/ablation-sensitivity.png',
            alt: 'Hyperparameter sensitivity curves on Tanks and Temples',
            altZh: 'Tanks and Temples 上的超参数敏感性曲线',
            caption:
              'Hyperparameter sensitivity on Tanks and Temples, one parameter at a time around the default. Every tested value of every parameter stays within 0.6 coverage points of the default at the largest path budget, confirming the planner is robust to its own hyperparameters.',
            captionZh:
              'Tanks and Temples 上的单参数超参数敏感性。在最大路径预算下，每个参数的每个测试值都与默认配置相差不超过 0.6 个覆盖率点，说明规划器对自身超参数稳健。',
          },
        },
        {
          type: 'metrics',
          items: [
            { label: '评测场景', labelEn: 'Scenes', value: '36 个', valueEn: '36' },
            { label: '对比方法', labelEn: 'Baselines', value: '9 种', valueEn: '9' },
            { label: '最高覆盖率', labelEn: 'Best Coverage', value: '96.8%', valueEn: '96.8%' },
            { label: '近似保证', labelEn: 'Guarantee', value: '1−1/e', valueEn: '1−1/e' },
          ],
        },
      ],
    },
    {
      title: 'Limitations and Outlook',
      titleZh: '局限与展望',
      blocks: [
        {
          type: 'paragraph',
          text: 'Two limitations remain: visibility prediction ignores alpha-blending transmittance, and evaluation replays trajectories offline rather than in closed-loop deployment. Natural next steps include a transmittance-aware visibility variant, closed-loop deployment, and distributed multi-robot planning, where the submodular structure extends the greedy guarantee to coordinated teams.',
          textZh:
            '目前仍有两个局限：可见性预测忽略 alpha 混合的透射率，评测通过离线回放轨迹完成，尚未在闭环中部署。后续工作包括透射率感知的可见性变体、闭环部署，以及分布式多机器人规划，其中次模结构可将贪心近似保证扩展到协同团队。',
        },
      ],
    },
  ],
}

export default showcase
