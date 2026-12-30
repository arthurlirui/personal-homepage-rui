'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { ArrowUpRight, Expand, Pause, RotateCcw, Shrink, X } from 'lucide-react'
import { pick, useLang } from '@/components/context/LanguageContext'

type DemoStatus = 'idle' | 'loading' | 'ready' | 'error'

interface UrbanDemo {
  id: 'community-apartment' | 'landmark-trio' | 'louvre-gallery' | 'dubai-city'
  title: string
  titleZh: string
  subtitle: string
  subtitleZh: string
  description: string
  descriptionZh: string
  poster: string
  src: string
  source: string
  accent: string
}

// 保留各项目原始 Three.js 运行时，通过同源 iframe 隔离全局状态和版本。
const urbanDemos: UrbanDemo[] = [
  {
    id: 'community-apartment',
    title: 'Community Apartment',
    titleZh: '社区公寓',
    subtitle: 'Interior Design Studio',
    subtitleZh: '户型与室内装修',
    description: 'Explore a furnished three-bedroom home with orbit controls, editable furniture layouts and day/night lighting. This is an apartment-scale residential scene.',
    descriptionZh: '漫游带家具的三居室，调整家具布局并切换昼夜照明。这是一套住宅室内尺度的真实交互场景。',
    poster: '/demos/urban/community-apartment/cover.png',
    src: '/demos/urban/community-apartment/index.html',
    source: '/demos/urban/community-apartment/README.md',
    accent: 'text-[#567364]',
  },
  {
    id: 'landmark-trio',
    title: 'Landmark Quartet',
    titleZh: '地标四重奏',
    subtitle: 'Dubai × Shenzhen',
    subtitleZh: '迪拜 × 深圳',
    description: 'Compare four towers at true scale or equal height, with focused cameras, day and night lighting, and a light show.',
    descriptionZh: '以真实比例或等高模式对比四座城市地标，体验独立机位、昼夜照明与联动灯光秀。',
    poster: '/demos/urban/landmark-trio/cover.png',
    src: '/demos/urban/landmark-trio/index.html',
    source: '/demos/urban/landmark-trio/README.md',
    accent: 'text-[#355f7d]',
  },
  {
    id: 'louvre-gallery',
    title: 'Louvre Gallery',
    titleZh: '卢浮宫画廊',
    subtitle: 'Walk into Art',
    subtitleZh: '走入画中世界',
    description: 'Walk through the courtyard and gallery, then step into three painting worlds and return to your previous viewpoint.',
    descriptionZh: '从庭院走入画廊，探索三个画中世界，并返回进入画作前的视角。',
    poster: '/demos/urban/louvre-gallery/cover.png',
    src: '/demos/urban/louvre-gallery/index.html',
    source: '/demos/urban/louvre-gallery/THIRD_PARTY_NOTICES.md',
    accent: 'text-[#917045]',
  },
  {
    id: 'dubai-city',
    title: 'Dubai City',
    titleZh: '迪拜城市',
    subtitle: 'Canal & Downtown',
    subtitleZh: '运河与市中心',
    description: 'Explore a continuous city district with four camera presets, landmark dossiers, animated traffic, and layered night lighting.',
    descriptionZh: '探索连续的城市街区，使用四组机位查阅地标档案，体验动态交通与分层夜景。',
    poster: '/demos/urban/dubai-city/cover.png',
    src: '/demos/urban/dubai-city/index.html',
    source: '/demos/urban/dubai-city/THIRD_PARTY_NOTICES.md',
    accent: 'text-[#45677b]',
  },
]

type SceneSection = 'urban-buildings' | 'residential-community'

export default function UrbanBuildingDemoMatrix() {
  return <InteractiveSceneMatrix section="urban-buildings" />
}

export function ResidentialCommunityDemoMatrix() {
  return <InteractiveSceneMatrix section="residential-community" />
}

