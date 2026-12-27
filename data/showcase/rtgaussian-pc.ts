import type { Showcase } from './types'

// 【工程项目】RTGaussianPC — 静态高斯泼溅三维重建
// 演示视频与封面帧存放在 public/uploads/showcase/rtgaussian/{lianhua,meeting-room}/。
const showcase: Showcase = {
  id: 'rtgaussian-pc',
  category: 'engineering',
  kind: "research-project",
  abstract: "Static 3D Gaussian Splatting reconstruction of real captured scenes. From multi-view captures, the system reconstructs a photorealistic Gaussian scene and renders real-time novel views for interactive walkthroughs.",
  abstractZh: "面向真实采集场景的静态 3D Gaussian Splatting 三维重建：从多视角采集重建照片级高斯场景，并实时渲染新视角以支持交互式漫游。",
  keywords: ["3D Gaussian Splatting", "Static 3D Reconstruction", "Novel View Synthesis", "Real-Time Rendering"],
  researchDirections: ["inside-out-reconstruction","computational-imaging"],
  date: '2026-11',
  title: 'RTGaussianPC: Real-Time Gaussian Point Cloud',
  titleZh: 'RTGaussianPC · 实时高斯点云重建',
  tagline: 'Static 3D Gaussian Splatting reconstruction of real captured scenes, rendering photo-realistic novel views in real time.',
  taglineZh: '面向真实采集场景的静态 3D Gaussian Splatting 三维重建，实时渲染照片级新视角画面。',
  tags: ['3DGS', 'Static Reconstruction', 'Novel View Synthesis', 'Real-Time Rendering'],
  cover: {
    type: 'image',
    src: '/uploads/showcase/rtgaussian/lianhua/lianhua-封面.jpg',
    alt: 'Static 3D Gaussian Splatting reconstruction of a private dining room',
    altZh: '餐厅包间场景的静态 3D Gaussian Splatting 重建',
    caption: 'Lianhua · a private dining room reconstructed with static 3D Gaussian Splatting.',
    captionZh: 'Lianhua · 静态高斯泼溅重建的餐厅包间场景。',
  },
  links: [
    { label: 'GitHub', href: 'https://github.com/arthurlirui/RTGaussianPC', icon: 'github' },
  ],
  sections: [
    {
      title: 'Project Overview',
      titleZh: '项目概览',
      blocks: [
        {
          type: 'paragraph',
          text: 'RTGaussianPC is a research platform for static 3D scene reconstruction built on 3D Gaussian Splatting. Starting from multi-view captures of a real environment, it optimizes a set of 3D Gaussians that reproduce the scene’s geometry and appearance, then renders photo-realistic novel views in real time.',
          textZh: 'RTGaussianPC 是面向静态三维场景重建的研究平台，基于 3D Gaussian Splatting 实现。平台从真实环境的多视角采集数据出发，优化一组三维高斯以还原场景的几何与外观，并实时渲染照片级的新视角画面。',
        },
        {
          type: 'bullets',
          items: [
            'Static 3D Gaussian Splatting: reconstructs a fixed scene as an explicit set of 3D Gaussians',
            'Photo-realistic novel views: free-viewpoint rendering from the reconstructed Gaussian field',
            'Real-time rendering: the reconstructed scene renders interactively for smooth walkthroughs',
            'Real-world scenes: reconstructed from captured indoor environments, with new scenes added below',
          ],
          itemsZh: [
            '静态 3D Gaussian Splatting：以显式三维高斯集合重建固定场景',
            '照片级新视角：从重建的高斯场渲染自由视角画面',
            '实时渲染：重建场景可交互漫游，画面流畅',
            '真实场景：在真实采集的室内环境上重建，更多场景见下方演示',
          ],
        },
      ],
    },
    {
      title: 'Demo Videos',
      titleZh: '演示视频',
      blocks: [
        {
          type: 'paragraph',
          text: 'Both scenes below are reconstructed from real captures and rendered as roaming novel views through the reconstructed scene. Hover over a video to preview it, or click to play with controls.',
          textZh: '以下两个场景均由真实采集数据重建，并以漫游新视角的方式渲染重建场景。悬停可预览视频，点击可带控制条完整播放。',
        },
        {
          type: 'video',
          media: {
            type: 'video',
            src: '/uploads/showcase/rtgaussian/lianhua/lianhua.mp4',
            poster: '/uploads/showcase/rtgaussian/lianhua/lianhua-封面.jpg',
            alt: 'Static 3D Gaussian Splatting reconstruction of the Lianhua private dining room',
            altZh: 'Lianhua 餐厅包间的静态 3D Gaussian Splatting 重建',
            caption: 'Lianhua · a private dining room reconstructed with static 3D Gaussian Splatting',
            captionZh: 'Lianhua · 静态高斯泼溅重建的餐厅包间场景',
          },
        },
        {
          type: 'video',
          media: {
            type: 'video',
            src: '/uploads/showcase/rtgaussian/meeting-room/meeting-room.mp4',
            poster: '/uploads/showcase/rtgaussian/meeting-room/meeting-room-封面.jpg',
            alt: 'Static 3D Gaussian Splatting reconstruction of a meeting room',
            altZh: '会议室场景的静态 3D Gaussian Splatting 重建',
            caption: 'Meeting Room · a meeting room reconstructed with static 3D Gaussian Splatting',
            captionZh: 'Meeting Room · 静态高斯泼溅重建的会议室场景',
          },
        },
      ],
    },
  ],
}

export default showcase
