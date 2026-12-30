'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import {
  blogCategories,
  blogPosts,
  blogSeries,
  getBlogCategory,
} from '@/data/blog'
import type { BlogCategoryId, BlogPost, BlogSeriesIcon } from '@/data/blog'
import { useLang, pick } from '@/components/context/LanguageContext'
import { ui } from '@/data/i18n'
import { SectionTitle, Badge } from '@/components/ui'
import ScrollReveal from '@/components/layout/ScrollReveal'
import {
  ArrowRight,
  Bot,
  BookOpen,
  BrainCircuit,
  Boxes,
  Camera,
  CandlestickChart,
  Clock,
  FileText,
  Gamepad2,
  Globe,
  GraduationCap,
  Layers,
  Palette,
  Scan,
  Sparkles,
  Waves,
  Wrench,
  X,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

const categoryIcons: Record<BlogCategoryId, LucideIcon> = {
  robotics: Bot,
  'physical-simulation': Waves,
  'digital-twin': Boxes,
  imaging: Camera,
  jepa: BrainCircuit,
  game: Gamepad2,
  'ai-for-art': Palette,
  'ai-for-education': GraduationCap,
  'ai-tools': Wrench,
  'quant-trading': CandlestickChart,
}

// 分类配色：Tailwind 需要完整类名才能扫描到，集中在此维护。
const categoryStyles: Record<BlogCategoryId, { dot: string; icon: string; chip: string }> = {
  robotics: { dot: 'bg-sky-500', icon: 'text-sky-600', chip: 'bg-sky-50 text-sky-700' },
  'physical-simulation': { dot: 'bg-cyan-500', icon: 'text-cyan-600', chip: 'bg-cyan-50 text-cyan-700' },
  'digital-twin': { dot: 'bg-violet-500', icon: 'text-violet-600', chip: 'bg-violet-50 text-violet-700' },
  imaging: { dot: 'bg-amber-500', icon: 'text-amber-600', chip: 'bg-amber-50 text-amber-700' },
  jepa: { dot: 'bg-purple-500', icon: 'text-purple-600', chip: 'bg-purple-50 text-purple-700' },
  game: { dot: 'bg-rose-500', icon: 'text-rose-600', chip: 'bg-rose-50 text-rose-700' },
  'ai-for-art': { dot: 'bg-fuchsia-500', icon: 'text-fuchsia-600', chip: 'bg-fuchsia-50 text-fuchsia-700' },
  'ai-for-education': { dot: 'bg-teal-500', icon: 'text-teal-600', chip: 'bg-teal-50 text-teal-700' },
  'ai-tools': { dot: 'bg-emerald-500', icon: 'text-emerald-600', chip: 'bg-emerald-50 text-emerald-700' },
  'quant-trading': { dot: 'bg-indigo-500', icon: 'text-indigo-600', chip: 'bg-indigo-50 text-indigo-700' },
}

const seriesIcons: Record<BlogSeriesIcon, LucideIcon> = {
  globe: Globe,
  book: BookOpen,
  wrench: Wrench,
  sparkles: Sparkles,
  scan: Scan,
  trading: CandlestickChart,
  brain: BrainCircuit,
  palette: Palette,
}

export default function BlogPageClient() {
  const { lang } = useLang()
  const t = ui(lang)
  const [category, setCategory] = useState<'all' | BlogCategoryId>('all')
  const [seriesId, setSeriesId] = useState<string | null>(null)
  const listHeaderRef = useRef<HTMLDivElement>(null)

  // 选中专题或分类后把文章列表滚到视口顶部，避免切换后仍停留在上方卡片区。
  const scrollToList = () => {
    requestAnimationFrame(() => {
      listHeaderRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
  }

  // 从 URL 读取初始筛选（详情页可经 /blog?category=... 或 ?series=... 深链过来）。
  // 仅在挂载后同步一次，避免服务端预渲染与 URL 查询串不一致；
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    const sp = new URLSearchParams(window.location.search)
    const cat = sp.get('category')
    const ser = sp.get('series')
    if (cat && blogCategories.some((c) => c.id === cat)) setCategory(cat as BlogCategoryId)
    if (ser && blogSeries.some((s) => s.id === ser && s.status === 'active')) setSeriesId(ser)
  }, [])
  /* eslint-enable react-hooks/set-state-in-effect */

  const syncUrl = (nextCategory: 'all' | BlogCategoryId, nextSeries: string | null) => {
    const url = new URL(window.location.href)
    if (nextSeries) url.searchParams.set('series', nextSeries)
    else url.searchParams.delete('series')
    if (nextCategory !== 'all') url.searchParams.set('category', nextCategory)
    else url.searchParams.delete('category')
    window.history.replaceState(null, '', url.toString())
  }

  const selectCategory = (next: 'all' | BlogCategoryId) => {
    setCategory(next)
    setSeriesId(null)
    syncUrl(next, null)
    if (next !== 'all') scrollToList()
  }

  const selectSeries = (next: string | null) => {
    setSeriesId(next)
    setCategory('all')
    syncUrl('all', next)
    if (next) scrollToList()
  }

  // 按日期降序展示，不再依赖手工维护的数组顺序；published 优先于 coming-soon
  const sortedPosts = useMemo(
    () =>
      [...blogPosts].sort((a, b) => {
        if (a.status !== b.status) return a.status === 'published' ? -1 : 1
        return b.date.localeCompare(a.date)
      }),
    []
  )

  const categoryCounts = useMemo(() => {
    const counts: Record<BlogCategoryId, number> = {
      robotics: 0,
      'physical-simulation': 0,
      'digital-twin': 0,
      imaging: 0,
      jepa: 0,
      game: 0,
      'ai-for-art': 0,
      'ai-for-education': 0,
      'ai-tools': 0,
      'quant-trading': 0,
    }
    for (const post of blogPosts) counts[post.category] += 1
    return counts
  }, [])

  const activeSeries = seriesId ? blogSeries.find((s) => s.id === seriesId) ?? null : null

  const filteredPosts: BlogPost[] = useMemo(() => {
    if (activeSeries) {
      return activeSeries.postIds
        .map((id) => blogPosts.find((p) => p.id === id && p.status === 'published'))
        .filter((p): p is BlogPost => Boolean(p))
    }
    if (category === 'all') return sortedPosts
    return sortedPosts.filter((p) => p.category === category)
  }, [activeSeries, category, sortedPosts])

  const activeCategory = category !== 'all' ? getBlogCategory(category) : null

  return (
    <div className="mx-auto max-w-[1160px] px-6 py-16 md:py-24">
      <SectionTitle subtitle={t.blogPage.subtitle}>{t.blogPage.title}</SectionTitle>

      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_300px]">
        {/* 主栏：专题系列栏目 + 文章列表 */}
        <main className="min-w-0 lg:order-1">
          {/* 专题系列大栏目：选中专题后折叠，直接展示该专题的文章列表 */}
          {!activeSeries && (
          <section className="mb-10 rounded-2xl border border-slate-200/80 bg-gradient-to-br from-accent-subtle/70 via-white to-white p-5 sm:p-6">
            <div className="mb-4 flex items-end justify-between gap-4">
              <div>
                <h2 className="flex items-center gap-2 font-serif text-xl font-semibold text-slate-900">
                  <Layers size={18} className="text-accent" />
                  {t.blogPage.seriesTitle}
                </h2>
                <p className="mt-1 text-sm text-slate-500">{t.blogPage.seriesSubtitle}</p>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {blogSeries.map((series) => {
                const seriesPostsCount = series.postIds.filter((id) =>
                  blogPosts.some((p) => p.id === id && p.status === 'published')
                ).length
                const upcoming = series.status === 'upcoming'
                const active = false
                const Icon = seriesIcons[series.icon]

                const inner = (
                  <>
                    <div className="relative h-36 w-full overflow-hidden bg-surface-muted sm:h-40">
                      {series.cover ? (
                        <Image
                          src={series.cover}
                          alt={pick(series.title, series.titleZh, lang)}
                          fill
                          sizes="(min-width: 1024px) 360px, (min-width: 640px) 45vw, 100vw"
                          className={`object-cover transition-transform duration-500 ${
                            upcoming ? 'opacity-40 saturate-50' : 'group-hover:scale-[1.04]'
                          }`}
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-accent via-accent-light to-slate-700">
                          <Icon size={40} className="text-white/70" />
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/10 to-transparent" />
                      <div className="absolute left-3 top-3 flex items-center gap-1.5">
                        <span
                          className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-medium ${
                            upcoming
                              ? 'bg-white/85 text-slate-700'
                              : 'bg-accent text-white'
                          }`}
                        >
                          {upcoming ? t.blogPage.seriesUpcoming : t.blogPage.seriesOngoing}
                        </span>
                      </div>
                      <div className="absolute bottom-3 left-3 right-3">
                        <h3 className="font-serif text-lg font-semibold text-white drop-shadow-sm">
                          {pick(series.title, series.titleZh, lang)}
                        </h3>
                      </div>
                    </div>
                    <div className="flex flex-1 flex-col p-4">
                      <p className="text-sm leading-relaxed text-slate-600">
                        {pick(series.tagline, series.taglineZh, lang)}
                      </p>
                      <div className="mt-3 flex items-center justify-between text-xs text-slate-400">
                        <span className="inline-flex items-center gap-1">
                          <FileText size={12} />
                          {upcoming
                            ? t.blogPage.seriesUpcoming
                            : t.blogPage.seriesPosts(seriesPostsCount)}
                        </span>
                        {!upcoming && (
                          <span
                            className={`inline-flex items-center gap-1 font-medium transition-colors ${
                              active ? 'text-accent' : 'text-slate-500 group-hover:text-accent'
                            }`}
                          >
                            {active ? t.blogPage.clearFilter : t.blogPage.readPost}
                            <ArrowRight size={13} />
                          </span>
                        )}
                      </div>
                    </div>
                  </>
                )

                if (upcoming) {
                  return (
                    <div
                      key={series.id}
                      className="flex flex-col overflow-hidden rounded-2xl border border-dashed border-slate-200 bg-white/70"
                    >
                      {inner}
                    </div>
                  )
                }

                return (
                  <button
                    key={series.id}
                    type="button"
                    onClick={() => selectSeries(active ? null : series.id)}
                    aria-pressed={active}
                    className={`group flex flex-col overflow-hidden rounded-2xl border bg-white text-left transition-all ${
                      active
                        ? 'border-accent ring-2 ring-accent/25 shadow-md'
                        : 'border-slate-200/80 hover:border-accent/40 hover:shadow-md'
                    }`}
                  >
                    {inner}
                  </button>
                )
              })}
            </div>
          </section>
          )}

          {/* 当前筛选提示 */}
          <div ref={listHeaderRef} className="mb-5 flex items-center justify-between gap-3 flex-wrap scroll-mt-24">
            <div>
              <h2 className="font-serif text-xl font-semibold text-slate-900">
                {activeSeries
                  ? pick(activeSeries.title, activeSeries.titleZh, lang)
                  : activeCategory
                    ? pick(activeCategory.label, activeCategory.labelZh, lang)
                    : t.blogPage.allPosts}
                <span className="ml-2 align-middle text-sm font-sans font-normal text-slate-400">
                  {filteredPosts.length}
                </span>
              </h2>
              {(activeSeries || activeCategory) && (
                <p className="mt-1 text-sm text-slate-500">
                  {activeSeries
                    ? pick(activeSeries.tagline, activeSeries.taglineZh, lang)
                    : pick(activeCategory!.description, activeCategory!.descriptionZh, lang)}
                </p>
              )}
            </div>
            {(activeSeries || activeCategory) && (
              <button
                onClick={() => {
                  setCategory('all')
                  setSeriesId(null)
                  syncUrl('all', null)
                }}
                className="inline-flex items-center gap-1 rounded-full bg-surface-muted px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-200/70 transition-colors"
              >
                <X size={13} />
                {t.blogPage.clearFilter}
              </button>
            )}
          </div>

          {filteredPosts.length === 0 ? (
            <div className="card p-10 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-accent-subtle text-accent">
                <FileText size={22} />
              </div>
              <p className="mt-4 font-serif text-lg font-semibold text-slate-900">
                {t.blogPage.noPostsTitle}
              </p>
              <p className="mt-1 text-sm text-slate-500">{t.blogPage.noPostsBody}</p>
              <button
                onClick={() => selectCategory('all')}
                className="mt-5 inline-flex items-center gap-1 rounded-full bg-accent-subtle px-4 py-1.5 text-sm font-medium text-accent hover:bg-accent hover:text-white transition-colors"
              >
                {t.blogPage.allPosts}
                <ArrowRight size={14} />
              </button>
            </div>
          ) : (
            <div className="space-y-5">
              {filteredPosts.map((post, i) => {
                const title = pick(post.title, post.titleZh, lang)
                const excerpt = pick(post.excerpt, post.excerptZh, lang)
                const published = post.status === 'published'
                const cat = getBlogCategory(post.category)
                const CatIcon = categoryIcons[cat.id]
                const style = categoryStyles[cat.id]

                const card = (
                  <article className="card p-6 h-full flex flex-col">
                    <div className="flex items-start gap-4">
                      <div className="w-11 h-11 shrink-0 rounded-xl bg-accent-subtle text-accent flex items-center justify-center">
                        <FileText size={22} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-3 flex-wrap">
                          <h3 className="font-serif text-lg font-bold text-slate-900">{title}</h3>
                          {post.status === 'coming-soon' && (
                            <Badge variant="accent">{t.blogPage.comingSoon}</Badge>
                          )}
                        </div>
                        <div className="mt-1 flex items-center gap-3 text-xs text-slate-400">
                          <span>{post.date}</span>
                          <span className="flex items-center gap-1">
                            <Clock size={12} /> {post.readTime} {t.blogPage.readTime}
                          </span>
                        </div>
                        <p className="mt-3 text-sm text-slate-600 leading-relaxed">{excerpt}</p>
                        <div className="mt-4 flex flex-wrap items-center gap-1.5">
                          <span
                            className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-medium ${style.chip}`}
                          >
                            <CatIcon size={11} />
                            {pick(cat.label, cat.labelZh, lang)}
                          </span>
                          {post.tags.map((tag) => (
                            <Badge key={tag} variant="outline">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                        {published && (
                          <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-accent">
                            {t.blogPage.readPost}
                            <ArrowRight size={14} />
                          </span>
                        )}
                      </div>
                    </div>
                  </article>
                )

                return (
                  <ScrollReveal
                    key={`${activeSeries?.id ?? category}-${post.id}`}
                    delay={i * 0.06}
                  >
                    {published ? (
                      <Link href={`/blog/${post.id}`} className="block group">
                        <div className="transition-shadow group-hover:shadow-md rounded-2xl">{card}</div>
                      </Link>
                    ) : (
                      card
                    )}
                  </ScrollReveal>
                )
              })}
            </div>
          )}
        </main>

        {/* 侧边栏：分类 + 专题系列快捷入口 */}
        <aside className="order-first min-w-0 lg:order-2">
          <div className="space-y-5 lg:sticky lg:top-24">
            <div className="card p-5">
              <h2 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
                <Layers size={13} />
                {t.blogPage.categoriesTitle}
              </h2>
              <div className="mt-3 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:flex-col lg:gap-1 lg:overflow-visible lg:pb-0">
                <button
                  onClick={() => selectCategory('all')}
                  aria-pressed={category === 'all' && !activeSeries}
                  className={`flex shrink-0 items-center justify-between gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors lg:w-full ${
                    category === 'all' && !activeSeries
                      ? 'bg-accent-subtle text-accent'
                      : 'text-slate-600 hover:bg-surface-muted'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                    {t.blogPage.allPosts}
                  </span>
                  <span className="text-xs text-slate-400">{blogPosts.length}</span>
                </button>
                {blogCategories.map((cat) => {
                  const Icon = categoryIcons[cat.id]
                  const active = category === cat.id && !activeSeries
                  const count = categoryCounts[cat.id]
                  return (
                    <button
                      key={cat.id}
                      onClick={() => selectCategory(cat.id)}
                      aria-pressed={active}
                      className={`flex shrink-0 items-center justify-between gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors lg:w-full ${
                        active
                          ? 'bg-accent-subtle text-accent'
                          : count === 0
                            ? 'text-slate-400 hover:bg-surface-muted hover:text-slate-600'
                            : 'text-slate-600 hover:bg-surface-muted'
                      }`}
                    >
                      <span className="flex items-center gap-2 whitespace-nowrap">
                        <Icon size={15} className={count === 0 ? '' : categoryStyles[cat.id].icon} />
                        {pick(cat.label, cat.labelZh, lang)}
                      </span>
                      <span className="text-xs text-slate-400">{count}</span>
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="card hidden p-5 lg:block">
              <h2 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
                <Sparkles size={13} />
                {t.blogPage.sidebarSeriesTitle}
              </h2>
              <div className="mt-3 space-y-1">
                {blogSeries.map((series) => {
                  const upcoming = series.status === 'upcoming'
                  const active = activeSeries?.id === series.id
                  const Icon = seriesIcons[series.icon]
                  const count = series.postIds.length
                  return (
                    <button
                      key={series.id}
                      onClick={() => !upcoming && selectSeries(active ? null : series.id)}
                      disabled={upcoming}
                      aria-pressed={active}
                      className={`flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-sm transition-colors ${
                        active
                          ? 'bg-accent-subtle text-accent'
                          : upcoming
                            ? 'cursor-default text-slate-400'
                            : 'text-slate-600 hover:bg-surface-muted'
                      }`}
                    >
                      <span className="flex min-w-0 items-center gap-2">
                        <Icon size={14} className="shrink-0" />
                        <span className="truncate text-[13px] font-medium leading-tight">
                          {pick(series.title, series.titleZh, lang)}
                        </span>
                      </span>
                      <span className="shrink-0 text-[11px] text-slate-400">
                        {upcoming ? t.blogPage.seriesUpcoming : t.blogPage.seriesPosts(count)}
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}
