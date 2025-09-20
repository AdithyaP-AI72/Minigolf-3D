/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    // Don’t block builds because of ESLint errors
    ignoreDuringBuilds: true,
  },
  typescript: {
    // Don’t block builds because of TS errors
    ignoreBuildErrors: true,
  },
};

module.exports = nextConfig;
