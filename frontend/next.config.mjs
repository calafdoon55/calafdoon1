/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: false,
  },
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: 'https://octopus-app-rdvdi.ondigitalocean.app/api/:path*',
      },
    ];
  },
};

export default nextConfig;
