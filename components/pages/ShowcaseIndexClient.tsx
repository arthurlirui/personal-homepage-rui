'use client'

import { useState } from 'react'
import { useLang } from '@/components/context/LanguageContext'
import { ui } from '@/data/i18n'
import { allShowcases, showcaseThemes } from '@/data/showcase'
import type { ShowcaseCategory } from '@/data/showcase'
import { SectionTitle } from '@/components/ui'
import OriginBackLink from '@/components/layout/OriginBackLink'
import ProjectShowcaseGrid from '@/components/research/ProjectShowcaseGrid'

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
    <section className="section-container max-w-6xl">
      <div className="mb-6">
        <OriginBackLink
          fallbackHref="/"
          fallbackLabel={lang === 'zh' ? '返回首页' : 'Back to Home'}
        />
      </div>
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

      {/* 与 Related Projects 共用紧凑卡片，新增 Showcase 后无需维护另一套列表 */}
      <ProjectShowcaseGrid items={items} className="mt-6 max-w-6xl mx-auto" />
    </section>
  )
}
