'use client'

import Link from 'next/link'
import { useLang, pick } from '@/components/context/LanguageContext'
import { ui } from '@/data/i18n'
import { showcaseThemes, isHiddenShowcaseHref } from '@/data/showcase'
import type { Showcase, ShowcaseBlock, ShowcaseCategory, ShowcaseLink } from '@/data/showcase'
import { researchTopics } from '@/data/research'
import ScrollReveal from '@/components/layout/ScrollReveal'
import OriginBackLink from '@/components/layout/OriginBackLink'
import { Badge } from '@/components/ui'
import { GitHubIcon } from '@/components/ui/BrandIcons'
import { ShowcaseImage, ShowcaseVideo, ShowcaseVideoMatrix } from '@/components/showcase/ShowcaseMedia'
import { Cog, Code2, BookOpen, Globe, FileText, Database, ExternalLink } from 'lucide-react'

//
// 项目演示页模版 — 三类工作（工程 / 开源 / 论文）共用同一版式，
// 通过 showcaseThemes[category] 切换主题配色，内容由数据文件驱动。
//

const categoryIcons: Record<ShowcaseCategory, typeof Cog> = {
  engineering: Cog,
  opensource: Code2,
  paper: BookOpen,
}

// Hero 外链按钮图标
function LinkIcon({ kind, size = 14 }: { kind: NonNullable<ShowcaseLink['icon']>; size?: number }) {
  switch (kind) {
    case 'github':
      return <GitHubIcon size={size} />
    case 'demo':
      return <Globe size={size} />
    case 'pdf':
      return <FileText size={size} />
    case 'paper':
      return <BookOpen size={size} />
    case 'dataset':
      return <Database size={size} />
    default:
      return <ExternalLink size={size} />
  }
}

