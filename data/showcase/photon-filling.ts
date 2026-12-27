import type { Showcase } from './types'

// 【技术报告】Calibration-Driven Pixel-Level Photon Filling for Global-Shutter High-Speed Cameras
const showcase: Showcase = {
  id: 'photon-filling',
  category: 'paper',
  kind: 'technical-report',
  date: '2026-12',
  title: 'Calibration-Driven Pixel-Level Photon Filling for Global-Shutter High-Speed Cameras',
  titleZh: '全局快门高速相机的标定驱动像素级光子补全',
  tagline:
    'Treating the photon deficit of global-shutter high-speed CMOS sensors as a calibration problem: deterministic per-pixel inversion, radiometric temporal fusion, and a lightweight Retinex prior.',
  taglineZh:
    '把全局快门高速 CMOS 传感器的光子亏缺当作标定问题：逐像素确定性反演、辐射度时序融合与轻量 Retinex 先验。',
  abstract:
    'Global-shutter CMOS sensors avoid motion distortion at kilohertz frame rates, but the in-pixel storage capacitor required for simultaneous charge transfer occupies 20-30% of the pixel area and lowers the fill factor and quantum efficiency by 10-20% relative to rolling-shutter back-illuminated sensors. With sub-millisecond exposures, this architectural photon deficit produces dark, desaturated, and noisy frames. The report decomposes the deficit into a position-dependent part that calibration can invert and a global architectural part that must be recovered from temporal information, then evaluates a three-layer pipeline on BVI-Lowlight, LOL, and SID.',
  abstractZh:
    '全局快门 CMOS 传感器能以千赫兹帧率无畸变成像，但实现同时电荷转移所需的像素内存储电容占去 20-30% 的像素面积，使填充因子与量子效率相对卷帘快门背照式传感器下降 10-20%。在亚毫秒级曝光下，这种架构性光子亏缺表现为暗、低饱和且噪声显著的画面。报告将亏缺分解为可由标定确定性求逆的位置相关部分与需从时间信息恢复的全局架构部分，并在 BVI-Lowlight、LOL 与 SID 上评估三层管线。',
  keywords: [
    'Global-Shutter CMOS',
    'Photon Deficit',
    'Flat-Field Calibration',
    'Radiometric Multi-Frame Fusion',
    'Retinex Prior',
    'High-Speed Imaging',
  ],
  researchDirections: ['computational-imaging'],
  cover: {
    type: 'image',
    src: '/uploads/showcase/camera-systems/photon-pipeline.svg',
    alt: 'Three-layer photon filling pipeline: calibration-driven physical inversion, radiometric temporal fusion, and Retinex prior refinement',
    altZh: '三层光子补全管线：标定驱动物理反演、辐射度时序融合与 Retinex 先验精修',
    caption: 'Three-layer photon filling: calibration-driven inversion, temporal fusion, and prior refinement.',
    captionZh: '三层光子补全：标定驱动反演、时序融合与先验精修。',
  },
  links: [
    { label: 'Technical Report PDF', href: '/uploads/papers/photon-filling.pdf', icon: 'pdf' },
    { label: 'GitHub: high-speed-vision', href: 'https://github.com/arthurlirui/high-speed-vision', icon: 'github' },
    { label: 'Camera Systems Collection', href: '/showcase/camera-systems', icon: 'paper' },
  ],
  sections: [
    {
      title: 'Problem',
      titleZh: '研究问题',
      blocks: [
        {
          type: 'paragraph',
          text: 'Global-shutter CMOS sensors are favored in high-speed imaging because they expose all pixels simultaneously and avoid rolling-shutter motion distortion. The same in-pixel storage capacitor that enables simultaneous charge transfer also reduces the fill factor and quantum efficiency. At kilohertz frame rates with sub-millisecond exposure, each frame receives very few photons, and the architectural loss compounds into dark, desaturated, and noisy images.',
          textZh:
            '全局快门 CMOS 传感器能同时曝光所有像素，避免卷帘快门的运动畸变，因而成为高速成像的首选。但实现同时电荷转移的像素内存储电容同时降低了填充因子与量子效率。在千赫兹帧率与亚毫秒级曝光下，每帧接收到的光子本就稀少，架构性损失进一步叠加为暗、低饱和且噪声显著的图像。',
        },
        {
          type: 'quote',
          text: 'The photon deficit of a global-shutter sensor is not uniform and random; it has a deterministic, position-dependent structure that can be measured once via calibration.',
          textZh: '全局快门传感器的光子亏缺并非均匀随机，而是具有确定性的位置相关结构，可通过一次离线标定测得。',
        },
        {
          type: 'paragraph',
          text: 'Existing data-driven enhancement methods treat the deficit as a generic low-light problem and rely on learned priors to synthesize missing photons. The report instead separates the deficit into a position-dependent part that calibration can exactly invert and a global architectural part that is uniform across pixels and must be recovered from temporal information or a lightweight prior.',
          textZh:
            '现有数据驱动增强方法把亏缺当作一般低光问题，依赖学习先验合成缺失光子。本报告转而将亏缺拆分为两部分：可由标定精确求逆的位置相关部分，以及在像素间近似均匀、需从时间信息或轻量先验中恢复的全局架构部分。',
        },
      ],
    },
    {
      title: 'Three-Layer Pipeline',
      titleZh: '三层管线',
      blocks: [
        {
          type: 'bullets',
          items: [
            'Layer 1, physical inversion: flat-field, dark-frame, ColorChecker color correction matrix, and camera response function calibration yield a deterministic per-pixel inverse for vignetting, PRNU, DSNU, and CFA cross-talk.',
            'Layer 2, temporal recovery: radiometric multi-frame fusion along optical-flow trajectories accumulates photons dispersed across consecutive frames in the linear radiance domain.',
            'Layer 3, prior refinement: a lightweight Retinex prior compensates the remaining uncalibratable global deficit and dark regions.',
            'The first two layers are physically grounded; only the last layer relies on a learned or heuristic prior for the irreducible residual.',
          ],
          itemsZh: [
            '第一层，物理反演：平场、暗帧、ColorChecker 色彩校正矩阵与相机响应函数标定给出逐像素确定性逆映射，校正暗角、PRNU、DSNU 与 CFA 串扰。',
            '第二层，时间恢复：沿光流轨迹在线性辐射度域执行辐射度多帧融合，累积分散在连续帧中的光子。',
            '第三层，先验精修：轻量 Retinex 先验补偿剩余不可标定的全局亏缺与暗部区域。',
            '前两层具有物理基础；只有最后一层使用学习或启发式先验处理不可约的残差。',
          ],
        },
        {
          type: 'metrics',
          items: [
            { label: '管线层级', labelEn: 'Pipeline Layers', value: '3 层', valueEn: '3' },
            { label: '标定映射', labelEn: 'Calibration Maps', value: '4 类', valueEn: '4' },
            { label: '评测基准', labelEn: 'Benchmarks', value: '3 个', valueEn: '3' },
            { label: '报告页数', labelEn: 'Report Pages', value: '6 页', valueEn: '6' },
          ],
        },
      ],
    },
    {
      title: 'Evaluation',
      titleZh: '评测设置',
      blocks: [
        {
          type: 'paragraph',
          text: 'The report evaluates the three-layer pipeline on BVI-Lowlight (short-exposure dynamic scenes), LOL (paired low/normal-light images with pseudo-sequences), and SID (short/long-exposure RAW pairs for linearization and CRF ablation). Baselines cover single-frame enhancement, temporal averaging, radiometric fusion, Retinex prior refinement, and ablated versions of the proposed pipeline. Metrics include PSNR, SSIM, Delta E 2000, LPIPS, NIQE, and per-frame latency.',
          textZh:
            '报告在 BVI-Lowlight（短曝光动态场景）、LOL（低光/正常光成对图像及伪序列）与 SID（短/长曝光 RAW 对，用于线性化与 CRF 消融）上评估三层管线。基线涵盖单帧增强、时序平均、辐射度融合、Retinex 先验精修，以及所提管线的消融版本。指标包括 PSNR、SSIM、Delta E 2000、LPIPS、NIQE 与逐帧时延。',
        },
      ],
    },
  ],
}

export default showcase
