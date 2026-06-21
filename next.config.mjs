/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  eslint: {
    // No ESLint config is set up; don't block production builds on lint.
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;
