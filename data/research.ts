// 研究专题数据 — 由 publications/projects + 自我介绍归纳。
// 每个专题对应一个独立页面 /research/[id]，逐篇介绍相关论文工作。
// relatedPubIds 按年份降序排列（与 publications 全局排序一致）。

// 首页「研究方向」卡片内的并排研究 demo 小窗（3 个一组）。
// 素材为压缩版 tile（/uploads/showcase/research-tiles/，图 ~30KB、视频 ~130KB），
// caption 用作小窗下方的双语标签；视频静音循环自动播放。
import type { ShowcaseMedia } from './showcase/types'

// 专题页"主题研究内容"板块：逐篇论文的主题化解读。
// theme 为该篇论文在此专题下的子主题标签；problem / method / finding
// 分别是「面对的问题 / 提出的方法 / 取得的成果」三段式内容分析。
export interface PaperIntro {
  pubId: string
  theme: string
  themeZh: string
  problem: string
  problemZh: string
  method: string
  methodZh: string
  finding: string
  findingZh: string
}

// 专题详情页内嵌的实时在线演示：浏览器小窗口（iframe）预览外部站点，
// 版式复用首页创业项目演示窗（顶栏 + iframe + 说明）。
export interface ResearchLiveDemo {
  url: string
  name: string
  nameZh: string
  tagline: string
  taglineZh: string
}

// 专题下的延伸页面（如 World Simulation 的方向愿景页）：专题页顶部横幅与
// /research 索引卡片上的副链接都会指向它。
export interface ResearchSubPage {
  href: string
  label: string
  labelZh: string
  shortLabel: string
  shortLabelZh: string
  description: string
  descriptionZh: string
}

export interface ResearchTopic {
  id: string
  title: string
  titleZh: string
  icon: 'box' | 'sparkles' | 'camera' | 'waves' | 'scan' | 'bot' | 'globe'
  summary: string
  summaryZh: string
  description: string
  descriptionZh: string
  keywords: string[]
  relatedPubIds: string[]
  relatedProjectIds: string[]
  paperIntros: PaperIntro[]
  demos: ShowcaseMedia[]
  liveDemo?: ResearchLiveDemo
  subPages?: ResearchSubPage[]
}

