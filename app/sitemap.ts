import type { MetadataRoute } from 'next'
import { siteUrl } from '@/data/site'
import { publications } from '@/data/publications'
import { blogPosts } from '@/data/blog'
import { allShowcases } from '@/data/showcase'
import { researchTopics } from '@/data/research'
import { startups } from '@/data/startups'

// 全站路由均为静态生成（SSG），sitemap 完整枚举。
// /startup 是指向 /projects 的永久重定向，不列入。
export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl.replace(/\/$/, '')
  const staticRoutes: MetadataRoute.Sitemap = [
    '',
    '/research',
    '/publications',
    '/projects',
    '/blog',
    '/showcase',
    '/courses',
    '/experience',
    '/contact',
  ].map((path) => ({
    url: `${base}${path}`,
    lastModified: new Date(),
  }))

  const pubRoutes: MetadataRoute.Sitemap = publications.map((p) => ({
    url: `${base}/publications/${p.id}`,
    lastModified: new Date(),
  }))

  const blogRoutes: MetadataRoute.Sitemap = blogPosts
    .filter((p) => p.status === 'published')
    .map((p) => ({
      url: `${base}/blog/${p.id}`,
      lastModified: new Date(),
    }))

  const showcaseRoutes: MetadataRoute.Sitemap = allShowcases.map((s) => ({
    url: `${base}/showcase/${s.id}`,
    lastModified: new Date(),
  }))

  const researchRoutes: MetadataRoute.Sitemap = [
    ...researchTopics.map((t) => ({
      url: `${base}/research/${t.id}`,
      lastModified: new Date(),
    })),
    // 专题延伸页面（如 World Simulation 方向愿景）
    ...researchTopics.flatMap((t) =>
      (t.subPages ?? []).map((sub) => ({
        url: `${base}${sub.href}`,
        lastModified: new Date(),
      }))
    ),
  ]

  const subProjectRoutes: MetadataRoute.Sitemap = startups
    .filter((s) => s.parentId)
    .map((s) => ({
      url: `${base}/projects/${s.id}`,
      lastModified: new Date(),
    }))

  return [
    ...staticRoutes,
    ...pubRoutes,
    ...blogRoutes,
    ...showcaseRoutes,
    ...researchRoutes,
    ...subProjectRoutes,
  ]
}
