'use client'

import { useEffect, useRef } from 'react'
import { pick } from '@/components/context/LanguageContext'
import type { ShowcaseMedia } from '@/data/showcase/types'

// 卡片内研究 demo 小窗（通常 3 列并排，4 张时桌面端 4 列、移动端 2x2）：
// 视频进入视口才自动播放、离开即暂停，避免页面一次加载多路视频
// （与 ShowcaseMedia 的 MatrixVideoCell 同一套门控模式）。
// 素材为 research-tiles 压缩版（见 data/research.ts demos 字段注释）。
// 首页 Research Directions 与 /research 索引页共用，保证两处演示一致。
function DemoTile({ demo, lang }: { demo: ShowcaseMedia; lang: 'en' | 'zh' }) {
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

  const label = pick(demo.caption, demo.captionZh, lang)
  const alt = pick(demo.alt, demo.altZh, lang) || label || ''

  return (
    <figure>
      <div className="aspect-[4/3] rounded-md overflow-hidden bg-slate-100 border border-slate-200/60">
        {demo.type === 'video' ? (
          <video
            ref={videoRef}
            src={demo.src}
            muted
            loop
            playsInline
            preload="none"
            aria-label={alt || undefined}
            className="w-full h-full object-cover"
          />
        ) : (
          <img src={demo.src} alt={alt} loading="lazy" className="w-full h-full object-cover" />
        )}
      </div>
      {label && (
        <figcaption className="mt-1 text-[11px] leading-tight text-slate-500 text-center truncate">
          {label}
        </figcaption>
      )}
    </figure>
  )
}

export function DemoStrip({ demos, lang }: { demos: ShowcaseMedia[]; lang: 'en' | 'zh' }) {
  return (
    <div
      className={`mt-4 grid gap-2 ${
        demos.length === 4 ? 'grid-cols-2 sm:grid-cols-4' : 'grid-cols-3'
      }`}
    >
      {demos.map((demo, i) => (
        <DemoTile key={`${demo.src}-${i}`} demo={demo} lang={lang} />
      ))}
    </div>
  )
}
