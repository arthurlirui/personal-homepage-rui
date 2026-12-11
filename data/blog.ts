// 博客数据 — 研究博客文章
//
// 已发布（status: 'published'）的文章必须提供 sections（双语章节内容块），
// 由 /blog/[id] 详情页渲染；coming-soon 文章仅出现在列表页。
// 章节内容块复用 data/showcase 的类型（paragraph / bullets / image / gallery /
// video / quote / metrics），图片视频素材放 public/uploads/blog/。

import type { ShowcaseSection } from './showcase'

export interface BlogPost {
  id: string
  title: string
  titleZh: string
  excerpt: string
  excerptZh: string
  date: string
  tags: string[]
  readTime: string
  status: 'published' | 'coming-soon'
  cover?: string
  sections?: ShowcaseSection[]
}

export const blogPosts: BlogPost[] = [
  {
    id: 'mat-gaussian-dynamic-ct',
    title: 'Continuous-Time Dynamic CT Reconstruction with MAT-Gaussian',
    titleZh: '用 MAT-Gaussian 做连续时间动态 CT 重建',
    excerpt:
      'When the object deforms while being scanned, no static volume can explain the projections. Our AAAI 2027 paper decouples motion from material density with a temporal Gaussian field, reaching 39.81 dB on five real dynamic scenes — 2.01 dB above the strongest prior method at 1/19th the storage.',
    excerptZh:
      '物体在扫描中持续形变时，任何静态体都无法解释全部投影。我们的 AAAI 2027 论文用时序高斯场把运动与材料密度解耦，在五个真实动态场景上取得 39.81 dB——超越最强已有方法 2.01 dB，存储仅需 1/19。',
    date: '2026-12',
    tags: ['Dynamic CT', 'Gaussian Splatting', 'AAAI 2027'],
    readTime: '10 min',
    status: 'published',
    cover: '/uploads/blog/mat-gaussian-recon.jpg',
    sections: [
      {
        title: 'Why Dynamic CT Is Hard',
        titleZh: '动态 CT 为什么难',
        blocks: [
          {
            type: 'paragraph',
            text: 'Static CT assumes the object never moves: every projection, from every angle, describes one and the same attenuation volume. The moment the object changes during the scan, that assumption breaks. Each projection records a different instantaneous state — imagine CT-scanning a continuously rising dough, where every view catches a different geometric configuration. Reconstructing independent volumes from such data introduces severe motion artifacts and temporal blurring, and makes the inverse problem badly ill-posed.',
            textZh:
              '静态 CT 假设物体纹丝不动：所有角度的投影描述同一个衰减体。一旦物体在扫描过程中发生变化，这个假设就崩塌了——每张投影记录的都是不同的瞬时状态。想象给一团持续发酵膨胀的面团做 CT，每个视角捕捉到的几何构型都不一样。对这样的数据独立重建各帧体数据，会带来严重的运动伪影与时间模糊，反问题也变得高度病态。',
          },
          {
            type: 'paragraph',
            text: 'Three difficulties compound each other. First, acquisition angle and time are coupled — no multi-view set corresponds to a single instant. Second, the attenuation coefficient entangles geometry and material: a wilting rose shrinks its petals (geometry) while losing cellular water (density), and the two effects are indistinguishable from attenuation alone. Third, X-ray projections are line integrals without depth or texture, so boundaries arise purely from density discontinuities — and in dynamic scenes those material interfaces keep moving.',
            textZh:
              '三重困难相互叠加。其一，采集角度与时间耦合——不存在对应同一时刻的多视角投影组。其二，衰减系数同时编码几何与材料：一朵枯萎的玫瑰，花瓣收缩是几何变化，细胞失水是密度变化，仅凭衰减信号二者无法区分。其三，X-ray 投影是没有深度、没有纹理的线积分，边界只能来自密度突变——而动态场景中这些材料界面还在不断移动。',
          },
          {
            type: 'image',
            media: {
              type: 'image',
              src: '/uploads/blog/mat-gaussian-geometry.jpg',
              alt: 'Cone-beam CT geometry and X-ray projection simulation',
              altZh: '锥束 CT 扫描几何与 X-ray 投影模拟',
              caption: 'Fig. 1 — Cone-beam CT geometry: each detector pixel integrates attenuation along one ray.',
              captionZh: '图 1 —— 锥束 CT 几何：每个探测器像素沿一条射线积分衰减。',
            },
          },
          {
            type: 'paragraph',
            text: 'We specifically target aperiodic dynamics, where the change never repeats and cannot be binned into phases like cardiac motion. The ST-tomography benchmark provides five real scenes: a rose wilting over 9.5 hours, viscous fluid flowing for 2h12m, dough rising for 4h27m with an embedded hazelnut, lentil and lupin seeds swelling for 5h12m, and sugar crystals dissolving in 43 minutes.',
            textZh:
              '我们特别关注非周期动态——变化永不重复、无法像心脏运动那样按相位分桶。ST-tomography 基准提供了五个真实场景：9.5 小时内逐渐枯萎的玫瑰、流动 2 小时 12 分的高粘度流体（内嵌气泡移动破裂）、4 小时 27 分内持续膨胀的面团（内嵌一颗榛子）、5 小时 12 分内吸水膨胀的扁豆与羽扇豆种子、以及 43 分钟内逐渐溶解的糖晶体。',
          },
        ],
      },
      {
        title: 'The MAT-Gaussian Recipe',
        titleZh: 'MAT-Gaussian 方法拆解',
        blocks: [
          {
            type: 'paragraph',
            text: 'MAT-Gaussian represents the scene as a material-aware temporal Gaussian field. One shared canonical set of 3D Gaussians is learned, and a Continuous Gaussian Deformation Field (CGDF) predicts each Gaussian’s position, rotation, scale, and density at any timestamp t — so the reconstruction can be queried continuously, instead of storing an independent volume per frame.',
            textZh:
              'MAT-Gaussian 把场景表示为材质感知的时序高斯场：学习一组共享的规范 3D 高斯，再由连续高斯形变场（CGDF）预测任意时刻 t 每个高斯的位置、旋转、尺度与密度——重建因此可以连续查询，而不必为每帧存储一份独立体数据。',
          },
          {
            type: 'image',
            media: {
              type: 'image',
              src: '/uploads/blog/mat-gaussian-overview.jpg',
              alt: 'MAT-Gaussian method overview: initialization, deformation field, TMID, and projection-domain optimization',
              altZh: 'MAT-Gaussian 方法总览：初始化、形变场、TMID 与投影域优化',
              caption: 'Fig. 3 — Overview: (a) filtered coarse-volume initialization, (b) continuous Gaussian deformation, (c) temporal material interface densification, (d) projection-domain optimization.',
              captionZh: '图 3 —— 方法总览：(a) 滤波粗体初始化，(b) 连续高斯形变，(c) 时序材料界面致密化，(d) 投影域优化。',
            },
          },
          {
            type: 'bullets',
            items: [
              'FCV-GI — a SART coarse volume from the first 10 temporally adjacent projections, filtered and sampled into canonical Gaussians, gives the ill-posed optimization a stable geometric and densitometric prior.',
              'CGDF — a shared MLP with four lightweight heads predicts per-timestamp offsets of position, rotation, scale, and density from frequency-encoded (center, t) pairs.',
              'TMID — instead of densifying where rendering gradients are large, we accumulate local density contrast in deformed KNN neighborhoods and split Gaussians that persistently sit on material boundaries.',
              'Projection-domain supervision — L1 + SSIM + Sobel edge loss + frozen DINOv3 feature loss; no ground-truth dynamic volumes are ever needed.',
            ],
            itemsZh: [
              'FCV-GI —— 用前 10 张时间相邻投影做 SART 粗重建，滤波后采样为规范高斯，为病态优化提供稳定的几何与密度先验。',
              'CGDF —— 共享 MLP 加四个轻量头，从频率编码的（中心， t）预测位置、旋转、尺度、密度的逐时刻偏移。',
              'TMID —— 不再按渲染梯度大小致密化，而是在形变后的 KNN 邻域内累积局部密度对比，分裂持续处于材料边界上的高斯。',
              '投影域监督 —— L1 + SSIM + Sobel 边缘损失 + 冻结 DINOv3 特征损失；全程不需要动态体真值。',
            ],
          },
          {
            type: 'image',
            media: {
              type: 'image',
              src: '/uploads/blog/mat-gaussian-init.jpg',
              alt: 'Comparison of Gaussian initialization strategies on the Rose scene',
              altZh: 'Rose 场景上不同高斯初始化策略的对比',
              caption: 'Fig. 2 — FCV-GI initialization matches object geometry far better than random or FDK-based initialization.',
              captionZh: '图 2 —— FCV-GI 初始化比随机初始化与 FDK 初始化更贴合物体几何。',
            },
          },
        ],
      },
      {
        title: 'Results: Sharper Boundaries, Smaller Footprint',
        titleZh: '实验结果：边界更锐，体量更小',
        blocks: [
          {
            type: 'paragraph',
            text: 'On held-out X-ray projections of the five scenes, MAT-Gaussian reaches 39.81 dB PSNR and 0.9657 SSIM on average — best on every scene, 2.01 dB above the strongest baseline X2-Gaussian, and 3.08 dB above STNF4D on the challenging Fluid scene. Ablations confirm the design: the deformation field alone lifts a static baseline from 29.23 to 38.78 dB, TMID adds another 0.69 dB, and edge-perceptual regularization tops it off at 39.81 dB.',
            textZh:
              '在五个场景的留出 X-ray 投影上，MAT-Gaussian 平均达到 39.81 dB PSNR 与 0.9657 SSIM——每个场景都是最优，比最强基线 X2-Gaussian 高 2.01 dB，在最具挑战的 Fluid 场景上比 STNF4D 高 3.08 dB。消融实验印证了设计：仅形变场就把静态基线从 29.23 dB 拉到 38.78 dB，TMID 再加 0.69 dB，边缘-感知正则最终达到 39.81 dB。',
          },
          {
            type: 'metrics',
            items: [
              { label: '平均 PSNR', labelEn: 'Avg PSNR', value: '39.81 dB', valueEn: '39.81 dB' },
              { label: '对比最强基线', labelEn: 'vs strongest baseline', value: '+2.01 dB', valueEn: '+2.01 dB' },
              { label: '训练时间', labelEn: 'Training time', value: '70 分钟（−31.4%）', valueEn: '70 min (−31.4%)' },
              { label: '模型存储', labelEn: 'Model storage', value: '9.89 MB（1/19）', valueEn: '9.89 MB (1/19th)' },
            ],
          },
          {
            type: 'image',
            media: {
              type: 'image',
              src: '/uploads/blog/mat-gaussian-sugar-nvs.jpg',
              alt: 'Qualitative comparison of dynamic X-ray novel-view synthesis on the Sugar dataset',
              altZh: 'Sugar 数据集上动态 X-ray 新视角合成的定性对比',
              caption: 'Fig. 4 — Sugar dissolution at T = 0.1 / 0.5 / 0.9: MAT-Gaussian tracks the receding solid–liquid interface while baselines over-smooth it.',
              captionZh: '图 4 —— T = 0.1 / 0.5 / 0.9 的糖溶解过程：MAT-Gaussian 准确跟踪不断后退的固-液界面，基线方法则过度平滑。',
            },
          },
          {
            type: 'paragraph',
            text: 'In the reconstructed volumes, the differences become structural. For dissolving sugar, our sagittal slices show sharper solid–liquid boundaries and clearer separation between adjacent crystals; for swelling seeds, individual contours stay distinguishable even in densely packed regions, where X2-Gaussian merges neighboring structures. The efficiency story matters too: our compact MLP deformation costs 1.94 MB where X2-Gaussian’s multi-plane encoding costs 182 MB, cutting the total model from 189.85 MB to 9.89 MB and training from 102 to 70 minutes on a single RTX 4090.',
            textZh:
              '在重建体数据上，差异体现在结构层面：溶解糖的矢状面切片里，我们的固-液边界更锐利、相邻晶体分离更清晰；膨胀种子里，即使密集堆叠区域也能分辨单颗轮廓，而 X2-Gaussian 会把相邻结构粘连在一起。效率同样重要：我们紧凑的 MLP 形变仅 1.94 MB，X2-Gaussian 的多平面编码却要 182 MB——总模型从 189.85 MB 降到 9.89 MB，单张 RTX 4090 上训练时间从 102 分钟降到 70 分钟。',
          },
          {
            type: 'image',
            media: {
              type: 'image',
              src: '/uploads/blog/mat-gaussian-recon.jpg',
              alt: 'Reconstructed CT volumes of the Sugar and Seeds scenes at four timestamps',
              altZh: 'Sugar 与 Seeds 场景四个时刻的重建 CT 体',
              caption: 'Fig. 5 — 3D renderings and sagittal slices of Sugar (dissolution) and Seeds (swelling) at four moments.',
              captionZh: '图 5 —— Sugar（溶解）与 Seeds（膨胀）四个时刻的三维渲染与矢状面切片。',
            },
          },
          {
            type: 'gallery',
            cols: 3,
            images: [
              {
                type: 'video',
                src: '/uploads/showcase/ct-rose-t01.mp4',
                autoplay: true,
                ratio: 'square',
                alt: 'Rose reconstructed at T = 0.1',
                altZh: 'Rose 场景 T = 0.1 时刻重建',
                caption: 'Rose · T = 0.1',
                captionZh: 'Rose · T = 0.1',
              },
              {
                type: 'video',
                src: '/uploads/showcase/ct-rose-t05.mp4',
                autoplay: true,
                ratio: 'square',
                alt: 'Rose reconstructed at T = 0.5',
                altZh: 'Rose 场景 T = 0.5 时刻重建',
                caption: 'Rose · T = 0.5',
                captionZh: 'Rose · T = 0.5',
              },
              {
                type: 'video',
                src: '/uploads/showcase/ct-rose-t10.mp4',
                autoplay: true,
                ratio: 'square',
                alt: 'Rose reconstructed at T = 1.0',
                altZh: 'Rose 场景 T = 1.0 时刻重建',
                caption: 'Rose · T = 1.0',
                captionZh: 'Rose · T = 1.0',
              },
            ],
          },
        ],
      },
      {
        title: 'Takeaways',
        titleZh: '几点 takeaway',
        blocks: [
          {
            type: 'bullets',
            items: [
              'Explicitly decoupling motion from material density is pivotal for aperiodic 4D CT — a static representation is off by 10.58 dB.',
              'Densification should listen to physics, not photometry: persistent density gaps locate material interfaces far more reliably than rendering gradients.',
              'Continuous-time queries come almost for free: one shared canonical field plus a 1.94 MB deformation MLP replaces 182 MB of multi-plane features.',
            ],
            itemsZh: [
              '显式解耦运动与材料密度，是非周期 4D CT 的关键——静态表示要差 10.58 dB。',
              '致密化应该听物理的，而不是光度信号的：持续密度间隙比渲染梯度可靠得多地定位材料界面。',
              '连续时间查询几乎是白送的：一组共享规范场 + 1.94 MB 形变 MLP，顶替 182 MB 的多平面特征。',
            ],
          },
          {
            type: 'paragraph',
            text: 'MAT-Gaussian appears at AAAI 2027. The full paper, project gallery, and the companion ICME 2026 work on convex polyhedral primitives are linked from the publication page.',
            textZh:
              'MAT-Gaussian 发表于 AAAI 2027。论文全文、项目演示页以及姊妹工作（ICME 2026 的凸多面体基元）都可以从论文详情页直达。',
          },
        ],
      },
    ],
  },
  {
    id: 'polyhedron-sparse-view-ct',
    title: 'Beyond Gaussians: Convex Polyhedra for Sparse-View CT',
    titleZh: '超越高斯：用凸多面体做稀疏视角 CT 重建',
    excerpt:
      'Gaussians blur exactly what CT needs most — hard boundaries. Our ICME 2026 paper swaps ellipsoidal primitives for radiative 3D convex polyhedra with a physics-correct density-accumulation rasterizer, gaining 3.66 dB over R2-Gaussian while training 28× faster than SAX-NeRF.',
    excerptZh:
      '高斯恰恰模糊了 CT 最需要的东西——硬边界。我们的 ICME 2026 论文把椭球基元换成辐射三维凸多面体，配合符合物理的密度累积光栅器，比 R2-Gaussian 高 3.66 dB，训练比 SAX-NeRF 快 28 倍。',
    date: '2026-12',
    tags: ['Sparse-View CT', 'Convex Polyhedron', 'ICME 2026'],
    readTime: '8 min',
    status: 'published',
    cover: '/uploads/blog/polyhedron-pepper.jpg',
    sections: [
      {
        title: 'The Case Against Gaussians',
        titleZh: '高斯基元的局限',
        blocks: [
          {
            type: 'paragraph',
            text: 'Gaussian-based CT methods inherit two structural weaknesses from 3DGS. The quality–primitive trade-off demands a huge number of ellipsoids to capture fine anatomical detail, and isotropic basis functions inherently blur sharp boundaries and spiky structures — precisely the features a radiologist reads first. Biology offers a different metaphor: organs and tissues are assemblies of compact functional units with well-defined shapes. That observation motivates replacing Gaussians with deformable 3D convex polyhedra as the atom of tomographic representation.',
            textZh:
              '基于高斯的 CT 方法从 3DGS 继承了两个结构性弱点：质量-基元数量的取舍需要海量椭球才能刻画细微解剖结构；各向同性基函数天然模糊锐利边界与尖刺形状——而这恰恰是影像科医生最先阅读的特征。生物学提供了另一种隐喻：器官与组织是由形状明确的紧凑功能单元组装而成的。这个观察促使我们用可变形三维凸多面体取代高斯，作为断层表示的原子。',
          },
          {
            type: 'image',
            media: {
              type: 'image',
              src: '/uploads/blog/polyhedron-pepper.jpg',
              alt: 'Reconstruction of the pepper case compared with SAX-NeRF',
              altZh: 'Pepper 案例与 SAX-NeRF 的重建对比',
              caption: 'Fig. 1 — Pepper reconstruction: sharper edges and faster convergence than SAX-NeRF under sparse views.',
              captionZh: '图 1 —— Pepper 重建：稀疏视角下边缘比 SAX-NeRF 更锐利、收敛更快。',
            },
          },
        ],
      },
      {
        title: 'Radiative Convex Polyhedra',
        titleZh: '辐射凸多面体',
        blocks: [
          {
            type: 'paragraph',
            text: 'Each primitive is the intersection of J half-spaces, softened into a differentiable polyhedral SDF by a LogSumExp approximation: a smoothness parameter δ controls how hard the edges are, a sharpness parameter σ controls the boundary transition, and a central density ρ encodes the material’s attenuation. Crucially, this is a radiative primitive — X-ray attenuation is isotropic, so view-dependent spherical harmonics and alpha-blending opacity are replaced by a single physical density, consistent with Beer–Lambert attenuation.',
            textZh:
              '每个基元是 J 个半空间的交集，经 LogSumExp 近似软化成可微分的 polyhedral SDF：平滑参数 δ 控制边缘硬度，锐度参数 σ 控制边界过渡，中心密度 ρ 编码材料衰减。关键是这是一个「辐射」基元——X-ray 衰减是各向同性的，视角相关的球谐函数与 alpha 混合不透明度被单一物理密度取代，与 Beer–Lambert 衰减一致。',
          },
          {
            type: 'image',
            media: {
              type: 'image',
              src: '/uploads/blog/polyhedron-overview.jpg',
              alt: 'System overview: from multi-view X-ray images to radiative convex polyhedra',
              altZh: '系统总览：从多视角 X-ray 图像到辐射凸多面体',
              caption: 'Fig. 3 — Overview: vertices are projected to the image plane, convex hulls rasterized, and X-ray images rendered by Beer’s law.',
              captionZh: '图 3 —— 总览：顶点投影到像平面，构建凸包光栅化，按 Beer 定律渲染 X-ray 图像。',
            },
          },
          {
            type: 'paragraph',
            text: 'Rendering is where physics must win. RGB pipelines alpha-blend sorted surfaces; X-rays instead accumulate attenuation along each ray regardless of ordering. Our CUDA rasterizer therefore skips depth sorting entirely and directly accumulates each projected polyhedron’s density contribution per pixel — an unordered density-accumulation strategy that mirrors Eq. 1 of the imaging model, fully parallelized for both forward and backward passes.',
            textZh:
              '渲染环节必须让物理说了算。RGB 管线对排序后的表面做 alpha 混合；X-ray 则是沿每条射线累积衰减、与顺序无关。因此我们的 CUDA 光栅器完全跳过深度排序，直接累积每个多面体投影到像素上的密度贡献——这一「无序密度累积」策略与成像模型的线积分公式一致，前向与反向均全并行。',
          },
        ],
      },
      {
        title: 'Results',
        titleZh: '实验结果',
        blocks: [
          {
            type: 'paragraph',
            text: 'Across 15 X-ray cases in three categories — human organs (chest, foot, head, jaw, pancreas), plants and animals (beetle, bonsai, broccoli, kingsnake, pepper), and artificial objects (backpack, engine, mount, present, teapot) — the method averages 49.98 dB PSNR and 0.9960 SSIM in novel-view synthesis with 25 training views. That is 3.66 dB above R2-Gaussian and 4.78 dB above SAX-NeRF, while a single scene trains in 10 minutes on one RTX 4090 versus SAX-NeRF’s 4 hours 40 minutes.',
            textZh:
              '在三类共 15 个 X-ray 案例上——人体器官（胸、足、头、下颌、胰腺）、动植物（甲虫、盆栽、西兰花、王蛇、辣椒）与人造物（背包、发动机、山、礼盒、茶壶）——该方法以 25 个训练视角在新视角合成中平均达到 49.98 dB PSNR 与 0.9960 SSIM，比 R2-Gaussian 高 3.66 dB、比 SAX-NeRF 高 4.78 dB；单场景在一张 RTX 4090 上训练 10 分钟，而 SAX-NeRF 需要 4 小时 40 分。',
          },
          {
            type: 'metrics',
            items: [
              { label: '平均 PSNR', labelEn: 'Avg PSNR', value: '49.98 dB', valueEn: '49.98 dB' },
              { label: '对比 R2-Gaussian', labelEn: 'vs R2-Gaussian', value: '+3.66 dB', valueEn: '+3.66 dB' },
              { label: '单场景训练', labelEn: 'Training per scene', value: '10 分钟', valueEn: '10 min' },
              { label: '稀疏视角 ASD-POCS 增益', labelEn: 'ASD-POCS gain in sparse-view CT', value: '+14.07 dB', valueEn: '+14.07 dB' },
            ],
          },
          {
            type: 'image',
            media: {
              type: 'image',
              src: '/uploads/blog/polyhedron-jawfoot.jpg',
              alt: 'Qualitative comparison on the jaw and foot scenes',
              altZh: '下颌与足部场景的定性对比',
              caption: 'Fig. 4 — Jaw and foot: our method resolves sharp structures such as teeth that baselines blur.',
              captionZh: '图 4 —— 下颌与足部：牙齿等锐利结构，我们的方法清晰可辨，基线则模糊。',
            },
          },
          {
            type: 'paragraph',
            text: 'For sparse-view CT reconstruction, we feed 5 original plus 95 synthesized views into classical algorithms: FDK, SART, and ASD-POCS gain +12.41, +13.72, and +14.07 dB respectively over their 5-view baselines — evidence that the convex representation produces physically reliable novel views, not just plausible images. Convergence is equally decisive: within 180 seconds the ribs and blood vessels of the chest case are already crisp, where NAF is still noisy.',
            textZh:
              '在稀疏视角 CT 重建中，我们把 5 张原始视图加上 95 张合成视图喂给经典算法：FDK、SART、ASD-POCS 分别比 5 视角基线提升 +12.41、+13.72、+14.07 dB——证明凸多面体表征产出的是物理上可靠的新视角，而不只是「看起来像」。收敛同样干脆：180 秒内胸部案例的肋骨与血管已经清晰，NAF 还是一片噪声。',
          },
          {
            type: 'image',
            media: {
              type: 'image',
              src: '/uploads/blog/polyhedron-convergence.jpg',
              alt: 'Convergence comparison with NAF at 10, 60, and 180 seconds',
              altZh: '与 NAF 在 10 / 60 / 180 秒的收敛对比',
              caption: 'Fig. 5 — Convergence on the chest case at 10 s / 60 s / 180 s versus NAF.',
              captionZh: '图 5 —— 胸部案例在 10 / 60 / 180 秒的收敛对比（vs NAF）。',
            },
          },
          {
            type: 'gallery',
            cols: 3,
            images: [
              {
                type: 'video',
                src: '/uploads/showcase/ct-head.mp4',
                autoplay: true,
                ratio: 'square',
                alt: 'Human head CT reconstruction',
                altZh: '人体头部 CT 重建',
                caption: 'Head — human organs',
                captionZh: 'Head · 人体器官',
              },
              {
                type: 'video',
                src: '/uploads/showcase/ct-bonsai.mp4',
                autoplay: true,
                ratio: 'square',
                alt: 'Bonsai CT reconstruction',
                altZh: '盆栽 CT 重建',
                caption: 'Bonsai — plants & animals',
                captionZh: 'Bonsai · 动植物',
              },
              {
                type: 'video',
                src: '/uploads/showcase/ct-engine.mp4',
                autoplay: true,
                ratio: 'square',
                alt: 'Engine CT reconstruction',
                altZh: '发动机 CT 重建',
                caption: 'Engine — artificial objects',
                captionZh: 'Engine · 人造物',
              },
            ],
          },
        ],
      },
      {
        title: 'Takeaways',
        titleZh: '几点 takeaway',
        blocks: [
          {
            type: 'bullets',
            items: [
              'Representation shape matters: convex polyhedra model hard boundaries and spiculated surfaces that ellipsoidal Gaussians fundamentally blur.',
              'Match the compositing rule to the physics — unordered density accumulation, not alpha blending — and X-ray rendering becomes both simpler and more accurate.',
              'Explicit primitives are fast: 10 minutes per scene, and synthesized views measurably improve downstream FDK/SART/ASD-POCS reconstruction.',
            ],
            itemsZh: [
              '表征的形状很重要：凸多面体天然刻画硬边界与尖刺表面，这是椭球高斯从根本上难以表达的。',
              '合成规则要与物理匹配——无序密度累积而非 alpha 混合——X-ray 渲染既更简单也更准确。',
              '显式基元速度占优：单场景 10 分钟，且合成视图可实测地提升下游 FDK/SART/ASD-POCS 重建。',
            ],
          },
          {
            type: 'paragraph',
            text: 'This work appears at ICME 2026. Together with MAT-Gaussian (AAAI 2027), it sketches our broader agenda: picking the representation primitive that matches each imaging physics — convex polyhedra for static sparse-view CT, temporal Gaussians for continuous-time dynamics.',
            textZh:
              '本工作发表于 ICME 2026。它与 MAT-Gaussian（AAAI 2027）一起勾勒出我们更大的研究图景：为每种成像物理选择匹配的表征基元——静态稀疏视角用凸多面体，连续时间动态用时序高斯。',
          },
        ],
      },
    ],
  },
  {
    id: 'neural-rendering-explained',
    title: 'Neural Rendering: From NeRF to Compact Radiance Fields',
    titleZh: '神经渲染：从 NeRF 到紧凑辐射场',
    excerpt:
      'A practical overview of how neural radiance fields evolved from the original NeRF to compact representations using wavelet transforms and learnable codebooks, and what it means for real-time applications.',
    excerptZh:
      '实用综述：神经辐射场如何从原始 NeRF 演进到基于小波变换与可学习码本的紧凑表示，以及对实时应用的意义。',
    date: '2025-06',
    tags: ['Neural Rendering', 'NeRF', 'Differentiable Rendering'],
    readTime: '8 min',
    status: 'coming-soon',
  },
  {
    id: 'ct-reconstruction-inverse-problems',
    title: 'Solving Ill-posed CT Inverse Problems with Self-supervised Learning',
    titleZh: '用自监督学习求解病态 CT 反问题',
    excerpt:
      'How self-supervised sinogram synthesis and geometric refinement can reconstruct high-quality CT volumes from sparse and limited-angle projections — bridging model-based and learning-based approaches.',
    excerptZh:
      '如何通过自监督正弦图合成与几何细化，从稀疏和有限角投影重建高质量 CT 体数据——打通模型方法与学习方法。',
    date: '2025-04',
    tags: ['CT Reconstruction', 'Inverse Problems', 'Self-supervised'],
    readTime: '10 min',
    status: 'coming-soon',
  },
  {
    id: 'holographic-communication-vision',
    title: 'Holographic Communication: Building the Next-gen Communication Testbed',
    titleZh: '全息通信：构建新一代通信测试平台',
    excerpt:
      'From real-time 3D capture to reconstruction, transmission, and rendering — a technical deep-dive into the core technologies powering holographic communication systems at Peng Cheng Laboratory.',
    excerptZh:
      '从实时三维采集到重建、传输与渲染——深入解析鹏城实验室全息通信体系核心技术的技术博客。',
    date: '2025-02',
    tags: ['Holographic Communication', 'Real-time System', '3D Reconstruction'],
    readTime: '12 min',
    status: 'coming-soon',
  },
]
