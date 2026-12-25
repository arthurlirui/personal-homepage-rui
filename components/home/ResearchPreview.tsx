'use client'

import { useEffect, useRef } from 'react'
import { researchAreas } from '@/data/research'
import { useLang, pick } from '@/components/context/LanguageContext'
import { ui } from '@/data/i18n'
import { SectionTitle, LinkButton, Badge } from '@/components/ui'
import ScrollReveal from '@/components/layout/ScrollReveal'
import { Box, Camera, Waves, Scan, Bot, Sparkles, Globe } from 'lucide-react'
import Link from 'next/link'
import type { ShowcaseMedia } from '@/data/showcase/types'

const iconMap = { box: Box, camera: Camera, waves: Waves, scan: Scan, bot: Bot, sparkles: Sparkles, globe: Globe }

// 卡片内研究 demo 小窗（通常 3 列并排，4 张时桌面端 4 列、移动端 2x2）：
// 视频进入视口才自动播放、离开即暂停，避免首页一次加载多路视频
// （与 ShowcaseMedia 的 MatrixVideoCell 同一套门控模式）。
// 素材为 research-tiles 压缩版（见 data/research.ts demos 字段注释）。
function DemoTile({ demo, lang }: { demo: ShowcaseMedia; lang: 'en' | 'zh' }) {
  const videoRef = useRef<HTMLVideoElement | null>(null)

  useEffect(() => {
    const el = videoRef.current
    if (!el) return
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            void el.play().catch(() => {})
          } else {
            el.pause()
          }
        }
      },
      { rootMargin: '80px' }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const label = pick(demo.caption, demo.captionZh, lang)
  const alt = pick(demo.alt, demo.altZh, lang) || label || ''

  return (
    <figure>
      <div className="aspect-[4/3] rounded-md overflow-hidden bg-slate-100 border border-slate-200/60">
        {demo.type === 'video' ? (
          <video
            ref={videoRef}
            src={demo.src}
            muted
            loop
            playsInline
            preload="none"
            aria-label={alt || undefined}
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
}

function DemoStrip({ demos, lang }: { demos: ShowcaseMedia[]; lang: 'en' | 'zh' }) {
  return (
    <div
      className={`mt-4 grid gap-2 ${
        demos.length === 4 ? 'grid-cols-2 sm:grid-cols-4' : 'grid-cols-3'
      }`}
    >
      {demos.map((demo, i) => (
        <DemoTile key={`${demo.src}-${i}`} demo={demo} lang={lang} />
      ))}
    </div>
  )
}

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
      <div className="mt-8">
        <LinkButton href="/research">{t.researchPreview.viewAll}</LinkButton>
      </div>
    </section>
  )
}
