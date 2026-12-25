import { permanentRedirect } from 'next/navigation'

// /startup 已并入 /projects，此路由仅为兼容旧链接保留，返回 301 永久重定向以传递 SEO 权重
export default function StartupPage() {
  permanentRedirect('/projects')
}
