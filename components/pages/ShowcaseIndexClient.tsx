'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useLang, pick } from '@/components/context/LanguageContext'
import { ui } from '@/data/i18n'
import { allShowcases, showcaseThemes } from '@/data/showcase'
import type { ShowcaseCategory } from '@/data/showcase'
import { SectionTitle } from '@/components/ui'
import ScrollReveal from '@/components/layout/ScrollReveal'
import { ArrowRight, Cog, Code2, BookOpen, Play } from 'lucide-react'
import type { Showcase } from '@/data/showcase'

// 类别图标：列表卡片与筛选 tab 共用
const categoryIcons: Record<ShowcaseCategory, typeof Cog> = {
  engineering: Cog,
  opensource: Code2,
  paper: BookOpen,
}

// 列表卡片封面：图片直接展示，视频显示带播放符号的主题色占位块
function CoverThumb({ showcase }: { showcase: Showcase }) {
  const theme = showcaseThemes[showcase.category]
  if (showcase.cover?.type === 'image') {
    const isSvg = showcase.cover.src.endsWith('.svg')
    return (
      <div className="h-40 rounded-lg overflow-hidden border border-slate-100 bg-surface-muted">
        <img
          src={showcase.cover.src}
          alt={showcase.title}
          className={`w-full h-full ${isSvg ? 'object-contain bg-white' : 'object-cover'} transition-transform duration-300 group-hover:scale-[1.03]`}
          loading="lazy"
        />
      </div>
    )
  }
  if (showcase.cover?.type === 'video') {
    return (
      <div
        className={`h-40 rounded-lg border ${theme.softBorder} ${theme.softBg} flex items-center justify-center`}
      >
        <span
          className={`inline-flex items-center gap-2 text-sm font-medium ${theme.text} px-3 py-1.5 rounded-full bg-white/70`}
        >
          <Play size={14} />
          Video
        </span>
      </div>
    )
  }
  return null
}

export default function ShowcaseIndexClient() {
  const { lang } = useLang()
  const t = ui(lang)
  const [filter, setFilter] = useState<'all' | ShowcaseCategory>('all')

  const categoryLabel = (c: ShowcaseCategory) => t.showcase.categories[c]
  const items = filter === 'all' ? allShowcases : allShowcases.filter((s) => s.category === filter)

  const filters: { key: 'all' | ShowcaseCategory; label: string }[] = [
    { key: 'all', label: t.showcase.filterAll },
    { key: 'engineering', label: categoryLabel('engineering') },
    { key: 'opensource', label: categoryLabel('opensource') },
    { key: 'paper', label: categoryLabel('paper') },
  ]

  return (
    <section className="section-container">
      <SectionTitle subtitle={t.showcase.indexSubtitle(allShowcases.length)}>
        {t.showcase.indexTitle}
      </SectionTitle>

      {/* 类别筛选 */}
      <div className="mb-8 flex flex-wrap gap-2">
        {filters.map((f) => {
          const active = filter === f.key
          const theme = f.key === 'all' ? null : showcaseThemes[f.key]
          return (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                active
                  ? theme
                    ? theme.badge
                    : 'bg-accent-subtle text-accent ring-1 ring-accent-subtle'
                  : 'bg-surface-muted text-slate-600 hover:bg-slate-200/70'
              }`}
            >
              {theme && <span className={`w-1.5 h-1.5 rounded-full ${theme.dot}`} />}
              {f.label}
            </button>
          )
        })}
      </div>

      {/* 卡片网格 */}
      <div className="grid gap-6 md:grid-cols-2">
        {items.map((s, i) => {
          const theme = showcaseThemes[s.category]
          const Icon = categoryIcons[s.category]
          const keywords = s.keywords && s.keywords.length > 0 ? s.keywords : s.tags ?? []
          return (
            <ScrollReveal key={s.id} delay={i * 0.06}>
              <Link href={`/showcase/${s.id}`} className="card p-6 block group">
                <CoverThumb showcase={s} />
                <div className="mt-4 flex items-center gap-2 flex-wrap">
                  <span
                    className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md text-xs font-medium ${theme.badge}`}
                  >
                    <Icon size={12} />
                    {categoryLabel(s.category)}
                  </span>
                  {s.kind && categoryLabel(s.category) !== t.showcase.kinds[s.kind] && (
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium bg-slate-100 text-slate-700 ring-1 ring-slate-200">
                      {t.showcase.kinds[s.kind]}
                    </span>
                  )}
                  <span className="text-xs text-slate-500">{s.date}</span>
                </div>
                <h3 className="mt-2.5 font-serif text-lg font-bold text-slate-900 group-hover:text-accent transition-colors">
                  {pick(s.title, s.titleZh, lang)}
                </h3>
                <p className="mt-1.5 text-sm text-slate-600 leading-relaxed line-clamp-3">
                  {pick(s.tagline, s.taglineZh, lang)}
                </p>
                {keywords.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {keywords.slice(0, 4).map((keyword) => (
                      <span
                        key={keyword}
                        className="px-2 py-0.5 rounded-md text-[11px] font-medium bg-surface-muted text-slate-600"
                      >
                        {keyword}
                      </span>
                    ))}
                  </div>
                )}
                <span
                  className={`mt-4 inline-flex items-center gap-1 text-sm font-medium ${theme.text} ${theme.hover} transition-colors`}
                >
                  {t.showcase.viewProject}
                  <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            </ScrollReveal>
          )
        })}
      </div>
    </section>
  )
}
