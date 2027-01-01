'use client'

import Link from 'next/link'
import { useLang, pick } from '@/components/context/LanguageContext'
import { ui } from '@/data/i18n'
import ScrollReveal from '@/components/layout/ScrollReveal'
import PlantModelMatrix from '@/components/research/PlantModelMatrix'
import UrbanBuildingDemoMatrix, {
  ResidentialCommunityDemoMatrix,
} from '@/components/research/UrbanBuildingDemoMatrix'
import HumanModelMatrix from '@/components/research/HumanModelMatrix'
import { ShowcaseVideo } from '@/components/showcase/ShowcaseMedia'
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
// 包含愿景三支柱、四个子方向详细板块与演示、AI 社会管理体系。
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

      {/* 子方向详细介绍板块 */}
      {vision.subDirections.map((sd) => {
        const Icon = iconMap[sd.icon]
        return (
          <article
            key={sd.id}
            id={sd.id}
            className="mt-14 pt-12 border-t border-slate-100 scroll-mt-24"
          >
            {/* 详情段不整块隐藏，保证深层锚点与按需加载的演示始终可见。 */}
            <div>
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
                </div>
              </div>

              <p className="mt-6 max-w-3xl text-slate-600 leading-relaxed">
                {pick(sd.overview, sd.overviewZh, lang)}
              </p>

              <h3 className="mt-7 text-xs font-semibold uppercase tracking-wider text-slate-400">
                {t.researchVision.focusLabel}
              </h3>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {sd.focus.map((f, index) => (
                  <div
                    key={f.title}
                    className="rounded-lg border border-slate-200/70 bg-surface-muted/30 p-4"
                  >
                    <div className="flex items-start gap-3">
                      <span className="mt-0.5 text-[11px] font-semibold tabular-nums text-accent/60">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-slate-800">
                          {pick(f.title, f.titleZh, lang)}
                        </p>
                        <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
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
            {sd.id === 'residential-community' && <ResidentialCommunityDemoMatrix />}
            {sd.id === 'urban-buildings' && sd.media?.type === 'video' && (
              <div className="mt-8 max-w-5xl">
                <ShowcaseVideo media={sd.media} />
              </div>
            )}
            {sd.id === 'urban-buildings' && <UrbanBuildingDemoMatrix />}
            {sd.id === 'plants-animals' && <PlantModelMatrix />}
            {sd.id === 'human-body' && <HumanModelMatrix />}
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
