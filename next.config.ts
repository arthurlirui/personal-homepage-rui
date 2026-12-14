import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 本地经 127.0.0.1 访问 dev server（3000 被 CloudBrain 占用，惯用 3100），
  // Next.js 16 默认拦截跨域 dev 资源，放行 127.0.0.1 避免页面 JS 全部加载失败。
  allowedDevOrigins: ["127.0.0.1", "localhost"],
};

export default nextConfig;
