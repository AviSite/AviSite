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
  // Modern formats + sane device sizes for when real <Image> photos land.
  images: {
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
