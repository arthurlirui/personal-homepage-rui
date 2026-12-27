import type { Showcase } from './types'
import type { ShowcaseMedia } from './types'

// 【工程项目】实时动态三维重建 — demo 与视频展示页。
//
// ─── 演示视频清单 ─────────────────────────────────────────
// 首页「动态三维重建」视频区块与本页「演示视频」章节共用这份清单；
// 新增视频：把压缩好的 mp4（1080p CRF26 +faststart）与封面帧放入
// public/uploads/showcase/dynamic-gs/，在下方数组追加一条即可，
// 首页与项目页会同步出现，无需改动任何组件。
export const dynamicGsDemos: ShowcaseMedia[] = [
  {
    type: 'video',
    src: '/uploads/showcase/dynamic-gs/dynamic-gs-demo.mp4',
    poster: '/uploads/showcase/dynamic-gs/dynamic-gs-demo-poster.jpg',
    alt: 'Real-time Gaussian splatting reconstruction of a dynamically changing scene from real captured data',
    altZh: '真实采集的动态场景实时高斯泼溅重建画面',
    caption: 'Real-time Dynamic Gaussian Splatting from Real Capture',
    captionZh: '真实数据采集 · 实时高斯泼溅动态重建',
  },
]

const showcase: Showcase = {
  id: 'dynamic-gs',
  category: 'engineering',
  kind: "research-project",
  abstract: "Real-time dynamic 3D reconstruction from real multi-camera captures, built on 3D Gaussian Splatting. The Gaussian representation updates on the fly so the reconstructed scene follows motion as it happens, without per-frame optimization from scratch.",
  abstractZh: "基于 3D Gaussian Splatting 的真实多相机采集实时动态三维重建：高斯表示在线更新，使重建场景实时跟随运动，无需逐帧从零优化。",
  keywords: ["Dynamic Scene Reconstruction","3D Gaussian Splatting","Real-Time Rendering","Multi-Camera Capture","CUDA"],
  researchDirections: ["inside-out-reconstruction","world-simulation"],
  date: '2026-12',
  title: 'Real-Time Dynamic 3D Reconstruction',
  titleZh: '实时动态三维重建',
  tagline:
    'Real-time 3D Gaussian splatting reconstruction of dynamic scenes, running directly on real multi-camera captures.',
  taglineZh: '直接面向真实多相机采集数据的高斯泼溅实时动态三维重建。',
  tags: ['3DGS', 'Dynamic Scene', 'Real-time', 'CUDA'],
  cover: {
    type: 'image',
    src: '/uploads/showcase/dynamic-gs/dynamic-gs-demo-poster.jpg',
    alt: 'Real-time dynamic Gaussian splatting reconstruction result',
    altZh: '实时动态高斯泼溅重建结果',
    caption: 'A frame from the live reconstruction of a real captured scene.',
    captionZh: '真实采集场景实时重建的一帧画面。',
  },
  sections: [
    {
      title: 'Project Overview',
      titleZh: '项目概览',
      blocks: [
        {
          type: 'paragraph',
          text: 'This project builds a real-time dynamic 3D reconstruction system on top of 3D Gaussian Splatting. Conventional splatting pipelines treat a scene as static and spend hours optimizing it offline. Here the system ingests live multi-view captures of a real, moving scene and updates the Gaussian representation on the fly, so the reconstructed 3D scene follows the motion as it happens.',
          textZh:
            '本项目在 3D Gaussian Splatting 之上构建实时动态三维重建系统。常规泼溅管线把场景当作静态对象，需要数小时离线优化；本系统直接接收真实动态场景的多视角实时采集数据，在线更新高斯表示，让重建出的三维场景实时跟随物体的运动。',
        },
        {
          type: 'bullets',
          items: [
            'Real-data capture: reconstruction runs directly on real multi-camera footage, not synthetic benchmarks',
            'Real-time splatting: the Gaussian representation is updated on the fly as the scene changes',
            'Dynamic scenes: moving objects stay sharp without per-frame optimization from scratch',
            'Growing gallery: new capture sessions and scenes will be added to the demo videos below',
          ],
          itemsZh: [
            '真实数据采集：直接在真实多相机画面上重建，而非合成基准数据',
            '实时泼溅：场景变化时高斯表示在线更新，无需离线重算',
            '动态场景：运动物体保持清晰，无需逐帧从头优化',
            '持续扩充：更多采集场景与演示视频将陆续加入下方演示区',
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
          text: 'All videos below are captured from real data and rendered by the live reconstruction pipeline. Click a video to play it.',
          textZh: '以下视频均来自真实数据采集与实时重建管线的渲染输出，点击即可播放。',
        },
        // 演示视频清单：与首页视频区块共用 dynamicGsDemos，在此处逐条渲染为视频块
        ...dynamicGsDemos.map((media) => ({ type: 'video' as const, media })),
      ],
    },
  ],
}

export default showcase
