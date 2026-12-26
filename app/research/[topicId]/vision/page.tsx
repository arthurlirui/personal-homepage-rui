import { notFound } from 'next/navigation'
import { worldSimulationVision } from '@/data/worldSimulationVision'
import WorldSimulationVisionClient from '@/components/pages/WorldSimulationVisionClient'

// 仅 World Simulation 专题提供方向愿景子页面，预渲染 /research/world-simulation/vision。
export function generateStaticParams() {
  return [{ topicId: 'world-simulation' }]
}

export function generateMetadata() {
  return {
    title: `${worldSimulationVision.title} · World Simulation · Rui Li`,
    description: worldSimulationVision.tagline,
  }
}

export default async function WorldSimulationVisionPage({
  params,
}: {
  params: Promise<{ topicId: string }>
}) {
  const { topicId } = await params
  if (topicId !== 'world-simulation') {
    notFound()
  }
  return <WorldSimulationVisionClient vision={worldSimulationVision} />
}
