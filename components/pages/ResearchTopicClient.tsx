'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useLang, pick } from '@/components/context/LanguageContext'
import { ui } from '@/data/i18n'
import { Badge, LevelBadge, VenueMonogram, PdfBadge } from '@/components/ui'
import ScrollReveal from '@/components/layout/ScrollReveal'
import { publications, pubLevels } from '@/data/publications'
import { showcasesByTopic } from '@/data/showcase'
import type { ResearchTopic } from '@/data/research'
import { researchTopics } from '@/data/research'
import ProjectShowcaseCard from '@/components/research/ProjectShowcaseCard'
import { ArrowLeft, ArrowRight, Code2, ExternalLink, Box, Camera, Waves, Scan, Bot, Globe, RotateCw, Sparkles } from 'lucide-react'

const iconMap = { box: Box, camera: Camera, waves: Waves, scan: Scan, bot: Bot, sparkles: Box, globe: Globe }

export default function ResearchTopicClient({ topic }: { topic: ResearchTopic }) {
  const { lang } = useLang()
  const t = ui(lang)

  const Icon = iconMap[topic.icon] ?? Box
  const title = pick(topic.title, topic.titleZh, lang)
  const description = pick(topic.description, topic.descriptionZh, lang)

  const pubs = topic.relatedPubIds
    .map((id) => publications.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))
  const relatedProjects = showcasesByTopic(topic.id)
  const otherTopics = researchTopics.filter((a) => a.id !== topic.id)

  return (
    <div>
      {/* Hero */}
      <section className="relative pt-28 pb-10 md:pt-32 md:pb-12 overflow-hidden border-b border-slate-100">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-16 left-1/3 w-80 h-80 bg-accent-subtle/40 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-sky-50 rounded-full blur-3xl" />
        </div>
        <div className="max-w-[880px] mx-auto px-6">
          <Link
            href="/research"
            className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-accent transition-colors"
          >
            <ArrowLeft size={15} />
            {t.researchTopic.backToResearch}
          </Link>

          <div className="mt-6 flex items-start gap-4">
            <div className="w-14 h-14 shrink-0 rounded-xl bg-accent-subtle text-accent flex items-center justify-center">
              <Icon size={28} />
            </div>
            <div className="flex-1 min-w-0">
              <h1 className="text-2xl md:text-3xl font-serif font-semibold text-slate-900 leading-snug">
                {title}
              </h1>
              {/* 中文模式下显示英文原题作为副标题；英文模式不显示中文 */}
              {lang === 'zh' && (
                <p className="mt-1 text-sm text-accent font-medium">{topic.title}</p>
              )}
            </div>
          </div>

          <p className="mt-5 text-slate-600 leading-relaxed">{description}</p>

          <div className="mt-5 flex flex-wrap gap-1.5">
            {topic.keywords.map((k) => (
              <Badge key={k} variant="accent">
                {k}
              </Badge>
            ))}
          </div>

          {/* 论文计数模块（暂时隐藏，需要时取消注释即可恢复）
          <p className="mt-4 text-sm text-slate-500">{t.researchTopic.papersLabel(pubs.length)}</p>
          */}
        </div>
      </section>

      {/* 在线演示：专题内嵌的实时 demo（浏览器小窗口），无论文的专题以此为主体内容 */}
      <section className="section-container">
        {/* 专题延伸页面（如 World Simulation 的方向愿景） */}
        {topic.subPages && topic.subPages.length > 0 && (
          <div className="space-y-4 mb-12">
            {topic.subPages.map((sub) => (
              <Link
                key={sub.href}
                href={sub.href}
                className="card p-5 flex items-start gap-4 group bg-accent-subtle/50 border-accent/15"
              >
                <span className="w-10 h-10 shrink-0 rounded-lg bg-white text-accent ring-1 ring-accent/10 flex items-center justify-center">
                  <Sparkles size={18} />
                </span>
                <span className="flex-1 min-w-0">
                  <span className="block font-serif text-base md:text-lg font-semibold text-slate-900 group-hover:text-accent transition-colors leading-snug">
                    {pick(sub.label, sub.labelZh, lang)}
                  </span>
                  <span className="mt-1.5 block text-sm text-slate-600 leading-relaxed">
                    {pick(sub.description, sub.descriptionZh, lang)}
                  </span>
                </span>
                <span className="shrink-0 self-center text-accent">
                  <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        )}

        {topic.liveDemo && (
          <div className="mb-12">
            <h2 className="text-xl md:text-2xl font-serif font-semibold text-slate-900">
              {t.researchTopic.liveDemo}
            </h2>
            <div className="mt-2.5 h-0.5 w-12 bg-accent rounded-full" />
            <div className="mt-6">
              <LiveDemoWindow
                demo={topic.liveDemo}
                lang={lang}
                visitLabel={t.demoMatrix.visit}
                reloadLabel={t.demoMatrix.reload}
              />
            </div>
          </div>
        )}

        {/* 统一项目区：论文、技术报告、初创项目与研究项目均可点击进入项目主页 */}
        {relatedProjects.length > 0 && (
          <div className="mb-12">
            <h2 className="text-xl md:text-2xl font-serif font-semibold text-slate-900">
              {t.researchTopic.relatedProjects}
            </h2>
            <div className="mt-2.5 h-0.5 w-12 bg-accent rounded-full" />
            <div className="mt-6 grid md:grid-cols-2 gap-5">
              {relatedProjects.map((item, i) => (
                <ScrollReveal key={item.id} delay={i * 0.04}>
                  <ProjectShowcaseCard showcase={item} />
                </ScrollReveal>
              ))}
            </div>
          </div>
        )}

        {/* 主题研究内容：逐篇介绍每篇论文 */}
        {pubs.length > 0 && (
          <div className="mb-8">
            <h2 className="text-xl md:text-2xl font-serif font-semibold text-slate-900">
              {t.researchTopic.contentTitle}
            </h2>
            <p className="mt-1.5 text-sm text-slate-500">{t.researchTopic.contentSubtitle}</p>
            <div className="mt-2.5 h-0.5 w-12 bg-accent rounded-full" />
          </div>
        )}

        <div className="space-y-6">
          {pubs.map((pub, i) => {
            const levels = pubLevels(pub)
            const intro = topic.paperIntros.find((it) => it.pubId === pub.id)
            return (
              <ScrollReveal key={pub.id} delay={i * 0.06}>
                <article className="card p-6">
                  <div className="flex items-start gap-4">
                    <span className="mt-0.5 shrink-0">
                      <VenueMonogram venueShort={pub.venueShort} size="md" />
                    </span>
                    <div className="flex-1 min-w-0">
                      {/* 标题：有项目主页时进入演示页，有 PDF 时直接打开全文（新标签页），否则进入详情页 */}
                      {pub.showcaseSlug ? (
                        <Link
                          href={`/showcase/${pub.showcaseSlug}`}
                          className="font-serif text-lg font-semibold text-slate-900 hover:text-accent transition-colors leading-snug"
                        >
                          {pub.title}
                          <Globe size={14} className="inline-block ml-1 align-[-2px] text-slate-400" aria-label="Project page" />
                        </Link>
                      ) : pub.pdf ? (
                        <a
                          href={pub.pdf}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-serif text-lg font-semibold text-slate-900 hover:text-accent transition-colors leading-snug"
                        >
                          {pub.title}
                        </a>
                      ) : (
                        <Link
                          href={`/publications/${pub.id}`}
                          className="font-serif text-lg font-semibold text-slate-900 hover:text-accent transition-colors leading-snug"
                        >
                          {pub.title}
                        </Link>
                      )}
                      <p className="mt-1.5 text-sm text-slate-500">{pub.authors.join(', ')}</p>

                      <div className="mt-2.5 flex flex-wrap items-center gap-2">
                        {pub.pdf && <PdfBadge href={pub.pdf} />}
                        <Badge variant="accent">{pub.venueShort}</Badge>
                        <span className="text-xs text-slate-400">{pub.year}</span>
                        {levels.map((lv) => (
                          <LevelBadge key={lv.label} kind={lv.kind} label={lv.label} />
                        ))}
                        {intro && (
                          <Badge variant="outline">{pick(intro.theme, intro.themeZh, lang)}</Badge>
                        )}
                      </div>

                      {/* 三段式研究内容：问题 → 方法 → 成果 */}
                      {intro ? (
                        <div className="mt-4 space-y-2.5">
                          <IntroRow label={t.researchTopic.problemLabel} text={pick(intro.problem, intro.problemZh, lang)} />
                          <IntroRow label={t.researchTopic.methodLabel} text={pick(intro.method, intro.methodZh, lang)} />
                          <IntroRow label={t.researchTopic.findingLabel} text={pick(intro.finding, intro.findingZh, lang)} />
                        </div>
                      ) : (
                        pub.abstract && (
                          <p className="mt-3 text-sm text-slate-600 leading-relaxed">{pub.abstract}</p>
                        )
                      )}

                      {/* 论文 teaser 图（有则展示） */}
                      {pub.teaser && (
                        <figure className="mt-4 rounded-lg overflow-hidden border border-slate-100 bg-slate-50">
                          <img src={pub.teaser} alt={pub.title} className="w-full object-contain" loading="lazy" />
                        </figure>
                      )}

                      <div className="mt-4 flex flex-wrap items-center gap-4">
                        <Link
                          href={`/publications/${pub.id}`}
                          className="inline-flex items-center gap-1 text-sm font-medium text-accent hover:text-accent-light transition-colors group"
                        >
                          {t.researchTopic.viewPaper}
                          <ArrowRight size={13} className="transition-transform group-hover:translate-x-0.5" />
                        </Link>
                        {pub.code && (
                          <a
                            href={pub.code}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-accent transition-colors"
                          >
                            <Code2 size={13} /> {t.researchTopic.code}
                          </a>
                        )}
                        {pub.doi && (
                          <a
                            href={pub.doi}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-accent transition-colors"
                          >
                            DOI <ExternalLink size={11} />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            )
          })}
        </div>

        {/* Other topics */}
        <div className="mt-12 pt-8 border-t border-slate-100">
          <h2 className="font-serif text-lg font-semibold text-slate-900 mb-4">
            {t.researchTopic.otherTopics}
          </h2>
          <div className="grid sm:grid-cols-3 gap-4">
            {otherTopics.map((other) => {
              const OtherIcon = iconMap[other.icon] ?? Box
              const otherTitle = pick(other.title, other.titleZh, lang)
              return (
                <Link
                  key={other.id}
                  href={`/research/${other.id}`}
                  className="card p-4 flex items-center gap-3 group"
                >
                  <span className="w-9 h-9 shrink-0 rounded-lg bg-accent-subtle text-accent flex items-center justify-center">
                    <OtherIcon size={18} />
                  </span>
                  <span className="text-sm font-medium text-slate-700 group-hover:text-accent transition-colors leading-snug">
                    {otherTitle}
                  </span>
                </Link>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}

// 三段式内容行：小标签（问题/方法/成果）+ 正文
function IntroRow({ label, text }: { label: string; text: string }) {
  return (
    <div className="flex gap-3 text-sm">
      <span className="shrink-0 w-12 pt-0.5 text-right text-xs font-semibold text-slate-400 tracking-wide">
        {label}
      </span>
      <p className="flex-1 text-slate-600 leading-relaxed">{text}</p>
    </div>
  )
}

// 在线演示窗：浏览器小窗口（iframe 实时预览）+ 说明，版式同首页创业项目演示矩阵
function LiveDemoWindow({
  demo,
  lang,
  visitLabel,
  reloadLabel,
}: {
  demo: NonNullable<ResearchTopic['liveDemo']>
  lang: 'en' | 'zh'
  visitLabel: string
  reloadLabel: string
}) {
  const name = pick(demo.name, demo.nameZh, lang)
  const tagline = pick(demo.tagline, demo.taglineZh, lang)
  // key 变化即强制 iframe 重新加载（站点临时不可达时的手动重试）
  const [frameKey, setFrameKey] = useState(0)

  return (
    <div className="card overflow-hidden">
      {/* 浏览器窗口顶栏 */}
      <div className="flex items-center gap-1.5 px-3 py-2 bg-slate-100/80 border-b border-slate-200">
        <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
        <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
        <span className="w-2.5 h-2.5 rounded-full bg-green-400" />
        <span className="ml-2 flex-1 min-w-0 truncate text-[10px] text-slate-400 bg-white rounded px-2 py-0.5 border border-slate-200">
          {demo.url.replace(/^https?:\/\//, '')}
        </span>
        <button
          onClick={() => setFrameKey((k) => k + 1)}
          title={reloadLabel}
          aria-label={reloadLabel}
          className="p-1 text-slate-400 hover:text-accent transition-colors"
        >
          <RotateCw size={12} />
        </button>
      </div>

      {/* 实时预览小窗口 */}
      <div className="aspect-[16/10] bg-white border-b border-slate-100">
        <iframe
          key={frameKey}
          src={demo.url}
          title={name}
          loading="lazy"
          className="w-full h-full border-0"
        />
      </div>

      {/* 演示说明 */}
      <div className="p-5">
        <h3 className="font-serif font-semibold text-slate-900">{name}</h3>
        <p className="mt-2 text-sm text-slate-600 leading-relaxed">{tagline}</p>
        <a
          href={demo.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3.5 inline-flex items-center gap-1 text-sm font-medium text-accent hover:text-accent-light transition-colors group"
        >
          {visitLabel}
          <ExternalLink size={13} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>
      </div>
    </div>
  )
}
