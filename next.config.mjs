/** @type {import('next').NextConfig} */
const longCache = [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }];

const nextConfig = {
  // Images are pre-sized WebP files; no Vercel image transformations.
  images: { unoptimized: true },
  reactStrictMode: true,
  poweredByHeader: false,
  // Static assets never change in place: a new image gets a new filename.
  async headers() {
    return [
      { source: '/img/:path*', headers: longCache },
      { source: '/icon.png', headers: longCache },
      { source: '/apple-icon.png', headers: longCache },
    ];
  },
};

export default nextConfig;
