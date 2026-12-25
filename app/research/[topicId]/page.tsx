import { notFound } from 'next/navigation'
import { researchTopics } from '@/data/research'
import ResearchTopicClient from '@/components/pages/ResearchTopicClient'

// 预渲染所有研究专题页。
export function generateStaticParams() {
  return researchTopics.map((topic) => ({ topicId: topic.id }))
}

// 为每个专题生成标题与简介。
export function generateMetadata({ params }: { params: Promise<{ topicId: string }> }) {
  return params.then((p) => {
    const topic = researchTopics.find((t) => t.id === p.topicId)
    return {
      title: topic ? `${topic.title} · Rui Li` : 'Research · Rui Li',
      description: topic?.summary,
    }
  })
}

export default async function ResearchTopicPage({
  params,
}: {
  params: Promise<{ topicId: string }>
}) {
  const { topicId } = await params
  const topic = researchTopics.find((t) => t.id === topicId)
  if (!topic) {
    notFound()
  }

  return <ResearchTopicClient topic={topic} />
}
