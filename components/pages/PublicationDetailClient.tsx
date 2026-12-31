'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { useLang, pick } from '@/components/context/LanguageContext'
import { ui } from '@/data/i18n'
import { Badge, LevelBadge, LinkButton, VenueMonogram, PdfBadge } from '@/components/ui'
import { ArrowLeft, ArrowRight, Check, Code2, BookOpen, Copy, Database, ExternalLink, PenLine } from 'lucide-react'
import type { Publication } from '@/data/publications'
import { pubLevels } from '@/data/publications'
import { researchTopics } from '@/data/research'
import { ShowcaseVideo } from '@/components/showcase/ShowcaseMedia'
import katex from 'katex'
import 'katex/dist/katex.min.css'

const typeLabelKey: Record<Publication['type'], 'typeJournal' | 'typeConference' | 'typePreprint'> = {
  journal: 'typeJournal',
  conference: 'typeConference',
  preprint: 'typePreprint',
}

export interface PublicationShowcaseMeta {
  id: string
  title: string
  titleZh: string
  keywords?: string[]
  researchDirections?: string[]
}

export default function PublicationDetailClient({
  pub,
  showcaseMeta,
}: {
  pub: Publication
  showcaseMeta?: PublicationShowcaseMeta | null
}) {
  const { lang } = useLang()
  const t = ui(lang)
  const levels = pubLevels(pub)
  const keywords = showcaseMeta?.keywords ?? []
  const directionTopics = (showcaseMeta?.researchDirections ?? [])
    .map((id) => researchTopics.find((topic) => topic.id === id))
    .filter((topic): topic is NonNullable<typeof topic> => Boolean(topic))
  const [copied, setCopied] = useState(false)
  // 复制按钮的复位计时器：页面卸载时清理，避免对已卸载组件 setState
  const copyTimerRef = useRef<number | null>(null)
  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current)
    }
  }, [])

  const abstract = pick(pub.abstract ?? '', pub.abstractZh ?? pub.abstract ?? '', lang)
  const hasZhAbstract = Boolean(pub.abstractZh)
  const highlights = pick(pub.highlights ?? [], pub.highlightsZh ?? pub.highlights ?? [], lang)

  const copyBibtex = async () => {
    if (!pub.bibtex) return
    try {
      await navigator.clipboard.writeText(pub.bibtex)
      setCopied(true)
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current)
      copyTimerRef.current = window.setTimeout(() => setCopied(false), 2000)
    } catch {
      // 剪贴板不可用时静默失败，用户仍可手动选择文本复制
    }
  }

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
            href="/publications"
            className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-accent transition-colors"
          >
            <ArrowLeft size={15} />
            {t.publicationDetail.backToPubs}
          </Link>

          <div className="mt-5 flex items-start gap-4">
            <span className="mt-0.5">
              <VenueMonogram venueShort={pub.venueShort} size="lg" />
            </span>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <Badge variant="accent">
                  <span className="inline-flex items-center gap-1">
                    <BookOpen size={12} />
                    {t.publicationsPage[typeLabelKey[pub.type]]}
                  </span>
                </Badge>
                <span className="text-xs text-slate-500">{pub.year}</span>
              </div>
            </div>
          </div>

          <h1 className="mt-4 text-2xl md:text-3xl font-serif font-semibold text-slate-900 leading-snug">
            {pub.title}
          </h1>
          <p className="mt-3 text-sm text-slate-600 leading-relaxed">{pub.authors.join(', ')}</p>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <Badge variant="accent">{pub.venueShort}</Badge>
            {levels.map((lv) => (
              <LevelBadge key={lv.label} kind={lv.kind} label={lv.label} />
            ))}
            {pub.featured && <Badge variant="outline">{t.publicationsPage.featured}</Badge>}
          </div>

          {keywords.length > 0 && (
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                {t.showcase.keywords}
              </span>
              {keywords.map((keyword) => (
                <Badge key={keyword} variant="outline">
                  {keyword}
                </Badge>
              ))}
            </div>
          )}

          {directionTopics.length > 0 && (
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                {t.showcase.researchDirections}
              </span>
              {directionTopics.map((topic) => (
                <Link
                  key={topic.id}
                  href={`/research/${topic.id}`}
                  className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium bg-accent-subtle text-accent hover:bg-accent/15 transition-colors"
                >
                  {pick(topic.title, topic.titleZh, lang)}
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Body */}
      <section className="section-container">
        {/* Teaser */}
        {pub.teaser && (
          <figure className="mb-8 rounded-xl overflow-hidden border border-slate-100 shadow-sm">
            <img src={pub.teaser} alt={pub.title} className="w-full object-cover" />
          </figure>
        )}

        {/* Abstract（双语：有 abstractZh 时按语言切换） */}
        {abstract ? (
          <div>
            <h2 className="font-serif text-lg font-semibold text-slate-900 mb-3">
              {t.publicationDetail.abstract}
            </h2>
            <p className="text-slate-700 leading-relaxed" lang={hasZhAbstract && lang === 'zh' ? 'zh' : 'en'}>
              {abstract}
            </p>
          </div>
        ) : (
          <p className="text-slate-500 italic">{t.publicationDetail.noAbstract}</p>
        )}

        {/* Highlights（核心贡献要点，可选） */}
        {highlights.length > 0 && (
          <div className="mt-8">
            <h2 className="font-serif text-lg font-semibold text-slate-900 mb-3">
              {t.publicationDetail.highlights}
            </h2>
            <ul className="space-y-2.5">
              {highlights.map((h, i) => (
                <li key={i} className="flex gap-3 text-slate-700 leading-relaxed">
                  <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  <span lang={hasZhAbstract && lang === 'zh' ? 'zh' : 'en'}>{h}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Key Results（主要结果：论文截图/结果图，可选） */}
        {pub.figures && pub.figures.length > 0 && (
          <div className="mt-8">
            <h2 className="font-serif text-lg font-semibold text-slate-900 mb-3">
              {t.publicationDetail.keyResults}
            </h2>
            <div className="space-y-6">
              {pub.figures.map((fig, i) => {
                const caption = pick(fig.caption ?? '', fig.captionZh ?? fig.caption ?? '', lang)
                return (
                  <figure key={i} className="rounded-xl overflow-hidden border border-slate-100 bg-white shadow-sm">
                    <img src={fig.src} alt={caption || pub.title} className="w-full object-contain" />
                    {caption && (
                      <figcaption
                        className="px-4 py-2.5 text-xs text-slate-500 leading-relaxed border-t border-slate-100"
                        lang={fig.captionZh && lang === 'zh' ? 'zh' : 'en'}
                      >
                        {caption}
                      </figcaption>
                    )}
                  </figure>
                )
              })}
            </div>
          </div>
        )}

        {/* Key Formulas（核心公式，KaTeX 渲染，可选） */}
        {pub.formulas && pub.formulas.length > 0 && (
          <div className="mt-8">
            <h2 className="font-serif text-lg font-semibold text-slate-900 mb-3">
              {t.publicationDetail.keyFormulas}
            </h2>
            <div className="space-y-4">
              {pub.formulas.map((f, i) => {
                const caption = pick(f.caption ?? '', f.captionZh ?? f.caption ?? '', lang)
                let html = ''
                try {
                  html = katex.renderToString(f.latex, { displayMode: true, throwOnError: false })
                } catch {
                  // 转义后再拼接，防止 latex 内容中的 < > & 意外注入 HTML
                  const escaped = f.latex
                    .replace(/&/g, '&amp;')
                    .replace(/</g, '&lt;')
                    .replace(/>/g, '&gt;')
                  html = `<code>${escaped}</code>`
                }
                return (
                  <div key={i} className="rounded-xl border border-slate-100 bg-slate-50/60 px-4 py-3">
                    <div className="flex items-baseline justify-between gap-4">
                      <div className="min-w-0 flex-1 overflow-x-auto text-slate-800">
                        <span dangerouslySetInnerHTML={{ __html: html }} />
                      </div>
                      {f.label && (
                        <span className="shrink-0 text-xs font-medium text-slate-400">({f.label})</span>
                      )}
                    </div>
                    {caption && (
                      <p
                        className="mt-1.5 text-xs text-slate-500 leading-relaxed"
                        lang={f.captionZh && lang === 'zh' ? 'zh' : 'en'}
                      >
                        {caption}
                      </p>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        )}

        {/* Demo Video（与论文一同展示的演示视频，可选） */}
        {pub.demoVideo && (
          <div className="mt-8">
            <h2 className="font-serif text-lg font-semibold text-slate-900 mb-3">
              {t.publicationDetail.demoVideo}
            </h2>
            <ShowcaseVideo
              media={{
                type: 'video',
                provider: 'local',
                src: pub.demoVideo.src,
                poster: pub.demoVideo.poster,
                caption: pub.demoVideo.caption,
                captionZh: pub.demoVideo.captionZh,
              }}
            />
          </div>
        )}

        {/* BibTeX */}
        {pub.bibtex && (
          <div className="mt-8">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-serif text-lg font-semibold text-slate-900">{t.publicationDetail.bibtex}</h2>
              <button
                type="button"
                onClick={copyBibtex}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:text-accent-light transition-colors"
              >
                {copied ? <Check size={15} /> : <Copy size={15} />}
                {copied ? t.publicationDetail.copied : t.publicationDetail.copy}
              </button>
            </div>
            <pre className="rounded-xl bg-slate-50 border border-slate-100 p-4 text-xs md:text-sm text-slate-700 overflow-x-auto leading-relaxed">
              <code>{pub.bibtex}</code>
            </pre>
          </div>
        )}

        {/* Links */}
        <div className="mt-8 flex flex-wrap items-center gap-4">
          {pub.pdf && <PdfBadge href={pub.pdf} />}
          {pub.code && (
            <a
              href={pub.code}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:text-accent-light transition-colors"
            >
              <Code2 size={15} /> {t.publicationDetail.code}
            </a>
          )}
          {pub.dataset && (
            <a
              href={pub.dataset}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:text-accent-light transition-colors"
            >
              <Database size={15} /> {t.publicationDetail.dataset}
            </a>
          )}
          {pub.doi && (
            <a
              href={pub.doi}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:text-accent-light transition-colors"
            >
              DOI <ExternalLink size={13} />
            </a>
          )}
        </div>

        {/* Related: project / showcase / blog */}
        {(pub.projectSlug || pub.showcaseSlug || pub.blogId) && (
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {pub.showcaseSlug && (
              <Link
                href={`/showcase/${pub.showcaseSlug}`}
                className="group flex items-center justify-between gap-3 p-4 rounded-lg bg-surface-muted/50 border border-slate-100 hover:border-accent/40 transition-colors"
              >
                <span className="inline-flex items-center gap-2 text-sm font-medium text-accent">
                  <BookOpen size={15} />
                  {t.publicationDetail.viewShowcase}
                </span>
                <ArrowRight size={14} className="text-slate-400 transition-transform group-hover:translate-x-0.5" />
              </Link>
            )}
            {pub.blogId && (
              <Link
                href={`/blog/${pub.blogId}`}
                className="group flex items-center justify-between gap-3 p-4 rounded-lg bg-surface-muted/50 border border-slate-100 hover:border-accent/40 transition-colors"
              >
                <span className="inline-flex items-center gap-2 text-sm font-medium text-accent">
                  <PenLine size={15} />
                  {t.publicationDetail.viewBlog}
                </span>
                <ArrowRight size={14} className="text-slate-400 transition-transform group-hover:translate-x-0.5" />
              </Link>
            )}
            {pub.projectSlug && (
              <Link
                href={`/projects/${pub.projectSlug}`}
                className="group flex items-center justify-between gap-3 p-4 rounded-lg bg-surface-muted/50 border border-slate-100 hover:border-accent/40 transition-colors"
              >
                <span className="inline-flex items-center gap-2 text-sm font-medium text-accent">
                  <BookOpen size={15} />
                  {t.publicationDetail.viewProject}
                </span>
                <ArrowRight size={14} className="text-slate-400 transition-transform group-hover:translate-x-0.5" />
              </Link>
            )}
          </div>
        )}

        {/* Footer back link */}
        <div className="mt-12 pt-6 border-t border-slate-100">
          <LinkButton href="/publications">{t.publicationDetail.backToPubs}</LinkButton>
        </div>
      </section>
    </div>
  )
}
