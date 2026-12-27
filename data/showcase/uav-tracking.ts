import type { Showcase } from './types'

// Monocular Long-term Target Following on UAVs (CVPRW 2016) —
// 官方演示视频来自 HKUST Robotics Institute 的 YouTube 频道（cover 直接嵌入）。
const showcase: Showcase = {
  id: 'uav-tracking',
  category: 'paper',
  kind: "paper",
  abstract: "Monocular long-term target following on a quadrotor: a frequency-domain tracker covers temporal variance while a spatial detector covers temporal invariance, and coarse-to-fine redetection (FAST) enables real-time, smooth long-term target following on embedded hardware.",
  abstractZh: "四旋翼上的单目长期目标跟随：频域跟踪器覆盖时变线索，空间检测器覆盖时不变线索，由粗到细重检测（FAST 算法）在嵌入式硬件上实现室内外实时、平滑的长期目标跟随。",
  keywords: ["UAV Vision","Long-Term Target Following","Frequency-Domain Tracking","Visual Object Tracking","Embedded Vision"],
  researchDirections: ["robotics"],
  date: '2016-06',
  title: 'Monocular Long-term Target Following on UAVs',
  titleZh: '无人机单目长期目标跟踪',
  tagline:
    'Long-term visual tracking on UAVs: the FAST algorithm couples a frequency tracker with a spatial detector, deployed on a quadrotor for real-time, automatic, smooth target following (CVPRW 2016).',
  taglineZh:
    '面向无人机的长期视觉跟踪：FAST 算法将频率域跟踪器与空间域检测器相耦合，并部署在四旋翼上实现实时、自动、平滑的长期目标跟随（CVPRW 2016）。',
  tags: ['CVPRW 2016', 'Visual Tracking', 'UAV', 'Robotics'],
  cover: {
    type: 'video',
    provider: 'local',
    src: '/uploads/showcase/uav-tracking-demo.mp4',
    poster: '/uploads/showcase/uav-tracking-demo-poster.jpg',
    alt: 'Onboard demo: long-term target following on a quadrotor.',
    altZh: '机载演示：四旋翼上的长期目标跟随。',
    caption:
      'Onboard demo: real-time long-term target following with the FAST tracker running on the quadrotor.',
    captionZh: '机载演示：FAST 跟踪器在四旋翼上实时运行，完成长期目标跟随。',
  },
  links: [
    { label: 'Paper', href: '/publications/uav-tracking', icon: 'paper' },
    { label: 'PDF', href: '/uploads/papers/uav-tracking.pdf', icon: 'pdf' },
    { label: 'YouTube Demo', href: 'https://www.youtube.com/watch?v=bOqsw17ZM4E', icon: 'demo' },
  ],
  sections: [
    {
      title: 'Overview',
      titleZh: '项目概览',
      blocks: [
        {
          type: 'paragraph',
          text: 'Long-term visual tracking on UAVs must survive occlusions, scale changes, and target disappearance, all under the strict power and latency budget of an airborne platform. This work proposes FAST (Frequency tracker And Spatial detector), a tracking algorithm that exploits the inherent correlation between the frequency-domain tracker and the spatial-domain detector.',
          textZh:
            '无人机上的长期视觉跟踪必须在遮挡、尺度变化与目标消失等情况下保持稳定，同时还要满足机载平台严苛的功耗与延迟预算。本工作提出 FAST（Frequency tracker And Spatial detector）跟踪算法，利用频率域跟踪器与空间域检测器之间的内在相关性。',
        },
        {
          type: 'bullets',
          items: [
            'Robustness: transforming the frequency tracker into a spatial detector covers the temporal variance/invariance information retained in the tracker',
            'Efficiency: coarse-to-fine redetection avoids training an extra classifier and exhaustive search over location and scale',
            'Deployed on a quadrotor for indoor and outdoor real-time, automatic, smooth, long-term target following',
          ],
          itemsZh: [
            '鲁棒性：由频率跟踪器变换得到空间检测器，覆盖跟踪器中保留的时变/时不变信息',
            '高效性：由粗到细的重检测方案，免去额外分类器训练以及位置与尺度的穷举搜索',
            '部署于四旋翼平台，实现室内外实时、自动、平滑的长期目标跟随',
          ],
        },
        {
          type: 'metrics',
          items: [
            { label: '算法', labelEn: 'Algorithm', value: 'FAST', valueEn: 'FAST' },
            { label: '平台', labelEn: 'Platform', value: '四旋翼无人机', valueEn: 'Quadrotor UAV' },
            { label: '场景', labelEn: 'Scenarios', value: '室内 + 室外', valueEn: 'Indoor + Outdoor' },
            { label: '运行方式', labelEn: 'Operation', value: '机载实时', valueEn: 'Onboard real-time' },
          ],
        },
      ],
    },
    {
      title: 'Onboard Deployment',
      titleZh: '机载部署',
      blocks: [
        {
          type: 'paragraph',
          text: 'FAST was implemented on a low-cost quadrotor platform. In the demo, the drone follows a walking person through indoor corridors and open outdoor areas, recovering the target by redetection after full occlusions and out-of-view events. This workflow later fed into the first generation of active tracking on consumer drones.',
          textZh:
            'FAST 在低成本四旋翼平台上实现。演示中，无人机在室内走廊与开阔室外环境中跟随行人，在完全遮挡与目标出画后通过重检测重新捕获目标；这套流程后来融入了消费级无人机的第一代主动跟踪功能。',
        },
        {
          type: 'quote',
          text: 'Achieving real-time, automatic, smooth, and long-term target following on UAVs in practical scenarios.',
          textZh: '在实际场景中实现无人机上实时、自动、平滑且长期的目标跟随。',
        },
        {
          type: 'video',
          media: {
            type: 'video',
            provider: 'local',
            src: '/uploads/blog/uav-tracking-demo.mp4',
            poster: '/uploads/showcase/uav-tracking-demo-poster.jpg',
            caption: 'Full demo recording: indoor and outdoor scenarios, with redetection after occlusion.',
            captionZh: '完整演示记录：室内外场景，遮挡后重检测重新捕获目标。',
          },
        },
      ],
    },
  ],
}

export default showcase
