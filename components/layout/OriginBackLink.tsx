'use client'

import { useEffect, useLayoutEffect, useState, type MouseEvent } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import { useLang } from '@/components/context/LanguageContext'
import { ui } from '@/data/i18n'
import { currentUrl, getPreviousUrl } from '@/lib/nav-trail'

// 服务端渲染阶段退化为 useEffect，避免 useLayoutEffect SSR 警告；
// 客户端在水合绘制前同步算出来源页，避免退回文案闪现默认值。
const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect

// 来源路径 → 返回文案；没有合适文案时退回通用「返回」。
function labelForOrigin(
  origin: string,
  lang: 'en' | 'zh',
  t: ReturnType<typeof ui>,
  homeLabel?: string
): string {
  const path = origin.split(/[?#]/)[0] || '/'
  if (path === '/') {
    return homeLabel ?? (lang === 'zh' ? '返回首页' : 'Back to Home')
  }
  if (path === '/research' || path.startsWith('/research/')) return t.researchTopic.backToResearch
  if (path === '/publications' || path.startsWith('/publications/')) return t.publicationDetail.backToPubs
  if (
    path === '/projects' ||
    path.startsWith('/projects/') ||
    path === '/startup' ||
    path.startsWith('/startup/')
  ) {
    return t.subProjectReadme.backToProjects
  }
  if (path === '/blog' || path.startsWith('/blog/')) return t.blogPage.backToBlog
  if (path === '/showcase' || path.startsWith('/showcase/')) return t.showcase.back
  if (path === '/courses') return lang === 'zh' ? '返回课程' : 'Back to Courses'
  if (path === '/experience') return lang === 'zh' ? '返回经历' : 'Back to Experience'
  if (path === '/contact') return lang === 'zh' ? '返回联系' : 'Back to Contact'
  return lang === 'zh' ? '返回上一页' : 'Back'
}

type Props = {
  /** 没有站内来源（直接打开、站外进入等）时的兜底地址 */
  fallbackHref: string
  fallbackLabel: string
  /** 来源为首页时的文案覆盖（如专题页显示「返回研究方向」） */
  homeLabel?: string
  variant?: 'inline' | 'footer'
  className?: string
}

export default function OriginBackLink({
  fallbackHref,
  fallbackLabel,
  homeLabel,
  variant = 'inline',
  className = '',
}: Props) {
  const router = useRouter()
  const pathname = usePathname()
  const { lang } = useLang()
  const t = ui(lang)
  const [origin, setOrigin] = useState<string | null>(null)

  useIsomorphicLayoutEffect(() => {
    setOrigin(getPreviousUrl(currentUrl()))
  }, [pathname])

  const href = origin ?? fallbackHref
  const label = origin ? labelForOrigin(origin, lang, t, homeLabel) : fallbackLabel

  // 有站内来源时走浏览器后退，保留原页面的滚动位置与 DOM 状态
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (!origin) return
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return
    }
    event.preventDefault()
    router.back()
  }

  if (variant === 'footer') {
    return (
      <Link
        href={href}
        onClick={handleClick}
        className={`inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:text-accent-light transition-colors group ${className}`}
      >
        {label}
        <span className="transition-transform group-hover:translate-x-0.5">→</span>
      </Link>
    )
  }

  return (
    <Link
      href={href}
      onClick={handleClick}
      className={`inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-accent transition-colors ${className}`}
    >
      <ArrowLeft size={15} />
      {label}
    </Link>
  )
}
