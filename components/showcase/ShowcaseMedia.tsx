'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { X } from 'lucide-react'
import { useLang, pick } from '@/components/context/LanguageContext'
import type { ShowcaseMedia, ShowcaseMatrixRow } from '@/data/showcase'

//
// 演示页媒体组件：图片（点击放大 Lightbox）与视频（本地 / B站 / YouTube）。
// 所有图注、alt 文案均按当前语言自动切换。
//

// Lightbox 生命周期：entering（挂载，透明）→ open（淡入完成）→ closing（淡出）→ 卸载。
type LightboxState = 'closed' | 'entering' | 'open' | 'closing'

/** 图片块：圆角图片 + 可选图注，点击弹出全屏 Lightbox。 */
export function ShowcaseImage({ media }: { media: ShowcaseMedia }) {
  const { lang } = useLang()
  const [lightbox, setLightbox] = useState<LightboxState>('closed')

  // altZh 缺失时回退英文 alt；均缺失时按钮回退到图注或通用标签，
  // 保证放大按钮始终有可访问名称
  const alt = pick(media.alt ?? '', media.altZh ?? media.alt ?? '', lang)
  const caption = pick(media.caption ?? '', media.captionZh ?? '', lang)
  const zoomLabel = alt || caption || (lang === 'zh' ? '放大图片' : 'Zoom image')
  const close = useCallback(() => {
    setLightbox((s) => (s === 'open' || s === 'entering' ? 'closing' : s))
  }, [])

  // entering：短暂延迟后切换到 open 触发淡入（不用 rAF，避免后台标签页节流）；
  // closing：淡出 200ms 后彻底卸载。
  useEffect(() => {
    if (lightbox === 'entering') {
      const t = setTimeout(() => setLightbox('open'), 20)
      return () => clearTimeout(t)
    }
    if (lightbox === 'closing') {
      const t = setTimeout(() => setLightbox('closed'), 200)
      return () => clearTimeout(t)
    }
  }, [lightbox])

  return (
    <figure>
      <button
        type="button"
        onClick={() => setLightbox('entering')}
        className="block w-full overflow-hidden rounded-xl border border-slate-100 shadow-sm cursor-zoom-in"
        aria-label={zoomLabel}
      >
        <img
          src={media.src}
          alt={alt}
          className="w-full object-cover transition-transform duration-300 hover:scale-[1.02]"
          loading="lazy"
        />
      </button>
      {caption && <figcaption className="mt-2 text-xs text-slate-500 text-center">{caption}</figcaption>}
      {lightbox !== 'closed' && (
        <Lightbox src={media.src} alt={alt} caption={caption} state={lightbox} onClose={close} />
      )}
    </figure>
  )
}

/** 全屏 Lightbox：点背景 / 右上角 / ESC 关闭，打开期间锁定页面滚动。 */
function Lightbox({
  src,
  alt,
  caption,
  state,
  onClose,
}: {
  src: string
  alt: string
  caption: string
  state: Exclude<LightboxState, 'closed'>
  onClose: () => void
}) {
  // ESC 关闭 + 滚动锁定（打开期间持续生效）
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  const visible = state === 'open'

  return (
    <div
      className={`fixed inset-0 z-[70] bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-6 transition-opacity duration-200 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
      onClick={onClose}
    >
      {/* 关闭按钮 */}
      <button
        type="button"
        onClick={onClose}
        className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors flex items-center justify-center"
        aria-label="Close"
      >
        <X size={20} />
      </button>
      <div className="max-w-[90vw] max-h-[85vh] flex flex-col items-center" onClick={(e) => e.stopPropagation()}>
        <img src={src} alt={alt} className="max-w-full max-h-[80vh] object-contain rounded-lg shadow-2xl" />
        {caption && <p className="mt-3 text-sm text-slate-200 text-center">{caption}</p>}
      </div>
    </div>
  )
}

/** 视频块：按 provider 渲染本地 <video>、B站或 YouTube iframe（统一 16:9 圆角容器）。
 *  本地视频三种播放形态：
 *   - autoplay=true：静音循环自动播放（短视频 teaser 墙）
 *   - 其余：hover 预览——默认显示 poster/首帧，悬停即静音循环播放，移开暂停；
 *     保留控制条，点击仍可带声音完整观看
 */
export function ShowcaseVideo({ media }: { media: ShowcaseMedia }) {
  const { lang } = useLang()
  const hoverRef = useRef<HTMLVideoElement | null>(null)
  const caption = pick(media.caption ?? '', media.captionZh ?? '', lang)
  const provider = media.provider ?? 'local'

  // hover 预览：显式设 muted property（React 只写 attribute，部分浏览器会拦截播放）
  const playPreview = () => {
    const el = hoverRef.current
    if (!el) return
    el.muted = true
    void el.play().catch(() => {})
  }
  const pausePreview = () => hoverRef.current?.pause()

  let embed: React.ReactNode
  if (provider === 'bilibili') {
    embed = (
      <iframe
        src={`https://player.bilibili.com/player.html?bvid=${media.src}&autoplay=0&danmaku=0&high_quality=1`}
        className="w-full h-full border-0"
        allowFullScreen
        title={caption || 'Bilibili video'}
        scrolling="no"
      />
    )
  } else if (provider === 'youtube') {
    embed = (
      <iframe
        src={`https://www.youtube.com/embed/${media.src}`}
        className="w-full h-full border-0"
        allowFullScreen
        title={caption || 'YouTube video'}
      />
    )
  } else {
    const autoplay = media.autoplay ?? false
    const square = media.ratio === 'square'
    if (autoplay) {
      // React 只把 muted 写成 attribute（非 property），部分浏览器会因此拦截自动播放；
      // 且挂载瞬间调用 play() 会被 <source> 触发的 load 算法 abort 掉，
      // 因此显式设置 muted property，并在 canplay 就绪后再触发播放。
      const videoRef = (el: HTMLVideoElement | null) => {
        if (!el) return
        el.muted = true
        const tryPlay = () => {
          void el.play().catch(() => {})
        }
        if (el.readyState >= HTMLMediaElement.HAVE_FUTURE_DATA) tryPlay()
        else el.addEventListener('canplay', tryPlay, { once: true })
      }
      embed = (
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster={media.poster}
          className={`w-full h-full ${square ? 'object-contain' : 'object-cover'} bg-slate-900`}
        >
          <source src={media.src} />
        </video>
      )
    } else {
      // hover 预览形态：preload=metadata 显示首帧，悬停静音循环播放，移开暂停
      embed = (
        <video
          ref={hoverRef}
          controls
          loop
          playsInline
          preload="metadata"
          poster={media.poster}
          onMouseEnter={playPreview}
          onMouseLeave={pausePreview}
          className={`w-full h-full ${square ? 'object-contain' : 'object-cover'} bg-slate-900`}
        >
          <source src={media.src} />
        </video>
      )
    }
  }

  return (
    <figure>
      <div
        className={`${media.ratio === 'square' ? 'aspect-square' : 'aspect-video'} rounded-xl overflow-hidden border border-slate-100 shadow-sm bg-slate-900`}
      >
        {embed}
      </div>
      {caption && <figcaption className="mt-2 text-xs text-slate-500 text-center">{caption}</figcaption>}
    </figure>
  )
}