export default function ShowcaseClient({ showcase }: { showcase: Showcase }) {
  const { lang } = useLang()
  const t = ui(lang)
  const theme = showcaseThemes[showcase.category]
  const CategoryIcon = categoryIcons[showcase.category]
  const keywords = showcase.keywords && showcase.keywords.length > 0 ? showcase.keywords : showcase.tags ?? []
  const abstract = pick(showcase.abstract ?? '', showcase.abstractZh ?? showcase.abstract ?? '', lang)
  const directionTopics = (showcase.researchDirections ?? [])
    .map((id) => researchTopics.find((topic) => topic.id === id))
    .filter((topic): topic is NonNullable<typeof topic> => Boolean(topic))
  const visibleLinks = (showcase.links ?? []).filter((l) => !isHiddenShowcaseHref(l.href))

  // 外链/站内链接按钮（Hero 链接与章节内 links 块共用）
  const renderLink = (l: ShowcaseLink) => {
    const external = l.href.startsWith('http')
    const content = (
      <>
        <LinkIcon kind={l.icon ?? 'external'} />
        {l.label}
      </>
    )
    const cls = `inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-sm font-medium transition-colors ${theme.softBorder} ${theme.softBg} ${theme.text} ${theme.hover}`
    return external ? (
      <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" className={cls}>
        {content}
      </a>
    ) : (
      <Link key={l.label} href={l.href} className={cls}>
        {content}
      </Link>
    )
  }

  // 按类型渲染章节内容块
  const renderBlock = (block: ShowcaseBlock, key: number) => {
    switch (block.type) {
      case 'paragraph':
        return (
          <p key={key} className="text-slate-700 leading-relaxed">
            {pick(block.text, block.textZh, lang)}
          </p>
        )
      case 'subheading':
        return (
          <div key={key} className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5 pt-3">
            <h3 className="font-serif text-lg font-semibold text-slate-900">
              {pick(block.text, block.textZh, lang)}
            </h3>
            {(block.meta || block.metaZh) && (
              <span className="text-xs text-slate-500">
                {pick(block.meta ?? '', block.metaZh ?? block.meta ?? '', lang)}
              </span>
            )}
          </div>
        )
      case 'links':
        return (
          <div key={key} className="flex flex-wrap gap-3">
            {block.items.filter((l) => !isHiddenShowcaseHref(l.href)).map(renderLink)}
          </div>
        )
      case 'bullets': {
        const items = pick(block.items, block.itemsZh, lang)
        return (
          <ul key={key} className="space-y-2">
            {items.map((item, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-slate-700 leading-relaxed">
                <span className={`mt-0.5 shrink-0 ${theme.text}`}>▸</span>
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
      case 'videoMatrix':
        return (
          <ShowcaseVideoMatrix
            key={key}
            columns={block.columns}
            rows={block.rows.map((row) => ({
              label: pick(row.label, row.labelZh, lang),
              videos: row.videos,
            }))}
            caption={pick(block.caption ?? '', block.captionZh ?? '', lang) || undefined}
          />
        )
      case 'quote':
        return (
          <blockquote
            key={key}
            className={`border-l-4 ${theme.accentBorder} ${theme.softBg} rounded-r-xl px-5 py-4`}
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
              <div
                key={m.labelEn}
                className={`rounded-xl border ${theme.softBorder} ${theme.softBg} p-4 text-center`}
              >
                <p className={`font-serif text-2xl font-bold ${theme.text}`}>
                  {pick(m.valueEn, m.value, lang)}
                </p>
                <p className="mt-1 text-xs text-slate-500">{pick(m.labelEn, m.label, lang)}</p>
              </div>
            ))}
          </div>
        )
    }
  }

  return (
    <div>
      {/* Hero：主题色光斑 + 返回链接 + 类别徽章 + 标题 */}
      <section className="relative pt-28 pb-10 md:pt-32 md:pb-12 overflow-hidden border-b border-slate-100">
        <div className="absolute inset-0 -z-10">
          <div className={`absolute top-16 left-1/3 w-80 h-80 rounded-full blur-3xl ${theme.blobA}`} />
          <div className={`absolute bottom-0 right-1/4 w-96 h-96 rounded-full blur-3xl ${theme.blobB}`} />
        </div>
        <div className="max-w-[880px] mx-auto px-6">
          <OriginBackLink fallbackHref="/showcase" fallbackLabel={t.showcase.back} />

          <div className="mt-5 flex items-start gap-4">
            <div
              className={`w-12 h-12 shrink-0 rounded-xl flex items-center justify-center ${theme.tile}`}
            >
              <CategoryIcon size={24} />
            </div>
            <div className="flex-1 min-w-0 flex items-center gap-2 flex-wrap pt-2">
              <span
                className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md text-xs font-medium ${theme.badge}`}
              >
                <CategoryIcon size={12} />
                {t.showcase.categories[showcase.category]}
              </span>
              {showcase.kind &&
                t.showcase.categories[showcase.category] !== t.showcase.kinds[showcase.kind] && (
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium bg-slate-100 text-slate-700 ring-1 ring-slate-200">
                    {t.showcase.kinds[showcase.kind]}
                  </span>
                )}
              <span className="text-xs text-slate-500">{showcase.date}</span>
            </div>
          </div>

          <h1 className="mt-4 text-2xl md:text-3xl font-serif font-semibold text-slate-900 leading-snug">
            {pick(showcase.title, showcase.titleZh, lang)}
          </h1>
          <p className="mt-3 text-sm md:text-base text-slate-600 leading-relaxed">
            {pick(showcase.tagline, showcase.taglineZh, lang)}
          </p>

          {keywords.length > 0 && (
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                {t.showcase.keywords}
              </span>
              {keywords.map((keyword) => (
                <Badge key={keyword} variant="outline">
                  {keyword}
                </Badge>
              ))}
            </div>
          )}

          {directionTopics.length > 0 && (
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                {t.showcase.researchDirections}
              </span>
              {directionTopics.map((topic) => (
                <Link
                  key={topic.id}
                  href={`/research/${topic.id}`}
                  className={`inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium transition-colors ${theme.softBorder} ${theme.softBg} ${theme.text} ${theme.hover}`}
                >
                  {pick(topic.title, topic.titleZh, lang)}
                </Link>
              ))}
            </div>
          )}

          {visibleLinks.length > 0 && (
            <div className="mt-5 flex flex-wrap gap-3">{visibleLinks.map(renderLink)}</div>
          )}
        </div>
      </section>

      {/* Body：封面 + 各章节 */}
      <section className="section-container">
        {showcase.cover &&
          (showcase.cover.type === 'image' ? (
            <div className="mb-10">
              <ShowcaseImage media={showcase.cover} />
            </div>
          ) : (
            <div className="mb-10">
              <ShowcaseVideo media={showcase.cover} />
            </div>
          ))}

        {abstract && (
          <div className="mb-12">
            <h2 className="font-serif text-xl md:text-2xl font-semibold text-slate-900">
              {t.showcase.abstract}
            </h2>
            <div className={`mt-2 h-0.5 w-10 rounded-full ${theme.bar}`} />
            <p className="mt-5 text-slate-700 leading-relaxed">{abstract}</p>
          </div>
        )}

        {showcase.sections.map((section, i) => (
          <ScrollReveal key={i} delay={i * 0.05} className="mb-12">
            <h2 className="font-serif text-xl md:text-2xl font-semibold text-slate-900">
              {pick(section.title, section.titleZh, lang)}
            </h2>
            <div className={`mt-2 h-0.5 w-10 rounded-full ${theme.bar}`} />
            <div className="mt-5 space-y-5">
              {section.blocks.map((block, j) => renderBlock(block, j))}
            </div>
          </ScrollReveal>
        ))}

        {/* Footer back link */}
        <div className="mt-4 pt-6 border-t border-slate-100">
          <OriginBackLink variant="footer" fallbackHref="/showcase" fallbackLabel={t.showcase.back} />
        </div>
      </section>
    </div>
  )
}