export const researchTopics: ResearchTopic[] = [
  {
    id: 'inside-out-reconstruction',
    title: 'Inside-Out 3D Reconstruction',
    titleZh: '三维重建：由外而内，透视万物',
    icon: 'box',
    summary:
      'Neural rendering and differentiable tomography that reconstruct appearance and geometry from the outside, and hidden interior structure from within.',
    summaryZh: '神经渲染与可微层析：由外重建物体的外观与几何，由内透视隐藏的内部结构。',
    description:
      'Every problem in this line of work is an inverse problem: given rays that bounced off or passed through an object, recover the 3D reality behind the measurements. From the outside, I build neural and differentiable rendering systems that reconstruct appearance and geometry from casual multi-view photography, covering joint shape and reflectance recovery in uncontrolled environments, dynamic scene reconstruction without masks or segmentation, and compact dynamic NeRF built on wavelet transforms and learnable codebooks. From the inside, the same differentiable rendering engine drives tomographic reconstruction where the rays are X-rays: IntraTomo (ICCV 2021) recovers 45° limited-angle, 8-view sparse, and 8× super-resolution CT from self-supervised density fields; NeAT (SIGGRAPH 2022) generalizes the idea into neural adaptive tomography; adaptive differentiable grids bring joint reconstruction and denoising to cryo-electron tomography; and newer representations, from geometry-adaptive polyhedra to material-aware temporal Gaussians, push into sparse-view and continuous-time dynamic CT. Beyond reconstruction itself, ladder-style parameter-efficient tuning adapts large point-cloud models for 3D understanding at a fraction of the full fine-tuning cost.',
    descriptionZh:
      '这条线上的每个问题都是反问题：给定从物体表面反射或穿透物体的光线，恢复测量背后的三维真实。由外，我构建神经与可微渲染系统，从随手拍摄的多视角照片重建外观与几何，涵盖非受控环境下的形状与反射率联合恢复、无需掩码与分割的动态场景重建，以及基于小波变换与可学习码本的紧凑动态 NeRF。由内，同一套可微渲染引擎驱动光线变为 X 射线的层析重建：IntraTomo（ICCV 2021）以自监督密度场恢复 45° 有限角、8 视图稀疏与 8× 超分辨 CT；NeAT（SIGGRAPH 2022）将这一思路推广为神经自适应层析；可微自适应网格为冷冻电子层析带来重建与去噪的联合求解；从几何自适应多面体到材质感知时间高斯场的新表示，则把能力推进到稀疏视图与连续时间动态 CT。在重建之外，阶梯式参数高效适配让大型点云模型以远低于全量微调的代价获得三维理解能力。',
    keywords: [
      'Differentiable Rendering',
      'Neural Radiance Fields',
      '3D Gaussian Splatting',
      'Tomographic Reconstruction',
      'Novel View Synthesis',
      'Inverse Rendering',
      'Cryo-Electron Tomography',
      'Parameter-Efficient Fine-Tuning',
    ],
    relatedPubIds: [
      'mat-gaussian',
      'point-ladder-tuning',
      'geometry-adaptive-polyhedron',
      'cwc-dnerf',
      'adaptive-diff-grids-cryo-et',
      'neat',
      'neural-adaptive-scene-tracing',
      'shape-reflectance-diff-rendering',
      'intratomo',
    ],
    relatedProjectIds: ['ct-tomography', 'neural-3d-reconstruction', 'dynamic-gs'],
    demos: [
      {
        type: 'video',
        src: '/uploads/showcase/research-tiles/tile-dynamic-gs.mp4',
        caption: 'Dynamic Scene Recon',
        captionZh: '动态场景重建',
      },
      {
        type: 'video',
        src: '/uploads/showcase/research-tiles/tile-mat-gaussian.mp4',
        caption: 'Dynamic CT',
        captionZh: '动态 CT 重建',
      },
      {
        type: 'video',
        src: '/uploads/showcase/research-tiles/tile-polyhedron.mp4',
        caption: 'Polyhedron Recon',
        captionZh: '多面体重建',
      },
    ],
    paperIntros: [
      {
        pubId: 'mat-gaussian',
        theme: 'Continuous-time & Dynamic Reconstruction',
        themeZh: '连续时间与动态重建',
        problem:
          'Conventional tomography assumes the object stays still during a scan. When the specimen or industrial part changes while projections are being acquired, frame-by-frame reconstruction ignores temporal continuity and yields inconsistent volumes.',
        problemZh:
          '传统层析假设扫描期间物体静止。当样品或工业部件在投影采集过程中发生变化时，逐帧重建忽略时间连续性，产生不一致的体积。',
        method:
          'Represents the object as a material-aware temporal Gaussian field, a continuous-time model of density and material change, so that the whole projection stream is exploited jointly instead of frame by frame.',
        methodZh:
          '将物体表示为材质感知的时间高斯场（密度与材质变化的连续时间模型），使整条投影流被联合利用，而非逐帧处理。',
        finding:
          'Recovers high-quality time-varying volumes from continuous projection streams, extending tomography to dynamic processes.',
        findingZh:
          '从连续投影流中恢复高质量时变体积，将层析成像拓展到动态过程。',
      },
      {
        pubId: 'geometry-adaptive-polyhedron',
        theme: 'Structured Reconstruction Representations',
        themeZh: '结构化重建表示',
        problem:
          'Fixed voxel and regular-grid representations waste capacity on empty regions and introduce blocky artifacts once measurements become sparse or degraded.',
        problemZh:
          '固定体素与规则网格表示在测量稀疏或退化时，于空白区域浪费容量，并引入块状伪影。',
        method:
          'Uses geometry-adaptive 3D convex polyhedra as reconstruction primitives: their shapes deform to conform to object structure, concentrating representational capacity where it matters.',
        methodZh:
          '以几何自适应的三维凸多面体作为重建基元：多面体形状随物体结构自适应变形，把表示容量集中在关键区域。',
        finding:
          'Improves reconstruction quality and structural fidelity over fixed-grid baselines under sparse and degraded measurements.',
        findingZh:
          '在稀疏与退化测量下，重建质量与结构保真度均优于固定网格基线。',
      },
      {
        pubId: 'adaptive-diff-grids-cryo-et',
        theme: 'Cryo-electron Tomography',
        themeZh: '冷冻电子层析',
        problem:
          'Cryo-ET operates at extreme dose limits: tilt series are so noise-dominated that reconstruction and denoising have to be solved together rather than in sequence.',
        problemZh:
          'cryo-ET 受极端剂量限制，倾斜序列被噪声主导，重建与去噪必须同时求解而非先后处理。',
        method:
          'Embeds an adaptive grid in a differentiable forward projector and jointly optimizes grid geometry and volume appearance, letting the representation align itself with the underlying structure.',
        methodZh:
          '将自适应网格嵌入可微正向投影器，联合优化网格几何与体积外观，使表示自动对齐内在结构。',
        finding:
          'Reconstructs and denoises cryo-ET volumes jointly at very low SNR, improving the interpretability of subcellular structures.',
        findingZh:
          '在极低信噪比下同时完成重建与去噪，提升亚细胞结构的可辨识度。',
      },
      {
        pubId: 'neat',
        theme: 'Neural Adaptive Tomography',
        themeZh: '神经自适应层析',
        problem:
          'Unconventional tomographic setups such as cone-beam, propagation-based, or heavily sparse acquisition normally each demand a bespoke reconstruction pipeline.',
        problemZh:
          '非常规层析设置（锥束、传播式或极度稀疏采集）通常各自需要定制的重建管线。',
        method:
          'Casts tomographic reconstruction as differentiable volume rendering: a physically grounded forward model plus a learned adaptive sampling strategy, optimized end-to-end on the measured projections.',
        methodZh:
          '将层析重建建模为可微体渲染：物理正向模型加上学习式自适应采样策略，在实测投影上端到端优化。',
        finding:
          'Reaches state-of-the-art quality across multiple imaging modalities and sparse/limited-angle settings, and became the foundation for follow-up work such as NeAT-ST.',
        findingZh:
          '在多种成像模态与稀疏/有限角设置下达到 SOTA，并成为 NeAT-ST 等后续工作的基础框架。',
      },
      {
        pubId: 'intratomo',
        theme: 'Self-supervised Learning Priors',
        themeZh: '自监督学习先验',
        problem:
          'Ill-posed CT (limited-angle, sparse-view) lacks ground-truth training pairs: pure model-based methods lean on handcrafted priors, while supervised networks fail to generalize.',
        problemZh:
          '病态 CT（有限角、稀疏视图）缺少真值训练对：纯模型方法依赖手工先验，监督网络则难以泛化。',
        method:
          'Represents the density field as a continuous differentiable network trained self-supervised from the incomplete sinogram itself, iterated with a geometry-refinement module exploiting local and non-local priors.',
        methodZh:
          '将密度场表示为连续可微网络，直接从不完整 sinogram 自监督训练，并与利用局部/非局部先验的几何精修模块交替迭代。',
        finding:
          'Outperforms prior art on 45° limited-angle, as few as 8 views, and 8× super-resolution tomography.',
        findingZh:
          '在 45° 有限角、少至 8 视图与 8× 超分辨层析上显著超越此前方法。',
      },
      {
        pubId: 'point-ladder-tuning',
        theme: 'Efficient 3D Understanding',
        themeZh: '高效三维理解',
        problem:
          'Full fine-tuning of large 3D point-cloud models is expensive, limiting their reuse for downstream perception tasks.',
        problemZh:
          '对大型 3D 点云模型全量微调代价高昂，限制了其在下游感知任务中的复用。',
        method:
          'Introduces a ladder-style hierarchical tuning architecture that adapts pretrained point-cloud models by updating only a small, structured subset of parameters.',
        methodZh:
          '提出阶梯式分层适配架构，仅更新一小部分结构化参数即可完成预训练点云模型的下游适配。',
        finding:
          'Achieves competitive downstream performance with a fraction of the trainable parameters, making large point-cloud models practical to specialize.',
        findingZh:
          '以极小比例的可训练参数达到有竞争力的下游性能，让大型点云模型的专项化变得可行。',
      },
      {
        pubId: 'cwc-dnerf',
        theme: 'Compact Neural Representations',
        themeZh: '紧凑神经表示',
        problem:
          'Dynamic NeRF delivers high-quality novel views, but its storage and compute costs block deployment on resource-limited devices.',
        problemZh:
          '动态 NeRF 的新视角质量很高，但存储与计算开销阻碍其在资源受限设备上部署。',
        method:
          'Compresses the dynamic field with a discrete wavelet transform and quantizes wavelet coefficients through learnable codebooks, learning a compact code for spatio-temporal appearance.',
        methodZh:
          '用离散小波变换压缩动态场，并通过可学习码本量化小波系数，为时空外观学习紧凑编码。',
        finding:
          'Greatly reduces storage and computation while preserving rendering quality, bringing compact dynamic NeRF within practical budgets.',
        findingZh:
          '在保持渲染质量的同时大幅降低存储与计算，使紧凑动态 NeRF 落入实用预算。',
      },
      {
        pubId: 'neural-adaptive-scene-tracing',
        theme: 'Dynamic Scene Reconstruction',
        themeZh: '动态场景重建',
        problem:
          'Real-world dynamic scenes with uncontrolled capture, no object masks, and no segmentation defeat reconstruction pipelines that assume static or well-segmented content.',
        problemZh:
          '真实世界动态场景采集不受控、没有物体掩码与分割，使假设静态或已分割内容的重建管线失效。',
        method:
          'Extends neural adaptive tomography to the temporal dimension: rays are traced through a learned time-varying representation with an adaptive sampling strategy matched to dynamic content.',
        methodZh:
          '将神经自适应层析扩展到时间维度：以匹配动态内容的自适应采样策略，在学习的时变表示中追踪光线。',
        finding:
          'Reconstructs dynamic 3D content directly from uncontrolled multi-view captures, without pre-computed masks or segmentation.',
        findingZh:
          '直接从非受控多视角采集重建动态 3D 内容，无需预计算掩码或分割。',
      },
      {
        pubId: 'shape-reflectance-diff-rendering',
        theme: 'Inverse Rendering in the Wild',
        themeZh: '非受控环境逆渲染',
        problem:
          'Jointly recovering geometry and reflectance usually requires controlled lighting and calibrated rigs, which are unavailable for hand-held capture in uncontrolled environments.',
        problemZh:
          '同时恢复几何与反射率通常需要受控光照与标定装置，而手持相机在非受控环境下并不具备这些条件。',
        method:
          'Builds a virtual scene inside a differentiable rendering system and optimizes shape and reflectance jointly through alternating and stochastic photometric objectives.',
        methodZh:
          '在可微渲染系统中构建虚拟场景，通过交替优化与随机光度目标联合求解形状与反射率。',
        finding:
          'Surpasses the then state of the art in novel view synthesis and produces photorealistic renderings from casual multi-view photography.',
        findingZh:
          '新视角合成超越当时 SOTA，从随手拍摄的多视角照片生成照片级真实渲染。',
      },
    ],
  },
  {
    id: 'world-simulation',
    title: 'World Simulation',
    titleZh: '世界模拟',
    icon: 'globe',
    summary:
      'City-scale digital twins and multi-robot swarm simulation built on 3D Gaussian Splatting, real URDF robots, and physics-grade sensor models: a live simulated world for embodied AI.',
    summaryZh:
      '基于三维高斯溅射空间底座的城市级数字孪生与多机器人集群仿真，内置真实 URDF 机器人与物理级传感器模型，为具身智能构建可交互的模拟世界。',
    description:
      'The step beyond reconstructing a world is making it interactive. This direction turns the 3D Gaussian Splatting substrate from the reconstruction line into a live simulated world for embodied AI. The AIRobotSim platform hosts a city-scale digital twin where multi-robot swarms drive through the Shenzhen road network, service robots carry out community missions, and day-night cycles stress-test perception, all backed by real URDF robot models and physics-grade sensor and communication simulation. It is where the reconstruction and robotics lines meet: the reconstructed city provides the stage, and the robots play on it.',
    descriptionZh:
      '重建世界只是上半场，让世界可交互才是下半场。这条方向把重建方向的三维高斯溅射底座，变成具身智能可以在其中行动的模拟世界。AIRobotSim 平台承载了一个城市级数字孪生：多机器人集群在深圳路网数字孪生中穿行，服务机器人在社区执行任务，昼夜循环持续考验感知系统，底层由真实 URDF 机器人模型与物理级传感器、通信仿真支撑。它也是重建与机器人两条研究线的交汇点：重建出的城市提供舞台，机器人在其上行动。',
    keywords: [
      'Digital Twin',
      '3D Gaussian Splatting',
      'Embodied AI',
      'Multi-Robot Systems',
      'Physics-Based Simulation',
      'City-Scale Reconstruction',
      'Interactive World Models',
    ],
    relatedPubIds: [],
    relatedProjectIds: ['dynamic-gs'],
    demos: [
      {
        type: 'video',
        src: '/uploads/showcase/research-tiles/tile-3d-building.mp4',
        caption: '3D Building',
        captionZh: '三维建筑',
      },
      {
        type: 'video',
        src: '/uploads/showcase/research-tiles/tile-prothreetree.mp4',
        caption: 'Plant Reconstruction',
        captionZh: '植物重建',
      },
      {
        type: 'image',
        src: '/uploads/showcase/research-tiles/tile-urban-fleet.jpg',
        caption: 'Multi-Robot Fleet',
        captionZh: '多机器人集群',
      },
    ],
    liveDemo: {
      url: 'https://citysim.arthurlirui.com',
      name: 'AIRobotSim · City Simulation',
      nameZh: 'AIRobotSim · 城市仿真',
      tagline:
        'City-scale digital twin and multi-robot swarm simulation built on 3D Gaussian Splatting, URDF robots and physics-grade sensor models.',
      taglineZh:
        '基于 3D Gaussian Splatting 空间底座的城市级数字孪生与多机器人集群仿真平台，内置真实 URDF 机器人与物理级传感器、通信模型。',
    },
    subPages: [
      {
        href: '/research/world-simulation/vision',
        label: 'Project Vision: Simulating a City Society',
        labelZh: '方向愿景：模拟城市社会',
        shortLabel: 'Vision',
        shortLabelZh: '愿景',
        description:
          'Model the 3D structure of a simulated world, simulate how a city society operates, and deploy an AI-based social management system. Covers urban buildings, residential communities, plants and animals, and the 3D structure of the human body.',
        descriptionZh:
          '搭建模拟世界的三维结构，模拟城市社会的运转，并部署基于 AI 的社会管理体系，涵盖城市建筑模拟、住宅社区模拟、植物动物模拟与人体的三维结构模拟四个子方向。',
      },
    ],
    paperIntros: [],
  },
  {
    id: 'computational-imaging',
    title: 'Computational Imaging',
    titleZh: '计算成像',
    icon: 'camera',
    summary:
      'Polarization, light fields, and tomography for solving imaging inverse problems, from reflection separation and segmentation to sparse-view CT and continuous-time 3D reconstruction.',
    summaryZh: '以偏振、光场与层析成像求解反问题，涵盖反射分离、分割、稀疏视角 CT 与连续时间三维重建。',
    description:
      'Going beyond what a single RGB photo can capture by co-designing optics, sensors, and algorithms across polarization, light fields, and tomography. Polarization-guided reflection separation traces multi-bounce polarization states to recover transmission and reflection layers; light field segmentation maximizes entropy rate on 4D ray graphs to respect texture, depth consistency, and occlusion; cluster-sensing superpixels accelerate low-level vision for microscopy. The same inverse-problem toolkit extends to computed tomography: IntraTomo and NeAT reconstruct volumes from limited-angle, sparse-view, or unconventional X-ray projections with self-supervised and differentiable rendering priors, adaptive differentiable grids jointly denoise cryo-electron tomography, geometry-adaptive convex polyhedra sharpen hard boundaries, and MAT-Gaussian follows continuous-time dynamic CT with material-aware temporal Gaussians. Beyond reconstruction, Point Ladder Tuning (ECCV 2026) adapts large point-cloud models to 3D understanding with a small fraction of trainable parameters.',
    descriptionZh:
      '通过偏振、光场与层析成像，联合设计光学、传感器与算法，突破单张 RGB 照片的信息极限。偏振引导反射分离追踪多次弹射偏振态，恢复透射与反射层；光场分割在 4D 光线图上最大化熵率，同时兼顾纹理、深度一致性与遮挡；簇感知超像素为显微成像等底层视觉任务加速。这套求解反问题的工具同样延伸到计算机断层扫描：IntraTomo 与 NeAT 以自监督与可微渲染先验，从有限角、稀疏视角或非常规 X 射线投影重建体积；可微自适应网格为冷冻电子层析联合去噪；几何自适应凸多面体刻画锐利边界；MAT-Gaussian 以材质感知时间高斯场追踪连续时间动态 CT。在重建之外，Point Ladder Tuning（ECCV 2026）以少量可训练参数完成大型点云模型的高效三维理解适配。',
    keywords: [
      'Event-Based Vision',
      'High-Speed Global-Shutter Imaging',
      'Stereo Vision',
      'LiDAR',
      'Multimodal Sensor Fusion',
      'Light Field Imaging',
      'Multi-Camera Arrays',
      'Polarization Imaging',
      'Reflection Separation',
      'Tomographic Reconstruction',
      'Sparse-View CT',
      'Inverse Problems',
    ],
    relatedPubIds: [
      'mat-gaussian',
      'point-ladder-tuning',
      'geometry-adaptive-polyhedron',
      'adaptive-diff-grids-cryo-et',
      'neat',
      'intratomo',
      'reflection-separation',
      'light-field-segmentation',
      'cluster-sensing-superpixel',
    ],
    relatedProjectIds: [
      'camera-systems',
      'ct-tomography',
      'reflection-separation',
      'light-field-segmentation',
      'cluster-sensing-superpixel',
    ],
    demos: [
      {
        type: 'image',
        src: '/uploads/showcase/research-tiles/tile-helios-rgbd.jpg',
        caption: 'Helios RGBD Camera',
        captionZh: 'Helios RGBD 相机',
      },
      {
        type: 'image',
        src: '/uploads/showcase/research-tiles/tile-itof.jpg',
        caption: 'iToF Camera',
        captionZh: 'iToF 相机',
      },
      {
        type: 'image',
        src: '/uploads/showcase/research-tiles/tile-lf-camera.jpg',
        caption: 'Light Field Camera',
        captionZh: '光场相机',
      },
      {
        type: 'image',
        src: '/uploads/showcase/research-tiles/tile-lidar.jpg',
        caption: 'LiDAR',
        captionZh: '激光雷达',
      },
    ],
    paperIntros: [
      {
        pubId: 'mat-gaussian',
        theme: 'Dynamic CT Reconstruction',
        themeZh: '动态 CT 重建',
        problem:
          'Conventional tomography assumes the object stays still while projections are acquired. When a specimen dissolves, flows, or deforms during the scan, frame-by-frame reconstruction ignores temporal continuity and produces inconsistent volumes.',
        problemZh:
          '传统层析假设扫描期间物体保持静止。当样品在采集过程中溶解、流动或形变时，逐帧重建忽略时间连续性，产生不一致的体积。',
        method:
          'Represents the object as a material-aware temporal Gaussian field: a shared canonical field and a deformation network predict time-dependent position, rotation, scale, and density, while temporal material interface densification allocates Gaussians to evolving boundaries. Training uses projection-domain losses only, without ground-truth dynamic volumes.',
        methodZh:
          '将物体表示为材质感知的时间高斯场：共享规范场与形变网络预测随时间变化的位置、旋转、尺度与密度，时序材料界面致密化把高斯分配到不断演化的边界上；训练仅用投影域损失，无需动态体真值。',
        finding:
          'Achieves 39.81 dB average PSNR and 0.9657 SSIM on five real aperiodic scenes, 2.01 dB above the strongest competitor with less training time and storage.',
        findingZh:
          '在五个真实非周期场景上取得平均 39.81 dB PSNR 与 0.9657 SSIM，超越最强对比方法 2.01 dB，且训练时间与存储开销更低。',
      },
      {
        pubId: 'point-ladder-tuning',
        theme: 'Efficient 3D Understanding',
        themeZh: '高效三维理解',
        problem:
          'Aggressive tokenization in pretrained point-cloud backbones discards fine-grained local geometry, and full fine-tuning is expensive for downstream 3D tasks.',
        problemZh:
          '预训练点云主干的激进 token 化丢掉了细粒度局部几何，而对下游三维任务做全量微调代价高昂。',
        method:
          'Wraps a frozen backbone in a construct-fuse-feedback loop: a hierarchical ladder network builds multi-resolution features from raw points, local-global fusion aligns them with intermediate backbone features, and dynamic prompts modulate every transformer layer.',
        methodZh:
          '在冻结主干外套一层“构建-融合-反馈”闭环：层次阶梯网络直接从原始点构建多分辨率特征，局部-全局融合将其与主干中间特征对齐，动态提示再调制每一层 transformer。',
        finding:
          'Reaches state of the art with 2.71% trainable parameters for classification and 7.69% for dense prediction, dropping to 0.36% on PointGPT-L.',
        findingZh:
          '分类仅需 2.71%、稠密预测仅需 7.69% 可训练参数即达 SOTA，在 PointGPT-L 上更降至 0.36%。',
      },
      {
        pubId: 'geometry-adaptive-polyhedron',
        theme: 'Structured Tomographic Primitives',
        themeZh: '结构化层析基元',
        problem:
          'Gaussian-based representations struggle to capture the complex density fields and hard boundaries required by computed tomography, especially sharp interfaces and spiky shapes.',
        problemZh:
          '基于高斯的表征难以刻画 CT 所需的复杂密度场与硬边界，尤其是锐利界面和尖刺形状。',
        method:
          'Uses deformable 3D convex polyhedral primitives parameterized by bounding planes and density fields, plus a fast CUDA differentiable rasterizer that simulates X-ray projections through unordered convex density accumulation rather than alpha blending.',
        methodZh:
          '采用由包围平面与密度场参数化的可形变三维凸多面体基元，并设计快速 CUDA 可微光栅器，以无序凸密度累积而非 alpha 混合模拟 X 射线投影。',
        finding:
          'Improves novel-view synthesis by 3.66 dB PSNR and 1.40% SSIM over prior methods, and its synthesized views boost classical sparse-view CT solvers by up to 14.07 dB.',
        findingZh:
          '新视角合成较既有方法提升 3.66 dB PSNR 与 1.40% SSIM，合成视图注入经典稀疏视角 CT 求解器后最高带来 14.07 dB 提升。',
      },
      {
        pubId: 'adaptive-diff-grids-cryo-et',
        theme: 'Cryo-electron Tomography',
        themeZh: '冷冻电子层析',
        problem:
          'Cryo-electron tomography is limited by missing-wedge acquisition, sample motion, huge data volumes, and especially a very low signal-to-noise ratio.',
        problemZh: '冷冻电子层析受缺失楔形采集、样品运动、海量数据以及极低信噪比所限。',
        method:
          'Represents the sample density field as an adaptive octree of differentiable 3D grids optimized from captured projections with a differentiable image formation model plus total variation, boundary consistency, and cross-node non-local regularization.',
        methodZh:
          '将样品密度场表示为自适应八叉树上的可微三维网格，结合可微成像模型与全变分、边界一致性、跨节点非局部正则，直接从采集投影优化。',
        finding:
          'Handles missing wedges and improves tomogram SNR over state-of-the-art methods while using the lowest computing time footprint among compared methods.',
        findingZh:
          '能很好地应对缺失楔形，断层图信噪比优于 SOTA，且对比方法中计算时间开销最低。',
      },
      {
        pubId: 'neat',
        theme: 'Neural Adaptive Tomography',
        themeZh: '神经自适应层析',
        problem:
          'Unconventional tomographic setups such as cone-beam, propagation-based, or heavily sparse acquisition normally each require a bespoke reconstruction pipeline.',
        problemZh:
          '锥束、传播式或极度稀疏采集等非常规层析设置，通常各自需要定制的重建管线。',
        method:
          'Casts tomographic reconstruction as differentiable volume rendering, combining an adaptive sparse octree with neural feature grids in each leaf, a tiny shared decoder, and a differentiable X-ray image formation model.',
        methodZh:
          '将层析重建建模为可微体渲染，以自适应稀疏八叉树在每个叶节点嵌入神经特征网格与共享微型解码器，并结合可微 X 射线成像模型。',
        finding:
          'Reconstructs a full 3D cone-beam volume in about 45 minutes on an A100 where NeRF takes about 24 hours, and outperforms optimization-based tomography solvers in quality.',
        findingZh:
          '在 A100 上约 45 分钟完成整块三维锥束重建（NeRF 约需 24 小时），质量优于基于优化的层析求解器。',
      },
      {
        pubId: 'intratomo',
        theme: 'Self-supervised Tomography',
        themeZh: '自监督层析重建',
        problem:
          'Ill-posed CT such as limited-angle or sparse-view reconstruction lacks ground-truth training pairs: model-based methods rely on handcrafted priors, and supervised networks fail to generalize.',
        problemZh:
          '有限角、稀疏视角等病态 CT 缺少真值训练对：模型方法依赖手工先验，监督网络又难以泛化。',
        method:
          'Represents the density field as a continuous differentiable network trained self-supervised from the incomplete sinogram, iterated with a geometry-refinement module using local and non-local priors.',
        methodZh:
          '将密度场表示为连续可微网络，直接从不完整正弦图自监督训练，并与利用局部与非局部先验的几何精修模块交替迭代。',
        finding:
          'Outperforms prior art on 45-degree limited-angle, as few as 8 views, and 8x super-resolution tomography, on both simulated and real CT data.',
        findingZh:
          '在 45° 有限角、少至 8 视图与 8× 超分辨层析上显著超越此前方法，覆盖模拟与真实 CT 数据。',
      },
      {
        pubId: 'reflection-separation',
        theme: 'Polarization-guided Imaging',
        themeZh: '偏振引导成像',
        problem:
          'Shot through glass, a photo entangles the transmitted scene with reflections; removing them under real-world complex light interactions goes beyond what classical image priors can do.',
        problemZh:
          '隔着玻璃拍摄时，透射场景与反射纠缠在一起；在真实世界复杂光交互下去除反射，超越了经典图像先验的能力。',
        method:
          'Uses a polarization sensor capturing four linearly polarized photos simultaneously, and couples a polarization-guided multi-bounce ray-tracing image formation model with supervised learning.',
        methodZh:
          '利用偏振传感器同时采集四张线偏振照片，将偏振引导的多次弹射光线追踪成像模型与监督学习相结合。',
        finding:
          'Delivers unprecedented transmission/reflection separation quality on both real and synthetic data.',
        findingZh:
          '在真实与合成数据上实现前所未有的透射/反射分离质量。',
      },
      {
        pubId: 'light-field-segmentation',
        theme: 'Light Field Scene Understanding',
        themeZh: '光场场景理解',
        problem:
          'Light field segmentation must respect texture appearance, depth consistency, and occlusion at once, and the resulting segments should stay stable across viewpoints.',
        problemZh:
          '光场分割需同时兼顾纹理外观、深度一致性与遮挡，且分割结果应在视角间保持稳定。',
        method:
          'Maximizes an entropy-rate objective over a 4D ray graph, made scalable by a "disjoint tree" data structure for efficient submodular optimization on very large graphs.',
        methodZh:
          '在 4D 光线图上最大化熵率目标，并借助 "disjoint tree" 数据结构在大规模图上高效执行次模优化。',
        finding:
          'A single optimization yields a whole hierarchy of well-shaped, view-invariant segmentations.',
        findingZh:
          '单次优化即可得到形状良好、视角不变的一整棵分割层次树。',
      },
      {
        pubId: 'cluster-sensing-superpixel',
        theme: 'Efficient Low-level Vision',
        themeZh: '高效底层视觉',
        problem:
          'Superpixel algorithms trade speed against shape quality: the fast ones produce irregular segments, and the well-shaped ones are slow.',
        problemZh:
          '超像素算法在速度与形状质量之间权衡：快的不规则，规则的不快。',
        method:
          'Identifies cluster centers via pixel density (representative as local density maxima yet isolated), then integrates superpixel cues into a bipartite graph segmentation framework.',
        methodZh:
          '通过像素密度识别兼具代表性与隔离性的簇心（局部密度极大点），再将超像素线索整合进二部图分割框架。',
        finding:
          'Roughly 5× faster than the then state of the art at comparable performance, applied to microscopy image segmentation.',
        findingZh:
          '以相当的性能快约 5 倍于当时 SOTA，并应用于显微图像分割。',
      },
    ],
  },
  {
    id: 'robotics',
    title: 'Robotics',
    titleZh: '机器人',
    icon: 'bot',
    summary: 'UAV vision, haptic twins, and telecooperation for the Internet of Robotic Things.',
    summaryZh: '无人机视觉、触觉孪生与面向机器人物联网的远程协作。',
    description:
      'Bringing real-time vision and communication to robotic systems. Early work on monocular long-term target following on UAVs combined frequency-domain tracking with spatial redetection for real-time, robust following on embedded quadrotor platforms. More recent work on haptic twins for the Internet of Robotic Things studies the implementation and open challenges of immersive telecooperation — synchronizing visual, spatial, and haptic feedback for remote robotic manipulation.',
    descriptionZh:
      '将实时视觉与通信能力带入机器人系统。早期的无人机单目长期目标跟踪工作，将频域跟踪器与空间重检测相结合，在嵌入式四旋翼平台上实现实时鲁棒跟随。近期面向机器人物联网的触觉孪生工作，研究了沉浸式远程协作的实现与开放挑战——为远程机器人操控同步视觉、空间与触觉反馈。',
    keywords: [
      'Aerial Robotics',
      'Visual Object Tracking',
      'Haptic Teleoperation',
      'Internet of Robotic Things',
      'Long-Term Target Following',
      'Embedded Real-Time Vision',
      'Immersive Telecooperation',
    ],
    relatedPubIds: ['haptic-twin-telecooperation', 'uav-tracking'],
    relatedProjectIds: ['uav-tracking'],
    demos: [
      {
        type: 'video',
        src: '/uploads/showcase/research-tiles/tile-uav-tracking.mp4',
        caption: 'UAV Long-term Tracking',
        captionZh: '无人机长期跟踪',
      },
      {
        type: 'video',
        src: '/uploads/showcase/research-tiles/tile-open-robots.mp4',
        caption: 'Robotics Simulation',
        captionZh: '机器人仿真',
      },
      {
        type: 'video',
        src: '/uploads/showcase/research-tiles/tile-research-simulation2.mp4',
        caption: 'Research Simulation',
        captionZh: '研究仿真',
      },
    ],
    paperIntros: [
      {
        pubId: 'haptic-twin-telecooperation',
        theme: 'Haptic Twin & Telecooperation',
        themeZh: '触觉孪生与远程协作',
        problem:
          'Telecooperation over the Internet of Robotic Things transmits visual and spatial feedback well, but touch — essential for dexterous remote manipulation — still lacks a systematic implementation study.',
        problemZh:
          '机器人物联网的远程协作已能较好地传输视觉与空间反馈，但对灵巧远程操控至关重要的触觉，仍缺乏系统性的实现研究。',
        method:
          'Builds a haptic twin: a synchronized digital counterpart of the remote robot’s force and motion state, coordinated end-to-end with the visual and spatial channels.',
        methodZh:
          '构建触觉孪生——远程机器人力/运动状态的同步数字对应体，并与视觉、空间通道端到端协同。',
        finding:
          'Reports a working implementation and a systematic analysis of open challenges in latency, fidelity, and system integration for IoRT telecooperation.',
        findingZh:
          '给出可运行的实现，并系统分析 IoRT 远程协作在时延、保真度与系统集成上的开放挑战。',
      },
      {
        pubId: 'uav-tracking',
        theme: 'Real-time UAV Vision',
        themeZh: '无人机实时视觉',
        problem:
          'Long-term target following on a quadrotor must stay robust through occlusion and appearance change while running in real time on embedded hardware.',
        problemZh:
          '四旋翼上的长期目标跟随需要扛住遮挡与外观变化，同时在嵌入式硬件上实时运行。',
        method:
          'Couples a frequency-domain tracker with a spatial detector (the FAST algorithm): the tracker covers temporal variance, the detector covers temporal invariance, with coarse-to-fine redetection and no extra classifier or exhaustive search.',
        methodZh:
          '将频域跟踪器与空间检测器相结合（FAST 算法）：跟踪器覆盖时变线索、检测器覆盖时不变线索，由粗到细进行重检测，无需额外分类器或穷举搜索。',
        finding:
          'Enables real-time, smooth, long-term target following on a quadrotor, both indoors and outdoors.',
        findingZh:
          '在四旋翼上实现室内外实时、平滑的长期目标跟随。',
      },
    ],
  },
]

// 兼容旧引用：首页/研究方向页等处仍以 researchAreas 命名消费。
export const researchAreas = researchTopics
