'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useLang, pick } from '@/components/context/LanguageContext'
import { ui } from '@/data/i18n'
import { showcaseThemes } from '@/data/showcase'
import type { Showcase } from '@/data/showcase'
import { ArrowRight, BookOpen, Code2, Cog, Play } from 'lucide-react'

const categoryIcons = {
  engineering: Cog,
  opensource: Code2,
  paper: BookOpen,
}

// 项目列表统一使用紧凑卡片；完整摘要、图集与演示仍由 /showcase/[id] 展示。
export default function ProjectShowcaseCard({ showcase }: { showcase: Showcase }) {
  const { lang } = useLang()
  const t = ui(lang)
  const theme = showcaseThemes[showcase.category]
  const Icon = categoryIcons[showcase.category]
  const keywords = showcase.keywords && showcase.keywords.length > 0 ? showcase.keywords : showcase.tags ?? []
  const abstract = pick(
    showcase.abstract ?? showcase.tagline,
    showcase.abstractZh ?? showcase.abstract ?? showcase.taglineZh,
    lang
  )
  const title = pick(showcase.title, showcase.titleZh, lang)
  const categoryLabel = t.showcase.categories[showcase.category]
  const kindLabel = showcase.kind ? t.showcase.kinds[showcase.kind] : null
  const cover = showcase.cover

  return (
    <Link
      href={`/showcase/${showcase.id}`}
      className="card flex h-full flex-col overflow-hidden group"
    >
      {cover && (
        <div
          className={`relative aspect-[4/3] overflow-hidden border-b border-slate-100 ${
            cover.type === 'video' && !cover.poster ? `${theme.softBg} ${theme.softBorder}` : 'bg-surface-muted'
          }`}
        >
          {cover.type === 'image' ? (
            <Image
              src={cover.src}
              alt={pick(cover.alt ?? title, cover.altZh ?? cover.alt ?? title, lang)}
              fill
              sizes="(min-width: 1280px) 276px, (min-width: 640px) 50vw, 100vw"
              className={`${cover.src.endsWith('.svg') ? 'object-contain bg-white' : 'object-cover'} transition-transform duration-300 group-hover:scale-[1.03]`}
            />
          ) : cover.poster ? (
            <Image
              src={cover.poster}
              alt={pick(cover.alt ?? title, cover.altZh ?? cover.alt ?? title, lang)}
              fill
              sizes="(min-width: 1280px) 276px, (min-width: 640px) 50vw, 100vw"
              className="object-cover"
            />
          ) : (
            <span className={`flex h-full items-center justify-center ${theme.text}`} aria-hidden="true">
              <Play size={28} />
            </span>
          )}
          {cover.type === 'video' && (
            <span className="absolute right-2 bottom-2 inline-flex items-center gap-1 rounded-md bg-slate-950/75 px-2 py-1 text-[11px] font-medium text-white">
              <Play size={11} fill="currentColor" />
              Demo
            </span>
          )}
        </div>
      )}

      <div className="flex flex-1 flex-col p-4">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-medium ${theme.badge}`}>
            <Icon size={11} />
            {categoryLabel}
          </span>
          {showcase.kind && kindLabel !== categoryLabel && (
            <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-700">
              {kindLabel}
            </span>
          )}
          <span className="ml-auto text-[11px] text-slate-400">{showcase.date}</span>
        </div>

        <h3 className="mt-2.5 line-clamp-2 font-serif text-base font-bold leading-snug text-slate-900 transition-colors group-hover:text-accent">
          {title}
        </h3>
        <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-600">{abstract}</p>

        {keywords.length > 0 && (
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {keywords.slice(0, 2).map((keyword) => (
              <span
                key={keyword}
                className="rounded-md bg-surface-muted px-1.5 py-0.5 text-[10px] font-medium text-slate-600"
              >
                {keyword}
              </span>
            ))}
          </div>
        )}

        <span className={`mt-auto inline-flex items-center gap-1 pt-3 text-xs font-medium ${theme.text} ${theme.hover} transition-colors`}>
          {t.showcase.viewProject}
          <ArrowRight size={13} className="transition-transform group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  )
}
