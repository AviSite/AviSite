/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Gzip/Brotli the HTML/JS/CSS responses from `next start`.
  compress: true,
  // Don't leak the framework version in the response headers.
  poweredByHeader: false,
  eslint: {
    // No ESLint config is set up; don't block production builds on lint.
    ignoreDuringBuilds: true,
  },
  images: {
    // WebP only: AVIF encodes are ~5-10x slower, so first-visit optimization of
    // each photo stalled for seconds. Sources are already WebP, savings were tiny.
    formats: ["image/webp"],
    // Photos are static; keep optimized variants cached for 31 days instead of
    // the 60s default so they aren't re-encoded over and over.
    minimumCacheTTL: 2678400,
  },
};

export default nextConfig;
