import type { Showcase } from './types'

// 【论文主页】MAT-Gaussian（AAAI 2027）— 连续时间动态 CT 重建。
// 两个 5×3 实验结果视频矩阵压缩自论文 demo PPTX（原 78MB → 7.1MB，CRF 25 + faststart）：
//   矩阵一：3D 体重建，5 场景 × 3 时刻（T = 1.0 / 0.5 / 0.1）
//   矩阵二：360° X-ray 新视角渲染，5 场景 × 3 行（T = 0.8 / T = 0.2 / 固定相机）
// 视频存放于 public/uploads/showcase/mat/，文件名 mat-{3d|xray}-{scene}-{row}.mp4。
const showcase: Showcase = {
  id: 'mat-gaussian',
  category: 'paper',
  kind: "paper",
  abstract: "MAT-Gaussian represents the scanned object as a material-aware temporal Gaussian field. A shared canonical field and a deformation network predict time-dependent position, rotation, scale, and density, recovering continuous-time dynamic CT volumes from streaming projections with projection-domain losses only.",
  abstractZh: "MAT-Gaussian 将扫描对象表示为材质感知的时序高斯场：共享规范场与形变网络预测随时间变化的位置、旋转、尺度与密度，仅用投影域损失即可从连续投影流中恢复任意时刻的动态 CT 体数据。",
  keywords: ["Dynamic CT","Material-Aware Reconstruction","Temporal Gaussian Field","Continuous-Time Reconstruction","X-Ray Rendering"],
  researchDirections: ["inside-out-reconstruction","computational-imaging"],
  date: '2026-12',
  title: 'MAT-Gaussian: Continuous-Time Dynamic CT Reconstruction',
  titleZh: 'MAT-Gaussian：连续时间动态 CT 重建',
  tagline:
    'A material-aware temporal Gaussian field that reconstructs high-quality volumes at any continuous time instant from a streaming sequence of X-ray projections, with no ground-truth dynamic volumes required. AAAI 2027.',
  taglineZh:
    '材质感知时序高斯场：从连续到来的 X-ray 投影流中重建任意时刻的高质量体数据，全程无需动态体真值。AAAI 2027。',
  tags: ['Dynamic CT', 'Gaussian Splatting', 'Continuous-Time', 'X-ray Rendering', 'AAAI 2027'],
  cover: {
    type: 'video',
    src: '/uploads/showcase/mat/mat-3d-sugar-t10.mp4',
    autoplay: true,
    ratio: 'square',
    alt: 'Sugar scene (crystal dissolution) reconstructed as a 3D volume at T = 1.0',
    altZh: 'Sugar 场景（晶体溶解）T = 1.0 时刻的三维体重建',
    caption: 'Sugar (crystal dissolution) · 3D volume at T = 1.0 (MAT-Gaussian, AAAI 2027)',
    captionZh: 'Sugar（晶体溶解）· T = 1.0 三维体渲染（MAT-Gaussian，AAAI 2027）',
  },
  links: [
    { label: 'Paper', href: '/publications/mat-gaussian', icon: 'paper' },
    { label: 'PDF', href: '/uploads/papers/mat-gaussian.pdf', icon: 'pdf' },
    { label: 'Blog', href: '/blog/mat-gaussian-dynamic-ct', icon: 'external' },
    { label: 'CT Collection', href: '/showcase/ct-tomography', icon: 'demo' },
  ],
  sections: [
    {
      title: 'Overview',
      titleZh: '方法概览',
      blocks: [
        {
          type: 'paragraph',
          text: 'Dynamic CT reconstruction must untangle three coupled challenges: the acquisition angle advances with time, geometry deforms while material density evolves, and depth ambiguity blurs time-varying boundaries. MAT-Gaussian learns a shared canonical Gaussian field with a compact deformation network that predicts time-dependent position, rotation, scale, and density, so a high-quality volume can be queried at any continuous instant across the scan. A filtered coarse-volume initialization stabilizes the ill-posed optimization, and Temporal Material Interface Densification (TMID) adaptively allocates Gaussians to evolving attenuation boundaries. Training uses only projection-domain losses, so no ground-truth dynamic volumes are ever needed.',
          textZh:
            '动态 CT 重建需要解开三重耦合难题：采集角度随时间推进、几何形变与材料密度演化相互纠缠、深度歧义模糊时变边界。MAT-Gaussian 学习共享的规范高斯场，由紧凑形变网络预测随时间变化的位置、旋转、尺度与密度，扫描时段内任意连续时刻均可查询高质量体数据。滤波粗体初始化稳定病态优化；时序材料界面致密化（TMID）将高斯自适应分配到不断演进的衰减边界。训练仅用投影域损失，全程无需动态体真值。',
        },
        {
          type: 'metrics',
          items: [
            { label: '平均 PSNR', labelEn: 'Average PSNR', value: '39.81 dB', valueEn: '39.81 dB' },
            { label: '超越最强对比', labelEn: 'Over strongest competitor', value: '+2.01 dB', valueEn: '+2.01 dB' },
            { label: '真实动态场景', labelEn: 'Real dynamic scenes', value: '5', valueEn: '5' },
            { label: '形变表示存储', labelEn: 'Deformation storage', value: '1.94 MB', valueEn: '1.94 MB' },
          ],
        },
        {
          type: 'bullets',
          items: [
            'Continuous-time queries: one shared canonical field + deformation network serves every instant t between scan start and end',
            'TMID accumulates deformation-aware density contrast across time to densify moving material boundaries',
            'Projection-domain training (structural, edge, and perceptual losses) removes the need for ground-truth dynamic volumes',
            '1.94 MB deformation representation vs. 182 MB for multi-scale feature-grid competitors, at 39.81 dB average PSNR with less training time',
          ],
          itemsZh: [
            '连续时间查询：一套共享规范场加形变网络，服务扫描起止之间的任意时刻 t',
            'TMID 跨时间累积形变感知的密度对比，对运动中的材料边界定向致密化',
            '投影域训练（结构、边缘与感知损失），彻底摆脱动态体真值依赖',
            '形变表示仅 1.94 MB（多尺度特征网格对比方法需 182 MB），平均 PSNR 39.81 dB，训练时间更短',
          ],
        },
      ],
    },
    {
      title: '3D Volume Reconstruction: 5 Scenes × 3 Time Instants',
      titleZh: '三维体重建：5 场景 × 3 时刻',
      blocks: [
        {
          type: 'paragraph',
          text: 'Reconstructed volumes rendered as 3D at three continuous time instants (T = 1.0 / 0.5 / 0.1) on all five real dynamic scenes: Rose (blooming), Fluid (injection flow), Dough (fermentation), Seeds (water absorption), and Sugar (crystal dissolution). Each clip plays the reconstructed volume directly: interfaces stay clean while geometry and density evolve together.',
          textZh:
            '五个真实动态场景在三个连续时刻（T = 1.0 / 0.5 / 0.1）的重建体 3D 渲染：Rose（绽放）、Fluid（注液流动）、Dough（发酵）、Seeds（吸水膨胀）与 Sugar（晶体溶解）。每段视频直接播放重建体，几何与密度同步演化，界面始终干净锐利。',
        },
        {
          type: 'videoMatrix',
          columns: ['Rose', 'Fluid', 'Dough', 'Seeds', 'Sugar'],
          rows: [
            {
              label: 'T = 1.0',
              labelZh: 'T = 1.0',
              videos: [
                {
                  type: 'video',
                  src: '/uploads/showcase/mat/mat-3d-rose-t10.mp4',
                  alt: 'Rose volume at T = 1.0',
                  altZh: 'Rose 场景 T = 1.0 体重建',
                },
                {
                  type: 'video',
                  src: '/uploads/showcase/mat/mat-3d-fluid-t10.mp4',
                  alt: 'Fluid volume at T = 1.0',
                  altZh: 'Fluid 场景 T = 1.0 体重建',
                },
                {
                  type: 'video',
                  src: '/uploads/showcase/mat/mat-3d-dough-t10.mp4',
                  alt: 'Dough volume at T = 1.0',
                  altZh: 'Dough 场景 T = 1.0 体重建',
                },
                {
                  type: 'video',
                  src: '/uploads/showcase/mat/mat-3d-seeds-t10.mp4',
                  alt: 'Seeds volume at T = 1.0',
                  altZh: 'Seeds 场景 T = 1.0 体重建',
                },
                {
                  type: 'video',
                  src: '/uploads/showcase/mat/mat-3d-sugar-t10.mp4',
                  alt: 'Sugar volume at T = 1.0',
                  altZh: 'Sugar 场景 T = 1.0 体重建',
                },
              ],
            },
            {
              label: 'T = 0.5',
              labelZh: 'T = 0.5',
              videos: [
                {
                  type: 'video',
                  src: '/uploads/showcase/mat/mat-3d-rose-t05.mp4',
                  alt: 'Rose volume at T = 0.5',
                  altZh: 'Rose 场景 T = 0.5 体重建',
                },
                {
                  type: 'video',
                  src: '/uploads/showcase/mat/mat-3d-fluid-t05.mp4',
                  alt: 'Fluid volume at T = 0.5',
                  altZh: 'Fluid 场景 T = 0.5 体重建',
                },
                {
                  type: 'video',
                  src: '/uploads/showcase/mat/mat-3d-dough-t05.mp4',
                  alt: 'Dough volume at T = 0.5',
                  altZh: 'Dough 场景 T = 0.5 体重建',
                },
                {
                  type: 'video',
                  src: '/uploads/showcase/mat/mat-3d-seeds-t05.mp4',
                  alt: 'Seeds volume at T = 0.5',
                  altZh: 'Seeds 场景 T = 0.5 体重建',
                },
                {
                  type: 'video',
                  src: '/uploads/showcase/mat/mat-3d-sugar-t05.mp4',
                  alt: 'Sugar volume at T = 0.5',
                  altZh: 'Sugar 场景 T = 0.5 体重建',
                },
              ],
            },
            {
              label: 'T = 0.1',
              labelZh: 'T = 0.1',
              videos: [
                {
                  type: 'video',
                  src: '/uploads/showcase/mat/mat-3d-rose-t01.mp4',
                  alt: 'Rose volume at T = 0.1',
                  altZh: 'Rose 场景 T = 0.1 体重建',
                },
                {
                  type: 'video',
                  src: '/uploads/showcase/mat/mat-3d-fluid-t01.mp4',
                  alt: 'Fluid volume at T = 0.1',
                  altZh: 'Fluid 场景 T = 0.1 体重建',
                },
                {
                  type: 'video',
                  src: '/uploads/showcase/mat/mat-3d-dough-t01.mp4',
                  alt: 'Dough volume at T = 0.1',
                  altZh: 'Dough 场景 T = 0.1 体重建',
                },
                {
                  type: 'video',
                  src: '/uploads/showcase/mat/mat-3d-seeds-t01.mp4',
                  alt: 'Seeds volume at T = 0.1',
                  altZh: 'Seeds 场景 T = 0.1 体重建',
                },
                {
                  type: 'video',
                  src: '/uploads/showcase/mat/mat-3d-sugar-t01.mp4',
                  alt: 'Sugar volume at T = 0.1',
                  altZh: 'Sugar 场景 T = 0.1 体重建',
                },
              ],
            },
          ],
          caption:
            '3D renderings of reconstructed volumes at T = 1.0 / 0.5 / 0.1. MAT-Gaussian queries any continuous instant from one shared canonical field.',
          captionZh:
            'T = 1.0 / 0.5 / 0.1 时刻的重建体 3D 渲染。MAT-Gaussian 从一套共享规范场查询任意连续时刻。',
        },
      ],
    },
    {
      title: '360° X-ray Novel-View Rendering: 5 Scenes × 3 Settings',
      titleZh: '360° X-ray 新视角渲染：5 场景 × 3 设置',
      blocks: [
        {
          type: 'paragraph',
          text: 'X-ray renderings on unseen novel views: the top two rows render full 360° orbits at T = 0.8 and T = 0.2, and the bottom row holds the camera orientation fixed so the temporal evolution itself plays out. Renderings stay sharp through full rotations and through dissolution, flow, and fermentation. The projection domain is where MAT-Gaussian is trained, and where it wins by +2.01 dB over the strongest competitor.',
          textZh:
            '未见新视角上的 X-ray 渲染：上两行分别在 T = 0.8 与 T = 0.2 渲染完整 360° 环绕，底行固定相机朝向、直接呈现时间演化。无论全程旋转还是溶解、流动、发酵过程，渲染始终锐利。投影域正是 MAT-Gaussian 的训练域，也是它以 +2.01 dB 超越最强对比方法的主场。',
        },
        {
          type: 'videoMatrix',
          columns: ['Rose', 'Fluid', 'Dough', 'Seeds', 'Sugar'],
          rows: [
            {
              label: 'T = 0.8',
              labelZh: 'T = 0.8',
              videos: [
                {
                  type: 'video',
                  src: '/uploads/showcase/mat/mat-xray-rose-t08.mp4',
                  alt: 'Rose 360° X-ray rendering at T = 0.8',
                  altZh: 'Rose 场景 T = 0.8 的 360° X-ray 渲染',
                },
                {
                  type: 'video',
                  src: '/uploads/showcase/mat/mat-xray-fluid-t08.mp4',
                  alt: 'Fluid 360° X-ray rendering at T = 0.8',
                  altZh: 'Fluid 场景 T = 0.8 的 360° X-ray 渲染',
                },
                {
                  type: 'video',
                  src: '/uploads/showcase/mat/mat-xray-dough-t08.mp4',
                  alt: 'Dough 360° X-ray rendering at T = 0.8',
                  altZh: 'Dough 场景 T = 0.8 的 360° X-ray 渲染',
                },
                {
                  type: 'video',
                  src: '/uploads/showcase/mat/mat-xray-seeds-t08.mp4',
                  alt: 'Seeds 360° X-ray rendering at T = 0.8',
                  altZh: 'Seeds 场景 T = 0.8 的 360° X-ray 渲染',
                },
                {
                  type: 'video',
                  src: '/uploads/showcase/mat/mat-xray-sugar-t08.mp4',
                  alt: 'Sugar 360° X-ray rendering at T = 0.8',
                  altZh: 'Sugar 场景 T = 0.8 的 360° X-ray 渲染',
                },
              ],
            },
            {
              label: 'T = 0.2',
              labelZh: 'T = 0.2',
              videos: [
                {
                  type: 'video',
                  src: '/uploads/showcase/mat/mat-xray-rose-t02.mp4',
                  alt: 'Rose 360° X-ray rendering at T = 0.2',
                  altZh: 'Rose 场景 T = 0.2 的 360° X-ray 渲染',
                },
                {
                  type: 'video',
                  src: '/uploads/showcase/mat/mat-xray-fluid-t02.mp4',
                  alt: 'Fluid 360° X-ray rendering at T = 0.2',
                  altZh: 'Fluid 场景 T = 0.2 的 360° X-ray 渲染',
                },
                {
                  type: 'video',
                  src: '/uploads/showcase/mat/mat-xray-dough-t02.mp4',
                  alt: 'Dough 360° X-ray rendering at T = 0.2',
                  altZh: 'Dough 场景 T = 0.2 的 360° X-ray 渲染',
                },
                {
                  type: 'video',
                  src: '/uploads/showcase/mat/mat-xray-seeds-t02.mp4',
                  alt: 'Seeds 360° X-ray rendering at T = 0.2',
                  altZh: 'Seeds 场景 T = 0.2 的 360° X-ray 渲染',
                },
                {
                  type: 'video',
                  src: '/uploads/showcase/mat/mat-xray-sugar-t02.mp4',
                  alt: 'Sugar 360° X-ray rendering at T = 0.2',
                  altZh: 'Sugar 场景 T = 0.2 的 360° X-ray 渲染',
                },
              ],
            },
            {
              label: 'Fixed cam.',
              labelZh: '固定相机',
              videos: [
                {
                  type: 'video',
                  src: '/uploads/showcase/mat/mat-xray-rose-fixed.mp4',
                  alt: 'Rose X-ray rendering with fixed camera orientation',
                  altZh: 'Rose 场景固定相机朝向的 X-ray 渲染',
                },
                {
                  type: 'video',
                  src: '/uploads/showcase/mat/mat-xray-fluid-fixed.mp4',
                  alt: 'Fluid X-ray rendering with fixed camera orientation',
                  altZh: 'Fluid 场景固定相机朝向的 X-ray 渲染',
                },
                {
                  type: 'video',
                  src: '/uploads/showcase/mat/mat-xray-dough-fixed.mp4',
                  alt: 'Dough X-ray rendering with fixed camera orientation',
                  altZh: 'Dough 场景固定相机朝向的 X-ray 渲染',
                },
                {
                  type: 'video',
                  src: '/uploads/showcase/mat/mat-xray-seeds-fixed.mp4',
                  alt: 'Seeds X-ray rendering with fixed camera orientation',
                  altZh: 'Seeds 场景固定相机朝向的 X-ray 渲染',
                },
                {
                  type: 'video',
                  src: '/uploads/showcase/mat/mat-xray-sugar-fixed.mp4',
                  alt: 'Sugar X-ray rendering with fixed camera orientation',
                  altZh: 'Sugar 场景固定相机朝向的 X-ray 渲染',
                },
              ],
            },
          ],
          caption:
            'Top rows: 360° novel-view X-ray renderings at T = 0.8 / 0.2. Bottom row: fixed camera orientation, letting the temporal evolution play out.',
          captionZh:
            '上两行：T = 0.8 / 0.2 的 360° 新视角 X-ray 渲染。底行：固定相机朝向，直接呈现时间演化。',
        },
      ],
    },
  ],
}

export default showcase
