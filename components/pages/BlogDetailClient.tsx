'use client'

import Link from 'next/link'
import { useLang, pick } from '@/components/context/LanguageContext'
import { ui } from '@/data/i18n'
import type { BlogPost } from '@/data/blog'
import type { ShowcaseBlock } from '@/data/showcase'
import { Badge, LinkButton } from '@/components/ui'
import ScrollReveal from '@/components/layout/ScrollReveal'
import { ShowcaseImage, ShowcaseVideo } from '@/components/showcase/ShowcaseMedia'
import { ArrowLeft, Clock } from 'lucide-react'

//
// 博客详情页 — 已发布博文的正文渲染。
// 内容块复用 showcase 的块类型（paragraph / bullets / image / gallery / video /
// quote / metrics），双语经 pick() 切换；主题色沿用全站 accent。
//

export default function BlogDetailClient({ post }: { post: BlogPost }) {
  const { lang } = useLang()
  const t = ui(lang)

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
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-accent transition-colors"
          >
            <ArrowLeft size={15} />
            {t.blogPage.backToBlog}
          </Link>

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

        {/* Footer back link */}
        <div className="mt-4 pt-6 border-t border-slate-100">
          <LinkButton href="/blog">{t.blogPage.backToBlog}</LinkButton>
        </div>
      </section>
    </div>
  )
}
