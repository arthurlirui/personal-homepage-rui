'use client'

import Link from 'next/link'
import { researchAreas } from '@/data/research'
import { publications } from '@/data/publications'
import { useLang, pick } from '@/components/context/LanguageContext'
import { ui } from '@/data/i18n'
import { SectionTitle, Badge } from '@/components/ui'
import ScrollReveal from '@/components/layout/ScrollReveal'
import { DemoStrip } from '@/components/research/DemoStrip'
import { Box, Camera, Waves, Scan, Bot, ArrowRight, Globe } from 'lucide-react'

const iconMap = { box: Box, camera: Camera, waves: Waves, scan: Scan, bot: Bot, sparkles: Box, globe: Globe }

export default function ResearchPageClient() {
  const { lang } = useLang()
  const t = ui(lang)

  // 与首页研究方向矩阵一致：放宽到 1152px，卡片更宽、内容展示更充分
  return (
    <div className="section-container max-w-6xl">
      <SectionTitle subtitle={t.researchPage.subtitle}>{t.researchPage.title}</SectionTitle>

      <div className="grid md:grid-cols-2 gap-6">
        {researchAreas.map((area, i) => {
          const Icon = iconMap[area.icon] ?? Box
          const pubs = publications.filter((p) => area.relatedPubIds.includes(p.id))
          const title = pick(area.title, area.titleZh, lang)
          const summary = pick(area.summary, area.summaryZh, lang)
          return (
            <ScrollReveal key={area.id} delay={i * 0.08}>
              <div className="card p-6 flex flex-col h-full group">
                <Link href={`/research/${area.id}`} className="flex flex-col flex-1">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 shrink-0 rounded-xl bg-accent-subtle text-accent flex items-center justify-center">
                      <Icon size={24} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-serif text-xl font-bold text-slate-900 group-hover:text-accent transition-colors">
                        {title}
                      </h3>
                      {/* 中文模式下显示英文原题作为副标题；英文模式不显示中文 */}
                      {lang === 'zh' && (
                        <p className="text-sm text-accent font-medium mt-0.5">{area.title}</p>
                      )}
                    </div>
                  </div>

                  <p className="mt-3 text-sm text-slate-600 leading-relaxed">{summary}</p>

                  {/* 与首页 Research Directions 卡片一致的演示小窗 */}
                  <DemoStrip demos={area.demos} lang={lang} />

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {area.keywords.slice(0, 4).map((k) => (
                      <Badge key={k} variant="accent">
                        {k}
                      </Badge>
                    ))}
                  </div>
                </Link>

                <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                  {/* 专题延伸页面入口（如 World Simulation 的方向愿景） */}
                  {area.subPages && area.subPages.length > 0 && (
                    <div className="flex flex-wrap gap-x-4 gap-y-1">
                      {area.subPages.map((sub) => (
                        <Link
                          key={sub.href}
                          href={sub.href}
                          className="inline-flex items-center gap-1 text-sm font-medium text-slate-600 hover:text-accent transition-colors"
                        >
                          {pick(sub.shortLabel, sub.shortLabelZh, lang)}
                          <ArrowRight size={13} />
                        </Link>
                      ))}
                    </div>
                  )}
                  {/* 论文计数模块（暂时隐藏，需要时取消注释即可恢复）
                  <span className="text-sm text-slate-500">{t.researchTopic.papersLabel(pubs.length)}</span>
                  */}
                  <Link
                    href={`/research/${area.id}`}
                    className="inline-flex items-center gap-1 text-sm font-medium text-accent ml-auto"
                  >
                    {t.researchPage.exploreTopic}
                    <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </div>
            </ScrollReveal>
          )
        })}
      </div>

      <div className="mt-10 flex gap-6">
        <Link
          href="/publications"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:text-accent-light transition-colors"
        >
          {t.researchPage.viewAllPubs}
        </Link>
        <Link
          href="/projects"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:text-accent-light transition-colors"
        >
          {t.researchPage.viewAllProjects}
        </Link>
      </div>
    </div>
  )
}
