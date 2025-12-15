/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        hostname: "images.unsplash.com",
        protocol: "https",
      },
      {
        hostname: "i.ibb.co",
        protocol: "https",
      },
      {
        hostname: "utfs.io",
        protocol: "https",
      },
      {
        hostname: "via.placeholder.com",
        protocol: "https",
      },
    ],
    // 本地图片配置 - 用于你的瓷器图片
    // 你的图片在 public 目录下，Next.js 会自动处理
    // 支持的格式
    formats: ['image/webp', 'image/avif'],
    // 图片优化配置
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
  // 语言配置
  i18n: {
    locales: ['zh-CN'],
    defaultLocale: 'zh-CN',
  },
};

export default nextConfig;