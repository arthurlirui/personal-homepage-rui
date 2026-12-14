import type { Publication } from './types'
import { me } from './types'

// Monocular Long-term Target Following on UAVs
const pub: Publication = {
  id: 'uav-tracking',
  title: 'Monocular Long-term Target Following on UAVs',
  authors: [me + '*', 'Minjian Pang', 'Cong Zhao', 'Guyue Zhou', 'Lu Fang'],
  venue: 'CVPR Workshop on Embedded Vision',
  venueShort: 'CVPRW 2016',
  year: 2016,
  type: 'conference',
  featured: true,
  doi: 'https://doi.org/10.1109/CVPRW.2016.11',
  abstract:
    'In this paper, we investigate the challenging long-term visual tracking problem and its implementation on Unmanned Aerial Vehicles (UAVs). By exploiting the inherent correlation between Frequency tracker And Spatial detector, we propose a novel tracking algorithm, denoted as FAST. As can be theoretically and analytically shown, the superior performance of FAST originates from: 1) robustness — by transforming from frequency tracker to spatial detector, FAST owns comprehensive detector to cover consequential temporal variance/invariance information that inherently retained in tracker; 2) efficiency — the coarse-to-fine redetection scheme avoids the training of extra classifier and exhaustive search of location and scale. Experiments testified on tracking benchmarks demonstrate the impressive performance of FAST. In particular, we successfully implement FAST on quadrotor platform to tackle with indoor and outdoor practical scenarios, achieving real-time, automatic, smooth, and long-term target following on UAVs.',
  abstractZh:
    '本文研究具有挑战性的长期视觉跟踪问题及其在无人机（UAV）上的实现。通过挖掘频域跟踪器与空域检测器之间的内在关联，我们提出新颖的跟踪算法 FAST。理论与分析表明，FAST 的卓越性能源于两点：1）鲁棒性——从频域跟踪器变换到空域检测器后，FAST 拥有覆盖时序变化/不变信息的全面检测器；2）高效性——由粗到精的重检测方案避免了训练额外分类器以及对位置与尺度的穷举搜索。跟踪基准上的实验证明了 FAST 的出色性能。特别地，我们成功将 FAST 部署到四旋翼平台，在室内外实际场景中实现了无人机上实时、自动、平滑的长期目标跟随。',
  highlights: [
    'Reveals the inherent connection between frequency-domain trackers and spatial-domain detectors: the online-trained tracking model itself serves as a well-trained classifier for redetection — no extra classifier needed',
    'Generic coarse-to-fine redetection: object proposals for coarse selection plus a discriminative detector for fine detection, avoiding exhaustive search over location and scale',
    'Complete on-board system integrating target 3D localization, self-localization, and flight control for GPS-denied environments',
    'Deployed on a DJI Matrice 100 quadrotor, achieving real-time, automatic, smooth long-term target following both indoors and outdoors',
  ],
  highlightsZh: [
    '揭示频域跟踪器与空域检测器的内在联系：在线训练的跟踪模型本身即可充当重检测分类器——无需额外训练分类器',
    '通用由粗到精重检测：目标提议做粗筛 + 判别式检测器做精选，避免位置与尺度的穷举搜索',
    '完整机载系统：目标三维定位、自身定位与飞行控制一体，适用于无 GPS 环境',
    '部署于大疆 M100 四旋翼，室内外均实现实时、自动、平滑的长期目标跟随',
  ],
  teaser: '/uploads/teasers/uav-tracking.gif',
  pdf: '/uploads/papers/uav-tracking.pdf',
  showcaseSlug: 'uav-tracking', // 演示页：/showcase/uav-tracking（含官方视频 Demo）
  blogId: 'uav-long-term-following', // 博文：/blog/uav-long-term-following
  demoVideo: {
    src: '/uploads/showcase/uav-tracking-demo.mp4',
    poster: '/uploads/showcase/uav-tracking-demo-poster.jpg',
    caption: 'Onboard demo: real-time long-term target following on a quadrotor (CVPRW 2016).',
    captionZh: '机载演示：四旋翼上的实时长期目标跟随（CVPRW 2016）。',
  },
  bibtex: `@inproceedings{Li2016UAVTracking,
  author    = {Li, Rui and Pang, Minjian and Zhao, Cong and Zhou, Guyue and Fang, Lu},
  title     = {Monocular Long-term Target Following on {UAVs}},
  booktitle = {Proceedings of the IEEE Conference on Computer Vision and Pattern Recognition Workshops (CVPRW)},
  pages     = {29--37},
  year      = {2016},
  doi       = {10.1109/CVPRW.2016.11}
}`,
}

export default pub