function InteractiveSceneMatrix({ section }: { section: SceneSection }) {
  const rootRef = useRef<HTMLDivElement | null>(null)
  const [inView, setInView] = useState(false)
  const { lang } = useLang()
  const isResidential = section === 'residential-community'
  const demos = isResidential
    ? urbanDemos.filter((demo) => demo.id === 'community-apartment')
    : urbanDemos.filter((demo) => demo.id !== 'community-apartment')
  const titleId = isResidential ? 'residential-community-demos-title' : 'urban-building-demos-title'

  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          observer.disconnect()
        }
      },
      { rootMargin: '180px', threshold: 0.01 }
    )
    observer.observe(root)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={rootRef}
      className="mt-8 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm md:p-5"
      aria-labelledby={titleId}
      data-scene-section={section}
      data-poster-loading={inView ? 'nearby' : 'deferred'}
    >
      <div className="flex flex-col gap-2 border-b border-slate-100 pb-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-accent/70">
            {isResidential
              ? pick('Three.js · local interior scene', 'Three.js · 本地交互场景', lang)
              : pick('Three.js · three local scenes', 'Three.js · 三个本地场景', lang)}
          </p>
          <h3 id={titleId} className="mt-1 font-serif text-lg font-semibold text-slate-900">
            {isResidential
              ? pick('Interactive Home Environment', '交互式住宅场景', lang)
              : pick('Interactive Building & City Scenes', '交互式建筑与城市演示', lang)}
          </h3>
        </div>
        <p className="text-[11px] leading-relaxed text-slate-400 sm:max-w-[250px] sm:text-right">
          {pick(
            'Live interactive scenes start automatically in your browser. Expand for detailed camera work.',
            '真实交互场景会在浏览器中自动运行，可直接操作，也可放大调整视角。',
            lang
          )}
        </p>
      </div>

      <div className={`mt-5 grid gap-5 ${isResidential ? '' : 'md:grid-cols-2'}`}>
        {demos.map((demo, index) => (
          <UrbanDemoCard
            key={demo.id}
            demo={demo}
            index={index}
            inView={inView}
            featured={!isResidential && index === 0}
          />
        ))}
      </div>
    </section>
  )
}

