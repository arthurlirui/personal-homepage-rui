'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { useLang, pick, type Lang } from '@/components/context/LanguageContext'
import { ui } from '@/data/i18n'
import ScrollReveal from '@/components/layout/ScrollReveal'
import PlantModelMatrix from '@/components/research/PlantModelMatrix'
import type { ShowcaseMedia } from '@/data/showcase/types'
import type { WorldSimulationVision, VisionIconKey } from '@/data/worldSimulationVision'
import {
  ArrowRight,
  Brain,
  Building2,
  ExternalLink,
  Eye,
  Globe,
  HeartPulse,
  Home,
  Layers,
  MoveRight,
  Radar,
  ShieldCheck,
  Trees,
  Users,
  Workflow,
} from 'lucide-react'

const iconMap = {
  globe: Globe,
  layers: Layers,
  society: Users,
  brain: Brain,
  buildings: Building2,
  home: Home,
  trees: Trees,
  heart: HeartPulse,
  eye: Eye,
  radar: Radar,
  workflow: Workflow,
  shield: ShieldCheck,
} satisfies Record<VisionIconKey, unknown>

// World Simulation 方向愿景内容块 — 直接内嵌在 /research/world-simulation 专题页，
// 包含愿景三支柱、闭环流程、四个子方向索引与详细板块、AI 社会管理体系。
export default function WorldSimulationVisionContent({
  vision,
}: {
  vision: WorldSimulationVision
}) {
  const { lang } = useLang()
  const t = ui(lang)
  const gov = vision.governance

  return (
    <div>
      {/* 方向愿景：三维世界结构 → 城市社会运转 → AI 社会管理体系 */}
      <ScrollReveal>
        <h2 className="text-xl md:text-2xl font-serif font-semibold text-slate-900">
          {t.researchVision.visionTitle}
        </h2>
        <div className="mt-2.5 h-0.5 w-12 bg-accent rounded-full" />
      </ScrollReveal>

      <div className="mt-6 grid md:grid-cols-3 gap-4">
        {vision.pillars.map((pillar, i) => {
          const Icon = iconMap[pillar.icon]
          return (
            <ScrollReveal key={pillar.title} delay={i * 0.08}>
              <article className="card p-5 h-full">
                <span className="w-10 h-10 rounded-lg bg-accent-subtle text-accent flex items-center justify-center">
                  <Icon size={19} />
                </span>
                <h3 className="mt-4 font-serif font-semibold text-slate-900">
                  {pick(pillar.title, pillar.titleZh, lang)}
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  {pick(pillar.text, pillar.textZh, lang)}
                </p>
              </article>
            </ScrollReveal>
          )
        })}
      </div>

      {/* 闭环流程条 */}
      <ScrollReveal delay={0.1}>
        <div className="mt-5 card p-4 md:p-5 bg-slate-50/70">
          <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-3">
            {vision.flow.map((step, i) => (
              <div key={step.label} className="flex items-center gap-2 md:gap-3 flex-1 min-w-0">
                <span className="inline-flex flex-1 items-center gap-2 rounded-lg bg-white border border-slate-200/80 px-3 py-2 text-xs md:text-sm font-medium text-slate-700">
                  <span className="w-5 h-5 shrink-0 rounded-full bg-accent-subtle text-accent text-[10px] font-bold flex items-center justify-center">
                    {i + 1}
                  </span>
                  <span className="truncate">{pick(step.label, step.labelZh, lang)}</span>
                </span>
                {i < vision.flow.length - 1 && (
                  <MoveRight size={14} className="shrink-0 text-slate-300 hidden md:block" />
                )}
              </div>
            ))}
          </div>
        </div>
      </ScrollReveal>

      {/* 四个子方向索引 */}
      <div className="mt-14 pt-12 border-t border-slate-100">
        <ScrollReveal>
          <h2 className="text-xl md:text-2xl font-serif font-semibold text-slate-900">
            {t.researchVision.subDirectionsTitle}
          </h2>
          <p className="mt-1.5 text-sm text-slate-500">{t.researchVision.subDirectionsSubtitle}</p>
          <div className="mt-2.5 h-0.5 w-12 bg-accent rounded-full" />
        </ScrollReveal>

        <div className="mt-6 grid sm:grid-cols-2 gap-5">
          {vision.subDirections.map((sd, i) => {
            const Icon = iconMap[sd.icon]
            return (
              <ScrollReveal key={sd.id} delay={i * 0.06} className="h-full">
                <a href={`#${sd.id}`} className="card overflow-hidden flex flex-col h-full group">
                  {/* 子方向视觉头图 */}
                  <div className="relative h-44 bg-slate-100 overflow-hidden">
                    <SubDirectionThumb media={sd.media} lang={lang} />
                    <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-md bg-white/90 backdrop-blur px-2 py-1 text-[11px] font-bold text-accent shadow-sm">
                      <Icon size={13} />
                      {sd.index}
                    </span>
                  </div>

                  <div className="p-5 flex flex-col flex-1">
                    <h3 className="font-serif text-lg font-semibold text-slate-900 group-hover:text-accent transition-colors leading-snug">
                      {pick(sd.title, sd.titleZh, lang)}
                    </h3>
                    {lang === 'zh' && (
                      <p className="mt-0.5 text-xs text-accent font-medium">{sd.title}</p>
                    )}
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                      {pick(sd.tagline, sd.taglineZh, lang)}
                    </p>

                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {sd.focus.slice(0, 3).map((f) => (
                        <span
                          key={f.title}
                          className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] text-slate-600"
                        >
                          {pick(f.title, f.titleZh, lang)}
                        </span>
                      ))}
                    </div>

                    <span className="mt-auto pt-4 flex items-center justify-between text-xs font-medium text-accent">
                      {t.researchVision.detailsLink}
                      <ArrowRight
                        size={14}
                        className="transition-transform group-hover:translate-x-0.5"
                      />
                    </span>
                  </div>
                </a>
              </ScrollReveal>
            )
          })}
        </div>
      </div>

      {/* 子方向详细介绍板块 */}
      {vision.subDirections.map((sd) => {
        const Icon = iconMap[sd.icon]
        return (
          <article
            key={sd.id}
            id={sd.id}
            className="mt-14 pt-12 border-t border-slate-100 scroll-mt-24"
          >
            <ScrollReveal>
              <div className="flex items-start gap-4">
                <span className="mt-0.5 w-11 h-11 shrink-0 rounded-xl bg-accent-subtle text-accent flex items-center justify-center">
                  <Icon size={21} />
                </span>
                <div className="flex-1 min-w-0">
                  <span className="text-[11px] font-bold tracking-wider text-accent/70">
                    {sd.index}
                  </span>
                  <h2 className="font-serif text-xl md:text-2xl font-semibold text-slate-900 leading-snug">
                    {pick(sd.title, sd.titleZh, lang)}
                  </h2>
                  {lang === 'zh' && (
                    <p className="mt-1 text-sm text-accent font-medium">{sd.title}</p>
                  )}
                  <p className="mt-2 text-sm md:text-[15px] text-slate-600 leading-relaxed">
                    {pick(sd.tagline, sd.taglineZh, lang)}
                  </p>
                </div>
              </div>

              <div className="mt-6 grid md:grid-cols-[1.08fr_0.92fr] gap-7 items-start">
                <div>
                  <p className="text-slate-600 leading-relaxed">
                    {pick(sd.overview, sd.overviewZh, lang)}
                  </p>

                  <h3 className="mt-6 text-xs font-semibold uppercase tracking-wider text-slate-400">
                    {t.researchVision.focusLabel}
                  </h3>
                  <div className="mt-3 grid sm:grid-cols-2 gap-3">
                    {sd.focus.map((f) => (
                      <div key={f.title} className="rounded-lg border border-slate-100 bg-white p-3.5">
                        <div className="flex items-start gap-2">
                          <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-slate-800">
                              {pick(f.title, f.titleZh, lang)}
                            </p>
                            <p className="mt-1 text-xs text-slate-500 leading-relaxed">
                              {pick(f.text, f.textZh, lang)}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {sd.links.length > 0 && (
                    <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
                      <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                        {t.researchVision.relatedLabel}
                      </span>
                      {sd.links.map((link) =>
                        link.external ? (
                          <a
                            key={link.href}
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-sm font-medium text-accent hover:text-accent-light transition-colors"
                          >
                            {pick(link.label, link.labelZh, lang)}
                            <ExternalLink size={12} />
                          </a>
                        ) : (
                          <Link
                            key={link.href}
                            href={link.href}
                            className="inline-flex items-center gap-1 text-sm font-medium text-accent hover:text-accent-light transition-colors group/link"
                          >
                            {pick(link.label, link.labelZh, lang)}
                            <ArrowRight
                              size={13}
                              className="transition-transform group-hover/link:translate-x-0.5"
                            />
                          </Link>
                        )
                      )}
                    </div>
                  )}
                </div>

                <VisionMediaCard media={sd.media} lang={lang} />
              </div>

              {sd.id === 'plants-animals' && <PlantModelMatrix />}
            </ScrollReveal>
          </article>
        )
      })}

      {/* 基于 AI 的社会管理体系 */}
      <section
        id="ai-social-management"
        className="mt-14 pt-12 border-t border-slate-100 scroll-mt-24"
      >
        <ScrollReveal>
          <div className="flex items-start gap-4">
            <span className="mt-0.5 w-11 h-11 shrink-0 rounded-xl bg-accent text-white flex items-center justify-center">
              <Brain size={21} />
            </span>
            <div className="flex-1 min-w-0">
              <h2 className="font-serif text-xl md:text-2xl font-semibold text-slate-900 leading-snug">
                {pick(gov.title, gov.titleZh, lang)}
              </h2>
              {lang === 'zh' && (
                <p className="mt-1 text-sm text-accent font-medium">{gov.title}</p>
              )}
              <p className="mt-2 text-sm md:text-[15px] text-slate-600 leading-relaxed">
                {pick(gov.tagline, gov.taglineZh, lang)}
              </p>
            </div>
          </div>

          <p className="mt-5 text-slate-600 leading-relaxed">
            {pick(gov.intro, gov.introZh, lang)}
          </p>

          <div className="mt-6 grid sm:grid-cols-2 gap-4">
            {gov.pillars.map((pillar, i) => {
              const Icon = iconMap[pillar.icon]
              return (
                <div key={pillar.title} className="card p-5">
                  <div className="flex items-center gap-3">
                    <span className="w-9 h-9 shrink-0 rounded-lg bg-accent-subtle text-accent flex items-center justify-center">
                      <Icon size={17} />
                    </span>
                    <h3 className="font-serif font-semibold text-slate-900 leading-snug">
                      {pick(pillar.title, pillar.titleZh, lang)}
                    </h3>
                  </div>
                  <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                    {pick(pillar.text, pillar.textZh, lang)}
                  </p>
                  <span className="mt-3 block text-[11px] font-semibold tracking-wider text-slate-300">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>
              )
            })}
          </div>

          <div className="mt-6 rounded-xl bg-accent-subtle/60 border border-accent/15 p-5">
            <p className="text-sm text-slate-700 leading-relaxed">
              {pick(gov.note, gov.noteZh, lang)}
            </p>
          </div>
        </ScrollReveal>
      </section>
    </div>
  )
}

// 视频进入视口自动播放，离开即暂停（与 research tile 同一套门控）
function useAutoplayVideo() {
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

  return videoRef
}

// 子方向索引卡片缩略图：square 媒体居中裁成方形显示，避免内嵌黑边
function SubDirectionThumb({ media, lang }: { media: ShowcaseMedia; lang: Lang }) {
  const videoRef = useAutoplayVideo()
  const caption = pick(media.caption ?? '', media.captionZh ?? '', lang)
  const alt = pick(media.alt ?? '', media.altZh ?? '', lang) || caption

  const body =
    media.type === 'video' ? (
      <video
        ref={videoRef}
        src={media.src}
        poster={media.poster}
        muted
        loop
        playsInline
        preload="none"
        aria-label={alt || undefined}
        className="w-full h-full object-cover"
      />
    ) : (
      <img src={media.src} alt={alt} loading="lazy" className="w-full h-full object-cover" />
    )

  if (media.ratio === 'square') {
    return <div className="h-full aspect-square mx-auto">{body}</div>
  }
  return body
}

// 子方向详细介绍配图
function VisionMediaCard({ media, lang }: { media: ShowcaseMedia; lang: Lang }) {
  const videoRef = useAutoplayVideo()
  const caption = pick(media.caption ?? '', media.captionZh ?? '', lang)
  const alt = pick(media.alt ?? '', media.altZh ?? '', lang) || caption
  const ratioClass = media.ratio === 'square' ? 'aspect-square' : 'aspect-[4/3]'

  return (
    <figure>
      <div
        className={`${ratioClass} rounded-xl overflow-hidden bg-slate-100 border border-slate-200/70 shadow-sm`}
      >
        {media.type === 'video' ? (
          <video
            ref={videoRef}
            src={media.src}
            poster={media.poster}
            muted
            loop
            playsInline
            preload="metadata"
            aria-label={alt || undefined}
            className="w-full h-full object-cover"
          />
        ) : (
          <img
            src={media.src}
            alt={alt}
            loading="lazy"
            className="w-full h-full object-cover"
          />
        )}
      </div>
      {caption && (
        <figcaption className="mt-2 text-xs text-slate-500 text-center">{caption}</figcaption>
      )}
    </figure>
  )
}
