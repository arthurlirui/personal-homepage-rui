import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 本地经 127.0.0.1 访问 dev server（3000 被 CloudBrain 占用，惯用 3100），
  // Next.js 16 默认拦截跨域 dev 资源，放行 127.0.0.1 避免页面 JS 全部加载失败。
  allowedDevOrigins: ["127.0.0.1", "localhost"],
  async redirects() {
    return [
      // CT 与场景重建两个研究专题已合并为 Inside-Out 3D Reconstruction，旧链接永久重定向。
      { source: "/research/tomography", destination: "/research/inside-out-reconstruction", permanent: true },
      {
        source: "/research/scene-reconstruction",
        destination: "/research/inside-out-reconstruction",
        permanent: true,
      },
      // World Simulation 方向愿景内容已直接并入专题页，旧的独立子页永久重定向。
      {
        source: "/research/world-simulation/vision",
        destination: "/research/world-simulation",
        permanent: true,
      },
      // 独立项目内容已合并为统一的独立项目 Project 页面，旧独立项目演示页永久重定向。
      { source: "/showcase/sigtrading", destination: "/showcase/independent-projects", permanent: true },
      { source: "/showcase/quant-trading", destination: "/showcase/independent-projects", permanent: true },
      { source: "/showcase/ai-for-education", destination: "/showcase/independent-projects", permanent: true },
      { source: "/showcase/gesture-coach", destination: "/showcase/independent-projects", permanent: true },
      { source: "/showcase/capmake", destination: "/showcase/independent-projects", permanent: true },
      { source: "/showcase/paper-studio", destination: "/showcase/independent-projects", permanent: true },
      { source: "/showcase/story-studio", destination: "/showcase/independent-projects", permanent: true },
      { source: "/showcase/cosmic-studio", destination: "/showcase/independent-projects", permanent: true },
      { source: "/showcase/aigc-studio", destination: "/showcase/independent-projects", permanent: true },
    ];
  },
};

export default nextConfig;
