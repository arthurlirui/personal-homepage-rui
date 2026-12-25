'use client'

import Link from 'next/link'
import { useLang } from '@/components/context/LanguageContext'
import { ArrowLeft, FileQuestion } from 'lucide-react'

// 全站统一 404 页：渲染在根布局内，自带 Header/Footer。
// 覆盖所有动态路由（/publications/[pubId] 等）notFound() 的跳转目标。
export default function NotFound() {
  const { lang } = useLang()

  return (
    <section className="section-container flex-1 flex items-center justify-center py-24">
      <div className="text-center max-w-md">
        <div className="mx-auto w-16 h-16 rounded-2xl bg-accent-subtle flex items-center justify-center mb-6">
          <FileQuestion size={28} className="text-accent" />
        </div>
        <p className="font-serif text-6xl font-bold text-accent mb-3">404</p>
        <h1 className="text-xl md:text-2xl font-serif font-semibold text-slate-900 mb-3">
          {lang === 'zh' ? '页面不存在' : 'Page not found'}
        </h1>
        <p className="text-sm text-slate-500 leading-relaxed mb-8">
          {lang === 'zh'
            ? '你访问的页面可能已被移动、重命名或从未存在过。'
            : "The page you're looking for may have been moved, renamed, or never existed."}
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-accent text-white text-sm font-medium hover:bg-accent-light transition-colors"
        >
          <ArrowLeft size={16} />
          {lang === 'zh' ? '返回首页' : 'Back to Home'}
        </Link>
      </div>
    </section>
  )
}
