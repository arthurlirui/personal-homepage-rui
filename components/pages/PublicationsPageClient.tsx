'use client'

import { publications, publicationStats, pubLevels } from '@/data/publications'
import { useLang } from '@/components/context/LanguageContext'
import { ui } from '@/data/i18n'
import { SectionTitle, Badge, LevelBadge, VenueMonogram, PdfBadge } from '@/components/ui'
import ScrollReveal from '@/components/layout/ScrollReveal'
import { ExternalLink, Code2, Database, Globe } from 'lucide-react'
import Link from 'next/link'

export default function PublicationsPageClient() {
  const { lang } = useLang()
  const t = ui(lang)
  const sorted = [...publications].sort((a, b) => b.year - a.year)
  const years = [...new Set(sorted.map((p) => p.year))].sort((a, b) => b - a)

  const typeLabel: Record<string, string> = {
    journal: t.publicationsPage.typeJournal,
    conference: t.publicationsPage.typeConference,
    preprint: t.publicationsPage.typePreprint,
  }

  const stats = [
    { label: t.publicationsPage.statTotal, value: publicationStats.total },
    { label: t.publicationsPage.statJournal, value: publicationStats.byType.journal },
    { label: t.publicationsPage.statConference, value: publicationStats.byType.conference },
    { label: t.publicationsPage.statCcfA, value: publicationStats.byLevel.ccfA },
  ]

  return (
    <div className="section-container">
      {/* 论文计数副标题（暂时隐藏，需要时取消注释即可恢复）：
          subtitle={t.publicationsPage.subtitle(publicationStats.total, publicationStats.byType.journal, publicationStats.byType.conference, publicationStats.byType.preprint)} */}
      <SectionTitle>
        {t.publicationsPage.title}
      </SectionTitle>

      {/* 论文计数模块（暂时隐藏，需要时取消注释即可恢复）
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-10">
        {stats.map((s) => (
          <div key={s.label} className="card p-4 text-center">
            <p className="text-2xl font-serif font-bold text-accent">{s.value}</p>
            <p className="text-xs text-slate-500 mt-1">{s.label}</p>
          </div>
        ))}
      </div>
      */}

      <div className="space-y-8">
        {years.map((year) => (
          <div key={year}>
            <h3 className="font-serif text-lg font-semibold text-slate-900 mb-4 flex items-center gap-3">
              {year}
              <span className="h-px flex-1 bg-slate-200" />
              {/* 年份论文计数（暂时隐藏，需要时取消注释即可恢复）
              <span className="text-sm text-slate-400 font-sans font-normal">
                {t.publicationsPage.papers(sorted.filter((p) => p.year === year).length)}
              </span>
              */}
            </h3>
            <div className="space-y-4">
              {sorted
                .filter((p) => p.year === year)
                .map((p, i) => (
                  <ScrollReveal key={p.id} delay={i * 0.05}>
                    <article className="card overflow-hidden">
                      <div className="flex flex-col sm:flex-row">
                        {/* Teaser image */}
                        {p.teaser && (
                          <div className="sm:w-64 shrink-0 bg-surface-muted border-b sm:border-b-0 sm:border-r border-slate-100">
                            <img
                              src={p.teaser}
                              alt={p.title}
                              className="w-full h-48 sm:h-full object-contain"
                            />
                          </div>
                        )}
                        <div className="flex-1 p-5">
                          <div className="flex items-start gap-3">
                            <span className="mt-0.5">
                              <VenueMonogram venueShort={p.venueShort} />
                            </span>
                            <div className="flex-1 min-w-0">
                              {/* 标题：有项目主页时进入演示页，有 PDF 时直接打开全文（新标签页），否则进入详情页 */}
                              {p.showcaseSlug ? (
                                <Link href={`/showcase/${p.showcaseSlug}`} className="hover:text-accent transition-colors">
                                  <h4 className="font-serif font-semibold text-slate-900 leading-snug">
                                    {p.title}
                                    <Globe size={13} className="inline-block ml-1 align-[-2px] text-slate-400" aria-label="Project page" />
                                  </h4>
                                </Link>
                              ) : p.pdf ? (
                                <a href={p.pdf} target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">
                                  <h4 className="font-serif font-semibold text-slate-900 leading-snug">{p.title}</h4>
                                </a>
                              ) : (
                                <Link href={`/publications/${p.id}`} className="hover:text-accent transition-colors">
                                  <h4 className="font-serif font-semibold text-slate-900 leading-snug">{p.title}</h4>
                                </Link>
                              )}
                              <p className="mt-1 text-sm text-slate-600">{p.authors.join(', ')}</p>
                              <div className="mt-2 flex flex-wrap items-center gap-2">
                                {p.pdf && <PdfBadge href={p.pdf} />}
                                <Badge variant="accent">{p.venueShort}</Badge>
                                <Badge variant="default">{typeLabel[p.type]}</Badge>
                                {pubLevels(p).map((lv) => (
                                  <LevelBadge key={lv.label} kind={lv.kind} label={lv.label} />
                                ))}
                                {p.featured && <Badge variant="outline">{t.publicationsPage.featured}</Badge>}
                              </div>
                              {p.abstract && (
                                <p className="mt-3 text-sm text-slate-600 leading-relaxed line-clamp-3">{p.abstract}</p>
                              )}
                              <div className="mt-3 flex items-center gap-4">
                                {p.doi && (
                                  <a href={p.doi} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs text-accent hover:text-accent-light">
                                    DOI <ExternalLink size={11} />
                                  </a>
                                )}
                                {p.code && (
                                  <a href={p.code} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs text-accent hover:text-accent-light">
                                    <Code2 size={11} /> {t.publicationsPage.code}
                                  </a>
                                )}
                                {p.dataset && (
                                  <a href={p.dataset} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs text-accent hover:text-accent-light">
                                    <Database size={11} /> {t.publicationsPage.dataset}
                                  </a>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </article>
                  </ScrollReveal>
                ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-10">
        <a
          href="https://scholar.google.com/citations?user=P6gAcSsAAAAJ&hl=zh-CN"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:text-accent-light transition-colors group"
        >
          {t.publicationsPage.viewScholar}
          <span className="transition-transform group-hover:translate-x-0.5">→</span>
        </a>
      </div>
    </div>
  )
}