/** 矩阵单元格视频：进入视口（含 200px 余量）才静音循环播放，离开即暂停。
 *  preload='none' 避免整页几十个视频同时加载——视频矩阵墙的核心性能保障。
 *  media.caption 存在时渲染为视频下方的居中小标签（如物体名）。 */
function MatrixVideoCell({ media }: { media: ShowcaseMedia }) {
  const ref = useRef<HTMLVideoElement | null>(null)
  const { lang } = useLang()
  const label = pick(media.caption ?? '', media.captionZh ?? '', lang)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    // 同 ShowcaseVideo：显式设置 muted property，否则部分浏览器拦截自动播放
    el.muted = true
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) void el.play().catch(() => {})
          else el.pause()
        }
      },
      { rootMargin: '200px' }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div>
      <div className="aspect-square rounded-lg overflow-hidden border border-slate-100 shadow-sm bg-slate-900">
        <video ref={ref} muted loop playsInline preload="none" className="w-full h-full object-contain">
          <source src={media.src} />
        </video>
      </div>
      {label && <div className="mt-1 text-[11px] text-slate-500 text-center leading-tight">{label}</div>}
    </div>
  )
}

/** 实验结果视频矩阵：左侧行标（时刻/数据集等条件）+ 可选列头（场景名）+ 方形视频网格。
 *  行标/列头由调用方按当前语言解析后传入；窄屏整体横向滚动。
 *  columns 省略时不渲染表头行，列数取首行视频数（每行物体不同的网格模式）。 */
export function ShowcaseVideoMatrix({
  columns,
  rows,
  caption,
}: {
  columns?: string[]
  rows: Pick<ShowcaseMatrixRow, 'label' | 'videos'>[]
  caption?: string
}) {
  const colCount = columns?.length || rows[0]?.videos.length || 1
  // 列头 + 每行行标 + 视频 → 统一网格列：行标列固定窄宽，其余等分
  const gridCols = { gridTemplateColumns: `2.75rem repeat(${colCount}, minmax(0, 1fr))` }

  return (
    <figure>
      <div className="overflow-x-auto pb-1 -mx-1 px-1">
        <div className="min-w-[640px]">
          {/* 列头（可选） */}
          {columns && columns.length > 0 && (
            <div className="grid gap-2 mb-2" style={gridCols}>
              <div />
              {columns.map((c, i) => (
                <div key={`${i}-${c}`} className="text-center text-xs font-semibold text-slate-600 tracking-wide">
                  {c}
                </div>
              ))}
            </div>
          )}
          {/* 数据行 */}
          <div className="space-y-2">
            {rows.map((row, ri) => (
              <div key={`${ri}-${row.label}`} className="grid gap-2 items-center" style={gridCols}>
                <div className="text-[11px] leading-tight text-slate-500 text-center">{row.label}</div>
                {row.videos.map((v, i) => (
                  <MatrixVideoCell key={i} media={v} />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
      {caption && <figcaption className="mt-3 text-xs text-slate-500 text-center">{caption}</figcaption>}
    </figure>
  )
}
