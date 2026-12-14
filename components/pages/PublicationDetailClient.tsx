'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useLang, pick } from '@/components/context/LanguageContext'
import { ui } from '@/data/i18n'
import { Badge, LevelBadge, LinkButton, VenueMonogram, PdfBadge } from '@/components/ui'
import { ArrowLeft, ArrowRight, Check, Code2, BookOpen, Copy, ExternalLink, PenLine } from 'lucide-react'
import type { Publication } from '@/data/publications'
import { pubLevels } from '@/data/publications'
import { ShowcaseVideo } from '@/components/showcase/ShowcaseMedia'

const typeLabelKey: Record<Publication['type'], 'typeJournal' | 'typeConference' | 'typePreprint'> = {
  journal: 'typeJournal',
  conference: 'typeConference',
  preprint: 'typePreprint',
}

export default function PublicationDetailClient({ pub }: { pub: Publication }) {
  const { lang } = useLang()
  const t = ui(lang)
  const levels = pubLevels(pub)
  const [copied, setCopied] = useState(false)

  const abstract = pick(pub.abstract ?? '', pub.abstractZh ?? pub.abstract ?? '', lang)
  const hasZhAbstract = Boolean(pub.abstractZh)
  const highlights = pick(pub.highlights ?? [], pub.highlightsZh ?? pub.highlights ?? [], lang)

  const copyBibtex = async () => {
    if (!pub.bibtex) return
    try {
      await navigator.clipboard.writeText(pub.bibtex)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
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