function UrbanDemoCard({
  demo,
  index,
  inView,
  featured,
}: {
  demo: UrbanDemo
  index: number
  inView: boolean
  featured: boolean
}) {
  const { lang } = useLang()
  const stageRef = useRef<HTMLDivElement | null>(null)
  const frameRef = useRef<HTMLIFrameElement | null>(null)
  const [closed, setClosed] = useState(false)
  const [status, setStatus] = useState<DemoStatus>('idle')
  const [expanded, setExpanded] = useState(false)
  const [attempt, setAttempt] = useState(0)
  const title = pick(demo.title, demo.titleZh, lang)
  // 自动挂载真实场景；观察器只影响封面预加载，不再成为启动门槛。
  const launched = !closed
  const stageStatus = launched ? (status === 'idle' ? 'loading' : status) : 'idle'

  useEffect(() => {
    if (!expanded) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setExpanded(false)
    }
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [expanded])

  useEffect(() => {
    const stage = stageRef.current
    return () => {
      if (stage?.contains(document.activeElement)) {
        (document.activeElement as HTMLElement | null)?.blur()
      }
    }
  }, [])

  useEffect(() => {
    if (!launched) return
    // 补齐某些框架在挂载前已完成加载时遗漏的就绪通知。
    const timer = window.setTimeout(() => {
      try {
        if (frameRef.current?.contentDocument?.readyState === 'complete') {
          setStatus('ready')
        }
      } catch {
        // 不能读取文档时，仍由 iframe 原生 onLoad 决定状态。
      }
    }, 0)
    return () => window.clearTimeout(timer)
  }, [launched, attempt])

  function closeScene() {
    setExpanded(false)
    setClosed(true)
    setStatus('idle')
  }

  function retry() {
    setAttempt((value) => value + 1)
    setStatus('loading')
  }

  function expandScene() {
    if (!launched) {
      setStatus('loading')
      setClosed(false)
    }
    setExpanded(true)
  }

  function exitExpanded() {
    setExpanded(false)
  }

  return (
    <article
      className={`min-w-0 overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-sm ${featured ? 'md:col-span-2' : ''}`}
      data-urban-demo={demo.id}
    >
      <div className="flex items-start justify-between gap-3 px-4 pb-3 pt-4">
        <div className="min-w-0">
          <p className={`text-[9px] font-bold uppercase tracking-[0.16em] ${demo.accent}`}>
            {String(index + 1).padStart(2, '0')} · {pick(demo.subtitle, demo.subtitleZh, lang)}
          </p>
          <h4 className="mt-1 font-serif text-lg font-semibold text-slate-900">{title}</h4>
          {lang === 'zh' && <p className="text-[11px] text-slate-400">{demo.title}</p>}
        </div>
        <a
          href={demo.src}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-1 rounded-md p-1.5 text-slate-400 transition-colors hover:bg-slate-50 hover:text-accent"
          aria-label={pick(`Open ${demo.title} in a new tab`, `在新标签页打开${demo.titleZh}`, lang)}
          title={pick('Open standalone scene', '打开独立演示页面', lang)}
        >
          <ArrowUpRight size={16} />
        </a>
      </div>

      <div
        ref={stageRef}
        className={`${expanded ? 'fixed' : 'relative'} isolate bg-slate-950 ${
          expanded ? 'inset-0 z-[80] h-[100dvh] w-screen' : 'h-[25rem] sm:h-[24rem]'
        }`}
        data-demo-status={stageStatus}
        data-demo-expanded={expanded ? 'true' : 'false'}
      >
        <div className={expanded ? 'absolute inset-x-0 top-0 z-30 flex h-16 items-center justify-between gap-3 border-b border-slate-200 bg-white px-4 sm:px-6' : 'hidden'}>
          <div>
            <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-accent">{pick(demo.subtitle, demo.subtitleZh, lang)}</p>
            <h3 className="font-serif text-base font-semibold text-slate-900 sm:text-lg">{title}</h3>
          </div>
          <button
            type="button"
            onClick={exitExpanded}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 transition-colors hover:border-accent/30 hover:text-accent"
          >
            <Shrink size={15} />
            {pick('Back to matrix', '返回矩阵', lang)}
          </button>
        </div>

        <div className={expanded ? 'absolute inset-x-0 bottom-0 top-16' : 'h-full w-full'}>
          {!launched && (
            <>
              {inView && (
                <Image
                  src={demo.poster}
                  alt={pick(`${demo.title} scene preview`, `${demo.titleZh}场景预览`, lang)}
                  fill
                  sizes="(max-width: 768px) calc(100vw - 88px), 390px"
                  className="object-cover"
                />
              )}
              <div className={`absolute inset-0 ${inView ? 'bg-gradient-to-t from-slate-950/70 via-slate-950/5 to-transparent' : 'bg-slate-100'}`} />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 text-white sm:p-5">
                <p className="max-w-[210px] text-[11px] leading-relaxed text-white/75">
                  {pick('Original interactive Three.js scene', '原版交互式 Three.js 场景', lang)}
                </p>
              </div>
            </>
          )}

          {launched && (
            <iframe
              ref={frameRef}
              key={`${demo.id}-${attempt}`}
              src={demo.src}
              title={pick(`${demo.title} interactive Three.js demonstration`, `${demo.titleZh}交互式 Three.js 演示`, lang)}
              className="h-full w-full border-0 bg-white"
              allowFullScreen
              onLoad={() => setStatus('ready')}
              onError={() => setStatus('error')}
            />
          )}

          {launched && stageStatus !== 'ready' && (
            <div className="pointer-events-none absolute inset-x-0 top-4 z-20 flex justify-center">
              <div
                role="status"
                aria-live="polite"
                className={`rounded-full border bg-white/95 px-3 py-2 text-xs shadow-sm ${
                  status === 'error' ? 'border-amber-200 text-amber-800' : 'border-slate-200 text-slate-500'
                }`}
              >
                {status === 'error'
                  ? pick('The scene could not be loaded. Reload it or open the standalone page.', '场景加载失败，请重新载入或打开独立页面。', lang)
                  : pick('Loading the scene and its local assets…', '正在加载场景及本地资源…', lang)}
              </div>
            </div>
          )}
        </div>

        <div className={
          expanded
            ? 'absolute right-[4.75rem] top-3 z-40 flex items-center gap-1.5 sm:right-32'
            : 'absolute right-3 top-3 z-30 flex items-center gap-1.5'
        }>
          {launched && (
            <>
              <button
                type="button"
                onClick={expandScene}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200/90 bg-white/90 px-2.5 py-2 text-[11px] font-medium text-slate-700 shadow-sm backdrop-blur transition-colors hover:text-accent"
                title={pick('Expand scene', '放大场景', lang)}
              >
                <Expand size={13} />
                <span className="sr-only">{pick('Expand scene', '放大场景', lang)}</span>
              </button>
              {status === 'error' && (
                <button
                  type="button"
                  onClick={retry}
                  className="inline-flex items-center gap-1 rounded-lg border border-amber-200 bg-amber-50 px-2.5 py-2 text-[11px] font-medium text-amber-800 shadow-sm"
                >
                  <RotateCcw size={12} />
                  {pick('Reload', '重试', lang)}
                </button>
              )}
              <button
                type="button"
                onClick={closeScene}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200/90 bg-white/90 px-2.5 py-2 text-[11px] font-medium text-slate-700 shadow-sm backdrop-blur transition-colors hover:text-accent"
                title={pick('Close scene and release its resources', '关闭场景并释放资源', lang)}
              >
                {expanded ? <X size={13} /> : <Pause size={13} />}
                <span className="sr-only">{pick('Close scene', '关闭场景', lang)}</span>
              </button>
            </>
          )}
        </div>
      </div>

      <div className="px-4 pb-4 pt-3">
        <p className="min-h-[3.75rem] text-xs leading-relaxed text-slate-500">
          {pick(demo.description, demo.descriptionZh, lang)}
        </p>
        <div className="mt-3 flex items-center justify-between gap-3 border-t border-slate-100 pt-3 text-[11px]">
          <a href={demo.source} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-accent">
            {pick('Project & source notes', '项目与来源说明', lang)}
          </a>
          {launched ? (
            <button type="button" onClick={expandScene} className="inline-flex items-center gap-1 font-medium text-accent hover:text-accent-light">
              {pick('Expand', '放大', lang)}
              <Expand size={11} />
            </button>
          ) : (
            <span className="text-slate-400">{pick('Interactive Three.js', '交互式 Three.js', lang)}</span>
          )}
        </div>
      </div>
    </article>
  )
}
