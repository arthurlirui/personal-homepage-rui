import type { Showcase } from './types'

// 【工程项目】UAVRec — 无人机航拍采集与三维重建数据集
// 真实项目：D:\Code\UAVRec（4 架次 DJI 航拍 + OpenSfM/ODM 重建管线）。
// id 保留 'uav-tracking-system'（历史路由），内容已从模板占位改为真实项目。
// 素材：4K 航拍视频截段压 720p（public/uploads/showcase/uavrec/uav-aerial-*.mp4），
// 航拍抽帧做 gallery（uav-frame-*.jpg）。架次影像数为 data/ 目录真实统计。
const showcase: Showcase = {
  id: 'uav-tracking-system',
  category: 'engineering',
  kind: "research-project",
  abstract: "UAVRec is a self-collected aerial dataset infrastructure for UAV vision research: four DJI sorties, more than eleven thousand geotagged aerial images with 4K flight footage, and an OpenSfM plus OpenDroneMap reconstruction pipeline for target following, novel-view reconstruction, and geolocation studies.",
  abstractZh: "UAVRec 是面向无人机视觉研究的自采集航拍数据基座：4 个 DJI 航拍架次、一万一千余张带地理标记的航拍影像与 4K 飞行录像，并配套 OpenSfM 与 OpenDroneMap 重建管线，支撑目标跟随、新视角重建与地理定位研究。",
  keywords: ["UAV Photogrammetry","Aerial Dataset","3D Reconstruction","OpenSfM","OpenDroneMap"],
  researchDirections: ["robotics","inside-out-reconstruction"],
  date: '2025-10',
  title: 'UAVRec: Aerial Acquisition & 3D Reconstruction Dataset',
  titleZh: 'UAVRec · 无人机航拍采集与三维重建数据集',
  tagline:
    'Four DJI sorties, 11,000+ geotagged aerial images, and 4K flight footage, systematically collected and pushed through an OpenSfM + OpenDroneMap reconstruction pipeline to ground UAV vision research in real flight data.',
  taglineZh:
    '4 个 DJI 航拍架次、11,000+ 张带地理标记的航拍影像与 4K 飞行视频，系统化采集后经 OpenSfM + OpenDroneMap 重建管线处理，为无人机视觉研究提供真实飞行数据底座。',
  tags: ['UAV', 'Photogrammetry', '3D Reconstruction', 'OpenSfM', 'OpenDroneMap'],
  cover: {
    type: 'image',
    src: '/uploads/showcase/uavrec/uav-frame-1.jpg',
    alt: 'Aerial view captured during the DJI_0023 sortie',
    altZh: 'DJI_0023 架次航拍画面',
    caption: 'Onboard aerial view from the DJI_0023 sortie (4K footage).',
    captionZh: 'DJI_0023 架次的机载航拍画面（4K 视频）。',
  },
  links: [],
  sections: [
    {
      title: 'Overview',
      titleZh: '项目概述',
      blocks: [
        {
          type: 'paragraph',
          text: 'UAVRec is a self-collected aerial dataset infrastructure for UAV vision research: target following, novel-view reconstruction, and geolocation all need data from real flights, not just simulations. Four sorties were flown with a DJI platform across different areas and altitudes, yielding over eleven thousand geotagged images plus long 4K flight recordings.',
          textZh:
            'UAVRec 是自采集的无人机视觉研究数据基座：目标跟随、新视角重建与地理定位都需要真实飞行数据而非仅靠仿真。项目用 DJI 平台在多个区域与高度执行了 4 个架次，累计一万一千余张带地理标记影像与长时 4K 飞行录像。',
        },
        {
          type: 'metrics',
          items: [
            { label: '航拍架次', labelEn: 'Sorties', value: '4 次', valueEn: '4' },
            { label: '航拍影像', labelEn: 'Geotagged images', value: '11,016 张', valueEn: '11,016' },
            { label: '飞行录像', labelEn: 'Flight footage', value: '4K · 6 分钟', valueEn: '4K · 6 min' },
            { label: '重建管线', labelEn: 'Reconstruction stack', value: 'SfM + ODM', valueEn: 'SfM + ODM' },
          ],
        },
        {
          type: 'bullets',
          items: [
            'DJI_0023: 3,392 images; DJI_0024: 6,973 images; DJI_0024_2: 498 images; DJI_0025: 153 images',
            'Full 4K flight videos preserved per sortie (e.g. DJI_0023: 114 s, DJI_0024: 233 s) for video-based tracking benchmarks',
            'OpenSfM feature extraction and reconstruction with georeferenced camera poses (reference LLA anchored)',
            'OpenDroneMap pipeline for georeferenced 3D products and benchmarked processing runtimes',
          ],
          itemsZh: [
            'DJI_0023：3,392 张；DJI_0024：6,973 张；DJI_0024_2：498 张；DJI_0025：153 张',
            '每个架次保留完整 4K 飞行视频（如 DJI_0023：114 秒、DJI_0024：233 秒），可直接做视频跟踪基准',
            'OpenSfM 特征提取与重建，相机位姿带地理参考（LLA 锚定）',
            'OpenDroneMap 管线产出地理配准的三维成果，处理耗时纳入 benchmark 记录',
          ],
        },
      ],
    },
    {
      title: 'Flight Footage',
      titleZh: '飞行录像',
      blocks: [
        {
          type: 'paragraph',
          text: 'Excerpts from the 4K onboard recordings, the raw material for video-based tracking and reconstruction experiments. Full recordings are preserved in the dataset.',
          textZh: '4K 机载录像节选，视频跟踪与重建实验的原始素材。完整录像随数据集保存。',
        },
        {
          type: 'gallery',
          cols: 2,
          images: [
            {
              type: 'video',
              src: '/uploads/showcase/uavrec/uav-aerial-0023.mp4',
              poster: '/uploads/showcase/uavrec/uav-frame-1.jpg',
              ratio: 'wide',
              alt: 'DJI_0023 sortie footage excerpt',
              altZh: 'DJI_0023 架次飞行录像节选',
              caption: 'DJI_0023 · sortie excerpt (18 s, from 4K).',
              captionZh: 'DJI_0023 · 架次节选（18 秒，源自 4K）。',
            },
            {
              type: 'video',
              src: '/uploads/showcase/uavrec/uav-aerial-0024.mp4',
              poster: '/uploads/showcase/uavrec/uav-frame-3.jpg',
              ratio: 'wide',
              alt: 'DJI_0024 sortie footage excerpt',
              altZh: 'DJI_0024 架次飞行录像节选',
              caption: 'DJI_0024 · sortie excerpt (18 s, from 4K).',
              captionZh: 'DJI_0024 · 架次节选（18 秒，源自 4K）。',
            },
          ],
        },
        {
          type: 'gallery',
          cols: 2,
          images: [
            {
              type: 'image',
              src: '/uploads/showcase/uavrec/uav-frame-2.jpg',
              alt: 'Aerial frame from the DJI_0023 recording',
              altZh: 'DJI_0023 录像航拍帧',
              caption: 'DJI_0023 aerial frame.',
              captionZh: 'DJI_0023 航拍帧。',
            },
            {
              type: 'image',
              src: '/uploads/showcase/uavrec/uav-frame-4.jpg',
              alt: 'Aerial frame from the DJI_0024 recording',
              altZh: 'DJI_0024 录像航拍帧',
              caption: 'DJI_0024 aerial frame.',
              captionZh: 'DJI_0024 航拍帧。',
            },
          ],
        },
      ],
    },
  ],
}

export default showcase
