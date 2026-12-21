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
      'Neural Rendering',
      'Gaussian Splatting',
      'Volumetric Reconstruction',
      'CT Reconstruction',
      'Differentiable Rendering',
      'Novel View Synthesis',
      'Cryo-ET',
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
    keywords: ['World Simulation', 'Digital Twin', 'Gaussian Splatting', 'Robot Swarm', 'Embodied AI'],
    relatedPubIds: [],
    relatedProjectIds: ['dynamic-gs'],
    demos: [
      {
        type: 'image',
        src: '/uploads/showcase/research-tiles/tile-city-digital-twin.jpg',
        caption: 'Dynamic City Twin',
        captionZh: '城市数字孪生',
      },
      {
        type: 'image',
        src: '/uploads/showcase/research-tiles/tile-urban-fleet.jpg',
        caption: 'Multi-Robot Fleet',
        captionZh: '多机器人集群',
      },
      {
        type: 'image',
        src: '/uploads/showcase/research-tiles/tile-shenzhen-roads.jpg',
        caption: 'Road Network Twin',
        captionZh: '路网数字孪生',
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
    paperIntros: [],
  },
  {
    id: 'computational-imaging',
    title: 'Computational Imaging & Depth',
    titleZh: '计算成像与深度感知',
    icon: 'camera',
    summary: 'Polarization, light fields, and superpixels for reflection separation, segmentation, and depth beyond a single RGB photo.',
    summaryZh: '偏振、光场与超像素方法，实现反射分离、分割与超越单张 RGB 的深度感知。',
    description:
      'Going beyond what a single RGB photo can capture by co-designing optics, sensors, and algorithms. This includes polarization-guided reflection separation via multi-bounce polarization state tracing, light field segmentation that jointly respects texture, depth consistency and occlusion on 4D ray graphs, and efficient cluster-sensing superpixels for microscopy. These computational imaging techniques recover latent scene properties — transmission/reflection layers, depth-consistent segments — that ordinary imaging pipelines discard.',
    descriptionZh:
      '通过光学、传感器与算法的联合设计，突破单张 RGB 照片的信息极限。包括基于多次弹射偏振态追踪的偏振引导反射分离、在 4D 光线图上同时兼顾纹理、深度一致性与遮挡的光场分割，以及面向显微图像的高效簇感知超像素方法。这些计算成像技术恢复了普通成像管线所丢弃的潜在场景属性——透射/反射分层、深度一致的分割等。',
    keywords: ['Polarization', 'Light Field', 'Reflection Separation', 'Superpixel', 'Depth Estimation'],
    relatedPubIds: [
      'reflection-separation',
      'light-field-segmentation',
      'cluster-sensing-superpixel',
    ],
    relatedProjectIds: ['reflection-separation', 'light-field-segmentation'],
    demos: [
      {
        type: 'image',
        src: '/uploads/showcase/research-tiles/tile-reflection.jpg',
        caption: 'Reflection Separation',
        captionZh: '偏振反射分离',
      },
      {
        type: 'image',
        src: '/uploads/showcase/research-tiles/tile-lightfield.jpg',
        caption: 'Light Field Segmentation',
        captionZh: '光场分割',
      },
      {
        type: 'image',
        src: '/uploads/showcase/research-tiles/tile-superpixel.jpg',
        caption: 'Cluster Superpixel',
        captionZh: '簇感知超像素',
      },
    ],
    paperIntros: [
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
          'Light field segmentation must respect texture appearance, depth consistency, and occlusion at once — and the resulting segments should stay stable across viewpoints.',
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
          'Identifies cluster centers via pixel density — representative (local density maxima) yet isolated — then integrates superpixel cues into a bipartite graph segmentation framework.',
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
    title: 'Robotics & Real-time Systems',
    titleZh: '机器人与实时系统',
    icon: 'bot',
    summary: 'UAV vision, haptic twins, and telecooperation for the Internet of Robotic Things.',
    summaryZh: '无人机视觉、触觉孪生与面向机器人物联网的远程协作。',
    description:
      'Bringing real-time vision and communication to robotic systems. Early work on monocular long-term target following on UAVs combined frequency-domain tracking with spatial redetection for real-time, robust following on embedded quadrotor platforms. More recent work on haptic twins for the Internet of Robotic Things studies the implementation and open challenges of immersive telecooperation — synchronizing visual, spatial, and haptic feedback for remote robotic manipulation.',
    descriptionZh:
      '将实时视觉与通信能力带入机器人系统。早期的无人机单目长期目标跟踪工作，将频域跟踪器与空间重检测相结合，在嵌入式四旋翼平台上实现实时鲁棒跟随。近期面向机器人物联网的触觉孪生工作，研究了沉浸式远程协作的实现与开放挑战——为远程机器人操控同步视觉、空间与触觉反馈。',
    keywords: ['UAV Tracking', 'Haptic Twin', 'Telecooperation', 'IoRT', 'Real-time Vision'],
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
        type: 'image',
        src: '/uploads/showcase/research-tiles/tile-uav-frame1.jpg',
        caption: 'Aerial Capture',
        captionZh: '航拍实飞画面',
      },
      {
        type: 'image',
        src: '/uploads/showcase/research-tiles/tile-uav-frame4.jpg',
        caption: 'Onboard View',
        captionZh: '机载视角',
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
