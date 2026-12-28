// 演示页（Showcase）数据聚合入口 — 每个演示页单独维护在 data/showcase/[id].ts，
// 此文件汇总所有演示页并按日期倒序导出，供 /showcase 列表页与 /showcase/[id]
// 详情页使用，保证全工程只有一份演示页数据源。
//
// 新增演示页：在 data/showcase/ 下新建 [id].ts 文件（参照现有三个示例），
// 然后在下方 import 并加入 allShowcases 数组即可。

export type {
  Showcase,
  ShowcaseCategory,
  ShowcaseKind,
  ShowcaseMedia,
  ShowcaseMetric,
  ShowcaseBlock,
  ShowcaseSection,
  ShowcaseLink,
  ShowcaseMatrixRow,
  ShowcaseTheme,
} from './types'
export { showcaseThemes } from './types'

import cameraSystems from './camera-systems'
import photonFilling from './photon-filling'
import cameraArrayDesign from './camera-array-design'
import highSpeedVision from './high-speed-vision'
import rtgaussianPc from './rtgaussian-pc'
import submodularViewPlanning from './submodular-view-planning'
import aiForEducation from './ai-for-education'
import uavTrackingSystem from './uav-tracking-system'
import paperStudio from './paper-studio'
import neatPaper from './neat-paper'
import ctTomography from './ct-tomography'
import matGaussian from './mat-gaussian'
import polyhedronCt from './geometry-adaptive-polyhedron'
import pointLadderTuning from './point-ladder-tuning'
import uavTracking from './uav-tracking'
import dynamicGs from './dynamic-gs'
import { derivedPaperShowcases } from './derived-papers'
import { derivedStartupShowcases } from './derived-startups'
import { derivedResearchProjectShowcases } from './derived-projects'

import type { Showcase } from './types'

// 按日期降序排列（包含 hidden 条目，供隐藏链接识别使用）
const showcaseEntries: Showcase[] = [
  cameraSystems,
  photonFilling,
  cameraArrayDesign,
  highSpeedVision,
  rtgaussianPc,
  submodularViewPlanning,
  aiForEducation,
  uavTrackingSystem,
  paperStudio,
  neatPaper,
  ctTomography,
  matGaussian,
  polyhedronCt,
  pointLadderTuning,
  uavTracking,
  dynamicGs,
  ...derivedPaperShowcases,
  ...derivedStartupShowcases,
  ...derivedResearchProjectShowcases,
].sort((a, b) => b.date.localeCompare(a.date))

// 对外可见集合：列表、专题 Related Projects、sitemap、详情页路由均只使用这一份
export const allShowcases: Showcase[] = showcaseEntries.filter((s) => !s.hidden)

export const showcaseById = (id: string): Showcase | undefined =>
  allShowcases.find((s) => s.id === id)

export const showcasesByTopic = (topicId: string): Showcase[] =>
  allShowcases.filter((s) => s.researchDirections?.includes(topicId))

// 判断 href 是否指向当前被隐藏的 Showcase 详情页（隐藏其站内的跳转按钮）
export const isHiddenShowcaseHref = (href: string): boolean => {
  const match = href.match(/^\/showcase\/([^/?#]+)/)
  if (!match) return false
  return showcaseEntries.some((s) => s.id === match[1] && s.hidden)
}
