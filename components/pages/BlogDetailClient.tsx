'use client'

import Link from 'next/link'
import { useLang, pick } from '@/components/context/LanguageContext'
import { ui } from '@/data/i18n'
import { blogPosts, blogSeries } from '@/data/blog'
import type { BlogPost } from '@/data/blog'
import type { ShowcaseBlock } from '@/data/showcase'
import { Badge, LinkButton } from '@/components/ui'
import ScrollReveal from '@/components/layout/ScrollReveal'
import { ShowcaseImage, ShowcaseVideo } from '@/components/showcase/ShowcaseMedia'
import { ArrowLeft, ArrowRight, Clock, ExternalLink, Layers } from 'lucide-react'

//
// 博客详情页 — 已发布博文的正文渲染。
// 内容块复用 showcase 的块类型（paragraph / bullets / image / gallery / video /
// quote / metrics），双语经 pick() 切换；主题色沿用全站 accent。
//

export default function BlogDetailClient({ post }: { post: BlogPost }) {
  const { lang } = useLang()
  const t = ui(lang)

  // 专题系列归属与上一篇 / 下一篇导航（只在文章属于 active 系列时展示）。
  const series = blogSeries.find((s) => s.status === 'active' && s.postIds.includes(post.id))
  const seriesPosts = series
    ? series.postIds
        .map((id) => blogPosts.find((p) => p.id === id && p.status === 'published'))
        .filter((p): p is BlogPost => Boolean(p))
    : []
  const seriesIndex = seriesPosts.findIndex((p) => p.id === post.id)
  const prevPost = seriesIndex > 0 ? seriesPosts[seriesIndex - 1] : null
  const nextPost =
    seriesIndex >= 0 && seriesIndex < seriesPosts.length - 1 ? seriesPosts[seriesIndex + 1] : null

  const renderBlockWithLang = (block: ShowcaseBlock, key: number) => {
    switch (block.type) {
      case 'paragraph':
        return (
          <p key={key} className="text-slate-700 leading-relaxed">
            {pick(block.text, block.textZh, lang)}
          </p>
        )
      case 'bullets': {
        const items = pick(block.items, block.itemsZh, lang)
        return (
          <ul key={key} className="space-y-2">
            {items.map((item, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-slate-700 leading-relaxed">
                <span className="mt-0.5 shrink-0 text-accent">▸</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )
      }
      case 'image':
        return <ShowcaseImage key={key} media={block.media} />
      case 'gallery':
        return (
          <div key={key} className={`grid gap-4 ${block.cols === 3 ? 'sm:grid-cols-3' : 'sm:grid-cols-2'}`}>
            {block.images.map((img, i) =>
              img.type === 'video' ? <ShowcaseVideo key={i} media={img} /> : <ShowcaseImage key={i} media={img} />
            )}
          </div>
        )
      case 'video':
        return <ShowcaseVideo key={key} media={block.media} />
      case 'quote':
        return (
          <blockquote
            key={key}
            className="border-l-4 border-accent bg-surface-muted/60 rounded-r-xl px-5 py-4"
          >
            <p className="font-serif italic text-slate-700 leading-relaxed">
              “{pick(block.text, block.textZh, lang)}”
            </p>
          </blockquote>
        )
      case 'metrics':
        return (
          <div key={key} className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {block.items.map((m) => (
              <div key={m.labelEn} className="rounded-xl border border-slate-100 bg-surface-muted/50 p-4 text-center">
                <p className="font-serif text-2xl font-bold text-accent">{pick(m.valueEn, m.value, lang)}</p>
                <p className="mt-1 text-xs text-slate-500">{pick(m.labelEn, m.label, lang)}</p>
              </div>
            ))}
          </div>
        )
    }
  }

  return (
    <div>
      {/* Hero */}
      <section className="relative pt-28 pb-10 md:pt-32 md:pb-12 overflow-hidden border-b border-slate-100">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-16 left-1/3 w-80 h-80 bg-accent-subtle/40 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-sky-50 rounded-full blur-3xl" />
        </div>
        <div className="max-w-[880px] mx-auto px-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-accent transition-colors"
            >
              <ArrowLeft size={15} />
              {t.blogPage.backToBlog}
            </Link>
            {series && seriesIndex >= 0 && (
              <Link
                href={`/blog?series=${series.id}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white/80 px-3 py-1 text-xs font-medium text-slate-600 transition-colors hover:border-accent/50 hover:text-accent"
              >
                <Layers size={13} />
                {pick(series.title, series.titleZh, lang)}
                <span className="text-slate-400">
                  {lang === 'zh'
                    ? `第 ${seriesIndex + 1} 篇，共 ${seriesPosts.length} 篇`
                    : `Part ${seriesIndex + 1} of ${seriesPosts.length}`}
                </span>
              </Link>
            )}
          </div>

          <h1 className="mt-5 text-2xl md:text-3xl font-serif font-semibold text-slate-900 leading-snug">
            {pick(post.title, post.titleZh, lang)}
          </h1>

          <div className="mt-3 flex items-center gap-3 text-xs text-slate-400">
            <span>{post.date}</span>
            <span className="flex items-center gap-1">
              <Clock size={12} /> {post.readTime} {t.blogPage.readTime}
            </span>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <Badge key={tag} variant="outline">
                {tag}
              </Badge>
            ))}
          </div>
        </div>
      </section>

      {/* Body: cover + sections */}
      <section className="section-container">
        {post.cover && (
          <div className="mb-12">
            <ShowcaseImage
              media={{
                type: 'image',
                src: post.cover,
                alt: pick(post.title, post.titleZh, lang),
                altZh: post.titleZh,
              }}
            />
          </div>
        )}

        {post.sections?.map((section, i) => (
          <ScrollReveal key={i} delay={i * 0.05} className="mb-12">
            <h2 className="font-serif text-xl md:text-2xl font-semibold text-slate-900">
              {pick(section.title, section.titleZh, lang)}
            </h2>
            <div className="mt-2 h-0.5 w-10 rounded-full bg-accent" />
            <div className="mt-5 space-y-5">
              {section.blocks.map((block, j) => renderBlockWithLang(block, j))}
            </div>
          </ScrollReveal>
        ))}

        {/* Series navigation: previous / next in the same active series */}
        {series && seriesIndex >= 0 && (
          <div className="mb-8 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <Link
                href={`/blog?series=${series.id}`}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:text-accent-light transition-colors"
              >
                <Layers size={15} />
                {pick(series.title, series.titleZh, lang)}
              </Link>
              <span className="text-xs text-slate-400">
                {lang === 'zh'
                  ? `第 ${seriesIndex + 1} 篇，共 ${seriesPosts.length} 篇`
                  : `Part ${seriesIndex + 1} of ${seriesPosts.length}`}
              </span>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {prevPost ? (
                <Link
                  href={`/blog/${prevPost.id}`}
                  className="group rounded-xl border border-slate-100 bg-surface-muted/40 p-4 transition-colors hover:border-accent/40 hover:bg-surface-muted/70"
                >
                  <span className="inline-flex items-center gap-1 text-xs text-slate-400">
                    <ArrowLeft size={13} />
                    {lang === 'zh' ? '上一篇' : 'Previous'}
                  </span>
                  <p className="mt-1.5 text-sm font-medium text-slate-700 group-hover:text-accent transition-colors">
                    {pick(prevPost.title, prevPost.titleZh, lang)}
                  </p>
                </Link>
              ) : (
                <div className="hidden rounded-xl border border-dashed border-slate-100 sm:block" />
              )}
              {nextPost ? (
                <Link
                  href={`/blog/${nextPost.id}`}
                  className="group rounded-xl border border-slate-100 bg-surface-muted/40 p-4 text-right transition-colors hover:border-accent/40 hover:bg-surface-muted/70"
                >
                  <span className="inline-flex items-center gap-1 text-xs text-slate-400">
                    {lang === 'zh' ? '下一篇' : 'Next'}
                    <ArrowRight size={13} />
                  </span>
                  <p className="mt-1.5 text-sm font-medium text-slate-700 group-hover:text-accent transition-colors">
                    {pick(nextPost.title, nextPost.titleZh, lang)}
                  </p>
                </Link>
              ) : (
                <Link
                  href={`/blog?series=${series.id}`}
                  className="group rounded-xl border border-dashed border-slate-200 p-4 text-right transition-colors hover:border-accent/40"
                >
                  <span className="inline-flex items-center gap-1 text-xs text-slate-400">
                    {lang === 'zh' ? '系列完结' : 'End of series'}
                    <ArrowRight size={13} />
                  </span>
                  <p className="mt-1.5 text-sm font-medium text-slate-600 group-hover:text-accent transition-colors">
                    {lang === 'zh' ? '回到专题浏览全部文章' : 'Browse the full series'}
                  </p>
                </Link>
              )}
            </div>
          </div>
        )}

        {/* Related links (internal pages, live demo, code, etc.) */}
        {post.links && post.links.length > 0 && (
          <div className="mb-4 rounded-xl border border-slate-100 bg-surface-muted/50 p-5">
            <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
              {lang === 'zh' ? '相关链接' : 'Related links'}
            </p>
            <div className="mt-2 flex flex-wrap gap-x-5 gap-y-2">
              {post.links.map((link) => {
                const label = pick(link.label, link.labelZh, lang)
                const className =
                  'inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:text-accent-light transition-colors'
                return link.href.startsWith('/') ? (
                  <Link key={link.href} href={link.href} className={className}>
                    {label}
                    <ArrowRight size={14} />
                  </Link>
                ) : (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={className}
                  >
                    {label}
                    <ExternalLink size={14} />
                  </a>
                )
              })}
            </div>
          </div>
        )}

        {/* Footer back link */}
        <div className="mt-4 pt-6 border-t border-slate-100">
          <LinkButton href="/blog">{t.blogPage.backToBlog}</LinkButton>
        </div>
      </section>
    </div>
  )
}
