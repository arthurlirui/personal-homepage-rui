import type { Showcase } from './types'

// 【技术报告】Quality-Aware Camera Array Design via Entropy-Rate Submodular Maximization
const showcase: Showcase = {
  id: 'camera-array-design',
  hidden: true, // 暂时不可见；恢复可见时删除此行
  category: 'paper',
  kind: 'technical-report',
  date: '2026-12',
  title: 'Quality-Aware Camera Array Design via Entropy-Rate Submodular Maximization',
  titleZh: '基于熵率次模最大化的质量感知相机阵列设计',
  tagline:
    'Designing fixed multi-camera arrays as entropy-rate submodular maximization on a quality-aware viewpoint graph with confidence-weighted coverage and triangulation geometry.',
  taglineZh:
    '把固定多相机阵列设计建模为质量感知视角图上的熵率次模最大化，融合置信度加权覆盖与三角化几何质量。',
  abstract:
    'Multi-camera array design for complete 3D scene reconstruction requires balancing viewpoint coverage and overlap. Coverage ensures all regions are observed, while overlap provides the multi-view constraints for reliable triangulation. This report casts array design as selecting a fixed set of poses from a finite set of physically valid configurations to maximize reconstruction fidelity under deployment constraints. It addresses the NP-hard problem by maximizing the entropy rate of a random walk on a quality-aware viewpoint graph, which fuses per-pixel reconstruction confidence from foundation models with a triangulation geometry reward promoting wide baselines and penalizing collinear arrangements. A loop-redistribution construction makes the objective monotone submodular, so lazy greedy selection carries a constant-factor approximation guarantee while scaling to hundreds of candidate poses.',
  abstractZh:
    '面向完整三维场景重建的多相机阵列设计，需要同时平衡视角覆盖与视角重叠：覆盖保证所有区域被观测，重叠提供可靠三角化所需的多视角约束。本报告将阵列设计表述为从有限物理可部署位姿集合中选择固定相机集合，以在部署约束下最大化重建保真度。针对该 NP 难问题，报告在质量感知视角图上最大化随机游走的熵率，把基础模型的逐像素重建置信度与偏好大基线、抑制共线布局的三角化几何奖励相结合。环路重分配构造使目标成为单调次模函数，惰性贪心选择因此具有常数因子近似保证，并可扩展到数百个候选位姿。',
  keywords: [
    'Camera Array Design',
    'Entropy-Rate Maximization',
    'Submodular Optimization',
    'Viewpoint Graph',
    'Triangulation Geometry',
    '3D Reconstruction',
  ],
  researchDirections: ['computational-imaging', 'inside-out-reconstruction'],
  cover: {
    type: 'image',
    src: '/uploads/showcase/camera-systems/array-teaser.png',
    alt: 'Camera array design overview: initial pattern, initial reconstruction, viewpoint planning, and final reconstruction',
    altZh: '相机阵列设计概览：初始布局、初始重建、视角规划与最终重建',
    caption: 'Camera array design: initial capture pattern, viewpoint planning, and final reconstruction.',
    captionZh: '相机阵列设计：初始采集布局、视角规划与最终重建。',
  },
  links: [
    { label: 'Technical Report PDF', href: '/uploads/papers/camera-array-design.pdf', icon: 'pdf' },
    { label: 'GitHub: camera-array-design', href: 'https://github.com/arthurlirui/camera-array-design', icon: 'github' },
    { label: 'Camera Systems Collection', href: '/showcase/camera-systems', icon: 'paper' },
  ],
  sections: [
    {
      title: 'Problem and Method',
      titleZh: '问题与方法',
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
          ],
          itemsZh: [
            '质量感知视角图：置信度加权覆盖，加上抑制共线与共面退化的三角化角度奖励。',
            '熵率次模最大化：环路重分配证明单调性，并给出常数因子贪心近似保证。',
            '两阶段部署感知选择：集合覆盖种子加熵率精修，面向真实采集装置。',
          ],
        },
      ],
    },
    {
      title: 'Pipeline and Visuals',
      titleZh: '方法与图示',
      blocks: [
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
      title: 'Results',
      titleZh: '实验结果',
      blocks: [
        {
          type: 'bullets',
          items: [
            'At k=15 on synthetic scenes: 26.68 dB PSNR (SSIM 0.834, LPIPS 0.231), +0.20 dB over the strongest sequential NBV baseline, 10% lower Chamfer Distance and 9% higher F-Score than NBV.',
            'On the enclosed room scene at k=10: F-Score 0.214 vs. 0.017 for coverage-greedy and NBV baselines (12.5x), Chamfer Distance 854 vs. 1557.',
            'The PSNR gap over sequential NBV widens with budget, from +0.38 dB at k=10 to +0.60 dB at k=25.',
            'Real PortalCam P1 evaluation: the two-stage strategy reaches 97.7% coverage at k=12.',
          ],
          itemsZh: [
            '合成场景 k=15：26.68 dB PSNR（SSIM 0.834，LPIPS 0.231），较最强顺序 NBV 基线提升 0.20 dB，Chamfer Distance 降低 10%，F-Score 提升 9%。',
            '室内自遮挡场景 k=10：F-Score 0.214，覆盖贪心与 NBV 基线仅 0.017（12.5 倍），Chamfer Distance 854 对 1557。',
            '相对顺序 NBV 的 PSNR 优势随预算增大，从 k=10 的 +0.38 dB 增至 k=25 的 +0.60 dB。',
            '真实 PortalCam P1 评测：两阶段策略在 k=12 达到 97.7% 覆盖率。',
          ],
        },
        {
          type: 'metrics',
          items: [
            { label: 'PSNR (k=15)', labelEn: 'PSNR (k=15)', value: '26.68 dB', valueEn: '26.68 dB' },
            { label: 'F-Score (k=15)', labelEn: 'F-Score (k=15)', value: '0.760', valueEn: '0.760' },
            { label: 'Chamfer Distance', labelEn: 'Chamfer Distance', value: '288.47', valueEn: '288.47' },
            { label: '报告页数', labelEn: 'Report Pages', value: '15 页', valueEn: '15' },
          ],
        },
      ],
    },
  ],
}

export default showcase
