'use client'

import { useState } from 'react'
import { startupDemos } from '@/data/startups'
import { useLang, pick } from '@/components/context/LanguageContext'
import { ui } from '@/data/i18n'
import { SectionTitle } from '@/components/ui'
import ScrollReveal from '@/components/layout/ScrollReveal'
import { Palette, Gamepad2, Building2, FileText, ExternalLink, RotateCw } from 'lucide-react'

const iconMap = {
  palette: Palette,
  'gamepad-2': Gamepad2,
  'building-2': Building2,
  'file-text': FileText,
}

export default function DemoMatrix() {
  const { lang } = useLang()
  const t = ui(lang)

  // 与首页研究方向矩阵一致：放宽到 1152px，卡片更宽、演示小窗更大（覆盖 880px 默认容器）
  return (
    <section className="section-container section-compact max-w-6xl">
      <SectionTitle compact>{t.demoMatrix.title}</SectionTitle>

      {/* 2x2 演示矩阵 */}
      <div className="grid sm:grid-cols-2 gap-6">
        {startupDemos.map((demo, i) => (
          <ScrollReveal key={demo.id} delay={i * 0.1}>
            <DemoWindow demo={demo} lang={lang} visitLabel={t.demoMatrix.visit} reloadLabel={t.demoMatrix.reload} />
          </ScrollReveal>
        ))}
      </div>
    </section>
  )
}

// 单个演示卡片：浏览器小窗口（iframe 实时预览）+ 项目信息
function DemoWindow({
  demo,
  lang,
  visitLabel,
  reloadLabel,
}: {
  demo: (typeof startupDemos)[number]
  lang: 'en' | 'zh'
  visitLabel: string
  reloadLabel: string
}) {
  const Icon = iconMap[demo.icon] ?? Palette
  const name = pick(demo.name, demo.nameZh, lang)
  const tagline = pick(demo.tagline, demo.taglineZh, lang)
  // key 变化即强制 iframe 重新加载（站点临时不可达时的手动重试）
  const [frameKey, setFrameKey] = useState(0)

  return (
    <article className="card overflow-hidden flex flex-col h-full">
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

      {/* 项目信息 */}
      <div className="flex-1 p-5">
        <div className="flex items-center gap-2.5">
          <span className={`w-9 h-9 shrink-0 rounded-lg flex items-center justify-center ${demo.accent}`}>
            <Icon size={18} />
          </span>
          <div className="min-w-0">
            {/* 方向口号小标题：AI Startup 四大当前方向 */}
            <div className="text-[11px] font-bold tracking-widest uppercase text-accent leading-none">
              {demo.slogan}
            </div>
            <h3 className="mt-1 font-serif font-semibold text-slate-900 leading-snug">{name}</h3>
          </div>
        </div>
        <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">{tagline}</p>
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
    </article>
  )
}
