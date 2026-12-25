import { notFound } from 'next/navigation'
import { blogPosts } from '@/data/blog'
import BlogDetailClient from '@/components/pages/BlogDetailClient'

// 预渲染所有已发布博文（coming-soon 文章无详情页）。
export function generateStaticParams() {
  return blogPosts.filter((p) => p.status === 'published').map((p) => ({ id: p.id }))
}

// 为每篇博文生成标题与摘要（供搜索结果与社交分享卡片使用）。
export function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  return params.then((p) => {
    const post = blogPosts.find((post) => post.id === p.id && post.status === 'published')
    return {
      title: post ? `${post.title} · Rui Li` : 'Blog · Rui Li',
      description: post?.excerpt,
    }
  })
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const post = blogPosts.find((p) => p.id === id && p.status === 'published')
  if (!post || !post.sections) {
    notFound()
  }

  return <BlogDetailClient post={post} />
}
