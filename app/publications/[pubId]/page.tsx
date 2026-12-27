import { notFound } from 'next/navigation'
import { publications } from '@/data/publications'
import { showcaseById } from '@/data/showcase'
import PublicationDetailClient from '@/components/pages/PublicationDetailClient'

// 预渲染所有论文详情页。
export function generateStaticParams() {
  return publications.map((p) => ({ pubId: p.id }))
}

// 为每篇论文生成标题与摘要（截断到搜索结果友好长度）。
export function generateMetadata({ params }: { params: Promise<{ pubId: string }> }) {
  return params.then((p) => {
    const pub = publications.find((pub) => pub.id === p.pubId)
    const abstract = pub?.abstract?.slice(0, 160)
    return {
      title: pub ? `${pub.title} · Rui Li` : 'Publication · Rui Li',
      description: abstract || `${pub?.title ?? 'Publication'} — ${pub?.venue ?? ''} ${pub?.year ?? ''}`.trim(),
    }
  })
}

export default async function PublicationDetailPage({
  params,
}: {
  params: Promise<{ pubId: string }>
}) {
  const { pubId } = await params
  const pub = publications.find((p) => p.id === pubId)
  if (!pub) {
    notFound()
  }

  const linked = pub.showcaseSlug ? showcaseById(pub.showcaseSlug) : undefined
  const showcaseMeta = linked
    ? {
        id: linked.id,
        title: linked.title,
        titleZh: linked.titleZh,
        keywords: linked.keywords,
        researchDirections: linked.researchDirections,
      }
    : null

  return <PublicationDetailClient pub={pub} showcaseMeta={showcaseMeta} />
}
