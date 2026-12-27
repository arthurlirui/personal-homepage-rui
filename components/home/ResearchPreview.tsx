'use client'

import { researchAreas } from '@/data/research'
import { useLang, pick } from '@/components/context/LanguageContext'
import { ui } from '@/data/i18n'
import { SectionTitle, LinkButton, Badge } from '@/components/ui'
import ScrollReveal from '@/components/layout/ScrollReveal'
import { DemoStrip } from '@/components/research/DemoStrip'
import { Box, Camera, Waves, Scan, Bot, Sparkles, Globe } from 'lucide-react'
import Link from 'next/link'

const iconMap = { box: Box, camera: Camera, waves: Waves, scan: Scan, bot: Bot, sparkles: Sparkles, globe: Globe }

export default function ResearchPreview() {
  const { lang } = useLang()
  const t = ui(lang)

  // 研究方向矩阵：放宽到 1152px，卡片更宽、演示小窗更大（覆盖 880px 默认容器）
  return (
    <section className="section-container section-compact max-w-6xl">
      <SectionTitle compact>{t.researchPreview.title}</SectionTitle>
      {/* 2x2 研究方向矩阵 */}
      <div className="grid sm:grid-cols-2 gap-6">
        {researchAreas.map((area, i) => {
          const Icon = iconMap[area.icon] ?? Box
          const title = pick(area.title, area.titleZh, lang)
          const summary = pick(area.summary, area.summaryZh, lang)
          return (
            <ScrollReveal key={area.id} delay={i * 0.1}>
              <Link href={`/research/${area.id}`} className="card p-6 block h-full">
                <div className="w-10 h-10 rounded-lg bg-accent-subtle text-accent flex items-center justify-center mb-4">
                  <Icon size={20} />
                </div>
                <h3 className="font-serif font-semibold text-slate-900 text-lg">{title}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{summary}</p>
                <DemoStrip demos={area.demos} lang={lang} />
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {area.keywords.slice(0, 3).map((k) => (
                    <Badge key={k} variant="accent">
                      {k}
                    </Badge>
                  ))}
                </div>
              </Link>
            </ScrollReveal>
          )
        })}
      </div>
      <div className="mt-8 flex flex-wrap items-center gap-3">
        <LinkButton href="/research">{t.researchPreview.viewAll}</LinkButton>
        <LinkButton href="/showcase">{t.showcase.indexTitle}</LinkButton>
      </div>
    </section>
  )
}
