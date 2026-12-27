'use client'

import Link from 'next/link'
import { useLang, pick } from '@/components/context/LanguageContext'
import { ui } from '@/data/i18n'
import { showcaseThemes } from '@/data/showcase'
import type { Showcase } from '@/data/showcase'
import { ArrowRight } from 'lucide-react'

// 研究方向页统一项目卡片：展示抽象摘要、关键词与 demo 缩略图，整卡进入 /showcase/[id]。
export default function ProjectShowcaseCard({ showcase }: { showcase: Showcase }) {
  const { lang } = useLang()
  const t = ui(lang)
  const theme = showcaseThemes[showcase.category]
  const keywords = showcase.keywords && showcase.keywords.length > 0 ? showcase.keywords : showcase.tags ?? []
  const abstract = pick(
    showcase.abstract ?? showcase.tagline,
    showcase.abstractZh ?? showcase.abstract ?? showcase.taglineZh,
    lang
  )
  const cover = showcase.cover
  const showKind = showcase.kind && t.showcase.categories[showcase.category] !== t.showcase.kinds[showcase.kind]

  return (
    <Link href={`/showcase/${showcase.id}`} className="card p-5 flex flex-col h-full group">
      {cover && (
        <div className="h-40 rounded-lg overflow-hidden border border-slate-100 bg-surface-muted mb-4">
          {cover.type === 'image' ? (
            <img
              src={cover.src}
              alt={pick(cover.alt ?? showcase.title, cover.altZh ?? cover.alt ?? showcase.title, lang)}
              className={`w-full h-full ${cover.src.endsWith('.svg') ? 'object-contain bg-white' : 'object-cover'} transition-transform duration-300 group-hover:scale-[1.03]`}
              loading="lazy"
            />
          ) : (
            <video
              src={cover.src}
              poster={cover.poster}
              muted
              loop
              playsInline
              autoPlay
              preload="metadata"
              className="w-full h-full object-cover"
            />
          )}
        </div>
      )}

      <div className="flex items-center gap-2 flex-wrap">
        {showKind && showcase.kind && (
          <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-medium ${theme.badge}`}>
            {t.showcase.kinds[showcase.kind]}
          </span>
        )}
        <span className="text-xs text-slate-400">{showcase.date}</span>
      </div>

      <h3 className="mt-2 font-serif text-lg font-bold text-slate-900 group-hover:text-accent transition-colors leading-snug">
        {pick(showcase.title, showcase.titleZh, lang)}
      </h3>
      <p className="mt-2 text-sm text-slate-600 leading-relaxed line-clamp-3 flex-1">{abstract}</p>

      {keywords.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {keywords.slice(0, 4).map((keyword) => (
            <span
              key={keyword}
              className="px-2 py-0.5 rounded-md text-[11px] font-medium bg-surface-muted text-slate-600"
            >
              {keyword}
            </span>
          ))}
        </div>
      )}

      <span
        className={`mt-4 inline-flex items-center gap-1 text-sm font-medium ${theme.text} ${theme.hover} transition-colors`}
      >
        {t.showcase.viewProject}
        <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
      </span>
    </Link>
  )
}
