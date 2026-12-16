/** @type {import('next').NextConfig} */

const nextConfig = {
  agentRules: false,
  async redirects() {
    return [
      {
        source: '/',
        destination: '/ssr',
        permanent: true,
      },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'www.post.ch',
      },
    ],
  },
};

export default nextConfig;
