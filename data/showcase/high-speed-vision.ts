import type { Showcase } from './types'

// 【工程项目】High-Speed Vision — 高速视觉感知与计算摄像平台
const showcase: Showcase = {
  id: 'high-speed-vision',
  category: 'engineering',
  kind: "research-project",
  abstract: "An integrated platform for high-frame-rate and event-camera streams: synchronized multi-camera reading, 2D tracking, calibration, 3D localization, event vision, color restoration, iToF unwrapping, 4D Gaussian splatting, and THz joint communication and sensing.",
  abstractZh: "面向高速相机与事件相机数据流的一体化研究平台：多相机同步读取、二维目标跟踪、标定与三维定位，并覆盖事件视觉、短曝光色彩增强、iToF 解包裹、4D 高斯泼溅与太赫兹通感验证。",
  keywords: ["High-Speed Vision","Event-Based Vision","Multi-Camera Tracking","3D Localization","High-Speed Imaging"],
  researchDirections: ["computational-imaging"],
  date: '2026-11',
  title: 'High-Speed Vision Platform',
  titleZh: '高速视觉感知与计算摄像平台',
  tagline: 'High-frame-rate multi-camera tracking & 3D localization, event cameras, color restoration and beyond, all in one integrated research codebase.',
  taglineZh: '高帧率多相机视频跟踪定位 + 事件相机算法 + 色彩增强 + iToF 解包裹 + 4D 高斯泼溅 + 太赫兹通感验证，多研究方向一体化平台。',
  tags: ['High-Speed Vision', 'Event Camera', '3D Localization', 'Python/C++'],
  cover: {
    type: 'image',
    src: '/uploads/showcase/hsv-cover.gif',
    alt: 'High-speed capture animation of a moving target',
    altZh: '高速运动目标采集动画',
    caption: 'Event-camera capture of fast motion, full dataset animation (cuke-emlb).',
    captionZh: '事件相机高速运动采集动画（cuke-emlb 数据集）。',
  },
  links: [
    { label: 'GitHub', href: 'https://github.com/arthurlirui/high-speed-vision', icon: 'github' },
  ],
  sections: [
    {
      title: 'Platform Overview',
      titleZh: '平台概览',
      blocks: [
        {
          type: 'paragraph',
          text: 'High-Speed Vision is an integrated platform that turns raw high-frame-rate and event-camera streams into tracked, localized, and enhanced 3D information. The core package hst (v2.0) provides a complete pipeline of four decoupled modules communicating through unified data structures: multi-camera synchronized reading, 2D target tracking, camera calibration, and 3D localization.',
          textZh: 'High-Speed Vision 是一个把高速相机与事件相机原始数据流转化为「可跟踪、可定位、可增强」的三维信息的一体化平台。核心包 hst（v2.0）提供完整链路：多相机同步读取、二维目标跟踪、相机标定与三维定位，四大解耦模块通过统一数据结构通信。',
        },
        {
          type: 'bullets',
          items: [
            'hst core: camera → tracker → localization → calibration, pluggable algorithms (KCF/CSRT/MOSSE, YOLO, ByteTrack)',
            'Event camera stack: data reading, rendering, and event-IMU self-motion / scene-dynamics disentanglement',
            'Short-exposure color restoration and multi-camera ROI stitching as independent sub-projects',
            'C++ real-time acquisition GUI (Dear ImGui + OpenGL) alongside the Python stack',
            'Six research directions: tracking, event vision, color, iToF unwrapping, 4D Gaussian splatting, THz joint communication & sensing',
          ],
          itemsZh: [
            'hst 核心包：camera → tracker → localization → calibration，算法可插拔（KCF/CSRT/MOSSE、YOLO、ByteTrack）',
            '事件相机栈：数据读取与渲染、事件-IMU 联合自运动与场景动态分离（创新模块）',
            '短曝光颜色修复、多相机 ROI 条带拼接等独立子项目',
            'C++ 实时采集 GUI（Dear ImGui + OpenGL），与 Python 栈并存',
            '六大研究方向：跟踪定位、事件视觉、色彩增强、iToF 解包裹、4D 高斯泼溅、太赫兹通感验证',
          ],
        },
        {
          type: 'image',
          media: {
            type: 'image',
            src: '/uploads/showcase/hsv-frame.jpg',
            alt: 'High-speed camera frame during tracking test',
            altZh: '跟踪测试中的高速相机帧',
            caption: 'A raw frame from the high-speed camera test bench.',
            captionZh: '高速相机测试台采集的原始帧。',
          },
        },
      ],
    },
    {
      title: 'Research Highlights',
      titleZh: '研究方向亮点',
      blocks: [
        {
          type: 'paragraph',
          text: 'Beyond the tracking pipeline, the platform hosts an event-imu disentanglement module that separates ego-motion from scene dynamics in event streams, and a color-restoration module that recovers vivid color from short exposures; both feed ICASSP-paper research.',
          textZh: '除跟踪链路外，平台还承载了事件-IMU 分离模块（从事件流中分离自运动与场景动态）与短曝光颜色修复模块，支撑 ICASSP 论文研究。',
        },
        {
          type: 'gallery',
          images: [
            {
              type: 'image',
              src: '/uploads/showcase/hsv-led-raw.gif',
              alt: 'Raw noisy LED capture',
              altZh: '原始噪声 LED 采集',
              caption: 'LED scene, raw noisy stream.',
              captionZh: 'LED 场景：原始噪声流。',
            },
            {
              type: 'image',
              src: '/uploads/showcase/hsv-led-denoised.gif',
              alt: 'Denoised LED stream',
              altZh: '去噪后的 LED 数据流',
              caption: 'The same stream after denoising.',
              captionZh: '去噪后的同一数据流。',
            },
          ],
        },
        {
          type: 'metrics',
          items: [
            { label: '平台版本', labelEn: 'Platform Version', value: 'v3.0.0', valueEn: 'v3.0.0' },
            { label: '近三月提交', labelEn: 'Commits (3 mo)', value: '327', valueEn: '327' },
            { label: '核心模块', labelEn: 'Core Modules', value: '4 大模块', valueEn: '4 modules' },
            { label: '研究方向', labelEn: 'Research Tracks', value: '6 个', valueEn: '6 tracks' },
          ],
        },
      ],
    },
  ],
}

export default showcase
