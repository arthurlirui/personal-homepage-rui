import type { Showcase } from './types'

// 【示例·工程项目】实时无人机视觉追踪系统
// 这是一份模版示例：复制本文件、替换 id 与内容即可生成新的演示页。
// 图片放在 public/uploads/showcase/ 下，视频可本地 / B站 / YouTube 三选一。
const showcase: Showcase = {
  id: 'uav-tracking-system',
  category: 'engineering',
  date: '2024-06',
  title: 'Real-time UAV Visual Tracking System',
  titleZh: '实时无人机视觉追踪系统',
  tagline: 'Edge-deployed multi-target tracking for UAV platforms, from algorithm to airborne system.',
  taglineZh: '面向无人机平台的多目标实时追踪，从算法到机载系统的完整工程落地。',
  tags: ['Computer Vision', 'Edge AI', 'Robotics', 'C++'],
  cover: {
    // TODO: 替换为项目实拍图，如 /uploads/showcase/uav-cover.png
    type: 'image',
    src: '/uploads/showcase/placeholder-hero.svg',
    alt: 'UAV tracking system in flight',
    altZh: '无人机追踪系统飞行实拍',
    caption: 'Field test with the tracking module mounted on the drone.',
    captionZh: '追踪模组装机后的外场试飞。',
  },
  links: [
    { label: 'Demo Video', href: 'https://example.com', icon: 'demo' },
    { label: 'Documentation', href: 'https://example.com', icon: 'external' },
  ],
  sections: [
    {
      title: 'Overview',
      titleZh: '系统概述',
      blocks: [
        {
          type: 'paragraph',
          text: 'This project delivers a complete onboard perception pipeline for consumer UAV platforms: detection, multi-target tracking, and geolocation, all running in real time on an embedded GPU with strict power and latency budgets.',
          textZh: '本项目为消费级无人机平台打造完整的机载感知链路：目标检测、多目标追踪与地理定位全部在嵌入式 GPU 上实时运行，同时满足严苛的功耗与延迟预算。',
        },
        {
          type: 'paragraph',
          text: 'The system went through three iterations of hardware-software co-design, and has accumulated over 200 hours of flight testing across urban, mountain, and maritime scenarios.',
          textZh: '系统历经三轮软硬件协同设计迭代，在城市、山地与海上场景累计完成超过 200 小时的飞行测试。',
        },
        {
          type: 'bullets',
          items: [
            'Single-chip edge inference at 120 FPS with INT8 quantization',
            'Robust tracking under occlusion via appearance-motion fusion',
            'On-screen telemetry overlay with sub-100 ms glass-to-glass latency',
            'OTA update pipeline for fielded units',
          ],
          itemsZh: [
            'INT8 量化下单芯片 120 FPS 边缘推理',
            '外观-运动融合策略，遮挡下稳定跟踪',
            '端到端显示延迟低于 100 ms 的屏幕遥测叠加',
            '面向已部署机队的 OTA 升级管线',
          ],
        },
        {
          type: 'metrics',
          items: [
            { label: '追踪帧率', labelEn: 'Tracking FPS', value: '120 FPS', valueEn: '120 FPS' },
            { label: '整机功耗', labelEn: 'Module Power', value: '11 W', valueEn: '11 W' },
            { label: '飞行测试', labelEn: 'Flight Hours', value: '200+ 小时', valueEn: '200+ hrs' },
            { label: '跟踪精度', labelEn: 'Mean IoU', value: '0.82', valueEn: '0.82' },
          ],
        },
      ],
    },
    {
      title: 'System Architecture',
      titleZh: '系统架构',
      blocks: [
        {
          type: 'paragraph',
          text: 'The perception stack is split into a latency-critical tracking path and a throughput-oriented detection path, connected by a zero-copy ring buffer so that frames never leave the GPU memory.',
          textZh: '感知链路拆分为低延迟追踪通路与高吞吐检测通路，两者通过零拷贝环形缓冲区连接，图像帧全程不离开显存。',
        },
        {
          type: 'image',
          media: {
            // TODO: 替换为架构图
            type: 'image',
            src: '/uploads/showcase/placeholder-arch.svg',
            alt: 'System architecture diagram',
            altZh: '系统架构图',
            caption: 'Dual-path perception architecture: tracking runs at frame rate, detection refreshes targets at 15 Hz.',
            captionZh: '双通路感知架构：追踪按帧率运行，检测以 15 Hz 刷新目标。',
          },
        },
      ],
    },
    {
      title: 'Live Demo',
      titleZh: '实机演示',
      blocks: [
        {
          type: 'video',
          media: {
            // B站示例视频（BV 号），替换为你的项目视频即可
            type: 'video',
            provider: 'bilibili',
            src: 'BV1GJ411x7h7',
            caption: 'Full field test recording: takeoff, acquisition, and continuous tracking.',
            captionZh: '外场试飞完整记录：起飞、目标捕获与持续追踪。',
          },
        },
        // 本地视频示例：把 mp4 放入 public/uploads/showcase/ 后取消以下注释即可播放
        // {
        //   type: 'video',
        //   media: {
        //     type: 'video',
        //     provider: 'local',
        //     src: '/uploads/showcase/demo-local.mp4',
        //     poster: '/uploads/showcase/placeholder-1.svg',
        //     caption: 'Onboard FPV recording with tracking overlay.',
        //     captionZh: '带追踪叠加显示的机载第一视角录像。',
        //   },
        // },
        {
          type: 'gallery',
          images: [
            {
              type: 'image',
              src: '/uploads/showcase/placeholder-1.svg',
              alt: 'Urban scenario test',
              altZh: '城市场景测试',
            },
            {
              type: 'image',
              src: '/uploads/showcase/placeholder-2.svg',
              alt: 'Mountain scenario test',
              altZh: '山地场景测试',
            },
            {
              type: 'image',
              src: '/uploads/showcase/placeholder-3.svg',
              alt: 'Maritime scenario test',
              altZh: '海上场景测试',
            },
            {
              type: 'image',
              src: '/uploads/showcase/placeholder-4.svg',
              alt: 'Ground control station',
              altZh: '地面站界面',
            },
          ],
        },
      ],
    },
    {
      title: 'Feedback',
      titleZh: '评价反馈',
      blocks: [
        {
          type: 'quote',
          text: 'The tracking stayed locked through the bridge crossing — the previous generation lost the target every single time.',
          textZh: '穿越大桥那一段跟踪完全没有丢——上一代系统每次都会跟丢。',
        },
      ],
    },
  ],
}

export default showcase
