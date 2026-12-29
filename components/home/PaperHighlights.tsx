'use client'

import Image from 'next/image'
import Link from 'next/link'
import { publications, pubLevels } from '@/data/publications'
import { useLang } from '@/components/context/LanguageContext'
import { ui } from '@/data/i18n'
import { SectionTitle, LinkButton, Badge, LevelBadge, PdfBadge } from '@/components/ui'
import ScrollReveal from '@/components/layout/ScrollReveal'
import TiltCard from '@/components/ui/TiltCard'
import { ArrowRight, ExternalLink, Globe } from 'lucide-react'

// Flagship venues featured in the "Selected Papers" section, ordered newest-first.
const FLAGSHIP_VENUES = ['AAAI', 'ECCV', 'ICME', 'SIGGRAPH', 'SIGGRAPH Asia', 'ICCV']
// 额外指定展示的精选论文（非主会议白名单）。
const EXTRA_SELECTED_IDS = ['uav-tracking']

export default function PaperHighlights() {
  const { lang } = useLang()
  const t = ui(lang)
  // 展示数量 8 篇：7 篇主会议论文 + uav-tracking，宽桌面四列正好两行。
  const featured = publications
    .filter(
      (p) =>
        FLAGSHIP_VENUES.some((v) => p.venueShort.includes(v)) ||
        EXTRA_SELECTED_IDS.includes(p.id)
    )
    .sort((a, b) => b.year - a.year)
    .slice(0, 8)

  return (
    <section className="section-container section-compact max-w-6xl bg-surface-muted/50">
      <SectionTitle compact>{t.paperHighlights.title}</SectionTitle>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {featured.map((p, i) => (
          <ScrollReveal key={p.id} delay={(i % 4) * 0.06} className="h-full">
            <TiltCard className="h-full">
              <article className="card flex h-full flex-col overflow-hidden">
                {p.teaser && (
                  <div className="relative aspect-[4/3] shrink-0 border-b border-slate-100 bg-surface-muted">
                    <Image
                      src={p.teaser}
                      alt={p.title}
                      fill
                      sizes="(min-width: 1280px) 276px, (min-width: 640px) 50vw, 100vw"
                      className="object-contain"
                    />
                  </div>
                )}
                <div className="flex flex-1 flex-col p-4">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <Badge variant="accent">{p.venueShort}</Badge>
                    {pubLevels(p).map((lv) => (
                      <LevelBadge key={lv.label} kind={lv.kind} label={lv.label} />
                    ))}
                    <span className="ml-auto text-[11px] text-slate-400">{p.year}</span>
                  </div>

                  {/* 保留原有跳转优先级：项目主页、PDF、论文详情。 */}
                  {p.showcaseSlug ? (
                    <Link href={`/showcase/${p.showcaseSlug}`} className="mt-2.5 hover:text-accent transition-colors">
                      <h3 className="line-clamp-3 font-serif text-sm font-semibold leading-snug text-slate-900">
                        {p.title}
                        <Globe size={12} className="ml-1 inline-block align-[-2px] text-slate-400" aria-label="Project page" />
                      </h3>
                    </Link>
                  ) : p.pdf ? (
                    <a href={p.pdf} target="_blank" rel="noopener noreferrer" className="mt-2.5 hover:text-accent transition-colors">
                      <h3 className="line-clamp-3 font-serif text-sm font-semibold leading-snug text-slate-900">{p.title}</h3>
                    </a>
                  ) : (
                    <Link href={`/publications/${p.id}`} className="mt-2.5 hover:text-accent transition-colors">
                      <h3 className="line-clamp-3 font-serif text-sm font-semibold leading-snug text-slate-900">{p.title}</h3>
                    </Link>
                  )}
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-600">{p.authors.join(', ')}</p>

                  <div className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-2 pt-3">
                    {p.pdf && <PdfBadge href={p.pdf} />}
                    {p.showcaseSlug && (
                      <Link
                        href={`/showcase/${p.showcaseSlug}`}
                        className="inline-flex items-center gap-1 text-xs font-medium text-accent transition-colors hover:text-accent-light"
                      >
                        {t.showcase.viewProject}
                        <ArrowRight size={12} />
                      </Link>
                    )}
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
