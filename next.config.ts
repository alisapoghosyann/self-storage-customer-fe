import type { NextConfig } from 'next';
const nextConfig: NextConfig = {
  webpack(config, _) {
    config.module.rules.push({
      test: /\.svg$/,
      use: ['@svgr/webpack'],
    });
    return config;
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    domains: [
      '127.0.0.1',
      'localhost',
      'localhost:4000',
      '127.0.0.1:4000',
      'development-ayayfravbueugscz.canadacentral-01.azurewebsites.net',
    ],
  },
};
export default nextConfig;
