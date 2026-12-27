import type { Showcase } from './types'

// 【论文主页】Geometry-Adaptive 3D Convex Polyhedron（ICME 2026）— 稀疏视角 CT 重建。
// 两个 3×5 实验结果视频矩阵压缩自 ICME demo PPTX（CRF 25 + faststart）：
//   矩阵一：CT 重建结果（3D），3 数据集 × 5 物体
//   矩阵二：360° X-ray 新视角渲染，同 15 个物体
// 每行物体不同，故 videoMatrix 不设全局列头（columns 省略），
// 物体名写在各视频 media.caption，渲染为单元格下方小标签。
// 视频存放于 public/uploads/showcase/polyhedron/，文件名 ph-{3d|xray}-{object}.mp4。
const showcase: Showcase = {
  id: 'geometry-adaptive-polyhedron',
  category: 'paper',
  kind: "paper",
  abstract: "Uses deformable 3D convex polyhedral primitives parameterized by bounding planes and density fields, with a fast CUDA differentiable rasterizer that simulates X-ray projections through unordered convex density accumulation rather than alpha blending. The representation improves sparse-view and degraded-measurement tomographic reconstruction.",
  abstractZh: "采用由包围平面与密度场参数化的可形变三维凸多面体基元，并设计快速 CUDA 可微光栅器，以无序凸密度累积而非 alpha 混合模拟 X 射线投影，在稀疏与退化测量下提升 CT 重建质量与结构保真度。",
  keywords: ["Sparse-View CT","Convex Polyhedral Primitives","Differentiable Rasterization","X-Ray Rendering","3D Reconstruction"],
  researchDirections: ["inside-out-reconstruction","computational-imaging"],
  date: '2026-07',
  title: 'Geometry-Adaptive 3D Convex Polyhedron for Tomographic Reconstruction',
  titleZh: '几何自适应三维凸多面体断层重建',
  tagline:
    'Reconstructing CT volumes with deformable radiative convex polyhedra whose shapes adapt to object structure, capturing sharp boundaries and spiky structures that Gaussians cannot, plus a fast X-ray-physics differentiable rasterizer. ICME 2026.',
  taglineZh:
    '以可形变的辐射凸多面体重建 CT 体数据：形状随物体结构自适应，刻画高斯难以表达的锐利边界与尖刺结构；配套贴合 X-ray 物理成像的快速可微分光栅器。ICME 2026。',
  tags: ['Sparse-View CT', 'Convex Polyhedra', 'Differentiable Rendering', 'X-ray Rendering', 'ICME 2026'],
  cover: {
    type: 'image',
    src: '/uploads/teasers/geometry-adaptive-polyhedron.gif',
    alt: 'Geometry-adaptive convex polyhedra for sparse-view CT reconstruction',
    altZh: '几何自适应凸多面体稀疏视角 CT 重建',
    caption: 'Geometry-adaptive convex polyhedra reconstruct sharp boundaries in sparse-view CT.',
    captionZh: '几何自适应凸多面体在稀疏视角 CT 中重建锐利边界。',
  },
  links: [
    { label: 'Paper', href: '/publications/geometry-adaptive-polyhedron', icon: 'paper' },
    { label: 'PDF', href: '/uploads/papers/geometry-adaptive-polyhedron.pdf', icon: 'pdf' },
    { label: 'Blog', href: '/blog/polyhedron-sparse-view-ct', icon: 'external' },
    { label: 'CT Collection', href: '/showcase/ct-tomography', icon: 'demo' },
  ],
  sections: [
    {
      title: 'Overview',
      titleZh: '方法概览',
      blocks: [
        {
          // 封面双视频：Engine + Present（人造物，最能展示锐利边界卖点），替代原 Head 单视频封面
          type: 'gallery',
          cols: 2,
          images: [
            {
              type: 'video',
              src: '/uploads/showcase/polyhedron/ph-3d-engine.mp4',
              autoplay: true,
              ratio: 'square',
              alt: 'Engine CT reconstructed with convex polyhedral primitives',
              altZh: '凸多面体基元重建的发动机 CT',
              caption: 'Engine · sharp metallic boundaries · geometry-adaptive convex polyhedra, ICME 2026',
              captionZh: 'Engine · 锐利的金属边界 · 几何自适应凸多面体重建，ICME 2026',
            },
            {
              type: 'video',
              src: '/uploads/showcase/polyhedron/ph-3d-present.mp4',
              autoplay: true,
              ratio: 'square',
              alt: 'Present CT reconstructed with convex polyhedral primitives',
              altZh: '凸多面体基元重建的礼盒 CT',
              caption: 'Present · crisp box edges · geometry-adaptive convex polyhedra, ICME 2026',
              captionZh: 'Present · 干净利落的盒体边缘 · 几何自适应凸多面体重建，ICME 2026',
            },
          ],
        },
        {
          type: 'paragraph',
          text: 'Gaussian-based representations fall short for CT: they blur hard boundaries and smooth away spiky structures that dominate in tomographic scenes. This work instead reconstructs the volume with a set of deformable 3D convex polyhedral primitives, each parameterized by bounding planes and an associated density field. Primitives adapt their geometry to object structure, allocating capacity where it matters. A fast CUDA differentiable rasterizer simulates X-ray images through an unordered convex density-accumulation strategy consistent with X-ray imaging physics rather than RGB alpha-blending, so reconstruction converges in about 10 minutes.',
          textZh:
            '高斯类表征在 CT 场景先天不足：边界发糊、尖刺结构被抹平，而这些正是断层场景的主导特征。本工作改用一组可形变的三维凸多面体基元重建体数据：每个基元由包围平面与关联密度场参数化，几何随物体结构自适应，把表征容量分配到关键结构处。快速 CUDA 可微分光栅器以无序凸密度累积策略模拟 X-ray 成像，贴合物理而非 RGB 的 alpha 混合，整个重建约 10 分钟收敛。',
        },
        {
          type: 'metrics',
          items: [
            { label: '新视角合成 PSNR 增益', labelEn: 'PSNR gain (novel view)', value: '+3.66 dB', valueEn: '+3.66 dB' },
            { label: '超越 R²-Gaussian 的 SSIM 增益', labelEn: 'SSIM gain over R²-Gaussian', value: '+1.40%', valueEn: '+1.40%' },
            { label: 'X-ray 测试案例', labelEn: 'X-ray cases', value: '15', valueEn: '15' },
            { label: '注入经典求解器的提升', labelEn: 'Boost to classical solvers', value: '≤ +14.07 dB', valueEn: 'up to +14.07 dB' },
          ],
        },
        {
          type: 'bullets',
          items: [
            'Radiative convex polyhedra with learnable density, vertices, smoothness, and sharpness, so hard boundaries and spiky shapes stay crisp',
            'Differentiable X-ray rasterizer via unordered convex density-accumulation (not alpha-blending), converging in ~10 minutes',
            'Validated on 15 X-ray cases: human organs, plants & animals, and artificial objects',
            'Synthesized novel views plug into classical sparse-view CT solvers (FDK / SART / ASD-POCS), lifting reconstruction by up to 14.07 dB',
          ],
          itemsZh: [
            '辐射凸多面体：密度、顶点、平滑度与锐度均可学习，硬边界与尖刺形状保持锐利',
            '无序凸密度累积的可微分 X-ray 光栅器（非 alpha 混合），约 10 分钟收敛',
            '在 15 个 X-ray 案例上验证：人体器官、动植物与人造物三类',
            '合成新视角图像可直接注入经典稀疏视角 CT 求解器（FDK / SART / ASD-POCS），重建质量最高提升 14.07 dB',
          ],
        },
      ],
    },
    {
      title: 'CT Reconstruction Results: 15 Objects · 3 Datasets',
      titleZh: 'CT 重建结果：15 个物体 · 3 类数据集',
      blocks: [
        {
          type: 'paragraph',
          text: 'Reconstructed volumes rendered as 3D on all 15 X-ray cases: five human organs (Pancreas, Jaw, Head, Chest, Foot), five plants & animals (Beetle, Bonsai, Broccoli, Kingsnake, Pepper), and five artificial objects (Backpack, Engine, Mount, Present, Teapot). Watch how the convex polyhedral primitives conform to sharp object boundaries.',
          textZh:
            '全部 15 个 X-ray 案例的重建体 3D 渲染：人体器官（Pancreas、Jaw、Head、Chest、Foot）、动植物（Beetle、Bonsai、Broccoli、Kingsnake、Pepper）与人造物（Backpack、Engine、Mount、Present、Teapot）各五个。注意凸多面体基元如何贴合物体的锐利边界。',
        },
        {
          type: 'videoMatrix',
          rows: [
            {
              label: 'Human organs',
              labelZh: '人体器官',
              videos: [
                { type: 'video', src: '/uploads/showcase/polyhedron/ph-3d-pancreas.mp4', caption: 'Pancreas', captionZh: 'Pancreas', alt: 'Pancreas reconstructed volume', altZh: 'Pancreas 重建体' },
                { type: 'video', src: '/uploads/showcase/polyhedron/ph-3d-jaw.mp4', caption: 'Jaw', captionZh: 'Jaw', alt: 'Jaw reconstructed volume', altZh: 'Jaw 重建体' },
                { type: 'video', src: '/uploads/showcase/polyhedron/ph-3d-head.mp4', caption: 'Head', captionZh: 'Head', alt: 'Head reconstructed volume', altZh: 'Head 重建体' },
                { type: 'video', src: '/uploads/showcase/polyhedron/ph-3d-chest.mp4', caption: 'Chest', captionZh: 'Chest', alt: 'Chest reconstructed volume', altZh: 'Chest 重建体' },
                { type: 'video', src: '/uploads/showcase/polyhedron/ph-3d-foot.mp4', caption: 'Foot', captionZh: 'Foot', alt: 'Foot reconstructed volume', altZh: 'Foot 重建体' },
              ],
            },
            {
              label: 'Plants & animals',
              labelZh: '动植物',
              videos: [
                { type: 'video', src: '/uploads/showcase/polyhedron/ph-3d-beetle.mp4', caption: 'Beetle', captionZh: 'Beetle', alt: 'Beetle reconstructed volume', altZh: 'Beetle 重建体' },
                { type: 'video', src: '/uploads/showcase/polyhedron/ph-3d-bonsai.mp4', caption: 'Bonsai', captionZh: 'Bonsai', alt: 'Bonsai reconstructed volume', altZh: 'Bonsai 重建体' },
                { type: 'video', src: '/uploads/showcase/polyhedron/ph-3d-broccoli.mp4', caption: 'Broccoli', captionZh: 'Broccoli', alt: 'Broccoli reconstructed volume', altZh: 'Broccoli 重建体' },
                { type: 'video', src: '/uploads/showcase/polyhedron/ph-3d-kingsnake.mp4', caption: 'Kingsnake', captionZh: 'Kingsnake', alt: 'Kingsnake reconstructed volume', altZh: 'Kingsnake 重建体' },
                { type: 'video', src: '/uploads/showcase/polyhedron/ph-3d-pepper.mp4', caption: 'Pepper', captionZh: 'Pepper', alt: 'Pepper reconstructed volume', altZh: 'Pepper 重建体' },
              ],
            },
            {
              label: 'Artificial objects',
              labelZh: '人造物',
              videos: [
                { type: 'video', src: '/uploads/showcase/polyhedron/ph-3d-backpack.mp4', caption: 'Backpack', captionZh: 'Backpack', alt: 'Backpack reconstructed volume', altZh: 'Backpack 重建体' },
                { type: 'video', src: '/uploads/showcase/polyhedron/ph-3d-engine.mp4', caption: 'Engine', captionZh: 'Engine', alt: 'Engine reconstructed volume', altZh: 'Engine 重建体' },
                { type: 'video', src: '/uploads/showcase/polyhedron/ph-3d-mount.mp4', caption: 'Mount', captionZh: 'Mount', alt: 'Mount reconstructed volume', altZh: 'Mount 重建体' },
                { type: 'video', src: '/uploads/showcase/polyhedron/ph-3d-present.mp4', caption: 'Present', captionZh: 'Present', alt: 'Present reconstructed volume', altZh: 'Present 重建体' },
                { type: 'video', src: '/uploads/showcase/polyhedron/ph-3d-teapot.mp4', caption: 'Teapot', captionZh: 'Teapot', alt: 'Teapot reconstructed volume', altZh: 'Teapot 重建体' },
              ],
            },
          ],
          caption:
            '3D renderings of convex-polyhedra reconstructions across human organs, plants & animals, and artificial objects.',
          captionZh: '凸多面体重建的三维渲染：人体器官、动植物与人造物三类数据集。',
        },
      ],
    },
    {
      title: '360° X-ray Novel-View Rendering: Same 15 Objects',
      titleZh: '360° X-ray 新视角渲染：同样 15 个物体',
      blocks: [
        {
          type: 'paragraph',
          text: 'X-ray renderings on unseen novel views for the same 15 objects, in the projection domain where the method is trained and evaluated. Sharp material boundaries and fine internal structures survive full 360° orbits, which is exactly what lets the synthesized views boost classical sparse-view CT solvers by up to 14.07 dB when injected as extra measurements.',
          textZh:
            '同样 15 个物体在未见新视角上的 X-ray 渲染，这正是方法训练与评估的投影域。锐利的材料边界与精细内部结构经受住完整 360° 旋转；也正因如此，合成的新视角图像作为额外测量注入经典稀疏视角 CT 求解器时，能带来最高 14.07 dB 的提升。',
        },
        {
          type: 'videoMatrix',
          rows: [
            {
              label: 'Human organs',
              labelZh: '人体器官',
              videos: [
                { type: 'video', src: '/uploads/showcase/polyhedron/ph-xray-pancreas.mp4', caption: 'Pancreas', captionZh: 'Pancreas', alt: 'Pancreas 360° X-ray rendering', altZh: 'Pancreas 360° X-ray 渲染' },
                { type: 'video', src: '/uploads/showcase/polyhedron/ph-xray-jaw.mp4', caption: 'Jaw', captionZh: 'Jaw', alt: 'Jaw 360° X-ray rendering', altZh: 'Jaw 360° X-ray 渲染' },
                { type: 'video', src: '/uploads/showcase/polyhedron/ph-xray-head.mp4', caption: 'Head', captionZh: 'Head', alt: 'Head 360° X-ray rendering', altZh: 'Head 360° X-ray 渲染' },
                { type: 'video', src: '/uploads/showcase/polyhedron/ph-xray-chest.mp4', caption: 'Chest', captionZh: 'Chest', alt: 'Chest 360° X-ray rendering', altZh: 'Chest 360° X-ray 渲染' },
                { type: 'video', src: '/uploads/showcase/polyhedron/ph-xray-foot.mp4', caption: 'Foot', captionZh: 'Foot', alt: 'Foot 360° X-ray rendering', altZh: 'Foot 360° X-ray 渲染' },
              ],
            },
            {
              label: 'Plants & animals',
              labelZh: '动植物',
              videos: [
                { type: 'video', src: '/uploads/showcase/polyhedron/ph-xray-beetle.mp4', caption: 'Beetle', captionZh: 'Beetle', alt: 'Beetle 360° X-ray rendering', altZh: 'Beetle 360° X-ray 渲染' },
                { type: 'video', src: '/uploads/showcase/polyhedron/ph-xray-bonsai.mp4', caption: 'Bonsai', captionZh: 'Bonsai', alt: 'Bonsai 360° X-ray rendering', altZh: 'Bonsai 360° X-ray 渲染' },
                { type: 'video', src: '/uploads/showcase/polyhedron/ph-xray-broccoli.mp4', caption: 'Broccoli', captionZh: 'Broccoli', alt: 'Broccoli 360° X-ray rendering', altZh: 'Broccoli 360° X-ray 渲染' },
                { type: 'video', src: '/uploads/showcase/polyhedron/ph-xray-kingsnake.mp4', caption: 'Kingsnake', captionZh: 'Kingsnake', alt: 'Kingsnake 360° X-ray rendering', altZh: 'Kingsnake 360° X-ray 渲染' },
                { type: 'video', src: '/uploads/showcase/polyhedron/ph-xray-pepper.mp4', caption: 'Pepper', captionZh: 'Pepper', alt: 'Pepper 360° X-ray rendering', altZh: 'Pepper 360° X-ray 渲染' },
              ],
            },
            {
              label: 'Artificial objects',
              labelZh: '人造物',
              videos: [
                { type: 'video', src: '/uploads/showcase/polyhedron/ph-xray-backpack.mp4', caption: 'Backpack', captionZh: 'Backpack', alt: 'Backpack 360° X-ray rendering', altZh: 'Backpack 360° X-ray 渲染' },
                { type: 'video', src: '/uploads/showcase/polyhedron/ph-xray-engine.mp4', caption: 'Engine', captionZh: 'Engine', alt: 'Engine 360° X-ray rendering', altZh: 'Engine 360° X-ray 渲染' },
                { type: 'video', src: '/uploads/showcase/polyhedron/ph-xray-mount.mp4', caption: 'Mount', captionZh: 'Mount', alt: 'Mount 360° X-ray rendering', altZh: 'Mount 360° X-ray 渲染' },
                { type: 'video', src: '/uploads/showcase/polyhedron/ph-xray-present.mp4', caption: 'Present', captionZh: 'Present', alt: 'Present 360° X-ray rendering', altZh: 'Present 360° X-ray 渲染' },
                { type: 'video', src: '/uploads/showcase/polyhedron/ph-xray-teapot.mp4', caption: 'Teapot', captionZh: 'Teapot', alt: 'Teapot 360° X-ray rendering', altZh: 'Teapot 360° X-ray 渲染' },
              ],
            },
          ],
          caption:
            '360° novel-view X-ray renderings: synthesized projections stay sharp through full orbits and plug into classical sparse-view solvers.',
          captionZh: '360° 新视角 X-ray 渲染：合成投影全程旋转保持锐利，可直接注入经典稀疏视角求解器。',
        },
      ],
    },
  ],
}

export default showcase
