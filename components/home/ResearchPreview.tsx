'use client'

import { researchAreas } from '@/data/research'
import { useLang, pick } from '@/components/context/LanguageContext'
import { ui } from '@/data/i18n'
import { SectionTitle, LinkButton, Badge } from '@/components/ui'
import ScrollReveal from '@/components/layout/ScrollReveal'
import { Box, Camera, Waves, Scan, Bot, Sparkles, Globe } from 'lucide-react'
import Link from 'next/link'
import type { ShowcaseMedia } from '@/data/showcase/types'

const iconMap = { box: Box, camera: Camera, waves: Waves, scan: Scan, bot: Bot, sparkles: Sparkles, globe: Globe }

// 卡片内 3 列并排研究 demo 小窗：视频静音循环自动播放，图片懒加载。
// 素材为 research-tiles 压缩版（见 data/research.ts demos 字段注释）。
function DemoStrip({ demos, lang }: { demos: ShowcaseMedia[]; lang: 'en' | 'zh' }) {
  return (
    <div className="mt-4 grid grid-cols-3 gap-2">
      {demos.map((demo, i) => {
        const label = pick(demo.caption, demo.captionZh, lang)
        const alt = pick(demo.alt, demo.altZh, lang) || label || ''
        return (
          <figure key={i}>
            <div className="aspect-[4/3] rounded-md overflow-hidden bg-slate-100 border border-slate-200/60">
              {demo.type === 'video' ? (
                <video
                  src={demo.src}
                  muted
                  loop
                  autoPlay
                  playsInline
                  preload="metadata"
                  className="w-full h-full object-cover"
                />
              ) : (
                <img src={demo.src} alt={alt} loading="lazy" className="w-full h-full object-cover" />
              )}
            </div>
            {label && (
              <figcaption className="mt-1 text-[11px] leading-tight text-slate-500 text-center truncate">
                {label}
              </figcaption>
            )}
          </figure>
        )
      })}
    </div>
  )
}

export default function ResearchPreview() {
  const { lang } = useLang()
  const t = ui(lang)

  return (
    <section className="section-container section-compact">
      <SectionTitle compact>{t.researchPreview.title}</SectionTitle>
      {/* 研究方向卡片：首个专题（合并后的主方向）通栏置顶，其余两卡一行并排 */}
      <div className="grid sm:grid-cols-2 gap-5">
        {researchAreas.map((area, i) => {
          const Icon = iconMap[area.icon] ?? Box
          const title = pick(area.title, area.titleZh, lang)
          const summary = pick(area.summary, area.summaryZh, lang)
          return (
            <ScrollReveal key={area.id} delay={i * 0.1} className={i === 0 ? 'sm:col-span-2' : undefined}>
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
      <div className="mt-8">
        <LinkButton href="/research">{t.researchPreview.viewAll}</LinkButton>
      </div>
    </section>
  )
}
