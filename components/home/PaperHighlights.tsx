'use client'

import { publications, pubLevels } from '@/data/publications'
import { useLang } from '@/components/context/LanguageContext'
import { ui } from '@/data/i18n'
import { SectionTitle, LinkButton, Badge, LevelBadge, VenueMonogram, PdfBadge } from '@/components/ui'
import ScrollReveal from '@/components/layout/ScrollReveal'
import TiltCard from '@/components/ui/TiltCard'
import { ExternalLink, Globe } from 'lucide-react'
import Link from 'next/link'

// Flagship venues featured in the "Selected Papers" section, ordered newest-first.
// 展示数量 7 篇：恰好覆盖全部主会议论文（再往后是 CVPRW 2016 workshop 论文）。
const FLAGSHIP_VENUES = ['AAAI', 'ECCV', 'ICME', 'SIGGRAPH', 'SIGGRAPH Asia', 'ICCV']

export default function PaperHighlights() {
  const { lang } = useLang()
  const t = ui(lang)
  const featured = publications
    .filter((p) => FLAGSHIP_VENUES.some((v) => p.venueShort.includes(v)))
    .sort((a, b) => b.year - a.year)
    .slice(0, 7)

  return (
    <section className="section-container section-compact bg-surface-muted/50">
      <SectionTitle compact>{t.paperHighlights.title}</SectionTitle>
      <div className="space-y-4">
        {featured.map((p, i) => (
          <ScrollReveal key={p.id} delay={i * 0.06}>
            <TiltCard>
            <article className="card overflow-hidden">
              <div className="flex flex-col sm:flex-row">
                {/* Teaser thumbnail */}
                {p.teaser && (
                  <div className="sm:w-48 shrink-0 bg-surface-muted border-b sm:border-b-0 sm:border-r border-slate-100">
                    <img
                      src={p.teaser}
                      alt={p.title}
                      className="w-full h-40 sm:h-full object-contain"
                    />
                  </div>
                )}
                <div className="flex-1 p-5">
                  <div className="flex items-start gap-3">
                    {!p.teaser && (
                      <span className="mt-0.5">
                        <VenueMonogram venueShort={p.venueShort} />
                      </span>
                    )}
                    <div className="flex-1 min-w-0">
                      {/* 标题：有项目主页时进入演示页，有 PDF 时直接打开全文（新标签页），否则进入详情页 */}
                      {p.showcaseSlug ? (
                        <Link href={`/showcase/${p.showcaseSlug}`} className="hover:text-accent transition-colors">
                          <h3 className="font-serif font-semibold text-slate-900 leading-snug">
                            {p.title}
                            <Globe size={13} className="inline-block ml-1 align-[-2px] text-slate-400" aria-label="Project page" />
                          </h3>
                        </Link>
                      ) : p.pdf ? (
                        <a href={p.pdf} target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">
                          <h3 className="font-serif font-semibold text-slate-900 leading-snug">{p.title}</h3>
                        </a>
                      ) : (
                        <Link href={`/publications/${p.id}`} className="hover:text-accent transition-colors">
                          <h3 className="font-serif font-semibold text-slate-900 leading-snug">{p.title}</h3>
                        </Link>
                      )}
                      <p className="mt-1 text-sm text-slate-600">{p.authors.join(', ')}</p>
                      <div className="mt-2 flex flex-wrap items-center gap-2">
                        {p.pdf && <PdfBadge href={p.pdf} />}
                        <Badge variant="accent">{p.venueShort}</Badge>
                        {pubLevels(p).map((lv) => (
                          <LevelBadge key={lv.label} kind={lv.kind} label={lv.label} />
                        ))}
                        <span className="text-xs text-slate-400">{p.year}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </article>
            </TiltCard>
          </ScrollReveal>
        ))}
      </div>
      <div className="mt-8 flex items-center gap-6">
        <LinkButton href="/publications">{t.paperHighlights.viewAll}</LinkButton>
        <a
          href="https://scholar.google.com/citations?user=P6gAcSsAAAAJ&hl=zh-CN"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-accent transition-colors"
        >
          Google Scholar <ExternalLink size={12} />
        </a>
      </div>
    </section>
  )
}
