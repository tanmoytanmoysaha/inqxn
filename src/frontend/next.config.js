import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  transpilePackages: ['@caffeineai/core-infrastructure'],
  webpack: (config) => {
    config.resolve.alias['@tanstack/react-router'] = path.resolve(__dirname, 'src/lib/router-compat.tsx');
    return config;
  },
  experimental: {
    turbo: {
      resolveAlias: {
        '@tanstack/react-router': './src/lib/router-compat.tsx',
      },
    },
  },
};

export default nextConfig;
