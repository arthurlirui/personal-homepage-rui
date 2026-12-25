//
// 点击播放视频卡：默认封面帧 + 播放按钮，点击后带声音播放并显示控制条；
// 暂停（含播完）回到封面态，播完再点从头播放。
// 用于 /projects 项目卡片内嵌 demo 视频；视频清单见 data/showcase/dynamic-gs.ts。
//
'use client'

import { useRef, useState } from 'react'
import { Play } from 'lucide-react'
import { useLang, pick } from '@/components/context/LanguageContext'
import { ui } from '@/data/i18n'
import type { ShowcaseMedia } from '@/data/showcase/types'

export default function ClickToPlayVideo({ media }: { media: ShowcaseMedia }) {
  const { lang } = useLang()
  const t = ui(lang)
  const [playing, setPlaying] = useState(false)
  const ref = useRef<HTMLVideoElement | null>(null)
  const caption = pick(media.caption, media.captionZh, lang)
  // video 无 alt 属性，用 aria-label 提供可访问名称
  const alt = pick(media.alt, media.altZh, lang) || caption || ''

  const start = () => {
    setPlaying(true)
    const el = ref.current
    if (!el) return
    // 播完后再次点击从头开始（否则 play() 会立即结束）
    if (el.ended) el.currentTime = 0
    // 点击为用户手势，允许带声音播放
    void el.play().catch(() => {})
  }

  return (
    <figure>
      <div className="relative aspect-video rounded-xl overflow-hidden border border-slate-200/60 shadow-sm bg-slate-900">
        <video
          ref={ref}
          src={media.src}
          poster={media.poster}
          aria-label={alt || undefined}
          controls={playing}
          playsInline
          preload="metadata"
          onPause={() => setPlaying(false)}
          className="w-full h-full object-contain"
        />
        {!playing && (
          <button
            type="button"
            onClick={start}
            aria-label={t.dynamicDemo.play}
            className="absolute inset-0 flex items-center justify-center bg-slate-900/10 hover:bg-slate-900/25 transition-colors group"
          >
            <span className="w-16 h-16 rounded-full bg-white/90 text-slate-900 flex items-center justify-center shadow-lg transition-transform group-hover:scale-105">
              <Play size={26} fill="currentColor" className="ml-1" />
            </span>
          </button>
        )}
      </div>
      {caption && <figcaption className="mt-2 text-xs text-slate-500 text-center">{caption}</figcaption>}
    </figure>
  )
}
