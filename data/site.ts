// 站点生产 URL — 供 metadataBase / sitemap / OpenGraph 使用。
// 优先级：NEXT_PUBLIC_SITE_URL（本地或显式覆盖）
//        → VERCEL_PROJECT_PRODUCTION_URL（Vercel 构建时自动注入生产域名）
//        → 本地回退
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : 'http://localhost:3100')
