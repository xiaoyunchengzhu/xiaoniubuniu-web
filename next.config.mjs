/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true, // Cloudflare Pages 静态导出需要
  },
  // 产品更名后的旧 URL 301（2026-11 由 webmedia-scanner 更名为 webmedia-video-downloader）。
  // 注意：public/_redirects 在 next-on-pages 部署下不会被执行——_routes.json 的
  // include:["/*"] 使所有请求先命中 Worker 函数路由（本地 pages dev 已复现 404）。
  // 改由 Next 路由表实现，next dev / next start / next-on-pages 三端一致生效。
  async redirects() {
    return [
      {
        source: "/products/webmedia-scanner",
        destination: "/products/webmedia-video-downloader",
        permanent: true,
      },
      {
        source: "/blog/webmedia-scanner-launch",
        destination: "/blog/webmedia-video-downloader-launch",
        permanent: true,
      },
      {
        source: "/images/products/webmedia-scanner/:path*",
        destination: "/images/products/webmedia-video-downloader/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
