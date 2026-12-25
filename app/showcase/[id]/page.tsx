import { notFound } from 'next/navigation'
import { allShowcases } from '@/data/showcase'
import ShowcaseClient from '@/components/showcase/ShowcaseClient'

// 预渲染所有演示页。
export function generateStaticParams() {
  return allShowcases.map((s) => ({ id: s.id }))
}

export function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  return params.then((p) => {
    const s = allShowcases.find((s) => s.id === p.id)
    return {
      title: s ? `${s.title} · Rui Li` : 'Showcase · Rui Li',
      description: s?.tagline,
    }
  })
}

export default async function ShowcaseDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const showcase = allShowcases.find((s) => s.id === id)
  if (!showcase) {
    notFound()
  }
  return <ShowcaseClient showcase={showcase} />
}
