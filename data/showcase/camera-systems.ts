import type { Showcase } from './types'

// 【技术报告】Camera Systems for 3D Reconstruction
// 汇总三篇技术报告：全局快门高速相机光子补全、相机阵列设计、相机轨迹优化。
// PDF 原文存于 public/uploads/papers/，配图存于 public/uploads/showcase/camera-systems/。
const showcase: Showcase = {
  id: 'camera-systems',
  hidden: true, // 暂时不可见；恢复可见时删除此行
  category: 'paper',
  kind: "research-project",
  abstract: "Three technical reports spanning the capture, layout, and planning stages of camera systems for 3D reconstruction: calibration-driven photon filling for global-shutter high-speed cameras, quality-aware camera array design, and submodular camera trajectory optimization.",
  abstractZh: "围绕面向三维重建的相机系统，汇总采集、布局与规划三个阶段的三篇技术报告：全局快门高速相机的标定驱动光子补全、质量感知相机阵列设计，以及次模相机轨迹优化。",
  keywords: ["Computational Imaging","High-Speed Imaging","Camera Array Design","View Planning","3D Reconstruction"],
  researchDirections: ["computational-imaging","inside-out-reconstruction"],
  date: '2026-12',
  title: 'Camera Systems for 3D Reconstruction',
  titleZh: '面向三维重建的相机系统',
  tagline:
    'Three technical reports spanning the capture, layout, and planning stages of camera systems: calibration-driven photon filling for global-shutter high-speed cameras, quality-aware camera array design, and submodular camera trajectory optimization.',
  taglineZh:
    '三篇技术报告，覆盖相机系统的采集、布局与规划三个阶段：全局快门高速相机的标定驱动光子补全、质量感知的相机阵列设计，以及次模相机轨迹优化。',
  tags: [
    'Technical Reports',
    'Computational Imaging',
    'High-Speed Camera',
    'Camera Array',
    'Trajectory Optimization',
  ],
  cover: {
    type: 'image',
    src: '/uploads/showcase/camera-systems/array-teaser.png',
    alt: 'Camera array design overview: initial pattern, initial reconstruction, viewpoint planning, and final reconstruction',
    altZh: '相机阵列设计概览：初始布局、初始重建、视角规划与最终重建',
    caption: 'Camera array design: initial capture pattern, viewpoint planning, and final reconstruction.',
    captionZh: '相机阵列设计：初始采集布局、视角规划与最终重建。',
  },
  links: [
    { label: 'Report 1: High-Speed Camera', href: '/showcase/photon-filling', icon: 'paper' },
    { label: 'Report 2: Camera Array Design', href: '/showcase/camera-array-design', icon: 'paper' },
    { label: 'Report 3: Trajectory Planning', href: '/showcase/submodular-view-planning', icon: 'paper' },
    { label: 'Photon Filling · PDF', href: '/uploads/papers/photon-filling.pdf', icon: 'pdf' },
    { label: 'Camera Array · PDF', href: '/uploads/papers/camera-array-design.pdf', icon: 'pdf' },
    { label: 'Trajectory Planning · PDF', href: '/uploads/papers/camera-trajectory-optimization.pdf', icon: 'pdf' },
  ],
  sections: [
    {
      title: 'Overview',
      titleZh: '项目概览',
      blocks: [
        {
          type: 'paragraph',
          text: 'The capture, layout, and planning stages of a camera system each impose a different optimization problem on 3D reconstruction. This project collects three technical reports that address the three stages in turn: calibration-driven photon filling for global-shutter high-speed cameras, quality-aware design of fixed multi-camera arrays, and submodular planning of camera trajectories. Each report is available as the original PDF draft together with its open-source code repository.',
          textZh:
            '相机系统的采集、布局与规划三个阶段，各自对应不同的三维重建优化问题。本项目汇总三篇技术报告，依次覆盖这三个阶段：全局快门高速相机的标定驱动光子补全、固定多相机阵列的质量感知设计，以及基于次模优化的相机轨迹规划。每篇报告均提供原始 PDF 稿件与配套开源代码库。',
        },
        {
          type: 'metrics',
          items: [
            { label: '技术报告', labelEn: 'Technical Reports', value: '3 篇', valueEn: '3' },
            { label: '系统阶段', labelEn: 'System Stages', value: '3 个', valueEn: '3' },
            { label: '开源代码库', labelEn: 'Open-Source Repositories', value: '3 个', valueEn: '3' },
            { label: '报告总页数', labelEn: 'Pages in Total', value: '31 页', valueEn: '31' },
          ],
        },
      ],
    },
    {
      title: 'Report 1: Calibration-Driven Photon Filling for Global-Shutter High-Speed Cameras',
      titleZh: '报告一：全局快门高速相机的标定驱动像素级光子补全',
      blocks: [
        {
          type: 'paragraph',
          text: 'Global-shutter CMOS sensors avoid motion distortion at kilohertz frame rates, but the in-pixel storage capacitor required for simultaneous charge transfer occupies 20-30% of the pixel area and lowers the fill factor and quantum efficiency by 10-20% relative to rolling-shutter back-illuminated sensors. With sub-millisecond exposures, the photon deficit produces dark, desaturated, and noisy frames. The report decomposes this deficit into two parts: a position-dependent part that calibration can invert, and a global architectural part that must be recovered from temporal information.',
          textZh:
            '全局快门 CMOS 传感器能以千赫兹帧率无畸变成像，但实现同时电荷转移所需的像素内存储电容占去 20-30% 的像素面积，使填充因子与量子效率相对卷帘快门背照式传感器下降 10-20%。在亚毫秒级曝光下，光子亏缺表现为暗、低饱和且噪声显著的画面。报告将亏缺分解为两类：可由标定确定性求逆的位置相关部分，以及需要从时间信息中恢复的全局架构部分。',
        },
        {
          type: 'quote',
          text: 'The photon deficit of a global-shutter sensor is not uniform and random; it has a deterministic, position-dependent structure that can be measured once via calibration.',
          textZh: '全局快门传感器的光子亏缺并非均匀随机，而是具有确定性的位置相关结构，可通过一次离线标定测得。',
        },
        {
          type: 'bullets',
          items: [
            'Layer 1: physical inversion. Flat-field, dark-frame, ColorChecker CCM, and CRF calibration yield a per-pixel inverse for vignetting, PRNU, DSNU, and CFA cross-talk.',
            'Layer 2: temporal recovery. Radiometric multi-frame fusion along optical-flow trajectories accumulates photons dispersed across consecutive frames.',
            'Layer 3: prior refinement. A lightweight Retinex prior compensates the remaining uncalibratable deficit and dark regions.',
            'Evaluated on BVI-Lowlight, LOL, and SID against single-frame, temporal-fusion, and prior-based baselines.',
          ],
          itemsZh: [
            '第一层：物理反演。平场、暗帧、ColorChecker CCM 与 CRF 标定给出逐像素逆映射，校正暗角、PRNU、DSNU 与 CFA 串扰。',
            '第二层：时间恢复。沿光流轨迹执行辐射度多帧融合，累积分散在连续帧中的光子。',
            '第三层：先验精修。轻量 Retinex 先验补偿剩余不可标定的亏缺与暗部区域。',
            '在 BVI-Lowlight、LOL 与 SID 上，与单帧、时序融合及先验类基线对比评估。',
          ],
        },
        {
          type: 'metrics',
          items: [
            { label: '管线层级', labelEn: 'Pipeline Layers', value: '3 层', valueEn: '3' },
            { label: '标定映射', labelEn: 'Calibration Maps', value: '4 类', valueEn: '4' },
            { label: '评测基准', labelEn: 'Benchmarks', value: '3 个', valueEn: '3' },
            { label: 'PDF 原文', labelEn: 'Original PDF', value: '6 页', valueEn: '6 pages' },
          ],
        },
      ],
    },
    {
      title: 'Report 2: Quality-Aware Camera Array Design via Entropy-Rate Submodular Maximization',
      titleZh: '报告二：基于熵率次模最大化的质量感知相机阵列设计',
      blocks: [
        {
          type: 'paragraph',
          text: 'Designing a fixed multi-camera array is a pre-deployment decision: camera placement is restricted to physically mountable poses, the number of cameras is a hard budget, and a poor layout cannot be corrected once the rig is installed. The report casts the task as selecting a fixed set of poses from a finite candidate set to maximize reconstruction fidelity. A quality-aware viewpoint graph fuses per-pixel reconstruction confidence from foundation models with a triangulation geometry reward that favors wide baselines and penalizes collinear arrangements. Maximizing the entropy rate of a random walk on this graph through loop redistribution yields a monotone submodular objective, so lazy greedy selection retains a constant-factor approximation guarantee while scaling to hundreds of candidate poses.',
          textZh:
            '固定多相机阵列的设计属于部署前决策：相机只能安装在物理上可部署的位姿上，相机数量是硬性预算，安装完成后无法再纠正错误布局。报告将阵列设计表述为从有限候选位姿集合中选出一组固定相机，以最大化重建保真度。质量感知视角图将基础模型的逐像素重建置信度与三角化几何奖励相结合，后者偏好大基线并抑制共线布局。通过环路重分配在该图上最大化随机游走的熵率，可得到单调次模目标，使惰性贪心选择在保持常数因子近似保证的同时扩展到数百个候选位姿。',
        },
        {
          type: 'bullets',
          items: [
            'Quality-aware viewpoint graph: confidence-weighted coverage plus a triangulation angle reward that suppresses collinear and coplanar degeneracies.',
            'Entropy-rate submodular maximization: loop redistribution proves monotonicity and gives a constant-factor greedy guarantee.',
            'Two-stage deployment-aware selection: a set-cover seed followed by entropy-rate refinement for real capture rigs.',
            'At k=15 on synthetic scenes: 26.68 dB PSNR (SSIM 0.834, LPIPS 0.231), +0.20 dB over the strongest sequential NBV baseline, 10% lower Chamfer Distance and 9% higher F-Score than NBV.',
            'On the enclosed room scene at k=10: F-Score 0.214 vs. 0.017 for coverage-greedy and NBV baselines (12.5x), Chamfer Distance 854 vs. 1557.',
          ],
          itemsZh: [
            '质量感知视角图：置信度加权覆盖，加上抑制共线与共面退化的三角化角度奖励。',
            '熵率次模最大化：环路重分配证明单调性，并给出常数因子贪心近似保证。',
            '两阶段部署感知选择：集合覆盖种子加熵率精修，面向真实采集装置。',
            '合成场景 k=15：26.68 dB PSNR（SSIM 0.834，LPIPS 0.231），较最强顺序 NBV 基线提升 0.20 dB，Chamfer Distance 降低 10%，F-Score 提升 9%。',
            '室内自遮挡场景 k=10：F-Score 0.214，覆盖贪心与 NBV 基线仅 0.017（12.5 倍），Chamfer Distance 854 对 1557。',
          ],
        },
        {
          type: 'gallery',
          cols: 2,
          images: [
            {
              type: 'image',
              src: '/uploads/showcase/camera-systems/array-overview.png',
              alt: 'Quality-aware camera array design pipeline: candidate generation, viewpoint graph, entropy-rate maximization, and array output',
              altZh: '质量感知相机阵列设计管线：候选生成、视角图、熵率最大化与阵列输出',
              caption: 'The array design pipeline: candidate generation, quality-aware viewpoint graph, entropy-rate selection, and budget-limited output.',
              captionZh: '阵列设计管线：候选生成、质量感知视角图、熵率选择与预算受限输出。',
            },
            {
              type: 'image',
              src: '/uploads/showcase/camera-systems/array-graph.png',
              alt: 'Loop redistribution on the viewpoint graph preserving row sums while making the entropy-rate objective monotone submodular',
              altZh: '视角图上的环路重分配在保持行和的同时使熵率目标单调次模',
              caption: 'Loop redistribution turns the entropy-rate objective monotone submodular while preserving row sums.',
              captionZh: '环路重分配在保持行和的同时，将熵率目标变为单调次模函数。',
            },
            {
              type: 'image',
              src: '/uploads/showcase/camera-systems/array-budget-curve.png',
              alt: 'PSNR versus camera budget for one-shot submodular selection and sequential NBV baselines on terrain, cityscape, room, and average',
              altZh: '一次性次模选择与顺序 NBV 基线在地形、城市、室内及平均上的 PSNR 与相机预算关系',
              caption: 'PSNR vs. camera budget k: one-shot submodular selection against sequential NBV baselines.',
              captionZh: 'PSNR 随相机预算 k 的变化：一次性次模选择对比顺序 NBV 基线。',
            },
            {
              type: 'image',
              src: '/uploads/showcase/camera-systems/array-real.png',
              alt: 'Qualitative reconstruction comparison on real scenes between our method, overhead, and random placements',
              altZh: '真实场景重建定性对比：本方法、顶部布局与随机布局',
              caption: 'Qualitative comparison on real scenes: our selection vs. overhead and random baselines.',
              captionZh: '真实场景定性对比：本方法对比顶部布局与随机布局基线。',
            },
          ],
        },
      ],
    },
    {
      title: 'Report 3: Submodular View Planning for Active Camera Trajectory Optimization',
      titleZh: '报告三：面向主动相机轨迹优化的次模视角规划',
      blocks: [
        {
          type: 'paragraph',
          text: 'Active 3D reconstruction requires a moving camera to select trajectories that jointly maximize scene coverage and reconstruction fidelity while minimizing travel distance. The report proposes a three-stage framework: sample kinematically feasible motion primitives in a physically constrained motion space; assemble them into a finite library of executable 3D roaming trajectories through smoothing and budget-constrained chaining; and select a near-optimal trajectory by greedily maximizing a submodular coverage-and-confidence objective with a 1 - 1/e approximation guarantee. The objective operates on the evolving reconstruction, so the planner runs online without a prior scene model or offline computation.',
          textZh:
            '主动三维重建要求移动相机在最小化行进距离的同时，联合最大化场景覆盖与重建保真度。报告提出三阶段框架：在受物理约束的运动空间中采样运动学可行的运动基元；经平滑与预算受限的串联组装为有限的可执行三维漫游轨迹库；最后通过贪心最大化次模覆盖与置信度目标，选出近似最优轨迹，并具有 1 - 1/e 近似保证。目标函数直接作用在持续更新的重建结果上，因此规划器可在线运行，无需先验场景模型或离线计算。',
        },
        {
          type: 'bullets',
          items: [
            'Receding-horizon greedy planner on kinematically feasible motion primitives, with visibility predicted by splatting the current map into candidate frustums.',
            'Coverage-and-confidence submodular objective: the confidence term lifts a blind coverage planner from 85.5% to 96.5% under a partial-map protocol.',
            'A feed-forward YOLO26-Depth backend reaches 95.4% without oracle novelty, matching or exceeding the full-map bound on 4 of 6 scenes.',
            'Unified benchmark: 15 methods over 23 scenes; Ours(lambda=0) reaches 97.4 +/- 2.1% coverage, best of all 15 methods on Tanks & Temples.',
            'Multi-UAV extension: communication-coupled greedy reduces E90 energy by 28%, and by 38% at N=8.',
          ],
          itemsZh: [
            '滚动时域贪心规划器作用于运动学可行的运动基元，通过将当前地图泼溅到候选视锥预测可见性。',
            '覆盖与置信度次模目标：在部分地图协议下，置信度项将盲覆盖规划从 85.5% 提升至 96.5%。',
            '前馈 YOLO26-Depth 后端达到 95.4%，无需 oracle 新颖度，并在 6 个场景中的 4 个达到或超过完整地图上界。',
            '统一基准：23 个场景上的 15 种方法；Ours(lambda=0) 在 Tanks & Temples 上达到 97.4 +/- 2.1% 覆盖率，为 15 种方法中最优。',
            '多无人机扩展：通信耦合贪心将 E90 能耗降低 28%，N=8 时为 38%。',
          ],
        },
        {
          type: 'gallery',
          cols: 2,
          images: [
            {
              type: 'image',
              src: '/uploads/showcase/cto-cover.png',
              alt: 'Interactive trajectory planning GUI showing viewpoints, planned path, and live coverage estimate',
              altZh: '交互式轨迹规划 GUI，展示视点、规划路径与实时覆盖估计',
              caption: 'Interactive trajectory planning GUI: viewpoints, planned path, and live coverage estimate.',
              captionZh: '交互式轨迹规划 GUI：视点、规划路径与实时覆盖估计。',
            },
            {
              type: 'image',
              src: '/uploads/showcase/cto-15methods.jpg',
              alt: 'Coverage versus budget curves across 15 methods on unified benchmark scenes',
              altZh: '统一基准场景上 15 种方法的覆盖-预算对比曲线',
              caption: 'Coverage vs. budget across 15 methods on the unified benchmark.',
              captionZh: '统一基准下 15 种方法的覆盖-预算对比。',
            },
          ],
        },
      ],
    },
  ],
}

export default showcase
