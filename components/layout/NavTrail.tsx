'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { currentUrl, syncTrail } from '@/lib/nav-trail'

// 挂载在 AppShell：维护站内访问轨迹，供「返回来源页」类链接判断进入页面。
// popstate 监听在 lib/nav-trail.ts 模块加载时注册，这里只处理站内推入与 hash 锚点。
export default function NavTrail() {
  const pathname = usePathname()

  useEffect(() => {
    syncTrail(currentUrl(), 'push')
  }, [pathname])

  useEffect(() => {
    const syncHash = () => syncTrail(currentUrl(), 'push')
    window.addEventListener('hashchange', syncHash)
    return () => window.removeEventListener('hashchange', syncHash)
  }, [])

  return null
}
